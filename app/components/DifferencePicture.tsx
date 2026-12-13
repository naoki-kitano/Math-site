"use client";
import {walk,type DifferenceWalk} from "../content/difference-walk";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {Formula} from "./MathText";

const teal="#096d71",amber="#94530a",ink="#183452";
const clamp=(x:number)=>Math.min(1,Math.max(0,x));
function Jumps({task,reduced}:{task:DifferenceWalk;reduced:boolean}){
 const {values,deltas,sum,total}=walk(task);
 const steps=deltas.length;
 const span=Math.min(86,294/steps);
 const pos=(i:number)=>168+(i-steps/2)*span;
 const lift=steps>=7?20:0;
 const endY=56+lift;
 const t=useSweep(reduced,2200+steps*570);
 const travel=clamp((t-.08)/.81)*steps;
 return <>
  <svg viewBox={`0 0 336 ${126+lift}`} data-time={t} role="img"
    aria-label={`第1項から第${task.index}項まで。${steps}個の差を順に足すと、${values.join("、")}。`}>
   {deltas.map((d,i)=>{
     const u=clamp(travel-i);
     const x=pos(i)+5,y=pos(i+1)-5,mid=(x+y)/2;
     const labelY=16+(i%2===0?lift:0);
     const peak=labelY+17.5;
     const curve=`M${x} ${endY} Q${mid} ${2*peak-endY} ${y} ${endY}`;
     // Each arrow adds just the difference belonging to its left index.
     const spotX=x+u*(y-x),spotY=endY-4*(endY-peak)*u*(1-u);
     return <g key={i} data-gap={i+1}>
       <g data-difference="" opacity={i===0?1:clamp((travel-i+.1)*5)}>
         <Label x={mid} y={labelY} width={42} color={amber} tex={`+${d}`}/>
       </g>
       <path d={curve} fill="none" stroke="#c3d1da" strokeWidth="1.6"/>
       <path data-covered="" d={curve} fill="none" stroke={amber}
         pathLength="1" strokeDasharray="1" strokeDashoffset={1-u} strokeWidth="2"/>
       {u>0&&u<1&&<circle data-adding="" cx={spotX} cy={spotY} r="3.7" fill={amber}/>}
       {u===1&&<path d={`M${y-8} ${endY-4} L${y} ${endY+1} L${y+1} ${endY-8}`} fill="none" stroke={amber}
        strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>}
     </g>;
   })}
   {values.map((v,i)=>{
    const reached=travel>=i;
    return <g key={i} data-term={i+1}>
     <circle cx={pos(i)} cy={77+lift} r="16" fill={reached?"#e2f3f1":"white"}
       stroke={reached?teal:"#c3d1da"} strokeWidth="1.7"/>
     {reached&&<Label x={pos(i)} y={77+lift} tex={String(v)} width={36} color={teal}/>}
     <Label x={pos(i)} y={109+lift} tex={`a_{${i+1}}`} width={36} color={ink}/>
    </g>;
   })}
  </svg>
  <figcaption style={{opacity:clamp((t-.89)/.11)}}>
    <Formula tex={`a_{${task.index}}=${task.first}+${sum}=${total}`}/>
  </figcaption>
 </>;
}
export default function DifferencePicture({task}:{task:DifferenceWalk}){
 return <MovingFigure className="difference-picture">
  {reduced=><Jumps reduced={reduced} task={task}/>}
 </MovingFigure>;
}
