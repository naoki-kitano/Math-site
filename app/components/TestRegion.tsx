"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type TestRegionTask={mode:"two"|"lower"|"upper";z:number};
const ink="#14304c",gold="#915100",teal="#006c74";
const axis=143,x=(z:number)=>180+45*z,y=(z:number)=>axis-113*Math.exp(-z*z/2);
function curve(lo:number,hi:number){
 return Array.from({length:151},(_,i)=>{
   const z=lo+(hi-lo)*i/150;
   return `${x(z)},${y(z)}`;
 }).join(" ");
}

const outline=curve(-3.7,3.7);
function Plot({task,reduced}:{task:TestRegionTask;reduced:boolean}){
 const {mode,z}=task;
 const t=useSweep(reduced,3100);
 const critical=mode==="two"?[-1.96,1.96]:mode==="upper"?[1.645]:[-1.645];
 const ends=mode==="two"?"絶対値が1.96を超える両端":mode==="upper"?"1.645より大きい右端":"マイナス1.645より小さい左端";
 const mark=x(z*phase(t,.17,.78));
 const reject=critical.some(v=>v<0?z<v:z>v);
 return <svg role="img" aria-label={`帰無仮説の下での標準正規分布。棄却域は${ends}。観測値${z}は棄却域に${reject?"入る":"入らない"}。`} data-time={t} viewBox="0 0 360 186" fill="none">
   {critical.map(v=>{
     const a=v<0?-3.7:v,b=v<0?v:3.7;
     return <g key={v}>
       <polygon data-cutoff={v} points={`${x(a)},${axis} ${curve(a,b)} ${x(b)},${axis}`} stroke={gold} strokeWidth={1.6} fill="#f6cc83"/>
       <path d={`M${x(v)} ${y(v)-8}V${axis+6}`} stroke={gold} strokeWidth={2}/>
       <Label x={x(v)} y={165} tex={String(v)} color={gold} width={86}/>
     </g>;
   })}
   <polyline points={outline} stroke={ink} strokeWidth={2}/>
   <path d="M10 143H350M180 143v5" stroke={ink} strokeWidth={1.5}/>
   <Label x={180} y={165} tex="0" color={ink}/>
   <Label x={341} y={114} tex="z" width={24} color={ink}/>
   <line data-test-offset="" x1={180} x2={mark} y1={63} y2={63} stroke={teal} strokeWidth={3}/>
   <line x1={mark} x2={mark} y1={63} y2={axis} stroke={teal} strokeDasharray="4 3" strokeWidth={2.3}/>
   <circle data-test-z="" cx={mark} cy={axis} r={5} stroke="white" strokeWidth={1.5} fill={teal}/>
   <g opacity={phase(t,.78,.92)}>
     <Label x={x(z)} y={31} width={110} tex={`z=${z}`} color={teal}/>
   </g>
 </svg>;
}

export default function TestRegion({task}:{task:TestRegionTask}){
 return <MovingFigure className="test-region">{reduced=><Plot task={task} reduced={reduced}/>}</MovingFigure>;
}
