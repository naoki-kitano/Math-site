"use client";
import {type Angle,type Sector,type Turn,circularPath,polar,sameLength,sector,turn} from "../lib/radians";
import {amber,teal} from "../lib/intersections";
import type {Pair} from "../lib/point-gap";
import {useFigureMotion,useSweep} from "../lib/use-figure-motion";
import {lineEnds} from "./GraphAxes";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const ink="#203b54",grey="#95a9bb";
const dot=([cx,cy]:Pair)=>({cx,cy});
const c:Pair=[93,107],r=75;
const right=polar(c,r,0);
const arc=(a:number)=>circularPath(c,r,a);
const motion=(intro:boolean)=>intro?"m2-geometry-svg angle-picture":undefined;

function Radian({scale,reduce}:{scale:boolean;reduce:boolean}){
  const time=useSweep(reduce,scale?3100:4000);
  const {c,r,start,tip,u,path}=sameLength(time,scale);
  const size=scale&&time===1?"2r":"r";
  return <svg viewBox="0 0 340 220" className={motion(true)} data-time={time} role="img"
    aria-label={scale?"同じ中心角で半径と弧が一緒に2倍になる。":"半径の写しを円周に沿わせる。弧の長さは半径と同じで、中心角は1ラジアン。"}>
    <circle data-disk="" {...dot(c)} r={r} stroke={grey} strokeWidth="1.8" fill="none"/>
    {scale&&<path d={circularPath(c,44,1)} stroke={grey} strokeDasharray="4 3" strokeWidth="2" fill="none"/>}
    {u===1&&<line {...lineEnds([c,tip])} stroke={ink} strokeWidth="1.8"/>}
    <line data-radius="" {...lineEnds([c,start])} stroke={amber} strokeWidth="4"/>
    <path data-rolled="" d={path} stroke={teal} strokeWidth="4.5" fill="none"/>
    <circle {...dot(c)} r="4" fill={ink}/>
    <circle data-end="" {...dot(tip)} r="5" fill={teal}/>
    {(!scale||time===0||time===1)&&<Label x={c[0]+r/2} y={c[1]+19} tex={size} width={46} color={amber}/>}
    {u===1&&(!scale||time===0||time===1)&&
      <Label x={c[0]+r*.9+24} y={c[1]-r*.51-6} tex={size} width={46} color={teal}/>}
    {u===1&&<>
      <path d={circularPath(c,17,1)} stroke={ink} strokeWidth="1.6" fill="none"/>
      <Label x={c[0]+28} y={c[1]-15} width={26} tex="1"/>
    </>}
  </svg>;
}
function Disk({ticks}:{ticks:number}){
  return <>
    <circle data-disk="" {...dot(c)} r={r} fill="none" stroke={grey} strokeWidth="1.8"/>
    {ticks<=24&&Array.from({length:ticks},(_,i)=>{
      const a=2*Math.PI*i/ticks;
      return <line data-mark="" key={i} {...lineEnds([polar(c,r-6,a),polar(c,r+4,a)])} stroke={grey} strokeWidth="1.7"/>;
    })}
    <line {...lineEnds([c,right])} stroke={ink} strokeWidth="2.2"/>
  </>;
}
function Hand({angle,radius,color}:{angle:number;radius:number;color:string}){
  const extra=Math.abs(angle)>2*Math.PI, outer=extra?radius+9:radius;
  const end=angle-(extra?2*Math.PI:0);
  const p=polar(c,outer,end);
  const arrow=(a:number,r:number)=>{
    const tail=a-Math.sign(angle)*10/r;
    if(Math.abs(a)<14/r)return null;
    const points=[polar(c,r-5,tail),polar(c,r,a),polar(c,r+5,tail)];
    return <polygon points={points.join(" ")} fill={color} stroke="none"/>;
  };
  return <g data-turn="" stroke={color} strokeWidth="3">
    <path d={circularPath(c,radius,extra?2*Math.PI:angle)} fill="none" strokeWidth="4"/>
    {arrow(extra?Math.PI:angle*.67,radius)}
    {extra&&<><path d={circularPath(c,outer,end)} fill="none" strokeWidth="4"/>{arrow(end*.67,outer)}</>}
    <line {...lineEnds([c,p])}/>
    <circle {...dot(p)} r="4" fill={color}/>
  </g>;
}
function Bars({unit,tex,y,fraction,color,shown}:{unit:string;tex:string;y:number;fraction:number;color:string;shown:boolean}){
  return <g data-share={unit}>
    <Label x={254} y={y-23} tex={unit} width={135}/>
    <path d={"M193 "+y+"h122"} stroke="#d9e4ec" strokeWidth="9"/>
    <line x1="193" x2={193+122*fraction} y1={y} y2={y} strokeWidth="9" stroke={color}/>
    {shown&&<Label x={254} y={y+25} tex={tex} color={color} width={138}/>}
  </g>;
}
function AngleUnit({task,reduce,intro}:{task:Turn;reduce:boolean;intro:boolean}){
  const {angle,positive,wrap,ticks,toDegrees,original,converted,result}=turn(task);
  const t=useSweep(reduce,wrap?4400:3200);
  const v=t*angle;
  const text=wrap?"二つの角は回転の向きや量が違っても、ちょうど一周の差で同じ方向に重なる。":
    "円を回った割合が同じになるよう、度とラジアンの目盛りが一緒に伸びる。";
  return <svg className={motion(intro)} viewBox="0 0 340 215" role="img" data-time={t} aria-label={text}>
    <Disk ticks={ticks}/>
    {wrap?<><Hand angle={v} radius={r} color={amber}/>
      <Hand angle={t*positive} radius={r-19} color={teal}/>
      <Label x={253} y={47} tex={converted} color={amber} width={143}/>
      <Label x={269} y={107} tex={(angle>0?"-":"+")+(toDegrees?"360^\\circ":"2\\pi")} width={151}/>
      <path d="M201 82v47l-5-7m5 7 5-7" fill="none" stroke={grey} strokeWidth="2"/>
      <Label x={253} y={169} tex={t===1?result:toDegrees?"\\alpha":"\\theta"} color={teal} width={143}/>
    </>:<>
      <Hand angle={v} radius={r} color={teal}/>
      <Bars unit={"360^\\circ"} y={58} color={amber} fraction={v/(2*Math.PI)}
        tex={toDegrees?converted:original} shown={t===1}/>
      <Bars unit={"2\\pi"} y={155} color={teal} fraction={v/(2*Math.PI)}
        tex={toDegrees?original:converted} shown={t===1}/>
    </>}
    <circle {...dot(c)} r="3.5" fill={ink}/>
  </svg>;
}
function Fraction({task,reduce,intro}:{task:Sector;reduce:boolean;intro:boolean}){
  const {angle,area,arc:length,ticks}=sector(task);
  const t=useSweep(reduce,3500);
  const a=t*angle,f=a/(2*Math.PI),size=task.ask!=="arc",lengthBar=task.ask!=="area";
  const text=!lengthBar?"中心角の一周に対する割合と同じだけ、円を塗り、面積の目盛りを伸ばす。":size?"弧が円周に占める割合と、扇形が円の面積に占める割合は同じ。":
     "円周に対して中心角と同じ割合の長さだけ弧をたどる。";
  return <svg className={motion(intro)} viewBox="0 0 340 215" role="img" data-time={t} aria-label={text}>
    {size&&<path data-wedge="" d={arc(a)+"L"+c+"Z"} fill="#c8e2fa"/>}
    <Disk ticks={ticks}/>
    <line data-spoke="" {...lineEnds([c,polar(c,r,a)])} stroke={ink} strokeWidth="2.2"/>
    <path data-arc="" d={arc(a)} stroke={teal} strokeWidth="5" fill="none"/>
    <circle {...dot(c)} r="3.5" fill={ink}/>
    <Label x={132} y={128} tex={task.radius+"\\,\\mathrm{cm}"} width={68}/>
    {lengthBar&&<Bars unit={"2\\pi r"} y={size?58:106} color={teal} fraction={f}
        tex={"\\ell="+length+"\\,\\mathrm{cm}"} shown={t===1}/>}
    {size&&<Bars unit={"\\pi r^2"} y={lengthBar?155:106} color="#245b9a" fraction={f} tex={"S="+area+"\\,\\mathrm{cm}^2"} shown={t===1}/>}
  </svg>;
}
function Drawing({task,reduce,intro=false}:{task:Angle;reduce:boolean;intro?:boolean}){
  return task.kind==="turn"?<AngleUnit task={task} reduce={reduce} intro={intro}/>:
    <Fraction task={task} reduce={reduce} intro={intro}/>;
}
export function AngleExample({stage,reduce}:{stage:number;reduce:boolean}){
  const {system}=useFigureMotion();
  if(stage<2)return <Radian key={stage} scale={stage===1} reduce={reduce||system}/>;
  const task:Angle=stage===2?{kind:"turn",degrees:120,ask:"radians"}:
    stage===3?{kind:"sector",radius:3,given:"degrees",degrees:120,ask:"both"}:
    {kind:"turn",degrees:-90,ask:"degrees-range"};
  return <Drawing key={stage} intro task={task} reduce={reduce||system}/>;
}
export default function AnglePicture({task}:{task:Angle}){
  return <MovingFigure className="angle-picture">
    {reduce=><Drawing task={task} reduce={reduce}/>}
  </MovingFigure>;
}
