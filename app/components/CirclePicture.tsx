"use client";
import {circleFrame,throughFrame,type CircleConstruction,type ThroughPoint} from "../lib/circle-construction";
import type {Pair} from "../lib/point-gap";
import {useFigureMotion,useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#153553",teal="#006c60",amber="#9a520a",grey="#60768a";
const here=([cx,cy]:Pair)=>({cx,cy});
const edge=([x1,y1]:Pair,[x2,y2]:Pair)=>({x1,y1,x2,y2});

function Diameter({a,b,c,turn,tip,start,end,spread}:Extract<ReturnType<typeof circleFrame>,{method:"diameter"}>){
  const x=(b[0]-c[0])/94,y=(b[1]-c[1])/94;
  return <>
    <line {...edge(a,b)} stroke={grey} strokeWidth="2" data-base=""/>
    <line {...edge(a,start)} data-half="A" stroke={amber} strokeWidth="3.5"/>
    <line {...edge(b,end)} data-half="B" stroke={amber} strokeWidth="3.5"/>
    <circle {...here(c)} r="94" stroke={teal} fill="none" strokeWidth="3" data-circumference=""
      strokeDasharray={`${turn*94} ${2*Math.PI*94+1}`} transform={`rotate(${Math.atan2(y,x)*180/Math.PI} ${c[0]} ${c[1]}) translate(0 ${2*c[1]}) scale(1 -1)`}/>
    <g opacity={spread===1?1:0}>
      <line {...edge(c,tip)} data-radius="" stroke={amber} strokeWidth="3"/>
      <circle {...here(tip)} r="4" fill={teal}/>
      <circle {...here(c)} r="4" fill={ink}/>
      <circle cx={c[0]-22*y} cy={c[1]+22*x} r="10.5" fill="#fff"/>
      <Label x={c[0]-22*y} y={c[1]+22*x} tex="C"/>
    </g>
    <circle {...here(a)} r="4" fill={ink}/><circle {...here(b)} r="4" fill={ink}/>
    <Label x={a[0]-21*x} y={a[1]-21*y} tex="A"/>
    <Label x={b[0]+21*x} y={b[1]+21*y} tex="B"/>
  </>;
}

function Third({a,b,c,o,n,end,r,reveal}:Extract<ReturnType<typeof circleFrame>,{method:"triple"}>){
  const leg=Math.min(11,(r+c[1]-o[1])*.69);
  const arm=(p:Pair):Pair=>{
    const k=10/Math.hypot(p[0]-n[0],p[1]-n[1]);
    return [(p[0]-n[0])*k,(p[1]-n[1])*k];
  };
  const [u,v]=arm(o),[h,k]=arm(end);
  return <>
    <line {...edge(o,a)} stroke={grey} strokeWidth="2" data-base=""/>
    <path d={`M175 22V${o[1]+20}`} stroke={grey} strokeWidth="2" strokeDasharray="5 4"/>
    <path d={`M175 ${o[1]+leg}h${leg}v${-leg}`} stroke={grey} fill="none" strokeWidth="1.6"/>
    <g opacity={reveal}>
      <line {...edge(o,b)} stroke={grey} strokeWidth="2"/>
      <line {...edge(n,end)} stroke={grey} strokeWidth="2" strokeDasharray="5 4" data-second-bisector=""/>
      <path data-square="" d={`M${n[0]+u} ${n[1]+v}l${h} ${k} ${-u} ${-v}`} stroke={grey} fill="none" strokeWidth="1.6"/>
      <line {...edge(c,b)} stroke={amber} strokeWidth="2.7" data-radius="B"/>
    </g>
    <circle {...here(c)} r={r} stroke={teal} strokeWidth="3" fill="none" data-circumference=""/>
    <line {...edge(o,c)} stroke={amber} strokeWidth="2.7" data-radius="O"/>
    <line {...edge(a,c)} stroke={amber} strokeWidth="2.7" data-radius="A"/>
    {[a,b,o,c].map((p,i)=><circle key={i} {...here(p)} r="4.6" fill={ink}/>)}
    <Label x={o[0]-17} y={o[1]+14} tex="O"/>
    <Label x={a[0]+17} y={a[1]+14} tex="A"/>
    <Label x={b[0]+(b[0]<158?-16:b[0]>192?16:0)} y={b[1]-19} tex="B"/>
    <Label x={c[0]+(b[0]>c[0]?31:21)} y={c[1]-(b[0]>c[0]?12:17)} tex="C"/>
  </>;
}

function Trace({task,reduced}:{task:CircleConstruction;reduced:boolean}){
  const time=useSweep(reduced,task.method==="triple"?4850:4250);
  const frame=circleFrame(task,time);
  const label=task.method==="triple"?
    "二点O、Aを通る円の中心Cは線分OAの垂直二等分線上にある。線分OBの垂直二等分線との交点で、円はBも通る。":
    "直径ABの中点Cを中心に、CBと同じ長さを保って一周すると、A、Bを通る円になる。";
  return <svg role="img" aria-label={label} data-time={time} viewBox="0 0 350 272">
    {frame.method==="triple"?<Third {...frame}/>:<Diameter {...frame}/>}
  </svg>;
}
export default function CirclePicture({task}:{task:CircleConstruction}){
  return <MovingFigure className="circle-picture" data-passage="circle">
    {reduced=><Trace task={task} reduced={reduced}/>}
  </MovingFigure>;
}

export function RadiusExample({reduced}:{reduced:boolean}){
  const {system}=useFigureMotion();
  const time=useSweep(system||reduced,5250);
  const start=Math.atan2(3,4);
  const angle=start+Math.PI*2*time;
  const radius=92,c:Pair=[154,128],p:Pair=[c[0]+radius*Math.cos(angle),c[1]-radius*Math.sin(angle)];
  const show=time===1||time===0;
  return <svg className="m2-geometry-svg circle-picture" role="img" data-time={time} viewBox="0 0 350 256"
    aria-label="半径2を保って円周上の点Pを動かす。中心Cからの横の差はxひく1、縦の差はyたす1。二乗和は4で一定。">
    <circle {...here(c)} r={radius} stroke="#bed0dc" strokeWidth="2" fill="none"/>
    <circle {...here(c)} r={radius} stroke={ink} strokeWidth="2.5" fill="none"
      transform={`rotate(${-start*180/Math.PI} ${c[0]} ${c[1]}) translate(0 256) scale(1 -1)`}
      strokeDasharray={`${2*Math.PI*radius*time} ${2*Math.PI*radius+1}`}/>
    <line {...edge(c,[p[0],c[1]])} stroke={teal} strokeWidth="3" data-side="x"/>
    <line {...edge([p[0],c[1]],p)} stroke={amber} strokeWidth="3" data-side="y"/>
    <line {...edge(c,p)} stroke={ink} strokeWidth="2.7" data-radius=""/>
    <circle {...here(c)} r="4.4" fill={ink}/>
    <circle {...here(p)} r="4.4" fill={ink}/>
    <Label x={p[0]+21*Math.cos(angle)} y={p[1]-21*Math.sin(angle)} tex="P"/>
    <circle cx="132" cy="147" r="11" fill="#fff"/>
    <Label x={132} y={147} tex="C"/>
    {show&&<>
      <Label x={191} y={151} tex="x-1" width={80} color={teal}/>
      <Label x={276} y={96} tex="y+1" width={80} color={amber}/>
      <Label x={184} y={80} tex="2"/>
    </>}
  </svg>;
}

function RadiusTrace({task,reduced}:{task:ThroughPoint;reduced:boolean}){
  const time=useSweep(reduced,4800);
  const {dx,dy,c,p,turn,tip,start,label,along,rise}=throughFrame(task,time);
  const corner:Pair=[p[0],c[1]];
  const rotating=turn>0&&turn<2*Math.PI;
  const detail=`中心Cから点Pまでの横と縦の長さは${Math.abs(dx)}と${Math.abs(dy)}。半径CPの長さを保って一周すると、点Pを通る円になります。`;
  return <svg viewBox="0 0 340 236" role="img" data-time={time} aria-label={detail}>
    <line {...edge(c,[c[0]+(p[0]-c[0])*along,c[1]])} data-side="x" strokeDasharray="5 3" stroke={teal} strokeWidth="2.5"/>
    <line {...edge(corner,[p[0],c[1]+(p[1]-c[1])*rise])} data-side="y" strokeDasharray="5 3" stroke={amber} strokeWidth="2.5"/>
    {rise===1&&<>
      <path d={`M${p[0]-Math.sign(dx)*9} ${c[1]}v${-Math.sign(dy)*9}h${Math.sign(dx)*9}`} fill="none" stroke={grey} strokeWidth="1.5"/>
      <line {...edge(c,p)} stroke={ink} strokeWidth="2"/>
    </>}
    <circle {...here(c)} data-circumference="" r="81" fill="none" stroke={teal} strokeWidth="3"
      strokeDasharray={`${turn*81} ${2*Math.PI*81+1}`}
      transform={`rotate(${-start*180/Math.PI} ${c[0]} ${c[1]}) translate(0 ${2*c[1]}) scale(1 -1)`}/>
    <g opacity={rise===1?1:0}>
      <line {...edge(c,tip)} data-radius="" stroke={ink} strokeWidth="3"/>
      <circle {...here(tip)} r="4" fill={teal}/>
    </g>
    <circle {...here(c)} r="4.5" fill={ink} data-given="C"/>
    <circle {...here(p)} r="4.5" fill={ink} data-given="P"/>
    <Label x={label[0]} y={label[1]} tex="P"/>
    {!rotating&&<>
      <Label x={c[0]-19*Math.sign(dx)} y={c[1]+17*Math.sign(dy)} tex="C"/>
      {along===1&&<Label x={(p[0]+c[0])/2} y={c[1]+18*Math.sign(dy)} color={teal} tex={String(Math.abs(dx))}/>}
      {rise===1&&<Label x={c[0]+105*Math.sign(dx)} y={(p[1]+c[1])/2} color={amber} tex={String(Math.abs(dy))}/>}
    </>}
  </svg>;
}

export function RadiusPicture({task}:{task:ThroughPoint}){
  return <MovingFigure className="circle-picture" data-passage="radius">
    {reduced=><RadiusTrace task={task} reduced={reduced}/>}
  </MovingFigure>;
}
