"use client";
import {useId} from "react";
import type {DerivativeRead} from "../content/derivative-read";
import {slopeAt,valueAt} from "../lib/polynomial-variation";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const teal="#176c82",ochre="#936114",ink="#142e49";
const X=(x:number)=>194+49*x,Y=(h:number)=>99-12*h,D=(s:number)=>205-12*s;
const smooth=(u:number)=>(1-Math.cos(Math.PI*Math.max(0,Math.min(u,1))))/2;
const edge=2.2;
function Paired({task,reduced}:{task:DerivativeRead;reduced:boolean}){
  const clip=useId();
  const {curve,at,mode}=task;
  const t=useSweep(reduced,mode==="trace"?5200:3600);
  const shift=mode==="translate";
  const stationary=-curve[2]/2;
  // Pause at the horizontal tangent. The slope point passes through zero
  // at the same abscissa, even if the value of the function is nonzero.
  const u=shift?at:-2+(stationary+2)*smooth(t/.34)+(at-stationary)*smooth((t-.49)/.45);
  const offset=shift?curve[3]*(1-smooth((t-.1)/.8)):0;
  const f=(v:number)=>valueAt(curve,v)-offset;
  const slope=slopeAt(curve,u);
  const span=37/Math.hypot(49,12*slope);
  const tangent=(delta:number)=>({
    x1:X(u-span),x2:X(u+span),y1:Y(f(u)-span*slope-delta),y2:Y(f(u)+span*slope-delta)
  });
  const parabola=(delta:number)=>{
    const lo=f(-edge)-delta,hi=f(edge)-delta;
    const mid=lo+slopeAt(curve,-edge)*edge;
    return `M${X(-edge)} ${Y(lo)}Q${X(0)} ${Y(mid)} ${X(edge)} ${Y(hi)}`;
  };
  const label=shift?`上の放物線を上に${curve[3]}動かしても、x=${at}の接線の傾きは${slope}のまま。下の導関数のグラフも変わらない。`:
    `上の接線が水平になるとき、下の点は横軸上。x=${at}の接線の傾き${slopeAt(curve,at)}が導関数の高さになる。`;
  const stop=t===1||t===0||!shift&&t>=.34&&t<=.49;
  return <svg viewBox="0 0 340 260" role="img" aria-label={label} data-time={t}>
    <defs><clipPath id={clip}><rect x="83" y="5" width="223" height="111"/></clipPath></defs>
    <path d={`M83 99H306 M194 6V116 M83 205H306 M194 132V252`} stroke="#869bac" strokeWidth="1.25"/>
    {[Y(0),D(0)].map(y=><Label key={y} x={323} y={y} tex="x" width={30}/>)}
    {shift&&t<1?<g data-changing-height=""><Label x={40} y={39} words="高さ" width={78} color={teal}/></g>:
      <Label x={40} y={39} tex="f(x)" width={78} color={teal}/>}
    <Label x={40} y={185} tex="f'(x)" width={78} color={ochre}/>
    {stop&&<Label x={40} y={68} tex={(shift&&t<1?"":"=")+f(u)} width={78} color={teal}/>}
    {(stop||shift)&&<>
      <Label x={40} y={214} tex={"="+slope} width={78} color={ochre}/>
      <Label x={41} y={124} tex={"x="+u} width={80}/>
    </>}
    <g clipPath={`url(#${clip})`}>
      {shift&&<>
        <path d={parabola(curve[3]-offset)} fill="none" stroke="#8299aa" strokeWidth="1.5" strokeDasharray="5 4"/>
        <line {...tangent(curve[3]-offset)} stroke={ochre} strokeWidth="1.5" strokeDasharray="4 4"/>
      </>}
      <path data-parabola="" d={parabola(0)} fill="none" stroke={teal} strokeWidth="2.5"/>
      <line data-tangent="" {...tangent(0)} stroke={ochre} strokeWidth="3.4"/>
    </g>
    <line data-match="" x1={X(u)} y1={Y(f(u))} x2={X(u)} y2={D(slope)} stroke={ink} strokeDasharray="4 4" strokeWidth="1.5"/>
    <line data-trace="" x1={X(shift?-edge:-2)} y1={D(slopeAt(curve,shift?-edge:-2))}
      x2={X(shift?edge:u)} y2={D(shift?slopeAt(curve,edge):slope)} stroke={ochre} strokeWidth="3"/>
    <circle data-value="" cx={X(u)} cy={Y(f(u))} fill={teal} r="5" stroke="white" strokeWidth="1.2"/>
    <circle data-slope="" cx={X(u)} cy={D(slope)} fill={ochre} r="5"/>
  </svg>;
}

export default function SlopeGraph({task}:{task:DerivativeRead}){
  return <MovingFigure className="rate-picture" data-passage="slope-graph">
    {reduced=><Paired task={task} reduced={reduced}/>}
  </MovingFigure>;
}
