#!/usr/bin/env node
/**
 * Export a standalone canvas preview for one episode.
 *
 * Usage: node tools/preview-canvas.mjs <slug>
 *
 * Writes into episodes/<slug>/evidence/canvas-preview/:
 *   preview.html    整画布动画预览（自包含，双击即可看）
 *                     底部滑块可逐帧翻看；← → 步进 1 帧，Shift+← → 步进 24 帧（1 秒），Home / End 跳首尾
 *                     支持 ?frame=N 直接落到某一帧
 *   scene-NN.svg    单场景图形（仅描边，文字见 preview.html）
 *   world.svg       整张画布一次看全（所有场景按世界坐标平铺）
 *
 * 相机与时间轴取自 timing-silent.json（未生成音频时的推算值）；配音版成片以 timing-dubbed.json 为准。
 * 版式刻意与 packages/board-kit/src/render.ts 的 CSS 对齐：.world 必须有显式宽高、.reveal 必须带 width 且不 nowrap，
 * 否则 CJK 文本会逐字换行，预览就不再反映成片。
 */
import {readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync} from 'node:fs';
import {resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createBoardGraphics} from '../packages/board-kit/src/primitives.ts';
import {defaultTheme} from '../packages/board-kit/src/theme.ts';
import {planCamera} from '../packages/board-kit/src/camera.ts';
import {resolveStyle} from '../packages/board-kit/src/deck.ts';

const root=resolve(dirname(fileURLToPath(import.meta.url)), '..');
const slug=process.argv[2];
if(!/^(03|07|14)-\d{2}$/.test(slug??''))throw Error('Expected course episode slug');
const episode=resolve(root,'episodes',slug);
const {deck}=await import(resolve(episode,'deck.ts'));
const timing=JSON.parse(readFileSync(resolve(episode,'timing-silent.json'),'utf8'));
const fps=timing.fps;
const out=resolve(episode,'evidence/canvas-preview');
mkdirSync(out,{recursive:true});

// 必须与 render.ts 走同一套解析，否则预览与成片风格会不一致。
const style=resolveStyle(deck);
const graphics=createBoardGraphics({theme:deck.theme,font:{faces:[]},hand:style.hand,rough:style.rough});
const panels=deck.scenes.map(scene=>{
  const drawn=graphics.drawScene(scene);
  return {pos:scene.pos,strokes:drawn.strokes,labels:drawn.labels};
});
const texts=graphics.texts;

// 事件帧取自时间轴：e.scene 已是下标，e.start 是秒。
const events=timing.events.map(e=>({scene:e.scene,beat:e.beat,frame:Math.round(e.start*fps)}));
const starts=timing.scenes.map((_,i)=>events.find(e=>e.scene===i)?.frame??0);
const end=Math.round(timing.duration*fps);
const positions=panels.map(p=>p.pos);
const plan=planCamera({starts,eventFrames:timing.scenes.map((_,i)=>events.filter(e=>e.scene===i).map(e=>e.frame)),end,positions,cfg:deck.camera});

const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

