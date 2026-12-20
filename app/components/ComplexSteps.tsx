"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {Arrow,ink,teal,gold,between,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ComplexTask={mode:"translate"|"distance"|"quadrant"|"axis"|"turns"|"multiply"|"divide"|"product"|"quotient"|"power"|"inverse"|"positive"|"negative"|"circle"|"bisector"|"angle"|"line"}
  | {mode:"center";right:boolean;stage:0|1|2};
const axis="#7992aa";

function Axes({x,y,origin=[x+17,y+17]}:{x:number;y:number;origin?:Point}){
  return <>
    <path d={`M16 ${y}H308 M${x} 206V31`} stroke={axis} strokeWidth="1.5" fill="none"/>
    <Label x={332} y={y} tex={"\\mathrm{Re}"} color={ink}/>
    <Label x={x} y={14} tex={"\\mathrm{Im}"} color={ink}/>
    <Label x={origin[0]} y={origin[1]} tex="O" color={ink}/>
  </>;
}

// Show opposite operations with the same points. Translation adds a
// displacement. Subtraction moves both ends of the segment by -alpha.
function Displacement({t,distance}:{t:number;distance:boolean}){
  const at=(x:number,y:number):Point=>[191+33*x,147-33*y];
  const a=at(3,-1),b=at(-1,2),corner=at(-1,-1);
  const u=distance?phase(t,.12,.72):0;
  const p=at(3-3*u,-1+u),q=at(-1-3*u,2+u),r=at(-1-3*u,-1+u);
  // Keep the measurements on the final triangle while the arrow moves.
  const base=distance?at(-4,0):corner;
  const h=distance?1:phase(t,.05,.38),v=distance?1:phase(t,.4,.7);
  const stop=between(a,corner,h),end=between(corner,b,v);
  const finish=phase(t,.73,.92);
  return <svg viewBox="0 0 356 222" role="img" data-time={t} aria-label={distance?
    "α から β への矢印を平行移動します。始点を原点に移すと終点は −4 + 3i。矢印の長さ 5 は変わりません。":
    "3 − i から左へ 4、上へ 3。到着点は −1 + 2i です。"}>
    <Axes x={191} y={147}/>
    {distance&&<path d={`M${a}L${b}`} stroke={teal} strokeDasharray="5 4" strokeWidth="2"/>}
    <circle cx={a[0]} cy={a[1]} r="4.5" fill={ink}/>
    <Label tex={distance?"\\alpha":"z"} x={311} y={181} color={ink}/>
    {distance&&<>
      <circle cx={b[0]} cy={b[1]} r="4.5" fill={ink}/>
      <Label tex={"\\beta"} x={155} y={55} color={ink}/>
    </>}
    <g opacity={distance?finish:1}>
      <Arrow a={p} b={distance?r:stop} color={teal}/>
      <Arrow a={r} b={distance?q:end} color={gold}/>
      <g opacity={h}><Label tex="-4" x={base[0]+66} y={base[1]+19} color={teal}/></g>
      <g opacity={v}><Label tex="3" x={base[0]-19} y={base[1]-49.5} color={gold}/></g>
      <path d={`M${r[0]+10} ${r[1]}v-10h-10`} stroke={ink} strokeWidth="1.5" fill="none" opacity={finish}/>
    </g>
    <g opacity={distance?1:finish} data-connector="">
      <Arrow a={p} b={between(p,q,1-5/165)} color={ink}/>
      {distance&&<>
        <circle cx={p[0]} cy={p[1]} r="4" fill={ink}/>
        <g opacity={finish}><Label tex="5" x={111} y={115} color={ink}/></g>
      </>}
    </g>
    <circle data-result="" cx={distance?q[0]:v?end[0]:stop[0]} cy={distance?q[1]:v?end[1]:stop[1]} r="4.5" fill={ink}/>
    <g opacity={finish}><Label tex={distance?"\\beta-\\alpha":"-1+2i"} x={distance?61:112} y={distance?23:59} color={ink}/></g>
  </svg>;
}

