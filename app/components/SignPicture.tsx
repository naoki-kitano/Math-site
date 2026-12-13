"use client";
import type {Pair} from "../lib/point-gap";
import {constraint,type SignTask} from "../lib/choose-sign";
import {circularPath} from "../lib/radians";
import {lineEnds} from "./GraphAxes";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";

const ink="#223e5c",grey="#8196a9",blue="#28568b",chosen="#006b60";
const o:Pair=[180,114],r=80;
const map=([x,y]:Pair):Pair=>[o[0]+x*r,o[1]-r*y];
function SignDrawing({task,reduced}:{task:SignTask;reduced:boolean}){
  const t=useSweep(reduced,3900);
  const {x,y,candidate,vertical,quadrant,signed,other,start,end,wedge,visible,selected}=constraint(task,t);
  const hit:Pair=[x,y];
  const text=(task.given==="tan"?"傾きが正接と等しい、原点を通る直線":
    vertical?"余弦を横の座標とする縦線":"正弦を縦の座標とする横線")+"と単位円の二つの交点から、第"+quadrant+"象限の点を選ぶ。";
  const point=(position:Pair,answer:string,keep:boolean)=>{
    const color=!selected?ink:keep?chosen:"#657789";
    const [cx,cy]=map(position);
    const left=position[0]<0;
    return <g data-choice={keep?"keep":"other"} key={answer}>
      <circle cx={cx} cy={cy} r={keep&&selected?6:4.7} fill={color} stroke="white" strokeWidth="1.6"/>
      <Label x={left?50:310} y={cy} width={96} tex={(vertical?"y=":"x=")+answer} color={color}/>
    </g>;
  };
  return <svg viewBox="0 0 360 228" data-time={t} role="img" aria-label={text}>
    <path data-sector="" d={circularPath(o,r+6,wedge)+"L"+o+"Z"} fill="#c1ebe1"
      transform={`rotate(${(1-quadrant)*90} ${o[0]} ${o[1]})`}/>
    <circle cx={o[0]} cy={o[1]} r={r} fill="none" stroke={grey} strokeWidth="1.9"/>
    <line x1="61" x2="299" y1={o[1]} y2={o[1]} stroke={grey} strokeWidth="1.6"/>
    <line x1={o[0]} x2={o[0]} y1="11" y2="217" stroke={grey} strokeWidth="1.6"/>
    <Label x={311} y={o[1]} width={24} tex="x"/>
    <Label x={196} y={15} width={22} tex="y"/>
    <line data-constraint="" {...lineEnds([map(start),map(end)])} stroke={blue} strokeWidth="3.2"/>
    {selected&&task.given!=="tan"&&<line data-radius="" {...lineEnds([o,map(hit)])} stroke={chosen} strokeWidth="2.5"/>}
    <circle cx={o[0]} cy={o[1]} r="3.5" fill={ink}/>
    {visible&&<>{point(hit,signed,true)}{point(candidate,other,false)}</>}
  </svg>;
}
export default function SignPicture({task}:{task:SignTask}){
  return <MovingFigure className="sign-picture">
    {reduced=><SignDrawing task={task} reduced={reduced}/>}
  </MovingFigure>;
}
