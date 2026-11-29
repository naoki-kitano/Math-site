"use client";
import {useEffect, useRef, useState, useSyncExternalStore} from "react";
import {Formula} from "./MathText";

const teal="#176c82", gold="#936114", ink="#19354f";
const motionQuery="(prefers-reduced-motion: reduce)";
function watchMotion(callback:()=>void){
  const query=window.matchMedia(motionQuery);
  query.addEventListener("change",callback);
  return ()=>query.removeEventListener("change",callback);
}

// Interpolate the mathematical input, then calculate the graph at that input.
function useMovingValue(target:number,reduce:boolean){
  const systemReduced=useSyncExternalStore(watchMotion,()=>window.matchMedia(motionQuery).matches,()=>false);
  const still=reduce||systemReduced;
  const [value,setValue]=useState(target);
  const last=useRef(target);
  useEffect(()=>{
    const start=last.current;
    if(start===target)return;
    let frame:number, startTime:number|undefined;
    const draw=(now:number)=>{
      startTime??=now;
      const t=still?1:Math.min(1,(now-startTime)/760);
      const ease=t*t*(3-2*t);
      last.current=t===1?target:start+(target-start)*ease;
      setValue(last.current);
      if(t<1)frame=requestAnimationFrame(draw);
    };
    frame=requestAnimationFrame(draw);
    return ()=>cancelAnimationFrame(frame);
  },[target,still]);
  return still?target:value;
}

function Label({x,y,tex,width=40}:{x:number;y:number;tex:string;width?:number}){
  return <foreignObject x={x-width/2} y={y-12} width={width} height="28"><div className="geometry-math"><Formula tex={tex}/></div></foreignObject>;
}
const plotX=(x:number)=>37+102*x;
const plotY=(y:number)=>140-29*y;
const parabola=Array.from({length:65},(_,i)=>{
  const x=i/32;
  return [plotX(x),plotY(x*x)].join(",");
}).join(" ");

function Secants({stage,reduce}:{stage:number;reduce:boolean}){
  const gap=useMovingValue([1,.5,0][stage],reduce);
  return <svg viewBox="0 0 280 169" className="geometry-structure" role="img" aria-label={stage===2?"左右の割線がともに、点 (1,1) で傾き2の接線に近づく。":"放物線上の固定点 (1,1) と、その左右の点を結んだ二本の割線。"}>
    <path d="M22 140H258 M37 150V13" stroke="#91a2b0" fill="none"/>
    <Label x={264} y={139} tex="x" width={26}/><Label x={36} y={13} tex="y" width={24}/>
    <Label x={91} y={22} tex="y=x^2" width={82}/>
    <Label x={139} y={155} tex="1"/><Label x={24} y={150} tex="0" width={25}/>
    <polyline points={parabola} fill="none" stroke={ink} strokeWidth="2.3"/>
    {([-1,1] as const).map(side=>{
      if(side<0&&gap===0)return null;
      const h=side*gap, slope=2+h, color=gap===0?teal:side<0?gold:teal;
      const yAt=(x:number)=>1+(x-1)*slope;
      return <g key={side} data-secant={side} data-h={h}>
        <line x1={plotX(.64)} y1={plotY(yAt(.64))} x2={plotX(2)} y2={plotY(yAt(2))} stroke={color} strokeWidth="2.4" />
        {side<0&&gap>0&&<line x1={plotX(0)} y1={plotY(yAt(0))} x2={plotX(.64)} y2={plotY(yAt(.64))} stroke={color} strokeWidth="2.4"/>}
        {gap>0&&<circle cx={plotX(1+h)} cy={plotY((1+h)**2)} r="4.5" fill={color}/>}
      </g>;
    })}
    <path d="M139 111V140" stroke="#91a2b0" strokeDasharray="3 3"/>
    <circle cx={plotX(1)} cy={plotY(1)} r="4.6" fill={ink}/>
  </svg>;
}

const cubicX=(x:number)=>139+82*x;
const cubicY=(x:number)=>84-35*x**3;
const cubicCurve=Array.from({length:83},(_,i)=>{
  const x=(i-41)/32;
  return [cubicX(x),cubicY(x)].join(",");
}).join(" ");

