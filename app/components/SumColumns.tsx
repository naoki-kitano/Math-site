"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type SumColumnsTask={mode:"reverse"|"ratio"};
const ink="#14304c",teal="#006c74",gold="#915100";
function Columns({task,reduced}:{task:SumColumnsTask;reduced:boolean}){
 const t=useSweep(reduced,4350);
 const reverse=task.mode==="reverse";
 const terms=Array.from({length:5},(_,i)=>reverse?3+2*i:2*(-2)**i);
 const lower=reverse?[...terms].reverse():terms.map(v=>-2*v);
 const count=terms.length+Number(!reverse);
 const x=(i:number)=>60+(i+.5)*294/count;
 const slide=reverse?0:phase(t,.21,.54);
 const labels=reverse?["S_5","S_5","2S_5"]:["S","-2S","3S"];
 const description=reverse?"3、5、7、9、11とその逆順を上下に並べる。中央の7も7と組み、どの列の和も14になる。":
   "2、−4、8、−16、32の和を−2倍し、下段を右に一列ずらす。上から下を引くと途中の四列は0。左に2、右に64が残る。";
 return <svg viewBox="0 0 360 158" data-time={t} fill="none" role="img" aria-label={description}>
   <path d="M58 6V150M5 99H355" stroke="#a9c4d3" strokeWidth={1.6}/>
   {labels.map((s,i)=><g key={i} opacity={i<2?1:phase(t,.58,.68)}>
     <Label x={28} y={[24,72,128][i]} tex={s} width={54} color={ink}/>
   </g>)}
   {Array.from({length:count},(_,i)=>{
     const top=terms[i]??0,sub=lower[reverse?i:i-1]??0,value=reverse?top+sub:top-sub;
     const show=phase(t,.58+i*.051,.67+i*.051);
     const color=value===0?"#466478":reverse?teal:gold;
     return <g key={i} data-result={value} opacity={show}>
       <rect x={x(i)-22} y={3} width={44} height={90} rx={7} fill={color} fillOpacity={value===0 ? .05 : .1}/>
       <Label x={x(i)} y={128} tex={String(value)} color={color}/>
     </g>;
   })}
   {terms.map((v,i)=><Label key={i} x={x(i)} y={24} tex={String(v)} color={ink}/>)}
   {lower.map((v,i)=><g key={i} data-lower={v} opacity={reverse?phase(t,.09*i,.09*i+.15):phase(t,.01,.18)}>
     <Label x={x(i+slide)} y={72} tex={String(v)} color={teal}/>
   </g>)}
 </svg>;
}
export default function SumColumns({task}:{task:SumColumnsTask}){
 return <MovingFigure className="sum-columns">{reduced=><Columns task={task} reduced={reduced}/>}</MovingFigure>;
}
