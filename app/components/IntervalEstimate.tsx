"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type IntervalEstimateTask=
 | {mode:"mean";mean:number;deviation:number;count:number}
 | {mode:"proportion";success:number;count:number}
 | {mode:"size";from:number;to:number}
 | {mode:"observations"} | {mode:"hypotheses"};

const ink="#14304c",teal="#006c74",gold="#915100",grey="#718799";

function Bounds({task,t}:{task:Extract<IntervalEstimateTask,{mode:"mean"|"proportion"}>;t:number}){
 const mean=task.mode==="mean";
 const center=mean?task.mean:task.success/task.count;
 const sd=mean?task.deviation:Math.sqrt(center*(1-center));
 const margin=1.96*sd/Math.sqrt(task.count);
 const move=phase(t,.08,.76);
 const length=margin*(mean?84:3200);
 const width=length*move;
 const delta=String(Number(margin.toFixed(6)));
 const low=(center-margin).toFixed(mean?2:3),high=(center+margin).toFixed(mean?2:3);
 return <svg role="img" data-time={t} viewBox="0 0 360 116" fill="none"
   aria-label={`中心${center}の左右に${delta}ずつ。区間の両端は約${low}と${high}。`}>
   <path d="M12 63H348" stroke={grey} strokeWidth={1.4}/>
   {([-1,1] as const).map(dir=>{
     const end=180+dir*width;
     return <g key={dir}>
       <line data-half={dir} x1={180} y1={63} x2={end} y2={63} stroke={teal} strokeWidth={6}/>
       <path d={`M${end} 53v20`} stroke={teal} strokeWidth={2.5}/>
       <Label x={180+dir*86} y={24} width={152} tex={`${dir<0?"-":"+"}${delta}`} color={teal}/>
       <g opacity={phase(t,.76,.94)}>
         <Label x={180+dir*length} y={94} width={92} tex={dir<0?low:high} color={teal}/>
       </g>
     </g>;
   })}
   <circle cx={180} cy={63} r={5} fill={ink}/>
   <Label x={180} y={94} tex={String(center)} width={70} color={ink}/>
 </svg>;
}

function Widths({task,t}:{task:Extract<IntervalEstimateTask,{mode:"size"}>;t:number}){
 const base=110,x=222;
 const ratio=Math.sqrt(task.from/task.to);
 const extent=base*(1-(1-ratio)*phase(t,.15,.83));
 return <svg role="img" data-time={t} viewBox="0 0 360 104" fill="none"
   aria-label={`同じ標本比率を中心に、人数を${task.from}人から${task.to}人に増やすと、信頼区間の幅は${ratio}倍。`}>
   {[x-base,x,x+base].map(u=><path d={`M${u} 9v86`} stroke={grey} strokeDasharray="4 4" key={u}/>)}
   {[base,extent].map((w,i)=>{
     const y=26+i*52,color=i?teal:gold;
     return <g key={i}>
       <line data-band={i} x1={x-w} x2={x+w} y1={y} y2={y} stroke={color} strokeWidth={5}/>
       <path d={`M${x-w} ${y-10}v20M${x+w} ${y-10}v20`} stroke={color} strokeWidth={2.6}/>
       <circle cx={x} cy={y} r={5} fill={ink}/>
       <g opacity={i?phase(t,.83,.96):1}>
         <Label x={49} y={y} width={96} tex={`n=${i?task.to:task.from}`} color={color}/>
       </g>
     </g>;
   })}
 </svg>;
}

// The same scale shows what the interval estimates. Individual measurements
// and hypothesised population means have different roles.
function Targets({task,t}:{task:{mode:"observations"|"hypotheses"};t:number}){
 const observed=task.mode==="observations";
 const values=observed?[36,39,51,54]:[41,49];
 const mean=45,m=1.96*5/Math.sqrt(4),scale=16;
 const x=(v:number)=>180+scale*(v-mean);
 const spread=m*scale*phase(t,.12,.78);
 return <svg data-time={t} role="img" viewBox="0 0 360 142" fill="none"
   aria-label={observed?"4個の測定値はすべて40.1から49.9の区間の外にあり、平均45は中央。":"棄却されない母平均の範囲は40.1から49.9。41と49はどちらも内側。"}>
   <line x1={12} x2={348} y1={85} y2={85} stroke={grey} strokeWidth={1.4}/>
   {values.map(v=><g key={v}>
     <Label x={x(v)} y={20} tex={observed?String(v):`\\mu_0=${v}`} width={observed?44:104} color={ink}/>
     <line x1={x(v)} x2={x(v)} y1={58} y2={85} stroke={grey} strokeDasharray="3 3"/>
     <circle data-value={v} cx={x(v)} cy={54} r={5.5} fill={ink}/>
   </g>)}
   <line data-interval="" x1={180-spread} x2={180+spread} y1={85} y2={85} stroke={teal} strokeWidth={6}/>
   <path d={`M${180-spread} 75v20M${180+spread} 75v20`} stroke={teal} strokeWidth={2.6}/>
   <circle cx={180} cy={85} r={5} fill={ink}/>
   <Label x={180} y={118} tex="45" width={44} color={ink}/>
   <g opacity={phase(t,.78,.93)}>
     {[-1,1].map(d=><Label key={d} x={x(mean+d*m)} y={118} tex={(mean+d*m).toFixed(1)} width={76} color={teal}/>)}
   </g>
 </svg>;
}

function Sample({task,reduced}:{task:IntervalEstimateTask;reduced:boolean}){
 const t=useSweep(reduced,2850);
 if(task.mode==="observations"||task.mode==="hypotheses")return <Targets task={task} t={t}/>;
 return task.mode==="size"?<Widths task={task} t={t}/>:<Bounds task={task} t={t}/>;
}

export default function IntervalEstimate({task}:{task:IntervalEstimateTask}){
 return <MovingFigure className="interval-estimate">{reduced=><Sample task={task} reduced={reduced}/>}</MovingFigure>;
}
