"""Run on 182. Keep the bearer token out of logs and process arguments."""
import json,time,urllib.request,urllib.error,wave
from pathlib import Path
root=Path('/home/project/fish-speech-s2');token=(root/'api-token').read_text().strip();base='http://172.16.12.71:8098'
result={}
try:
 urllib.request.urlopen(base+'/v1/health',timeout=15)
 result['unauthenticated_status']=200
except urllib.error.HTTPError as e:result['unauthenticated_status']=e.code
assert result['unauthenticated_status'] in (401,403)
req=urllib.request.Request(base+'/v1/health',headers={'Authorization':'Bearer '+token})
with urllib.request.urlopen(req,timeout=30) as r:result['health']=json.load(r)
text='你好，这是语音测试。今天，我们一起理解自注意力，让复杂的知识变得清楚、自然。'
body={'text':text,'format':'wav','max_new_tokens':512,'seed':42,'streaming':False,'top_p':0.7,'temperature':0.7,'repetition_penalty':1.2}
req=urllib.request.Request(base+'/v1/tts',data=json.dumps(body,ensure_ascii=False).encode(),headers={'Authorization':'Bearer '+token,'Content-Type':'application/json'})
start=time.monotonic()
with urllib.request.urlopen(req,timeout=3600) as r:
 audio=r.read();result['status']=r.status;result['content_type']=r.headers.get('Content-Type')
result['generation_seconds']=round(time.monotonic()-start,2)
p=root/'sample-chinese.wav';p.write_bytes(audio)
import soundfile as sf,numpy as np
samples,sr=sf.read(p);result.update({'sample_rate':sr,'duration_seconds':len(samples)/sr,'peak':float(np.max(np.abs(samples))),'finite':bool(np.isfinite(samples).all()),'text':text,'device':'physical GPU1: FP16 language model and FP32 codec with FP16 autocast','model':'fishaudio/s2-pro','voice':'unconditioned, seed 42'})
assert result['status']==200 and result['duration_seconds']>1 and result['finite']
(root/'verification.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
print(json.dumps(result,ensure_ascii=False,indent=2))
