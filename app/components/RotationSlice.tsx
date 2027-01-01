"use client";

import {rotationSlice,sweepRing,type RotationTask,type WasherPoint} from "../lib/washer";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const ink="#122944",teal="#006e77",gold="#955014",axisColour="#993963";
const plot=([x,y]:WasherPoint,left:boolean):WasherPoint=>[(left?140:30)+x*100,145-y*100];
const parabola=Array.from({length:65},(_,i)=>{
  const x=i/64-1;
  return plot([x,x*x],true).join(",");
}).join(" ");
// Parameterize by height so the last part of the curve is smooth at x=1.
const radical=Array.from({length:65},(_,i)=>{
  const y=1-i/64;
  return plot([1-y*y,y],false).join(",");
}).join(" ");

function Region({task}:{task:RotationTask}){
  if(task==="disk"||task==="ring"){
    const disk=task==="disk";
    const boundary=disk?radical:"30,45 130,45";
    return <>
      <polygon points={`30,145 ${boundary}`} fill="#ddf3ef"/>
      <polyline points={boundary+(disk?"":" 30,145")} fill="none" stroke={ink} strokeWidth="2"/>
      <path d="M30 151V30" stroke="#8798ad" strokeWidth="1.5"/>
      <path data-axis="" d="M15 145H151" stroke={axisColour} strokeWidth="3"/>
      <Label x={165} y={145} width={24} tex="x" color={axisColour}/>
      <Label x={30} y={15} width={24} tex="y" color={ink}/>
      <Label x={26} y={165} tex="0" color={ink}/>
      <Label x={130} y={165} tex="1" color={ink}/>
      <Label x={106} y={20} width={124} tex={disk?"y=\\sqrt{1-x}":"y=1"} color={ink}/>
      {disk?<Label x={10} y={45} width={24} tex="1" color={ink}/>
        :<Label x={123} y={116} width={60} tex="y=x" color={ink}/>}
      <Label x={disk?105:80} y={169} width={32} tex={disk?"\\tfrac34":"\\tfrac12"} color={ink}/>
    </>;
  }
  return <>
    <polygon points={`140,45 ${parabola}`} fill="#ddf3ef"/>
    <polyline points={parabola} fill="none" stroke={ink} strokeWidth="2"/>
    <path d="M40 45H140" stroke={ink} strokeWidth="2"/>
    <path d="M20 145H159 M140 151V30" stroke="#8798ad" strokeWidth="1.5" fill="none"/>
    <path data-axis="" d={task==="y"?"M140 145V30":"M20 145H159"} stroke={axisColour} strokeWidth="3"/>
    <Label x={171} y={145} width={24} tex="x" color={task==="y"?ink:axisColour}/>
    <Label x={140} y={15} width={24} tex="y" color={task==="y"?axisColour:ink}/>
    <Label x={40} y={165} tex="-1" color={ink}/>
    <Label x={144} y={165} tex="0" color={ink}/>
    <Label x={86} y={23} width={70} tex="y=1" color={ink}/>
    <Label x={26} y={122} width={74} tex="y=x^2" color={ink}/>
  </>;
}

function Section({task,reduced}:{task:RotationTask;reduced:boolean}){
  const t=useSweep(reduced,5200);
  const horizontal=task==="y",left=horizontal||task==="x";
  const slice=rotationSlice(task),disk=slice.inner===0;
  const [x0,y0]=plot(slice.foot,left),[x1,y1]=plot(slice.near,left),[x2,y2]=plot(slice.far,left);
  const {turn,view,innerArc,outerArc}=sweepRing(slice.outer,slice.inner,t);
  const f=Math.min(1,t/.22),u=f*f*(3-2*f);
  const cx=x0+(257-x0)*u,cy=y0+(94-y0)*u,scale=100-37*u;
  // z is signed depth in the rotated plane, h is distance along the
  // initial radius. A horizontal cut points left, a vertical one up.
  const project=([z,h]:WasherPoint)=>horizontal?[cx-scale*h,cy+scale*z]:[cx+scale*z,cy-scale*h];
  const outline=(points:WasherPoint[])=>points.map(p=>project(p).join(",")).join(" ");
  const [nearX,nearY]=project(innerArc.at(-1)!);
  const [farX,farY]=project(outerArc.at(-1)!);
  // Once the sweep is complete, measure both radii from the centre.
  // Turn the inner radius aside so it cannot obscure the outer radius.
  const a=turn-Math.PI/2*Math.max(0,(t-.82)/.18);
  const [rx,ry]=project([slice.inner*Math.sin(a)*Math.sin(view),slice.inner*Math.cos(a)]);
  const description=horizontal
    ?"横の線分の右端は回転軸上にある。左端が円周を描き、線分は円板全体を通る。"
    :disk?"縦の線分の下端は回転軸上にある。上端が円周を描き、線分は円板全体を通る。"
    :"縦の線分の上端が外周を、下端が穴の縁を描く。どちらの半径も中心から測る。";
  return <svg viewBox="-12 0 350 207" role="img" aria-label={description}
    data-rotation-axis={horizontal?"y":"x"} data-time={t} data-view={view} data-angle={turn}>
    <Region task={task}/>
    {!disk&&<line x1={x0} y1={y0} x2={x1} y2={y1} stroke={gold} strokeWidth={2} strokeDasharray="4 3"/>}
    <line data-section="" x1={x1} y1={y1} x2={x2} y2={y2} stroke={ink} strokeWidth="4"/>
    <circle cx={x1} cy={y1} r="4" fill={disk?ink:gold}/>
    <circle cx={x2} cy={y2} r="4" fill={teal}/>
    <polygon points={outline(outerArc)+" "+outline(innerArc.slice().reverse())} fill="#c5e8e5" fillRule="evenodd"/>
    <polyline data-outer="" points={outline(outerArc)} fill="none" stroke={teal} strokeWidth="2.5"/>
    {!disk&&<polyline data-inner="" points={outline(innerArc)} fill="none" stroke={gold} strokeWidth="2.5"/>}
    <line data-ray="" x1={nearX} y1={nearY} x2={farX} y2={farY} stroke={t<.82?ink:teal} strokeWidth="4"/>
    <circle cx={farX} cy={farY} r="4" fill={teal}/>
    {!disk&&<>
      {t>=.82&&<line data-extension="" x1={cx} y1={cy} x2={nearX} y2={nearY} stroke={teal} strokeWidth="4"/>}
      {u===1&&<line data-hole="" x1={cx} y1={cy} x2={rx} y2={ry} stroke={gold} strokeWidth={t<.82?2:3} strokeDasharray={t<.82?"4 3":undefined}/>}
      <circle cx={rx} cy={ry} r="4" fill={gold}/>
    </>}
    {u===1&&<circle cx={cx} cy={cy} r="3" fill={ink}/>}
    {disk?<Label x={257} y={183} tex={horizontal?"R=\\sqrt y":"R=\\sqrt{1-x}"} width={138} color={teal}/>:<>
      <Label x={214} y={183} tex="R=1" width={74} color={teal}/>
      <Label x={293} y={183} tex={left?"r=x^2":"r=x"} width={84} color={gold}/>
    </>}
  </svg>;
}

export default function RotationSlice({task}:{task:RotationTask}){
  return <MovingFigure className="washer-slice rotation-slice">
    {reduced=><Section task={task} reduced={reduced}/>}
  </MovingFigure>;
}
