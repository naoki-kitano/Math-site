"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {Arrow,ink,teal,gold,between,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ComplexTask={mode:"translate"|"distance"|"quadrant"|"axis"|"turns"};
const axis="#7992aa";

function Axes({x,y}:{x:number;y:number}){
  return <>
    <path d={`M16 ${y}H308 M${x} 206V31`} stroke={axis} strokeWidth="1.5" fill="none"/>
    <Label x={332} y={y} tex={"\\mathrm{Re}"} color={ink}/>
    <Label x={x} y={14} tex={"\\mathrm{Im}"} color={ink}/>
    <Label x={x+17} y={y+17} tex="O" color={ink}/>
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
function Sweep({center,radius,angle,color}:{center:Point;radius:number;angle:number;color:string}){
  const start=turn(center,radius,0),end=turn(center,radius,angle);
  const delta=Math.min(.27,Math.abs(angle))*Math.sign(angle);
  return <>
    <path d={`M${start}A${radius} ${radius} 0 ${Math.abs(angle)>Math.PI?1:0} ${angle<0?1:0} ${end}`}
      fill="none" stroke={color} strokeWidth="2.4"/>
    <Arrow a={turn(center,radius,angle-delta)} b={end} color={color}/>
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

function Scene({mode,reduced}:{mode:ComplexTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3550);
  if(mode==="quadrant"||mode==="axis")return <Polar t={t} axisOnly={mode==="axis"}/>;
  if(mode==="turns")return <HalfTurns t={t}/>;
  return <Displacement t={t} distance={mode==="distance"}/>;
}
export default function ComplexSteps({task}:{task:ComplexTask}){
  return <MovingFigure className="complex-steps">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
