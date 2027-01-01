"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
import {plane,type Curve} from "../lib/quadratic-plot";

export type QuadraticTest=Curve&{mode:"zeros"|"le"|"lt"|"gt"};
const ink="#183452",chosen="#176c82",guide="#92a7b9",cursor="#97590d";

function Region({task,reduced}:{task:QuadraticTest;reduced:boolean}){
  const {a,h,k,mode}=task;
  const t=useSweep(reduced,3850);
  const square=-k/a,up=a>0,zeros=mode==="zeros";
  const roots=square<0?[]:square===0?[h]:[h-Math.sqrt(square),h+Math.sqrt(square)];
  const included=zeros||mode==="le";
  const span=square>0?3.14:square===0?2.56:2.14;
  const cx=square>0?171:square===0?200:168,cy=square>0?(up?114:100):up?168:46;
  const sx=square<0?62:46,sy=square>0?14:square===0?20:27;
  const X=(x:number)=>cx+sx*(x-h),Y=(y:number)=>cy-sy*y;
  const {arc,f}=plane(task,X,Y);
  const start=h-span,end=h+span,at=h+(2*t-1)*span;
  const stops=[start,...roots,end];
  const label=projectionLabel(task,roots);
  const accepted=(x:number)=>mode==="gt"?f(x)>0:f(x)<0;
  return <svg data-time={t} viewBox="0 0 360 214" role="img" aria-label={label}>
    <path d={`M12 ${cy}H349M${X(0)} 11V201`} stroke={guide} strokeWidth="1.6"/>
    <Label x={335} y={cy+(up?21:-21)} tex="x" color={ink}/>
    <Label x={X(0)+(!up&&h<0?-19:19)} y={16} tex="y" color={ink}/>
    <Label x={X(0)-21} y={cy+(up&&square>=0?-20:20)} tex="O" color={ink}/>
    <path data-curve="" d={arc(start,end)} stroke={zeros?ink:guide} strokeWidth="2.6" fill="none"/>
    {!zeros&&stops.slice(1).map((right,i)=>{
      const left=stops[i],u=Math.min(at,right);
      if(u<=left||!accepted((left+right)/2))return null;
      const leading=i===0,trailing=i===stops.length-2&&t===1;
      return <g key={left} data-chosen={i} stroke={chosen} fill="none">
        <path data-piece="" d={arc(left,u)} strokeWidth="4.5"/>
        <line data-projection="" x1={X(left)} x2={X(u)} y1={cy} y2={cy} strokeWidth="5"/>
        {leading&&<path d={`M${X(left)+9} ${cy-7}l-9 7l9 7`} strokeWidth="3"/>}
        {trailing&&<path d={`M${X(right)-9} ${cy-7}l9 7l-9 7`} strokeWidth="3"/>}
      </g>;
    })}
    {t<1&&<>
      <line data-vertical="" x1={X(at)} x2={X(at)} y1={cy} y2={Y(f(at))} stroke={cursor} strokeDasharray="4 4" strokeWidth="2.4"/>
      <circle cx={X(at)} cy={Y(f(at))} r="5.7" fill={cursor}/>
    </>}
    {roots.map(x=>{
      const shown=x<=at,position=up?195:18;
      return <g key={x} opacity={shown?1:0} data-root={x}>
        <line x1={X(x)} x2={X(x)} y1={cy} y2={position+(up?-14:14)} stroke={guide} strokeWidth="1.5" strokeDasharray="4 4"/>
        <circle cx={X(x)} cy={cy} r="6.5" fill={included?chosen:"#fff"} stroke={chosen} strokeWidth="3"/>
        <Label x={X(x)} y={position} tex={String(x)} color={chosen}/>
      </g>;
    })}
    {square<0&&<g opacity={t===1?1:0}>
      <path d={`M${cx} ${cy}V${Y(k)}H${X(0)}`} fill="none" stroke={guide} strokeWidth="1.7" strokeDasharray="4 3"/>
      <circle cx={cx} cy={Y(k)} r="5.4" fill={chosen}/>
      <Label x={cx} y={195} tex={String(h)} color={ink}/>
      <Label x={X(0)+21} y={Y(k)} tex={String(k)} color={ink}/>
    </g>}
  </svg>;
}
function projectionLabel({mode,h,k}:QuadraticTest,roots:number[]){
  if(mode==="zeros")return `高さが 0 になる横座標は ${roots.join("、")}。`;
  if(!roots.length)return `頂点 (${h},${k}) が横軸より上にあり、すべての横座標で高さが正。`;
  return `曲線が横軸より${mode==="gt"?"上":"下"}にある部分を横軸に写す。境界 ${roots.join("、")} は${mode==="le"?"含む":"含まない"}。`;
}

export default function QuadraticRegion({task}:{task:QuadraticTest}){
  return <MovingFigure className="quadratic-region">{reduced=><Region task={task} reduced={reduced}/>}</MovingFigure>;
}