const turn=(c:Point,r:number,theta:number):Point=>[c[0]+r*Math.cos(theta),c[1]-r*Math.sin(theta)];
function Sweep({center,radius,from=0,angle,color}:{center:Point;radius:number;from?:number;angle:number;color:string}){
  const start=turn(center,radius,from),end=turn(center,radius,from+angle);
  const delta=Math.min(.27,Math.abs(angle))*Math.sign(angle);
  return <>
    <path d={`M${start}A${radius} ${radius} 0 ${Math.abs(angle)>Math.PI?1:0} ${angle<0?1:0} ${end}`}
      fill="none" stroke={color} strokeWidth="2.4"/>
    <Arrow a={turn(center,radius,from+angle-delta)} b={end} color={color}/>
  </>;
}

function Polar({t,axisOnly}:{t:number;axisOnly:boolean}){
  const c:Point=[183,110],r=axisOnly?64:54*Math.SQRT2;
  const theta=(axisOnly ? .5 : 1.25)*Math.PI,k=phase(t,.22,.78);
  const pos=turn(c,r,theta*k),q=turn(c,r,theta);
  const show=phase(t,.79,.94);
  return <svg viewBox="0 0 356 222" role="img" data-time={t} aria-label={axisOnly?
    "正の実軸から反時計回りに四分の一回転。長さ 3 の矢印が正の虚軸の 3i に届きます。":
    "点 z は横も縦も −3。第3象限で負の実軸からさらに π/4 回すと、長さ 3√2 の矢印が z に重なります。"}>
    <Axes x={c[0]} y={c[1]}/>
    {!axisOnly&&<>
      <path d="M129 110V164H183" fill="none" stroke={teal} strokeWidth="2.4"/>
      <path d="M129 154h10v10" fill="none" stroke={teal} strokeWidth="1.5"/>
      <path d="M125 137h8 M156 160v8" stroke={teal} strokeWidth="2.2"/>
      <Label tex="-3" x={129} y={91} color={teal}/>
      <Label tex="-3" x={206} y={164} color={teal}/>
    </>}
    <circle cx={q[0]} cy={q[1]} r="5" fill={teal}/>
    <Label x={axisOnly?151:109} y={axisOnly?43:177} tex={axisOnly?"3i":"z"} color={teal}/>
    <g opacity={phase(t,0,.16)}>
      <Arrow a={c} b={pos} color={ink}/>
      <circle data-direction="" cx={pos[0]} cy={pos[1]} r="3.5" fill={ink}/>
    </g>
    <Sweep center={c} radius={axisOnly?37:30} angle={theta*k} color={gold}/>
    <g opacity={show}>
      <Label tex={"\\theta"} x={224} y={77} color={gold}/>
    </g>
  </svg>;
}

function HalfTurns({t}:{t:number}){
  const c:Point=[178,110],angle=Math.PI*phase(t,.06,.85);
  return <svg viewBox="0 0 356 222" role="img" data-time={t}
    aria-label="1 から反時計回りに π と、時計回りに −π。二つの半回転はどちらも −1 で終わります。">
    <Axes x={c[0]} y={c[1]}/>
    <Label x={266} y={92} tex="1" color={ink}/>
    <Label x={83} y={92} tex="-1" color={ink}/>
    <circle cx={250} cy={110} r="4" fill={ink}/>
    <circle cx={106} cy={110} r="4" fill={ink}/>
    {[1,-1].map(sign=>{
      const color=sign===1?teal:gold,[x,y]=turn(c,72,sign*angle);
      return <g key={sign}>
        <Sweep center={c} radius={72} angle={sign*angle} color={color}/>
        <circle data-turn={sign} cx={x} cy={y} r="4" fill={color}/>
        <Label tex={sign===1?"\\pi":"-\\pi"} x={106} y={110-68*sign} color={color}/>
      </g>;
    })}
  </svg>;
}