const bg=deck.theme.background;
panels.forEach((p,i)=>writeFileSync(resolve(out,`scene-${String(i+1).padStart(2,'0')}.svg`),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 620" width="1280" height="620"><rect width="1280" height="620" fill="${bg}"/>${p.strokes.join('')}</svg>\n`));

const xs=positions.map(p=>p.x), ys=positions.map(p=>p.y);
const vx=Math.min(...xs)-200, vy=Math.min(...ys)-400;
const vw=Math.max(...xs)+1280+200-vx, vh=Math.max(...ys)+620+200-vy;
writeFileSync(resolve(out,'world.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${vy} ${vw} ${vh}" width="1200" height="${Math.round(1200*vh/vw)}">`+
  `<rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="${bg}"/>`+
  panels.map(p=>`<g transform="translate(${p.pos.x},${p.pos.y})"><rect width="1280" height="620" fill="${bg}"/>${p.strokes.join('')}</g>`).join('')+
  `</svg>\n`);

// 片头标题与 render.ts 保持同一套算法与宽度（CJK 记 1、ASCII 记 0.55，按 1040px 反推字号，上限 72）。
const titleSize=Math.min(72,1040/[...deck.title].reduce((n,c)=>n+(/[\x00-\x7f]/.test(c)?0.55:1),0));

writeFileSync(resolve(out,'preview.html'),`<!doctype html><meta charset="utf-8"><title>${esc(slug)} canvas preview</title>
<style>
html,body{margin:0;background:#111}
#stage{width:1280px;height:720px;background:${bg};overflow:hidden;position:relative}
.world{position:absolute;width:${deck.world.width}px;height:${deck.world.height}px;transform-origin:0 0}
.panel{position:absolute;width:1280px;height:620px}
.panel svg{width:1280px;height:620px;overflow:visible}
.reveal{font-family:"Patrick Hand","ZCOOL KuaiLe","Noto Sans SC",cursive}
.pen{position:absolute;width:12px;height:90px;background:linear-gradient(90deg,#ced2ce,#fff,#b9c0b7);transform:rotate(33deg);transform-origin:bottom center;border:1px solid #8f988c;border-radius:3px;filter:drop-shadow(3px 5px 1px rgba(40,40,40,.28));z-index:5;pointer-events:none}
.pen i{position:absolute;bottom:-15px;left:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:15px solid #6aaa3c}
#bar{display:flex;align-items:center;gap:12px;width:1280px;padding:10px 0 14px;font:13px/1 ui-monospace,monospace;color:#bbb}
#bar input{flex:1;accent-color:#74ab45}
#bar .at{min-width:190px}
</style>
<div id="stage"><div class="world" id="world"></div><div class="pen" id="pen"><i></i></div></div>
<div id="bar"><input id="scrub" type="range" min="0" max="${end}" value="0"><span class="at" id="at"></span></div>
<script>
const panels = ${JSON.stringify(panels)};
const texts = ${JSON.stringify(texts)};
const events = ${JSON.stringify(events)};
const starts = ${JSON.stringify(starts)};
const plan = ${JSON.stringify(plan)};
const END = ${end};
const sceneLabels = ${JSON.stringify(timing.scenes.map(s=>({id:s.id,title:s.title})))};
const titleText = ${JSON.stringify(deck.title)}, subText = ${JSON.stringify(deck.subtitle)};

const positions = panels.map(p => p.pos);
const textOf = id => texts.find(t => t.id === id);
const world = document.getElementById('world');
world.innerHTML = panels.map((p,i) => {
  const labels = p.labels.map(html => {
    const left = /left:(\\d+)/.exec(html)[1], top = /top:(\\d+)/.exec(html)[1], width = /width:(\\d+)/.exec(html)[1], beat = /data-beat="(\\d+)"/.exec(html)[1];
    const id = /\\{\\{([^}]+)\\}\\}/.exec(html)[1];
    const rec = textOf(id);
    const size = rec.style.find(s => s.name==='font-size').value;
    const color = rec.style.find(s => s.name==='color').value;
    return '<div class="reveal" data-beat="'+beat+'" data-scene="'+i+'" style="position:absolute;left:'+left+'px;top:'+top+'px;width:'+width+'px;font-size:'+size+';color:'+color+'">'+rec.text+'</div>';
  }).join('');
  return '<section class="panel" data-scene="'+i+'" style="left:'+p.pos.x+'px;top:'+p.pos.y+'px"><svg viewBox="0 0 1280 620">'+p.strokes.join('')+'</svg>'+labels+'</section>';
}).join('') + '<div class="open-title" style="position:absolute;left:120px;top:-245px;width:1900px;font-size:${titleSize}px;color:#252b28;font-family:Patrick Hand,ZCOOL KuaiLe,Noto Sans SC,cursive">'+titleText+'</div><div class="open-sub" style="position:absolute;left:130px;top:-125px;width:1900px;font-size:34px;color:#74ab45;font-family:Patrick Hand,ZCOOL KuaiLe,Noto Sans SC,cursive">'+subText+'</div>';
const clamp = x => Math.max(0, Math.min(1, x));
const smoother = t => t*t*t*(t*(t*6-15)+10);
function camera(frame){
  let pose = plan.opening;
  for (const m of plan.moves) {
    if (frame < m.start) break;
    if (frame >= m.end) { pose = m.to; continue; }
    const u = clamp((frame-m.start)/(m.end-m.start)), t = smoother(u);
    const baseline = Math.exp(Math.log(m.from.z)*(1-t)+Math.log(m.to.z)*t);
    const midpoint = Math.sqrt(m.from.z*m.to.z);
    const dip = Math.max(0, Math.log(midpoint/m.wide));
    pose = { cx: m.from.cx+(m.to.cx-m.from.cx)*t, cy: m.from.cy+(m.to.cy-m.from.cy)*t, z: baseline*Math.exp(-dip*Math.sin(Math.PI*t)**2) };
    break;
  }
  return pose;
}
const paths = [...world.querySelectorAll('path')];
paths.forEach(el => { if (el.classList.contains('draw')) { const len = el.getTotalLength(); el.dataset.len = String(len); el.style.strokeDasharray = String(len); el.style.strokeDashoffset = String(len); }});
function frameAt(frame){
  const pose = camera(frame);
  const tx = 640 - pose.cx*pose.z, ty = 310 - pose.cy*pose.z;
  world.style.transform = 'translate('+tx+'px,'+ty+'px) scale('+pose.z+')';
  let ci = 0;
  events.forEach((e,i) => { if (e.frame <= frame) ci = i; });
  const scene = events[ci] ? events[ci].scene : 0;
  document.querySelectorAll('.panel').forEach((p,i) => { p.style.visibility = frame >= starts[i]-36 ? 'visible' : 'hidden'; });
  let pen = null;
  paths.forEach(el => {
    const panel = el.closest('.panel');
    const si = panel ? +panel.dataset.scene : 0;
    const beat = +(el.dataset.beat||0);
    const evt = events.find(e => e.scene===si && e.beat===beat);
    const start = (evt ? evt.frame : 1e9);
    const age = frame-start;
    if (el.classList.contains('stamp')) {
      const r = clamp(age/8);
      el.style.opacity = age>=0 ? '1' : '0';
      el.style.transform = 'scale('+(1.32-0.32*smoother(r))+')';
      el.style.transformBox = 'fill-box';
      el.style.transformOrigin = 'center';
      return;
    }
    if (el.classList.contains('travel')) {
      const r = clamp(age/32), e = smoother(r);
      el.style.opacity = age>=0 ? '1' : '0';
      el.style.transform = 'translate('+(+(el.dataset.dx||0)*e)+'px,0)';
      if (age>=0 && r<1) pen = { x: positions[si].x+(+el.dataset.x)+(+(el.dataset.dx)*e)+40, y: positions[si].y+(+el.dataset.y)+16 };
      return;
    }
    const len = +(el.dataset.len||0);
    const dur = len ? Math.max(10, Math.min(30, len/15)) : 16;
    const r = clamp(age/dur);
    el.style.opacity = age>=0 ? '1' : '0';
    if (len) {
      el.style.strokeDashoffset = String(len*(1-r));
      el.style.fillOpacity = String(Math.max(0, r));
      if (si===scene && r>0 && r<1) {
        const pt = el.getPointAtLength(len*r);
        pen = { x: positions[si].x+pt.x, y: positions[si].y+pt.y };
      }
    }
  });
  world.querySelectorAll('.reveal').forEach(el => {
    const si = +el.dataset.scene, beat = +el.dataset.beat;
    const evt = events.find(e => e.scene===si && e.beat===beat);
    const age = frame - (evt ? evt.frame : 1e9);
    const r = clamp(age/16);
    el.style.opacity = age>=0 ? '1' : '0';
    el.style.clipPath = 'inset(0 '+((1-r)*100)+'% 0 0)';
  });
  const title = world.querySelector('.open-title'), sub = world.querySelector('.open-sub');
  const titleAge = frame-12, subAge = frame-56;
  title.style.opacity = titleAge>=0 ? '1' : '0';
  title.style.clipPath = 'inset(0 '+((1-clamp(titleAge/40))*100)+'% 0 0)';
  sub.style.opacity = subAge>=0 ? '1' : '0';
  sub.style.clipPath = 'inset(0 '+((1-clamp(subAge/26))*100)+'% 0 0)';
  const penEl = document.getElementById('pen');
  if (pen && pose.z>0.42) {
    penEl.style.opacity = '1';
    penEl.style.left = (tx+pen.x*pose.z-8)+'px';
    penEl.style.top = (ty+pen.y*pose.z-104)+'px';
  } else penEl.style.opacity = '0';
  document.body.dataset.frame = String(frame);
}
window.frameAt = frameAt;
window.END = END;
const scrub = document.getElementById('scrub'), at = document.getElementById('at');
function show(frame){
  frame = Math.max(0, Math.min(END, Math.round(frame)));
  frameAt(frame);
  scrub.value = String(frame);
  let si = 0; events.forEach(e => { if (e.frame <= frame) si = e.scene; });
  const sc = sceneLabels[si];
  at.textContent = 'f '+frame+' / '+END+'   '+(sc?sc.id+' '+(si+1)+'/'+sceneLabels.length+' '+sc.title:'');
}
scrub.addEventListener('input', e => show(+e.target.value));
addEventListener('keydown', e => {
  const step = e.shiftKey ? 24 : 1;
  if (e.key === 'ArrowRight') { show(+scrub.value + step); e.preventDefault(); }
  if (e.key === 'ArrowLeft') { show(+scrub.value - step); e.preventDefault(); }
  if (e.key === 'Home') { show(0); e.preventDefault(); }
  if (e.key === 'End') { show(END); e.preventDefault(); }
});
show(new URLSearchParams(location.search).get('frame') ?? 0);
</script>
`);

// 目录里残留的 PNG 是旧一版 deck 的浏览器截图，本工具不生成 PNG（需浏览器）。
// 留着会让目录自相矛盾，所以清掉；需要时用浏览器重新截 preview.html。
for(const f of readdirSync(out)) if(f.endsWith('.png')) rmSync(resolve(out,f));

console.log(JSON.stringify({slug,scenes:panels.length,events:events.length,frames:end,out}));
