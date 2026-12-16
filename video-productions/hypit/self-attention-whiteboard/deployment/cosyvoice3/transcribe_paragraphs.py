import json,pathlib,torch,torchaudio,whisper,time
root=pathlib.Path('/home/project/cosyvoice3/film-paragraphs')
torch.set_num_threads(4)
model=whisper.load_model('small',device='cuda:0',download_root='/home/project/cosyvoice3/asr-models')
for p in sorted(root.glob('*.wav')):
 target=p.with_suffix('.asr.json')
 if target.exists():continue
 audio,sr=torchaudio.load(str(p),backend='soundfile')
 audio=torchaudio.functional.resample(audio.mean(0),sr,16000).numpy()
 result=model.transcribe(audio,language='zh',word_timestamps=True,temperature=0,condition_on_previous_text=False,initial_prompt='自注意力，Query，Key，Value，softmax，NumPy，Transformer，Q，K，V。')
 target.write_text(json.dumps(result,ensure_ascii=False,indent=2))
 print(p.name,result['text'],flush=True)
