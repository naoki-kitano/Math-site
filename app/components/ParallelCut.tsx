"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase,type Point} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type CutTask={mode:"length"|"free"|"parts"};
const ink="#183452",teal="#176c82",gold="#936114",slate="#738b9c";
const w=136*Math.sqrt(3);
const left=(p:number):Point=>[74,26+136*p];
const right=(p:number):Point=>[74+w*p,26+136*p];
const A=left(0),B=left(1),C=right(1),D=left(.6);
function edge(P:Point,Q:Point,color=ink,width=2.5,dash?:string){
  return <line x1={P[0]} y1={P[1]} x2={Q[0]} y2={Q[1]} stroke={color} strokeWidth={width} strokeDasharray={dash}/>;
}
function point(p:Point,x:number,y:number,name:string){
  return <g><circle cx={p[0]} cy={p[1]} r="3.8" fill={ink}/>
    <Label x={p[0]+x} y={p[1]+y} width={39} tex={name} color={ink}/>
  </g>;
}
function arrow(x:number,y:number){
  return <path d={`M${x-7} ${y-7}l9 7 -9 7`} stroke={ink} fill="none" strokeWidth="2.3"/>;
}
function Model({mode,reduced}:{mode:CutTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3200),p=phase(t,.1,.86);
  const free=mode==="free",parts=mode==="parts";
  const e=free ? .32+.46*p : .6,E=right(e),k=.6+.4*p;
  const caption=free?"D を固定しても E は辺 AC 上を動く。DE が底辺と平行とは限らない。":
    parts?"平行な DE で、両辺はどちらも上三つと下二つに分かれる。":"三角形 ADE を A を中心に拡大して重ねる。AD の3が AB の5に、AE の6が AC の10に対応。";
  return <svg role="img" viewBox="0 0 354 190" aria-label={caption} data-time={t}>
    {edge(A,B)}{edge(A,C)}{edge(B,C)}
    {free&&<g opacity={phase(p,.46,.75)}>
      {edge(D,right(.32),slate,2,"4 4")}
      {p>.46&&point(right(.32),12,-17,"E'")}
    </g>}
    {free&&<line x1={D[0]} y1={D[1]} x2={E[0]} y2={E[1]} stroke={gold} strokeWidth={3}/>}
    {!free&&<>
      {edge(A,D,teal,4)}{edge(A,E,teal,4)}{edge(D,E)}
      {arrow(143,D[1])}{arrow(188,B[1])}
      {parts?<g opacity={phase(t,.12,.63)}>
        {edge(D,B,gold,4)}{edge(E,C,gold,4)}
        {[.2,.4,.8].map(u=><g key={u}>
          <circle cx="74" cy={left(u)[1]} r="2.8" fill="white"/>
          <circle cx={right(u)[0]} cy={right(u)[1]} r="2.8" fill="white"/>
        </g>)}
      </g>:<>
        <polygon data-cut="" points={[A,left(k),right(k)].map(v=>v.join(",")).join(" ")} fill={teal} fillOpacity=".1"/>
        {edge(left(k),right(k),gold,3)}
        <Label x={165} y={44} tex="6" color={teal}/>
      </>}
    </>}
    <Label x={38} y={67} tex="3" color={free?ink:teal}/>
    <Label x={38} y={135} tex="2" color={parts?gold:ink}/>
    {point(A,-23,0,"A")}{point(B,-23,6,"B")}{point(C,19,6,"C")}
    {point(D,-23,0,"D")}
    <g data-e={E.join(",")}>{point(E,14,-17,"E")}</g>
  </svg>;
}
export default function ParallelCut({task}:{task:CutTask}){
  return <MovingFigure className="parallel-cut">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
