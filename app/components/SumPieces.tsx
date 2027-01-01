"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type SumPiecesTask={mode:"odd"|"constant"|"cube"};
const ink="#14304c",teal="#006c74",gold="#915100";

function Range({constant,t}:{constant:boolean;t:number}){
 const values=[3,4,5,6].map(k=>constant?5:2*k-1);
 const x=(i:number)=>106+53*i;
 const description=constant?"添字が3、4、5、6と進んでも、足す数はすべて5。":"添字が3、4、5、6と進むと、2k−1の値は5、7、9、11。";
 return <svg viewBox="0 0 300 112" role="img" aria-label={description} data-time={t} fill="none">
   <path d="M79 3V104M5 50H294" stroke="#b6c8d3" strokeWidth={1.5}/>
   <Label x={39} y={24} tex="k" color={ink}/>
   <Label x={39} y={80} tex={constant?"5":"2k-1"} width={76} color={teal}/>
   {values.map((v,i)=><g key={i}>
     <Label x={x(i)} y={24} tex={String(i+3)} color={ink}/>
     <g data-summand={v} opacity={phase(t,.05+i*.23,.24+i*.23)}>
       <rect x={x(i)-21} y={58} width={42} height={43} rx={6} fill={teal} fillOpacity={.09}/>
       <Label x={x(i)} y={80} color={teal} tex={String(v)}/>
     </g>
   </g>)}
 </svg>;
}

// The right strip pivots outside the old square, then drops beside the base.
// Its dimensions stay fixed throughout the motion. One unit is ten SVG units.
function SquareGrowth({t}:{t:number}){
 const turn=phase(t,.18,.64),drop=phase(t,.64,.85);
 return <svg viewBox="0 0 330 220" role="img" aria-label="一辺10の正方形を一辺15に広げる。増えた部分は5掛ける15の帯と5掛ける10の帯。後者を回して並べると縦5、横25の長方形。" data-time={t} fill="none">
   <rect x={52} y={34} width={100} height={100} stroke="#8eaaba" strokeDasharray="5 4" strokeWidth={1.6}/>
   <Label x={102} y={84} tex="10^2" color="#486079"/>
   <Label x={27} y={84} tex="10" color={ink}/>
   <Label x={27} y={159} tex="5" color={teal}/>
   <rect x={52} y={134} width={150} height={50} fill={teal} fillOpacity={.14} strokeWidth={2} stroke={teal}/>
   <Label x={127} y={202} tex="15" color={teal}/>
   <g transform={`translate(0,${50*drop}) rotate(${90*turn} 202 134)`}>
     <rect data-strip="" x={152} y={34} width={50} height={100} fill={gold} fillOpacity={.21} strokeWidth={2} stroke={gold}/>
   </g>
   <g opacity={1-phase(t,.07,.18)}><Label x={177} y={16} tex="5" color={gold}/></g>
   <g opacity={phase(t,.85,.98)}><Label x={252} y={202} tex="10" color={gold}/></g>
 </svg>;
}
function Model({task,reduced}:{task:SumPiecesTask;reduced:boolean}){
 const t=useSweep(reduced,task.mode==="cube"?4750:3300);
 return task.mode==="cube"?<SquareGrowth t={t}/>:<Range constant={task.mode==="constant"} t={t}/>;
}
export default function SumPieces({task}:{task:SumPiecesTask}){
 return <MovingFigure className="sum-pieces">{reduced=><Model task={task} reduced={reduced}/>}</MovingFigure>;
}
