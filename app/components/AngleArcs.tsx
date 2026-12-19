"use client";
import {MovingFigure} from "./MovingFigure";
import {arc,degrees,dot,edge,wedge} from "./CircleMarks";
import {offset,phase,type Point} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ArcTask={mode:"center"|"opposite"|"cyclic"|"test"};
type Mode=ArcTask["mode"];
const teal="#006c74",gold="#94500a",slate="#8299af";
export function angleShape(mode:Mode){
  const test=mode==="test",quad=test||mode==="cyclic";
  const O:Point=test?[180,108]:[180,121],r=test?75:91;
  const half=quad?68:62;
  const L=offset(O,r,270-half),R=offset(O,r,270+half),U=offset(O,r,90);
  // Moving just the fourth vertex preserves the given angle at U.
  const V:Point=test?[O[0],R[1]+(R[0]-O[0])/Math.tan(43*Math.PI/180)]:offset(O,r,270);
  return {O,L,R,U,V,r,half,quad,test};
}
const descriptions:Record<Mode,string>={
  center:"同じ弧ABをたどると中心の角が124度、円周上のCの角が62度開く。",
  opposite:"Cから見た弧ABとDから見た弧ABを合わせると一周。二つの円周角は62度と118度。",
  cyclic:"向かい合うAとCから見た二つの弧BDで一周。角Aが68度、角Cが112度。",
  test:"角Aは68度、角Cは86度。三点A、B、Dを通る円を描くと、Cはその外にある。"
};
function Model({mode,reduced}:{mode:Mode;reduced:boolean}){
  const {O,L,R,U,V,r,half,quad,test}=angleShape(mode);
  const center=mode==="center",t=useSweep(reduced,center||test?3200:4900);
  const p=test?1:phase(t,.04,center ? .87 : .45),q=phase(t,.5,.93);
  const theta=270-half+2*half*p,phi=270+half+2*(180-half)*q;
  const X=offset(O,r,theta),Y=offset(O,r,phi);
  const lower=test?86:180-half;
  const first=center?gold:teal;
  return <svg data-time={t} role="img" viewBox="0 -4 360 250" aria-label={descriptions[mode]}>
    {test?<path data-fit={phase(t,.1,.91)} d={arc(O,r,90,359.99*phase(t,.1,.91))}
      fill="none" stroke={slate} strokeWidth={2.5}/>:
      <circle cx={O[0]} cy={O[1]} r={r} stroke={slate} strokeWidth={2} fill="none"/>}
    {edge(U,L)}{edge(U,R)}
    {center?<>{edge(O,L)}{edge(O,R)}</>:<>{edge(V,L)}{edge(V,R)}</>}
    {!test&&<>
      <path data-small="" d={arc(O,r,270-half,2*half*p)} fill="none" stroke={first} strokeWidth={5.2}/>
      {!center&&<path data-large="" d={arc(O,r,270+half,2*(180-half)*q)} fill="none" stroke={gold} strokeWidth={5.2}/>}
    </>}
    {!test&&p<1&&<g data-sweep="first">{edge(U,X,teal)}
      {center&&edge(O,X,gold)}<circle cx={X[0]} cy={X[1]} r={5} fill={first}/></g>}
    {!center&&!test&&q>0&&q<1&&<g data-sweep="second">{edge(V,Y,gold)}
      <circle cx={Y[0]} cy={Y[1]} r={5} fill={gold}/></g>}
    {wedge(U,27,270-half/2,half*p,teal)}
    {center?wedge(O,27,270-half,2*half*p,gold):
      wedge(V,test?18:24,90-lower/2,lower*(test?1:q),gold)}
    {dot(U,quad?"A":"C",0,-18)}
    {dot(L,quad?"B":"A",-19,7)}{dot(R,quad?"D":"B",19,7)}
    {center?dot(O,"O",22,-12,1-phase(t,.39,.46)+phase(t,.87,.98)):dot(V,quad?"C":"D",0,18)}
    <g opacity={test?1:center?phase(t,.87,.96):phase(t,.93,.99)}>
      {degrees(U,59,half,teal)}
    </g>
    <g opacity={test?1:phase(t,center ? .87 : .93,.99)}>
      {center?degrees(O,56,2*half,gold):degrees(V,test?-52:-51,lower,gold)}
    </g>
  </svg>;
}
export default function AngleArcs({task}:{task:ArcTask}){
  return <MovingFigure className="angle-arcs">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
