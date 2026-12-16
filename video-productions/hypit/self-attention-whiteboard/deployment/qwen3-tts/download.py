import concurrent.futures
import hashlib
import json
from pathlib import Path
import subprocess

root = Path('/home/project/qwen3-tts/models/Qwen3-TTS-12Hz-1.7B-CustomVoice')
files = json.loads(Path(__file__).with_name('model-manifest.json').read_text())['Data']['Files']

def digest(path):
    h = hashlib.sha256()
    with path.open('rb') as f:
        for block in iter(lambda: f.read(4*1024*1024), b''):
            h.update(block)
    return h.hexdigest()

def download(item):
    if item['Type'] != 'blob':
        return
    path = root / item['Path']
    if not path.resolve().is_relative_to(root.resolve()):
        raise ValueError('Invalid model file path')
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists() and path.stat().st_size == item['Size'] and digest(path) == item['Sha256']:
        print('Verified existing', item['Path'], flush=True)
        return
    partial = path.with_name(path.name + '.part')
    url = 'https://modelscope.cn/models/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice/resolve/' + item['Revision'] + '/' + item['Path']
    subprocess.run(['curl','-fL','--retry','3','--connect-timeout','20','--max-time','1800','-sS','-C','-','-o',str(partial),url],check=True)
    if partial.stat().st_size != item['Size'] or digest(partial) != item['Sha256']:
        raise ValueError('Model checksum mismatch: ' + item['Path'])
    partial.rename(path)
    print('Downloaded and verified', item['Path'], item['Size'], flush=True)

with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
    list(pool.map(download, files))
print('All model files verified', flush=True)
