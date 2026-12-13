"use client";
import {useMemo} from "react";
import {comparisonExamples,contactFrame,contactLabels,type Contact} from "../lib/circle-contact";
import {amber,teal} from "../lib/intersections";
import type {Pair} from "../lib/point-gap";
import {useFigureMotion,useSweep} from "../lib/use-figure-motion";
import {lineEnds} from "./GraphAxes";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#153553";
const at=([cx,cy]:Pair)=>({cx,cy});
function Compare({task,reduce,example=false}:{task:Contact;reduce:boolean;example?:boolean}){
  const time=useSweep(reduce,3300);
  const {C,H,R,A,B,line,corner,count,level}=contactFrame(task,time,example);
  const fixed=useMemo(()=>contactLabels(task,example),[task,example]);
  const half=(B[0]-A[0])/2;
  // Keep H clear of the moving arc as the two intersections merge.
  const footLabelY=example&&count===1?C[1]-R-19:H[1]-19;
  const names=example?[
    {name:"C",x:C[0],y:C[1]+21},
    {name:"H",x:H[0],y:footLabelY},
    ...(half>3?[
      {name:"P",x:B[0]+19,y:B[1]-19},
      {name:"Q",x:A[0]-19,y:A[1]-19}
    ]:[]),
    ...(level<=.56||level>1?[
      {name:"d",x:H[0]-17,y:level>1?(H[1]+C[1])/2:(H[1]+C[1])/2-5}
    ]:[]),
    {name:"r",x:(C[0]+B[0])/2+18,y:(C[1]+B[1])/2+half*.22}
  ]:fixed;
  const text=example&&count===1?"直線が中心から離れると、二つの交点が垂線の足Hに近づき、距離が半径と等しくなったときにHで重なる。":
    example&&count===0?"距離が半径より大きくなると、垂線の足Hにも半径が届かず、交点がなくなる。":
    level===0?"直線が中心Cを通り、直径の両端PとQで交わる。":
    count===2?"垂線の足Hは円の内側。Hを挟む二つの交点PとQに半径が届く。":
    count===1?"直線上で中心Cに最も近い点Hにだけ半径が届き、そこが接点になる。":
    "直線上で中心Cに最も近い点Hにも半径が届かず、交点はない。";
  const coincidence=Math.hypot(A[0]-B[0],A[1]-B[1])<.01;
  return <svg role="img" aria-label={text} className={example?"m2-geometry-svg contact-picture":undefined}
       data-time={time} viewBox="0 0 340 237">
    <circle data-circle="" {...at(C)} r={R} stroke={teal} strokeWidth="3" fill="none"/>
    <line data-line="" {...lineEnds(line)} stroke={ink} strokeWidth="2.5"/>
    {example&&count===1&&footLabelY<H[1]-30&&
      <line x1={H[0]} x2={H[0]} y1={footLabelY+13} y2={H[1]-5} stroke={amber} strokeDasharray="2 4" strokeWidth="1.5"/>}
    {corner.length>0&&<polyline points={corner.join(" ")} fill="none" stroke={ink} strokeWidth="1.6"/>}
    <line data-perpendicular="" {...lineEnds([C,H])} stroke={amber} strokeWidth="4"/>
    <line data-radius="a" {...lineEnds([C,A])} stroke={teal} strokeWidth="2.5"/>
    <line data-radius="b" {...lineEnds([C,B])} stroke={teal} strokeWidth="2.5"/>
    <circle {...at(C)} r="4.5" fill={ink}/>
    {level>0&&<circle {...at(H)} r="4" fill={amber}/>}
    {!coincidence&&<circle {...at(A)} r="5" fill={teal}/>}
    <circle {...at(B)} r="5" fill={teal}/>
    {names.map(({name,x,y})=>(example||time===1||name==="C")&&
      <Label key={name} x={x} y={y} tex={name} width={28}
          color={name==="r"?teal:name==="d"?amber:ink}/>)}
  </svg>;
}
export function ContactExample({stage,reduce}:{stage:number;reduce:boolean}){
  const {system}=useFigureMotion();
  return <Compare key={stage} task={comparisonExamples[stage]} reduce={reduce||system} example/>;
}
export default function ContactPicture({task}:{task:Contact}){
  return <MovingFigure className="contact-picture">
    {reduced=><Compare task={task} reduce={reduced}/>}
  </MovingFigure>;
}
