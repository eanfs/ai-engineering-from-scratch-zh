import {defaultTheme,layout,defaultCamera,type Deck} from '../../packages/board-kit/src/deck-entry.ts';
import lesson from './lesson.json' with {type:'json'};
const positions=layout(12);
const {ink,green,blue,purple,red}=defaultTheme;
export const deck:Deck={id:'07-01',chapter: '第 07 章 · Transformer 深入剖析', title:'为什么需要 Transformer',subtitle:'串行依赖 · 直接交互 · 二次代价',world:{width:4400,height:3400},theme:defaultTheme,camera:defaultCamera(12,positions),scenes:lesson.map((s,i)=>({...s,pos:positions[i],draw(d){
let n=0;
const t=(v:string,x:number,y:number,size=30,c=ink,b=0,w=1050)=>d.text(`${s.id}-t${n++}`,v,x,y,size,c,b,w);
const p=(v:string,b=0,c=ink,sw=3)=>d.stroke(`${s.id}-p${n++}`,v,b,c,sw);
const box=(v:string,x:number,y:number,w=180,b=0,c=ink)=>{d.box(x,y,w,75,b,c);t(v,x+16,y+18,30,c,b,w-25)};
const chain=(y:number,b=0)=>{for(let j=0;j<4;j++){box('h'+(j+1),120+j*270,y,160,b,blue);if(j<3)d.arrow(290+j*270,y+37,370+j*270,y+37,b,blue)}};
t(s.title,100,24,38);p('M100,74 Q220,67 370,74',0,green,8);
if(i===0){const words=['那本书','经过了','很久','真精彩'];words.forEach((v,j)=>box(v,105+j*270,175,185));p('M195,170 C195,105 1010,105 1010,170',1,green,4);t('句末的判断，需要句首的信息',300,300,36,green,1);chain(390,2);t('必须一路传递吗？',430,495,32,red,2)}
if(i===1){box('hₜ₋₁',110,245,190);box('xₜ',460,125,185);d.arrow(310,282,450,282);d.arrow(552,210,552,245);box('f',465,250,185,1,purple);d.arrow(660,287,820,287,1);box('hₜ',840,250,220,1,green);t('hₜ = f(hₜ₋₁, xₜ)',335,395,44,blue,1);t('可并行：步内计算、不同样本',305,490,31,green,2)}
if(i===2){chain(150);t('1 → 2 → 3 → … → 1024',245,280,40,blue,0);for(let j=0;j<4;j++){box('位置 '+(j+1),120+j*270,370,180,1,green);d.arrow(210+j*270,465,210+j*270,450,1,green)}t('同层批量计算 ≠ 整个模型没有依赖',275,500,30,red,2)}
if(i===3){t('本次脚本输出：依赖深度',140,120,31,green);t('N = 64',150,200,33);d.box(370,200,680,38,0,blue);d.box(370,265,64,38,0,green);t('64',1070,198,30,blue,0,80);t('6',455,262,30,green,0,80);t('N = 4096',140,365,33,ink,1);t('循环 4096   /   树形归约 12',420,365,34,blue,1);t('归约深度 = ceil(log₂ N)',300,440,34,purple,1);t('深度比值，不能当成 GPU 加速倍数',265,505,30,red,2)}
if(i===4){for(let j=0;j<8;j++){d.box(110+j*125,150,65,45,0,blue);d.line(142+j*125,200,205+Math.floor(j/2)*250,275,0,blue)}for(let j=0;j<4;j++){d.box(175+j*250,275,60,40,0,green);d.line(205+j*250,320,330+Math.floor(j/2)*500,365,0,green)}d.line(330,365,580,410,0,green);d.line(830,365,580,410,0,green);t('合并树：多条分支同时推进',210,445,30,green);t('16 项前缀和：0 差异，末值 120',240,505,30,purple,1);t('扫描 4 轮；更多总加法',700,400,27,red,2,450)}
if(i===5){t('本机 CPU · Python · 三次取最短',130,115,30,green);d.arrow(180,430,1060,430);d.arrow(180,430,180,180);t('ms',120,170,28);t('100,000',270,445,28);t('1,000,000',840,445,28);p('M330,403 L925,205',0,blue,5);p('M330,422 L925,390',1,green,5);t('递推 1.04 → 10.52 ms',480,205,32,blue,0);t('均值 0.16 → 1.65 ms',475,340,32,green,1);t('不同数学任务；不能外推训练提速',285,505,30,red,2)}
if(i===6){for(let j=0;j<4;j++){box('输入 '+(j+1),100,115+j*95,160);d.arrow(270,152+j*95,535,285,0,blue)}box('最终状态',550,250,225,1,purple);d.arrow(785,287,905,287,1);box('解码器',920,250,220,1,green);t('固定宽度出口',515,365,32,purple,1);p('M290,450 C500,520 940,520 1010,340',2,green,4);t('带注意力的 RNN 也能读取多个状态',375,485,29,green,2)}
if(i===7){chain(190);t('书',170,130,32,blue);t('精彩',980,130,32,blue);p('M200,295 C300,345 820,345 1005,295',1,red,4);t('长路径：反向梯度也要经过多次变换',280,360,31,red,1);d.arrow(200,445,1000,445,2,green);t('全注意力：一层可直接交互',340,485,31,green,2)}
if(i===8){box('所有 Q',105,170,205);box('所有 K',105,315,205);d.arrow(320,207,480,280);d.arrow(320,352,480,300);box('比较 → 权重',495,250,255,1,purple);d.arrow(760,287,895,287,1);box('汇合 V',910,250,225,1,green);t('同一层：各位置批量计算',335,390,33,green,1);t('自回归生成仍逐词推进；需要因果掩码',250,500,29,red,2)}
if(i===9){for(let r=0;r<4;r++)for(let c=0;c<4;c++)d.box(130+c*40,180+r*40,35,35,0,blue);t('4² = 16',140,370,31,blue);d.arrow(345,260,510,260,1);for(let r=0;r<8;r++)for(let c=0;c<8;c++)d.box(535+c*25,160+r*25,21,21,1,green);t('8² = 64',555,380,31,green,1);t('长度 × 2',850,200,32,purple,1,290);t('配对 × 4',850,270,32,red,1,290);t('分块可省存储；全注意力计算仍是二次量级',205,485,29,red,2)}
if(i===10){const names=['依赖深度','本机计时','输出一致性'];names.forEach((v,j)=>{box(v,120+j*365,160,285,j, [blue,purple,green][j]);if(j<2)d.arrow(415+j*365,197,475+j*365,197,j)});t('python3 code/main.py',320,310,37,blue,0);t('统一任务 / 输入 / 精度',370,395,33,purple,1);t('GPU 测试还需要预热、同步及可比模型',285,495,30,red,2)}
if(i===11){box('循环状态',130,140,260);d.arrow(400,180,535,180);box('逐步传递',550,140,260);box('注意力',130,285,260,1,green);d.arrow(400,325,535,325,1,green);box('直接交互',550,285,260,1,green);t('串行深度',850,160,32,blue,0,280);t('配对代价',850,305,32,red,1,280);t('区分：依赖深度 / 总工作量 / 实际耗时',250,430,31,purple,2);t('下一步：运行代码，学习 Q、K、V',320,505,30,green,2)}
}}))};
export default deck;
