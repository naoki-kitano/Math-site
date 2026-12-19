"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type FactorTask={mode:"pairs"|"choices"|"square"};
const ink="#14304c",teal="#006c74",gold="#94500a";
const all=[0,1,2,3];

function Pairs({t}:{t:number}){
 return <svg role="img" aria-label="積が16になる組は1と16、2と8、4と4。最後の組で増える約数は4だけ。" fill="none" data-time={t} viewBox="0 0 300 155">
  {[0,1,2].map(i=>{
   const a=2**i,b=16/a,y=19+34*i,lo=.02+.32*i,color=[teal,gold,ink][i];
   const draw=phase(t,lo+.06,lo+.24);
   const branches=a===b?[0]:[-1,1];
   return <g key={i} data-pair={a} opacity={phase(t,lo,lo+.06)}>
    <Label x={150} y={y} width={106} color={color} tex={a+"\\times "+b}/>
    {branches.map(dir=>{
     const x=150+dir*(2-i)*61;
     return <g key={dir}>
      <path d={`M${150+(i===0?41:33)*dir} ${dir?y:y+16} Q ${x} ${y+13} ${x} 111`}
       stroke={color} strokeWidth={2} pathLength="1" strokeDasharray="1" strokeDashoffset={1-draw}/>
      <g data-factor={dir>0?b:a} opacity={phase(t,lo+.22,lo+.29)}>
       <Label x={x} y={133} color={color} tex={String(dir>0?b:a)}/>
      </g>
     </g>;
    })}
   </g>;
  })}
 </svg>;
}
function Choices({t}:{t:number}){
 return <svg role="img" aria-label="横に3の累乗を四つ、縦に5の累乗を三つ並べる。行と列の見出しを掛けた12個の数が675の正の約数。" fill="none" data-time={t} viewBox="0 0 300 174">
  <Label x={33} y={22} tex={"\\times"} color={ink}/>
  {all.map(i=><Label key={i} x={89+i*58} y={22} tex={String(3**i)} color={teal}/>)}
  {all.slice(0,3).map(j=>{
   const y=65+42*j,lo=.05+.28*j;
   return <g key={j} data-power={j}>
    <Label x={33} y={y} tex={String(5**j)} color={gold}/>
    {all.map(i=>{
     const x=89+58*i,from=lo+.05*i;
     return <g data-product={j+"-"+i} key={i} opacity={phase(t,from,from+.12)}>
      <rect x={x-26} y={y-18} width={52} height={36} rx={4} fill={teal} fillOpacity={.055+.18*(1-phase(t,from+.1,from+.22))}/>
      <Label x={x} y={y} tex={String(3**i*5**j)} width={54} color={ink}/>
     </g>;
    })}
   </g>;
  })}
 </svg>;
}

function Square({t}:{t:number}){
 const p=phase(t,.2,.66),show=phase(t,.73,.92);
 const y=149-61*p;
 return <svg role="img" aria-label="675の素因数を二行に分ける。不足する3を一つ補うと、どちらも3かける3かける5、つまり45になる。" fill="none" data-time={t} viewBox="0 0 300 174">
  {[35,88].map((cy,j)=><g key={j}>
    <rect x={19} y={cy-22} width={177} height={44} rx={7} fill={teal} fillOpacity={.065}/>
    <Label x={46} y={cy} tex="3" color={teal}/>
    <Label x={77} y={cy} tex={"\\times"} color={ink}/>
    {j===0?<Label x={108} y={cy} tex="3" color={teal}/>:<rect x={91} y={cy-17} width={34} height={34} rx={5} stroke={gold} strokeDasharray="4 3"/>}
    <Label x={139} y={cy} tex={"\\times"} color={ink}/>
    <Label x={170} y={cy} tex="5" color={teal}/>
    <g data-row={j} opacity={j?show:1}><Label x={239} y={cy} width={76} tex="=45" color={ink}/></g>
  </g>)}
  <g data-missing="3"><Label x={108} y={y} color={gold} tex="3" width={32}/></g>
  {p===1&&<g opacity={show}><Label x={150} y={146} width={285} tex={"675\\times {\\color{#94500a}3}=45^2"} color={ink}/></g>}
 </svg>;
}
function Model({mode,reduced}:{mode:FactorTask["mode"];reduced:boolean}){
 const t=useSweep(reduced,3500);
 return mode==="pairs"?<Pairs t={t}/>:mode==="choices"?<Choices t={t}/>:<Square t={t}/>;
}
export default function FactorChoices({task}:{task:FactorTask}){
 return <MovingFigure className="factor-choices">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
