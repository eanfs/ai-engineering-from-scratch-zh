import concurrent.futures, json, pathlib, time, urllib.request, urllib.error
base=pathlib.Path('/home/project/cosyvoice3');url='http://172.16.12.182:8097'
token=(base/'api-token').read_text().strip()
def req(path,body=None,auth=True):
 headers={'Content-Type':'application/json'}
 if auth:headers['Authorization']='Bearer '+token
 r=urllib.request.Request(url+path,headers=headers,data=json.dumps(body,ensure_ascii=False).encode() if body is not None else None)
 try:
  with urllib.request.urlopen(r,timeout=600) as res:return res.status,res.read(),dict(res.headers)
 except urllib.error.HTTPError as e:return e.code,e.read(),{}
checks={}
checks['unauthorized']=req('/v1/voices',auth=False)[0]
checks['invalid_voice']=req('/v1/audio/speech',{'input':'你好','voice':'unknown'})[0]
checks['blank']=req('/v1/audio/speech',{'input':' '})[0]
checks['too_long']=req('/v1/audio/speech',{'input':'字'*601})[0]
text='我们先把注意力想象成一次查资料。你带着问题走进资料室，每份资料都有标签，也有真正的内容。问题和标签越匹配，这份资料就越值得参考。自注意力做的事情也类似：让每个词看看上下文，再决定从哪些位置取信息。接下来，我们就用矩阵乘法，把这个过程一步一步写出来。'
start=time.monotonic()
with concurrent.futures.ThreadPoolExecutor(max_workers=1) as pool:
 future=pool.submit(req,'/v1/audio/speech',{'input':text})
 for _ in range(100):
  if future.done():break
  if json.loads(req('/health')[1]).get('busy'):
   checks['busy']=req('/v1/audio/speech',{'input':'你好'})[0];break
  time.sleep(.2)
 status,data,headers=future.result()
checks['synthesis']=status
checks['elapsed_seconds']=round(time.monotonic()-start,2)
checks['headers']={k:v for k,v in headers.items() if k.lower().startswith('x-')}
if status==200:
 assert data[:4]==b'RIFF' and data[8:12]==b'WAVE'
 (base/'sample-self-attention.wav').write_bytes(data)
else:checks['error']=data.decode(errors='replace')
(base/'verification.json').write_text(json.dumps(checks,ensure_ascii=False,indent=2))
print(json.dumps(checks,ensure_ascii=False,indent=2))
assert checks['unauthorized']==401 and checks['invalid_voice']==422 and checks['blank']==422 and checks['too_long']==422 and checks.get('busy')==429 and status==200
