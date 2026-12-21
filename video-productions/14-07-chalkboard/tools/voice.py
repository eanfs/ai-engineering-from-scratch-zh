"""Generate the narration with the MiniMax TTS connector and download the wav files.
usage: python3 tools/voice.py   (from the project folder; needs the MiniMax connector signed in)
"""
import json, os, subprocess, urllib.request
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.expanduser('~/.minimax/bin/mcode-tools')
lines = json.load(open(os.path.join(HERE, 'voice', 'lines.json'), encoding='utf-8'))
req = {'requests': [{'text': l['text'], 'voice_id': 'male-qn-qingse', 'speed': .95, 'emotion': 'neutral', 'output_file': l['id'] + '.mp3'} for l in lines]}
res = json.loads(subprocess.check_output([TOOLS, 'connector', 'call', 'connector__matrix__batch_text_to_audio', '--args', json.dumps(req, ensure_ascii=False)]))
os.makedirs(os.path.join(HERE, 'voice', 'raw'), exist_ok=True)
os.makedirs(os.path.join(HERE, 'voice', 'out'), exist_ok=True)
for it in res['success_items']:
    sid = it['file_name'].split(' ')[0].replace('.mp3', '')
    url = json.loads(subprocess.check_output([TOOLS, 'get_asset_url', it['node_id']]))['download_url']
    mp3 = os.path.join(HERE, 'voice', 'raw', sid + '.mp3')
    urllib.request.urlretrieve(url, mp3)
    subprocess.check_call(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', mp3, '-ar', '48000', '-ac', '1', os.path.join(HERE, 'voice', 'out', sid + '.wav')])
    print('voice', sid)