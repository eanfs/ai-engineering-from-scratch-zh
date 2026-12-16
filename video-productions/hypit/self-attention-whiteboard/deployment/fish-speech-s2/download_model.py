import concurrent.futures,hashlib,json,pathlib,subprocess
root=pathlib.Path('/home/project/fish-speech-s2'); dest=root/'checkpoints/s2-pro';dest.mkdir(parents=True,exist_ok=True)
files=json.loads((root/'model-files.json').read_text());info=json.loads((root/'model-info.json').read_text());rev=info['sha']
def fetch(f):
 if f['type']!='file':return
 name=f['path'];p=dest/name
 if '/' in name:raise ValueError(name)
 expected=f.get('lfs',{}).get('oid')
 if not p.exists() or p.stat().st_size!=f['size']:
  subprocess.run(['curl','-sS','-L','--fail','--retry','4','--connect-timeout','20','--speed-limit','1024','--speed-time','90','-C','-','https://hf-mirror.com/fishaudio/s2-pro/resolve/'+rev+'/'+name,'-o',str(p)],check=True)
 assert p.stat().st_size==f['size'],name
 h=hashlib.sha256()
 with p.open('rb') as stream:
  for chunk in iter(lambda:stream.read(8*1024*1024),b''):h.update(chunk)
 if expected:assert h.hexdigest()==expected,name
 print(json.dumps({'file':name,'bytes':p.stat().st_size,'sha256':h.hexdigest(),'upstream_lfs_hash_verified':bool(expected)}),flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:list(pool.map(fetch,files))
