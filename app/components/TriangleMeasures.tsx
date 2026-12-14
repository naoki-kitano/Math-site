"use client";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel,MovingFigure} from "./MovingFigure";

export type Measures=
 | {mode:"median";n:number;part:boolean}
 | {mode:"height"|"similar";a:number;b:number}
 | {mode:"extension";beyondB:boolean;part?:number};

const teal="#006c74",gold="#94500a",ink="#233e5c";
const clamp=(t:number)=>Math.max(0,Math.min(1,t));

function Median({n,part,t}:{n:number;part:boolean;t:number}){
  // On the median, distinguish a known third (GD) from the whole (AD).
  const start=part?228:36;
  const given=`${part?"GD":"AD"}=${n}`;
  const unit=part?String(n):n%3?`\\frac{${n}}{3}`:String(n/3);
  return <svg viewBox="0 0 360 158" data-time={t} role="img"
    aria-label={`中線 AD は頂点 A から重心 G までが二つ分、G から中点 D までが一つ分。${given}。一つ分の長さは${part?n:n+"を3で割った値"}`}>
    <path data-span d={`M${start} 52V41H324V52`} stroke={ink} strokeWidth={2} fill="none"/>
    <FigureLabel x={(start+324)/2} y={20} tex={given} width={116}/>
    <line x1={36} x2={324} y1={105} y2={105} stroke="#a7b9c5" strokeWidth={3}/>
    {[0,1,2].map(i=>{
      const x=36+i*96,color=i===2?gold:teal;
      const p=part?clamp(2.5*t-(1-i)):clamp(3.45*t-i);
      return <g key={i} data-piece={i}>
        <line x1={part?x+96:x} x2={part?x+96-96*p:x+96*p} y1={105} y2={105} stroke={color} strokeWidth={5}/>
        <g opacity={clamp((p-.6)*3)}>
          <FigureLabel x={x+48} y={70} tex={unit} width={78} color={color}/>
        </g>
      </g>;
    })}
    <path d="M132 96v18" stroke={ink} strokeWidth={2.5} opacity={clamp((t-.18)*8)}/>
    {([["A",36],["G",228],["D",324]] as const).map(([name,x])=><g key={name}>
      <circle cx={x} cy={105} r={4.5} fill={ink}/>
      <FigureLabel x={x} y={131} tex={name}/>
    </g>)}
  </svg>;
}

function Height({a,b,t}:{a:number;b:number;t:number}){
  const d=31+298*a/(a+b);
  const vertical=clamp(t*2.8),left=clamp(t*3-.9),right=clamp(t*3-1.9);
  return <svg viewBox="0 0 360 237" role="img" data-time={t}
    aria-label={`底辺 BD と DC の比は ${a} 対 ${b}。A から直線 BC に下ろす垂線 AH は二つの三角形に共通。`}>
    <path d={`M31 154L221 26L${d} 154Z`} fill="#d6f1ef" opacity={left}/>
    <path d={`M${d} 154L221 26L329 154Z`} fill="#f8e6c9" opacity={right}/>
    <path d={`M31 154L221 26L329 154ZM221 26L${d} 154`} stroke={ink} strokeWidth="2" fill="none"/>
    <line data-height x1={221} x2={221} y1={26} y2={26+128*vertical} stroke={ink} strokeWidth="2.5" strokeDasharray="6 4"/>
    <g opacity={clamp((vertical-.85)*8)}>
      <path d="M221 141h13v13" stroke={ink} strokeWidth={2} fill="none"/>
      <FigureLabel x={241} y={102} tex="h"/>
      <FigureLabel x={221} y={174} tex="H"/>
    </g>
    <line data-base="BD" x1={31} x2={31+(d-31)*left} y1={154} y2={154} stroke={teal} strokeWidth={5}/>
    <line data-base="DC" x1={d} x2={d+(329-d)*right} y1={154} y2={154} stroke={gold} strokeWidth={5}/>
    {([["B",31],["D",d],["C",329]] as const).map(([name,x])=><g key={name}>
      <circle r="3.5" cx={x} cy="154" fill={ink}/><FigureLabel x={x} y={174} tex={name}/>
    </g>)}
    <FigureLabel x={221} y={12} tex="A"/>
    <FigureLabel x={180} y={213} width={270}
      tex={`\\textcolor{${teal}}{BD}:\\textcolor{${gold}}{DC}=\\textcolor{${teal}}{${a}}:\\textcolor{${gold}}{${b}}`}/>
  </svg>;
}

