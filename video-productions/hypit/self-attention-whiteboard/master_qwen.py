"""Two-pass narration loudness mastering, preserving exact timeline duration."""
import json
from pathlib import Path
import subprocess
import wave

p = Path(__file__).parent
measurement = subprocess.run([
    'ffmpeg', '-hide_banner', '-i', str(p/'assets/narration-qwen.wav'),
    '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-',
], check=True, capture_output=True, text=True).stderr
(p/'evidence/qwen-loudness.txt').write_text(measurement)
d = json.loads(measurement[measurement.index('{'):measurement.index('}')+1])
samples = round(json.loads((p/'timing-qwen.json').read_text())['duration']*24000)
audio_filter = (
    f'loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={d["input_i"]}'
    f':measured_TP={d["input_tp"]}:measured_LRA={d["input_lra"]}'
    f':measured_thresh={d["input_thresh"]}:offset={d["target_offset"]}:linear=false,'
    f'aresample=24000,apad=whole_len={samples},atrim=end_sample={samples}'
)
subprocess.run([
    'ffmpeg', '-v', 'error', '-y', '-i', str(p/'assets/narration-qwen.wav'),
    '-af', audio_filter, '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le',
    str(p/'assets/narration-qwen-master.wav'),
], check=True)
with wave.open(str(p/'assets/narration-qwen-master.wav')) as wav:
    assert wav.getnframes() == samples
source = p/'authors/main-qwen.svml'
source.write_text(source.read_text().replace('../assets/narration-qwen.wav', '../assets/narration-qwen-master.wav'))
print('Mastered WAV at -16 LUFS target with unchanged duration')
