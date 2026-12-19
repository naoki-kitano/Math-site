"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ScoreCardsTask={mode:"boundary"|"square"|"spread"};
const ink="#14304c",teal="#006c74",gold="#915100";

function Boundary({t}:{t:number}){
 const end=phase(t,.28,.78),reveal=phase(t,.79,.98);
 return <svg role="img" aria-label="1、2、2、3、4、4の6枚。3未満は初めの3枚。3以下なら3のカードが加わり4枚。" viewBox="0 0 312 161" fill="none" data-time={t}>
  {[1,2,2,3,4,4].map((v,i)=>{
    const x=31+50*i,color=v<3?teal:v===3?gold:ink;
    return <g key={i} data-card={v}>
      <rect x={x-21} y={50} width={42} height={58} rx={6} stroke={color} strokeWidth={1.8} fill={color}
        fillOpacity={v<3 ? .11 : v===3 ? .17*end : 0}/>
      <Label x={x} y={79} tex={String(v)} color={color}/>
    </g>;
  })}
  <path d="M10 45V36H152V45" stroke={teal} strokeWidth={2.5}/>
  <Label x={81} y={17} width={135} tex="X&lt;3" color={teal}/>
  <path d="M10 115V124H152" stroke={teal} strokeWidth={2.5}/>
  <path data-extra="" d={`M152 124H${152+50*end}V115`} stroke={gold} strokeWidth={2.5}/>
  <g opacity={reveal}><Label x={106} y={144} width={135} tex={"X\\le3"} color={ink}/></g>
 </svg>;
}

function Squares({spread,t}:{spread:boolean;t:number}){
 const scores=[1,1,5,9],values=scores.map(x=>spread?x-4:x);
 const label=spread?"平均4からの差はマイナス3、マイナス3、1、5。その二乗は9、9、1、25。":
   "等確率の4枚の得点は1、1、5、9。得点を一辺にした正方形の面積は1、1、25、81。";
 const grow=phase(t,.12,.72);
 return <svg role="img" aria-label={label} viewBox="0 0 320 164" fill="none" data-time={t}>
   {values.map((v,i)=>{
     const x=40+80*i,color=v<0?gold:teal,side=Math.abs(v)*(spread?13:8);
     return <g key={i} data-original={scores[i]}>
       <Label x={x} y={18} width={76} color={color} tex={String(v)}/>
       <path d={`M${x-side/2} ${112-side}V112`} stroke={color} strokeWidth={3}/>
       <rect data-square={v} x={x-side/2} y={112-side} width={side*grow} height={side}
         stroke={color} strokeWidth={1.7} fill={color} fillOpacity={.17}/>
       <g opacity={phase(t,.74,.95)}>
         <Label x={x} y={141} width={62} tex={String(v*v)} color={color}/>
       </g>
     </g>;
   })}
 </svg>;
}
function Cards({task,reduced}:{task:ScoreCardsTask;reduced:boolean}){
 const t=useSweep(reduced,3200);
 return task.mode==="boundary"?<Boundary t={t}/>:<Squares spread={task.mode==="spread"} t={t}/>;
}
export default function ScoreCards({task}:{task:ScoreCardsTask}){
 return <MovingFigure className="score-cards">{reduced=><Cards task={task} reduced={reduced}/>}</MovingFigure>;
}
