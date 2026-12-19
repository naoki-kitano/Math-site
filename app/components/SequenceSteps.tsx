"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type SequenceStepsTask={mode:"index"|"gaps"};
const ink="#14304c",teal="#006c74",gold="#915100";

function Indices({t}:{t:number}){
 const slide=phase(t,.05,.4),read=phase(t,.4,.56),add=phase(t,.63,.91);
 return <svg role="img" aria-label="添字に1を足すと第4項から第5項に移り、値は9から6に下がる。第4項の値9に1を足すと10。" viewBox="0 0 300 170" data-time={t} fill="none">
   <rect data-index="" x={106+108*slide} y={48} width={60} height={3} rx={1.5} fill={teal}/>
   <Label x={39} y={32} tex="n" color={ink}/>
   <Label x={39} y={96} tex="a_n" color={ink}/>
   <path d="M79 6V119" stroke="#b6c8d3" strokeWidth={1.5}/>
   {[4,5].map((n,i)=><g key={n}>
     <Label x={136+i*108} y={32} tex={String(n)} color={i?teal:ink}/>
     <Label x={136+i*108} y={96} tex={String(21-3*n)} color={i?teal:gold}/>
   </g>)}
   <path d="M167 32H209L202 26M209 32L202 38" stroke={teal} strokeWidth={2}/>
   <Label x={190} y={14} tex="+1" color={teal}/>
   <path data-read="" d="M244 54V77L238 70M244 77L250 70" opacity={read} stroke={teal} strokeWidth={2}/>
   <g data-add="" opacity={add}>
     <path d="M136 112V131L130 124M136 131L142 124" stroke={gold} strokeWidth={2}/>
     <Label x={166} y={122} tex="+1" color={gold}/>
     <Label x={136} y={149} tex="10" color={gold}/>
   </g>
 </svg>;
}

function Gaps({t}:{t:number}){
 const x=(i:number)=>26+62*i,y=(i:number)=>48+26*i;
 return <svg role="img" aria-label="第1項の9から、一つ進むごとに3ずつ減る。4回下がると第5項はマイナス3。" viewBox="0 0 300 182" data-time={t} fill="none">
   {[0,1,2,3,4].map(i=><g key={i}>
     <Label x={x(i)} y={16} tex={`a_{${i+1}}`} color={ink}/>
     <path d={`M${x(i)} 32V${y(i)-16}`} stroke="#b6c8d3" strokeDasharray="3 4"/>
     {i>0&&<g data-gap={i} opacity={phase(t,.22*(i-1),.22*i-.06)}>
       <path d={`M${x(i)-48} ${y(i)-21}l29 13-4-9m4 9-9 2`} strokeWidth={2.1} stroke={teal}/>
       <Label x={x(i)-36} y={y(i)+9} tex="-3" color={teal}/>
     </g>}
     <g data-term={i+1} opacity={i===0?1:phase(t,.22*i-.067,.22*i+.026)}>
       <Label x={x(i)} y={y(i)} tex={String(9-3*i)} color={ink}/>
     </g>
   </g>)}
 </svg>;
}
function Model({task,reduced}:{task:SequenceStepsTask;reduced:boolean}){
 const t=useSweep(reduced,4100);
 return task.mode==="index"?<Indices t={t}/>:<Gaps t={t}/>;
}
export default function SequenceSteps({task}:{task:SequenceStepsTask}){
 return <MovingFigure className="sequence-steps">{reduced=><Model task={task} reduced={reduced}/>}</MovingFigure>;
}
