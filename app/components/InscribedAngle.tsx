"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {arc,dot,edge,wedge} from "./CircleMarks";
import {ink,gold,teal} from "./BCOperationDrawing";
import {offset,phase,type Point} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
export type InscribedTask={mode:"central"|"inscribed";half:number};

function tick(o:Point,angle:number){
  const middle=offset(o,53,angle);
  return edge(offset(middle,6,angle-90),offset(middle,6,angle+90),ink,2);
}

function Scene({task,reduced}:{task:InscribedTask;reduced:boolean}){
  const t=useSweep(reduced,4800);
  const {half}=task,central=task.mode==="central";
  const o:Point=[107,122],r=82,theta=270+half*2;
  const a=offset(o,r,270),b=offset(o,r,theta),p=offset(o,r,90);
  const first=phase(t,.18,.52),second=phase(t,.44,.78),answer=phase(t,.82,.95);
  const slide=([x,y]:Point,h:number):Point=>[x+(o[0]-x)*h,y+(o[1]-y)*h];
  const description=`直径 PA で、半径 OP と OB は等しい。角 APB と角 PBO はともに ${half} 度。二つが合わさって中心角 AOB の ${2*half} 度になります。`;
  return <svg viewBox="0 0 356 245" data-time={t} role="img" aria-label={description}>
    <circle cx={o[0]} cy={o[1]} r={r} fill="none" stroke="#8097a9" strokeWidth="2"/>
    <path d={arc(o,r,270,2*half)} fill="none" stroke={gold} strokeWidth="4"/>
    {edge(p,a)}{edge(p,b)}{edge(o,b)}
    {tick(o,90)}{tick(o,theta)}
    {wedge(p,25,270,half,teal)}
    {wedge(b,25,90+half,half,teal)}
    <path d={arc(o,31,270,2*half)} fill="none" stroke={gold} strokeWidth="2.5"/>
    {[first,second].map((h,i)=>{
      const center=slide(i?b:p,h),start=i?90+half+180*h:270;
      return <g key={i} data-copy={i} data-start={start} opacity={h>0?1:0}>
        {wedge(center,25,start,half,teal)}
      </g>;
    })}
    {second===1&&edge(o,offset(o,25,270+half),teal,2)}
    {dot(a,"A",0,22)}
    {dot(b,"B",20,theta>360?-7:11)}
    {dot(p,"P",0,-21)}
    {dot(o,"O",-21,0)}
    {["APB","AOB"].map((name,i)=>{
      const y=46+110*i,color=i?gold:teal;
      return <g key={name}>
        <Label x={285} y={y} width={135} height={43} tex={`\\angle ${name}`} color={color}/>
        <g data-value={name} opacity={!!i===central?answer:1}>
          <Label x={285} y={y+40} width={133} height={43} tex={`${i?half*2:half}^\\circ`} color={color}/>
        </g>
      </g>;
    })}
  </svg>;
}

export default function InscribedAngle({task}:{task:InscribedTask}){
  return <MovingFigure className="inscribed-angle">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
