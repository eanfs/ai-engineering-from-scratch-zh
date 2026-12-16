import {defaultTheme,layout,spotifyCamera,type Deck,type DrawContext} from '../../packages/board-kit/src/deck-entry.ts';
import lesson from './lesson.json' with {type:'json'};

const {ink,green,blue,purple,red}=defaultTheme;
const paper='#fafcf7';
const fill={green:'rgba(116,171,69,0.34)',blue:'rgba(55,136,174,0.22)',purple:'rgba(153,118,185,0.30)',red:'rgba(214,107,96,0.28)',ink:'rgba(37,43,40,0.08)'};
const positions=layout(13);
const camera=spotifyCamera(13,positions);
// 13 场：s01 是前两课的回顾，末段回顾镜头对准新叙事的两端——1–3 是问题，8–10 是解法三步。
camera.recap={firstReview:[1,2,3],secondReview:[8,9,10],tailFrames:180};

// 实跑矩阵来自 evidence/course-run.txt（6 token × 6 token，2 个头）。
const words=['the','cat','sat','on','the','mat'];
const head0=[[0.147,0.214,0.262,0.154,0.121,0.102],[0.113,0.230,0.217,0.156,0.219,0.065],
  [0.125,0.158,0.092,0.132,0.352,0.142],[0.103,0.245,0.346,0.154,0.103,0.048],
  [0.132,0.238,0.389,0.112,0.053,0.077],[0.177,0.177,0.228,0.161,0.111,0.146]];
const head1=[[0.180,0.161,0.136,0.217,0.167,0.139],[0.141,0.167,0.109,0.210,0.257,0.116],
  [0.186,0.171,0.141,0.166,0.116,0.219],[0.140,0.179,0.143,0.297,0.119,0.121],
  [0.153,0.095,0.153,0.222,0.339,0.039],[0.144,0.171,0.209,0.157,0.157,0.163]];

function pen(d:DrawContext){
  let n=0;
  const id=()=> 'g'+(n++);
  const ovalPath=(cx:number,cy:number,rx:number,ry:number)=>`M${cx-rx},${cy} C${cx-rx},${cy-ry} ${cx+rx*0.12},${cy-ry*1.06} ${cx+rx},${cy} C${cx+rx},${cy+ry} ${cx-rx*0.16},${cy+ry*0.96} ${cx-rx},${cy}`;
  return {
    t:(v:string,x:number,y:number,size:number,color:string,beat:number,w=460)=>d.text(id(),v,x,y,size,color,beat,w),
    p:(path:string,beat:number,color=ink,sw=3,f='none')=>d.stroke(id(),path,beat,color,sw,f),
    box:(x:number,y:number,w:number,h:number,beat:number,color=ink,f='none')=>d.box(x,y,w,h,beat,color,f),
    ar:(x:number,y:number,a:number,b:number,beat:number,color=green)=>d.arrow(x,y,a,b,beat,color),
    hi:(x:number,y:number,w:number,h:number,beat:number)=>d.highlight(x,y,w,h,beat),
    stamp:(path:string,beat:number,color=red)=>d.stamp(path,beat,color),
    cart:(x:number,y:number,w:number,h:number,dx:number,beat:number,color:string)=>d.cart(x,y,w,h,dx,0,beat,color),
    oval:(cx:number,cy:number,rx:number,ry:number,beat:number,color=ink,sw=3,f='none')=>d.stroke(id(),ovalPath(cx,cy,rx,ry),beat,color,sw,f),
    head:(x:number,y:number,beat:number,f:string)=>d.stroke(id(),`M${x-11},${y} a11,11 0 1,0 22,0 a11,11 0 1,0 -22,0 M${x-8},${y+10} q8,18 16,0`,beat,ink,2.4,f),
    title:(value:string)=>d.text(id(),value,72,16,40,ink,0,900),
    rule:()=>d.stroke(id(),'M72,68 Q240,60 430,68',0,green,8),
  };
}
function cross(x:number,y:number,s:number){return `M${x},${y} L${x+s},${y+s} M${x+s},${y} L${x},${y+s}`;}
/** 6×6 实跑注意力矩阵：格子填充色按权重线性映射，行标/列标取自真实 token。 */
function heat(k:ReturnType<typeof pen>,x:number,y:number,m:number[][],beat:number,color:string,rgb:string){
  const cell=52;
  words.forEach((w,c)=>k.t(w,x+c*cell+6,y-30,20,ink,beat,cell));
  m.forEach((row,r)=>{
    k.t(words[r],x-64,y+r*cell+16,20,ink,beat,56);
    row.forEach((v,c)=>k.p(`M${x+c*cell},${y+r*cell} L${x+(c+1)*cell},${y+r*cell} L${x+(c+1)*cell},${y+(r+1)*cell} L${x+c*cell},${y+(r+1)*cell} Z`,
      beat,color,1.6,`rgba(${rgb},${Math.min(0.86,v*2.2).toFixed(2)})`));
  });
}

