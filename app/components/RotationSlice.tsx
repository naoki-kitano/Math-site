"use client";

import {parabolaSection,sweepRing,type RotationAxis,type WasherPoint} from "../lib/washer";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const ink="#122944",teal="#006e77",gold="#955014",axisColour="#993963";
const plot=([x,y]:WasherPoint):WasherPoint=>[140+x*100,145-y*100];
const curve=Array.from({length:65},(_,i)=>{
  const x=i/64-1;
  return plot([x,x*x]).join(",");
}).join(" ");

function Section({axis,reduced}:{axis:RotationAxis;reduced:boolean}){
  const t=useSweep(reduced,5000);
  const disk=axis==="y";
  // Use one point on the parabola in both pictures. The axis changes,
  // but the region and the scale of the two final cross sections do not.
  const slice=parabolaSection(axis,-3/4);
  const [x0,y0]=plot(slice.foot),[x1,y1]=plot(slice.near),[x2,y2]=plot(slice.far);
  const {turn,view,innerArc,outerArc}=sweepRing(slice.outer,slice.inner,t);
  const f=Math.min(1,t/.22),u=f*f*(3-2*f);
  const cx=x0+(257-x0)*u,cy=y0+(94-y0)*u,scale=100-37*u;
  // z is signed depth in the rotated plane, h is distance along the
  // initial radius. The unrotated disk radius points left, the washer's up.
  const project=([z,h]:WasherPoint)=>disk?[cx-scale*h,cy+scale*z]:[cx+scale*z,cy-scale*h];
  const outline=(points:WasherPoint[])=>points.map(p=>project(p).join(",")).join(" ");
  const [nearX,nearY]=project(innerArc.at(-1)!);
  const [farX,farY]=project(outerArc.at(-1)!);
  const description=disk
    ?"横の線分の右端は回転軸上にある。左端が円周を描き、線分は円板全体を通る。"
    :"縦の線分の上端が外周を、下端が穴の縁を描く。回転軸と下端の間は空いたまま。";
  return <svg viewBox="-12 0 350 207" role="img" aria-label={description}
    data-rotation-axis={axis} data-time={t} data-view={view} data-angle={turn}>
    <polygon points={`140,45 ${curve}`} fill="#ddf3ef"/>
    <polyline points={curve} fill="none" stroke={ink} strokeWidth="2"/>
    <path d="M40 45H140" stroke={ink} strokeWidth="2"/>
    <path d="M20 145H159 M140 151V30" stroke="#8798ad" strokeWidth="1.5" fill="none"/>
    <path data-axis="" d={disk?"M140 145V30":"M20 145H159"} stroke={axisColour} strokeWidth="3"/>
    <Label x={171} y={145} width={24} tex="x" color={disk?ink:axisColour}/>
    <Label x={140} y={15} width={24} tex="y" color={disk?axisColour:ink}/>
    <Label x={40} y={165} tex="-1" color={ink}/>
    <Label x={144} y={165} tex="0" color={ink}/>
    <Label x={86} y={23} width={70} tex="y=1" color={ink}/>
    <Label x={26} y={122} width={74} tex="y=x^2" color={ink}/>
    {!disk&&<line x1={x0} y1={y0} x2={x1} y2={y1} stroke={gold} strokeWidth={2} strokeDasharray="4 3"/>}
    <line data-section="" x1={x1} y1={y1} x2={x2} y2={y2} stroke={teal} strokeWidth="4"/>
    <circle cx={x1} cy={y1} r="4" fill={disk?ink:gold}/>
    <circle cx={x2} cy={y2} r="4" fill={teal}/>
    <polygon points={outline(outerArc)+" "+outline(innerArc.slice().reverse())} fill="#c5e8e5" fillRule="evenodd"/>
    <polyline data-outer="" points={outline(outerArc)} fill="none" stroke={teal} strokeWidth="2.5"/>
    {!disk&&<polyline data-inner="" points={outline(innerArc)} fill="none" stroke={gold} strokeWidth="2.5"/>}
    {u===1&&<circle cx={cx} cy={cy} r="3" fill={ink}/>}
    <line data-ray="" x1={nearX} y1={nearY} x2={farX} y2={farY} stroke={teal} strokeWidth="4"/>
    <circle cx={farX} cy={farY} r="4" fill={teal}/>
    {!disk&&<>
      <line data-hole="" x1={cx} y1={cy} x2={nearX} y2={nearY} stroke={gold} strokeWidth={2} strokeDasharray="4 3"/>
      <circle cx={nearX} cy={nearY} r="4" fill={gold}/>
    </>}
    {disk?<Label x={257} y={183} tex={"R=\\sqrt y"} width={118} color={teal}/>:<>
      <Label x={214} y={183} tex="R=1" width={74} color={teal}/>
      <Label x={293} y={183} tex="r=x^2" width={84} color={gold}/>
    </>}
  </svg>;
}

export default function RotationSlice({axis}:{axis:RotationAxis}){
  return <MovingFigure className="washer-slice rotation-slice">
    {reduced=><Section reduced={reduced} axis={axis}/>}
  </MovingFigure>;
}
