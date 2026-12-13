"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
import {anglePairs,type ScaledAngle} from "../lib/scaled-angle";

const ink="#193858",first="#087664",second="#99550f",axis="#98acbf",guide="#4877a0";
const m=String.raw,cy=98,r=60;
const X=(ox:number,a:number,d=r)=>ox+d*Math.cos(a);
const Y=(a:number,d=r)=>cy-d*Math.sin(a);
function arc(ox:number,a:number,b:number,d=r){
  return `M${X(ox,a,d)} ${Y(a,d)} A${d} ${d} 0 ${Math.abs(b-a)>Math.PI?1:0} ${b>a?0:1} ${X(ox,b,d)} ${Y(b,d)}`;
}
function Disk({ox,caption}:{ox:number;caption:string}){
  return <>
    <circle cx={ox} cy={cy} r={r} fill="none" stroke={axis} strokeWidth="2"/>
    <path d={`M${ox-72} ${cy} h142 M${ox} ${cy-72} v144`} stroke={axis} strokeWidth="1.4"/>
    <Label x={ox+80} y={cy} tex="x" width={26}/>
    <Label x={ox} y={13} tex="y" width={26}/>
    <Label x={ox} y={200} tex={caption} width={86}/>
  </>;
}
function Wedge({ox,lo,hi,t}:{ox:number;lo:number;hi:number;t:number}){
  const a=lo+t*(hi-lo);
  return <g data-wedge="">
    {t>0&&<path d={arc(ox,lo,a)} stroke={first} strokeWidth="5" fill="none"/>}
    {t>0&&t<1&&<line data-ray="" x1={ox} y1={cy} x2={X(ox,a)} y2={Y(a)} stroke={first} strokeWidth="2.5"/>}
    {[lo,hi].map(v=><circle key={v} cx={X(ox,v)} cy={Y(v)} r="5" stroke={first} strokeWidth="2.5" fill="white"/>)}
  </g>;
}
function OnCircle({ox,source,image,i,t}:{ox:number;source:number;image:number;i:number;t:number}){
  const color=i?second:first;
  // Arrows follow the circle. In particular, do not take the shorter arc
  // when the given angle lies in quadrant III or IV.
  const d=45-12*i,back=image-.20*Math.sign(image-source);
  return <g data-position={i}>
    {Math.abs(source-image)>.001&&<>
      <path d={`M${ox} ${cy} L${X(ox,source)} ${Y(source)}`} stroke={axis} strokeDasharray="4 3" strokeWidth="1.8"/>
      <path data-sweep-arc="" d={arc(ox,source,image,d)} stroke={color} strokeWidth="2.3" fill="none"/>
      {Math.abs(source-image)>.3&&<path d={`M${X(ox,back,d-4)} ${Y(back,d-4)} L${X(ox,image,d)} ${Y(image,d)} L${X(ox,back,d+4)} ${Y(back,d+4)}`}
        fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round"/>}
    </>}
    <line data-radius="" x1={ox} y1={cy} x2={X(ox,image)} y2={Y(image)} stroke={color} strokeWidth={t===1?3.2:2.5}/>
    <circle data-tip="" cx={X(ox,image)} cy={Y(image)} r="5.6" fill={color} stroke="white" strokeWidth="1.4"/>
  </g>;
}

function description(task:ScaledAngle):string{
  switch(task.mode){
    case "wedge":return "左の弧の各点に、角を半分にした右の弧の点が対応する。白い丸の両端は含めない。";
    case "value":return "左の二点の"+(task.given==="sin"?"縦":"横")+"の座標が同じ。角を倍にすると、右の二点の横の座標がそろう。";
    case "slope":return "原点の反対側にある同じ傾きの二点は、角を倍にすると同じ点に重なる。";
    case "exists":return "角を倍にした半径が垂直かどうかを右の単位円で確かめる。";
    case "double":return "左の角だけ右の半径をさらに回す。各点の横の座標が余弦、縦の座標が正弦。";
    case "half":return "左の点から右の点まで角を半分に戻す。半角は"+(task.below?"第2":"第1")+"象限。";
  }
}
export function ScaledPlot({task,reduced}:{task:ScaledAngle;reduced:boolean}){
  const t=useSweep(reduced,2650);
  const half=task.mode==="half"||task.mode==="wedge";
  const a=85,b=265;
  const input=anglePairs(task,t);
  return <svg className="scaled-picture" data-time={t} viewBox="0 0 360 238" role="img" aria-label={description(task)}>
    <Disk ox={a} caption={m`\theta`}/>
    <Disk ox={b} caption={half?m`\dfrac{\theta}2`:m`2\theta`}/>
    {task.mode==="wedge"?<>
      <Wedge ox={a} lo={Math.PI*task.lo/180} hi={Math.PI*task.hi/180} t={t}/>
      <Wedge ox={b} lo={Math.PI*task.lo/360} hi={Math.PI*task.hi/360} t={t}/>
    </>:[a,b].map((ox,j)=>{
      const here=input.map(({angle,image})=>j?image:angle);
      const givenX=task.mode==="half"||task.mode==="value"&&task.given==="cos"||task.mode==="double"&&task.given==="cos";
      const one=task.mode==="slope"||task.mode==="exists";
      const markX=j?task.mode!=="half"||task.ask!=="sin":givenX;
      const markY=j?task.mode==="double"||task.mode==="half"&&task.ask!=="cos":!givenX;
      return <g key={ox} data-angle={j?"image":"source"}>
        {!one&&here.map((v,i)=><g key={i} stroke={guide} strokeWidth="1.9" strokeDasharray="4 3">
          {markX&&<line data-project="x" x1={X(ox,v)} y1={Y(v)} x2={X(ox,v)} y2={cy}/>}
          {markY&&<line data-project="y" x1={X(ox,v)} y1={Y(v)} x2={ox} y2={Y(v)}/>}
        </g>)}
        {here.map((v,i)=><OnCircle key={i} i={i} ox={ox} source={input[i].angle} image={v} t={t}/>)}
        {j===1&&t===1&&task.mode==="slope"&&<g data-shared="" transform={`translate(${X(ox,here[0])} ${Y(here[0])})`}>
          <circle r="7.5" fill={second}/>
          <path d="M0 -7.5 A7.5 7.5 0 0 0 0 7.5 Z" fill={first}/>
          <circle r="7.5" stroke="white" strokeWidth="1.5" fill="none"/>
        </g>}
        {!one&&here.map((v,i)=><g key={i} fill={ink}>
          {markX&&<circle data-read="x" cx={X(ox,v)} cy={cy} r="3.8"/>}
          {markY&&<circle data-read="y" cx={ox} cy={Y(v)} r="3.8"/>}
        </g>)}
      </g>;
    })}
  </svg>;
}
export default function ScaledPicture({task}:{task:ScaledAngle}){
  return <MovingFigure className="scaled-picture">{reduced=><ScaledPlot task={task} reduced={reduced}/>}</MovingFigure>;
}
