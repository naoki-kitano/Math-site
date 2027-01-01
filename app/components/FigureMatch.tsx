"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {offset,phase,type Point} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type MatchTask={mode:"parallel"|"hinge"|"area"}|{mode:"scale";givenShort?:true};
const ink="#183452",teal="#176c82",gold="#936114",grey="#879caf";
function edge(a:Point,b:Point,color=ink,width=2.5){
  return <line x1={a[0]} x2={b[0]} y1={a[1]} y2={b[1]} stroke={color} strokeWidth={width}/>;
}
function vertex([x,y]:Point,dx:number,dy:number,name:string){
  return <Label x={x+dx} y={y+dy} tex={name} width={36} color={ink}/>;
}
function fan(o:Point,r:number,a:number,color:string){
  const s=offset(o,r,0),e=offset(o,r,a);
  return <path d={`M${o}L${s}A${r} ${r} 0 0 0 ${e}Z`} fill={color} fillOpacity={.22} stroke={color} strokeWidth="2"/>;
}

function Parallel({t}:{t:number}){
  const a:Point=[202,57],b=offset(a,111,242),p=phase(t,.12,.87);
  const o=offset(a,111*p,242);
  return <svg data-time={t} role="img" viewBox="0 0 350 204"
    aria-label="上の交点の右上にある62度の角を、横切る直線に沿って平行移動し、下の同位角に重ねる。">
    {edge(offset(a,60,62),offset(b,48,242))}
    {[a,b].map((pt,i)=><g key={i}>
      {edge([20,pt[1]],[329,pt[1]])}
      <path d={`M68 ${pt[1]-7}l10 7 -10 7`} fill="none" stroke={ink} strokeWidth="2.4"/>
      {fan(pt,35,62,i?gold:teal)}
      <Label x={pt[0]+60} y={pt[1]-30} tex={i&&p<1?"x":"62^\\circ"} color={i?gold:teal} width={64}/>
    </g>)}
    <g data-slide={o.join(",")}>{fan(o,35,62,teal)}</g>
  </svg>;
}

function triangle(position:Point,ratio:number,turn:number,height:number){
  return [offset(position,height*ratio,75+turn),position,offset(position,100*ratio,turn)] as const;
}
function Similarity({t,givenShort}:{t:number;givenShort?:true}){
  const side=givenShort?50:60;
  const p=phase(t,.09,.86);
  const [A,B,C]=triangle([34,144],1,0,side),[D,E,F]=triangle([201,152],1.5,24,side);
  const [u,v,w]=triangle([34+167*p,144+8*p],1+p/2,24*p,side);
  return <svg data-time={t} role="img" viewBox="0 0 365 187"
    aria-label={givenShort?"AB の 4 が DE の 6 になるように三角形を拡大して重ねます。BC の 8 が EF の 12 になります。":"三角形ABCを回して1.5倍し、三角形DEFに重ねる。BCの10がEFの15に、ABの6がDEの9に対応する。"}>
    {edge(A,B,gold,3.5)}{edge(B,C,teal,3.5)}{edge(A,C)}
    {edge(D,E,gold,3.5)}{edge(E,F,teal,3.5)}{edge(D,F)}
    <g opacity={.77}>
      <polygon data-shape="" points={[u,v,w].map(l=>l.join(",")).join(" ")} fill={teal} fillOpacity=".14"/>
      {edge(u,v,gold,5)}{edge(v,w,teal,5)}{edge(u,w,ink)}
    </g>
    {vertex(A,0,-21,"A")}{vertex(B,-14,18,"B")}{vertex(C,5,22,"C")}
    {vertex(D,0,-20,"D")}{vertex(E,-5,18,"E")}{vertex(F,10,-15,"F")}
    <Label x={21} y={112} tex={givenShort?"4":"6"} color={gold} width={35}/>
    <Label x={84} y={165} tex={givenShort?"8":"10"} color={teal}/>
    <rect x={158} y={89} width="24" height="24" rx="9" fill="white" fillOpacity={.93}/>
    <Label x={170} y={101} tex={givenShort?"6":p<1?"x":"9"} color={gold} width={36}/>
    <Label x={280} y={144} tex={givenShort?(p<1?"x":"12"):"15"} color={teal}/>
  </svg>;
}

