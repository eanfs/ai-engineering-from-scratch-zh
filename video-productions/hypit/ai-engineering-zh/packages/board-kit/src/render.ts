import {sealVisualTrack} from '@hypit/hypit/composition';
import {browserProgram} from '@hypit/hypit/hyperframes';
import {assertDeck, resolveStyle, type Deck} from './deck.ts';
import {createBoardGraphics} from './primitives.ts';
import {planCamera, cameraAt} from './camera.ts';
export type Event={id:string;scene:string;text:string;beat:string;at:any};
export type BoardOptions={id:string;title:string;entranceFrames:number};
export function renderBoard(timeline:any,canvas:any,window:any,font:any,events:Event[],options:BoardOptions,deck:Deck){
assertDeck(deck);
const {ink,green,blue,purple,red}=deck.theme;
const spotify=deck.camera.motion==='spotify';
const positions=deck.scenes.map(s=>s.pos), ids=deck.scenes.map(s=>s.id);
const style=resolveStyle(deck);
const graphics=createBoardGraphics({theme:deck.theme,font,hand:style.hand,rough:style.rough});
const collected=deck.scenes.map(s=>graphics.drawScene(s));
let order=graphics.texts.length+1, children:any[]=graphics.texts.map(t=>({...t,order:t.order+1}));
const panels=collected.map((p,i)=>`<section class="panel" data-scene="${i}" style="left:${p.pos.x}px;top:${p.pos.y}px"><svg viewBox="0 0 1280 620">${p.strokes.join('')}</svg>${p.labels.join('')}</section>`);
const relativeEvents=events.map(e=>({scene:ids.indexOf(e.scene),beat:Number(e.beat),frame:e.at.frame-window.span.startFrame}));
if(relativeEvents.some(e=>e.scene<0))throw new Error('Unknown scene');
const starts=ids.map((_,i)=>relativeEvents.find(e=>e.scene===i)?.frame??0);
const duration=window.span.endFrameExclusive-window.span.startFrame;
const plan=planCamera({starts,eventFrames:ids.map((_,i)=>relativeEvents.filter(e=>e.scene===i).map(e=>e.frame)),end:duration,positions,cfg:deck.camera});
function text(id:string,v:string,x:number,y:number,size=30,color=ink,beat=0,width=1000){
 children.push({id,kind:'text',parent:'board',order:order++,text:v,fonts:font.faces,style:[{name:'font-size',value:size+'px'},{name:'line-height',value:1.3},{name:'color',value:color}]});
 return `<div class="label reveal" data-beat="${beat}" style="left:${x}px;top:${y}px;width:${width}px">{{${id}}}</div>`;
}
for(let i=0;i<events.length;i++)children.push({id:`caption-${i}`,kind:'text',parent:'board',order:order++,text:events[i].text,fonts:font.faces,style:[{name:'font-size',value:'24px'},{name:'line-height',value:1.45},{name:'color',value:ink}]});
// World-space connections remain visible after their destination is introduced.
const links=positions.slice(1).map((to,i)=>{
 const from=positions[i],dx=to.x-from.x,dy=to.y-from.y;
 let a,b;
 if(Math.abs(dx)>Math.abs(dy)){const right=dx>0;a={x:from.x+(right?1225:55),y:from.y+320};b={x:to.x+(right?55:1225),y:to.y+320};}
 else{const down=dy>0;a={x:from.x+640,y:from.y+(down?610:5)};b={x:to.x+640,y:to.y+(down?5:610)};}
 const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
 return `<path class="route" data-target="${i+1}" d="M${a.x},${a.y} Q${mx+25},${my-25} ${b.x},${b.y}"/>`;
});
const worldTitle=text('world-title',deck.title,120,-245,Math.min(72,1080/[...deck.title].reduce((n,c)=>n+(/[\u0000-\u007f]/.test(c)?.55:1),0)),ink,0,1900);
const worldSubtitle=text('world-subtitle',deck.subtitle,130,-125,34,green,0,1900);
const titleSize=Math.min(72,1040/[...deck.title].reduce((n,c)=>n+(/[\u0000-\u007f]/.test(c)?.55:1),0));
const openingCard=text('opening-series','AI 工程 · 从零开始',100,95,26,green,0,1080)
 +text('opening-chapter',deck.chapter??deck.id,100,205,34,green,0,1080)
 +text('opening-title',deck.title,100,290,titleSize,ink,0,1080)
 +text('opening-lesson','第 '+deck.id.split('-').at(-1)+' 节  /  '+deck.id,102,408,28,blue,0,1080)
 +text('opening-subtitle',deck.subtitle,102,525,30,ink,0,1080);
const drawnTitle=worldTitle;
const drawnSub=worldSubtitle;
const ox=positions[0]?.x??0, oy=positions[0]?.y??0;
const openingInk=spotify?`<path class="open-draw" data-start="18" d="M${ox+90},${oy-158} Q${ox+320},${oy-168} ${ox+560},${oy-150}" stroke="#74ab45" stroke-width="8" fill="none" stroke-linecap="round"/><path class="open-draw" data-start="72" d="M${ox+100},${oy-148} C${ox+60},${oy-186} ${ox+640},${oy-184} ${ox+680},${oy-140} C${ox+710},${oy-102} ${ox+70},${oy-96} ${ox+100},${oy-148}" stroke="#74ab45" stroke-width="3.5" fill="none" stroke-linecap="round"/>`:'';
const program=browserProgram({
 html:`<div class="world"><svg class="connections" viewBox="-1450 -330 5800 3650"><defs><marker id="route-arrow" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M1,1 L10,6 L1,11" fill="none" stroke="#83a55f" stroke-width="2"/></marker></defs>${links.join('')}${openingInk}</svg>${drawnTitle}${drawnSub}${panels.join('')}</div><div class="opening-card">${openingCard}<div class="opening-rule"></div></div><div class="pen${deck.penImage?' hand':(spotify?' marker':'')}">${deck.penImage?'<img src="'+deck.penImage+'" alt="" style="width:'+(deck.penBox?.w??250)+'px;height:'+(deck.penBox?.h??500)+'px">':'<i></i>'}</div><div class="captions">${events.map((_,i)=>`<div data-caption="${i}">{{caption-${i}}}</div>`).join('')}</div>`,
 css:`:scope{background:#fffefa;overflow:hidden}.opening-card{position:absolute;inset:0;background:#fffefa;z-index:10;pointer-events:none}.opening-rule{position:absolute;left:100px;top:475px;width:1080px;height:3px;background:#83a55f}.world{position:absolute;width:${deck.world.width}px;height:${deck.world.height}px;transform-origin:0 0}.connections{position:absolute;left:-1450px;top:-330px;width:5800px;height:3650px;overflow:visible}.route{fill:none;stroke:#83a55f;stroke-width:5;stroke-linecap:round;marker-end:url(#route-arrow)}.panel{position:absolute;width:1280px;height:620px}.panel svg{position:absolute;width:1280px;height:620px;overflow:visible}.label{position:absolute}.open-write{opacity:0}.captions{position:absolute;left:55px;right:55px;bottom:18px;min-height:61px;padding:10px 25px;background:rgba(245,247,238,.96);border-radius:8px;box-sizing:border-box;text-align:center}.captions>div{display:none}.pen{position:absolute;width:12px;height:90px;background:linear-gradient(90deg,#ced2ce,#fff,#b9c0b7);transform:rotate(33deg);transform-origin:bottom center;pointer-events:none;border:1px solid #8f988c;border-radius:3px}.pen i{position:absolute;bottom:-15px;left:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:15px solid #414a3d}.pen.marker{filter:drop-shadow(3px 5px 1px rgba(40,40,40,.28))}.pen.marker i{border-top-color:#6aaa3c}.pen.hand{background:none;border:0;border-radius:0;transform:none;width:auto;height:auto;filter:drop-shadow(6px 10px 6px rgba(40,40,40,.18))}.pen.hand img{display:block;pointer-events:none}`,
 data:{positions,events:relativeEvents,fps:deck.camera.fps,end:duration,plan,motion:deck.camera.motion??'board',pace:deck.style?.pace??1,...(deck.penBox?{nibX:deck.penBox.nibX,nibY:deck.penBox.nibY}:{})},
 setup:`const world=root.querySelector('.world'),panels=[...root.querySelectorAll('.panel')],caps=[...root.querySelectorAll('[data-caption]')],pen=root.querySelector('.pen');
const clamp=x=>Math.max(0,Math.min(1,x));const starts=panels.map((_,i)=>data.events.find(e=>e.scene===i)?.frame??1e9);
const positions=data.positions;const spotify=data.motion==='spotify';
const smoother=t=>t*t*t*(t*(t*6-15)+10);
const cameraAt=${cameraAt.toString()};
const camera=frame=>cameraAt(data.plan,frame);
const PACE=data.pace||1;const routeDur=Math.round((spotify?36:65)*PACE);
const routes=[...root.querySelectorAll('.route')].map(el=>{const length=el.getTotalLength();el.style.strokeDasharray=String(length);return {el,length,start:starts[+el.dataset.target]-(spotify?40:75)};});
const opens=[...root.querySelectorAll('.open-draw')].map(el=>{const length=el.getTotalLength();el.style.strokeDasharray=String(length);return {el,length,start:+el.dataset.start,dur:28};});
const openWrites=[...root.querySelectorAll('.open-write')];
const objects=panels.map((p,s)=>{const els=[...p.querySelectorAll('.draw,.reveal,.stamp,.travel')].sort((a,b)=>((+a.dataset.beat||0)-(+b.dataset.beat||0))||((+a.dataset.seq||0)-(+b.dataset.seq||0)));const perBeat=[0,0,0];els.forEach(el=>{perBeat[+el.dataset.beat||0]++;});const seen=[0,0,0];return els.map(el=>{const beat=+el.dataset.beat||0,evt=data.events.find(e=>e.scene===s&&e.beat===beat);let len=0;if(el.tagName.toLowerCase()==='path'&&el.classList.contains('draw')){len=el.getTotalLength();el.style.strokeDasharray=String(len);}const nextEvt=data.events.find(e=>e.scene===s&&e.beat===beat+1)||data.events.find(e=>e.scene===s+1);const span=Math.max(30,(nextEvt?.frame??((evt?.frame??0)+110))-(evt?.frame??0));const per=Math.max(8,Math.floor(span/perBeat[beat]*0.92));const stagger=Math.round(seen[beat]++*per);return {el,beat,start:(evt?.frame??1e9)-(s===0&&beat===0&&starts[0]>0?(spotify?8:24):0)+stagger,len,dur:per};});});
const placePen=(x,y)=>{pen.style.opacity='1';const imgPen=pen.classList.contains('hand');pen.style.left=(x-(imgPen?(data.nibX??31):8))+'px';pen.style.top=(y-(imgPen?(data.nibY??10):104))+'px';};
const measure=el=>{const raw=el.textContent||'';const fs=parseFloat(getComputedStyle(el).fontSize)||20;if(!raw||raw.startsWith('{{'))return Math.min(parseFloat(el.style.width)||240,460);const key=raw.length+':'+fs;if(el._twKey===key)return el._tw;let u=0;for(const ch of raw)u+=ch.charCodeAt(0)>255?1:0.55;const tw=Math.max(24,u*fs*1.08);el._fs=fs;el._tw=tw;el._twKey=key;return tw;};
return frame=>{let ci=0;for(let i=0;i<data.events.length;i++)if(data.events[i].frame<=frame)ci=i;const ev=data.events[ci],s=ev?ev.scene:0;
const pose=camera(frame),cx=pose.cx,cy=pose.cy,zoom=pose.z;
const tx=640-cx*zoom,ty=310-cy*zoom;
const opening=root.querySelector('.opening-card');
if(opening){if(spotify)opening.style.display='none';else{opening.style.opacity=String(1-clamp((frame-(starts[0]-18))/18));opening.style.visibility=frame<starts[0]?'visible':'hidden';}}
root.querySelector('.captions').style.visibility=frame>=starts[0]?'visible':'hidden';
world.style.transform='translate('+tx+'px,'+ty+'px) scale('+zoom+')';let active=null,activeText=null;
routes.forEach(o=>{const r=clamp((frame-o.start)/routeDur);o.el.style.opacity=r>0?'1':'0';o.el.style.strokeDashoffset=String(o.length*(1-r));if(spotify&&r>0&&r<1)active={el:o.el,len:o.length,start:o.start,world:true,dur:routeDur};});
opens.forEach(o=>{const r=clamp((frame-o.start)/o.dur);o.el.style.opacity=r>0?'1':'0';o.el.style.strokeDashoffset=String(o.length*(1-r));if(r>0&&r<1)active={el:o.el,len:o.length,start:o.start,world:true,dur:o.dur};});
openWrites.forEach(el=>{const start=+el.dataset.start,dur=+el.dataset.write||28,age=frame-start,r=clamp(age/dur);el.style.opacity=age>=0?'1':'0';el.style.clipPath='inset(0 '+((1-r)*100).toFixed(1)+'% 0 0)';if(age>=0&&r<1)activeText={el,r,world:true};});
objects.forEach((list,si)=>{const lead=si===0&&starts[0]>0?(spotify?12:24):(spotify?36:0);panels[si].style.visibility=frame>=starts[si]-lead?'visible':'hidden';
for(const o of list){const age=frame-o.start;const stamp=o.el.classList.contains('stamp'),travel=o.el.classList.contains('travel');
if(stamp){const r=clamp(age/8),sc=1.32-0.32*smoother(r);o.el.style.opacity=age>=0?'1':'0';o.el.style.transform='scale('+sc.toFixed(3)+')';o.el.style.transformBox='fill-box';o.el.style.transformOrigin='center';continue;}
if(travel){const dur=Math.round(+(o.el.dataset.dur||36)*PACE),r=clamp(age/dur),e=smoother(r);o.el.style.opacity=age>=0?'1':'0';o.el.style.transform='translate('+(+(o.el.dataset.dx||0)*e)+'px,'+(+(o.el.dataset.dy||0)*e)+'px)';
if(si===s&&age>=0&&r<1)active={cart:true,x:positions[si].x+(+o.el.dataset.x||0)+(+(o.el.dataset.dx||0)*e)+(+o.el.dataset.w||40)*0.72,y:positions[si].y+(+o.el.dataset.y||0)+(+o.el.dataset.h||28)*0.4};continue;}
const dur=o.dur??Math.round(16*PACE);const r=clamp(age/dur);
if(spotify&&!o.len){o.el.style.opacity=age>=0?'1':'0';const tw=measure(o.el);const cut=Math.max(0,tw*(1-r));o.el.style.clipPath='inset(0 '+cut.toFixed(1)+'px 0 0)';if(si===s&&age>=0&&r<1)activeText={el:o.el,r,panel:si};}
else o.el.style.opacity=String(o.len?(age>=0?1:0):r);
if(o.len){o.el.style.strokeDashoffset=String(o.len*(1-r));o.el.style.fillOpacity=String(Math.max(0,r));if(si===s&&r>0&&r<1)active=o;}}});
const showPen=zoom>(spotify?0.42:0.7);
if(active&&active.cart&&showPen)placePen(tx+active.x*zoom,ty+active.y*zoom);
else if(active&&active.el&&showPen){const dur=active.dur||Math.round(16*PACE);const r=clamp((frame-active.start)/dur);const pt=active.el.getPointAtLength(active.len*Math.max(0,Math.min(1,r)));const ox=active.world?pt.x:positions[s].x+pt.x;const oy=active.world?pt.y:positions[s].y+pt.y;placePen(tx+ox*zoom,ty+oy*zoom);}
else if(activeText&&showPen){const el=activeText.el,left=parseFloat(el.style.left)||0,top=parseFloat(el.style.top)||0;const tw=measure(el),fs=el._fs||20;const px=activeText.world?left+activeText.r*tw:positions[activeText.panel].x+left+activeText.r*tw;const py=activeText.world?top+fs*1.02:positions[activeText.panel].y+top+fs*1.02;placePen(tx+px*zoom,ty+py*zoom);}
else pen.style.opacity='0';
caps.forEach((c,i)=>c.style.display=frame>=starts[0]&&i===ci?'block':'none');};`});
return sealVisualTrack({id:options.id,programSpaceId:timeline.id,visualIr:'hypit.visual-ir@1',presents:[{id:options.id,span:window.span,stacking:{order:0,tieBreak:options.id},elements:[{id:'board',kind:'program',order:0,program,style:[{name:'position',value:'absolute'},{name:'inset',value:0},{name:'width',value:canvas.widthPx+'px'},{name:'height',value:canvas.heightPx+'px'}]},...children]}]});
}
