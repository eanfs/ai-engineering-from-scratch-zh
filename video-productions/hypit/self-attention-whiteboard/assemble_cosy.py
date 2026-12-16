"""Assemble paragraph performances and locate original scene beats using ASR word times."""
import array,difflib,json,math,pathlib,re,sys,unicodedata,wave
from opencc import OpenCC
converter=OpenCC('t2s')
root=pathlib.Path(__file__).parent;build=sys.argv[1]
scenes=json.loads((root/'lesson.json').read_text());rate=24000;cursor=0;chunks=[];events=[];audit=[]
def clean(s):return ''.join(c.lower() for c in unicodedata.normalize('NFKC',converter.convert(s)) if c.isalnum())
for i,scene in enumerate(scenes):
 p=root/'assets/cosy'/(scene['id']+'.wav')
 with wave.open(str(p)) as w:
  assert (w.getnchannels(),w.getsampwidth(),w.getframerate())==(1,2,rate)
  n=w.getnframes();audio=w.readframes(n)
 asr=json.loads(p.with_suffix('.asr.json').read_text())
 observed='';times=[]
 for seg in asr['segments']:
  for word in seg.get('words',[]):
   text=clean(word['word'])
   for j,c in enumerate(text):
    observed+=c;times.append(word['start']+(word['end']-word['start'])*j/max(1,len(text)))
 lines=[clean(line) for line in scene['lines']];target=''.join(lines)
 matches=difflib.SequenceMatcher(None,target,observed,autojunk=False).get_matching_blocks()
 mapping={a+k:b+k for a,b,size in matches for k in range(size)}
 coverage=len(mapping)/len(target)
 if coverage<.65:raise ValueError(f'Low ASR agreement {scene["id"]}: {coverage}')
 boundaries=[0.0];offset=0
 for line in lines[:-1]:
  offset+=len(line)
  candidates=[j for j in range(offset,min(offset+10,len(target))) if j in mapping]
  if not candidates:raise ValueError(f'No boundary anchor {scene["id"]}: {offset}')
  j=candidates[0];t=times[mapping[j]]
  if j>offset:t=max(boundaries[-1]+.2,t-(j-offset)*.17)
  boundaries.append(t)
 boundaries.append(n/rate)
 if any(b-a<2 for a,b in zip(boundaries,boundaries[1:])):raise ValueError(f'Bad boundaries {scene["id"]} {boundaries}')
 scene['start']=cursor/rate;scene['events']=[]
 for beat,line in enumerate(scene['lines']):
  e={'id':f'{scene["id"]}-{beat}','scene':i,'beat':beat,'start':cursor/rate+boundaries[beat],'end':cursor/rate+boundaries[beat+1],'text':line}
  scene['events'].append(e);events.append(e)
 chunks.append(audio);cursor+=n
 # No inserted silence inside a paragraph; only a short chapter breathing gap.
 gap=round(rate*(1.0 if i==11 else .65));chunks.append(bytes(gap*2));cursor+=gap
 scene['end']=cursor/rate
 audit.append({'scene':scene['id'],'coverage':round(coverage,4),'boundaries':boundaries,'recognized':asr['text']})
duration=math.ceil(cursor/rate*24)/24;chunks.append(bytes((round(duration*rate)-cursor)*2))
with wave.open(str(root/'assets/narration-cosy.wav'),'wb') as w:w.setparams((1,2,rate,0,'NONE','not compressed'));w.writeframes(b''.join(chunks))
timing={'duration':duration,'voice_build':build,'voice':'CosyVoice official Chinese reference','model':'Fun-CosyVoice3-0.5B-2512','scenes':scenes,'events':events}
(root/'timing-cosy.json').write_text(json.dumps(timing,ensure_ascii=False,indent=2)+'\n')
(root/'evidence/cosy-alignment.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2)+'\n')
def stamp(t):
 ms=round(t*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
(root/'assets/subtitles-cosy.srt').write_text('\n\n'.join(f'{i+1}\n{stamp(e["start"])} --> {stamp(e["end"])}\n{e["text"]}' for i,e in enumerate(events))+'\n')
s=(root/'authors/main-qwen.svml').read_text().replace('../assets/narration-qwen-master.wav','../assets/narration-cosy.wav')
s=re.sub(r'(<time:Timeline[^>]* end=")\d+f',lambda m:m[1]+str(round(duration*24))+'f',s)
for e in events:
 s,count=re.subn(r'(<board:Event id="'+re.escape(e['id'])+r'"[^>]* at=")\d+f',lambda m:m[1]+str(round(e['start']*24))+'f',s)
 assert count==1
(root/'authors/main-cosy.svml').write_text(s)
(root/'runs/final-cosy.svrun').write_text('<?svml using="@hypit/run-markup@1"?>\n<svrun version="1"><author source="../authors/main-cosy.svml"/><target output="final.video"/></svrun>\n')
(root/'TIMELINE-COSY.md').write_text('# CosyVoice 3 时间线\n\n'+'\n'.join(f'{s["start"]:.3f}–{s["end"]:.3f} 秒：{s["title"]}' for s in scenes)+'\n\n按12段生成，段内保留模型停顿；以Whisper small词时间和讲稿字符匹配定位36个画面事件，属于ASR辅助对齐，不是人工听审或精确强制对齐。证据 evidence/cosy-alignment.json。\n')
print(json.dumps({'duration':duration,'frames':round(duration*24),'minimum_ASR_agreement':min(a['coverage'] for a in audit)},ensure_ascii=False))