function QuarterTurn({t,divide}:{t:number;divide:boolean}){
  const c:Point=[162,104],sign=divide?-1:1,k=phase(t,.12,.78),angle=sign*Math.PI*k/2;
  // z = (3, -1). Rotate the two perpendicular component segments as one.
  const a=turn(c,72,angle),b=turn(a,24,angle-Math.PI/2),finish=phase(t,.79,.93);
  const begin=-Math.atan(1/3),x=162+24*sign,y=104-72*sign;
  return <svg viewBox="0 0 356 222" role="img" data-time={t} aria-label={divide?
    "3 − i の横 3 と縦 −1 を時計回りに直角だけ回します。横 3 は下向きの 3 に、縦 −1 は左向きの 1 になります。":
    "3 − i の横 3 と縦 −1 を反時計回りに直角だけ回します。横 3 は上向きの 3 に、縦 −1 は右向きの 1 になります。"}>
    <Axes x={162} y={104} origin={divide?[181,84]:[144,124]}/>
    <path d="M162 104L234 128" stroke={axis} strokeWidth="2" strokeDasharray="5 4"/>
    <circle cx="234" cy="128" r="4" fill={ink}/>
    <Label x={253} y={139} tex="z" color={ink}/>
    <Sweep center={c} radius={49} from={begin} angle={angle} color={ink}/>
    <line data-long="" x1={c[0]} y1={c[1]} x2={a[0]} y2={a[1]} stroke={teal} strokeWidth="4"/>
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={gold} strokeWidth="4"/>
    <Arrow a={c} b={between(c,b,.94)} color={ink}/>
    <circle data-product="" cx={b[0]} cy={b[1]} r="4.5" fill={ink}/>
    <g opacity={finish}>
      <line x1={x} x2={x} y1={y} y2={104} stroke={gold} strokeDasharray="4 4"/>
      <path d={`M${x} 100v8 M158 ${y}h8`} stroke={ink} strokeWidth="1.6"/>
      <Label tex={divide?"-3":"3"} x={divide?192:133} y={y} color={teal}/>
      <Label tex={divide?"-1":"1"} x={x} y={divide?82:138} color={gold}/>
      <Label tex={divide?"-1-3i":"1+3i"} x={divide?64:245} y={y} width={102} color={ink}/>
    </g>
  </svg>;
}

function PolarFactor({t,divide}:{t:number;divide:boolean}){
  const c:Point=[173,180],initial=divide?6:3,ratio=divide ? .5 : 2;
  const start=divide?2*Math.PI/3:Math.PI/6,delta=divide?-Math.PI/6:Math.PI/3;
  // A nonzero factor scales lengths before changing the angle.
  const r=22*initial*(1+(ratio-1)*phase(t,.05,.39)),a=delta*phase(t,.42,.86);
  const z=turn(c,22*initial,start),b=turn(c,r,start+a);
  return <svg viewBox="0 0 356 222" role="img" data-time={t} aria-label={divide?
    "長さ 6 を半分にし、偏角 2π/3 から π/6 を引くと、正の虚軸上の 3i に移ります。":
    "長さ 3 を 2 倍にし、偏角 π/6 に π/3 を足すと、正の虚軸上の 6i に移ります。"}>
    <Axes x={c[0]} y={c[1]} origin={[155,199]}/>
    <path d={`M${c}L${turn(c,132,start)}`} fill="none" stroke={axis} strokeWidth="2" strokeDasharray="5 4"/>
    <circle cx={z[0]} cy={z[1]} r="4.5" fill={ink}/>
    <Label x={divide?87:248} y={divide?51:155} tex="z" color={ink}/>
    <Sweep center={c} radius={divide?45:58} from={start} angle={a} color={gold}/>
    <Arrow a={c} b={turn(c,r-5,start+a)} color={teal}/>
    <circle data-product="" cx={b[0]} cy={b[1]} r="4.5" fill={teal}/>
    <g opacity={phase(t,.86,.96)}>
      <Label tex={divide?"3i":"6i"} x={202} y={divide?114:48} color={teal}/>
      <Label tex={divide?"-\\frac{\\pi}{6}":"\\frac{\\pi}{3}"} x={divide?96:226} y={divide?132:100} color={gold}/>
    </g>
  </svg>;
}

