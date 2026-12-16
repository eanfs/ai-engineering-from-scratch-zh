import {defaultTheme,layout,spotifyCamera,type Deck,type DrawContext} from '../../packages/board-kit/src/deck-entry.ts';
import lesson from './lesson.json' with {type:'json'};

const {ink,green,blue,purple,red}=defaultTheme;
const paper='#fafcf7';
const fill={green:'rgba(116,171,69,0.34)',blue:'rgba(55,136,174,0.22)',purple:'rgba(153,118,185,0.30)',red:'rgba(214,107,96,0.28)',ink:'rgba(37,43,40,0.08)'};
const positions=layout(13);
const camera=spotifyCamera(13,positions);
// 13 场：s12 本身就是回顾板（六个部件 + 两种 block），尾部不再用镜头巡一遍画布——
// 那会把 z 拉到 0.175–0.35，正好在结论被念出来的 20 秒里放一张看不清的「地图」。
// 回顾直接钉在最后一块面板上。
camera.recap={firstReview:[12],secondReview:[12],tailFrames:180,wideFloor:0.72};
// 镜头：每场都把面板铺满画框（0.96–1.02）。只做缩放（local.z），不做中心平移——平移会把标题切出画。
// 低于 0.96 时旁边那块面板的边缘会露出 47–175px，别人的标题就跟着进画；0.96 以上最多只剩 40px 的空白边。
camera.local={...camera.local,z:[1.00,0.98,0.97,0.96,0.97,0.96,0.98,0.97,0.96,0.97,0.98,0.98,1.00]};
camera.move={...camera.move,lead:0.60,wideFactor:0.88};
camera.opening={...camera.opening,cy:camera.opening.cy-60,z:0.98};
// 收尾不拉全景：默认 overview 会把整张 4400 宽的画布塞进 1280，末帧 CTA 只剩 4px。
// 只在最后一块面板上做一次轻拉背（0.96 → 0.72），互动提示仍然读得清。
camera.overview={cx:positions[12].x+640,cy:positions[12].y+310,z:0.72};

/** 圆：加号节点与外圈的共用路径。 */
const circle=(cx:number,cy:number,r:number)=>`M${cx-r},${cy} a${r},${r} 0 1,0 ${2*r},0 a${r},${r} 0 1,0 ${-2*r},0`;

/**
 * 横线：手绘抖动滤镜是 feDisplacementMap，按路径包围盒取区域。
 * 完全水平的单线段包围盒高度为 0，滤镜会把整条线吃掉——必须给它 4px 的起伏。
 */
function hline(k:ReturnType<typeof pen>,x1:number,x2:number,y:number,beat:number,color=ink,sw=2){
  k.p(`M${x1},${y} Q${(x1+x2)/2},${y-4} ${x2},${y+2}`,beat,color,sw);
}
/** 竖线：同理，单段竖线宽度为 0，也要给一点横向起伏。 */
function vline(k:ReturnType<typeof pen>,y1:number,y2:number,x:number,beat:number,color=ink,sw=2){
  k.p(`M${x},${y1} Q${x+4},${(y1+y2)/2} ${x+1},${y2}`,beat,color,sw);
}

/** 等距投影盒子：前面 + 顶面 + 右侧面，给卡片一点体积。 */
function isoBox(k:ReturnType<typeof pen>,x:number,y:number,w:number,h:number,dep:number,beat:number,color=ink,f=paper){
  k.p(`M${x+dep*0.26},${y+h+dep*0.12} L${x+w+dep*0.26},${y+h+dep*0.12} L${x+w+dep*0.92},${y+h-dep*0.5} L${x+dep*0.92},${y+h-dep*0.5} Z`,beat,"rgba(37,43,40,0.10)",0.6,paper);
  k.p(`M${x},${y} L${x+dep*0.72},${y-dep*0.58} L${x+w+dep*0.72},${y-dep*0.58} L${x+w},${y} Z`,beat,color,2.2,f);
  k.p(`M${x+w},${y} L${x+w+dep*0.72},${y-dep*0.58} L${x+w+dep*0.72},${y+h-dep*0.58} L${x+w},${y+h} Z`,beat,color,2.2,f);
  k.box(x,y,w,h,beat,color,f);
}

