import {defaultTheme,layout,spotifyCamera,type Deck,type DrawContext} from '../../packages/board-kit/src/deck-entry.ts';
import lesson from './lesson.json' with {type:'json'};

const {ink,green,blue,purple,red}=defaultTheme;
const paper='#fafcf7';
const fill={green:'rgba(116,171,69,0.34)',blue:'rgba(55,136,174,0.22)',purple:'rgba(153,118,185,0.30)',red:'rgba(214,107,96,0.28)',ink:'rgba(37,43,40,0.08)'};
const positions=layout(12);
const camera=spotifyCamera(12,positions);
// 12 场：末段回顾先扫「三种方案」（s03 总览 + s04 正弦 + s09 ALiBi），再回到 s10/s11 的选型。
camera.recap={firstReview:[2,3,8],secondReview:[9,10,11],tailFrames:180};
// 镜头：矩阵/热力图场景拉远一点看全，叙事场景略微推近。数组长度必须等于场景数。
camera.local={...camera.local,z:[0.92,0.90,0.88,0.80,0.90,0.86,0.82,0.90,0.80,0.90,0.88,0.92]};
camera.move={...camera.move,lead:0.60,wideFactor:0.88};
camera.opening={...camera.opening,cy:camera.opening.cy-60,z:0.98};

/** 等距投影盒子：前面 + 顶面 + 右侧面，给矩阵/卡片一点 3D 体积。 */
function isoBox(k:ReturnType<typeof pen>,x:number,y:number,w:number,h:number,dep:number,beat:number,color=ink,f=paper){
  // 落影：盒底向右下错开一层淡墨，让卡片「站在纸上」
  k.p(`M${x+dep*0.26},${y+h+dep*0.12} L${x+w+dep*0.26},${y+h+dep*0.12} L${x+w+dep*0.92},${y+h-dep*0.5} L${x+dep*0.92},${y+h-dep*0.5} Z`,beat,"rgba(37,43,40,0.10)",0.6,paper);
  k.p(`M${x},${y} L${x+dep*0.72},${y-dep*0.58} L${x+w+dep*0.72},${y-dep*0.58} L${x+w},${y} Z`,beat,color,2.2,f);
  k.p(`M${x+w},${y} L${x+w+dep*0.72},${y-dep*0.58} L${x+w+dep*0.72},${y+h-dep*0.58} L${x+w},${y+h} Z`,beat,color,2.2,f);
  k.box(x,y,w,h,beat,color,f);
}
/** 等距斜投影热力网格：每格一个平行四边形，alpha 按权重。 */
function isoHeat(k:ReturnType<typeof pen>,x:number,y:number,cell:number,n:number,weight:(i:number,j:number)=>number,beat:number,color:string,rgb:string,skew=0.5){
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const px=x+j*cell+i*cell*skew, py=y+i*cell;
    const a=Math.min(0.8,weight(i,j)*2.2).toFixed(2);
    k.p(`M${px},${py} L${px+cell*0.72},${py-cell*0.42} L${px+cell*0.72+cell},${py-cell*0.42} L${px+cell},${py} Z`,beat,color,1.2,`rgba(${rgb},${a})`);
    k.p(`M${px+cell},${py} L${px+cell*0.72+cell},${py-cell*0.42} L${px+cell*0.72+cell},${py-cell*0.42+cell} L${px+cell},${py+cell} Z`,beat,color,1.2,`rgba(${rgb},${Math.min(0.5,weight(i,j)*1.2).toFixed(2)})`);
  }
}
/** 正弦波：按采样点画折线，用来表现「每个维度一个频率」。 */
function sine(k:ReturnType<typeof pen>,x:number,y:number,w:number,freq:number,amp:number,beat:number,color:string,sw=2.4){
  let d='';
  for(let i=0;i<=48;i++){const u=i/48,px=x+u*w,py=y-Math.sin(u*freq*Math.PI*2)*amp;d+=(i?' L':'M')+px.toFixed(1)+','+py.toFixed(1);}
  k.p(d,beat,color,sw);
}
/** 椭圆环：RoPE 的旋转平面。 */
function ring(k:ReturnType<typeof pen>,cx:number,cy:number,rx:number,ry:number,beat:number,color:string,sw=3){
  k.p(`M${cx-rx},${cy} C${cx-rx},${cy-ry} ${cx+rx*0.15},${cy-ry*1.06} ${cx+rx},${cy} C${cx+rx},${cy+ry} ${cx-rx*0.15},${cy+ry*0.96} ${cx-rx},${cy}`,beat,color,sw);
}

