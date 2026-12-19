import {FigureLabel as Label} from "./MovingFigure";
import {offset,type Point} from "../lib/chapter-geometry";

const ink="#183452";
export function edge(P:Point,Q:Point,color=ink,width=2.6){
  return <line x1={P[0]} y1={P[1]} x2={Q[0]} y2={Q[1]} stroke={color} strokeWidth={width}/>;
}
export function arc(O:Point,r:number,start:number,size:number){
  return `M${offset(O,r,start)}A${r} ${r} 0 ${size>180?1:0} 0 ${offset(O,r,start+size)}`;
}
export function wedge(P:Point,r:number,start:number,size:number,color:string){
  return <g>
    <path d={arc(P,r,start,size)+`L${P}Z`} fill={color} opacity=".13"/>
    <path d={arc(P,r,start,size)} stroke={color} strokeWidth={2.7} fill="none"/>
  </g>;
}
export function dot(P:Point,tex:string,x:number,y:number,opacity=1){
  return <g><circle cx={P[0]} cy={P[1]} r={3.5} fill={ink}/>
    <g opacity={opacity}><Label x={P[0]+x} y={P[1]+y} tex={tex} width={32} color={ink}/></g></g>;
}
export function degrees(P:Point,y:number,n:number,color:string){
  return <Label x={P[0]} y={P[1]+y} tex={`${n}^\\circ`} color={color} width={60}/>;
}
