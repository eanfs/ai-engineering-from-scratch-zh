import {defaultTheme,layout,defaultCamera,resultCallout,type Deck} from '../../packages/board-kit/src/deck-entry.ts';
import lesson from './lesson.json' with {type:'json'};
const positions=layout(12);
const {ink,green,blue,purple,red}=defaultTheme;

// 路径字符串一律用拼接：避免模板字面量在类型剥离时和转义打架。
const circle=(cx:number,cy:number,r:number)=>'M'+(cx-r)+','+cy+' a'+r+','+r+' 0 1,0 '+(2*r)+',0 a'+r+','+r+' 0 1,0 '+(-2*r)+',0';
const round=(x:number,y:number,w:number,h:number,r:number)=>'M'+(x+r)+','+y+' L'+(x+w-r)+','+y+' Q'+(x+w)+','+y+' '+(x+w)+','+(y+r)+' L'+(x+w)+','+(y+h-r)+' Q'+(x+w)+','+(y+h)+' '+(x+w-r)+','+(y+h)+' L'+(x+r)+','+(y+h)+' Q'+x+','+(y+h)+' '+x+','+(y+h-r)+' L'+x+','+(y+r)+' Q'+x+','+y+' '+(x+r)+','+y+' Z';
const tick=(x:number,y:number,w:number,h:number)=>'M'+x+','+y+' L'+(x+w)+','+y+' L'+(x+w)+','+(y+h)+' L'+x+','+(y+h)+' Z';