function Tangent({x,reference=false}:{x:number;reference?:boolean}){
  const cx=cubicX(x), cy=cubicY(x), dy=-35*3*x*x/82;
  const halfWidth=34/Math.hypot(1,dy), halfRise=dy*halfWidth;
  return <line data-contact={reference?undefined:x} x1={cx-halfWidth} x2={cx+halfWidth} y1={cy-halfRise} y2={cy+halfRise}
    stroke={reference?"#7a8793":teal} strokeWidth={reference?1.6:3} strokeDasharray={reference?"4 3":undefined}/>;
}

function Concavity({stage,reduce}:{stage:number;reduce:boolean}){
  const x=useMovingValue(stage-1,reduce);
  return <svg viewBox="0 0 280 170" className="geometry-structure" role="img" aria-label={["右上がりの三次曲線上で横座標マイナス1の接線。","左側から原点まで接点が動き、接線は水平になる。","原点から右へ、接線は再び急になる。曲線は全体で増加している。"][stage]}>
    <path d="M18 84H260 M139 150V12" fill="none" stroke="#9baab7"/>
    <Label x={265} y={82} tex="x" width={26}/><Label x={139} y={12} tex="y" width={24}/>
    <Label x={56} y={22} tex="y=x^3" width={85}/>
    <Label x={128} y={98} tex="0" width={24}/>
    <polyline points={cubicCurve} fill="none" stroke={ink} strokeWidth="2.3"/>
    {stage===1&&<Tangent x={-1} reference/>}
    {stage===2&&<Tangent x={0} reference/>}
    <Tangent x={x}/><circle cx={cubicX(x)} cy={cubicY(x)} r="4.6" fill={teal}/>
  </svg>;
}

const speedX=(n:number)=>35+(n+4)*34;
function Velocity({stage,reduce}:{stage:number;reduce:boolean}){
  const t=useMovingValue(stage,reduce), s=t*t-4*t, v=2*t-4;
  return <svg viewBox="0 0 280 145" className="geometry-structure" role="img" aria-label={["左向きに秒速4メートルで出発。","位置は負の3メートル。左向きに進み、速さは秒速2メートル。","位置は負の4メートル。速度が0になって止まる。","位置は負の3メートル。右向きに進み、速さは秒速2メートル。"][stage]}>
    {[{y:35,label:"位置",unit:String.raw`\mathrm m`},{y:110,label:"速度",unit:String.raw`\tfrac{\mathrm m}{\mathrm s}`}].map(({y,label,unit})=><g key={label}>
      <text x="18" y={y-15} className="geometry-text">{label}</text>
      <line x1="25" x2="247" y1={y} y2={y} stroke="#8597a8"/>
      {[-4,-2,0,2].map(n=><g key={n}>
        <line x1={speedX(n)} x2={speedX(n)} y1={y-4} y2={y+4} stroke="#8597a8"/>
        <Label x={speedX(n)} y={y+17} tex={String(n)}/>
      </g>)}
      <Label x={263} y={y-10} tex={unit} width={31}/>
    </g>)}
    <circle data-position={s} cx={speedX(s)} cy="35" r="5.5" fill={ink}/>
    <line x1={speedX(0)} x2={speedX(v)} y1="110" y2="110" stroke={teal} strokeWidth="4"/>
    {Math.abs(v)>.16?<path d={`M${speedX(v)-Math.sign(v)*6} 105 L${speedX(v)} 110 L${speedX(v)-Math.sign(v)*6} 115`} fill="none" stroke={teal} strokeWidth="3"/>:<circle cx={speedX(v)} cy="110" r="3.3" fill={teal}/>}
  </svg>;
}

export default function Math3DerivativeStructures({kind,stage,reduce}:{kind:string;stage:number;reduce:boolean}){
  if(kind==="derivative-secants")return <Secants stage={stage} reduce={reduce}/>;
  if(kind==="derivative-concavity")return <Concavity stage={stage} reduce={reduce}/>;
  return <Velocity stage={stage} reduce={reduce}/>;
}
