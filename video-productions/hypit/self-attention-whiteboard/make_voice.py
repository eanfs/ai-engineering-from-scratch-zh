import json,subprocess,wave,math,pathlib
root=pathlib.Path(__file__).parent
scenes=json.loads((root/'lesson.json').read_text())
rate=24000; cursor=0; chunks=[]; events=[]
for i,s in enumerate(scenes):
 s['start']=cursor/rate;s['events']=[]
 for j,line in enumerate(s['lines']):
  base=root/'assets'/f'voice-{i:02}-{j}'
  base.with_suffix('.txt').write_text(line)
  subprocess.run(['say','-v','Tingting','-r','205','-f',str(base.with_suffix('.txt')),'-o',str(base.with_suffix('.aiff'))],check=True)
  subprocess.run(['ffmpeg','-v','error','-y','-i',str(base.with_suffix('.aiff')),'-ar',str(rate),'-ac','1',str(base.with_suffix('.wav'))],check=True)
  with wave.open(str(base.with_suffix('.wav'))) as f:b=f.readframes(f.getnframes())
  e={'id':s['id']+'-'+str(j),'scene':i,'beat':j,'start':cursor/rate,'end':(cursor+len(b)//2)/rate,'text':line}
  s['events'].append(e);events.append(e);chunks.append(b);cursor+=len(b)//2
  silence=int(rate*(1.1 if j==2 else .55));chunks.append(bytes(silence*2));cursor+=silence
 s['end']=cursor/rate
 print(i,s['id'],round(s['start'],2),round(s['end'],2),flush=True)
extra=math.ceil(cursor/rate*24)/24-cursor/rate
chunks.append(bytes(round(extra*rate)*2))
with wave.open(str(root/'assets/narration.wav'),'w') as f:f.setparams((1,2,rate,0,'NONE','not compressed'));f.writeframes(b''.join(chunks))
(root/'timing.json').write_text(json.dumps({'duration':math.ceil(cursor/rate*24)/24,'scenes':scenes,'events':events},ensure_ascii=False,indent=2))
