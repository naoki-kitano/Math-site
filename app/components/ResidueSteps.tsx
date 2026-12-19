"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ResidueTask={mode:"subtract"|"classify"};
const ink="#14304c",teal="#006c74",gold="#915100";

function Subtract({t}:{t:number}){
 const centers=[30,90,150,210,270];
 const progress=4*phase(t,.04,.9);
 return <svg viewBox="0 0 300 132" data-time={t} role="img" aria-label="25から6を四回引く。19、13、7、1と減り、1が残る。" fill="none">
  {centers.map((x,i)=>{
    const q=i===0?1:Math.min(1,Math.max(0,progress-i+1));
    return <g key={i} data-left={25-i*6}>
     {i>0&&<g opacity={Math.min(1,3*q)}>
      <path d={`M${x-60} 60 Q${x-30} 15 ${x} 60`} pathLength={1} stroke={gold} strokeDasharray={`${q} 1`} strokeWidth={2}/>
      <Label x={x-30} y={17} tex="-6" color={gold}/>
     </g>}
     <g opacity={Math.max(0,2*q-1)}>
      <Label x={x} y={78} tex={String(25-6*i)} color={i===4?teal:ink}/>
     </g>
    </g>;
  })}
  <g opacity={phase(t,.88,.98)}>
    <Label x={150} y={112} color={teal} tex={"25=6\\times4+1"} width={225}/>
  </g>
 </svg>;
}

function Classify({t}:{t:number}){
 return <svg viewBox="0 0 300 154" data-time={t} role="img" aria-label="6で割った余りが0、1、2、3、4、5の順に、平方の余りは0、1、4、3、4、1。" fill="none">
  <Label x={28} y={20} color={ink} tex="r"/>
  <Label x={28} y={70} color={ink} tex="r^2"/>
  <Label x={28} y={129} color={teal} words="余り" width={55}/>
  {[0,1,2,3,4,5].map(i=>{
    const x=78+40*i,top=phase(t,.02+.05*i,.18+.05*i),bottom=phase(t,.45+.055*i,.69+.055*i);
    const square=i*i,v=square%6;
    return <g key={i} data-input={i} data-value={v}>
     <Label x={x} y={20} tex={String(i)} color={ink}/>
     <g opacity={top}>
       <path d={`M${x} 36v14`} stroke="#7a90a5" strokeWidth={1.5}/>
       <Label x={x} y={70} tex={String(square)} color={ink}/>
     </g>
     <g opacity={Math.min(1,5*bottom)}>
       <path d={`M${x} 88v14`} stroke={teal} strokeWidth={1.5}/>
       <rect x={x-18} y={110} width={36} height={38} rx={5} fill={teal} fillOpacity={.09}/>
       <Label x={x} y={121+8*bottom} tex={String(v)} color={teal}/>
     </g>
    </g>;
  })}
 </svg>;
}

function Model({mode,reduced}:{mode:ResidueTask["mode"];reduced:boolean}){
 const t=useSweep(reduced,4100);
 return mode==="subtract"?<Subtract t={t}/>:<Classify t={t}/>;
}
export default function ResidueSteps({task}:{task:ResidueTask}){
 return <MovingFigure className="residue-steps">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
