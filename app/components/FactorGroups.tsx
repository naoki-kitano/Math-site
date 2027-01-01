"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,gold,teal,grid} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
export type FactorGroupTask=
 | {mode:"common";copies:number;each:number}
 | {mode:"pairs";pairs:[number,number][];sum:number};

function Common({copies,each,t}:{copies:number;each:number;t:number}){
  const join=phase(t,.2,.65);
  return <svg viewBox="0 0 356 222" role="img" data-time={t}
    aria-label={`x が ${copies} 個と、点が ${copies*each} 個。x 一つと点 ${each} 個ずつをまとめると ${copies} 組できます。`}>
    {Array.from({length:copies},(_,i)=>{
      const y=30+54*i;
      return <g key={i} data-group={i}>
        <rect x="55" y={y-22} width="246" height="44" fill="none" stroke={teal} opacity={phase(t,.6,.72)} strokeWidth="2" rx="9"/>
        <Label x={48+43*join} y={y} tex="x" color={teal}/>
        <g opacity={join}><Label x={133} y={y} tex="+" color={ink}/></g>
        {Array.from({length:each},(_,j)=><circle key={j} cx={213+27*j-46*join} cy={y} r="8" fill={gold}/>)}
      </g>;
    })}
    <g data-result="" opacity={phase(t,.76,.9)}>
      <Label x={178} y={191} width={340} height={52} tex={`${copies}(\\textcolor{${teal}}{x}+\\textcolor{${gold}}{${each}})`} color={ink}/>
    </g>
  </svg>;
}

function Pairs({pairs,sum,t}:{pairs:[number,number][];sum:number;t:number}){
  const [a,b]=pairs.find(([u,v])=>u+v===sum)!;
  return <svg viewBox="0 0 356 204" role="img" data-time={t}
    aria-label={`積が ${a*b} になる正の整数の組から和が ${sum} になる ${a} と ${b} を選びます。`}>
    <Label x={92} y={22} width={136} height={40} tex="ab" color={ink}/>
    <Label x={257} y={22} width={166} height={40} tex="a+b" color={ink}/>
    <path d="M15 47H341M175 4V148" fill="none" strokeWidth="2" stroke={grid}/>
    {pairs.map(([u,v],i)=>{
      const match=u+v===sum,start=.31*i,y=73+49*i;
      return <g key={u} data-pair={i}>
        {match&&<rect x="14" y={y-22} width="326" height="44" rx="6" opacity={phase(t,.63,.77)} stroke={teal} strokeWidth="2" fill="none"/>}
        <g opacity={phase(t,start,start+.1)}><Label x={92} y={y} width={149} height={38} tex={`${u}\\times${v}=${u*v}`} color={match?teal:ink}/></g>
        <g opacity={phase(t,start+.13,start+.24)}><Label x={257} y={y} width={149} height={38} tex={`${u}+${v}=${u+v}`} color={match?teal:ink}/></g>
      </g>;
    })}
    <g data-result="" opacity={phase(t,.79,.93)}>
      <Label x={178} y={179} width={348} height={45} tex={`(x+\\textcolor{${teal}}{${a}})(x+\\textcolor{${teal}}{${b}})`} color={ink}/>
    </g>
  </svg>;
}

function Scene({task,reduced}:{task:FactorGroupTask;reduced:boolean}){
  const t=useSweep(reduced,4200);
  switch(task.mode){
    case "common":return <Common {...task} t={t}/>;
    case "pairs":return <Pairs {...task} t={t}/>;
  }
}
export default function FactorGroups({task}:{task:FactorGroupTask}){
  return <MovingFigure className="factor-groups">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
