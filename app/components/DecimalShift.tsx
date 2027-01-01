"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
export type DecimalShiftTask={mode:"hundreds";pair:number};
const ink="#14304c",teal="#006c74",gold="#915100";
function Model({reduced,pair}:{reduced:boolean;pair:number}){
 const block=String(pair).padStart(2,"0"),digits=block.repeat(3).split("");
 const t=useSweep(reduced,4450),p=phase(t,.24,.53);
 const before=1-phase(t,.14,.22),after=phase(t,.55,.64),aligned=phase(t,.62,.76);
 const complete=phase(t,.78,.94);
 return <svg fill="none" data-time={t} viewBox="0 0 300 160" role="img" aria-label={`10倍では小数部は${digits[1]}${digits[0]}の繰り返し。もう一桁ずらすと、100倍と元の数の小数部がともに${block}の繰り返しになり、引き算で消える。`}>
  <rect x={161} y={5} width={125} height={91} rx={5} fill={teal} opacity={.09*aligned}/>
  <g opacity={before+after}><Label x={43} y={29} width={78} tex={p===1?"100x":"10x"} color={p===1?ink:gold}/></g>
  <Label x={59} y={75} width={32} tex="x" color={ink}/>
  {[29,75].map(y=><Label key={y} x={92} y={y} tex="=" color={ink} width={28}/>)}
  <Label x={139} y={75} tex="0" color={ink} width={25}/>
  <g opacity={before+after}><Label x={154} y={29} tex="." color={ink} width={14}/></g>
  <Label x={154} y={75} tex="." color={ink} width={14}/>
  {digits.map((a,i)=>{
    const from=i===0?139:175+21*(i-1),to=i<2?118+21*i:175+21*(i-2);
    return <g key={i} opacity={i===5?after:1} data-stream={i} transform={`translate(${from+(to-from)*p} 0)`}>
     <Label x={0} y={29} width={24} tex={String(a)} color={p===1?(i<2?ink:teal):gold}/>
    </g>;
  })}
  {digits.slice(0,4).map((a,i)=><Label key={i} x={175+21*i} y={75} width={24} tex={String(a)} color={teal}/>)}
  <g opacity={before+after}><Label x={266} y={29} width={47} tex={"\\ldots"} color={p===1?teal:gold}/></g>
  <Label x={266} y={75} width={47} tex={"\\ldots"} color={teal}/>
  <g opacity={complete}>
   <path d="M15 103H285" stroke={ink} strokeWidth={1.6}/>
   <Label x={150} y={132} width={286} tex={"100x-x=99x="+pair} color={ink}/>
  </g>
 </svg>;
}
export default function DecimalShift({task}:{task:DecimalShiftTask}){
 return <MovingFigure className="decimal-shift">{reduced=><Model reduced={reduced} pair={task.pair}/>}</MovingFigure>;
}
