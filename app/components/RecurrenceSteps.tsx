"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type RecurrenceStepsTask={mode:"rules"|"layers"};
const ink="#14304c",teal="#006c74",gold="#915100";

function Branch({t}:{t:number}){
 const difference=phase(t,.84,.98);
 return <svg role="img" aria-label="二つの規則で5の次はどちらも11。11に6を足すと17、11を2倍して1を足すと23。第3項で異なる。" viewBox="0 0 322 209" data-time={t} fill="none">
   <path d="M9 42H312M53 6V202" stroke="#b8cad7" strokeWidth={1.5}/>
   <Label x={26} y={22} tex="n" color={ink}/>
   {[0,1,2].map(i=><Label key={i} x={80+106*i} y={22} tex={String(i+1)} color={ink}/>)}
   {[0,1].map(i=>{
     const y=95+78*i,color=i?gold:teal;
     return <g key={i}>
       <Label x={26} y={y} tex={i?"b_n":"a_n"} color={color}/>
       {[0,1].map(j=>{
         const f=phase(t,.015+j*.43,.28+j*.43);
         const x=102+106*j,u=x+55*f;
         return <g key={j} data-operation={i?"multiply-add":"add"} opacity={Math.min(1,5*f)}>
           <Label x={x+28} y={y-27} width={99} color={color} tex={i?"\\times 2+1":"+6"}/>
           <path d={`M${x} ${y}H${u}m-7 -5 7 5 -7 5`} stroke={color} strokeWidth={2.2} strokeLinejoin="round"/>
         </g>;
       })}
       {[5,11,i?23:17].map((v,j)=><g key={j} opacity={j?phase(t,.26+.43*(j-1),.4+.43*(j-1)):1} data-value={v}>
         {j===2&&<rect x={269} y={y-20} width={46} height={40} rx={6} stroke={color} opacity={difference} strokeWidth={2}/>}
         <Label x={80+106*j} y={y} tex={String(v)} color={color}/>
       </g>)}
     </g>;
   })}
 </svg>;
}

function Layers({t}:{t:number}){
 const side=36,x=82,y=45;
 return <svg role="img" aria-label="一辺1の正方形の外に3個、5個、7個を順に並べると一辺4の正方形になる。足した個数は4の二乗から1を引いた15。" viewBox="0 0 300 209" data-time={t} fill="none">
   <rect x={x} y={y} width={side} height={side} stroke="#68869b" strokeDasharray="4 3" strokeWidth={1.6}/>
   <Label x={x+side/2} y={y+side/2} tex="1" color={ink}/>
   {[1,2,3].map(i=>{
     const color=i===2?gold:teal;
     return <g key={i} data-layer={i} opacity={phase(t,.035+.293*(i-1),.29+.293*(i-1))}>
       {Array.from({length:2*i+1},(_,j)=><rect key={j} data-unit="" x={x+side*Math.min(i,j)} y={y+side*Math.min(i,2*i-j)}
         width={side} height={side} fill={color} fillOpacity={.17} stroke={color} strokeWidth={1.6}/>)}
       <path d={`M${x+side*(i+.5)} 32V41`} stroke={color} strokeWidth={2}/>
       <Label x={x+side*(i+.5)} y={16} tex={String(2*i+1)} color={color}/>
     </g>;
   })}
   <g opacity={phase(t,.86,.99)}>
     <path d="M64 45H74M69 45V189M64 189H74" stroke={ink} strokeWidth={1.6}/>
     <Label x={43} y={117} tex="4" color={ink}/>
   </g>
 </svg>;
}
function Model({task,reduced}:{task:RecurrenceStepsTask;reduced:boolean}){
 const t=useSweep(reduced,3600);
 return task.mode==="rules"?<Branch t={t}/>:<Layers t={t}/>;
}
export default function RecurrenceSteps({task}:{task:RecurrenceStepsTask}){
 return <MovingFigure className="recurrence-steps">{reduced=><Model task={task} reduced={reduced}/>}</MovingFigure>;
}
