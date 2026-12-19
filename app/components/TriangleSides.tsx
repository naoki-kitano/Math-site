"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {offset,phase,type Point} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type SideTask={mode:"meet"|"opposite"|"inside"|"outside"};
const ink="#183452",teal="#176c82",gold="#936114",slate="#758ca1";
const scale=14,ab=9,ac=15,bc=16;
const projection=(ab*ab-ac*ac+bc*bc)/(2*bc),height=Math.sqrt(ab*ab-projection*projection);
const fraction=(p:Point,q:Point,r:number):Point=>[p[0]+(q[0]-p[0])*r,p[1]+(q[1]-p[1])*r];
const angle=([x,y]:Point,[u,v]:Point)=>Math.atan2(y-v,u-x)*180/Math.PI;
function edge(P:Point,Q:Point,color=ink,width=2.6,dash?:string){
  return <line x1={P[0]} y1={P[1]} x2={Q[0]} y2={Q[1]} stroke={color} strokeWidth={width} strokeDasharray={dash}/>;
}
function mark(P:Point,dx:number,dy:number,tex:string,color=ink){
  return <Label x={P[0]+dx} y={P[1]+dy} tex={tex} width={38} color={color}/>;
}
function arc(A:Point,P:Point,Q:Point,r:number,color:string){
  const start=fraction(A,P,r/Math.hypot(P[0]-A[0],P[1]-A[1]));
  const end=fraction(A,Q,r/Math.hypot(Q[0]-A[0],Q[1]-A[1]));
  return <path d={`M${start}A${r} ${r} 0 0 1 ${end}`} fill="none" stroke={color} strokeWidth="2.8"/>;
}
export function sideShape(outside=false){
  const B:Point=outside?[205,133]:[62,160],s=outside?7.25:scale;
  const C:Point=[B[0]+s*bc,B[1]],A:Point=[B[0]+s*projection,B[1]-height*s];
  const X=fraction(B,C,ab/(ab+(outside?-ac:ac)));
  return {A,B,C,X};
}
function Triangle({meet,t}:{meet:boolean;t:number}){
  const {A,B,C}=sideShape(),p=phase(t,.07,.84);
  const u=meet?offset(B,ab*scale,100+(angle(B,A)-100)*p):A;
  const v=meet?offset(C,ac*scale,140+(angle(C,A)-140)*p):A;
  const show=!meet||p===1;
  return <svg data-time={t} role="img" viewBox="0 0 352 210"
    aria-label={meet?"長さ16の辺の両端を中心に長さ9と15の辺を回すと、二つの先端が一直線上でない位置で重なる。":
      "最長辺は BC。両端 B と C から残る二辺をたどると、向かいの頂点 A に着く。"}>
    {edge(B,C,meet?ink:gold,3.5)}
    <g data-arm="9">{edge(B,u,meet?teal:ink)}</g>
    <g data-arm="15">{edge(C,v,meet?teal:ink)}</g>
    {meet?<g>
      <circle cx={u[0]} cy={u[1]} r="4" fill={teal}/>
      <circle cx={v[0]} cy={v[1]} r="4" fill={teal}/>
    </g>:<>
      {edge(B,fraction(B,A,p),teal,3)}
      {edge(C,fraction(C,A,p),teal,3)}
      <g opacity={phase(t,.76,.96)}>{arc(A,C,B,28,gold)}</g>
    </>}
    {mark(fraction(B,u,.5),-23,-5,"9",meet?teal:ink)}
    {mark(fraction(C,v,.5),17,-14,"15",meet?teal:ink)}
    {mark(fraction(B,C,.5),0,22,"16",meet?ink:gold)}
    {mark(B,-18,12,"B")}{mark(C,20,10,"C")}
    {show&&mark(A,0,-21,"A",meet?ink:gold)}
  </svg>;
}
function Split({outside,t}:{outside:boolean;t:number}){
  const {A,B,C,X}=sideShape(outside);
  const end=outside?fraction(A,C,-.85):C;
  const p=phase(t,.04,.49),q=phase(t,.51,.91),s=outside?7.25:scale;
  const [L,R]=outside?[B,end]:[C,B];
  return <svg role="img" data-time={t} viewBox={outside?"0 0 354 224":"0 0 354 243"}
    aria-label={outside?"外角の二等分線と辺 BC の延長の交点を E とする。CE の40から BE の24を除くと BC の16。":
      "内角の二等分線が辺 BC を D で分ける。BD の6と DC の10を合わせると BC の16。"}>
    {outside&&<>{edge(A,end,ink,2,"5 4")}{edge(X,B,slate,2)}</>}
    {edge(A,B,teal,3.2)}{edge(A,C,gold,3.2)}{edge(B,C,ink,3)}
    {arc(A,L,X,outside?24:29,ink)}{arc(A,X,R,outside?24:29,ink)}
    <g data-bisect={X.join(",")}>{edge(A,fraction(A,X,p))}</g>
    {mark(A,outside?18:0,-21,"A")}
    {mark(B,outside?0:-18,20,"B")}{mark(C,outside?0:15,20,"C")}
    {mark(fraction(A,B,.5),outside?-27:-23,outside?12:-5,"9",teal)}
    {mark(fraction(A,C,.5),outside?17:18,-15,"15",gold)}
    <g opacity={phase(t,.41,.55)}>
      {mark(X,0,20,outside?"E":"D")}
      <circle cx={X[0]} cy={X[1]} r={4} fill={ink}/>
    </g>
    {outside?<g>
      {mark(fraction(B,C,.5),0,19,"16")}
      <path data-part="CE" d={`M${X[0]} 192v7h${40*s*q}v-7`} stroke={gold} strokeWidth="2.7" fill="none"/>
      <path data-part="BE" d={`M${X[0]} 169v7h${24*s*q}v-7`} stroke={teal} strokeWidth="2.7" fill="none"/>
      <g opacity={phase(t,.86,.96)}>
        {mark(fraction(X,B,.5),0,27,"24",teal)}
        {mark(fraction(X,C,.5),0,80,"40",gold)}
      </g>
    </g>:<>
      <path d={`M${B[0]} 197v8h${bc*s}v-8`} fill="none" stroke={ink} strokeWidth="2"/>
      {mark(fraction(B,C,.5),0,63,"16")}
      <g data-part="BD">{edge(B,fraction(B,X,q),teal,5)}</g>
      <g data-part="DC">{edge(C,fraction(C,X,q),gold,5)}</g>
      <g opacity={phase(t,.86,.96)}>
        {mark(fraction(B,X,.5),0,21,"6",teal)}
        {mark(fraction(X,C,.5),0,21,"10",gold)}
      </g>
    </>}
  </svg>;
}
function Model({mode,reduced}:{mode:SideTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3200);
  return mode==="meet"||mode==="opposite"?<Triangle meet={mode==="meet"} t={t}/>:<Split outside={mode==="outside"} t={t}/>;
}
export default function TriangleSides({task}:{task:SideTask}){
  return <MovingFigure className="triangle-sides">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
