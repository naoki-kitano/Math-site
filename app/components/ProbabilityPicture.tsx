"use client";
import {memo,useId} from "react";
import {areaParts,type CurveArea,type ProbabilityArea} from "../content/probability-area";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {Formula} from "./MathText";

const ink="#162c46",teal="#006f63",amber="#96500a",blue="#245c9e";
const baseline=126;
const X=(z:number)=>180+48*z;
const Y=(z:number)=>baseline-105*Math.exp(-z*z/2);
const curve=Array.from({length:201},(_,i)=>{
 const z=(i-100)*.034;
 return `${X(z).toFixed(2)},${Y(z).toFixed(2)}`;
}).join(" ");
const fill=`${X(-3.4)},${baseline} ${curve} ${X(3.4)},${baseline}`;

// In the picture, a probability is always an area under the same density.
// Keep the original extent visible when removing an interval.
const Axis=memo(function Axis({area}:{area:CurveArea}){
 const {edge,to}=areaParts(area);
 const values=Number.isFinite(to)?[0,edge,to]:[0,edge];
 return <>
  <path d={`M10 ${baseline}H350`} stroke={ink}/>
  <polyline points={curve} fill="none" stroke={ink} strokeWidth={1.8}/>
  {values.map(z=>{
    const stagger=z!==0&&(
      Math.abs(z)<=.8||area.kind==="between"&&z===edge&&Math.abs(to-edge)<=(edge<0?1:.55)
    );
    const shift=stagger?23:0;
    return <g key={z} data-normal-tick={z}>
     <line x1={X(z)} x2={X(z)} y1={Y(z)} y2={baseline} stroke={ink} strokeWidth={1} strokeDasharray="3 3" opacity=".7"/>
     <line x1={X(z)} x2={X(z)} y1={baseline} y2={baseline+4} stroke={ink}/>
     <Label x={X(z)} y={baseline+18+shift} tex={String(z)} width={52}/>
    </g>;
  })}
  <Label x={346} y={baseline-19} tex="z" width={24}/>
 </>;
});

// For subtraction the larger table entry includes the hatched part.
// Draw both extents on the same scale, even in the reduced-motion view.
function Measures({area}:{area:CurveArea}){
 const {base,change,to,edge,action}=areaParts(area);
 if(action==="subtract"){
  const direction=Math.sign(edge);
  const span=(end:number,y:number,color:string)=>
   <path d={`M180 ${y-6}v6H${X(Number.isFinite(end)?end:3.4)}${Number.isFinite(end)?"v-6":""}`}
    fill="none" stroke={color} strokeWidth="2" data-extent={String(end)}/>;
  const start=180-(direction>0?56:77)*direction;
  return <>
   {span(to,193,teal)}
   <Label x={start} y={190} tex={String(base)} width={76} color={teal}/>
   {span(edge,222,amber)}
   <Label x={start} y={219} tex={String(change)} width={76} color={amber}/>
   <Label x={start-49} y={219} tex="-" width={24} color={amber}/>
  </>;
 }
 return <>
  <Label x={119} y={198} width={102} tex={String(change)} color={blue}/>
  <Label x={180} y={198} width={20} tex="+"/>
  <Label x={241} y={198} width={102} tex={String(base)} color={teal}/>
 </>;
}
function AreaSweep({area,reduced}:{area:CurveArea;reduced:boolean}){
 const id=useId().replace(/:/g,""),clip=`normal-${id}`,lines=`lines-${id}`;
 const t=useSweep(reduced,2400);
 const {edge,action,to}=areaParts(area);
 const subtract=action==="subtract",far=Number.isFinite(to)?to:3.4;
 const stage=Math.max(0,Math.min(1,(t-.23)/.66)),moving=edge*stage;
 const title=area.kind==="middle"?`標準正規分布の −${area.distance} から ${area.distance}。左右の面積を足す`
  :area.kind==="tail"?`標準正規分布の ${edge} 以上。右半分に対して、0 と ${edge} の間を${subtract?"引く":"加える"}`
  :`標準正規分布の ${area.lo} から ${area.hi}。0 と ${far} の間から、0 と ${edge} の間を引く`;
 return <svg viewBox={subtract?"0 0 360 238":"0 0 360 218"} role="img" aria-label={title} data-sweep={t}>
  <defs>
   <clipPath id={clip}><polygon points={fill}/></clipPath>
   <pattern id={lines} width="6" height="6" patternUnits="userSpaceOnUse">
    <path d="M-1 1L1 -1M0 6L6 0M5 7L7 5" stroke={amber} strokeWidth="1.3"/>
   </pattern>
  </defs>
  <g clipPath={`url(#${clip})`}>
   <rect data-area="given" x={X(Math.min(far,0))} y={0} width={48*Math.abs(far)} height={baseline} fill="#a5dfd4"/>
   <rect data-area={subtract?"remove":"add"} x={X(Math.min(moving,0))} y={0} width={48*Math.abs(moving)} height={baseline} fill={subtract?"#fff4df":"#aecdef"}/>
   {subtract&&<rect x={X(Math.min(moving,0))} y={0} width={48*Math.abs(moving)} height={baseline} fill={`url(#${lines})`}/>}
  </g>
  {stage>0&&<line x1={X(moving)} x2={X(moving)} y1={baseline} y2={Y(moving)} stroke={subtract?amber:blue} strokeWidth="2.3" data-edge=""/>}
  <Axis area={area}/>
  <Measures area={area}/>
 </svg>;
}