function Powers({t,inverse}:{t:number;inverse:boolean}){
  const c:Point=[91,125],dir=inverse?-1:1;
  const step=4*phase(t,.05,.9),a=dir*step*Math.PI/4;
  const p=turn(c,65,a);
  return <svg viewBox="0 0 356 236" role="img" data-time={t}
    aria-label={inverse?"逆数を掛けるたびに偏角は π/4 ずつ減り、長さは 3 分の 1。4 回で角は −π、長さは 81 分の 1 です。":
      "掛けるたびに偏角は π/4 ずつ増え、長さは 3 倍。4 回で角は π、長さは 81 です。"}>
    <Label x={91} y={15} words="偏角" width={72} color={gold}/>
    <Label x={220} y={15} words="指数" width={66} color={ink}/>
    <Label x={305} y={15} words="絶対値" width={91} color={teal}/>
    <circle cx={c[0]} cy={c[1]} r="65" fill="none" stroke={axis}/>
    <line x1={c[0]} y1={c[1]} x2="176" y2={c[1]} stroke={axis} strokeWidth="1.6"/>
    {[1,2,3,4].map(j=>{
      const theta=dir*j*Math.PI/4;
      const z=turn(c,65,theta);
      return <g key={j}>
        <line x1={c[0]} y1={c[1]} x2={z[0]} y2={z[1]} stroke={axis} strokeDasharray="4 4" opacity={phase(step,j-.1,j)}/>
        <Sweep center={c} radius={65} from={theta-dir*Math.PI/4}
          angle={dir*Math.PI/4*phase(step,j-1,j)} color={gold}/>
      </g>;
    })}
    <Arrow a={c} b={turn(c,60,a)} color={gold}/>
    <circle data-power-angle="" cx={p[0]} cy={p[1]} r="4.5" fill={gold}/>
    <Label x={168} y={125-dir*49} tex={inverse?"-\\frac{\\pi}{4}":"\\frac{\\pi}{4}"} color={gold}/>
    <rect data-power-row="" x="193" y={32+39*step} width="151" height="38" fill="#e1f2ee" rx="7"/>
    {[0,1,2,3,4].map(j=><g key={j} opacity={j?phase(step,j-.45,j):1}>
      <Label x={220} y={51+39*j} tex={String(dir*j)} color={ink}/>
      <Label x={305} y={51+39*j} tex={inverse&&j?`\\frac{1}{${3**j}}`:String(3**j)} height={40} color={teal}/>
    </g>)}
  </svg>;
}

function CubeRoots({t,negative}:{t:number;negative:boolean}){
  const c:Point=[178,110],start=negative?Math.PI/3:0,interval=2*Math.PI/3;
  const labels=negative?["\\frac{\\pi}{3}","\\pi","\\frac{5\\pi}{3}"]:["0","\\frac{2\\pi}{3}","\\frac{4\\pi}{3}"];
  const step=2*phase(t,.24,.87);
  const theta=start*phase(t,0,.21)+step*interval;
  const tip=turn(c,72,theta);
  return <svg viewBox="0 0 356 222" role="img" data-time={t} aria-label={negative?
    "半径 3 の円で最初の偏角は π/3。そこから三分の一周ずつ進むと π、5π/3 になります。":
    "半径 3 の円で最初の偏角は 0。そこから三分の一周ずつ進むと 2π/3、4π/3 になります。"}>
    <Axes x={178} y={110} origin={negative?[155,130]:[201,130]}/>
    <Label tex="3" x={negative?142:214} y={91} color={ink}/>
    <circle cx="178" cy="110" r="72" stroke={axis} fill="none"/>
    {negative&&<Sweep center={c} radius={35} angle={start*phase(t,0,.21)} color={gold}/>}
    <Sweep center={c} radius={72} from={start} angle={step*interval} color={teal}/>
    {labels.map((label,i)=>{
      const angle=start+i*interval,z=turn(c,72,angle);
      const on=i?phase(step,i-.02,i):phase(t,.21,.24);
      const x=negative?[266,65,266][i]:[288,90,90][i];
      const y=Math.abs(Math.sin(angle))<.01?85:z[1];
      return <g data-root={i} key={i} opacity={on}>
        <line x1="178" y1="110" x2={z[0]} y2={z[1]} stroke={teal} strokeWidth="2.4"/>
        <circle cx={z[0]} cy={z[1]} r="5" fill={teal}/>
        <Label tex={"\\theta="+label} x={x} y={y} width={102} height={46} color={teal}/>
      </g>;
    })}
    <line x1="178" y1="110" x2={tip[0]} y2={tip[1]} stroke={teal} strokeWidth="2.4"/>
    <circle data-root-tip="" cx={tip[0]} cy={tip[1]} r="5" fill={teal}/>
  </svg>;
}

