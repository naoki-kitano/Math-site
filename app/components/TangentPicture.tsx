"use client";
import {useId} from "react";
import {contactSweep,heightTex,tangentHeight,tangentValue,type TangentTarget} from "../lib/tangent-height";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#153553",level="#975307",live="#007469",first="#255ca3",axis="#788da1";
const w=148,left=12,right=218,top=53,bottom=184,dx=right-left;

// One quadratic Bézier segment traces a quadratic exactly. The control
// height is chosen so the midpoint has the correct function value.
function quadratic(a:number,b:number,x:(u:number)=>number,y:(u:number)=>number){
 const mid=(a+b)/2,control=2*y(mid)-(y(a)+y(b))/2;
 return `M${x(a)} ${y(a)} Q${x(mid)} ${control} ${x(b)} ${y(b)}`;
}

function Contact({target,reduced}:{target:TangentTarget;reduced:boolean}){
 const time=useSweep(reduced,5450),id=useId();
 const {p,q,c}=target,{t,r,span,low,high,saved,roots}=contactSweep(target,time);
 const x=(u:number)=>left+w/2+w*(u-p)/(2*span),u=(t:number)=>x(t)+dx;
 const y=(v:number)=>bottom-(bottom-top)*(v-low)/(high-low);
 const f=(a:number)=>y(a*a+c),h=(a:number)=>y(tangentHeight(target,a));
 const levelY=y(q),height=h(t),begin=p-span,end=p+span;
 const done=time===1,missing=roots.length===0;
 const match=(v:number)=>roots.length===2&&v<p?first:live;
 const color=roots.includes(t)?match(t):live;
 const dots=done&&missing?[p]:saved;
 const name=`指定点は (${p}, ${q})。左の接線が x = ${p} で取る高さを右に写す。`+
   (missing?`最大の高さ ${p*p+c} でも指定点に届かない。`:`高さが一致する接点の横座標は ${roots.join(" と ")}。`);
 function tangent(a:number,stroke:string){
  return <line data-tangent={a} x1={x(begin)} y1={y(tangentValue(target,a,begin))}
   x2={x(end)} y2={y(tangentValue(target,a,end))} stroke={stroke} strokeWidth={2.7}/>;
 }
 return <svg role="img" aria-label={name} viewBox="0 0 378 225" data-time={time} data-contact={t}
   data-height={tangentHeight(target,t)} data-solutions={roots.length} fill="none" strokeLinecap="round">
  <defs><clipPath id={id}><rect x={left} y={top} width={w} height={bottom-top}/></clipPath></defs>
  {[left,right].map((a,i)=>{
    const zero=i?u(0):x(0);
    return <g key={a}>
     <path stroke={axis} strokeWidth={1.2} d={`M${a} ${y(0)} h${w} M${zero} ${top} V${bottom}`}/>
     <Label x={zero} y={41} tex={i?"h":"y"} width={22} color={ink}/>
     <Label x={a+w+3} y={y(0)+16} tex={i?"t":"x"} width={22} color={ink}/>
    </g>;
  })}
  {p!==0&&<path stroke={axis} strokeDasharray="3 4" d={`M${x(p)} ${top} V${bottom}`}/>}
  <path data-level={q} stroke={level} strokeDasharray="5 5" strokeWidth={1.9}
   d={`M${left} ${levelY} H${left+w} M${right} ${levelY} H${right+w}`}/>
  <path d={quadratic(begin,end,x,f)} stroke={ink} strokeWidth={2.5} clipPath={`url(#${id})`}/>
  <path data-trace="" stroke={live} strokeWidth={3} d={quadratic(p-r,t,u,h)}/>
  {!done&&<g>
   <path data-join="" d={`M${x(p)} ${height} H${left+w-6} M${right} ${height} H${u(t)}`} stroke={color} strokeWidth={1.6} strokeDasharray="4 4"/>
   <path d={`M${x(t)} ${f(t)} V${bottom+6}`} stroke={color} strokeWidth={1.5} strokeDasharray="4 4"/>
   <Label x={x(t)} y={205} tex="t" width={22} color={color}/>
  </g>}
  <g clipPath={`url(#${id})`}>
   {dots.map(a=><g key={a}>{tangent(a,missing?axis:match(a))}</g>)}
   {!done&&tangent(t,color)}
  </g>
  {dots.map(a=><g key={a} data-solution={missing?undefined:a}>
    <circle cx={x(a)} cy={f(a)} r={4.7} fill={missing?axis:match(a)} stroke="white" strokeWidth={1}/>
    {done&&<>
      <path stroke={match(a)} strokeDasharray="3 3" d={`M${x(a)} ${f(a)} V${bottom+7}`}/>
      <Label x={x(a)} y={205} tex={String(a)} width={48} color={match(a)}/>
    </>}
    {!missing&&<>
      <path stroke={match(a)} strokeDasharray="3 3" d={`M${u(a)} ${levelY} V${bottom+7}`}/>
      <circle cx={u(a)} cy={levelY} r={5} fill={match(a)} stroke="white" strokeWidth={1.2}/>
      <Label x={u(a)} y={205} tex={String(a)} width={48} color={match(a)}/>
    </>}
  </g>)}
  {!done&&<>
   <circle cx={x(t)} cy={f(t)} r={4.6} fill={color} stroke="white" strokeWidth={1.1}/>
   <circle data-projection="" cx={x(p)} cy={height} r={4} fill={color} stroke="white" strokeWidth={1}/>
   <circle data-reading="" cx={u(t)} cy={height} r={5} fill={color} stroke="white" strokeWidth={1.2}/>
  </>}
  {done&&missing&&<>
   <path stroke={level} strokeWidth={2.25} d={`M${u(p)+8} ${levelY} h14 m-7 0 V${h(p)} m-7 0 h14`}/>
   <circle cx={u(p)} cy={h(p)} r={4.2} fill={live}/>
   <Label x={u(p)} y={205} tex={String(p)} width={48} color={live}/>
  </>}
  <circle data-given="" cx={x(p)} cy={levelY} r={7} fill="none" stroke={level} strokeWidth={3}/>
  <Label x={left+w/2} y={15} width={147} tex={`P(${p},${q})`} color={level}/>
  <Label x={right+w/2} y={15} width={165} tex={"h="+heightTex(target)} color={live}/>
  <Label x={189} y={levelY} width={43} tex={String(q)} color={level}/>
 </svg>;
}
export default function TangentPicture({target}:{target:TangentTarget}){
 return <MovingFigure className="tangent-picture" data-passage="tangent">
  {reduced=><Contact target={target} reduced={reduced}/>}
 </MovingFigure>;
}
