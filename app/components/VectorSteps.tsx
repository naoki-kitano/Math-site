"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {Arrow,ink,gold,teal,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type VectorTask={mode:"outbound"|"inbound"|"sum"|"difference"};
const m=String.raw;
function along(a:Point,b:Point,t:number):Point{
  return [a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
}

function Components({t,reverse}:{t:number;reverse:boolean}){
  const a:Point=[197,168],b:Point=[163,32];
  const start=reverse?b:a,finish=reverse?a:b;
  const turn:Point=[finish[0],start[1]];
  const x=phase(t,.04,.28),y=phase(t,.28,.63),direct=phase(t,.63,.96);
  return <svg role="img" aria-label={reverse?"B から右に 1、下に 4 進むと A。":"A から左に 1、上に 4 進むと B。"}
    viewBox="0 0 360 202" data-time={t}>
    <g data-vector="x"><Arrow a={start} b={along(start,turn,x)} color={teal}/></g>
    <g data-vector="y"><Arrow a={turn} b={along(turn,finish,y)} color={gold}/></g>
    <g data-vector="result"><Arrow a={start} b={along(start,finish,direct)} color={ink}/></g>
    <circle cx={a[0]} cy={a[1]} r="3.5" fill={ink}/>
    <circle cx={b[0]} cy={b[1]} r="3.5" fill={ink}/>
    <Label tex="A(3,-1)" x={264} y={168} width={116} color={ink}/>
    <Label tex="B(2,3)" x={103} y={32} width={108} color={ink}/>
    <g opacity={x}><Label tex={reverse?"+1":"-1"} x={180} y={reverse?14:187} color={teal}/></g>
    <g opacity={y}><Label tex={reverse?"-4":"+4"} x={reverse?229:130} y={100} color={gold}/></g>
  </svg>;
}

function Combine({t,difference}:{t:number;difference:boolean}){
  const o:Point=[155,170],a:Point=[290,125],b:Point=[65,80];
  const start=difference?b:o;
  const end:Point=difference?a:[a[0]+b[0]-o[0],a[1]+b[1]-o[1]];
  const p=difference?0:phase(t,.08,.55);
  const q=phase(t,difference?.18:.58,.95);
  const tail=along(o,a,p),tip=along(b,end,p);
  return <svg role="img" aria-label={difference?"始点をそろえ、b の先から a の先へ進む矢印が差。":"b を a の先に移す。出発点から到着点への矢印が和。"} viewBox="0 0 360 205" data-time={t}>
    <g opacity={.19*p}><Arrow a={o} b={b} color={gold}/></g>
    <g data-vector="a"><Arrow a={o} b={a} color={teal}/></g>
    <g data-vector="b"><Arrow a={tail} b={tip} color={gold}/></g>
    <g data-vector="result"><Arrow a={start} b={along(start,end,q)} color={ink}/></g>
    <Label tex="O" x={155} y={189} color={ink}/>
    <Label tex={m`\vec a`} x={269} y={154} color={teal}/>
    <Label tex={m`\vec b`} x={tip[0]-27} y={tip[1]-4} color={gold}/>
    <g opacity={q}>
      <Label tex={difference?m`\vec a-\vec b`:m`\vec a+\vec b`} x={difference?186:258} y={difference?69:33} color={ink} width={110}/>
    </g>
  </svg>;
}
function Scene({mode,reduced}:{mode:VectorTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3000);
  if(mode==="outbound"||mode==="inbound")return <Components t={t} reverse={mode==="inbound"}/>;
  return <Combine t={t} difference={mode==="difference"}/>;
}
export default function VectorSteps({task}:{task:VectorTask}){
  return <MovingFigure className="vector-steps">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
