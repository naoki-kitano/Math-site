"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
import {circleSolutions,repeatedSolutions,solutionProgress,sweepAngle,type SolutionStage} from "../lib/trig-equation";
import {specialPoint} from "../lib/trig-point";
import {circularPath} from "../lib/radians";
import type {Pair} from "../lib/point-gap";
const blue="#115c85",gold="#924600",teal="#00745f",axis="#8598ad",ink="#253e59";
const m=String.raw;
const large=(tex:string)=>tex.replace("\\frac","\\dfrac");
const hue=(i:number)=>i?gold:blue;
const O:Pair=[180,102],r=76;
const X=(x:number)=>O[0]+r*x;
const Y=(y:number)=>O[1]-r*y;
const toRail=(angle:number)=>33+284*angle/360;

function CircleStage({task,reduced}:{task:Extract<SolutionStage,{show:"circle"}>;reduced:boolean}){
  const t=useSweep(reduced,4300);
  const {angles,coordinate:k,direct,line}=circleSolutions(task.cut);
  const {fn}=task.cut;
  const deg=sweepAngle(angles,t),alpha=deg*Math.PI/180;
  const dx=X(Math.cos(alpha)),dy=Y(Math.sin(alpha)),cursor=toRail(deg);
  const cos=fn==="cos",sin=fn==="sin";
  const run=(r+12)/Math.hypot(1,k);
  const cut=cos?`M${X(k)} 14 V190`:sin?`M103 ${Y(k)} H268`:
    `M${O[0]-run} ${O[1]+run*k} L${O[0]+run} ${O[1]-run*k}`;
  const note=(cos?"縦線":sin?"横線":"原点を通る直線")+"と単位円との交点を反時計回りにたどり、各点の角を下の数直線に並べる。右端は含まない。";
  return <svg viewBox="0 0 360 272" role="img" aria-label={note} data-time={t}>
    <path d="M82 102 H278 M180 10 V191" fill="none" stroke={axis} strokeWidth="1.6"/>
    <circle cx={O[0]} cy={O[1]} r={r} fill="none" stroke={axis} strokeWidth="2"/>
    <Label x={295} y={102} width={25} tex="x"/>
    <Label x={207} y={13} width={23} tex="y"/>
    <path d={cut} data-condition="" stroke={teal} strokeWidth="2.6" fill="none"/>
    <Label x={sin?52:cos?55:64} y={sin?Y(k):33} width={sin?102:cos?106:126} tex={line} color={teal}/>
    <path d={circularPath(O,r,alpha)} fill="none" stroke={ink} strokeWidth="2.2"/>
    {t<1&&<line x1={O[0]} y1={O[1]} x2={dx} y2={dy} stroke={teal} strokeWidth="2"/>}
    <line x1="33" x2="317" y1="211" y2="211" stroke={axis} strokeWidth="2"/>
    <line x1="33" x2={cursor} y1="211" y2="211" stroke={ink} strokeWidth="2.6"/>
    <circle cx="33" cy="211" r="3.8" fill={ink}/>
    <circle cx="317" cy="211" r="4.6" fill="white" stroke={ink} strokeWidth="1.9"/>
    {!angles.includes(0)&&<Label x={33} y={sin&&k<0?242:189} tex="0"/>}
    <Label x={317} y={189} tex={m`2\pi`} width={55}/>
    <Label x={345} y={211} tex={task.variable==="u"?"u":m`\theta`} width={25}/>
    {t<1&&<>
      <circle data-current="" cx={dx} cy={dy} r="5" fill={teal}/>
      <circle data-reading="" cx={cursor} cy="211" r="5" fill={teal}/>
    </>}
    {angles.map((a,i)=>{
      const {x,y}=specialPoint(a),arrived=deg>=a;
      const color=hue(i);
      return <g key={a} data-hit={a} opacity={arrived?1:0}>
        <line x1={O[0]} y1={O[1]} x2={X(x)} y2={Y(y)} stroke={color} strokeDasharray="5 4" strokeWidth="1.8"/>
        <circle cx={X(x)} cy={Y(y)} r="6" stroke="white" strokeWidth="1.5" fill={color}/>
        <circle cx={toRail(a)} cy="211" r="5.8" stroke="white" strokeWidth="1.4" fill={color}/>
        <Label x={toRail(a)} y={245} width={53} tex={large(direct[i])} color={color}/>
      </g>;
    })}
  </svg>;
}
const top=62,bottom=176;
function Restore({task,reduced}:{task:Extract<SolutionStage,{show:"lines"}>;reduced:boolean}){
  const {cut}=task;
  const two=cut.turns===2,t=useSweep(reduced,two?4500:3200);
  const {points,end,limit,first}=repeatedSolutions(cut);
  const progress=solutionProgress(cut,t);
  const x=(a:number)=>40+282*a/(360*cut.turns);
  return <svg viewBox="0 0 360 242" data-time={t} role="img"
    aria-label={(two?"一周目の解に一周を足して二周目の解を作る。":"")+"上の各角を "+cut.scale+" で割ると、下の同じ位置に元の角が対応する。"}>
    {[top,bottom].map((y,i)=><g key={y}>
      <line x1="40" x2="322" y1={y} y2={y} stroke={axis} strokeWidth="1.8"/>
      <circle cx="40" cy={y} r="3.8" fill={ink}/>
      <circle cx="322" cy={y} r="4.6" fill="white" stroke={ink} strokeWidth="1.9"/>
      <Label x={14} y={y} tex={i?m`\theta`:"u"} width={24}/>
      <Label x={24} y={y+(i?-23:23)} tex="0" width={27}/>
      <Label x={334} width={50} y={y+(i?-30:30)} tex={i?limit:end}/>
      {two&&<path d={`M181 ${y-5} v10`} stroke={axis} strokeWidth="2"/>}
    </g>)}
    {two&&<path d="M181 86 V162" stroke={axis} strokeDasharray="3 4" strokeWidth="1.4"/>}
    {points.map(({a,u,theta},i)=>{
      const {position,drop,second}=progress[i];
      const color=hue(i%first.length),arrived=position===a,station=x(position);
      const drift=second&&!arrived?24*Math.sin(Math.PI*(position-(a-360))/360):0;
      const down=top+drift+(bottom-top)*drop;
      return <g key={a} data-solution={a}>
        {second&&t>0&&!arrived&&<path d={`M${x(a-360)} ${top} L${station} ${top+drift}`}
          stroke={color} strokeWidth="2.6" fill="none"/>}
        <circle data-from="" cx={station} cy={top+drift} r="5" fill={color}/>
        <g opacity={arrived?1:0}>
          <Label x={x(a)} y={27} tex={large(u)} width={55} color={color}/>
        </g>
        <line x1={station} x2={station} y1={top+drift} y2={down} stroke={color} strokeDasharray="5 3" strokeWidth="1.8"/>
        <circle data-to="" cx={station} cy={down} r="5" fill={color}/>
        <g opacity={drop===1?1:0}>
          <Label x={x(a)} y={212} tex={large(theta)} width={56} color={color}/>
        </g>
      </g>;
    })}
    <Label x={23} y={119} tex={m`\div ${cut.scale}`} width={46}/>
  </svg>;
}
export default function SolutionsPicture({task}:{task:SolutionStage}){
  return <MovingFigure className="solutions-picture">{reduced=>task.show==="circle"?
    <CircleStage task={task} reduced={reduced}/>:<Restore task={task} reduced={reduced}/>}
  </MovingFigure>;
}
