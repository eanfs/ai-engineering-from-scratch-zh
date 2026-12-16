import { defaultTheme, layout, defaultCamera, mechanismPanel, summaryStrip, type Deck } from '../../packages/board-kit/src/deck-entry.ts';
import lesson from './lesson.json' with { type: 'json' };
const ink='#252b28',blue='#3788ae',green='#74ab45',purple='#9976b9',red='#d66b60';
export const deck: Deck={
 id:'14-02',chapter:'第 14 章 · 智能体工程',title:'ReWOO 与规划执行',subtitle:'计划依赖 → 证据绑定 → 工具执行 → 答案组合',
 world:{width:4400,height:3400},theme:defaultTheme,camera:defaultCamera(9,layout(9)),
 scenes:lesson.map((s,i)=>({...s,pos:layout(9)[i],draw(d){
 d.text(`${s.id}-heading`,s.title,100,30,36,ink,0,1080);
 d.stroke(`${s.id}-heading-rule`,'M100 84 L1160 84',0,green,3);
 let serial=0;
 const t=(v:string,x:number,y:number,b=0,c=ink,size=29,w=1000)=>d.text(`${s.id}-t${serial++}`,v,x,y,size,c,b,w);
 const n=(v:string,x:number,y:number,w=260,b=0,c=blue)=>mechanismPanel(d,{id:`${s.id}-n${serial++}`,label:v,x,y,width:w,height:78,beat:b,color:c,fill:'#fafcf7'});
 const a=(x:number,y:number,x2:number,y2:number,b=0,c=green)=>d.arrow(x,y,x2,y2,b,c);
 const p=(path:string,b=0,c=green)=>d.stroke(`${s.id}-p${serial++}`,path,b,c,4);
 if(i===0){
  n('思考 + 工具',120,155,270);n('思考 + 工具',480,155,270);n('思考 + 工具',840,155,270);a(400,194,460,194);a(760,194,820,194);
  t('每次携带此前轨迹',355,270,0,purple,33,650);
  n('先画计划',120,370,270,1,purple);n('按依赖执行',480,370,270,1,blue);n('组合答案',840,370,270,2,green);a(400,409,460,409,1);a(760,409,820,409,2);
  t('哪些任务可以先规划？',390,495,2,green,32,650);
 }
 if(i===1){
  n('Planner',120,160,270,0,purple);n('Workers',480,160,270,1,blue);n('Solver',840,160,270,2,green);
  a(400,199,460,199,1);a(760,199,820,199,2);
  t('问题 → 计划',140,285,0,purple,30,280);t('工具 → 证据',500,285,1,blue,30,280);t('证据 → 答案',860,285,2,green,30,290);
  n('脚本规划',120,390,270,0,purple);n('本地函数',480,390,270,1,blue);n('模板组合',840,390,270,2,green);
  t('三种职责，不等于三个模型调用',330,500,2,ink,30,800);
 }
 if(i===2){
  n('E1 查首都',120,175,265,0,blue);n('E2 查人口',490,175,265,1,purple);n('E3 取整',865,175,265,2,green);
  a(400,214,475,214,1);a(770,214,850,214,2);
  t('query: France',140,305,0,blue,28,310);t('query: #E1',510,305,1,purple,28,320);t('text: #E2',885,305,2,green,28,265);
  p('M245 355 L245 405 L995 405 L995 355',2);t('依赖链：不能并行执行这三步',345,455,2,red,32,780);
 }
 if(i===3){
  n('population of #E1',120,155,460,0,purple);n('E1 = Paris',760,155,360,0,blue);a(740,194,600,194,0);
  n('population of Paris',120,310,460,1,blue);a(350,245,350,290,1);n('11.2 million metro',760,310,360,1,green);a(600,349,740,349,1);
  n('11 million',760,440,360,2,green);a(940,400,940,420,2);t('固定模拟数据 / 非实时人口',120,460,2,red,30,610);
 }
 if(i===4){
  n('输入 E2、E1',120,140,315,0,purple);n('输出 E1 → E2',765,140,370,0,green);a(455,179,745,179);t('先满足依赖',490,220,0,ink,28,300);
  n('E1 ↔ E2',120,300,315,1,red);a(455,339,745,339,1,red);n('循环：拒绝执行',765,300,370,1,red);
  n('依赖 #E9',120,440,315,2,red);a(455,479,745,479,2,red);n('缺失引用：拒绝',765,440,370,2,red);
 }
 if(i===5){
  t('累计上下文字符数（代理指标）',135,120,0,ink,31,980);
  t('ReAct mock',135,215,0,purple,30,310);d.box(470,205,580,62,0,purple,'#ebe3f3');t('873',1070,217,0,purple,28,90);
  t('ReWOO toy',135,325,1,blue,30,310);d.box(470,315,329,62,1,blue,'#dfeef4');t('495',845,327,1,blue,30,220);
  t('873 ÷ 495 ≈ 1.76',465,414,1,green,34,660);
  p('M140 505 L1120 505',2,red);t('不是计费 token，也不是通用收益',200,470,2,red,30,900);
 }
 if(i===6){
  n('既定计划',130,150,270,0,purple);n('工具错误',535,150,270,0,red);a(420,189,515,189);
  n('模板填充',885,150,255,1,blue);a(825,189,865,189,1,red);t('不会自主补救',865,265,1,red,29,335);
  n('重规划器',510,385,320,2,green);a(670,250,670,365,2);p('M490 424 L255 424 L255 250',2);a(255,250,255,228,2);
  t('扩展方案：根据观察修订剩余步骤',180,500,2,green,30,950);
 }
 if(i===7){
  n('下一步依赖新观察',120,135,420,0,purple);n('交替式循环',790,135,340,0,blue);a(560,174,770,174);
  n('工具与依赖已明确',120,285,420,1,purple);n('显式计划',790,285,340,1,green);a(560,324,770,324,1);
  n('执行后需修改方案',120,435,420,2,purple);n('加入重规划',790,435,340,2,green);a(560,474,770,474,2);
 }
 if(i===8){
  summaryStrip(d,{id:'recap-chain',steps:['计划','依赖','证据','求解'],x:120,y:165,width:1020,beat:0});
  n('排序 + 解析引用',160,340,380,1,green);n('循环 / 缺失拒绝',715,340,390,1,red);a(550,379,695,379,1);
  p('M215 445 L215 495 L1025 495 L1025 445',2);t('下一步：独立节点、错误工具、重规划',220,455,2,blue,29,920);
 }
 }})),
};
export default deck;