function Centered({t,right,stage}:{t:number;right:boolean;stage:0|1|2}){
  // Translate the WHOLE segment, turn the difference, translate it back.
  const o:Point=[177,right?117:175],unit=right?24:28,sign=right?-1:1;
  const at=(x:number,y:number):Point=>[o[0]+unit*x,o[1]-unit*y];
  const k=phase(t,.08,.85),finish=phase(t,.87,.97);
  const offset=stage===0?1-k:stage===2?k:0;
  const angle=stage===0?0:sign*Math.PI/2*(stage===1?k:1);
  const a=at(-offset,offset),p=at(-offset+3*Math.cos(angle)-2*Math.sin(angle),offset+3*Math.sin(angle)+2*Math.cos(angle));
  const center=at(-1,1),z=at(2,3),relative=at(3,2),rotated=at(-sign*2,sign*3),w=at(-1-sign*2,1+sign*3);
  const f=stage===0?center:o,b=stage===2?rotated:stage===1?relative:z;
  const startAngle=Math.atan2(2,3);
  const paths=stage===0?[[center,o],[z,relative]]:[[o,center],[rotated,w]];
  const description=stage===0?"α と z を右へ 1、下へ 1 移し、始点を原点に合わせます。":
    stage===1?`中心から見たベクトルを、長さを保ったまま${right?"時計回り":"反時計回り"}に 90 度回します。`:
    "両端を左へ 1、上へ 1 戻して得た点 w は、元の点 z と中心からの距離が等しくなります。";
  return <svg viewBox="0 0 356 222" role="img" data-time={t} aria-label={description}>
    <Axes x={o[0]} y={o[1]} origin={[157,o[1]+19]}/>
    <path d={`M${f}L${b}`} stroke={axis} strokeDasharray="5 4" strokeWidth="2"/>
    {stage===1?<Sweep center={o} radius={47} from={startAngle} angle={angle} color={gold}/>:
      paths.map(([u,v],i)=><line key={i} x1={u[0]} y1={u[1]} x2={v[0]} y2={v[1]} stroke={axis} strokeDasharray="4 3" strokeWidth="2"/>)}
    {stage!==1&&<g opacity={stage===0?1:finish}>
      <line x1={center[0]} y1={center[1]} x2={z[0]} y2={z[1]} stroke={teal} strokeWidth="2"/>
      <circle cx={center[0]} cy={center[1]} r="4" fill={ink}/>
      <Label tex={"\\alpha"} x={center[0]-23} y={center[1]} color={ink}/>
      <circle cx={z[0]} cy={z[1]} r="4" fill={teal}/>
      <Label tex="z" x={z[0]+22} y={z[1]-7} color={teal}/>
    </g>}
    {stage!==2&&<g opacity={stage===0?finish:1}>
      <circle cx={relative[0]} cy={relative[1]} r="3.5" fill={teal}/>
      <Label tex={"z-\\alpha"} x={relative[0]+43} y={relative[1]} color={teal} width={83}/>
    </g>}
    {stage!==0&&<g opacity={stage===1?finish:1}>
      <circle cx={rotated[0]} cy={rotated[1]} r="3.5" fill={gold}/>
      <Label tex={"w-\\alpha"} x={right?relative[0]+39:rotated[0]-(stage===2?70:46)} y={rotated[1]} color={gold} width={87}/>
    </g>}
    {stage===2&&<g opacity={finish}>
      <Label tex="w" x={w[0]+(right?24:-22)} y={w[1]} color={gold}/>
      <path d={`M${between(center,z,.13)}l${.13*(w[0]-center[0])} ${.13*(w[1]-center[1])}l${.13*(center[0]-z[0])} ${.13*(center[1]-z[1])}`}
        stroke={ink} strokeWidth="1.8" fill="none"/>
    </g>}
    <Arrow a={a} b={between(a,p,.944)} color={stage===0?teal:gold}/>
    <circle data-pivot="" cx={a[0]} cy={a[1]} r="4.5" fill={ink}/>
    <circle data-turn-tip="" cx={p[0]} cy={p[1]} r="5" fill={stage===0?teal:gold}/>
  </svg>;
}

