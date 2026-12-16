import concurrent.futures, hashlib, json, pathlib, urllib.request, urllib.parse, time
root=pathlib.Path('/home/project/cosyvoice3/wetext');root.mkdir(exist_ok=True)
files=json.load(open('/home/project/cosyvoice3/wetext-manifest.json'))['Data']['Files']
skip={'flow.decoder.estimator.fp32.onnx','llm.rl.pt','speech_tokenizer_v3.batch.onnx','.gitattributes','README.md','asset/dingding.png'}
def download(f):
 name=f['Path']
 if name not in {'zh/tn/tagger.fst','zh/tn/verbalizer.fst','en/tn/tagger.fst','en/tn/verbalizer.fst'}:return
 p=root/name;p.parent.mkdir(parents=True,exist_ok=True)
 def valid():return p.exists() and p.stat().st_size==f['Size'] and hashlib.file_digest(p.open('rb'),'sha256').hexdigest()==f['Sha256']
 if valid():print('verified',name,flush=True);return
 url='https://modelscope.cn/api/v1/models/pengzhendong/wetext/repo?Revision=master&FilePath='+urllib.parse.quote(name)
 for attempt in range(4):
  try:
   with urllib.request.urlopen(url,timeout=90) as r,p.with_suffix(p.suffix+'.part').open('wb') as out:
    while chunk:=r.read(4*1024*1024):out.write(chunk)
   p.with_suffix(p.suffix+'.part').replace(p)
   if not valid():raise RuntimeError('hash mismatch '+name)
   print('verified',name,f['Size'],flush=True);return
  except Exception as e:
   print('retry',name,str(e),flush=True)
   if attempt==3:raise
   time.sleep(2)
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:list(ex.map(download,files))
