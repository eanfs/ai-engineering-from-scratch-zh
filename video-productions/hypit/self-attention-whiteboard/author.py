import json,html,pathlib
p=pathlib.Path(__file__).parent;d=json.loads((p/'timing.json').read_text());x=html.escape
imports={'time':'timeline-author','spatial':'spatial','fonts':'fonts-open','media':'media','pipeline':'media-pipeline','audio':'audio-track','film':'film','render':'render-hyperframes'}
s='<?svml using="@hypit/markup@1"?>\n<svml>\n'+''.join(f'<import as="{a}" from="@hypit/{b}@1"/>\n' for a,b in imports.items())
s+='''<import as="board" from="@production/whiteboard@1"/>
<import as="look" source="./look.svs"/>
<time:Clock id="clock" frame-rate="24"/>
'''
s+=f'<time:Timeline id="program" clock={{clock}} end="{round(d["duration"]*24)}f"/>\n'
s+='''<spatial:Canvas id="canvas" width="1280" height="720"/>
<fonts:Stack id="font" family="patrick-hand" weight="400" style="normal"><fonts:Fallback family="zcool-kuaile" weight="400" style="normal"/><fonts:Fallback family="noto-sans-sc" weight="400" style="normal"/></fonts:Stack>
<media:Audio id="narration" src="../assets/narration.wav"/>
<pipeline:Normalize id="voice" source={narration} video="none" audio="default" span-authority="audio" clock={clock}/>
<audio:Track id="voice-track" timeline={program.timeline}><audio:Item source={voice.media} during="program" playback="once"/></audio:Track>
<board:Scene id="whiteboard" timeline={program.timeline} canvas={canvas} font={font} title="从零实现 Self-Attention" during="program">
'''
for e in d['events']:
 s+=f'<board:Event id="{e["id"]}" scene="{d["scenes"][e["scene"]]["id"]}" beat="{e["beat"]}" at="{round(e["start"]*24)}f" text="{x(e["text"],quote=True)}"/>\n'
s+='''</board:Scene>
<film:Film id="main" canvas={canvas} timeline={program.timeline} appearance={look.film.main}><film:Track source={whiteboard.track}/><film:Track source={voice-track.audio}/></film:Film>
<render:Video id="final" composition={main.composition} timeline={program.timeline}/>
</svml>
'''
(p/'authors/main.svml').write_text(s)
(p/'authors/look.svs').write_text('<?svml using="@hypit/svs@1"?>\n<sheet version="1">film.main { background: #fffefa; }</sheet>')
(p/'runs/final.svrun').write_text('<?svml using="@hypit/run-markup@1"?>\n<svrun version="1"><author source="../authors/main.svml"/><target output="final.video"/></svrun>')
(p/'SCRIPT.md').write_text('# 中文旁白\n\n'+'\n\n'.join('## '+s['title']+'\n\n'+'\n\n'.join(s['lines']) for s in d['scenes']))
(p/'TIMELINE.md').write_text('# 成片时间线\n\n'+'\n'.join(f'{s["start"]:.3f}–{s["end"]:.3f} 秒：{s["title"]}' for s in d['scenes'])+'\n\n以逐句合成 WAV 实测时长定位句首事件，24 fps 四舍五入；不是词级强制对齐。')
