import { defaultTheme, layout, defaultCamera, mechanismPanel, summaryStrip, type Deck } from '../../packages/board-kit/src/deck-entry.ts';
import lesson from './lesson.json' with { type: 'json' };

const ink='#252b28', blue='#3788ae', green='#74ab45', purple='#9976b9', red='#d66b60';
export const deck: Deck = {
  id: '14-01', chapter: '第 14 章 · 智能体工程', title: 'Agent 循环：观察、思考、行动',
  subtitle: '工具请求 → 执行 → 结果回流 → 明确停止',
  world: { width: 4400, height: 3400 }, theme: defaultTheme,
  camera: defaultCamera(lesson.length, layout(lesson.length)),
  scenes: lesson.map((s,i)=>({ ...s, pos:layout(lesson.length)[i], draw(d) {
    d.text(`${s.id}-heading`, s.title, 100, 30, 36, ink, 0, 1080);
    d.stroke(`${s.id}-heading-rule`, "M100 84 L1160 84", 0, green, 3);
    let serial=0;
    const t=(v:string,x:number,y:number,b=0,c=ink,size=29,w=1000)=>d.text(`${s.id}-t${serial++}`,v,x,y,size,c,b,w);
    const node=(v:string,x:number,y:number,w=230,b=0,c=blue)=>mechanismPanel(d,{id:`${s.id}-n${serial++}`,label:v,x,y,width:w,height:78,beat:b,color:c,fill:'#fafcf7'});
    const arrow=(x:number,y:number,a:number,b:number,beat=0,c=green)=>d.arrow(x,y,a,b,beat,c);
    const path=(v:string,b:number,c=green)=>d.stroke(`${s.id}-p${serial++}`,v,b,c,4);
    if(i===0){
      d.person(125,155,0,ink);node('计算并保存',220,150,235);arrow(460,188,585,188);node('回答：138',610,150,255,0,purple);
      t('回答正确，还要确认执行',265,258,0,ink,33);
      node('计算',190,345,220,1);node('保存',515,345,220,1);node('核验',840,345,220,1,green);
      arrow(420,384,495,384,1);arrow(745,384,820,384,1);
      path('M950 435 L950 485 L300 485 L300 435',2);t('让结果进入下一步',470,452,2,green,28,410);
    }
    if(i===1){
      node('观察',160,170,235,0);node('决策',530,170,235,0,purple);node('行动',900,170,235,0,green);
      arrow(405,208,510,208);arrow(775,208,880,208);
      node('120 × 0.15',880,360,255,1,green);arrow(1015,260,1015,340,1);node('工具结果：18',510,360,255,1,blue);arrow(860,399,785,399,1);
      path('M490 399 L275 399 L275 270',2);arrow(275,270,275,248,2);t('写入历史 → 再决策',120,480,2,green,32);
    }
    if(i===2){
      t('脚本意图',135,120,0,purple,29);t('调用',475,120,0,blue,29);t('真实工具结果',890,120,0,green,29);
      const rows=[['保存原价','kv_set(base, 120)','stored base'],['计算税额','120 × 0.15','18.0'],['计算总价','120 + 18.0','138.0']];
      rows.forEach((r,j)=>{const y=180+j*105;t(r[0],135,y,j,purple,29,280);arrow(330,y+20,415,y+20,j);t(r[1],445,y,j,blue,27,360);arrow(780,y+20,850,y+20,j);t(r[2],875,y,j,green,28,270);});
      t('Thought 为教学脚本；数字来自本地运行',190,505,2,ink,28);
    }
    if(i===3){
      node('显式思考标签',140,140,330,0,purple);node('模型原生推理',140,285,330,0,purple);
      arrow(480,180,630,250,0);arrow(480,325,630,270,1);node('工具请求',650,225,280,1,blue);
      node('执行与回传',650,385,280,2,green);arrow(790,310,790,365,2);path('M640 425 L565 425 L565 265',2);
      t('状态按各接口协议处理',570,140,1,ink,29);t('本集：离线脚本验证控制流',145,485,2,green,30);
    }
    if(i===4){
      // Mechanism panel: five real components linked around the decision point.
      node('消息缓冲区',115,135,265,0,blue);node('决策器',505,135,245,0,purple);node('工具注册表',875,135,280,0,green);
      arrow(390,174,485,174);arrow(760,174,855,174);
      node('观察格式化',870,345,285,1,blue);arrow(1015,225,1015,325,1);path('M850 384 L240 384 L240 245',1);arrow(240,245,240,213,1);
      node('停止条件',370,255,265,2,red);node('轮数预算',370,430,265,2,red);arrow(625,223,540,245,2,red);arrow(660,455,710,250,2,red);
      t('退出',675,305,2,red,30,120);arrow(645,294,665,294,2,red);
    }
    if(i===5){
      node('名称 + 参数',115,155,265,0,blue);node('注册表',480,155,255,0,purple);node('函数执行',855,155,270,0,green);
      arrow(390,194,460,194);arrow(745,194,835,194);
      node('成功结果',795,320,295,1,green);node('错误字符串',795,435,295,1,red);arrow(1000,250,1000,300,1);arrow(1135,210,1135,470,1,red);
      node('写回历史',210,385,310,2,blue);arrow(775,359,540,405,2);arrow(775,474,540,434,2,red);
      t('回流 ≠ 已具备自主纠错',130,505,2,red,30);
    }
    if(i===6){
      d.box(330,215,640,175,0,green,'#f1f8e9');t('观察 → 决策 → 行动',395,250,0,green,37,550);path('M870 325 L410 325',0);arrow(410,325,410,310);
      node('状态检查点',120,110,290,1,blue);node('角色分工',855,110,270,1,purple);arrow(350,195,430,225,1);arrow(950,195,880,225,1);
      node('运行追踪',485,430,310,2,blue);arrow(650,400,650,420,2);t('先验证，再扩展',445,145,2,ink,29,390);
    }
    if(i===7){
      node('工具数据',115,135,250,0,blue);d.line(450,105,450,220,0,red);t('授权边界',485,125,0,red,31,220);t('数据中的指令不能越界',750,140,0,ink,27,405);
      node('工具错误',115,270,250,1,red);arrow(385,309,525,309,1,red);node('核验 / 恢复 / 退出',545,270,585,1,blue);
      for(let j=0;j<5;j++){d.box(150+j*145,425,100,55,2,j<2?green:red,j<2?'#e4efd9':'#fafcf7');t(String(j+1),185+j*145,435,2,j<2?green:red,26,50);}
      d.line(405,402,405,505,2,red);t('上限 2',835,435,2,red,35,250);t('budget exhausted',800,493,2,red,26,360);
    }
    if(i===8){
      // Summary strip: observation returns to the next decision; two stop exits.
      summaryStrip(d,{id:`${s.id}-strip`,steps:['观察','思考','行动','再观察'],x:115,y:170,width:1040,beat:0});
      path('M1025 270 L1025 320 L490 320 L490 268',0);arrow(490,268,490,248);
      node('finish → 138.0',140,385,400,1,green);arrow(475,333,345,365,1);t('5 次工具调用，明确结束',135,485,1,green,28,520);
      node('预算耗尽 → 停止',675,385,445,2,red);arrow(630,265,845,365,2,red);t('会执行，也必须会停下',675,485,2,red,28,500);
    }
  }})),
};
export default deck;
