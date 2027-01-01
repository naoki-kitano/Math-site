"use client";
import {useId} from "react";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type TangentChangeTask={mode:"circle"|"level"|"turn"|"parallel"};

// The velocity (-sin t,cos t) starts at the contact point, not at O.
// Its two legs use exactly the same unit as the radius of the circle.
function CircleVelocity({t}:{t:number}){
  const cx=172,cy=151,r=92,h=r*Math.SQRT1_2;
  const x=cx+h,y=cy-h;
  const vertical=phase(t,.05,.31),horizontal=phase(t,.34,.6),diagonal=phase(t,.65,.93);
  const a=x-h*horizontal,b=y-h*vertical;
  return <svg viewBox="0 -22 344 280" role="img" data-time={t}
    aria-label="単位円の右上の点Pから、上と左に同じ長さだけ進みます。二つの変化を合わせた向きは接線に沿い、傾きはマイナス1です。">
    <path d="M21 151H324M172 8V250" stroke={ink} strokeWidth="1.4"/>
    <Label tex="x" x={318} y={130} width={33}/>
    <Label tex="y" x={147} y={16} width={34}/>
    <Label tex="O" x={150} y={172} width={40}/>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={teal} strokeWidth="3"/>
    <g stroke={gold} strokeWidth="3.8" fill="none">
      <line data-leg="x" x1={x} y1={y-h} x2={a} y2={y-h}/>
      <path opacity={horizontal} d={`M${a+9} ${y-h-6}l-9 6 9 6`}/>
      <line data-leg="y" x1={x} y1={y} x2={x} y2={b}/>
      <path opacity={vertical} d={`M${x-6} ${b+9}l6 -9 6 9`}/>
    </g>
    <g opacity={horizontal}><Label x={205} y={-1} width={42} tex="x'" color={gold}/></g>
    <g opacity={vertical}><Label x={261} y={46} width={40} tex="y'" color={gold}/></g>
    <g stroke={ink} strokeWidth="3.2" fill="none">
      <line data-direction="" x1={x} y1={y} x2={x-h*diagonal} y2={y-h*diagonal}/>
      <path opacity={diagonal} d={`M${x} ${y}l63 63`} strokeDasharray="7 5" strokeWidth="2.5"/>
    </g>
    <circle cx={x} cy={y} r="6" fill={ink}/>
    <Label tex="P" x={268} y={84} width={36}/>
  </svg>;
}

const scale=93,cx=191,cy=128;
const X=(x:number)=>cx+x*scale,Y=(y:number)=>cy-y*scale;
const f=(x:number)=>x**3/3-x;
const path=Array.from({length:161},(_,i)=>{
  const x=1.92*(i/80-1);
  return `${i?"L":"M"}${X(x)} ${Y(f(x))}`;
}).join("");

