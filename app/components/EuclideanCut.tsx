"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type EuclidTask={mode:"cut"|"finish"|"restore"};
const teal="#006c74",ink="#14304c",gold="#915100";
const scale=3.5,side=scale*24,rest=scale*16;
const left=38,top=44,end=left+scale*64,split=end-rest;

function Model({mode,reduced}:{mode:EuclidTask["mode"];reduced:boolean}){
 const t=useSweep(reduced,3600);
 const cut=mode==="cut",finish=mode==="finish";
 const first=cut?phase(t,.06,.42):finish?1:phase(t,.48,.86);
 const second=cut?phase(t,.45,.81):finish?1:phase(t,.06,.44);
 const across=finish?phase(t,.04,.39):0,down=finish?phase(t,.54,.85):0;
 const shown=mode==="restore"?first:1;
 const words=cut?"長方形の横64から一辺24の正方形を二つ取ると、幅16が残る。":
   finish?"残りの縦24、横16から一辺16の正方形を取り、残った長方形を一辺8の正方形二つに分ける。":
   "幅16の部分に、一辺24の正方形を右側から二つ戻す。横の長さは64に戻る。";
 return <svg role="img" aria-label={words} data-time={t} viewBox="0 0 300 174" fill="none">
   <Label x={mode==="restore"?end+20:16} y={top+side/2} tex="24" color={ink} width={32}/>
   <g opacity={shown}>
    <rect x={left} y={top} width={end-left} height={side} fill="none" stroke={ink} strokeWidth={2}/>
    <Label x={150} y={151} tex="64" color={ink}/>
   </g>
   {[first,second].map((q,i)=>{
     const x=left+side*i,building=mode==="restore";
     const dx=building?-12*(1-q):0;
     return <g key={i} data-wide={i} opacity={building?q:1} transform={`translate(${dx} 0)`}>
       <rect x={x} y={top} width={side} height={side*q} fill={teal} fillOpacity={finish ? .05:.15}/>
       {building?<rect x={x} y={top} width={side} height={side} stroke={teal} strokeWidth={2}/>:
         <line data-cut={i} x1={x+side} x2={x+side} y1={top} y2={top+q*side} stroke={teal} strokeWidth={2.5}/>}
       <g opacity={q}><Label x={x+side/2} y={22} tex="24" color={teal}/></g>
     </g>;
   })}
   <g opacity={cut?second:1}>
     <rect data-remaining="" x={split} y={top} width={rest} height={side} fill={gold} fillOpacity={.09} stroke={gold} strokeWidth={2}/>
     <Label x={split+rest/2} y={22} tex="16" color={gold}/>
   </g>
   {finish&&<>
     <rect x={split} y={top} width={across*rest} height={rest} fill={gold} fillOpacity={.12}/>
     <line data-horizontal="" x1={split} y1={top+rest} x2={split+across*rest} y2={top+rest} stroke={gold} strokeWidth={2.4}/>
     <g opacity={across}>
      <Label x={282} y={top+rest/2} width={34} tex="16" color={gold}/>
      <Label x={282} y={top+rest+14} width={34} tex="8" color={teal}/>
     </g>
     <rect x={split} y={top+rest} height={side-rest} width={rest} fill={teal} fillOpacity={.14*down}/>
     <line data-vertical="" x1={split+rest/2} y1={top+rest} x2={split+rest/2} y2={top+rest+(side-rest)*down} stroke={teal} strokeWidth={2.4}/>
   </>}
 </svg>;
}
export default function EuclideanCut({task}:{task:EuclidTask}){
 return <MovingFigure className="euclidean-cut">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
