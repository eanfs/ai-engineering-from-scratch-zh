"""Placement-only adaptation for shared 11GB GPUs; upstream files remain intact.
Visible devices: 5,1,2,4,6. Main/fast model cuda:0; 12 slow layers each
on cuda:1..3; DAC on cuda:4. No quantization and no torch.compile.
"""
import queue,types
import torch
from loguru import logger

def install():
 from fish_speech.models.text2semantic import inference as infer
 from fish_speech.models.text2semantic.llama import DualARTransformer
 import tools.server.model_manager as manager
 from fish_speech.inference_engine import TTSInferenceEngine
 primary=torch.device('cuda:0')
 def move_value(x,dev):
  if isinstance(x,torch.Tensor):return x.to(dev)
  if isinstance(x,tuple):return tuple(move_value(v,dev) for v in x)
  if isinstance(x,list):return [move_value(v,dev) for v in x]
  if isinstance(x,dict):return {k:move_value(v,dev) for k,v in x.items()}
  return x
 def init_model(checkpoint_path,device,precision,compile=False):
  if compile:raise ValueError('Multi-GPU placement uses eager inference only')
  if torch.cuda.device_count()!=5:raise RuntimeError('Expected five selected GPUs')
  model=DualARTransformer.from_pretrained(checkpoint_path,load_weights=True)
  model.config.max_seq_len=4096
  model.causal_mask=model.causal_mask[:4096,:4096].clone()
  model.freqs_cis=model.freqs_cis[:4096].clone()
  model.to(dtype=torch.float16)
  for name,child in model.named_children():
   if name!='layers':child.to(primary)
  for name,buf in model.named_buffers(recurse=False):setattr(model,name,buf.to(primary))
  owners=[]
  for i,layer in enumerate(model.layers):
   dev=torch.device('cuda:'+str(1+i//12));owners.append(dev);layer.to(dev)
   def before(module,args,kwargs,d=dev):return move_value(args,d),move_value(kwargs,d)
   def after(module,args,kwargs,output):return move_value(output,primary)
   layer.register_forward_pre_hook(before,with_kwargs=True)
   layer.register_forward_hook(after,with_kwargs=True)
  original_setup=model.setup_caches
  def setup(self,max_batch_size,max_seq_len,dtype=torch.float16):
   if max_seq_len>4096:raise ValueError('This deployment caps context at 4096 tokens')
   with torch.device('cpu'):original_setup(max_batch_size,max_seq_len,dtype)
   for layer,dev in zip(self.layers,owners):layer.attention.kv_cache.to(dev)
   for layer in self.fast_layers:layer.attention.kv_cache.to(primary)
  model.setup_caches=types.MethodType(setup,model)
  for name,value in [('temperature',.7),('top_p',.7),('repetition_penalty',1.5)]:
   setattr(model,'fixed_'+name,torch.tensor(value,device=primary,dtype=torch.float))
  model._cache_setup_done=False
  logger.info('S2-Pro sharded: main/fast cuda:0; slow 12 layers each cuda:1,2,3; context 4096; FP16')
  return model.eval(),infer.decode_one_token_ar
 infer.init_model=init_model
 original_decoder=manager.load_decoder_model
 def decoder(config_name,checkpoint_path,device):
  model=original_decoder(config_name,checkpoint_path,device='cpu')
  for module in model.modules():
   if isinstance(getattr(module,'causal_mask',None),torch.Tensor):
    module.causal_mask=module.causal_mask[:8192,:8192].clone()
  return model.to(device='cuda:4',dtype=torch.float32)
 manager.load_decoder_model=decoder
 original_decode=TTSInferenceEngine.decode_vq_tokens
 def decode(self,codes):
  return original_decode(self,codes.to(self.decoder_model.device))
 TTSInferenceEngine.decode_vq_tokens=decode
 def send(self,req,prompt_tokens,prompt_texts):
  request=dict(device=primary,max_new_tokens=min(req.max_new_tokens,1024),text=req.text,top_p=req.top_p,repetition_penalty=req.repetition_penalty,temperature=req.temperature,compile=False,iterative_prompt=req.chunk_length>0,chunk_length=req.chunk_length,prompt_tokens=prompt_tokens,prompt_text=prompt_texts)
  response_queue=queue.Queue()
  self.llama_queue.put(infer.GenerateRequest(request=request,response_queue=response_queue))
  return response_queue
 TTSInferenceEngine.send_Llama_request=send
