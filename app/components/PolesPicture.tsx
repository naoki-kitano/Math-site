"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {bound,poleData,pieces,poleHeight,type Poles} from "../lib/pole-graph";
import {useSweep} from "../lib/use-figure-motion";

const wave="#166780",line="#8396ad",orange="#a04a0a";
const L=95,R=327,upper=39,lower=147;
const divisions=Array.from({length:101},(_,i)=>i/100);
const V=(k:number)=>upper-26*Math.cos(k*Math.PI/2);
const Y=(v:number)=>lower-54*v/bound;
const m=String.raw;
function Graph({task,reduced}:{task:Poles;reduced:boolean}){
  const {b,lo,hi,open}=task,{angle,input,marks,points,poles,odd,ends}=poleData(task);
  const t=useSweep(reduced,4000);
  const x=(k:number)=>L+(R-L)*(k-lo)/(hi-lo);
  const now=lo+t*(hi-lo);
  const label=b===.5?m`\frac{x}{2}`:input;
  const cos=divisions.map((v,i)=>{
    const k=lo+v*(hi-lo);
    return (i?"L":"M")+x(k)+" "+V(k);
  }).join(" ");
  const cursor=poleHeight(now);
  const note=points.length?"上の余弦が両端で 0 になるため、下の正接の曲線は両端の直線に近づく。":
    "上の余弦が 0 になる場所で、下の正接のグラフが途切れる。区間に含まれる縦の漸近線は "+poles.length+" 本。";
  return <svg viewBox="0 0 360 277" data-time={t} role="img" aria-label={note}>
    {[upper,lower].map(y=><g key={y}>
      <path d={`M${L-7} ${y} H${R+8}`} stroke={line} strokeWidth="1.5"/>
      <Label x={346} y={y} width={23} tex="x"/>
      {lo<=0&&hi>=0&&<path d={`M${x(0)} ${y- (y===upper?34:59)} V${y+(y===upper?34:59)}`} stroke={line} strokeWidth="1.6"/>}
    </g>)}
    <Label x={37} y={upper} width={74} tex={m`\cos ${label}`} color={wave}/>
    <Label x={37} y={lower} width={74} tex={m`\tan ${label}`} color={wave}/>
    <path d={cos} fill="none" stroke={wave} strokeWidth="3"/>
    {ends.filter(odd).map(k=>{
      const excluded=!points.length&&!poles.includes(k);
      const color=excluded?line:orange;
      return <g key={k} opacity={k<=now?1:.19}>
        <line data-pole={k} x1={x(k)} x2={x(k)} y1={upper} y2={214}
          stroke={color} strokeWidth="2" strokeDasharray="6 4"/>
        <circle cx={x(k)} cy={upper} r="4.8" fill={color} stroke="white" strokeWidth="1.4"/>
      </g>;
    })}
    {pieces(ends,t).map(({left,right},j)=>{
      const path=divisions.map((v,i)=>{
        const k=left+(right-left)*v;
        return (i?"L":"M")+x(k)+" "+Y(poleHeight(k));
      }).join(" ");
      return <path key={j} data-branch="" d={path} stroke={wave} strokeWidth="3.1" fill="none"/>;
    })}
    {points.length>0&&[-1,1].map(v=><g key={v}>
      <line x1={L} x2={R} y1={Y(v)} y2={Y(v)} stroke="#b4c4d0" strokeDasharray="3 4"/>
      <Label x={69} y={Y(v)} width={36} tex={String(v)}/>
    </g>)}
    {points.map(({k,value})=><circle key={k} data-value={value} cx={x(k)} cy={Y(value)}
      r="5" fill={wave} stroke="white" strokeWidth="1.3" opacity={k<=now?1:0}/>)}
    {[lo,hi].filter(k=>!odd(k)&&k<=now).map(k=>
      <circle key={k} cx={x(k)} cy={lower} r="4.5" stroke={wave} strokeWidth="2"
        fill={k===hi||open?"white":wave} data-end={k}/>
    )}
    {t>0&&t<1&&<>
      <line x1={x(now)} x2={x(now)} y1={V(now)} y2={Y(Math.min(bound,Math.max(-bound,cursor)))}
        stroke={orange} strokeWidth="1.3"/>
      <circle cx={x(now)} cy={V(now)} r="5" fill={orange} stroke="white" strokeWidth="1.2"/>
      {Math.abs(cursor)<=bound&&<circle cx={x(now)} cy={Y(cursor)} r="5" fill={orange} stroke="white" strokeWidth="1.2"/>}
    </>}
    <path d={`M${L} 214 H${R}`} stroke={line} strokeWidth="1.4"/>
    {marks.map(k=><g key={k}>
      <path d={`M${x(k)} 214 v6`} stroke={line} strokeWidth="1.6"/>
      <Label x={x(k)} y={249} width={58} tex={angle(k).replace("\\frac","\\dfrac")} color={points.length&&odd(k)||poles.includes(k)?orange:undefined}/>
    </g>)}
  </svg>;
}
export default function PolesPicture({task}:{task:Poles}){
  return <MovingFigure className="poles-picture">
    {reduced=><Graph task={task} reduced={reduced}/>}
  </MovingFigure>;
}
