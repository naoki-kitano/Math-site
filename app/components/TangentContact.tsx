"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {arc,dot,edge,wedge} from "./CircleMarks";
import {offset,phase,type Point} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ContactTask={mode:"leg"|"reflect"|"chord"|"straight"};
const teal="#006c74",gold="#94500a",slate="#8299af";
const at=(P:Point,Q:Point,k=.5):Point=>[P[0]+(Q[0]-P[0])*k,P[1]+(Q[1]-P[1])*k];
const distance=(P:Point,Q:Point)=>Math.hypot(P[0]-Q[0],P[1]-Q[1]);
function corner(P:Point,V:Point,Q:Point){
  const [x,y]=at(V,P,13/distance(P,V)),[u,v]=at(V,Q,13/distance(Q,V));
  return <path data-right="" d={`M${x},${y}L${x+u-V[0]},${y+v-V[1]}L${u},${v}`} fill="none" stroke={teal} strokeWidth={2.3}/>;
}
function mark(P:Point,dx:number,dy:number,tex:string,color=teal){
  return <Label x={P[0]+dx} y={P[1]+dy} tex={tex} color={color} width={58}/>;
}
export function tangentShape(fold:boolean){
  const O:Point=[123,118],r=fold?88:96,h=fold?r*5/3:r*5/4;
  const P:Point=[O[0]+h,O[1]],x=r*r/h,y=Math.sqrt(r*r-x*x);
  const T:Point=[O[0]+x,O[1]-y],U:Point=[T[0],O[1]+y];
  return {O,P,T,U,r};
}
function Contact({fold,t}:{fold:boolean;t:number}){
  const {O,P,T,U,r}=tangentShape(fold);
  const p=phase(t,.04,fold ? .25 : .52),q=phase(t,.36,.91);
  const mirror=at(T,U,(1-Math.cos(q*Math.PI))/2);
  return <svg role="img" data-time={t} viewBox="0 0 360 236" aria-label={fold?
    "二つの接点に半径を引く。共通な斜辺OPで折り返すと接点TとUが重なる。":
    "半径OTを引くと接線PTと直角になる。斜辺OPが15、半径が12、残る辺PTが9。"}>
    <circle data-outer="" cx={O[0]} cy={O[1]} r={r} fill="none" stroke={slate} strokeWidth={2.2}/>
    {edge(O,P,teal)}{edge(P,T,gold,3.5)}{fold&&edge(P,U,gold,3.5)}
    <g data-radius="">
      {edge(O,at(O,T,p),teal)}
      {fold&&edge(O,at(O,U,p),teal)}
    </g>
    <g opacity={phase(p,.97,1)}>{corner(O,T,P)}{fold&&corner(O,U,P)}</g>
    {fold?<g opacity={phase(t,.26,.33)}>
      <polygon points={`${O} ${P} ${T}`} fill={teal} fillOpacity=".07"/>
      <g data-fold="">
        <polygon points={`${O} ${P} ${mirror}`} fill={teal} fillOpacity=".16"/>
        {edge(P,mirror,gold,4)}{edge(O,mirror,teal)}
      </g>
    </g>:<g opacity={phase(t,.59,.92)}>
      <polygon points={`${O} ${P} ${T}`} fill={teal} fillOpacity=".1"/>
    </g>}
    {dot(O,"O",-19,0)}{dot(P,"P",21,0)}{dot(T,"T",14,-17)}
    {fold?<>{dot(U,"U",14,17)}
      {mark(at(T,P),15,-16,"12",gold)}
      <g opacity={phase(t,.91,1)}>{mark(at(U,P),15,16,"12",gold)}</g>
    </>:<>
      {mark(at(O,P),0,20,"15")}
      <g opacity={phase(t,.52,.62)}>{mark(at(O,T),-13,-17,"12")}</g>
      <g opacity={phase(t,.88,1)}>{mark(at(P,T),19,-15,"9",gold)}</g>
    </>}
  </svg>;
}
export function chordShape(){
  const O:Point=[180,107],r=87;
  return {O,r,A:offset(O,r,-90),B:offset(O,r,38),C:offset(O,r,154),T:[323,194] as Point,S:[37,194] as Point};
}
function Chord({straight,t}:{straight:boolean;t:number}){
  const {O,r,A,B,C,T,S}=chordShape();
  const p=phase(t,.04,straight ? .42 : .86),q=phase(t,.52,.92);
  const M=offset(O,r,-90+128*p);
  const phi=Math.atan2(C[1]-A[1],A[0]-C[0])*180/Math.PI;
  return <svg role="img" data-time={t} viewBox="0 0 360 232" aria-label={straight?
    "直線SATの上側を弦ABが64度と116度に分ける。":
    "弧ABに沿って弦を動かすと、接線ATとの角とCから見た円周角は同じ64度まで開く。"}>
    <circle data-outer="" cx={O[0]} cy={O[1]} r={r} fill="none" stroke={slate} strokeWidth={2.3}/>
    {edge(A,T)}{edge(A,B)}
    {straight?<>{edge(A,S)}
      {wedge(A,37,64,116*q,gold)}
      {q>0&&q<1&&<g data-rotate="">{edge(A,offset(A,90,64+116*q),gold)}</g>}
      {dot(S,"S",-17,0)}
      <g opacity={phase(t,.92,.99)}>{mark(offset(A,69,122),0,0,"116^\\circ",gold)}</g>
    </>:<>
      {edge(A,C)}{edge(C,B)}
      <path d={arc(O,r,-90,128*p)} fill="none" stroke={teal} strokeWidth={5}/>
      {p>0&&p<1&&<g data-rotate="">{edge(C,M,teal)}{edge(A,M,teal)}
        <circle cx={M[0]} cy={M[1]} r={5} fill={teal}/></g>}
      {wedge(C,28,phi,64*p,teal)}
      {dot(C,"C",-20,-7)}
      <g opacity={phase(t,.86,.95)}>{mark(offset(C,57,phi+32),0,0,"64^\\circ")}</g>
    </>}
    {wedge(A,37,0,64*p,teal)}
    {straight&&p<1&&<g data-start="">{edge(A,offset(A,90,64*p),teal)}</g>}
    {dot(A,"A",0,20)}{dot(B,"B",17,-14)}{dot(T,"T",17,0)}
    <g opacity={phase(p,.99,1)}>{mark(offset(A,123,27),0,0,"64^\\circ")}</g>
  </svg>;
}
function Model({mode,reduced}:{mode:ContactTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,mode==="leg"?3000:4000);
  return mode==="leg"||mode==="reflect"?<Contact fold={mode==="reflect"} t={t}/>:<Chord straight={mode==="straight"} t={t}/>;
}
export default function TangentContact({task}:{task:ContactTask}){
  return <MovingFigure className="tangent-contact">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