function pen(d:DrawContext){
  let n=0;
  const id=()=> 'p'+(n++);
  return {
    t:(v:string,x:number,y:number,size:number,color:string,beat:number,w=520)=>d.text(id(),v,x,y,size,color,beat,w),
    p:(path:string,beat:number,color=ink,sw=3,f='none')=>d.stroke(id(),path,beat,color,sw,f),
    box:(x:number,y:number,w:number,h:number,beat:number,color=ink,f='none')=>d.box(x,y,w,h,beat,color,f),
    ar:(x:number,y:number,a:number,b:number,beat:number,color=green)=>d.arrow(x,y,a,b,beat,color),
    hi:(x:number,y:number,w:number,h:number,beat:number)=>d.highlight(x,y,w,h,beat),
    stamp:(path:string,beat:number,color=red)=>d.stamp(path,beat,color),
    cart:(x:number,y:number,w:number,h:number,dx:number,beat:number,color:string)=>d.cart(x,y,w,h,dx,0,beat,color),
    title:(v:string)=>d.text(id(),v,72,16,40,ink,0,900),
    rule:()=>d.stroke(id(),'M72,68 Q240,60 430,68',0,green,8),
    // 背景透视网格：三条地平线 + 两侧斜线，给面板一个「空间底面」，大场景平移时不至于空。
    back:()=>{
      for(let i=0;i<3;i++) d.stroke(id(),`M40,${610-i*17} L1240,${610-i*17}`,0,'rgba(37,43,40,0.09)',1.2);
      for(let i=0;i<5;i++) d.stroke(id(),`M${60+i*280},610 L${140+i*280},540`,0,'rgba(37,43,40,0.055)',1);
    },
  };
}
const words=['the','cat','sat','on','the','mat'];

