"use client";
import {useSweep} from "../lib/use-figure-motion";
import {shiftedLabels,shiftedSection,sweepRing,type ShiftedWasher,type WasherPoint} from "../lib/washer";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const teal="#176c82",gold="#936114",ink="#142942",grid="#879cb1";

function Slice({task,reduced}:{task:ShiftedWasher;reduced:boolean}){
  const t=useSweep(reduced,4950);
  // An interior vertical cut. No value of x is substituted in the formula.
  const x=task.lower==="square"?0.5:0.8;
  const {above,outer,inner}=shiftedSection(task,x);
  const {outerArc,innerArc,turn,view}=sweepRing(outer,inner,t);
  const {low,R,r}=shiftedLabels(task);
  const direction=above?1:-1;
  const middle=above?20:124;
  const far=middle+104*direction,near=middle+104*direction*inner/outer;
  const close=Math.abs(far-near)<31;
  const first=far+direction*(close?4:0),second=near-direction*(close?9:0);
  const transfer=Math.min(1,t/.22),slide=transfer*transfer*(3-2*transfer);
  const ox=94+slide*(269-94),oy=middle+slide*(72-middle);
  const scale=(104-45*slide)/outer;
  const project=([z,h]:WasherPoint)=>[ox+scale*z,oy+scale*direction*h];
  const toLine=(points:WasherPoint[])=>points.map(p=>project(p).join(",")).join(" ");
  const [a,b]=project(outerArc[112]),[c,d]=project(innerArc[112]);
  const outerName=above?"下端":"上端",innerName=above?"上端":"下端";
  const description=`軸 y=${task.axis} から遠い${outerName}が外側の円を、近い${innerName}が穴の縁を描く。外半径 ${R}、内半径 ${r.replace("x^2","x の二乗")}。`;
  return <svg viewBox="0 0 348 171" role="img" aria-label={description} data-time={t}
    data-angle={turn} data-view={view} data-cut={x}>
    <path d={`M84 ${middle}H184`} stroke={ink} strokeWidth={2.1} strokeDasharray="5 3" fill="none"/>
    <Label x={39} y={middle} color={ink} tex={"y="+task.axis} width={81}/>
    <line data-section="" x1={94} x2={94} y1={far} y2={near} strokeWidth={5} stroke={ink}/>
    {([[far,first,161,teal,"R",above?low:"x"],[near,second,120,gold,"r",above?"x":low]] as const)
      .map(([y,label,measure,color,name,end])=><g key={name}>
        <Label x={39} y={label} color={color} tex={"y="+end} width={78}/>
        <path d={`M73 ${label}L88 ${y}H${measure}`} stroke={grid} strokeWidth={1.3} strokeDasharray="3 3" fill="none"/>
        <circle cx={94} cy={y} r={4.5} fill={color}/>
        <g opacity={Math.min(1,Math.max(0,(slide-.65)/.35))}>
        <line data-measure={name} x1={measure} x2={measure} y1={middle} y2={y} stroke={color} strokeWidth={2.5}/>
        <path d={`M${measure-5} ${middle}h10 M${measure-5} ${y}h10`} fill="none" stroke={color} strokeWidth={2.5}/>
        <Label x={measure+14} y={(middle+y)/2} color={color} tex={name} width={26}/>
        </g>
      </g>)}
    <g opacity={slide===1?1:0}>
      <polygon points={toLine([...outerArc,...[...innerArc].reverse()])} fill="#c4e3e6" fillRule="evenodd"/>
      <polyline data-outer="" points={toLine(outerArc)} fill="none" stroke={teal} strokeWidth={2.8}/>
      <polyline data-inner="" points={toLine(innerArc)} fill="none" stroke={gold} strokeWidth={2.8}/>
    </g>
    {t<.82 ? <>
      <line x1={ox} y1={oy} x2={c} y2={d} stroke={grid} strokeWidth={1.6} strokeDasharray="3 3"/>
      <line data-ray="" x1={c} y1={d} x2={a} y2={b} stroke={ink} strokeWidth={4}/>
      <circle cx={a} cy={b} r={4.5} fill={teal}/>
      <circle cx={c} cy={d} r={4.5} fill={gold}/>
    </> : <>
      <line data-radius="outer" x1={ox} y1={oy} x2={ox} y2={oy+direction*59} stroke={teal} strokeWidth={2.8}/>
      <line data-radius="inner" x1={ox} y1={oy} x2={ox+inner*scale*Math.sin(view)} y2={oy} stroke={gold} strokeWidth={2.8}/>
      <Label x={ox-13} y={oy+direction*14} tex="R" width={26} color={teal}/>
      <Label x={ox+inner*scale/2} y={oy-13*direction} tex="r" width={22} color={gold}/>
    </>}
    <circle cx={ox} cy={oy} r={3.3} fill={ink}/>
    <Label x={88} y={155} width={172} tex={"R="+R} color={teal}/>
    <Label x={260} y={155} width={172} tex={"r="+r} color={gold}/>
  </svg>;
}

export default function ShiftedWasherSlice({task}:{task:ShiftedWasher}){
  return <MovingFigure className="washer-slice">{reduced=><Slice task={task} reduced={reduced}/>}</MovingFigure>;
}
