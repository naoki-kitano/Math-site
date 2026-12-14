"use client";
import {useSweep} from "../lib/use-figure-motion";
import {radii,washerFrame,type Profile,type WasherPoint} from "../lib/washer";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const teal="#006c73",gold="#975610",ink="#142942",axis="#8b9fb3";
const X=(x:number)=>32+54*x,Y=(y:number)=>156-30*y;
const ox=255,oy=99;

function Section({task,reduced}:{task:Profile;reduced:boolean}){
  const t=useSweep(reduced,5150);
  const {outer:R,inner:r,turn,view,outerArc,innerArc}=washerFrame(task,t);
  const scale=64/R;
  const project=([s,y]:WasherPoint):WasherPoint=>[ox+s*scale,oy-y*scale];
  const outline=(arc:WasherPoint[])=>arc.map(p=>project(p).join(",")).join(" ");
  const [a,b]=project(outerArc[outerArc.length-1]),[c,d]=project(innerArc[innerArc.length-1]);
  const plots=Array.from({length:65},(_,i)=>{
    const x=i/32,{outer,inner}=radii(task,x);
    return {above:`${X(x)},${Y(outer)}`,below:`${X(x)},${Y(inner)}`};
  });
  const upper=plots.map(p=>p.above).join(" "),lower=plots.map(p=>p.below).join(" ");
  const plane=80*Math.cos(view);
  const description=`x が 1 の縦の線分を x 軸のまわりに一周させる。高さ ${R} の点が外の円、高さ 1 の点が内の円を描く。`;
  return <svg viewBox="0 0 342 204" role="img" aria-label={description} data-time={t} data-angle={turn} data-view={view}>
    <path d="M20 156H155 M32 25V161" fill="none" stroke={axis} strokeWidth={1.4}/>
    <Label tex="x" x={166} y={156} color={ink}/><Label tex="y" x={32} y={11} color={ink}/>
    <Label tex="0" x={17} y={175} color={ink}/>
    <Label tex="1" x={X(1)} y={175} color={ink}/><Label tex="2" x={X(2)} y={175} color={ink}/>
    <polygon points={upper+" "+plots.map(p=>p.below).reverse().join(" ")} fill="#e0eff0"/>
    <polyline points={upper} stroke={teal} strokeWidth={2.6} fill="none"/>
    <polyline points={lower} stroke={gold} strokeWidth={2.6} fill="none"/>
    <line x1={X(1)} x2={X(1)} y1={Y(0)} y2={Y(r)} stroke={axis} strokeWidth={1.6} strokeDasharray="3 3"/>
    <line data-section="" x1={X(1)} x2={X(1)} y1={Y(r)} y2={Y(R)} stroke={ink} strokeWidth={4.4}/>
    {[R,r].map(h=>{
      const color=h===R?teal:gold;
      return <g key={h}>
        <line x1={X(0)} x2={X(1)} y1={Y(h)} y2={Y(h)} stroke={color} strokeWidth={1.3} strokeDasharray="3 3"/>
        <Label x={14} y={Y(h)} color={color} tex={String(h)}/>
        <circle cx={X(1)} cy={Y(h)} fill={color} r={4.3}/>
      </g>;
    })}
    <Label x={ox} y={13} tex="x=1" width={76} color={ink}/>
    {plane>1&&<line x1={ox-plane} y1={oy} x2={ox+plane} y2={oy} stroke={axis} strokeWidth={1.5}/>}
    <polygon points={outline([...outerArc,...[...innerArc].reverse()])} fill="#b9dedf" fillRule="evenodd"/>
    <polyline data-outer="" points={outline(outerArc)} fill="none" stroke={teal} strokeWidth={2.8}/>
    <polyline data-inner="" points={outline(innerArc)} fill="none" stroke={gold} strokeWidth={2.8}/>
    {t<.82 ? <>
      <line x1={ox} y1={oy} x2={c} y2={d} stroke={axis} strokeWidth={1.6} strokeDasharray="3 3"/>
      <line data-ray="" x1={c} y1={d} x2={a} y2={b} stroke={ink} strokeWidth={4.4}/>
      <circle cx={a} cy={b} fill={teal} r={4.3}/>
      <circle cx={c} cy={d} fill={gold} r={4.3}/>
    </> : <>
      <line data-radius="outer" x1={ox} y1={oy} x2={ox} y2={oy-R*scale} stroke={teal} strokeWidth={2.8}/>
      <line data-radius="inner" x1={ox} y1={oy} x2={ox+r*scale*Math.sin(view)} y2={oy} stroke={gold} strokeWidth={2.8}/>
    </>}
    <circle cx={ox} cy={oy} r={3.3} fill={ink}/>
    <Label x={214} y={186} tex={"R="+R} color={teal} width={82}/>
    <Label x={297} y={186} tex="r=1" color={gold} width={82}/>
  </svg>;
}

export default function WasherSlice({task}:{task:Profile}){
  return <MovingFigure className="washer-slice">{reduced=><Section task={task} reduced={reduced}/>}</MovingFigure>;
}