function Hinge({t}:{t:number}){
  const o:Point=[126,158],end:Point=[276,158],goal=offset(o,100,60);
  const turn=phase(t,.12,.88),a=115-55*turn,tip=offset(o,100,a);
  const label=offset(tip,23,90);
  return <svg data-time={t} role="img" viewBox="0 0 360 199"
    aria-label="二辺だけでは長さ2の辺の先を動かせる。間の角も合わせると頂点が重なり、合同になる。">
    <path d={`M${o}L${offset(o,100,115)}`} stroke={grey} strokeWidth="1.7" strokeDasharray="4 5" fill="none"/>
    <path d={`M${goal}L${o}L${end}Z`} stroke={grey} strokeWidth="2.5" strokeDasharray="6 4" fill="#f3f6fa"/>
    <path d={`M${offset(o,100,115)}A100 100 0 0 1 ${goal}`} stroke={grey} strokeWidth="1.7" fill="none" strokeDasharray="4 4"/>
    {fan(o,30,60,gold)}
    {edge(o,end,teal,3)}{edge(end,tip)}{edge(o,tip,gold,3)}
    <circle data-end="" cx={tip[0]} cy={tip[1]} r="5" fill={gold}/>
    <Label x={label[0]} y={label[1]} tex="2" width={38} color={gold}/>
    <Label x={201} y={178} tex="3" color={teal}/>
  </svg>;
}

function Area({t}:{t:number}){
  return <svg data-time={t} role="img" viewBox="0 0 356 201" aria-label="縦 1、横 3 の長方形が横に三枚、その列が三段。大きい長方形は縦 3、横 9 です。">
    <rect x="42" y="56" width="270" height="90" fill="none" stroke={grey} strokeWidth="1.8" strokeDasharray="5 4"/>
    {Array.from({length:9},(_,i)=>{
      const r=Math.floor(i/3),c=i%3,first=i===0;
      const start=r?.35+.17*r:.13*c;
      return <g key={i} data-tile={i} opacity={first?1:phase(t,start,start+.13)}>
        <rect x={42+90*c} y={56+30*r} width="90" height="30" fill={first?gold:teal} fillOpacity={first?.2:.1} stroke={first?gold:teal} strokeWidth="2"/>
      </g>;
    })}
    <path d="M42 48V40H132V48" stroke={gold} strokeWidth="2" fill="none"/>
    <Label x={87} y={19} tex="3" color={gold} height={37}/>
    <Label x={20} y={71} tex="1" color={gold} width={35}/>
    <g opacity={phase(t,.29,.42)}>
      <path d="M42 155V162H312V155" stroke={teal} strokeWidth="2" fill="none"/>
      <Label x={177} y={182} tex="9" color={teal} height={36}/>
    </g>
    <g opacity={phase(t,.74,.89)}>
      <Label x={335} y={101} tex="3" color={teal} width={34}/>
    </g>
  </svg>;
}
function Model({task,reduced}:{task:MatchTask;reduced:boolean}){
  const {mode}=task;
  const t=useSweep(reduced,3400);
  if(mode==="scale")return <Similarity t={t} givenShort={task.givenShort}/>;
  if(mode==="area")return <Area t={t}/>;
  if(mode==="parallel")return <Parallel t={t}/>;
  return <Hinge t={t}/>;
}
export default function FigureMatch({task}:{task:MatchTask}){
  return <MovingFigure className="figure-match">{reduced=><Model task={task} reduced={reduced}/>}</MovingFigure>;
}
