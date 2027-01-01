"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {dot,edge} from "./CircleMarks";
import {phase,type Point} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type PowerTask={mode:"inside"|"outside"|"tangent"};
const teal="#006c74",gold="#94500a",slate="#8299af";
const lerp=(P:Point,Q:Point,t:number):Point=>[P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t];
const mark=(P:Point,x:number,y:number,tex:string,color=teal)=>
  <Label x={P[0]+x} y={P[1]+y} tex={tex} width={84} height={32} color={color}/>;

export function crossingChords(){
  const P:Point=[156,90],s=12;
  const A:Point=[P[0]-6*s,P[1]],B:Point=[P[0]+10*s,P[1]];
  const C:Point=[P[0],P[1]-5*s],D:Point=[P[0],P[1]+12*s];
  const O:Point=[(A[0]+B[0])/2,(C[1]+D[1])/2];
  return {O,r:Math.hypot(O[0]-A[0],O[1]-A[1]),P,A,B,C,D,s};
}
// On rays from P, the two distances are the roots of the intersection
// equation. The projected center is their mean. At tangency the roots agree.
export function outsideSecant(tangent:boolean,p:number){
  const P:Point=[52,87],s=24;
  const A:Point=[P[0]+4*s,P[1]],B:Point=[P[0]+10*s,P[1]];
  const x=7,y=6.5*Math.SQRT2-x,k=40;
  const O:Point=[P[0]+s*x,P[1]+s*y],r=Math.sqrt(x*x+y*y-k)*s;
  const turn=Math.atan2(y,x)+Math.acos(Math.sqrt(k)/Math.hypot(x,y));
  const rad=tangent?turn*p:Math.PI/4;
  const u=Math.cos(rad),v=Math.sin(rad);
  const mid=x*u+y*v,span=tangent&&p===1?0:Math.sqrt(Math.max(0,mid*mid-k));
  const ray=(h:number):Point=>[P[0]+h*s*u,P[1]+h*s*v];
  return {O,r,P,A,B,C:ray(mid-span),D:ray(mid+span),s};
}
function Inside({t}:{t:number}){
  const {O,r,P,A,B,C,D}=crossingChords();
  const p=phase(t,.04,.4),q=phase(t,.51,.89);
  return <svg role="img" data-time={t} viewBox="0 0 360 268"
    aria-label="交点Pから左右に6と10、上下に5と12。どちらの積も60。">
    <circle data-outer="" cx={O[0]} cy={O[1]} r={r} fill="none" stroke={slate} strokeWidth="2.5"/>
    {edge(A,B,slate,2)}{edge(C,D,slate,2)}
    <g data-from-p="">
      {edge(P,lerp(P,A,p),teal,4)}{edge(P,lerp(P,B,p),teal,4)}
      {edge(P,lerp(P,C,q),gold,4)}{edge(P,lerp(P,D,q),gold,4)}
    </g>
    {dot(A,"A",-20,0)}{dot(B,"B",20,0)}{dot(P,"P",-16,19)}
    {dot(C,"C",-18,-12)}{dot(D,"D",-15,15)}
    {mark(lerp(P,A,.5),0,-19,"6")}{mark(lerp(P,B,.5),0,-19,"10")}
    {mark(lerp(P,C,.5),21,-1,"5",gold)}
    <g opacity={phase(t,.89,.99)}>{mark(lerp(P,D,.5),23,0,"12",gold)}</g>
  </svg>;
}
function Outside({t,tangent}:{t:number;tangent:boolean}){
  const p=phase(t,.06,.34),q=phase(t,.38,.92);
  const {O,r,P,A,B,C,D}=outsideSecant(tangent,q);
  const end=lerp(P,B,p);
  return <svg role="img" data-time={t} viewBox="0 0 360 265"
    aria-label={tangent?"PからAまで4、さらにBまで6で、全長は10。もう一本の割線を回すと二交点が接点Tで重なる。":
      "PからAまで4、さらにBまで6で、全長は10。もう一本の割線も同じPからCまでが5、Dまでが8。"}>
    <circle data-outer="" cx={O[0]} cy={O[1]} r={r} fill="none" stroke={slate} strokeWidth="2.5"/>
    {edge(P,B,slate,2)}
    <g data-whole="">{edge(P,end,teal,4)}</g>
    <path d={`M${P[0]},43V35H${end[0]}v8`} stroke={teal} strokeWidth={2.3} fill="none"/>
    {mark(lerp(P,A,.5),0,-21,"4")}{mark(lerp(A,B,.5),0,-21,"6")}
    <g opacity={phase(t,.34,.38)}>{mark(lerp(P,B,.5),0,-71,"PB=10")}</g>
    {tangent?<g opacity={phase(q,0,.17)}>
      <g data-secant="">{edge(P,D,gold,3.5)}</g>
      <circle cx={C[0]} cy={C[1]} r={5} fill={gold} stroke="#fff" strokeWidth={1.6}/>
      <circle cx={D[0]} cy={D[1]} r={5} fill={gold} stroke="#fff" strokeWidth={1.6}/>
      <g opacity={phase(t,.92,1)}>{dot(C,"T",-7,18)}
        {mark(lerp(P,C,.5),-34,23,"2\\sqrt{10}",gold)}
      </g>
    </g>:<>
      {edge(P,D,slate,2)}
      <g data-secant="">{edge(P,lerp(P,D,q),gold,4)}</g>
      <g opacity={phase(t,.92,1)}>
        <path d={`M${P[0]-25},${P[1]+25}l-7,7L${D[0]-32},${D[1]+32}l7,-7`} fill="none" stroke={gold} strokeWidth="2.3"/>
        {mark(lerp(P,D,.5),-59,55,"PD=8",gold)}
      </g>
      {mark(lerp(P,C,.5),-14,14,"5",gold)}
      {dot(C,"C",-17,9)}{dot(D,"D",5,19)}
    </>}
    {dot(P,"P",-19,1)}{dot(A,"A",-15,-20)}{dot(B,"B",19,-7)}
  </svg>;
}
function Model({mode,reduced}:{mode:PowerTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,mode==="inside"?3000:4200);
  return mode==="inside"?<Inside t={t}/>:<Outside t={t} tangent={mode==="tangent"}/>;
}
export default function PowerOfPoint({task}:{task:PowerTask}){
  return <MovingFigure className="power-of-point">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
