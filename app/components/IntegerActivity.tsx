"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type IntegerActivityTask={mode:"tiles"|"stones"};
const ink="#14304c",teal="#006c74",gold="#915100";
const tile=28,left=57,top=42;
function Tiles({t}:{t:number}){
 return <svg role="img" aria-label="縦30、横42を一辺6の正方形で敷き詰めると縦5枚、横7枚。全部で35枚。" viewBox="0 0 300 220" fill="none" data-time={t}>
   <rect x={left} y={top} width={tile*7} height={tile*5} stroke={ink} strokeWidth={1.8}/>
   <Label x={32} y={112} tex="30" color={ink}/>
   <Label x={155} y={202} tex="42" color={ink}/>
   <path d="M57 28V35M57 32H85M85 28V35" strokeWidth={1.6} stroke={teal}/>
   <Label x={71} y={14} color={teal} tex="6"/>
   {Array.from({length:35},(_,i)=>{
     const j=i%7,k=Math.floor(i/7),start=k===0 ? .05+j*.055:.44+(k-1)*.11;
     return <rect key={i} x={left+tile*j} y={top+tile*k} width={tile} height={tile} data-square={i} opacity={phase(t,start,start+.113)}
       fill={teal} fillOpacity={i===0 ? .23:.08} stroke={teal} strokeWidth={1.5}/>;
   })}
 </svg>;
}
function Stones({t}:{t:number}){
 return <svg role="img" aria-label="先手が1個なら後手は2個。先手が2個なら後手は1個。どちらも合計3個になる。" viewBox="0 0 300 159" fill="none" data-time={t}>
   <Label x={43} y={21} words="先手" width={80} color={teal}/>
   <Label x={151} y={21} words="後手" width={80} color={gold}/>
   <Label x={256} y={21} words="合計" width={80} color={ink}/>
   <path d="M12 42H288" stroke="#b9c9d7" strokeWidth={1.6}/>
   {[1,2].map((k,i)=>{
     const y=72+53*i,from=.04+.46*i;
     return <g key={k} data-first={k}>
       {[k,3-k].map((size,j)=>{
         const x=j?151:43,off=from+.16*j;
         return <g key={j} data-hand={j} opacity={phase(t,off,off+.13)}>
           {Array.from({length:size},(_,s)=>
             <circle key={s} cx={x+26*(s-(size-1)/2)} cy={y} r={10} fill={j?gold:teal}/>)}
         </g>;
       })}
       <Label x={97} y={y} color={ink} tex="+"/>
       <Label x={205} y={y} color={ink} tex="="/>
       <g opacity={phase(t,from+.3,from+.43)}><Label x={256} y={y} color={ink} tex="3"/></g>
     </g>;
   })}
 </svg>;
}
function Model({tiles,reduced}:{tiles:boolean;reduced:boolean}){
 const t=useSweep(reduced,3650);
 return tiles?<Tiles t={t}/>:<Stones t={t}/>;
}
export default function IntegerActivity({task}:{task:IntegerActivityTask}){
 return <MovingFigure className="integer-activity">{reduced=><Model tiles={task.mode==="tiles"} reduced={reduced}/>}</MovingFigure>;
}
