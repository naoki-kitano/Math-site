"use client";
import {useId} from "react";
import {rateValues,runColor,riseColor,type RateTask} from "../content/rate";
import {valueAt,slopeAt} from "../lib/polynomial-variation";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const unit=(v:number)=>Math.min(1,Math.max(0,v));
const ink="#152e4d",pencil="#668193";
const coord=(x:number,y:number)=>`(${x},${y})`;
const signed=(n:number)=>n>0?"+"+n:String(n);

function Graph({task,reduced}:{task:RateTask;reduced:boolean}){
  const id=useId();
  const data=rateValues(task);
  const {at,start}=data;
  const t=useSweep(reduced,data.mode==="average"?3300:4600);
  const f=(u:number)=>valueAt(task.curve,u);
  const scaleX=data.mode==="average"?157/data.run:95;
  const scaleY=data.mode==="average"?150/Math.max(start,data.finish):27;
  const x=(u:number)=>(data.mode==="average"?88:170)+scaleX*(u-at);
  const y=(v:number)=>data.mode==="average"?195-scaleY*v:142-scaleY*(v-start);
  const left=at+(12-x(at))/scaleX,right=at+(310-x(at))/scaleX;
  // The control point is the intersection of the two endpoint tangents.
  const control=f(left)+slopeAt(task.curve,left)*(right-left)/2;
  const curve=`M12 ${y(f(left))}Q161 ${y(control)} 310 ${y(f(right))}`;
  const label=data.mode==="average"?
    `${coord(at,start)}から${coord(data.end,data.finish)}へ、横の変化量は${data.run}、縦は${data.rise}。両端を結ぶ直線の傾きは${data.mean}。`:
    `${coord(at,start)}を固定し、左からは傾き${data.slope-1}、右からは傾き${data.slope+1}の割線を使う。両方とも傾き${data.slope}の接線に近づく。`;
  const p=unit((t-.11)/.78);
  const distance=(1+Math.cos(Math.PI*p))/2;
  const run=unit((t-.02)/.34),rise=unit((t-.36)/.34),line=unit((t-.7)/.3);
  const startX=x(at),startY=y(start);
  const turn=data.mode==="average"?Math.sign(data.rise):0;
  function secant(slope:number){
    return {x1:x(left),y1:y(start+slope*(left-at)),x2:x(right),y2:y(start+slope*(right-at))};
  }
  return <svg role="img" aria-label={label} data-time={t}
    viewBox={data.mode==="average"?"0 0 340 218":"0 0 340 276"}>
    <defs><clipPath id={id}><rect x="12" y="8" width="298" height="203"/></clipPath></defs>
    <path d={`M12 ${y(0)}H310 M${x(0)} 8V211`} stroke={pencil} strokeWidth="1.25"/>
    <Label x={322} y={y(0)} tex="x" width={30}/>
    <Label x={x(0)+17} y={17} tex="y" width={30}/>
    <path d={curve} fill="none" stroke={pencil} strokeWidth="2.5" clipPath={`url(#${id})`}/>
    {data.mode==="average"?<>
      <g strokeWidth="3" stroke={runColor} fill={runColor}>
        <line data-run="" x1={startX} y1={startY} x2={startX+157*run} y2={startY}/>
        {run===1&&<path d={`M245 ${startY}l-10 -5v10z`} stroke="none"/>}
      </g>
      <g strokeWidth="3" stroke={riseColor} fill={riseColor}>
        <line data-rise="" x1={245} y1={startY} x2={245} y2={startY-scaleY*data.rise*rise}/>
        {rise===1&&<path d={`M245 ${y(data.finish)+turn*5}l-5 ${turn*10}h10z`} stroke="none"/>}
      </g>
      <line x1={startX} y1={startY} x2={startX+157*line} y2={startY-scaleY*data.rise*line}
        data-chord="" stroke={ink} strokeWidth="3"/>
      {run===1&&<Label x={at>0?195:turn===1?164:141} y={startY-(turn===1?31:22)} tex={signed(data.run)} color={runColor} width={60}/>}
      {rise===1&&<Label x={turn===1?278:222} y={(startY+y(data.finish))/2} tex={signed(data.rise)} color={riseColor} width={58}/>}
      <Label x={at>0?57:42} y={at>0?startY-32:startY+2} tex={coord(at,start)} width={84}/>
      <Label x={293} y={y(data.finish)+5} tex={coord(data.end,data.finish)} width={84}/>
      <circle cx={x(data.end)} cy={y(data.finish)} r="5" fill={ink}/>
    </>:<>
      {[-1,1].map(side=>{
        const h=side*distance,color=side<0?runColor:riseColor;
        const column=side<0?116:254;
        return <g key={side} data-side={side}>
          <g clipPath={`url(#${id})`}>
            <line {...secant(data.slope+side)} stroke={color} strokeWidth="1.6" strokeDasharray="6 4"/>
            <circle cx={x(at+side)} cy={y(f(at+side))} r="4" stroke="white" fill={color}/>
            {distance>0&&<>
              <line data-chord="" {...secant(data.slope+h)} strokeWidth="2.6" stroke={color}/>
              <circle data-moving-point="" cx={x(at+h)} cy={y(f(at+h))} r="5" fill={color}/>
            </>}
          </g>
          <Label x={column} y={231} width={134} color={color} tex={String.raw`${side}\to 0`}/>
          <Label x={column} y={259} width={134} color={color} tex={String.raw`${data.slope+side}\to ${data.slope}`}/>
        </g>;
      })}
      {!distance&&<line data-tangent="" {...secant(data.slope)} strokeWidth="3" stroke={ink} clipPath={`url(#${id})`}/>}
      <line x1={startX-Math.sign(data.slope)*26} y1={120} x2={startX} y2={startY} stroke={pencil} strokeWidth="1"/>
      <Label x={startX-Math.sign(data.slope)*48} y={100} tex={coord(at,start)} width={86}/>
      <Label x={28} y={231} tex="h"/>
      <Label x={28} y={259} words="傾き" width={56}/>
    </>}
    <circle data-anchor="" cx={startX} cy={startY} r="5" fill={ink}/>
  </svg>;
}

export default function RatePicture({task}:{task:RateTask}){
  return <MovingFigure className="rate-picture" data-passage="rate">
    {reduced=><Graph task={task} reduced={reduced}/>}
  </MovingFigure>;
}
