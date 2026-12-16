import concurrent.futures,json,pathlib,subprocess,sys,wave
root=pathlib.Path(__file__).parent;build=sys.argv[1];assets=root/'assets/cosy';assets.mkdir(exist_ok=True)
def export(s):
 p=assets/(s['id']+'.wav');receipt=p.with_suffix('.build')
 if not p.exists() or not receipt.exists() or receipt.read_text()!=build:
  subprocess.run(['node','/Users/lirichen/Work/GithubRepo/hypit/bin/hypit.mjs','get',build,'--output','voice-'+s['id']+'.audio','--to',str(p)],check=True,stdout=subprocess.DEVNULL)
  receipt.write_text(build)
 with wave.open(str(p)) as w:print(s['id'],w.getnframes()/w.getframerate(),flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:list(ex.map(export,json.loads((root/'lesson.json').read_text())))