function PointSweep({area,reduced}:{area:Extract<ProbabilityArea,{kind:"point"}>;reduced:boolean}){
 const {end,left,right}=area;
 const t=useSweep(reduced,2200),x=(v:number)=>50+266*v/end;
 const width=(x(right)-x(left))*Math.min(1,(1-t)*1.3);
 return <>
  <svg viewBox="0 0 360 184" role="img" data-sweep={t}
    aria-label={`密度は ${end} 分の 1。${left} から ${right} までの区間を ${left} の一点に縮めると、幅と面積が 0 になる`}>
   <rect x={x(left)} y="40" width={x(right)-x(left)} height="88" fill="#d8eee9"/>
   <rect x={x(left)} y="40" width={width} height="88" fill="#77c7b8" data-area="shrinking"/>
   <path d="M20 128H349 M50 144V14" stroke={ink} strokeWidth="1.2"/>
   <path d="M20 128H50M50 40H316M316 128H343" stroke={ink} strokeWidth="2.2"/>
   <path d={`M${x(right)} 40V128 M316 40V128`} stroke={ink} strokeDasharray="4 3"/>
   <path d={`M${x(left)} 40V128`} stroke={teal} strokeWidth="2"/>
   <line x1={x(left)+width} x2={x(left)+width} y1={40} y2={128} stroke={blue} strokeWidth="2.4" data-edge=""/>
   {Array.from(new Set([0,left,right,end])).map(z=><g key={z}>
    <path d={`M${x(z)} 128v5`} stroke={ink}/>
    <Label x={x(z)} y={151} tex={String(z)} width={28}/>
   </g>)}
   <Label x={24} y={40} tex={`\\dfrac1{${end}}`} width={43}/>
   <Label x={80} y={15} tex="f(x)" width={56}/>
   <Label x={344} y={111} tex="x" width={30}/>
  </svg>
  <figcaption>幅 <Formula tex={`${right-left}\\ \\longrightarrow\\ 0`}/></figcaption>
 </>;
}

function event(area:ProbabilityArea){
 switch(area.kind){
  case "point":return `P(${area.left}\\le X\\le${area.right}),\\ P(X=${area.left})`;
  case "between":return `P(${area.lo}\\le Z\\le${area.hi})`;
  case "middle":return `P(-${area.distance}\\le Z\\le${area.distance})`;
  case "tail":return `P(Z\\ge${area.boundary})`;
 }
}
export default function ProbabilityPicture({area}:{area:ProbabilityArea}){
 return <MovingFigure className="probability-picture" data-probability={area.kind}>
  {reduced=><>
   <div className="probability-event"><Formula tex={event(area)}/></div>
   {area.kind==="point"?<PointSweep reduced={reduced} area={area}/>:<AreaSweep area={area} reduced={reduced}/>}
  </>}
 </MovingFigure>;
}