const draws:(d:DrawContext)=>void[]=[
  // s01 位置一丢，顺序就没了
  d=>{const k=pen(d);k.title('位置一丢，顺序就没了');k.rule();k.back();
    k.t('原序',90,104,24,blue,0,120);
    words.forEach((w,i)=>isoBox(k,90+i*150,132,120,52,10,0,i===0?blue:ink,paper));
    words.forEach((w,i)=>k.t(w,90+i*150+16,150,28,blue,0,110));
    k.t('打乱后',90,240,24,red,1,120);
    ['mat','the','on','sat','cat','the'].forEach((w,i)=>isoBox(k,90+i*150,268,120,52,10,1,red,paper));
    ['mat','the','on','sat','cat','the'].forEach((w,i)=>k.t(w,90+i*150+16,286,28,red,1,110));
    k.t('注意力矩阵只是把同样的行换个顺序',90,392,28,ink,1,520);
    k.hi(90,446,900,66,2);k.t('它不知道谁在前、谁在后',120,464,30,red,2,420);},
  // s02 为什么这是致命的
  d=>{const k=pen(d);k.title('为什么这是致命的');k.rule();k.back();
    isoBox(k,90,120,300,120,14,0,blue,fill.blue);k.t('狗咬人',150,152,34,blue,0,180);k.t('名词在前，动词在后',120,206,24,ink,0,320);
    isoBox(k,470,120,300,120,14,0,red,fill.red);k.t('人咬狗',530,152,34,red,0,180);k.t('主客颠倒',512,206,24,ink,0,240);
    k.t('=',790,158,52,ink,0,60);
    k.t('同一个注意力分数矩阵',860,150,26,ink,0,340);
    k.t('词袋里这不是 bug：一袋词本来就没有顺序',90,320,28,ink,1,520);
    k.t('语言、代码、音频、视频——顺序就是意义本身',90,382,28,red,1,560);
    k.hi(90,450,980,72,2);k.t('打乱 = 另一句话、另一个程序、另一段声音',120,468,28,red,2,540);},
  // s03 三个时代的答案
  d=>{const k=pen(d);k.title('三个时代的答案');k.rule();k.back();
    k.p('M90,190 L1150,190',0,ink,4);
    const nodes=[[190,'2017',blue,'绝对正弦','加一张固定的 sin/cos 表'],[610,'2021',green,'RoPE','按位置旋转 Q、K'],[1010,'2022',purple,'ALiBi','按距离加线性惩罚']];
    nodes.forEach(([x,year,col,name,desc],i)=>{
      k.p(`M${x},170 L${x},210`,0,col,6);
      k.t(String(year),x-28,120,30,col,0,120);
      isoBox(k,x-120,240,240,140,12,1+i%2,col,paper);
      k.t(String(name),x-96,266,30,col,1+i%2,180);
      k.t(String(desc),x-96,330,22,ink,1+i%2,340);
    });
    k.t('一个加表、一个旋转、一个加惩罚',90,450,30,ink,2,460);
    k.t('到 2026 年，胜负已经分出来了',90,510,28,red,2,420);},
  // s04 绝对正弦：给每个维度一个频率
  d=>{const k=pen(d);k.title('绝对正弦：给每个维度一个频率');k.rule();k.back();
    k.t('PE[pos, 2i]   = sin(pos / 10000^(2i/d))',90,110,26,blue,0,600);
    k.t('PE[pos, 2i+1] = cos(...)',90,152,26,blue,0,380);
    // 等距热力图：行为位置、列为维度，权重用 |sin| 表达频率差异
    isoHeat(k,120,240,34,8,(i,j)=>Math.abs(Math.sin((i+1)/(Math.pow(2,j+1)))),0,blue,'55,136,174',0.55);
    k.t('位置 →',90,560,22,ink,0,140);
    k.t('维度（越往右频率越低）',470,560,22,ink,0,520);
    // 三条不同频率的正弦波
    sine(k,700,300,420,1.0,30,1,blue);sine(k,700,380,420,2.0,24,1,green);sine(k,700,460,420,4.0,16,1,purple);
    k.t('低维转得快，高维转得慢',700,520,24,ink,2,420);
    k.t('像一把刻度疏密不同的尺子',700,556,24,ink,2,360);},
  // s05 正弦的边界
  d=>{const k=pen(d);k.title('正弦的边界：训练长度之外');k.rule();k.back();
    k.p('M100,300 L1140,300',0,ink,6);
    for(let i=0;i<=10;i++)k.p(`M${100+i*104},284 L${100+i*104},316`,0,ink,2.4);
    k.p('M100,300 L720,300',0,green,12);
    k.t('训练见过的位置',150,250,24,green,0,300);
    k.p('M720,300 L1140,300',0,red,12);
    k.t('没见过的位置',800,250,24,red,0,260);
    k.t('max_len',690,356,22,red,1,120);
    k.t('位置 2048 对这张表来说是陌生的',100,420,28,ink,1,520);
    k.t('相位模式不再可靠，外推很差',100,478,28,red,1,460);
    k.hi(100,530,960,64,2);k.t('这是正弦编码的硬伤',130,548,28,red,2,340);},
  // s06 RoPE：旋转 Q 和 K
  d=>{const k=pen(d);k.title('RoPE：旋转 Q 和 K');k.rule();k.back();
    ring(k,300,300,170,110,0,blue,4);
    k.p('M300,300 L440,240',0,blue,5);k.t('q',450,230,28,blue,0,60);
    k.p('M300,300 L400,390',0,green,5);k.t('k',406,400,28,green,0,60);
    k.p('M300,300 L470,330',0,red,4);
    k.t('按位置旋转一个角度',90,470,26,ink,0,380);
    k.t('每一对维度 (2i, 2i+1) 用角度 pos·θ_i 旋转',560,240,24,ink,1,560);
    k.t('θ_i = base^(−2i/d_head)，base 默认一万',560,300,24,purple,1,480);
    k.hi(560,360,620,120,2);
    k.t('同一个函数，作用在 m 的 Q 和 n 的 K 上',590,392,26,green,2,520);
    k.t('关键就在这个「同一个」',590,444,26,green,2,320);},
  // s07 为什么旋转能编码相对位置
  d=>{const k=pen(d);k.title('为什么旋转能编码相对位置');k.rule();k.back();
    k.t('旋转后做点积 → 每一对维度带出 cos((m−n)·θ_i)',90,110,26,blue,0,620);
    const rows=[[3,5,'−6.530165'],[7,9,'−6.530165'],[100,102,'−6.530165'],[1024,1026,'−6.530165']];
    rows.forEach(([a,b,v],i)=>{
      const y=190+i*86;
      isoBox(k,110,y,190,60,10,i%2,ink,paper);k.t('pos '+a,132,y+18,24,ink,i%2,160);
      k.t('pos '+b,340,y+18,24,ink,i%2,160);
      k.ar(560,y+30,650,y+30,i%2,green);
      k.t(String(v),680,y+16,30,green,i%2,260);
    });
    k.t('gap 都是 2，点积完全一致',90,548,28,red,2,420);
    k.t('点积只取决于 m−n，与绝对位置无关',520,548,26,ink,2,560);},
  // s08 RoPE 缩放：把 base 当旋钮
  d=>{const k=pen(d);k.title('RoPE 缩放：把 base 当旋钮');k.rule();k.back();
    const cols=[[100,'base 一万','1.3312',blue],[470,'base 十万','1.3686',green],[840,'base 一百万','1.3888',purple]];
    cols.forEach(([x,label,score,col],i)=>{
      ring(k,Number(x)+110,260,96,60,i%2,col,3.4);
      k.t(String(label),Number(x),140,26,col,i%2,260);
      k.t(String(score),Number(x)+30,350,40,col,i%2,240);
    });
    k.t('转得越慢，相位越不容易绕圈',100,440,28,ink,1,480);
    k.t('NTK-aware、YaRN、LongRoPE 都是这条思路的精细化版本',100,500,26,red,2,640);
    k.t('Llama 3 用 YaRN：8K → 128K',100,556,26,green,2,420);},
  // s09 ALiBi：不要嵌入，加惩罚
  d=>{const k=pen(d);k.title('ALiBi：不要嵌入，加惩罚');k.rule();k.back();
    k.t('attn_score[i, j] = q·k/√d  −  m_h · |i − j|',90,110,26,purple,0,620);
    // 三角偏置矩阵（等距斜投影）
    const cell=40,n=6;
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      const px=110+j*cell+i*cell*0.5, py=210+i*cell;
      const a=Math.min(0.72,0.06+Math.abs(i-j)*0.13).toFixed(2);
      k.p(`M${px},${py} L${px+cell*0.72},${py-cell*0.42} L${px+cell*0.72+cell},${py-cell*0.42} L${px+cell},${py} Z`,0,purple,1.2,`rgba(153,118,185,${a})`);
      k.p(`M${px+cell},${py} L${px+cell*0.72+cell},${py-cell*0.42} L${px+cell*0.72+cell},${py-cell*0.42+cell} L${px+cell},${py+cell} Z`,0,purple,1.2,`rgba(153,118,185,${Math.max(0.04,0.5-Math.abs(i-j)*0.08).toFixed(2)})`);
    }
    k.t('越远惩罚越重',110,520,24,ink,1,300);
    [['0.25','头 0'],['0.0625','头 1'],['0.0156','头 2'],['0.0039','头 3']].forEach(([s,h],i)=>{
      k.t(String(h)+'  '+String(s),720,200+i*74,26,purple,1,260);
    });
    k.t('每头斜率不同：头越靠后衰减越慢',720,500,24,ink,2,460);
    k.t('零训练成本，长度外推极好',720,548,26,green,2,420);},
  // s10 2026 年怎么选
  d=>{const k=pen(d);k.title('2026 年怎么选');k.rule();k.back();
    const rows=[['绝对正弦','外推差','已退场',red],['学习式绝对','不能外推','已退场',red],['RoPE','配缩放良好','事实标准',green],['ALiBi','极佳','少数长上下文',purple]];
    rows.forEach(([name,ext,user,col],i)=>{
      const y=110+i*108;
      isoBox(k,90,y,280,80,12,i%2==0?0:1,ink,paper);
      k.t(String(name),112,y+20,26,col,i%2==0?0:1,180);
      k.t(String(ext),410,y+20,24,ink,i%2==0?0:1,220);
      k.t(String(user),700,y+20,24,col,i%2==0?0:1,260);
    });
    k.t('谁在用：Llama 2/3/4、Qwen 2/3、Mistral、DeepSeek-V3、Kimi',90,548,24,green,2,700);},
  // s11 把三种方案摆在一起
  d=>{const k=pen(d);k.title('回顾：三种方案');k.rule();k.back();
    const cards=[['正弦','无参数','超出训练长度失效',blue],['RoPE','无参数','相对位置 + base 旋钮',green],['ALiBi','无参数','外推最好，只编码距离',purple]];
    cards.forEach(([name,pro,con,col],i)=>{
      const x=90+i*380;
      isoBox(k,x,130,320,300,16,i%2,col,paper);
      k.t(String(name),x+24,158,34,col,i%2,160);
      k.t(String(pro),x+24,226,24,ink,i%2,240);
      k.t(String(con),x+24,300,22,ink,i%2,420);
    });
    k.t('三者都不需要可训练参数',90,480,26,ink,2,420);
    k.t('差别在于：编码什么、能不能外推',90,534,26,red,2,440);},
  // s12 小结：位置是注入的，不是学来的
  d=>{const k=pen(d);k.title('小结：位置是注入的，不是学来的');k.rule();k.back();
    k.t('三种方案都在回答同一个问题：',90,110,28,ink,0,460);
    k.t('怎样让对排列不敏感的注意力，知道谁在前谁在后',90,164,30,red,0,600);
    const rows=[['正弦','加一张固定的表',blue],['RoPE','旋转 Q、K',green],['ALiBi','按距离加惩罚',purple]];
    rows.forEach(([name,how,col],i)=>{
      k.box(90,230+i*84,420,64,i===0?1:2,col,paper);
      k.t(String(name),116,248+i*84,28,col,i===0?1:2,140);
      k.t(String(how),400,248+i*84,24,ink,i===0?1:2,300);
    });
    k.t('互动：你的模型用哪一种？',600,300,32,red,1,400);
    k.t('Encoder 与 Decoder 如何拼装',600,360,26,ink,2,420);
    k.hi(600,440,520,72,2);k.t('位置是注入的，不是学来的',632,458,28,green,2,420);
    k.t('在评论区报出你的方案，下一课把它们装成完整 Transformer',600,560,24,ink,2,620);},
];

export const deck:Deck={
  id:'07-04',
  title:'位置编码',
  subtitle:'没有它，注意力对顺序一无所知',
  chapter:'第 07 章 · Transformer 深入',
  world:{width:4400,height:3400},
  theme:defaultTheme,
  style:{hand:true},
  camera,
  scenes:lesson.map((s,i)=>({...s,pos:positions[i],draw:draws[i]})),
};
export default deck;