function ParallelTangents({t,turn}:{t:number;turn:boolean}){
  const advance=turn?phase(t,.13,.89)/2:0;
  const width=turn ? .45 : .45*phase(t,.08,.8);
  return <svg viewBox="0 0 410 251" role="img" data-time={t} aria-label={turn?
      "二つの接点を右へ同じだけ動かします。横座標がマイナス1だった点の接線は右下がりに、1だった点の接線は右上がりになります。":
      "三次関数の横座標がマイナス1と1の二点で、接線はどちらも水平です。"}>
    <path d="M10 128H400M191 7V244" stroke={ink} strokeWidth="1.4"/>
    <Label tex="x" x={393} y={150} width={32}/>
    <Label tex="y" x={171} y={17} width={34}/>
    <Label tex="O" x={171} y={148} width={36}/>
    <path d={path} stroke={teal} fill="none" strokeWidth="3.3"/>
    {[-1,1].map(s=>{
      const u=s+advance,v=f(u),m=u*u-1;
      return <g key={s} data-tangent={s}>
        <line x1={X(s)} x2={X(s)} y1={cy} y2={Y(f(s))} stroke={ink} strokeDasharray="5 5" strokeWidth="1.5"/>
        <Label x={X(s)} y={cy-s*22} width={56} tex={s>0?"1":"-1"}/>
        {turn&&<>
          <line x1={X(s-.45)} x2={X(s+.45)} y1={Y(f(s))} y2={Y(f(s))} stroke={ink} strokeDasharray="5 5" strokeWidth="2"/>
          <path data-advance="" d={`M${X(s)} ${cy}H${X(u)}m-8 -5 8 5 -8 5`} opacity={phase(t,.13,.3)} fill="none" stroke={gold} strokeWidth="3"/>
        </>}
        <line data-slope="" x1={X(u-width)} y1={Y(v-width*m)} x2={X(u+width)} y2={Y(v+width*m)} stroke={gold} strokeWidth="4"/>
        <circle cx={X(u)} cy={Y(v)} r="6.5" fill={gold} stroke="white" strokeWidth="1.5"/>
      </g>;
    })}
  </svg>;
}
// The point moves on y = 4/x. Its tangent always passes through it,
// while the segment through the two endpoints remains fixed.
const height=(x:number)=>4/x;
const left=1,right=4;
export function chordComparison(t:number){
  const c=(left+right)/2-.5*phase(t,.23,.87);
  const slope=-4/(c*c);
  return {left,right,c,height,slope,tangent:(x:number)=>height(c)+slope*(x-c)};
}
const plotX=(x:number)=>41+48*x,plotY=(y:number)=>230-48*y;
const reciprocal=Array.from({length:151},(_,i)=>{
  const x=.85+i*.025;
  return `${i?"L":"M"}${plotX(x)} ${plotY(height(x))}`;
}).join("");
function ParallelToChord({t}:{t:number}){
  const clip=useId().replaceAll(":","");
  const {c,slope,tangent}=chordComparison(t);
  return <svg viewBox="0 0 286 280" role="img" data-time={t}
    aria-label="曲線上の点を区間の中点から左へ動かします。横座標が2のとき、接線は両端を結ぶ傾きマイナス1の割線と平行です。">
    <defs><clipPath id={clip}><rect x={41} y={14} width={216} height={216}/></clipPath></defs>
    <path d="M35 230H273M41 6V236" stroke={ink} strokeWidth="1.5"/>
    <Label tex="x" x={269} y={209} width={30}/>
    <Label tex="y" x={61} y={18} width={30}/>
    <Label tex="O" x={21} y={250} width={34}/>
    {[left,2,right].map(x=><g key={x}>
      <path d={`M${plotX(x)} 226v8`} stroke={ink} strokeWidth="1.5"/>
      <Label tex={String(x)} x={plotX(x)} y={251} width={22}/>
    </g>)}
    {[1,4].map(y=><g key={y}>
      <path d={`M37 ${plotY(y)}h8`} stroke={ink} strokeWidth="1.5"/>
      <Label tex={String(y)} x={20} y={plotY(y)} width={28}/>
    </g>)}
    <Label tex={"\\frac52"} x={plotX(2.5)} y={254} width={26} height={42}/>
    <g clipPath={`url(#${clip})`} fill="none">
      <path stroke={ink} strokeWidth="1.2" strokeDasharray="4 4"
        d={`M${plotX(2.5)} 230V${plotY(height(2.5))}`}/>
      <line data-drop="" x1={plotX(c)} x2={plotX(c)} y1="230" y2={plotY(height(c))}
        stroke={gold} strokeWidth="2" strokeDasharray="5 4"/>
      <path stroke={teal} strokeWidth="3.4" d={reciprocal}/>
      <line data-chord="" stroke={ink} strokeWidth="2.5"
        x1={plotX(left)} y1={plotY(height(left))} x2={plotX(right)} y2={plotY(height(right))}/>
      {[left,right].map(x=><circle key={x} cx={plotX(x)} cy={plotY(height(x))} fill={ink} r="5"/>)}
      <line data-moving-slope={slope} stroke={gold} strokeWidth="3.4"
        x1={plotX(.45)} y1={plotY(tangent(.45))} x2={plotX(3.7)} y2={plotY(tangent(3.7))}/>
      <circle data-contact="" cx={plotX(c)} cy={plotY(height(c))} r="6" fill={gold} stroke="white" strokeWidth="1"/>
    </g>
    <Label tex="c" x={plotX(c)-19} y={206} width={25} color={gold}/>
  </svg>;
}
function Scene({mode,reduced}:TangentChangeTask&{reduced:boolean}){
  const t=useSweep(reduced,mode==="level"?2200:3900);
  if(mode==="parallel")return <ParallelToChord t={t}/>;
  return mode==="circle"?<CircleVelocity t={t}/>:<ParallelTangents t={t} turn={mode==="turn"}/>;
}
export default function TangentChange({task}:{task:TangentChangeTask}){
  return <MovingFigure className="tangent-change">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