function Radius({t}:{t:number}){
  const c:Point=[175,110],a=2*Math.PI*phase(t,.06,.88);
  const end=-Math.PI/4,p=turn(c,75,end-a);
  const reveal=phase(t,.87,.97);
  return <svg viewBox="0 0 356 222" role="img" aria-label="中心 α は 2 − 2i。長さ 3 の線分の先が円を描きます。直角三角形の横の長さは x − 2 の絶対値、縦の長さは y ＋ 2 の絶対値です。" data-time={t}>
    <Axes x={125} y={60} origin={[105,40]}/>
    <circle cx={c[0]} cy={c[1]} r="75" fill="none" stroke={teal} strokeWidth="2.6"
      data-trace="" strokeDasharray={`${75*a} ${150*Math.PI}`} transform="rotate(45 175 110)"/>
    <g opacity={reveal}>
      <path d={`M${c}H${p[0]}V${p[1]} M${p[0]-9} 110v9h9`} stroke={axis} strokeWidth="2" fill="none"/>
      <Label tex="|x-2|" x={204} y={90} width={81} color={ink}/>
      <Label tex="|y+2|" x={293} y={138} width={86} color={ink}/>
      <Label tex="z" x={251} y={172} color={teal}/>
      <Label tex="3" x={184} y={151} color={gold}/>
    </g>
    <line x1={c[0]} y1={c[1]} x2={p[0]} y2={p[1]} stroke={gold} strokeWidth="3.5"/>
    <circle cx={c[0]} cy={c[1]} r="4.5" fill={ink}/>
    <Label tex={"\\alpha"} x={153} y={94} color={ink}/>
    <circle data-radius-end="" cx={p[0]} cy={p[1]} r="5" fill={teal}/>
  </svg>;
}

function EqualDistances({t}:{t:number}){
  const y=196-161*phase(t,.07,.86),show=phase(t,.87,.96);
  return <svg viewBox="0 0 356 222" role="img" aria-label="2 − 2i と 8 − 2i の中点を通る縦の直線上で点 z を動かします。二つの距離はどの高さでも一致します。" data-time={t}>
    <Axes x={74} y={74} origin={[55,95]}/>
    <path d="M122 122H266 M158 117v10 M230 117v10 M194 110h12v12" stroke={ink} strokeWidth="1.7" fill="none"/>
    <line x1="194" y1="16" x2="194" y2="205" stroke={teal} strokeWidth="2.2"/>
    <Label x={237} y={26} tex="x=5" width={71} color={teal}/>
    {[122,266].map((x,i)=>{
      const dx=x-194,len=Math.hypot(dx,122-y),ny=7*dx/len,nx=7*(y-122)/len;
      return <g key={i}>
        <circle cx={x} cy={122} r="4.5" fill={ink}/>
        <Label tex={i?"8-2i":"2-2i"} x={x} y={177} width={90} color={ink}/>
        <line data-leg="" x1={x} y1={122} x2="194" y2={y} stroke={gold} strokeWidth="3"/>
        {[-.02,.02].map(k=><line key={k} x1={194+(.5+k)*dx+nx} x2={194+(.5+k)*dx-nx}
          y1={y+(.5+k)*(122-y)+ny} y2={y+(.5+k)*(122-y)-ny} stroke={gold} strokeWidth="1.8"/>)}
      </g>;
    })}
    <circle data-between="" cx="194" cy={y} r="5" fill={teal}/>
    <g opacity={show}><Label x={174} y={27} tex="z" color={teal}/></g>
  </svg>;
}

