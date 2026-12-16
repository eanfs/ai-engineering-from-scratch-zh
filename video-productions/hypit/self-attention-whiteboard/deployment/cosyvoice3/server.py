"""Private LAN CosyVoice 3 service, fixed official reference and bounded concurrency."""
import io, logging, os, secrets, threading, time
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Literal
import torch
import soundfile as sf
from fastapi import FastAPI, Header, HTTPException, Depends
from fastapi.responses import Response
from pydantic import BaseModel, Field, ConfigDict
from cosyvoice.cli.cosyvoice import AutoModel

BASE=Path('/home/project/cosyvoice3')
MODEL_ID='FunAudioLLM/Fun-CosyVoice3-0.5B-2512'
TOKEN=(BASE/'api-token').read_text().strip()
if len(TOKEN)<32:raise RuntimeError('Missing service credential')
lock=threading.Lock()
engine=None
logging.getLogger().setLevel(logging.WARNING)

@asynccontextmanager
async def lifespan(app):
 global engine
 torch.set_num_threads(4)
 engine=AutoModel(model_dir=str(BASE/'model'),fp16=True,load_trt=False,load_vllm=False)
 engine.add_zero_shot_spk('You are a helpful assistant.<|endofprompt|>希望你以后能够做的比我还好呦。',str(BASE/'src/asset/zero_shot_prompt.wav'),'default')
 # Fixed prompt is cached; the large audio tokenizer is no longer needed at runtime.
 del engine.frontend.speech_tokenizer_session
 yield
 engine=None

app=FastAPI(lifespan=lifespan,docs_url=None,redoc_url=None,openapi_url=None)
def authorize(authorization: str=Header(default='')):
 if not secrets.compare_digest(authorization,'Bearer '+TOKEN):raise HTTPException(401,'Invalid API credential')
class Speech(BaseModel):
 model_config=ConfigDict(extra="forbid")
 model: Literal['FunAudioLLM/Fun-CosyVoice3-0.5B-2512']='FunAudioLLM/Fun-CosyVoice3-0.5B-2512'
 input: str=Field(min_length=1,max_length=600)
 voice: Literal['default']='default'
 response_format: Literal['wav']='wav'
 speed: float=Field(default=1.0,ge=0.8,le=1.2)

@app.get('/health')
def health():return {'status':'ready' if engine else 'loading','model':MODEL_ID,'busy':lock.locked()}
@app.get('/v1/models',dependencies=[Depends(authorize)])
def models():return {'data':[{'id':MODEL_ID,'object':'model'}]}
@app.get('/v1/voices',dependencies=[Depends(authorize)])
def voices():return {'voices':[{'id':'default','description':'Official CosyVoice Chinese reference voice','language':'zh'}]}
@app.post('/v1/audio/speech',dependencies=[Depends(authorize)])
def speech(body:Speech):
 if not body.input.strip():raise HTTPException(422,'Input is blank')
 if not lock.acquire(blocking=False):raise HTTPException(429,'Synthesis busy; retry later')
 try:
  start=time.monotonic()
  with torch.inference_mode():
   chunks=engine.inference_zero_shot(body.input,'','',zero_shot_spk_id='default',stream=False,speed=body.speed)
   parts=[x['tts_speech'].detach().float().cpu() for x in chunks]
   if not parts:raise RuntimeError('No speech output')
   audio=torch.cat(parts,dim=1).squeeze(0).numpy()
  out=io.BytesIO();sf.write(out,audio,engine.sample_rate,format='WAV',subtype='PCM_16')
  return Response(out.getvalue(),media_type='audio/wav',headers={'X-Audio-Duration':str(round(len(audio)/engine.sample_rate,3)),'X-Generation-Seconds':str(round(time.monotonic()-start,3))})
 except Exception:
  logging.exception('Synthesis failed')
  raise HTTPException(500,'Synthesis failed; consult server logs')
 finally:
  torch.cuda.empty_cache()
  lock.release()