/** 矩阵外框：把整块矩阵的轮廓画出来，5×5 与 5×6 才数得清；掩码的空格子也有边界。 */
function cellFrame(k:ReturnType<typeof pen>,x:number,y:number,cell:number,rows:number,cols:number,beat:number,color:string,sw=2){
  const pad=cell*0.16;
  k.p(`M${x-pad},${y-pad} L${x+cols*cell+pad},${y-pad} L${x+cols*cell+pad},${y+rows*cell+pad} L${x-pad},${y+rows*cell+pad} Z`,beat,color,sw);
}

/**
 * 方格表：掩码与分数矩阵。只有它能画非方阵（rows ≠ cols）。
 * 刻意画成平铺的方格，不做等距——5×5 与 5×6 要一眼数得出列数，斜投影会把格子挤成一堆。
 * 每行 3px 的横向漂移只是让手绘滤镜有个抓手。alpha 小于 0.015 的格子不画，掩码的空格才是干净的纸。
 */
function cellGrid(k:ReturnType<typeof pen>,x:number,y:number,cell:number,rows:number,cols:number,
                  alphaAt:(i:number,j:number)=>number,beat:number,color:string,rgb:string,skew=0.10){
  const s=cell*(1-0.12);
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
    const a=Math.min(0.8,alphaAt(i,j));
    if(a<0.015)continue;
    const px=x+j*cell+i*cell*skew*0.6, py=y+i*cell;
    const stroke=a>=0.30?color:`rgba(${rgb},0.22)`;
    k.p(`M${px},${py} L${px+s},${py} L${px+s},${py+s} L${px},${py+s} Z`,beat,stroke,1.4,`rgba(${rgb},${a.toFixed(2)})`);
  }
}

/** 椭圆环：给一个结论亲手圈一下。 */
function ring(k:ReturnType<typeof pen>,cx:number,cy:number,rx:number,ry:number,beat:number,color:string,sw=3){
  k.p(`M${cx-rx},${cy} C${cx-rx},${cy-ry} ${cx+rx*0.15},${cy-ry*1.06} ${cx+rx},${cy} C${cx+rx},${cy+ry} ${cx-rx*0.15},${cy+ry*0.96} ${cx-rx},${cy}`,beat,color,sw);
}

function pen(d:DrawContext,sceneTitle:string){
  let n=0;
  const id=()=>'p'+(n++);
  return {
    t:(v:string,x:number,y:number,size:number,color:string,beat:number,w=Math.max(240,1180-x))=>d.text(id(),v,x,y,size,color,beat,w),
    p:(path:string,beat:number,color=ink,sw=3,f='none')=>d.stroke(id(),path,beat,color,sw,f),
    box:(x:number,y:number,w:number,h:number,beat:number,color=ink,f='none')=>d.box(x,y,w,h,beat,color,f),
    ar:(x:number,y:number,a:number,b:number,beat:number,color=green)=>d.arrow(x,y,a,b,beat,color),
    hi:(x:number,y:number,w:number,h:number,beat:number)=>d.highlight(x,y,w,h,beat),
    stamp:(path:string,beat:number,color=red)=>d.stamp(path,beat,color),
    cart:(x:number,y:number,w:number,h:number,dx:number,beat:number,color:string)=>d.cart(x,y,w,h,dx,0,beat,color),
    // 标题一律取 lesson.json，绝不在这里写死：改讲稿标题时画面必须跟着走。
    title:()=>d.text(id(),sceneTitle,72,16,40,ink,0,1100),
    rule:()=>d.stroke(id(),'M72,68 Q240,60 430,68',0,green,8),
    // 背景透视网格：三条地平线 + 两侧斜线，给面板一个「空间底面」。
    back:()=>{
      for(let i=0;i<3;i++) d.stroke(id(),`M40,${610-i*17} L1240,${610-i*17}`,0,'rgba(37,43,40,0.09)',1.2);
      for(let i=0;i<5;i++) d.stroke(id(),`M${60+i*280},610 L${140+i*280},540`,0,'rgba(37,43,40,0.055)',1);
    },
  };
}

