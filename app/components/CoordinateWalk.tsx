"use client";
import type {StepDrawing} from "../content/lessons";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const ink="#17334a",teal="#007666",gold="#92560b";
type Point=Extract<StepDrawing,{kind:"coordinates"}>["task"];
type Pair=Extract<StepDrawing,{kind:"straight-angle"}>["task"];

// Keep the same axes and ticks when the straight line is added. The only
// possible height on the line at this x is then directly above/below the dot.
function Trace({task,reduced}:{task:Point;reduced:boolean}){
  const {tex:name,x,y,slope}=task;
  const time=useSweep(reduced,2250);
  const ox=162,oy=y < -3 ? 90 : 172;
  const X=(n:number)=>ox+18*n,Y=(n:number)=>oy-18*n;
  const right=x>0,above=y>0;
  const graph=slope!==undefined;
  const h=graph?slope*x:y;
  const horizontal=Math.min(1,2*time),vertical=Math.max(0,2*time-1);
  const tipX=X(x*horizontal),tipY=Y(h*vertical);
  const side=right?1:-1;
  const originBelow=above&&y<3;
  const action=graph
    ?`横の位置を固定し、直線上の高さ ${h} と点 ${name} の高さ ${y} を比べる。`
    :`原点から${right?"右":"左"}に ${Math.abs(x)}、${above?"上":"下"}に ${Math.abs(y)} 進むと点 ${name} に着く。`;
  return <svg viewBox="0 0 300 228" role="img" aria-label={action} data-time={time}>
    <path d={`M25 ${oy}H274 M${ox} 29V218`} stroke="#738ca0" fill="none" strokeWidth="1.4"/>
    {Array.from({length:17},(_,i)=>i-9).map(i=>i!==0&&<g key={i} stroke="#738ca0">
      {X(i)>25&&X(i)<274&&<path d={`M${X(i)} ${oy-3}v6`}/>}
      {Y(i)>=29&&Y(i)<=218&&<path d={`M${ox-3} ${Y(i)}h6`}/>}
    </g>)}
    <Label x={286} y={oy} tex="x" width={24}/>
    <Label x={ox} y={14} tex="y" width={20}/>
    <Label x={ox+(originBelow?side*18:-side*15)} y={oy+(originBelow?16:-15)} tex="O" width={24}/>
    {graph&&<>
      <path d={`M${X((oy-23)/18/slope)} 23L${X((oy-218)/18/slope)} 218`} stroke={ink} strokeWidth="2.6"/>
      <Label x={239} y={68} tex={`y=${slope}x`} width={94} color={ink}/>
    </>}
    <Label x={X(x)} y={oy+(h>0?15:-16)} tex={String(x)} color={teal} width={40}/>
    <line data-horizontal="" x1={ox} y1={oy} x2={tipX} y2={oy} stroke={teal} strokeWidth="3"/>
    <line data-vertical="" x1={tipX} y1={oy} x2={tipX} y2={tipY} stroke={teal} strokeWidth="3" strokeDasharray={graph?"5 3":undefined}/>
    {(graph||time===1)&&<>
      <line x1={X(x)} x2={ox} y1={Y(y)} y2={Y(y)} stroke={gold} strokeDasharray="4 3" strokeWidth="1.7"/>
      <Label x={ox-side*(graph&&h*y<0?44:21)} y={Y(y)} tex={String(y)} color={gold} width={40}/>
      <circle data-position={name} cx={X(x)} cy={Y(y)} r="7" fill="white" stroke={gold} strokeWidth="2.6"/>
      <Label x={X(x)+side*20} y={Y(y)} tex={name} color={gold} width={24}/>
    </>}
    {graph&&time===1&&h!==y&&<>
      <line x1={X(x)} x2={ox} y1={Y(h)} y2={Y(h)} stroke={teal} strokeDasharray="4 3" strokeWidth="1.8"/>
      <Label x={ox-side*21} y={Y(h)} tex={String(h)} color={teal} width={40}/>
    </>}
    <circle data-tip="" cx={tipX} cy={tipY} r="4.5" fill={teal}/>
  </svg>;
}
export function CoordinateWalk({task}:{task:Point}){
  return <MovingFigure className="coordinate-walk">{reduced=><Trace task={task} reduced={reduced}/>}</MovingFigure>;
}

// The second arc is left unnumbered until the learner opens the answer.
export function StraightAngle({task,hideAnswer=false}:{task:Pair;hideAnswer?:boolean}){
  const {side,angle}=task;
  const right=side==="right"?angle:180-angle;
  const theta=right*Math.PI/180;
  const point=(t:number,r:number)=>({x:150+r*Math.cos(t),y:106-r*Math.sin(t)});
  const d=point(theta,91);
  const given=`直線上に左から A、B、C。B から右上の D に半直線を引く。角 ${side==="left"?"ABD":"DBC"} は ${angle} 度。`;
  return <figure className="moving-figure straight-angle">
    <svg viewBox="0 0 300 142" role="img" aria-label={given+(hideAnswer?"":`もう一方の角は ${180-angle} 度。`)} fill="none">
      <path d={`M18 106H282M150 106L${d.x} ${d.y}`} stroke={ink} strokeWidth="2.2"/>
      {[32,150,268].map((x,i)=><g key={x}>
        <circle cx={x} cy={106} r={3.4} fill={ink}/>
        <Label x={x} y={125} tex={"ABC"[i]} width={26}/>
      </g>)}
      <circle cx={d.x} cy={d.y} r={3.4} fill={ink}/>
      <Label x={d.x+17} y={d.y} tex="D" width={26}/>
      {(["left","right"] as const).map(which=>{
        const left=which==="left",known=side===which;
        const color=known?ink:teal;
        const r=left?24:32,end=point(theta,r),pos=point((theta+(left?Math.PI:0))/2,left?57:70);
        return <g key={which}>
          <path d={`M${150+(left?-r:r)} 106A${r} ${r} 0 0 ${left?1:0} ${end.x} ${end.y}`} stroke={color} strokeWidth="2"/>
          {(known||!hideAnswer)&&<Label {...pos} width={64} tex={`${left?180-right:right}^\\circ`} color={color}/>}
        </g>;
      })}
    </svg>
  </figure>;
}
