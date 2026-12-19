"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type DistributionCasesTask={mode:"positions"|"support"};
const ink="#14304c",teal="#006c74",gold="#915100";

function Positions({t}:{t:number}){
 const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
 return <svg role="img" data-time={t} viewBox="0 0 346 164" fill="none"
   aria-label="4回のうち2回赤。赤の位置は1と2、1と3、1と4、2と3、2と4、3と4の六通り。">
   {pairs.map(([a,b],i)=>{
     const x=i<3?17:195,y=28+(i%3)*54;
     return <g key={i} data-pair={`${a+1},${b+1}`} opacity={i?phase(t,.14*i,.14*i+.17):1}>
       <rect x={x-16} y={y-22} rx={7} width={166} height={44} fill="#eef4f7"/>
       {[0,1,2,3].map(j=>{
         const red=j===a||j===b,u=x+7+40*j;
         return <g key={j}>
           <circle data-red={red} cx={u} cy={y} r={16} stroke={red?"#ac3737":"#657d8b"} fill={red?"#fbdcdb":"white"} strokeWidth={2}/>
           <Label x={u} y={y} width={31} words={red?"赤":"白"} color={red?"#952727":ink}/>
         </g>;
       })}
     </g>;
   })}
 </svg>;
}

function Support({t}:{t:number}){
 const x=(v:number)=>48+29*v;
 const right=9-3*phase(t,.26,.81);
 return <svg role="img" aria-label="密度は0から6まで6分の1、ほかは0。4から9で面積があるのは4から6の部分だけ。" data-time={t} viewBox="0 0 348 204" fill="none">
   <path d="M12 160H336M48 169V43" stroke="#627e94" strokeWidth={1.4}/>
   <rect x={x(0)} y={77} width={x(6)-x(0)} height={83} fill="#edf4fa"/>
   <rect data-area="" x={x(4)} y={77} width={x(6)-x(4)} height={83} fill="#98d6d1" opacity={phase(t,.08,.55)}/>
   <path d="M48 77H222M222 160H330M16 160H48" stroke={ink} strokeWidth={2.6}/>
   <path d="M164 77V160M222 77V160" stroke={teal} strokeWidth={2} strokeDasharray="4 3"/>
   <path d="M164 56V41H309V56" stroke={gold} strokeWidth={2}/>
   <Label x={236} y={19} width={164} tex={"4\\le X\\le9"} color={gold}/>
   <line data-width="" x1={x(4)} y1={62} x2={x(right)} y2={62} stroke={teal} strokeWidth={4}/>
   <Label x={21} y={77} tex={"\\dfrac16"} height={60} width={36} color={ink}/>
   <Label x={52} y={22} tex="f(x)" color={ink} width={70}/>
   <Label x={332} y={140} tex="x" width={30} color={ink}/>
   {[0,4,6,9].map(v=><Label x={x(v)} key={v} y={181} tex={String(v)} color={ink}/>)}
 </svg>;
}

function Sample({task,reduced}:{task:DistributionCasesTask;reduced:boolean}){
 const t=useSweep(reduced,3400);
 return task.mode==="positions"?<Positions t={t}/>:<Support t={t}/>;
}

export default function DistributionCases({task}:{task:DistributionCasesTask}){
 return <MovingFigure className="distribution-cases">{reduced=><Sample task={task} reduced={reduced}/>}</MovingFigure>;
}
