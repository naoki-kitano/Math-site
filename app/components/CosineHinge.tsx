"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";

export type HingeTask={mode:"acute"|"obtuse"|"sign"|"angle"};
const ink="#193653",angle="#936114",opposite="#176c82",grey="#8399ae";
const models={
  acute:{b:2,c:4,cos:.5,label:"a",degrees:60},
  obtuse:{b:2,c:4,cos:-.5,label:"a",degrees:120},
  sign:{b:4,c:5,cos:(4**2+5**2-4**2)/(2*4*5),label:"4",degrees:0},
  angle:{b:1,c:1,cos:(1+1-3)/2,label:"\\sqrt3",degrees:0},
};
function Hinge({mode,reduced}:HingeTask&{reduced:boolean}){
  const t=useSweep(reduced,3200);
  const {b,c,cos,label,degrees}=models[mode];
  const s=(c===1?145:188)/c;
  const ax=121,y=192,bx=ax+c*s;
  // Start with a right angle. Preserve both arms, so the comparison is
  // between the opposite side and the hypotenuse with these same legs.
  const a=Math.PI/2+(Math.acos(cos)-Math.PI/2)*t;
  const dx=b*s*Math.cos(a),dy=b*s*Math.sin(a),x=ax+dx,v=y-dy;
  const d=Math.hypot(bx-x,dy);
  const side=cos>0?1:-1;
  const aName=degrees&&t===1?`A\\;(${degrees}^\\circ)`:"A";
  const desc=`角 A の両側の長さを ${b}、${c} に固定。直角から${cos>0?"狭めると向かいの辺は短くなる":"広げると向かいの辺は長くなる"}。`;
  return <svg viewBox="0 0 360 244" role="img" data-time={t} aria-label={desc}>
    <path d={`M${ax} ${y}V${y-b*s}L${bx} ${y}`} fill="none" stroke={grey} strokeDasharray="5 5" strokeWidth="2" data-reference=""/>
    <path d={`M${ax} ${y-14}h14v14`} fill="none" stroke={grey} strokeWidth="2"/>
    <path d={`M${ax} ${y}L${x} ${v}L${bx} ${y}Z`} fill={opposite} fillOpacity=".05"/>
    <path d={`M${ax+27} ${y}A27 27 0 0 0 ${ax+27*Math.cos(a)} ${y-27*Math.sin(a)}`} stroke={angle} strokeWidth="3" fill="none"/>
    <line data-b="" x1={ax} x2={x} y1={y} y2={v} stroke={ink} strokeWidth="3"/>
    <line data-c="" x1={ax} x2={bx} y1={y} y2={y} stroke={ink} strokeWidth="3"/>
    <line data-a="" x1={bx} x2={x} y1={y} y2={v} stroke={opposite} strokeWidth="4.7"/>
    <Label x={ax-21} y={y+23} tex={aName} color={angle} width={128}/>
    <Label x={bx+19} y={y+12} tex="B" color={ink}/>
    <Label x={x} y={v-21} tex="C" color={ink}/>
    {t>.62&&<Label x={ax-14*side} y={y-b*s-19} tex="C_0" color="#586f85"/>}
    <Label x={(ax+bx)/2} y={y+23} tex={String(c)} color={ink}/>
    <Label x={(ax+x)/2+23*side*Math.sin(a)} y={y-dy/2+23*side*Math.cos(a)} tex={String(b)} color={ink}/>
    <Label x={(x+bx)/2+21*side*dy/d} y={y-dy/2-21*side*(bx-x)/d}
      tex={t===1?label:"a"} color={opposite} width={61}/>
  </svg>;
}
export default function CosineHinge({task}:{task:HingeTask}){
  return <MovingFigure className="cosine-hinge">{reduced=><Hinge mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
