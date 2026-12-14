"use client";
import {useSweep} from "../lib/use-figure-motion";
import {phase,offset,type Point} from "../lib/chapter-geometry";
import {compassPath} from "../lib/compass";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

type Given="opposite"|"included";
const ink="#193653",teal="#007166",gold="#965414";
function segment(a:Point,b:Point,color:string,width=2.6,dash=false){
  return <line x1={a[0]} x2={b[0]} y1={a[1]} y2={b[1]} stroke={color} strokeWidth={width} strokeDasharray={dash?"4 3":undefined}/>;
}
function arc(p:Point,lo:number,hi:number,color:string){
  return <path d={compassPath(...p,24,[[lo,hi]])} stroke={color} strokeWidth={2.4} fill="none"/>;
}
function named(p:Point,id:string,dx:number,dy:number){
  return <g data-vertex={id}>
    <circle cx={p[0]} cy={p[1]} r="3" fill={ink}/>
    <Label x={p[0]+dx} y={p[1]+dy} tex={id} color={ink}/>
  </g>;
}

// Trace a whole opposite side with a ray from the angle's vertex.
function opposite(o:Point,p:Point,q:Point,t:number,color:string){
  if(t===0)return null;
  const tip:Point=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
  return <g data-trace={t}>
    {segment(p,tip,color,3.2)}
    {t<1&&<polygon points={[o,p,tip].join(" ")} fill={color} opacity=".15"/>}
  </g>;
}

function Triangle({task,reduced}:{task:Given;reduced:boolean}){
  const t=useSweep(reduced,3850);
  if(task==="opposite"){
    const a:Point=[58,148],b:Point=[244,148];
    const h=(b[0]-a[0])/(1+1/Math.sqrt(3));
    const c:Point=[a[0]+h,a[1]-h];
    const first=phase(t,0,.43),second=phase(t,.5,.93);
    return <svg viewBox="0 0 316 175" role="img" data-time={t}
      aria-label="角 A は 45 度で向かいの辺 BC は 4 ルート 2。角 B は 60 度で向かいの辺 AC が求める長さ。">
      <polyline points={[a,b,c,a].join(" ")} stroke={ink} fill="none" strokeWidth="1.6"/>
      {opposite(a,b,c,first,teal)}
      {opposite(b,a,c,second,gold)}
      {arc(a,0,45,teal)}{arc(b,120,180,gold)}
      {named(a,"A",-16,4)}{named(b,"B",16,4)}{named(c,"C",0,-16)}
      <Label tex="45^\circ" x={114} y={125} color={teal}/>
      <Label tex="4\sqrt{2}" x={242} y={81} color={teal} width={72}/>
      <Label tex="60^\circ" x={195} y={118} color={gold}/>
      <Label tex="AC" x={94} y={72} color={gold}/>
    </svg>;
  }
  const a:Point=[40,141],b:Point=[285,141],c=offset(a,105,60);
  const opening=phase(t,.18,.6),closing=phase(t,.64,.96);
  const tip=offset(a,105,60*opening);
  return <svg viewBox="0 0 316 175" role="img" data-time={t}
     aria-label="長さ 7 の AB と長さ 3 の AC の間の角は 60 度。両端を結ぶと BC が決まる。">
    {segment(a,b,teal)}
    {segment(a,tip,opening===1?teal:gold,2.6,opening<1)}
    {opening>0&&arc(a,0,opening*60,teal)}
    {named(a,"A",-16,4)}{named(b,"B",16,4)}
    <Label x={162} y={159} tex="7" color={teal}/>
    <Label x={offset(a,58,60*opening+21)[0]} y={offset(a,58,60*opening+21)[1]} tex="3" color={teal}/>
    {opening===1&&<>
      {named(c,"C",0,-17)}
      <Label x={87} y={116} tex="60^\circ" color={teal}/>
    </>}
    {closing>0&&<g data-close={closing}>
      {segment(c,[c[0]+(b[0]-c[0])*closing,c[1]+(b[1]-c[1])*closing],gold,3)}
      {closing===1&&<Label tex="BC" x={202} y={78} color={gold}/>}
    </g>}
  </svg>;
}

export default function TriangleChoice({task}:{task:Given}){
  return <MovingFigure className="triangle-choice">{reduced=><Triangle task={task} reduced={reduced}/>}</MovingFigure>;
}
