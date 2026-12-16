import {sealVisualTrack} from '@hypit/hypit/composition';
import {browserProgram} from '@hypit/hypit/hyperframes';
export type Event={id:string;scene:string;text:string;beat:string;at:any};
export type BoardOptions={id:string;title:string;entranceFrames:number};
export function renderBoard(timeline:any,canvas:any,window:any,font:any,events:Event[],options:BoardOptions){
const W=1280,H=620,ink='#252b28',green='#74ab45',blue='#3788ae',purple='#9976b9',red='#d66b60';
// Each diagram has permanent world coordinates. The camera never replaces the board.
const positions=[{x:0,y:0},{x:1320,y:120},{x:2600,y:0},{x:2800,y:760},{x:1500,y:880},{x:160,y:800},{x:-1120,y:920},{x:-1180,y:1690},{x:180,y:1600},{x:1510,y:1720},{x:2800,y:1560},{x:1120,y:2570}];
let order=1, children:any[]=[], panels:string[]=[];
const names=['每个词，都在问：谁对我重要？','注意力，是一次软查找','一个输入，三个视角','每一行，是一个词的关注方向','先缩放，别让 softmax 太激动','分数 → 每行和为 1 的权重','真正带走的，是 Value','把整条流程写成 NumPy','跑通计算 ≠ 学会语言','预测下一个词时，不能偷看未来','多头：同时从不同角度看','一张白板，一条注意力流水线'];
const ids=['question','lookup','qkv','scores','scale','softmax','values','code','check','mask','heads','recap'];
function text(id:string,v:string,x:number,y:number,size=30,color=ink,beat=0,width=1000){
 children.push({id,kind:'text',parent:'board',order:order++,text:v,fonts:font.faces,style:[{name:'font-size',value:size+'px'},{name:'line-height',value:1.3},{name:'color',value:color}]});
 return `<div class="label reveal" data-beat="${beat}" style="left:${x}px;top:${y}px;width:${width}px">{{${id}}}</div>`;
}
for(let s=0;s<12;s++){
 let n=0,paths:string[]=[],labels:string[]=[]; const pos=positions[s];
 const t=(v:string,x:number,y:number,size=30,color=ink,b=0,w=1100)=>labels.push(text(`s${s}-t${n++}`,v,x,y,size,color,b,w));
 function path(d:string,b=0,color=ink,sw=3,fill='none',delay=0){const id=`s${s}-p${n++}`; paths.push(`<path class="draw" data-beat="${b}" data-delay="${delay}" d="${d}" stroke="${color}" stroke-width="${sw}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"/>`);}
 function line(x:number,y:number,a:number,b:number,beat=0,c=ink){path(`M${x},${y} Q${(x+a)/2+2},${(y+b)/2-2} ${a},${b}`,beat,c);}
 function arrow(x:number,y:number,a:number,b:number,beat=0,c=ink){line(x,y,a,b,beat,c);const ang=Math.atan2(b-y,a-x);path(`M${a-15*Math.cos(ang-.4)},${b-15*Math.sin(ang-.4)} L${a},${b} L${a-15*Math.cos(ang+.4)},${b-15*Math.sin(ang+.4)}`,beat,c);}
 function box(x:number,y:number,w:number,h:number,b=0,c=ink,fill='none'){path(`M${x+2},${y+2} L${x+w-3},${y} L${x+w},${y+h-2} L${x},${y+h} Z`,b,c,3,fill);}
 function person(x:number,y:number,b=0,c=ink){path(`M${x+16},${y} C${x+16},${y+20} ${x-17},${y+21} ${x-16},${y} C${x-15},${y-20} ${x+15},${y-19} ${x+16},${y} M${x},${y+18} L${x},${y+60} M${x-25},${y+35} L${x},${y+25} L${x+27},${y+38} M${x},${y+60} L${x-20},${y+85} M${x},${y+60} L${x+22},${y+85}`,b,c,3,'none');}
 function matrix(x:number,y:number,rows:number,cols:number,b=0,mask=false){for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const observed=[[.246,.277,.231,.246],[.205,.437,.193,.166],[.257,.416,.288,.040],[.249,.309,.345,.096]];const val=s===8?observed[i][j]*2:((i*3+j*7)%9+1)/10;box(x+j*69,y+i*58,65,54,b,mask&&j>i?red:green,mask&&j>i?'#f5ded8':`rgba(119,176,80,${val*.65})`);if(mask&&j>i)t('×',x+j*69+20,y+i*58+4,30,red,b,45);} }
 t(names[s],100,24,38,ink,0,1100);path('M100,74 Q220,67 370,74',0,green,8);
 if(s===0){t('猫 / 坐 / 在 / 垫子',95,130,32);for(let i=0;i<4;i++){person(190+i*245,230);if(i<3)arrow(230+i*245,240,380+i*245,240,0);}t('逐步传递',455,340,32,red);for(let i=1;i<4;i++)path(`M190,224 Q${200+i*115},${100-i*9} ${190+i*245},224`,1,green,3);t('直接查看上下文',410,414,42,green,1);t('矩阵乘法  +  softmax  +  加权求和',300,510,30,ink,2);}
 if(s===1){person(145,260);t('我的问题',77,369,29,blue);for(let i=0;i<3;i++){box(430+i*240,200,190,205,1,[blue,purple,green][i],'#f7faf3');t(['Q','K','V'][i],485+i*240,220,60,[blue,purple,green][i],1);t(['提问','标签','内容'][i],480+i*240,313,32,ink,1);}arrow(200,285,421,285,0);t('比较 Q 与 K → 为 V 分配份额',285,478,36,green,2);}
 if(s===2){box(95,210,180,160,0);t('X',165,215,68);t('4 × 8',135,313,29);for(let i=0;i<3;i++){arrow(282,280,510,170+i*145,1,[blue,purple,green][i]);box(530,120+i*145,240,102,1,[blue,purple,green][i]);t(['Q = X Wq','K = X Wk','V = X Wv'][i],558,142+i*145,33,[blue,purple,green][i],1);t(['4 × 4','4 × 4','4 × 3'][i],820,149+i*145,31,ink,1);}t('同一输入 · 三个可学习投影',280,550,31,green,2);}
 if(s===3){person(150,245);t('q₁',120,345,39,blue);for(let i=0;i<4;i++){box(430+i*170,185,115,105);t('k'+(i+1),461+i*170,211,37,purple);arrow(185,266,440+i*170,310,0,green);}matrix(535,335,4,4,1);t('S = Q Kᵀ',100,458,48,ink,1);t('行：提问位置',895,370,26,blue,2);t('列：被关注位置',895,417,26,purple,2);t('4 × 4',895,485,32,green,2);}
 if(s===4){t('dₖ ↑',160,170,66,blue);arrow(330,214,470,214);t('点积波动 ↑',530,177,51,red);path('M135,454 L520,454 M135,454 L135,300',0);path('M150,449 Q260,442 320,420 Q350,400 360,310 Q370,402 390,433 L500,448',0,red,4);t('太尖锐，梯度可能变小',105,483,26,red);t('Q Kᵀ / √dₖ',675,342,56,green,1);box(625,315,530,100,1,green,'#f1f8e9');t('dₖ = 4 → 除以 2',682,447,33,ink,1);t('控制尺度，再交给 softmax',647,514,29,ink,2);}
 if(s===5){const vals=[.665,.245,.09];t('[ 2, 1, 0 ]',100,175,51,blue);arrow(420,217,610,217);t('softmax',438,254,27);for(let i=0;i<3;i++){box(670,155+i*100,vals[i]*600,58,0,green,'#dceccb');t(vals[i].toFixed(3),1090,167+i*100,31,ink,0,160);}t('z = scores − max(scores)',175,415,36,ink,1);t('w = exp(z) / sum(exp(z))',175,471,36,ink,1);t('每一行：非负，和为 1',675,539,33,green,2);}
 if(s===6){const c=[blue,purple,green];for(let i=0;i<3;i++){box(120,150+i*125,205,80,0,c[i]);t(['0.665 × V₁','0.245 × V₂','0.090 × V₃'][i],136,173+i*125,27,c[i]);arrow(335,189+i*125,685,316,0,c[i]);}box(705,265,300,108);t('新的表示',747,293,41,green);t('A (4×4)  @  V (4×3)  =  O (4×3)',230,531,33,ink,1);t('Q、K：从哪里取    V：取到什么',480,430,30,ink,2);}
 if(s===7){const code=['Q, K, V = X @ Wq, X @ Wk, X @ Wv','scores = Q @ K.T / np.sqrt(Q.shape[-1])','z = scores - scores.max(axis=-1, keepdims=True)','e = np.exp(z)','weights = e / e.sum(axis=-1, keepdims=True)','return weights @ V, weights'];box(85,115,1110,396,0,ink,'#fafcf7');code.forEach((v,i)=>t(v,120,142+i*53,27,i<2?blue:i<5?purple:green,i<2?0:1));t('二维演示；批次输入请用 swapaxes(-1, -2)',130,545,30,red,2);}
 if(s===8){matrix(140,180,4,4);t('运行代码所得权重',145,430,25,green);const vals=[[.246,.277,.231,.246],[.205,.437,.193,.166],[.257,.416,.288,.040],[.249,.309,.345,.096]];for(let i=0;i<4;i++)for(let j=0;j<4;j++)t(vals[i][j].toFixed(3),148+j*69,192+i*58,23,ink,0,60);t('✓ 输出形状正确',545,180,36,green);t('✓ 每行权重和为 1',545,247,36,green);t('随机初始化',575,350,41,red,1);t('≠ 理解句子',575,420,43,red,1);path('M548,410 L1110,410',1,red,3);t('热力图是计算结果，解释需要更多证据',225,540,30,ink,2);}
 if(s===9){matrix(160,170,4,4,0);arrow(470,302,660,302,1,red);matrix(710,170,4,4,1,true);t('能看见整段',185,441,29);t('只看当前与过去',717,441,29,green,1);t('softmax 之前：未来 = −∞ → 权重 = 0',228,513,32,red,1);t('保留对角线；不能屏蔽整行',421,563,25,ink,2);}
 if(s===10){box(80,248,155,100);t('X',129,259,58);for(let i=0;i<2;i++){arrow(239,300,442,180+i*225,0,[blue,purple][i]);box(460,119+i*225,315,130,0,[blue,purple][i]);t('Head '+(i+1),527,140+i*225,39,[blue,purple][i]);t('独立的 Q / K / V',492,197+i*225,25,ink);arrow(783,185+i*225,968,297,1,green);}box(979,240,210,114,1,green);t('拼接 × Wo',994,275,31,green,1);t('d_model = 8，h = 2，每头 dₖ = 4',223,512,34,ink,1);t('不同视角；不预设每个头的语义职责',247,564,27,ink,2);}
 if(s===11){t('Attention(Q,K,V)',235,143,53,blue);t('= softmax( QKᵀ / √dₖ ) V',190,224,54,green);for(let i=0;i<5;i++){box(105+i*235,372,185,76,1,i===4?green:ink);t(['投影','打分','缩放','归一化','汇合'][i],141+i*235,391,29,ink,1);if(i<4)arrow(294+i*235,410,331+i*235,410,1,green);}t('下一步：运行代码，检查矩阵',350,501,33,ink,2);t('完整 Transformer 还需要位置、残差、归一化与前馈网络',180,563,25,ink,2);}
 panels.push(`<section class="panel" data-scene="${s}" style="left:${pos.x}px;top:${pos.y}px"><svg viewBox="0 0 1280 620">${paths.join('')}</svg>${labels.join('')}</section>`);
}
for(let i=0;i<events.length;i++)children.push({id:`caption-${i}`,kind:'text',parent:'board',order:order++,text:events[i].text,fonts:font.faces,style:[{name:'font-size',value:'24px'},{name:'line-height',value:1.45},{name:'color',value:ink}]});
// World-space connections remain visible after their destination is introduced.
const links=positions.slice(1).map((to,i)=>{
 const from=positions[i],dx=to.x-from.x,dy=to.y-from.y;
 if(i===10)return `<path class="route" data-target="11" d="M3440,2180 C3440,2480 1760,2440 1760,2575"/>`;
 let a,b;
 if(Math.abs(dx)>Math.abs(dy)){const right=dx>0;a={x:from.x+(right?1225:55),y:from.y+320};b={x:to.x+(right?55:1225),y:to.y+320};}
 else{const down=dy>0;a={x:from.x+640,y:from.y+(down?610:5)};b={x:to.x+640,y:to.y+(down?5:610)};}
 const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
 return `<path class="route" data-target="${i+1}" d="M${a.x},${a.y} Q${mx+25},${my-25} ${b.x},${b.y}"/>`;
});
const worldTitle=text('world-title','从零实现 Self-Attention',1060,-245,85,ink,0,1900);
const worldSubtitle=text('world-subtitle','同一段输入 → 相关性 → 信息汇合 → 新的表示',1070,-125,39,green,0,1900);
const program=browserProgram({
 html:`<div class="world"><svg class="connections" viewBox="-1450 -330 5800 3650"><defs><marker id="route-arrow" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M1,1 L10,6 L1,11" fill="none" stroke="#83a55f" stroke-width="2"/></marker></defs>${links.join('')}</svg>${worldTitle}${worldSubtitle}${panels.join('')}</div><div class="pen"><i></i></div><div class="captions">${events.map((_,i)=>`<div data-caption="${i}">{{caption-${i}}}</div>`).join('')}</div>`,
 css:`:scope{background:#fffefa;overflow:hidden}.world{position:absolute;width:4400px;height:3400px;transform-origin:0 0}.connections{position:absolute;left:-1450px;top:-330px;width:5800px;height:3650px;overflow:visible}.route{fill:none;stroke:#83a55f;stroke-width:5;stroke-linecap:round;marker-end:url(#route-arrow)}.panel{position:absolute;width:1280px;height:620px}.panel svg{position:absolute;width:1280px;height:620px;overflow:visible}.label{position:absolute}.captions{position:absolute;left:55px;right:55px;bottom:18px;min-height:61px;padding:10px 25px;background:rgba(245,247,238,.96);border-radius:8px;box-sizing:border-box;text-align:center}.captions>div{display:none}.pen{position:absolute;width:12px;height:90px;background:linear-gradient(90deg,#ced2ce,#fff,#b9c0b7);transform:rotate(33deg);transform-origin:bottom center;pointer-events:none;border:1px solid #8f988c;border-radius:3px}.pen i{position:absolute;bottom:-15px;left:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:15px solid #414a3d}`,
 data:{positions,events:events.map(e=>({scene:ids.indexOf(e.scene),beat:Number(e.beat),frame:e.at.frame-window.span.startFrame})),fps:24,end:window.span.endFrameExclusive-window.span.startFrame},
 setup:`const world=root.querySelector('.world'),panels=[...root.querySelectorAll('.panel')],caps=[...root.querySelectorAll('[data-caption]')],pen=root.querySelector('.pen');
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>x*x*(3-2*x);const starts=panels.map((_,i)=>data.events.find(e=>e.scene===i)?.frame??1e9);
const positions=data.positions;
// Fit a connected region into the picture above the fixed narration subtitles.
const fit=(indices,pad=80)=>{const ps=indices.map(i=>positions[i]);const l=Math.min(...ps.map(p=>p.x))-pad,r=Math.max(...ps.map(p=>p.x+1280))+pad,t=Math.min(...ps.map(p=>p.y))-pad,b=Math.max(...ps.map(p=>p.y+620))+pad;return {cx:(l+r)/2,cy:(t+b)/2,z:Math.min(1180/(r-l),585/(b-t))};};
const local=i=>{const p=positions[i],prev=positions[Math.max(0,i-1)];return {cx:p.x+640+Math.sign(prev.x-p.x)*(i===7?0:75),cy:p.y+310+Math.sign(prev.y-p.y)*25,z:i===7?.94:i===2||i===9?.82:i===0?.82:.76};};
// One uninterrupted move per handoff. Quintic easing gives zero velocity and
// acceleration at both ends; log-scale interpolation avoids a zoom speed jump.
const opening=starts[0]>0?{cx:1490,cy:-195,z:1.05}:local(0);
const moves=[];
const addMove=(start,end,from,to,wide)=>moves.push({start,end,from,to,wide});
if(starts[0]>0)addMove(Math.max(0,starts[0]-60),starts[0],opening,local(0),.72);
for(let i=1;i<11;i++){
 const from=local(i-1),to=local(i),distance=Math.hypot(to.cx-from.cx,to.cy-from.cy);
 const duration=Math.round(24*Math.min(4.6,3.3+distance/2400));
 const start=starts[i]-Math.round(duration*.56);
 addMove(start,start+duration,from,to,Math.max(fit([i-1,i],65).z,Math.min(from.z,to.z)*.72));
}
const recap=data.events.filter(e=>e.scene===11);
const firstReview=fit([2,3,4,5],100),secondReview=fit([5,6,7,8,9,10],100);
addMove(starts[11]-55,starts[11]+55,local(10),firstReview,Math.min(firstReview.z,.3));
addMove(recap[1].frame-40,recap[1].frame+55,firstReview,secondReview,Math.min(firstReview.z,secondReview.z));
addMove(recap[2].frame-24,recap[2].frame+65,secondReview,local(11),Math.min(secondReview.z,.3));
// Derive the final hold from this performance, retaining room to read the summary.
const finalStart=Math.max(recap[2].frame+95,data.end-180);
addMove(finalStart,data.end-48,local(11),{cx:1450,cy:1440,z:.178},.178);
const smoother=t=>t*t*t*(t*(t*6-15)+10);
const camera=frame=>{let pose=opening;for(const m of moves){
 if(frame<m.start)break;
 if(frame>=m.end){pose=m.to;continue;}
 const u=clamp((frame-m.start)/(m.end-m.start)),t=smoother(u);
 const baseline=Math.exp(Math.log(m.from.z)*(1-t)+Math.log(m.to.z)*t);
 const midpoint=Math.sqrt(m.from.z*m.to.z);
 const dip=Math.max(0,Math.log(midpoint/m.wide));
 pose={cx:m.from.cx+(m.to.cx-m.from.cx)*t,cy:m.from.cy+(m.to.cy-m.from.cy)*t,z:baseline*Math.exp(-dip*Math.sin(Math.PI*t)**2)};break;
}return pose;};
const routes=[...root.querySelectorAll('.route')].map(el=>{const length=el.getTotalLength();el.style.strokeDasharray=String(length);return {el,length,start:starts[+el.dataset.target]-75};});
const objects=panels.map((p,s)=>{let counts=[0,0,0];return [...p.querySelectorAll('.draw,.reveal')].map(el=>{const beat=+el.dataset.beat,evt=data.events.find(e=>e.scene===s&&e.beat===beat);let len=0;if(el.tagName.toLowerCase()==='path'){len=el.getTotalLength();el.style.strokeDasharray=String(len);}return {el,beat,start:(evt?.frame??1e9)-(s===0&&beat===0&&starts[0]>0?24:0)+Math.min(48,counts[beat]++*2),len};});});
return frame=>{let ci=0;for(let i=0;i<data.events.length;i++)if(data.events[i].frame<=frame)ci=i;const ev=data.events[ci],s=ev.scene;
const pose=camera(frame),cx=pose.cx,cy=pose.cy,zoom=pose.z;
const tx=640-cx*zoom,ty=310-cy*zoom;
root.querySelector('.captions').style.visibility=frame>=starts[0]?'visible':'hidden';
world.style.transform='translate('+tx+'px,'+ty+'px) scale('+zoom+')';let active=null;
routes.forEach(o=>{const r=clamp((frame-o.start)/65);o.el.style.opacity=r>0?'1':'0';o.el.style.strokeDashoffset=String(o.length*(1-r));});
objects.forEach((list,si)=>{panels[si].style.visibility=frame>=starts[si]-(si===0&&starts[0]>0?24:0)?'visible':'hidden';for(const o of list){const age=frame-o.start,r=clamp(age/(o.len?Math.max(10,Math.min(42,o.len/15)):16));o.el.style.opacity=String(o.len?(age>=0?1:0):r);if(o.len){o.el.style.strokeDashoffset=String(o.len*(1-r));o.el.style.fillOpacity=String(r);if(si===s&&r>0&&r<1)active=o;}}});
if(active&&zoom>.7){const r=clamp((frame-active.start)/Math.max(10,Math.min(42,active.len/15))),pt=active.el.getPointAtLength(active.len*r);pen.style.opacity='1';pen.style.left=(tx+(positions[s].x+pt.x)*zoom-6)+'px';pen.style.top=(ty+(positions[s].y+pt.y)*zoom-104)+'px';}else pen.style.opacity='0';caps.forEach((c,i)=>c.style.display=frame>=starts[0]&&i===ci?'block':'none');};`});
return sealVisualTrack({id:options.id,programSpaceId:timeline.id,visualIr:'hypit.visual-ir@1',presents:[{id:options.id,span:window.span,stacking:{order:0,tieBreak:options.id},elements:[{id:'board',kind:'program',order:0,program,style:[{name:'position',value:'absolute'},{name:'inset',value:0},{name:'width',value:canvas.widthPx+'px'},{name:'height',value:canvas.heightPx+'px'}]},...children]}]});
}
