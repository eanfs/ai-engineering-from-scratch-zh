import {readFileSync, writeFileSync, mkdirSync, copyFileSync} from 'node:fs';
import {resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {assertDeck} from '../packages/board-kit/src/deck.ts';
import {planCamera, cameraAt} from '../packages/board-kit/src/camera.ts';

const root=resolve(dirname(fileURLToPath(import.meta.url)), '..');
const slug=process.argv[2];
if(!/^\d{2}-\d{2}$/.test(slug??''))throw Error('Expected course episode slug');
const episode=resolve(root,'episodes',slug);
const lesson=JSON.parse(readFileSync(resolve(episode,'lesson.json'),'utf8'));
const {deck}=await import(resolve(episode,'deck.ts'));
assertDeck(deck);
const fps=24, opening=5, tail=8, gap=.65, charsPerSecond=5;
const chars=lesson.reduce((n,s)=>n+s.lines.reduce((m,l)=>m+[...l].length,0),0);
// 时长由字数决定，不由场景数配额决定：重要章节字数多，就拿到更长的净时长，而不是被压进固定档位。
// 5 字/秒取自已交付配音成片的实测语速（4.89–5.67，中位 5.05），所以静音版时间轴是配音版的忠实预览。
const contentTime=chars/charsPerSecond;
const target=Math.round(opening+tail+(lesson.length-1)*gap+contentTime);
let cursor=opening;
const events=[];
const scenes=lesson.map((s,i)=>{
  const start=cursor;
  const localEvents=s.lines.map((text,beat)=>{
    const duration=contentTime*[...text].length/chars;
    const event={id:`${s.id}-${beat}`,scene:i,beat,text,start:cursor,end:cursor+duration};
    events.push(event);cursor+=duration;return event;
  });
  const end=cursor;
  if(i<lesson.length-1)cursor+=gap;
  return {...s,start,end,events:localEvents};
});
const timing={slug,mode:'silent-v1',provisional:true,fps,duration:target,openingSeconds:opening,tailSeconds:tail,
  characters:chars,charsPerSecond,
  timingBasis:`按讲稿 ${chars} 字在 ${charsPerSecond} 字/秒下推定时长；尚未生成音频，非ASR对齐。`,scenes,events};
const xml=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
for(const folder of ['authors','runs','src','assets','output','evidence'])mkdirSync(resolve(episode,folder),{recursive:true});
writeFileSync(resolve(episode,'timing-silent.json'),JSON.stringify(timing,null,2)+'\n');
copyFileSync(resolve(root,'authors/look.svs'),resolve(episode,'authors/look.svs'));
writeFileSync(resolve(episode,'package.json'),JSON.stringify({name:`@production/ep-${slug}`,version:'0.1.0',private:true,type:'module',dependencies:{'@production/board-kit':'file:../../packages/board-kit'},hypit:{activation:'./src/activation.ts'}},null,2)+'\n');
writeFileSync(resolve(episode,'src/activation.ts'),`import {createBoardPackage} from '@production/board-kit';\nimport {deck} from '../deck.ts';\nexport const hypitPackage=createBoardPackage('@production/ep-${slug}',deck);\nexport default hypitPackage;\n`);
const source=`<?svml using="@hypit/markup@1"?>
<svml>
<import as="time" from="@hypit/timeline-author@1"/>
<import as="spatial" from="@hypit/spatial@1"/>
<import as="fonts" from="@hypit/fonts-open@1"/>
<import as="film" from="@hypit/film@1"/>
<import as="render" from="@hypit/render-hyperframes@1"/>
<import as="board" from="@production/ep-${slug}@1"/>
<import as="look" source="./look.svs"/>
<time:Clock id="clock" frame-rate="${fps}"/>
<time:Timeline id="program" clock={clock} end="${target*fps}f"/>
<spatial:Canvas id="canvas" width="1280" height="720"/>
<fonts:Stack id="font" family="patrick-hand" weight="400" style="normal"><fonts:Fallback family="zcool-kuaile" weight="400" style="normal"/><fonts:Fallback family="noto-sans-sc" weight="400" style="normal"/></fonts:Stack>
<board:Scene id="whiteboard" timeline={program.timeline} canvas={canvas} font={font} title="${xml(deck.title)}" during="program">
${events.map(e=>`<board:Event id="${e.id}" scene="${lesson[e.scene].id}" beat="${e.beat}" at="${Math.round(e.start*fps)}f" text="${xml(e.text)}"/>`).join('\n')}
</board:Scene>
<film:Film id="main" canvas={canvas} timeline={program.timeline} appearance={look.film.main}><film:Track source={whiteboard.track}/></film:Film>
<render:Video id="final" composition={main.composition} timeline={program.timeline}/>
<render:Video id="probe" composition={main.composition} timeline={program.timeline} start-frame="0" end-frame-exclusive="360"/>
</svml>
`;
writeFileSync(resolve(episode,'authors/silent.svml'),source);
for(const output of ['final','probe'])writeFileSync(resolve(episode,`runs/${output==='final'?'silent':'probe'}.svrun`),`<?svml using="@hypit/run-markup@1"?>\n<svrun version="1"><author source="../authors/silent.svml"/><target output="${output}.video"/></svrun>\n`);
const stamp=t=>{const n=Math.round(t*1000);return `${String(Math.floor(n/3600000)).padStart(2,'0')}:${String(Math.floor(n/60000)%60).padStart(2,'0')}:${String(Math.floor(n/1000)%60).padStart(2,'0')},${String(n%1000).padStart(3,'0')}`};
// SRT 写到 assets/，与 dub.py 的 assets/subtitles-dubbed.srt 对齐。
// 绝不能写进 output/：成片已经把字幕烧进画面，而 <slug>-silent-v1.srt 与 <slug>-silent-v1.mp4
// 基名完全相同，播放器会自动把它当外挂字幕挂上，结果是双字幕。
writeFileSync(resolve(episode,'assets/subtitles-silent.srt'),events.map((e,i)=>`${i+1}\n${stamp(e.start)} --> ${stamp(e.end)}\n${e.text}`).join('\n\n')+'\n');
const plan=planCamera({starts:scenes.map(s=>Math.round(s.start*fps)),eventFrames:scenes.map(s=>s.events.map(e=>Math.round(e.start*fps))),end:target*fps,positions:deck.scenes.map(s=>s.pos),cfg:deck.camera});
for(let i=0;i<plan.moves.length;i++){
  const m=plan.moves[i];if(m.end<=m.start || (i && m.start<plan.moves[i-1].end))throw Error('Overlapping camera moves');
  for(const f of [m.start,m.end]){const a=cameraAt(plan,f-1e-5),b=cameraAt(plan,f+1e-5);if(Math.hypot(a.cx-b.cx,a.cy-b.cy)>.01||Math.abs(a.z-b.z)>1e-5)throw Error('Discontinuous camera');}
}
writeFileSync(resolve(episode,'evidence/camera-silent.json'),JSON.stringify({ok:true,provisional:true,moves:plan.moves},null,2)+'\n');
const manifest=JSON.parse(readFileSync(resolve(root,'package.json'),'utf8'));
manifest.dependencies[`@production/ep-${slug}`]=`file:episodes/${slug}`;
writeFileSync(resolve(root,'package.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({slug,scenes:scenes.length,events:events.length,duration:target,characters:chars,camera:'continuous',mode:'silent-v1'}));