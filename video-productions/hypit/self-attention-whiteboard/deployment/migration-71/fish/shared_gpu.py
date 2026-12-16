"""71: FP16 language model on physical GPU1; FP32 audio codec with FP16 autocast on GPU1."""
import queue
import torch


def install():
    from fish_speech.models.text2semantic import inference as infer
    from fish_speech.models.text2semantic.llama import DualARTransformer, precompute_freqs_cis
    from fish_speech.inference_engine import TTSInferenceEngine
    import tools.server.model_manager as manager

    primary = torch.device('cuda:0')

    def init_model(checkpoint_path, device, precision, compile=False):
        if compile:
            raise ValueError('This shared GPU deployment uses eager inference')
        # Avoid allocating a random FP32 copy of all parameters in host RAM.
        with torch.device('meta'):
            model = DualARTransformer.from_pretrained(checkpoint_path, load_weights=True, max_length=4096)
        cfg = model.config
        model.freqs_cis = precompute_freqs_cis(4096, cfg.head_dim, cfg.rope_base)
        model.fast_freqs_cis = precompute_freqs_cis(cfg.num_codebooks, cfg.fast_head_dim, cfg.rope_base)
        model.causal_mask = torch.ones((4096, 4096), dtype=torch.bool).tril_()
        if any(p.is_meta for p in model.parameters()):
            raise RuntimeError('Checkpoint did not materialize every parameter')
        model = model.to(device=primary, dtype=torch.float16).eval()
        for name, value in [('temperature', .7), ('top_p', .7), ('repetition_penalty', 1.2)]:
            setattr(model, 'fixed_' + name, torch.tensor(value, device=primary, dtype=torch.float))
        model._cache_setup_done = False
        return model, infer.decode_one_token_ar

    infer.init_model = init_model
    original_decoder = manager.load_decoder_model

    def decoder(config_name, checkpoint_path, device):
        model = original_decoder(config_name, checkpoint_path, device='cpu')
        for module in model.modules():
            mask = getattr(module, 'causal_mask', None)
            if isinstance(mask, torch.Tensor):
                module.causal_mask = mask[:8192, :8192].clone()
        return model.to(device=primary, dtype=torch.float32)

    manager.load_decoder_model = decoder

    def send(self, req, prompt_tokens, prompt_texts):
        request = dict(device=primary, max_new_tokens=min(req.max_new_tokens or 1024, 1024),
                       text=req.text, top_p=req.top_p, repetition_penalty=req.repetition_penalty,
                       temperature=req.temperature, compile=False, iterative_prompt=req.chunk_length > 0,
                       chunk_length=req.chunk_length, prompt_tokens=prompt_tokens, prompt_text=prompt_texts)
        response_queue = queue.Queue()
        self.llama_queue.put(infer.GenerateRequest(request=request, response_queue=response_queue))
        return response_queue

    TTSInferenceEngine.send_Llama_request = send

    def get_audio_segment(self, result):
        with torch.inference_mode(), torch.autocast('cuda', dtype=torch.float16):
            return self.decode_vq_tokens(result.codes.to(primary)).float().cpu().numpy()

    TTSInferenceEngine.get_audio_segment = get_audio_segment
