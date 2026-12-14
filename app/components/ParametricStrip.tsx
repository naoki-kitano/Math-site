"use client";
import {pointAlong,stripInterval,type StripPath} from "../lib/parametric-strip";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const ink="#193653", teal="#006f70", ochre="#925009", grey="#718698";

function Diagram({task,reduced}:{task:StripPath;reduced:boolean}){
  const time=useSweep(reduced,3100);
  const {width,height,left}=task;
  // One unit has the same size in both directions.
  const h=108,w=h*width/height;
  const x0=144-w/2,y0=142;
  function coord(at:number){
    const {x,y}=pointAlong(task,at);
    return {x:x0+x*w/width,y:y0-y*h/height};
  }
  function arc(start:number,end:number){
    return Array.from({length:65},(_,i)=>{
      const {x,y}=coord(start+(end-start)*i/64);
      return `${x},${y}`;
    }).join(" ");
  }
  function area(start:number,end:number){
    return `${coord(start).x},${y0} ${arc(start,end)} ${coord(end).x},${y0}`;
  }
  const {enter,exit}=stripInterval(task);
  const end=coord(time),a=coord(enter),b=coord(Math.min(exit,time));
  // Stop the arrow on the trace as a direction cue in the still figure.
  const at=(enter+exit)/2;
  const tip=coord(at),previous=coord(Math.max(0,at-.004));
  const passed=time>at&&Math.hypot(end.x-tip.x,end.y-tip.y)>16;
  const angle=Math.atan2(tip.y-previous.y,tip.x-previous.x)*180/Math.PI;
  const label=`点が${left?"左":"右"}へ進むと、曲線と x 軸の間に面積が加わる。帯の幅は x 座標の${left?"減少":"増加"}分。`;
  return <svg viewBox="0 0 300 197" role="img" aria-label={label} data-time={time}>
    {!left&&task.kind==="power"&&<path d={`M${x0} 34h${w}V${y0}`} stroke="#9aaebd" strokeDasharray="4 4" fill="none"/>}
    <polygon data-covered="" points={area(0,time)} fill="#c8e6e2"/>
    {time>=enter&&<g>
      <polygon data-strip="" points={area(enter,Math.min(time,exit))} fill="#f5d49c"/>
      {[a,b].map((v,i)=><line key={i} data-side="" x1={v.x} y1={v.y} x2={v.x} y2={y0}
        stroke={ochre} strokeWidth={2}/>)}
      <path data-projection="" d={`M${a.x} 151v8H${b.x}v-8`} fill="none" stroke={ochre} strokeWidth={2}/>
      {time>=exit&&<Label x={144} y={178} tex={left?"-\\Delta x":"\\Delta x"} color={ochre} width={82}/>}
    </g>}
    <path d={`M${x0} 9V${y0}H${x0+w+19}`} stroke={grey} strokeWidth={1.6} fill="none"/>
    <Label x={x0+14} y={12} tex="y" color={ink}/>
    <Label x={x0+w+33} y={y0} tex="x" color={ink}/>
    <Label x={x0-13} y={y0+14} tex="0" color={ink}/>
    <Label x={x0-14} y={34} tex={String(height)} color={ink}/>
    <Label x={x0+w} y={y0+16} tex={String(width)} color={ink}/>
    <polyline points={arc(0,1)} fill="none" stroke={grey} strokeWidth={2}/>
    <polyline data-path="" points={arc(0,time)} fill="none" stroke={teal} strokeWidth={3}/>
    <line data-height="" x1={end.x} x2={end.x} y1={y0} y2={end.y} stroke={teal} strokeWidth={2}/>
    {passed&&<path data-heading="" d="M-8 -6L5 0L-8 6Z" fill={teal}
      transform={`translate(${tip.x} ${tip.y}) rotate(${angle})`}/>}
    <circle data-point="" cx={end.x} cy={end.y} r={4.7} fill={teal}/>
  </svg>;
}

export default function ParametricStrip({task}:{task:StripPath}){
  return <MovingFigure className="parametric-strip" data-passage="parametric-strip">
    {reduced=><Diagram task={task} reduced={reduced}/>}
  </MovingFigure>;
}
