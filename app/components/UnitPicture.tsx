"use client";

import type {Pair} from "../lib/point-gap";
import {lineEnds} from "./GraphAxes";
import {circularPath,piRatio,polar} from "../lib/radians";
import {isAcute,pointFromParts,poleAngles,quadrant,specialPoint,triangle,type Acute,type UnitTask} from "../lib/trig-point";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
const ink="#203b54",grey="#8ca1b6",xColor="#936114",yColor="#176c82";
const origin:Pair=[101,109],radius=75;
const dot=([cx,cy]:Pair)=>({cx,cy});
const phase=(t:number,a:number,b:number)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
const m=String.raw;
function Axes({corner:[dx,dy],nameOpacity=1}:{corner:Pair;nameOpacity?:number}){
  return <>
    <circle data-unit="" {...dot(origin)} r={radius} stroke={grey} strokeWidth="1.6" fill="none"/>
    <path d="M7 109h187m-93-95v189" fill="none" stroke={grey} strokeWidth="1.5"/>
    <Label x={192} y={126} tex="x" width={24}/>
    <Label x={116} y={14} tex="y" width={24}/>
    <g className="tip-caption" opacity={nameOpacity}><Label x={101+dx*15} y={109+dy*17} tex="O" width={26}/></g>
  </>;
}
function Projection({task,t}:{task:Extract<UnitTask,{kind:"given"|"special"|"signs"}>;t:number}){
  const sweep=task.kind==="signs"?quadrant(task.quadrant):null;
  const given=task.kind==="given"?pointFromParts(task.point):null;
  const basic=task.kind==="special"?specialPoint(task.degrees):null;
  const a=sweep?sweep.from+(.16+.55*t)*Math.PI/2:task.kind==="special"?task.degrees*Math.PI/180*phase(t,0,.76):0;
  const {x,y}=given??(basic&&t>=.76?basic:{x:Math.cos(a),y:Math.sin(a)});
  const [cx,cy]=origin,u=radius*x,v=-radius*y;
  const p:Pair=[cx+u,cy+v];
  const cosOnly=task.kind==="given"&&task.ask==="cos";
  const k=given?phase(t,.1,.84):1;
  const offset=given?1-k:0;
  const size=task.kind==="special"&&task.degrees===0?phase(t,.1,.83):1;
  const shown=sweep||given&&k===1||t>=.83;
  const data=sweep??given??basic;
  const cxLabel=cx+(u===0?-22:Math.sign(u)*(Math.abs(u)>66?83:Math.abs(u)+19));
  const cyLabel=cy+(v===0?-24:Math.sign(v)*(Math.abs(v)>68?86:Math.abs(v)+16));
  const read=(l:"x"|"y",value:string)=>sweep?l+(value==="+"?">0":"<0"):"="+value;
  // A complete revolution briefly crosses the name of the origin.
  // Keep the point fixed while the radius passes over the lettering.
  const full=task.kind==="special"&&task.degrees===360;
  const nameOpacity=full?phase(18.5-(15*x-17*y),0,1.5):1;
  const turnSign=Math.sign(a);
  const arrowAngle=turnSign*Math.PI/4;
  const [ax,ay]=polar(origin,36,arrowAngle);
  return <>
    <Axes nameOpacity={nameOpacity} corner={sweep||given?[x<0?1:-1,y<0?-1:1]:[1,task.kind==="special"&&task.degrees<0?-1:1]}/>
    {sweep&&<>
      <path data-quarter="" d={circularPath(origin,radius,Math.PI/2)}
        transform={`rotate(${-90*(task.kind==="signs"?task.quadrant-1:0)} ${cx} ${cy})`} stroke={ink} strokeWidth="4" fill="none"/>
      {[sweep.from,sweep.to].map(q=><circle key={q} {...dot(polar(origin,radius,q))} fill="white" r="5" stroke={ink} strokeWidth="2.5"/>)}
    </>}
    {basic&&<path data-turn="" d={circularPath(origin,36,a)} stroke={ink} fill="none" strokeWidth="2"/>}
    {basic&&Math.abs(a)>Math.PI/4&&
      <path data-turn-direction={turnSign} d="M-5 -4L5 0L-5 4Z" fill={ink}
        opacity={phase(Math.abs(a),Math.PI/4+.06,Math.PI/4+.25)}
        transform={`translate(${ax} ${ay}) rotate(${-135*turnSign})`}/>}
    <line {...lineEnds([origin,p])} stroke={ink} strokeWidth="2"/>
    <path d={`M${cx} ${p[1]}H${p[0]}V${cy}`} stroke={grey} strokeDasharray="4 3" strokeWidth="1.8" fill="none"/>
    <line data-x="" x1={cx} x2={cx+u*size} y1={cy+v*offset} y2={cy+v*offset} stroke={xColor} strokeWidth="5"/>
    {!cosOnly&&<line data-y="" x1={cx+u*offset} x2={cx+u*offset} y1={cy} y2={cy+v} stroke={yColor} strokeWidth="5"/>}
    {full&&<circle {...dot(origin)} r="2.5" fill={ink}/>}
    <circle data-p="" {...dot(p)} r="5.5" fill={ink} stroke="white" strokeWidth="1.5"/>
    {!sweep&&(given||shown)&&<Label x={cxLabel} y={cyLabel} tex="P" width={30}/>}
    <Label x={265} y={31} tex={sweep?"r=1":"OP=1"} width={130}/>
    <Label x={265} y={cosOnly?98:76} tex={m`\cos\theta=x`} color={xColor} width={139}/>
    {shown&&data&&<Label x={265} y={cosOnly?135:111} tex={read("x",data.c)} color={xColor} width={139}/>}
    {!cosOnly&&<>
      <Label x={265} y={156} tex={m`\sin\theta=y`} color={yColor} width={139}/>
      {shown&&data&&<Label x={265} y={189} tex={read("y",data.s)} color={yColor} width={139}/>}
    </>}
  </>;
}
function Poles({symmetric,t}:{symmetric:boolean;t:number}){
  return <>
    <Axes corner={symmetric?[-1,1]:[1,1]}/>
    <path d="M101 34V184" stroke={yColor} strokeWidth="4"/>
    {poleAngles(symmetric).map((angle,i)=>{
      const upper=angle===90,r=upper?32:53;
      const u=phase(t,upper?0:.4,upper?.42:.93);
      const a=angle*Math.PI/180*u;
      const p=polar(origin,radius,a);
      return <g data-pole={angle} key={i}>
        <path d={circularPath(origin,r,a)} stroke={ink} strokeWidth="2.3" fill="none"/>
        <line {...lineEnds([origin,p])} stroke={ink} strokeWidth="2"/>
        <circle {...dot(p)} r="5.5" fill={ink} strokeWidth="1.5" stroke="white"/>
        {u===1&&<>
          <path d={`M110 ${p[1]}H210`} fill="none" stroke={grey} strokeWidth="1.6" strokeDasharray="4 4"/>
          <Label x={264} y={p[1]} tex={m`\theta=`+piRatio(angle)} width={132}/>
        </>}
      </g>;
    })}
    <Label x={264} y={109} tex="x=0" color={xColor} width={100}/>
  </>;
}
function ResizeTriangle({d,t}:{d:Acute;t:number}){
  const {x,y,r,u,v,w}=triangle(d);
  const {c,s}=specialPoint(d);
  const o:Pair=d===30?[31,110]:[31,186];
  const k=phase(t,.31,.89),unit=84;
  const factor=unit*(1-k+k/r);
  const p:Pair=[o[0]+x*factor,o[1]-y*factor];
  // Reflect about the altitude to complete the triangle. At 45 degrees
  // the two halves of a square meet along the diagonal.
  const vtx:Pair=d===30?[o[0]+unit*x,o[1]+unit*y]:d===45?[o[0],o[1]-unit]:[o[0]+2*unit,o[1]];
  const foot:Pair=[p[0],o[1]];
  return <>
    <path data-guide="" d={circularPath(o,unit,Math.PI/2)} fill="none" stroke={grey} strokeWidth="1.7"/>
    <path d={`M${o}h180M${o}v-${o[1]-12}`} stroke={grey} strokeWidth="1.5"/>
    <path data-whole="" d={`M${o}L${vtx}L${o[0]+x*unit} ${o[1]-y*unit}Z`}
      stroke={grey} strokeWidth="2" strokeDasharray="5 4" fill="none" opacity={1-.65*k}/>
    <path d={circularPath(o,22,d*Math.PI/180)} stroke={ink} strokeWidth="1.8" fill="none"/>
    <path d={`M${p[0]-10} ${o[1]}v-10h10`} stroke={ink} fill="none" strokeWidth="1.5"/>
    <line data-x="" {...lineEnds([o,foot])} stroke={xColor} strokeWidth="5"/>
    <line data-y="" {...lineEnds([foot,p])} stroke={yColor} strokeWidth="5"/>
    <line data-hyp="" {...lineEnds([o,p])} stroke={ink} strokeWidth="2.8"/>
    <circle {...dot(p)} r="4" fill={ink}/>
    <Label x={o[0]-15} y={o[1]+14} tex="O" width={25}/>
    <g data-vertex-label="" className="tip-caption"><Label x={p[0]+29} y={p[1]+2} tex="P" width={28}/></g>
    <Label x={278} y={34} tex={m`\theta=`+piRatio(d)} width={116}/>
    <Label x={278} y={86} tex={w+m`\to 1`} width={116}/>
    <Label x={278} y={134} tex={u+m`\to `+c} color={xColor} width={120}/>
    <Label x={278} y={185} tex={v+m`\to `+s} color={yColor} width={120}/>
  </>;
}
export function UnitDrawing({task,reduce}:{task:UnitTask;reduce:boolean}){
  const acute=task.kind==="special"&&isAcute(task.degrees)?task.degrees:null;
  const t=useSweep(reduce,task.kind==="given"?2700:task.kind==="special"&&task.degrees===0?1800:3900);
  const text=acute?"直角三角形の形を変えずに、斜辺と二辺を同じ割合で縮める。":
    task.kind==="poles"?"単位円と縦軸の交点では横座標がともに0。":
    task.kind==="signs"?"同じ象限の弧に沿って点が動いても、二つの座標の符号は変わらない。":
    task.kind==="special"?(task.degrees<0?"右端から時計回りに4分の3周して上端に進む。":
      task.degrees===360?"右端から反時計回りに1周し、同じ点に戻る。":"角に対応する軸上の点から余弦と正弦を読む。"):
    task.ask==="cos"?"点の横座標を横軸で読む。":"点までの横と縦の差を、それぞれ長さと向きを保って軸上に移す。";
  return <svg viewBox="0 0 340 220" data-time={t} role="img" aria-label={text}>
    {acute?<ResizeTriangle d={acute} t={t}/>:task.kind==="poles"?
      <Poles symmetric={task.symmetric} t={t}/>:<Projection task={task} t={t}/>}
  </svg>;
}
export default function UnitPicture({task}:{task:UnitTask}){
  return <MovingFigure className="unit-picture">
    {reduce=><UnitDrawing task={task} reduce={reduce}/>}
  </MovingFigure>;
}