function Quotient({t,line}:{t:number;line:boolean}){
  // In coordinates relative to A, divide BOTH directions by 2i.
  // Rotating together and halving preserves the angle between them.
  const c:Point=[149,100],a=-Math.PI/2*phase(t,.14,.61);
  const unit=32*(1-.5*phase(t,.61,.87));
  const b=turn(c,2*unit,a+Math.PI/2),d=turn(c,(line?3:Math.sqrt(8))*unit,a+(line?-Math.PI/2:Math.PI/4));
  const finish=phase(t,.88,.98);
  return <svg viewBox="0 0 356 222" role="img" data-time={t} aria-label={line?
    "2i と −3i を同時に 2i で割ります。1 と −3/2 は実軸上で逆向き。一直線のままです。":
    "2i と 2 ＋ 2i を同時に 2i で割ります。1 から 1 − i への時計回り 45 度は、元の二方向のなす角と同じです。"}>
    <Axes x={149} y={100} origin={line?[167,121]:[130,121]}/>
    <g opacity={1-phase(t,.08,.17)}>
      <Label x={117} y={35} tex="2i" color={teal}/>
      <Label x={line?183:252} y={line?194:36} tex={line?"-3i":"2+2i"} width={88} color={gold}/>
    </g>
    <g data-reference="">
      <Arrow a={c} b={between(c,b,1-4/(2*unit))} color={teal}/>
      <circle cx={b[0]} cy={b[1]} r="4" fill={teal}/>
    </g>
    <g data-ratio="">
      <Arrow a={c} b={between(c,d,1-4/((line?3:Math.sqrt(8))*unit))} color={gold}/>
      <circle cx={d[0]} cy={d[1]} r="4" fill={gold}/>
    </g>
    {!line&&<path d={`M${turn(c,21,a+Math.PI/2)} A21 21 0 0 1 ${turn(c,21,a+Math.PI/4)}`}
      stroke={ink} strokeWidth="2" fill="none"/>}
    <g opacity={finish}>
      <Label tex="1" x={181} y={80} color={teal}/>
      <Label tex={line?"-\\frac{3}{2}":"1-i"} x={line?90:216} y={line?67:149} width={68} height={42} color={gold}/>
      {!line&&<Label tex={"45^\\circ"} x={232} y={119} color={ink} width={76}/>}
    </g>
  </svg>;
}

function Scene({task,reduced}:{task:ComplexTask;reduced:boolean}){
  const {mode}=task;
  const powers=mode==="power"||mode==="inverse";
  const t=useSweep(reduced,powers?4850:3550);
  if(mode==="angle"||mode==="line")return <Quotient t={t} line={mode==="line"}/>;
  if(mode==="circle")return <Radius t={t}/>;
  if(mode==="bisector")return <EqualDistances t={t}/>;
  if(mode==="center")return <Centered t={t} right={task.right} stage={task.stage}/>;
  if(powers)return <Powers t={t} inverse={mode==="inverse"}/>;
  if(mode==="positive"||mode==="negative")return <CubeRoots t={t} negative={mode==="negative"}/>;
  if(mode==="quadrant"||mode==="axis")return <Polar t={t} axisOnly={mode==="axis"}/>;
  if(mode==="multiply"||mode==="divide")return <QuarterTurn t={t} divide={mode==="divide"}/>;
  if(mode==="product"||mode==="quotient")return <PolarFactor t={t} divide={mode==="quotient"}/>;
  if(mode==="turns")return <HalfTurns t={t}/>;
  return <Displacement t={t} distance={mode==="distance"}/>;
}
export default function ComplexSteps({task}:{task:ComplexTask}){
  return <MovingFigure className="complex-steps">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
