import {defaultTheme,layout,defaultCamera,codeBlock,summaryStrip,resultCallout,type Deck} from '../../packages/board-kit/src/deck-entry.ts';
import lesson from './lesson.json' with {type:'json'};
const positions=layout(9),{ink,green,blue,purple,red}=defaultTheme;
export const deck:Deck={id:'14-03',title:'Reflexion：言语强化学习',subtitle:'不改权重，只加一句话',chapter:'第 14 章 · 智能体工程',world:{width:4400,height:3400},theme:defaultTheme,camera:defaultCamera(9,positions),scenes:lesson.map((s,i)=>({...s,pos:positions[i],draw(d){
 let n=0;
 const t=(value:string,x:number,y:number,size=30,color=ink,beat=0,width=1120)=>d.text(s.id+'-t'+(n++),value,x,y,size,color,beat,width);
 const p=(path:string,beat=0,color=ink,sw=3,fill='none')=>d.stroke(s.id+'-p'+(n++),path,beat,color,sw,fill);
 const box=(v:string,x:number,y:number,w=250,h=80,beat=0,color=ink)=>{d.box(x,y,w,h,beat,color);t(v,x+14,y+22,28,color,beat,w-24)};
 const ar=(x:number,y:number,a:number,b:number,beat=0,color=green)=>d.arrow(x,y,a,b,beat,color);
 t(s.title,100,24,38);p('M100,74 Q220,67 370,74',0,green,8);t('教学演示：脚本化 Actor，非真实模型',560,30,22,red);
 if(i===0){t('基线：4 次都一样',180,160,34,red,0);t('[1,2,3]  和 6  差 14',180,230,30,red,2);t('[1,2,3]  和 6  差 14',180,290,30,red,2);t('[1,2,3]  和 6  差 14',180,350,30,red,2);t('[1,2,3]  和 6  差 14',180,410,30,red,2);t('它从不改变',180,480,32,red,0);t('Reflexion：3 次收敛',640,160,34,green,0);t('[1,2,3]   和 6',640,230,30,ink,0);t('[5,6,7]   和 18',640,290,30,blue,0);t('[6,7,7]   和 20  ✓',640,350,32,green,0);t('只多了一句反思',640,430,30,green,0);t('权重一个都没动',640,500,30,purple,1);t('唯一变量：情景记忆里的一句话',180,560,30,ink,1)}
 if(i===1){box('标准 RL：试验 ×1000',140,180,420,90,0,red);box('算梯度 + 更新权重',140,290,420,90,0,red);box('还要一份训练预算',140,400,420,90,0,red);ar(580,280,700,280,0,ink);box('Reflexion',720,240,380,90,1,green);t('不更新权重',750,360,32,green,1);t('存一段自然语言',750,420,30,green,1);t('生产 agent 不可能为每次失败都备一份训练预算',140,530,30,ink,2);t('换问题：想一想为什么失败，然后再试一次',140,590,32,purple,2)}
 if(i===2){box('Actor：产出轨迹',140,180,380,90,0,blue);ar(530,225,650,225,0,blue);box('Evaluator：打分',670,180,380,90,0,green);ar(860,280,860,350,1,green);box('Self-Reflector：写反思',670,360,380,90,1,purple);ar(650,405,530,405,1,purple);box('情景记忆：反思列表',140,360,380,90,1,ink);t('反思被前置到下一次试验的提示里',140,500,32,ink,2);t('自然语言就是它的学习信号',140,565,30,red,2)}
 if(i===3){box('标量：通过 / 失败',140,180,520,90,0,green);t('ALFWorld 成功失败、HumanEval 测试通过失败',180,300,28,ink,0);box('启发式：失败特征',140,370,520,90,1,blue);t('连续两次同一动作 → 标记卡住；超过 50 步 → 低效',180,490,28,ink,1);box('自评：模型自己打分',140,560,520,90,2,red);t('没有标准答案时才用；信号偏弱',700,300,30,ink,2);t('2026 默认混用：有标量用标量，自评兜底，启发式当护栏',700,380,28,purple,2)}
 if(i===4){t('Actor 的三次尝试',140,160,32,blue,0);t('第 1 次 [1,2,3]  和 6',140,230,30,ink,0);t('第 2 次 [5,6,7]  和 18',140,290,30,ink,0);t('第 3 次 [6,7,7]  和 20  ✓',140,350,30,green,0);box('反思 1：差 14，挑更大的值',650,215,480,80,1,purple);box('反思 2：还差 2，再调大一点',650,305,480,80,1,purple);t('下一次试验从零开始，但看得到这段反思',140,450,32,ink,2);t('缓冲区里只多了一句话',140,520,30,green,2)}
 if(i===5){box('Letta：sleep-time compute',140,170,460,80,0,blue);box('Claude Code：CLAUDE.md learnings',650,170,500,80,0,green);box('LangGraph：反思节点',140,280,460,80,1,purple);box('/learn-rule：规则沉淀',650,280,500,80,1,ink);t('共同骨架：失败 → 反思 → 前置到下一轮',140,420,34,green,2);t('自然语言足够丰富，能承载「我从失败里学到了什么」',140,500,30,ink,2)}
 if(i===6){t('有效',140,160,34,green,0);t('清晰的失败信号',140,230,30,ink,0);t('可复现的任务类别',140,290,30,ink,0);t('够用的动作预算',140,350,30,ink,0);t('无效',700,160,34,red,1);t('第一次就成功',700,230,30,ink,1);t('失败来自外部（网络、工具）',700,290,30,red,1);t('反思变成迷信：为偶发运行编一套叙事',700,360,30,red,1);t('区分「我读错了问题」和「网络刚好挂了」',140,470,32,purple,2)}
 if(i===7){t('情景缓冲区',140,160,32,blue,0);t('反思 1 ✓   反思 2 ✗   反思 3 ✓   反思 4 ✓',140,230,30,ink,0);p('M140,290 L1060,290',0,ink,3);t('越攒越多：过时、错误、检索变慢',140,360,30,red,1);box('周期性压实',140,440,300,80,1,green);box('给反思加 TTL',490,440,280,80,1,green);box('独立清理 agent',800,440,300,80,1,green);t('实跑：有界列表，装满就淘汰最老的条目',140,580,30,purple,2)}
 if(i===8){summaryStrip(d,{id:'s09-strip',steps:['失败','评估','反思','记忆','重试'],x:110,y:150,width:1060,beat:0});t('没有梯度，没有权重更新',200,360,36,green,1);t('只有一段自然语言在试验之间流动',200,430,32,ink,1);t('先想清楚失败信号，再决定要不要加反思',180,530,30,red,2);t('合集《从零手写 AI》· 收藏速查表',700,533,24,green,2)}
}}))};
export default deck;
