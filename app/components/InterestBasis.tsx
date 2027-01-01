"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type InterestBasisTask={mode:"simple"|"compound"};
const ink="#14304c",teal="#006c74",gold="#915100";
function Table({task,reduced}:{task:InterestBasisTask;reduced:boolean}){
 const t=useSweep(reduced,4400);
 const compound=task.mode==="compound";
 const principal=5000;
 const rows:{base:number;interest:number;balance:number}[]=[];
 let balance=principal;
 for(let year=1;year<=3;year++){
   const base=compound?balance:principal;
   const interest=base/10;
   balance+=interest;
   rows.push({base,interest,balance});
 }
 return <svg role="img" data-time={t} viewBox="0 0 356 212" fill="none" aria-label={
    (compound?"前年末の残高が翌年の利息のもと。":"元金が毎年の利息のもと。")+
    rows.map(({base,interest,balance},i)=>`${i+1}年目は${base}円に利息${interest}円、残高${balance}円。`).join("")}>
   <path d="M8 35H348" stroke="#bfd1db" strokeWidth={1.5}/>
   {["年","利息のもと","利息","年末残高"].map((s,i)=>
      <Label key={s} x={[25,105,206,301][i]} y={17} width={[42,116,77,100][i]} words={s} color={[ink,teal,gold,compound?teal:ink][i]}/>
   )}
   {rows.map(({base,interest,balance},i)=>{
     const y=56+i*66,from=compound?301:105;
     const show=phase(t,.12+.38*i,.23+.38*i);
     const link=phase(t,.26+.38*(i-1),.48+.38*(i-1));
     return <g key={i} data-year={i+1}>
       {i>0&&<g stroke={teal} strokeWidth={2} strokeLinejoin="round">
         <path data-link="" d={`M${from} ${y-49}V${y-33}H105V${y-18}`} pathLength="1" strokeDasharray="1" strokeDashoffset={1-link}/>
         <path d={`M99 ${y-24}l6 7 6-7`} opacity={phase(link,.88,1)}/>
       </g>}
       <g opacity={i?phase(link,.88,1):1}>
         <Label x={25} y={y} width={40} tex={String(i+1)} color={ink}/>
         <Label x={105} y={y} width={89} tex={String(base)} color={teal}/>
       </g>
       <g opacity={show}>
         <Label x={206} y={y} width={78} tex={String(interest)} color={gold}/>
         <Label x={301} y={y} width={92} tex={String(balance)} color={compound?teal:ink}/>
       </g>
     </g>;
   })}
 </svg>;
}

export default function InterestBasis({task}:{task:InterestBasisTask}){
 return <MovingFigure className="interest-basis">{reduced=><Table task={task} reduced={reduced}/>}</MovingFigure>;
}
