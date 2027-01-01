"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {dot,edge} from "./CircleMarks";
import {commonTangentPair,type Point} from "../content/matha-geometry-figures";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type CirclesTask={mode:"touch"|"cross"|"same"|"opposite"};
const teal="#006c74",gold="#94500a",ink="#183452";
const between=(A:Point,B:Point,k=.5):Point=>[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k];
const mark=(P:Point,x:number,y:number,tex:string,color=ink)=>
  <Label x={P[0]+x} y={P[1]+y} tex={tex} width={72} color={color}/>;
function pair(O:Point,P:Point,s:number){
  return <>
    <circle data-outer="large" cx={O[0]} cy={O[1]} r={5*s} fill="none" stroke={teal} strokeWidth={2.5}/>
    <circle data-outer="small" cx={P[0]} cy={P[1]} r={3*s} fill="none" stroke={gold} strokeWidth={2.5}/>
  </>;
}
export function twoCircles(touch:boolean,p:number){
  const d=touch?6-4*p:2+4*p,s=20;
  const O:Point=[135,115],P:Point=[O[0]+d*s,O[1]];
  const x=(d*d+5**2-3**2)/(2*d),y=Math.sqrt(Math.max(0,5**2-x*x));
  const A:Point=[O[0]+s*x,O[1]-s*y],B:Point=[A[0],O[1]+s*y];
  return {O,P,A,B,s};
}
function Intersections({t,touch}:{t:number;touch:boolean}){
  const p=phase(t,.15,.76);
  const {O,P,A,B,s}=twoCircles(touch,p);
  const X=touch?A:P;
  return <svg data-time={t} role="img" viewBox="0 0 360 265" aria-label={touch?
    "半径5と3の円の中心を近づけ、中心間距離を2にすると二交点が一つの接点Tに重なる。":
    "内接している二円の中心を離して距離を6にすると、接点が二つの交点A、Bに分かれる。"}>
    {pair(O,P,s)}
    {edge(O,P)}
    {p===1&&<g opacity={phase(t,.76,.95)}>
      {edge(O,A,teal,3)}{edge(P,A,gold,3)}
      {touch&&edge(O,P)}
      <path d={`M${O[0]},220v8H${X[0]}v-8`} stroke={ink} strokeWidth="2.3" fill="none"/>
      {mark(between(O,X),0,132,touch?"OT=5":"OP=6")}
      {touch?<>{mark(between(O,P),0,20,"2")}{mark(between(P,A),0,20,"3",gold)}</>:<>
        {mark(between(O,A),-7,-19,"5",teal)}{mark(between(P,A),19,-10,"3",gold)}
      </>}
    </g>}
    <g data-intersections="">
      {[A,B].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r="5.5" fill={ink} stroke="white" strokeWidth="1.5"/>)}
    </g>
    {p!==1&&<g opacity={1-phase(t,.04,.14)}>
      {dot(O,"O",touch?-18:0,touch?1:-21)}{dot(P,"P",touch?20:0,touch?1:-21)}
    </g>}
    <circle cx={O[0]} cy={O[1]} r={3.5} fill={teal}/>
    <circle cx={P[0]} cy={P[1]} r={3.5} fill={gold}/>
    {p===1&&<g opacity={phase(t,.76,.88)}>
      {dot(O,"O",touch?0:-18,touch?-21:1)}{dot(P,"P",touch?0:20,touch?-21:1)}
      {touch?dot(A,"T",20,0):<>{dot(A,"A",3,-23)}{dot(B,"B",3,23)}</>}
    </g>}
  </svg>;
}
export function translatedTangent(inner:boolean,k:number){
  const src=commonTangentPair(inner,5,3,10),s=16;
  const fit=([x,y]:Point):Point=>[96+x*s,120-y*s];
  const O=fit(src.O),P=fit(src.P),H=fit(src.H),T=fit(src.T),U=fit(src.U);
  const V=between(T,H,k),W=between(U,P,k);
  return {O,P,H,T,U,V,W,s};
}
function Tangent({t,inner}:{t:number;inner:boolean}){
  const k=phase(t,.12,.84),show=phase(t,.84,.95);
  const {O,P,T,U,H,V,W,s}=translatedTangent(inner,k);
  const [x,y]=between(H,O,12/((inner?8:2)*s));
  const [a,b]=between(H,P,12/Math.hypot(H[0]-P[0],H[1]-P[1]));
  const normal=(M:Point,d:number)=>between(M,[M[0]+H[0]-P[0],M[1]+H[1]-P[1]],d/Math.hypot(H[0]-P[0],H[1]-P[1]));
  const gap=inner?39:42;
  return <svg role="img" data-time={t} viewBox="0 0 360 219" aria-label={inner?
    "内共通接線の接点間の線分TUを平行に移す。UがPに重なるとTはHへ移り、OHは半径の和8。":
    "外共通接線の接点間の線分TUを平行に移す。UがPに重なるとTはHへ移り、OHは半径の差2。"}>
    {pair(O,P,s)}
    {edge(O,P)}{edge(O,T,teal)}{edge(P,U,gold)}
    {edge(T,U,ink,3.2)}
    <polygon points={`${T} ${U} ${W} ${V}`} fill={teal} opacity=".07"/>
    <g data-parallel="">
      {edge(T,V,gold,3.5)}
      {edge(V,W,ink,3.2)}
    </g>
    <g opacity={show}>
      <polygon points={`${O} ${P} ${H}`} fill={gold} opacity=".1"/>
      <path d={`M${x},${y}L${x+a-H[0]},${y+b-H[1]}L${a},${b}`} stroke={ink} strokeWidth={2.2} fill="none"/>
      {edge(O,H,teal,3.5)}
      <path data-span="" d={`M${normal(O,gap-7)}L${normal(O,gap)}L${normal(H,gap)}L${normal(H,gap-7)}`} fill="none" stroke={teal} strokeWidth={2.3}/>
      {dot(H,"H",inner?6:-19,inner?-20:-12)}
    </g>
    {dot(O,"O",-14,18)}{dot(P,"P",17,17)}
    {dot(T,"T",inner?-5:0,inner?-23:-21)}{dot(U,"U",inner?-16:15,inner?15:-18)}
    {mark(between(O,P),-27,21,"10")}
    {mark(between(P,U),inner?17:23,inner?17:1,"3",gold)}
    <g opacity={show}>
      {mark(normal(between(O,H),inner?71:60),0,0,inner?"8":"2",teal)}
    </g>
    <g opacity={1-phase(t,.05,.12)+show}>
      {mark(between(O,T),inner?-15:21,inner?-16:-1,"5",teal)}
    </g>
  </svg>;
}
function Model({mode,reduced}:{mode:CirclesTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3600);
  return mode==="touch"||mode==="cross"?<Intersections t={t} touch={mode==="touch"}/>:<Tangent t={t} inner={mode==="opposite"}/>;
}
export default function TwoCircles({task}:{task:CirclesTask}){
  return <MovingFigure className="two-circles">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