export const deck:Deck={
 id:'00-01',
 chapter:'第 00 章 · 理念',
 title:'造一个 AI 同事',
 subtitle:'注意力预算 · 请求 · 诚实',
 world:{width:4400,height:3400},
 theme:defaultTheme,
 camera:defaultCamera(12,positions),
 // 手绘观感显式打开：defaultCamera 默认不开，换相机会无声改掉风格。
 style:{hand:true},
 scenes:lesson.map((s,i)=>({
  ...s,
  pos:positions[i],
  draw(d){
   let n=0;
   const uid=()=>s.id+'-'+(n++);
   const t=(v:string,x:number,y:number,size:number=30,c:string=ink,b:number=0,w:number=1000)=>d.text(uid(),v,x,y,size,c,b,w);
   const path=(v:string,b:number=0,c:string=ink,sw:number=3,fill:string='none')=>d.stroke(uid(),v,b,c,sw,fill);
   const arrow=(x:number,y:number,a:number,b:number,bt:number=0,c:string=ink)=>d.arrow(x,y,a,b,bt,c);
   const box=(v:string,x:number,y:number,w:number,bt:number=0,c:string=ink,fill:string='none',h:number=96,size:number=32)=>{d.box(x,y,w,h,bt,c,fill);t(v,x+24,y+Math.round(h/2)-size*0.62,size,c,bt,w-44)};
   const pill=(v:string,x:number,y:number,w:number,bt:number=0,c:string=ink,fill:string='none',h:number=70,size:number=28)=>{path(round(x,y,w,h,h/2),bt,c,3,fill);t(v,x+24,y+Math.round(h/2)-size*0.6,size,c,bt,w-40)};
   const num=(v:string,x:number,y:number,size:number=52,c:string=red,b:number=0)=>t(v,x,y,size,c,b,240);
   const rule=(y:number=74,b:number=0,c:string=green)=>path('M100,'+y+' Q220,'+(y-7)+' 370,'+y,b,c,8);
   t(s.title,100,22,40);rule(78);
   if(i===0){
    d.box(80,130,470,420,0,ink,'#fafcf7');
    t('AI 同事',110,150,32,blue,0,400);
    ['大家好，我来接活','这个我也能做','还有这个','要不要我也做？'].forEach((v,k)=>box(v,110,206+k*88,410,1,ink,'none',72,28));
    path(circle(560,150,46),1,red,4,'#fdeceb');t('99+',534,124,32,red,1,90);
    t('第一天：接了十个任务',620,140,40,blue,0,620);
    t('它不吵，也不闹，只是很努力。',620,210,30,ink,1,620);
    path('M700,320 L700,240 C700,210 750,210 750,240 L750,320 M686,320 L764,320',2,ink,6);
    path('M672,276 L800,358',2,red,10);
    num('静音',720,380,56,red,2);
    t('两周后：所有人把它静音了。',620,500,34,red,2,640);
   }
   if(i===1){
    t('造一个 AI 同事',100,120,92,ink,0,1180);
    t('第 0 集 · 理念',108,250,42,green,1,900);
    path('M104,318 Q420,304 760,318',1,green,8);
    t('九份文档，都从这个原则长出来',108,344,30,blue,1,1100);
    t('尽可能少占用人的注意力，',100,440,44,ink,2,1180);
    t('尽可能多地提供价值。',100,506,44,ink,2,1180);
    d.highlight(88,430,1104,132,2);
   }
   if(i===2){
    const items=['一条消息','一次通知','一个问题','一项设置'];
    items.forEach((v,k)=>pill(v,100+(k%2)*300,130+Math.floor(k/2)*92,270,0,ink));
    t('每一样都要花一个同事的注意力。',100,340,32,purple,1,700);
    // 预算条：四格，最后一格是空的
    for(let k=0;k<4;k++){
      const x=100+k*260;
      path(round(x,410,244,100,14),0,ink,3,k<3?'#eaf3e0':'#fdeceb');
      t(['消息','通知','问题','设置'][k]!,x+22,438,26,ink,0,220);
      if(k===3)t('已超支',x+70,520,30,red,0,180);
    }
    path('M100,545 L1160,545',2,green,6);
    t('花掉的注意力，必须换回超过它的价值。',100,558,32,green,2,1100);
   }
   if(i===3){
    const rows=['一段文档','一个面板元素','一次通知'];
    rows.forEach((v,k)=>{
      const y=140+k*150;
      box(v,100,y,520,k===2?1:0,ink,'none',88,30);
      t('成本',790,y+12,24,purple,k===2?1:0,120);
      for(let j=0;j<3;j++) path(tick(870+j*92,y+8,76,54),k===2?1:0,green,3,j<2?'#eaf3e0':'#fdeceb');
    });
    t('段落、元素、通知，都要记账。',100,470,30,blue,1,640);
    path('M100,484 L700,484',2,red,9);
    t('算不过来，就删掉它。',100,560,38,red,2,700);
   }
   if(i===4){
    t('被请求',100,130,28,blue,0,160);
    box('允许名单',280,120,270,0,ink);box('提出请求',610,120,270,1,ink);box('开始行动',940,120,220,1,green,'#eaf3e0');
    arrow(556,168,604,168,0);arrow(886,168,934,168,1);
    t('书面规则',100,250,28,purple,1,160);
    box('没人请求',280,240,270,1,ink);box('按规则记录',610,240,270,2,purple,'#f2edf7');box('先不发声',940,240,220,2,ink);
    arrow(556,288,604,288,1);arrow(886,288,934,288,2);
    t('先进入 observe：只记录它会做什么。',100,400,36,green,2,1160);
    d.highlight(88,388,1104,72,2);
    t('请求必须来自名单上的人。',100,500,30,blue,1,900);
   }
   if(i===5){
    path('M110,340 L1170,340',0,ink,5);
    const xs=[230,620,1010];
    xs.forEach((x,k)=>{
      path(circle(x,340,26),k,ink,4,'#fffefa');
      t(['确认','安静','结果'][k]!,x-46,272,34,ink,k,140);
    });
    t('说明要做什么',140,400,28,blue,0,420);
    t('工作中不打扰',520,400,28,purple,1,420);
    t('就绪 / 需决定 / 做不完',860,400,28,green,2,420);
    t('只说三次',100,110,60,green,1,420);
    t('其余时间：一句话都不说。',100,520,40,red,2,1180);
   }
   if(i===6){
    d.box(80,120,560,420,0,ink,'#fafcf7');
    t('报告',100,132,26,purple,0,200);
    for(let k=0;k<8;k++)path('M110,'+(190+k*44)+' L'+(600-(k*31)%120)+','+(190+k*44),0,ink,3);
    t('三千字，问题埋在第七段',100,480,26,red,0,540);
    d.box(680,120,480,300,1,ink,'#eaf3e0');
    t('问题：要兼容旧接口吗？',706,140,30,ink,1,440);
    ['必须兼容','可以破坏','需要你判断'].forEach((v,k)=>pill(v,710,210+k*66,400,1,ink,'none',58,26));
    t('一次只问一个具体问题',680,450,30,blue,2,600);
    arrow(680,510,940,510,2,green);
    t('结构化，才会真正到达人。',680,540,28,green,2,600);
   }
   if(i===7){
    d.box(80,130,500,200,0,green,'#eaf3e0');t('局部改动',106,150,34,green,0,420);t('做到可审查为止',106,210,30,ink,0,420);
    d.box(700,130,500,200,1,purple,'#f2edf7');t('设计决策',726,150,34,purple,1,420);t('带着明确问题停下',726,210,30,ink,1,420);
    arrow(590,230,694,230,1,ink);
    t('按影响停止',100,400,60,ink,2,900);
    t('不按投入停止。',100,480,48,red,2,900);
    path('M100,560 L860,560',2,green,9);
    t('已经花了多少，不是继续的理由。',100,576,26,blue,0,1000);
   }
   if(i===8){
    resultCallout(d,{id:'s09-a',items:['草稿 → 标为未完成'],x:110,y:140,beat:0});
    resultCallout(d,{id:'s09-b',items:['失败 → 报告为失败'],x:110,y:250,beat:1});
    d.stamp('M110,392 L262,438 M262,392 L110,438',2,red);
    t('绝不为了回避提问而绕过限制',300,400,36,red,2,900);
    t('诚实，是最省注意力的做法。',110,500,32,blue,1,1000);
    path('M110,565 L1060,565',2,green,7);
   }
   if(i===9){
    ['少概念','少设置'].forEach((v,k)=>box(v,100,130+k*130,1060,k===1?1:0,ink,'none',100,38));
    box('面板只显示需要人处理的',100,390,1060,2,green,'#eaf3e0',100,36);
    path('M100,530 L1160,530',1,blue,6);
    t('健康状态不占空间。',100,548,32,blue,1,700);
    t('余下的一律删掉。',720,548,32,red,2,460);
   }
   if(i===10){
    pill('短允许名单',100,140,340,0,green,'#eaf3e0',78,30);
    pill('主动工作只记录',480,140,340,0,ink,'none',78,30);
    t('先窄，再慢慢放开。',860,160,32,ink,1,320);
    t('太吵的时候：调提示词。',100,300,40,green,1,700);
    path('M100,380 L780,380',1,red,9);
    t('不是加消息去解释噪音。',100,400,32,red,1,760);
    t('不要用它制造数量。',100,500,44,purple,2,800);
    t('要为它说的话负责。',100,570,32,ink,2,800);
   }
   if(i===11){
    d.box(80,120,1120,180,0,green,'#eaf3e0');
    t('在正确的时间，',110,150,46,ink,0,1000);
    t('提供正确的帮助。',110,220,46,ink,0,1000);
    t('其他时间，什么也不做。',100,380,52,ink,1,1180);
    path('M100,470 L700,470',1,blue,7);
    t('评论区说说：你团队里哪件事，可以交给 AI 同事？',100,500,30,blue,2,1160);
    t('下一集：把工作拆成八个概念。',100,560,28,purple,2,900);
   }
  }
 }))
};
export default deck;