const draws:(d:DrawContext)=>void[]=[
  d=>{const k=pen(d);k.title('回顾：从 RNN 到自注意力');k.rule();
    k.t('第 01 课 · 为什么需要 Transformer',90,100,26,blue,0,560);
    [0,1,2,3].forEach(i=>k.box(90+i*170,146,120,64,0,ink,paper));
    [0,1,2,3].forEach(i=>k.t('h'+(i+1),146+i*170,166,26,blue,0,60));
    [0,1,2].forEach(i=>k.ar(214+i*170,178,256+i*170,178,0,red));
    k.t('串行深度 = N',770,148,30,red,0,300);
    k.t('1024 个位置，就要连续等 1024 次',770,202,26,ink,0,460);
    k.t('第 02 课 · 从零实现 Self-Attention',90,300,26,green,1,560);
    ['投影 Q/K/V','打分 Q×Kᵀ','softmax','汇合 V'].forEach((s,i)=>{
      const last=i===3;
      k.box(80+i*300,346,250,70,1,last?green:ink,last?fill.green:paper);
      k.t(s,102+i*300,366,26,last?green:ink,1,210);
      if(!last)k.ar(334+i*300,381,376+i*300,381,1,green);
    });
    k.t('上一课试了两个头，却没回答：',90,500,30,ink,2,540);
    k.hi(660,474,520,84,2);k.t('为什么要多头？',700,500,34,red,2,320);},
  d=>{const k=pen(d);k.title('一句话里，四件事同时在做');k.rule();
    words.forEach((w,i)=>k.box(120+i*170,100,150,56,0,ink,paper));
    words.forEach((w,i)=>k.t(w,120+i*170+16,120,30,blue,0,120));
    k.t('主谓',120,240,30,blue,1,120);k.t('cat ←→ sat：谁在做事',260,240,28,blue,1,420);
    k.t('指代',120,300,30,purple,1,120);k.t('the 指的是哪一个名词',260,300,28,purple,1,420);
    k.t('句法',120,360,30,green,1,120);k.t('on the mat 算不算一个整体',260,360,28,green,1,460);
    k.t('语篇',120,420,30,red,1,120);k.t('它和上一句是什么关系',260,420,28,red,1,420);
    k.hi(790,225,370,215,2);k.t('四件事，一次全答',820,255,30,green,2,330);
    k.t('这就是注意力要解决的问题',820,330,26,ink,2,340);},
  d=>{const k=pen(d);k.title('但一个头，只有一张图');k.rule();
    k.oval(210,250,100,66,0,ink,3);k.head(170,214,0,fill.blue);
    k.t('一个头',155,350,28,ink,0,160);
    k.ar(330,250,450,250,0,green);
    for(let r=0;r<4;r++)for(let c=0;c<4;c++)k.box(470+c*58,200+r*58,58,58,0,ink,paper);
    k.t('一张 N × N 矩阵',470,150,28,ink,0,340);
    k.hi(470,374,232,58,1);k.t('每一行都要过 softmax',90,500,30,red,1,460);
    k.t('每一行的和 = 1',90,558,32,red,1,400);
    k.t('零和',830,150,32,red,2,160);
    k.box(830,200,80,230,2,blue,fill.blue);k.t('主谓',846,442,24,blue,2,110);
    [0,1,2].forEach(i=>{k.box(950+i*86,370,76,60,2,ink,fill.ink);k.t(['指代','句法','语篇'][i],962+i*86,442,24,ink,2,110);});
    k.t('一种关系被抬高，另外三种就被压低',830,492,26,red,2,470);},
  d=>{const k=pen(d);k.title('实跑：两张图，真的不一样');k.rule();
    k.t('头 0',120,80,28,blue,0,140);heat(k,160,140,head0,0,blue,'55,136,174');
    k.t('头 1',700,80,28,purple,1,140);heat(k,740,140,head1,1,purple,'153,118,185');
    k.t('the 这一行，最大 0.389 → sat',176,470,28,blue,1,520);
    k.t('同一行，最大 0.339 → the',756,470,28,purple,1,500);
    k.hi(264,348,52,52,2);k.hi(948,348,52,52,2);
    k.t('同一行输入，两个头画出两张图',280,530,30,green,2,620);},
  d=>{const k=pen(d);k.title('一张不够，就多画几张——别靠翻倍');k.rule();
    k.t('最直接的想法：并行跑几个头',90,110,30,green,0,480);
    [0,1,2].forEach(i=>{k.box(90,160+i*74,420,54,0,blue,fill.blue);k.t(`头 ${i}   全宽 8 维`,112,174+i*74,26,blue,0,380);});
    k.t('参数 × 3',560,150,36,red,1,240);k.stamp(cross(548,200,150),1,red);
    k.t('花钱买表达力，不算设计',90,430,30,red,1,480);
    k.hi(760,170,420,130,2);k.t('关键是拆开',790,200,34,green,2,300);
    k.t('不是复制',790,270,32,green,2,240);},
  d=>{const k=pen(d);k.title('关键：拆开，不是复制');k.rule();
    k.t('d_model = 8',90,110,30,blue,0,320);k.p('M90,162 L1090,162',0,blue,18);
    k.t('拆成 n_heads = 2 份',90,220,30,green,1,400);
    k.p('M90,272 L560,272',1,green,18);k.p('M600,272 L1090,272',1,purple,18);
    k.t('d_head = 4',180,292,28,green,1,200);k.t('d_head = 4',690,292,28,purple,1,200);
    k.box(90,370,300,170,2,red);k.t('8 × 8',180,392,34,red,2,180);k.t('全宽投影',152,450,26,red,2,220);
    k.stamp(cross(90,370,300),2,red);
    k.box(620,390,340,130,2,green,fill.green);k.t('8 × 4',726,410,34,green,2,180);
    k.t('每个头只投 4 维',648,466,26,green,2,300);},
  d=>{const k=pen(d);k.title('头是免费的');k.rule();
    k.t('单头   8 维',90,120,30,blue,0,280);k.p('M90,172 L1090,172',0,blue,16);
    k.t('两个头   4 + 4',90,240,30,green,1,340);k.p('M90,292 L560,292',1,green,18);k.p('M600,292 L1090,292',1,purple,18);
    k.t('参数量完全相同',620,240,30,ink,1,440);
    k.hi(90,370,520,64,2);k.t('头是免费的',120,388,32,green,2,300);
    k.t('加头不加参数，只加并行',660,388,30,ink,2,420);
    k.t('每个头专精自己的子空间，不用抢表示预算',90,490,30,purple,2,900);},
  d=>{const k=pen(d);k.title('头真的会专精吗？会');k.rule();
    k.t('探针研究 · 2019–2024',90,110,28,blue,0,420);
    k.head(180,200,0,fill.blue);k.head(400,200,0,fill.green);k.head(620,200,0,fill.purple);k.head(840,200,0,fill.red);
    k.t('位置',148,262,26,blue,0,100);k.t('前一个',368,262,26,green,0,130);
    k.t('复制',598,262,26,purple,0,100);k.t('命名实体',790,262,26,red,0,180);
    k.t('这些分工不是设计出来的',90,370,30,green,1,520);
    k.t('是在训练中自发长出来的',90,436,30,green,1,520);
    k.oval(880,510,92,50,2,red,3,fill.red);k.t('归纳头',836,492,28,red,2,200);
    k.t('上下文学习背后的电路',1010,498,26,ink,2,260);},
  d=>{const k=pen(d);k.title('解法第一步：reshape 与 transpose');k.rule();
    k.box(80,140,220,80,0,blue,fill.blue);k.t('X (N, 8)',106,162,28,blue,0,200);
    k.ar(310,180,430,128,0,blue);k.ar(310,180,430,213,0,purple);k.ar(310,180,430,298,0,green);
    k.box(440,95,200,66,0,blue,paper);k.t('Q',512,110,30,blue,0,80);
    k.box(440,180,200,66,0,purple,paper);k.t('K',512,195,30,purple,0,80);
    k.box(440,265,200,66,0,green,paper);k.t('V',512,280,30,green,0,80);
    k.box(700,150,460,56,1,ink,fill.ink);k.t('reshape → (N, 2, 4)',740,164,28,ink,1,400);
    k.t('N 个 token，2 个头，每个头 4 维',700,240,28,ink,1,460);
    k.box(700,330,460,56,2,purple,fill.purple);k.t('transpose → (2, N, 4)',740,344,28,purple,2,400);
    k.hi(700,430,460,64,2);k.t('两步里没有一个循环',722,448,30,green,2,420);},
  d=>{const k=pen(d);k.title('解法第二步：一次批量 matmul');k.rule();
    k.t('每个头拿自己那一片 Q、K、V',90,110,30,blue,0,560);
    k.t('互不通信',90,170,28,red,0,200);
    k.t('Qh × Khᵀ',90,250,40,blue,1,320);
    k.box(90,330,250,70,1,ink,paper);k.t('(2, N, 4)',122,348,26,ink,1,220);
    k.t('×',360,344,36,green,1,50);
    k.box(420,330,270,70,1,ink,paper);k.t('(2, 4, N)',452,348,26,ink,1,220);
    k.ar(710,365,830,365,1,green);k.t('(2, N, N)',840,344,26,green,1,260);
    k.t('÷ √d_head',90,450,38,purple,2,300);
    k.t('点积太大，softmax 会提前饱和',480,462,30,red,2,560);
    k.t('在真实硬件上，这就是一次 bmm',90,530,28,green,2,620);},
  d=>{const k=pen(d);k.title('解法第三步：拼回来，用 W_o 混合');k.rule();
    k.p('M80,220 L1180,220',0,ink,4);k.p('M80,330 L1180,330',0,ink,4);
    k.cart(90,180,140,44,280,0,blue);k.t('头 0',96,140,24,blue,0,90);
    k.cart(90,292,140,44,280,0,purple);k.t('头 1',96,392,24,purple,0,90);
    k.box(520,170,180,180,0,ink,paper);k.t('concat',552,236,28,ink,0,160);
    k.ar(710,260,830,260,1,green);k.box(840,200,200,120,1,green,fill.green);k.t('W_o',896,238,36,green,1,140);
    k.t('头之间唯一的交流就发生在这里',700,420,30,red,1,480);
    k.box(90,470,470,86,2,ink,paper);k.t('实跑 (6, 8) → (6, 8)',132,492,30,ink,2,400);
    k.t('接口没变',660,478,32,green,2,220);k.t('多头可以直接换掉单头',660,524,28,green,2,400);},
  d=>{const k=pen(d);k.title('代价不在参数，在推理的 KV 缓存');k.rule();
    k.t('推理时每个 token 的 K、V 都要缓存下来',90,110,30,red,0,720);
    for(let i=0;i<6;i++)k.box(90,170+i*40,320,30,0,ink,i%2?fill.ink:'none');
    k.t('token 越多，缓存越长',90,430,28,ink,0,360);
    k.t('96',574,190,72,red,1,200);k.p('M556,166 L700,254',1,red,9);
    k.ar(790,230,910,230,1,green);
    k.t('48',960,190,72,green,1,200);
    k.t('4 个 Q 头 / 2 个 KV 头',580,300,28,purple,1,460);
    k.t('缓存元素正好减少 2 倍',580,362,28,green,1,420);
    k.hi(90,470,1100,74,2);
    k.t('Llama 3 70B：64 个 Q 头配 8 个 KV 头',120,494,30,green,2,600);
    k.t('缓存缩小 8 倍 —— 这就是 GQA',770,494,30,red,2,420);},
  d=>{const k=pen(d);k.title('回到开头那句话');k.rule();
    k.oval(210,190,105,70,0,ink,3);k.head(170,150,0,fill.blue);
    k.t('一个头，一张图',130,290,30,ink,0,340);
    k.ar(350,190,470,190,0,green);
    k.box(490,140,210,100,0,red,paper);k.t('一种关系',520,168,30,red,0,190);
    k.t('四种关系挤进来，三种被抹平',490,290,28,red,0,560);
    ['拆开','并行','拼接','W_o'].forEach((step,i)=>{
      const last=i===3;
      k.box(80+i*278,370,238,74,1,last?green:ink,last?fill.green:paper);
      k.t(step,110+i*278,392,28,ink,1,180);
      if(!last)k.ar(322+i*278,407,358+i*278,407,1,green);
    });
    k.t('下一课：位置编码',90,510,32,red,2,380);
    k.t('没有它，注意力对顺序一无所知',520,518,28,ink,2,560);},
];

export const deck:Deck={
  id:'07-03',
  title:'多头注意力',
  subtitle:'一个问题，四步解法',
  chapter:'第 07 章 · Transformer 深入',
  world:{width:4400,height:3400},
  theme:defaultTheme,
  // 显式声明手绘观感，不靠 camera.motion 反推：换相机不该改画面风格。
  style:{hand:true},
  camera,
  scenes:lesson.map((s,i)=>({...s,pos:positions[i],draw:draws[i]})),
};
export default deck;