function Similar({a,b,t}:{a:number;b:number;t:number}){
  // Build a second copy at the same scale. The side labels only apply
  // after the copy has reached its target size.
  const scale=clamp((t-.08)/.74);
  return <svg viewBox="0 0 360 198" data-time={t} role="img"
    aria-label={`相似な三角形の底辺が ${a} 対 ${b} なら、高さも ${a} 対 ${b}。`}>
    {[a,b].map((n,i)=>{
      const x=i?211:52;
      const p=(i?a+(b-a)*scale:a)/b;
      const w=132*p,h=126*p,label=n===1?"":String(n);
      return <g key={i} data-similar={i}>
        <path d={`M${x} 154v-${h}l${w} ${h}Z`} stroke={ink} strokeWidth={2} fill="#ecf3f9"/>
        <path d={`M${x} 144h10v10`} stroke={ink} strokeWidth={1.7} fill="none"/>
        <line data-length="h" x1={x} x2={x} y1={154-h} y2={154} stroke={teal} strokeWidth={4}/>
        <line data-length="x" x1={x} x2={x+w} y1={154} y2={154} stroke={gold} strokeWidth={4}/>
        <g data-dimensions opacity={i?clamp((t-.82)*8):1}>
          <FigureLabel x={x-24} y={154-h/2} tex={label+"h"} width={45} color={teal}/>
          <FigureLabel x={x+w/2} y={176} tex={label+"x"} width={57} color={gold}/>
        </g>
      </g>;
    })}
  </svg>;
}

function Extension({beyondB,part,t}:{beyondB:boolean;part?:number;t:number}){
  // Test the proposed ratio against the order of points. A wrong ratio
  // cannot determine the position of F.
  const points=beyondB?["A","B","F"]:["F","A","B"];
  const p=clamp(2.4*t),q=clamp(2.4*t-1.15);
  const length=part===undefined?94:part*272;
  const [a,b]=beyondB?[316,316-length]:[44,44+length];
  return <svg viewBox="0 0 360 168" data-time={t} role="img"
    aria-label={beyondB?"A、B、F の順。AF の一部が BF。":"F、A、B の順。FB の一部が FA。"}>
    <line x1="44" x2="316" y1="80" y2="80" stroke="#7188a2" strokeWidth={2}/>
    <path d={`M${b} 40v86M${a} 40v86`} stroke="#8797a6" strokeDasharray="4 4" fill="none"/>
    <line data-span="whole" x1={a} x2={a+(360-2*a)*p} y1={40} y2={40} stroke={teal} strokeWidth={5}/>
    <line data-span="part" x1={a} x2={a+(b-a)*q} y1={126} y2={126} stroke={gold} strokeWidth={5}/>
    <FigureLabel x={180} y={19} tex={beyondB?"AF":"FB"} color={teal}/>
    <FigureLabel x={(a+b)/2} y={146} tex={beyondB?"FB":"AF"} color={gold}/>
    {points.map((name,i)=>{
      const x=[44,b,316][i];
      return <g key={name}>
        <circle cx={x} cy={80} r="4" fill={ink}/>
        <FigureLabel x={i===0?23:i===2?337:x+(beyondB?-17:17)} y={i===1?103:81} tex={name} width={31}/>
      </g>;
    })}
  </svg>;
}

function Measure({task,reduced}:{task:Measures;reduced:boolean}){
  const t=useSweep(reduced,2300);
  switch(task.mode){
    case "median":return <Median {...task} t={t}/>;
    case "extension":return <Extension {...task} t={t}/>;
    case "height":return <Height {...task} t={t}/>;
    case "similar":return <Similar {...task} t={t}/>;
  }
}
export default function TriangleMeasures({task}:{task:Measures}){
  return <MovingFigure className="triangle-measures">{reduced=><Measure task={task} reduced={reduced}/>}</MovingFigure>;
}