const draws:((d:DrawContext,title:string)=>void)[]=[
  // s01 三个部件已经就位
  (d,title)=>{const k=pen(d,title);k.title();k.rule();k.back();
    const cards:[string,string,string,string][]=[
      ['07-02 Q/K/V','三个投影','一个注意力头的基本零件',blue],
      ['07-03 多头','并行的几组关系','把关系拆开分别学',green],
      ['07-04 位置','补上了顺序','RoPE 旋转 Q、K',purple]];
    cards.forEach(([name,tag,desc,col],i)=>{
      const x=90+i*370;
      isoBox(k,x,140,330,180,14,0,col,paper);
      k.t(name,x+24,168,26,col,0,300);
      k.t(tag,x+24,224,22,ink,0,290);
      k.t(desc,x+24,268,20,ink,0,290);
    });
    k.ar(424,232,452,232,0,ink);k.ar(794,232,822,232,0,ink);
    hline(k,90,1150,352,1,'rgba(37,43,40,0.25)',2);
    k.t('拼起来 = 一个完整的注意力层',90,370,32,ink,1,700);
    k.t('但它只是特征提取器，还不是能往上叠的模型',90,424,26,ink,1,1080);
    k.hi(88,486,404,66,2);
    k.t('往上叠几十层、还不崩？',112,500,30,red,2,1060);},

  // s02 六个部件：把一层变成一块砖
  (d,title)=>{const k=pen(d,title);k.title();k.rule();k.back();
    const parts:[string,string,string][]=[
      ['嵌入+位置','入口',blue],['自注意力','能力',green],['前馈','能力',green],
      ['cross','能力',purple],['残差','深度',red],['归一化','深度',red]];
    parts.forEach(([name,tag,col],i)=>{
      const x=88+i*182;
      isoBox(k,x,140,170,112,10,0,col,paper);
      k.t(name,x+18,164,22,col,0,150);
      k.t(tag,x+18,212,22,ink,0,150);
    });
    k.p('M88,258 L88,282 L258,282 L258,258',1,blue,3);
    k.p('M270,258 L270,282 L804,282 L804,258',1,green,3);
    k.p('M816,258 L816,282 L1168,282 L1168,258',1,red,3);
    k.t('入口',150,292,20,blue,1,120);
    k.t('能力',510,292,20,green,1,120);
    k.t('深度',958,292,20,red,1,120);
    k.t('一个入口、三个能力、两个深度守卫',88,344,28,ink,1,900);
    k.hi(84,400,1104,64,2);
    k.t('注意力负责混合，前馈负责变换，残差和归一化负责叠深',110,414,28,ink,2,1060);
    k.box(86,486,1096,54,2,'rgba(37,43,40,0.20)','rgba(37,43,40,0.05)');
    k.t('后面七场把这六个部件一个一个拆开看',112,498,24,ink,2,1040);},

  // s03 一个向量的旅程：残差流
  (d,title)=>{const k=pen(d,title);k.title();k.rule();k.back();
    k.t('注意力跨位置混合 → 残差往前带 → 前馈逐位置变换 → 归一化稳住',90,108,24,ink,0,1100);
    hline(k,110,1140,300,0,green,7);
    k.box(250,196,180,74,0,blue,paper);k.t('自注意力',272,214,24,blue,0,150);
    k.box(600,196,180,74,0,green,paper);k.t('前馈',622,214,24,green,0,150);
    k.ar(300,294,300,272,0,blue);k.ar(380,272,380,294,0,blue);
    k.ar(640,294,640,272,0,green);k.ar(720,272,720,294,0,green);
    k.t('x + f(x)',880,150,40,ink,1,300);
    k.t('输出 = 输入 + 子层输出',880,212,22,green,1,320);
    k.t('残差流：一层都没断',880,258,22,ink,0,320);
    // 反事实另起一条虚线，压在主干下面：主干本身永远是通的，不能被任何记号切断。
    k.t('没有残差时（反事实）',110,322,22,red,2,420);
    for(let x=110;x<548;x+=32) k.p(`M${x},366 Q${x+8},362 ${x+18},366`,2,red,2.5);
    for(let i=0;i<6;i++) vline(k,366,382,110+i*75,2,red,2);
    // 斜杠压在最后一段虚线上、第 7 个刻度挪到斜杠另一侧：读起来是「线在这里断了」，不是一个分隔符。
    k.p('M528,348 L552,384',2,red,3);k.p('M556,348 L580,384',2,red,3);
    vline(k,366,382,592,2,red,2);
    k.t('约六层之后接不住',110,392,30,red,2,540);
    k.t('示意，非测量',620,400,22,ink,2,240);
    k.hi(86,440,780,58,2);
    k.t('深度真正的天花板在这里，不是注意力不够聪明',112,454,28,ink,2,760);
    k.t('六个部件都挂在这条主干上',110,512,24,ink,2,700);},

  // s04 Encoder：两条子层，双向
  (d,title)=>{const k=pen(d,title);k.title();k.rule();k.back();
    k.t('LN → 自注意力 → + → LN → 前馈 → +',90,108,26,blue,0,1100);
    const y=170;
    k.t('x',84,182,28,ink,0,40);
    k.box(110,y,86,64,0,ink,paper);k.t('LN',134,y+18,24,ink,0,70);
    k.box(240,y,170,64,0,blue,paper);k.t('自注意力',262,y+18,24,blue,0,150);
    k.p(circle(470,y+32,20),0,green,3,paper);k.t('+',462,y+13,26,green,0,40);
    k.box(530,y,86,64,0,ink,paper);k.t('LN',554,y+18,24,ink,0,70);
    k.box(660,y,170,64,0,green,paper);k.t('前馈',682,y+18,24,green,0,150);
    k.p(circle(890,y+32,20),0,green,3,paper);k.t('+',882,y+13,26,green,0,40);
    k.t("x′",932,182,28,ink,0,60);
    k.ar(196,202,238,202,0,ink);k.ar(410,202,448,202,0,ink);k.ar(490,202,528,202,0,ink);
    k.ar(616,202,658,202,0,ink);k.ar(830,202,868,202,0,ink);k.ar(910,202,928,202,0,ink);
    k.p('M110,236 L110,258 Q110,266 118,266 L462,266 Q470,266 470,258 L470,240',0,blue,2);
    k.p('M530,236 L530,258 Q530,266 538,266 L882,266 Q890,266 890,258 L890,240',0,green,2);
    k.t('两条子层：自注意力 + 前馈，各自包一层残差',90,290,26,ink,0,900);
    cellFrame(k,150,330,26,6,6,1,'rgba(116,171,69,0.45)',2);
    cellGrid(k,150,330,26,6,6,()=>0.32,1,green,'116,171,69');
    k.t('双向、无掩码',390,344,32,green,1,420);
    k.t('每个位置都看得到所有位置',390,398,24,ink,1,520);
    k.t('包括它后面那些',390,444,24,red,1,400);
    k.hi(376,498,748,48,2);
    k.t('BERT / T5 编码器 / ModernBERT 都用这张图',400,508,24,red,2,700);},

  // s05 Decoder：三条子层
  (d,title)=>{const k=pen(d,title);k.title();k.rule();k.back();
    k.t('masked self → cross → FFN',90,108,26,blue,0,700);
    k.t('1',112,168,20,ink,0,30);k.t('2',112,272,20,ink,0,30);k.t('3',112,376,20,ink,0,30);
    k.box(140,150,400,70,0,blue,paper);k.t('掩码自注意力',168,170,26,blue,0,340);
    k.box(140,254,400,70,0,purple,paper);k.t('cross-attention',168,274,26,purple,0,340);
    k.box(140,358,400,70,0,green,paper);k.t('前馈',168,378,26,green,0,260);
    k.ar(200,220,200,252,0,ink);k.ar(200,324,200,356,0,ink);k.ar(200,428,200,452,0,ink);
    k.t('每条子层外面都包一层残差',140,452,24,ink,0,420);
    cellFrame(k,650,150,40,5,5,1,'rgba(214,107,96,0.5)',2);
    cellGrid(k,650,150,40,5,5,(i,j)=>j<=i?0.62:0,1,red,'214,107,96');
    k.t('j ≤ i',650,364,40,red,1,200);
    k.t('三角掩码：位置 i 只看 ≤ i',650,424,22,ink,1,340);
    k.t('生成时看不到未来',650,466,22,ink,1,320);
    k.t('cross：编码器信息进解码器的唯一通道',650,508,22,purple,2,540);
    k.t('删掉它，解码器就无从知道源句',140,506,24,red,2,440);},

  // s06 Cross-attention：唯一不是方阵的分数矩阵
  (d,title)=>{const k=pen(d,title);k.title();k.rule();k.back();
    k.t('解码器自注意力',90,116,24,blue,0,300);
    k.t('解码器 (5,8)',90,150,20,ink,0,300);
    cellFrame(k,110,192,40,5,5,0,'rgba(55,136,174,0.5)',2);
    cellGrid(k,110,192,40,5,5,(i,j)=>i===j?0.72:0.26,0,blue,'55,136,174');
    k.t('Cross-attention',620,116,24,purple,1,400);
    k.t('编码器 (6,8) → k、v',620,150,20,ink,1,420);
    cellFrame(k,660,192,40,5,6,1,'rgba(153,118,185,0.5)',2);
    cellGrid(k,660,192,40,5,6,(i,j)=>0.22+0.09*j,1,purple,'153,118,185');
    k.t('5 × 5',110,404,36,blue,2,180);
    k.t('5 × 6',660,404,36,purple,2,180);
    k.t('q、k、v 都来自解码器 → (5,5)',110,456,22,ink,2,360);
    k.t('q 来自解码器，k、v 来自编码器 → (5,6)',620,456,22,ink,2,540);
    k.hi(86,496,1104,60,2);
    k.t('不是方阵的那一个，就是「源序列」的身份',112,508,28,red,2,1060);},

  // s07 Pre-norm vs post-norm
  (d,title)=>{const k=pen(d,title);k.title();k.rule();k.back();
    isoBox(k,90,140,470,340,16,0,blue,paper);
    k.t('post-norm',114,164,32,blue,0,300);
    k.t('2017 原论文',114,204,22,ink,0,300);
    k.box(120,240,400,54,0,ink,paper);k.t('残差相加',142,252,24,ink,0,360);
    k.ar(320,296,320,312,0,ink);
    k.box(120,314,400,54,0,blue,paper);k.t('LayerNorm',142,326,24,blue,0,360);
    // 两句各自成行：合成一句在 430px 卡里换行，第二行会压到下面那句。
    k.t('post-norm 得配 warmup',120,382,22,red,1,400);
    k.t('否则很难训深',120,412,22,red,1,400);
    k.t('学习率一高就发散',120,444,22,red,1,400);
    isoBox(k,620,140,470,340,16,2,green,paper);
    k.t('pre-norm',644,164,32,green,2,300);
    k.t('2026 默认',956,170,24,red,2,130);
    k.box(650,250,400,54,2,ink,paper);k.t('LayerNorm → 子层',672,262,24,ink,2,360);
    k.ar(850,306,850,322,2,green);
    k.box(650,324,400,54,2,green,paper);k.t('+ 残差相加',672,336,24,green,2,360);
    k.t('Llama / Qwen / Mistral',650,396,22,ink,2,420);
    k.t('GPT-3 之后的模型全用它',650,434,22,ink,2,420);
    k.t('归一化挪到子层之前，主干那条线更干净',90,510,26,ink,2,800);},

  // s08 2026 的 block：五个替换
  (d,title)=>{const k=pen(d,title);k.title();k.rule();k.back();
    k.t('2017',120,86,22,ink,0,120);k.t('2026',430,86,22,purple,0,120);
    const rows:[string,string,string][]=[
      ['LayerNorm','RMSNorm','砍掉均值中心化'],
      ['ReLU 前馈','SwiGLU','门控 + 三个矩阵'],
      ['绝对/学习位置','RoPE','按位置旋转 Q、K'],
      ['多头注意力','GQA','K、V 共享头'],
      ['带偏置线性层','无偏置','少一批参数']];
    rows.forEach(([a,b,c],i)=>{
      const y=128+i*74;
      k.box(100,y,280,56,0,ink,paper);k.t(a,122,y+14,22,ink,0,250);
      k.ar(386,y+28,422,y+28,0,green);
      k.box(434,y,270,56,1,purple,paper);k.t(b,456,y+14,24,purple,1,240);
      k.t(c,740,y+16,22,ink,1,420);
    });
    k.hi(86,500,1100,56,2);
    k.t('骨架不变：2017 那副架子，只换零件',112,512,28,green,2,1050);},

  // s09 SwiGLU 的账：参数从哪来
  (d,title)=>{const k=pen(d,title);k.title();k.rule();k.back();
    k.t('SwiGLU = swish(x·W1) ⊙ (x·W3) 再乘 W2',90,104,24,blue,0,900);
    k.box(90,142,230,44,0,ink,paper);k.t('x·W1 → Swish',112,150,22,ink,0,200);
    k.box(360,142,230,44,0,ink,paper);k.t('⊙ x·W3',382,150,22,ink,0,200);
    k.box(630,142,230,44,0,ink,paper);k.t('· W2',652,150,22,ink,0,200);
    k.ar(322,164,358,164,0,green);k.ar(592,164,628,164,0,green);
    k.t('三个矩阵，不是两个',880,150,22,ink,0,300);
    k.t('d = 8、扩展比 2.0：本机计数',90,192,22,blue,1,700);
    isoBox(k,90,248,330,96,14,1,blue,paper);
    k.t('ReLU block',114,266,24,blue,1,280);
    k.t('512',114,292,44,blue,1,200);
    isoBox(k,470,248,330,96,14,1,green,paper);
    k.t('SwiGLU block',494,266,24,green,1,280);
    k.t('640',494,292,44,green,1,200);
    k.t('r: 4 → 2.6',880,250,40,red,2,300);
    k.t('用更窄的前馈换更好的激活',880,300,20,ink,2,300);
    k.t('ReLU 512',130,356,22,ink,1,300);
    k.p('M130,380 L360,380 L360,418 L130,418 Z',1,blue,2,fill.blue);
    k.p('M360,380 L591,380 L591,418 L360,418 Z',1,green,2,fill.green);
    k.t('256',150,388,22,ink,1,90);k.t('256',380,388,22,ink,1,90);
    k.t('SwiGLU 640',130,428,22,ink,1,300);
    k.p('M130,452 L360,452 L360,490 L130,490 Z',1,blue,2,fill.blue);
    k.p('M360,452 L706,452 L706,490 L360,490 Z',1,green,2,fill.green);
    k.t('256',150,460,22,ink,1,90);k.t('384',380,460,22,ink,1,90);
    k.t('前馈部分 256 → 384',760,468,24,ink,2,340);
    k.t('注意力 256 + 前馈：ReLU 256 / SwiGLU 384，合计 512 / 640',130,512,22,ink,2,1000);},

  // s10 参数量账：一层 198M，32 层 6.3B
  (d,title)=>{const k=pen(d,title);k.title();k.rule();k.back();
    k.t('d = 4096，按 Llama 3 8B 量级逐项加',100,100,22,blue,0,700);
    const rows:[string,string,string,string,number][]=[
      ['注意力四个投影','4d² = 67M','4 × 4096²',blue,0],
      ['SwiGLU 前馈','3rd² = 131M','3 × 2.6 × 4096²',green,1],
      ['一层合计','198M/层','67M + 131M',ink,1],
      ['堆 32 层','32 层 6.3B','198M × 32',purple,2],
      ['加嵌入与输出头','量级 ≈ 80 亿','+ 约 1B',red,2]];
    rows.forEach(([label,value,detail,col,beat],i)=>{
      const y=132+i*74;
      k.t(label,100,y+10,24,ink,beat,300);
      k.ar(340,y+28,396,y+28,beat,green);
      k.t(value,410,y+2,30,col,beat,420);
      k.t(detail,900,y+12,22,ink,beat,280);
      hline(k,90,1150,y+58,beat,'rgba(37,43,40,0.14)',1.5);
    });
    k.box(86,496,300,44,2,red,fill.red);
    k.t('估算 · 非本机测量',110,506,24,red,2,280);
    k.t('配 GQA 与 r=3.5 才到 80.3 亿',420,506,22,ink,2,620);},

  // s11 三种架构怎么选
  (d,title)=>{const k=pen(d,title);k.title();k.rule();k.back();
    const cards:[string,string,string[],string,string,number][]=[
      ['纯编码器','分类、嵌入、文本问答',['BERT','DeBERTa','ModernBERT'],'双向 · 无掩码',blue,0],
      ['纯解码器','生成、聊天、代码、推理',['GPT','Llama','Claude','Qwen'],'带掩码 · 省掉 cross',green,1],
      ['编码器-解码器','输入有明确的源序列身份',['T5','BART','Whisper'],'双向 + cross',purple,2]];
    cards.forEach(([name,use,models,note,col,beat],i)=>{
      const x=90+i*370;
      isoBox(k,x,140,330,330,16,beat,col,paper);
      k.t(name,x+24,166,30,col,beat,290);
      k.t(use,x+24,214,22,ink,beat,290);
      models.forEach((m,j)=>k.t(m,x+26,252+j*42,24,ink,beat,280));
      k.t(note,x+26,414,22,col,beat,280);
    });
    k.t('纯解码器干脆省掉 cross，是 2026 的主流',90,484,26,ink,2,900);
    k.t('选型只看一件事：输入有没有独立的源序列',90,524,22,red,2,900);},

  // s12 回顾：六部件与两种 block
  (d,title)=>{const k=pen(d,title);k.title();k.rule();k.back();
    // 分组必须跟 s02 说的一致：一个入口、三个能力、两个深度守卫。按 1/3/2 排，不按 3+3。
    const chips:string[]=['嵌入+位置','自注意力','前馈','cross','残差','归一化'];
    chips.forEach((c,i)=>{
      const x=90+i*172;
      k.box(x,126,160,52,0,ink,paper);k.t(c,x+16,140,22,ink,0,150);
    });
    k.p('M90,186 L90,206 L250,206 L250,186',1,blue,3);
    k.p('M262,186 L262,206 L766,206 L766,186',1,green,3);
    k.p('M778,186 L778,206 L1110,206 L1110,186',1,red,3);
    k.t('入口',146,212,22,blue,1,120);
    k.t('能力',492,212,22,green,1,120);
    k.t('深度',922,212,22,red,1,120);
    k.t('5 × 6',90,258,46,purple,2,240);
    k.t('唯一不是方阵的分数矩阵',90,330,24,ink,2,540);
    k.t('源句与解码器之间唯一的那座桥',90,376,24,red,2,540);
    k.t('两种 block 外面都包着残差流',90,432,22,ink,2,460);
    k.box(610,246,250,270,1,blue,paper);
    k.t('encoder',632,254,24,blue,1,200);
    vline(k,316,480,622,1,green,3);
    k.p('M622,354 Q630,348 636,354',1,green,3);
    k.p('M622,424 Q630,418 636,424',1,green,3);
    k.box(636,330,206,48,0,ink,paper);k.t('自注意力',654,340,22,ink,0,180);
    k.box(636,400,206,48,0,ink,paper);k.t('前馈',654,410,22,ink,0,180);
    k.t('2 条 · 双向',636,462,22,blue,1,210);
    k.box(890,246,250,270,1,purple,paper);
    k.t('decoder',912,254,24,purple,1,200);
    vline(k,306,480,902,1,green,3);
    k.p('M902,326 Q910,320 916,326',1,green,3);
    k.p('M902,382 Q910,376 916,382',1,green,3);
    k.p('M902,438 Q910,432 916,438',1,green,3);
    k.box(916,304,206,44,1,ink,paper);k.t('masked self',934,312,22,ink,1,180);
    k.box(916,360,206,44,1,ink,paper);k.t('cross',934,368,22,ink,1,180);
    k.box(916,416,206,44,1,ink,paper);k.t('前馈',934,424,22,ink,1,180);
    k.t('3 条 · 掩码+cross',916,478,22,purple,1,230);},

  // s13 小结 + 互动
  (d,title)=>{const k=pen(d,title);k.title();k.rule();k.back();
    k.t('深度从哪来',90,104,24,blue,0,300);
    k.t('残差 + 归一化',126,162,46,green,0,560);
    // 46px 的 CJK 墨水在 top+30..top+68，不是紧贴 top。环按墨水算：
    // 包围盒 100–540 × 149–273 把 126–452 × 192–230 四边各让开 ≥26px，左边仍在 x≥100 之内。
    ring(k,320,211,220,62,2,red,3);
    k.t('不是注意力更聪明',90,282,28,ink,0,500);
    k.t('是把信号一路接住',90,324,28,ink,0,500);
    hline(k,660,1150,250,0,green,6);
    [710,860,1010].forEach(x=>{k.box(x,218,110,62,0,ink,paper);k.t('block',x+26,236,20,ink,0,90);});
    k.t('× 数十层',886,300,28,red,0,240);
    k.t('主干一层都没断',680,342,22,ink,0,300);
    k.t('零件换了，骨架没换',90,380,34,red,1,620);
    k.t('RMSNorm · SwiGLU · RoPE · GQA',90,434,26,purple,1,640);
    k.t('2026 的新零件挂在这条线上',680,396,22,ink,1,340);
    k.hi(86,478,1096,64,2);
    k.t('互动：只留编码器，模型能学到什么？评论区猜，下一课 BERT',112,492,30,ink,2,1060);},
];

export const deck:Deck={
  id:'07-05',
  title:'完整的 Transformer',
  subtitle:'注意力是主角，其余都是让你能叠深的脚手架',
  chapter:'第 07 章 · Transformer 深入',
  world:{width:4400,height:4000},
  theme:defaultTheme,
  style:{hand:true},
  camera,
  scenes:lesson.map((s,i)=>({...s,pos:positions[i],draw:d=>draws[i](d,s.title)})),
};
export default deck;
