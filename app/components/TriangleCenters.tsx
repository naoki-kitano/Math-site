"use client";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel,MovingFigure} from "./MovingFigure";
import type {RatioPoint} from "../lib/triangle-ratios";

export type CenterTask={mode:"in"|"out"|"right";n:number};
const teal="#006c74",gold="#94500a",ink="#233e5c";
const clamp=(t:number)=>Math.max(0,Math.min(1,t));
const tau=Math.PI*2;
function at([x,y]:RatioPoint,r:number,t:number):RatioPoint{
  return [x+r*Math.cos(t),y+r*Math.sin(t)];
}
function Point({point:[x,y],name,dx,dy,visible=1}:{
  point:RatioPoint;name:string;dx:number;dy:number;visible?:number;
}){
  return <g opacity={visible}>
    <circle cx={x} cy={y} r="3.6" fill={ink} data-center-mark={name}/>
    <FigureLabel x={x+dx} y={y+dy} tex={name} width={33}/>
  </g>;
}

function CircleSweep({inner,n,t}:{inner:boolean;n:number;t:number}){
  // In a 3-4-5 triangle the inradius is one unit. In the other
  // construction the three endpoints lie on one circumscribed circle.
  const o:RatioPoint=inner?[132,136]:[180,120];
  const r=inner?50:90;
  const start=inner?Math.PI/2:-Math.PI/2;
  const turns=inner?[0,.25,(tau-Math.atan2(4,3)-start)/tau]:[0,1/3,13/20];
  const ends=turns.map(p=>at(o,r,start+p*tau));
  const A:RatioPoint=inner?[82,36]:ends[0];
  const B:RatioPoint=inner?[82,186]:ends[2];
  const C:RatioPoint=inner?[282,186]:ends[1];
  const p=clamp((t-.08)/.85),tip=at(o,r,start+p*tau);
  // During construction, keep the radius at its given value. Reveal
  // each further radius only when the circle has reached its endpoint.
  return <svg viewBox="0 0 360 235" data-time={t} role="img"
    aria-label={inner?`内心 I から各辺への垂線は内接円の半径。長さは ${n}。`:
      `外心 O から頂点 A へ引く長さ ${n} の半径を回すと、B と C を通る。`}>
    <path d={`M${A}L${B}L${C}Z`} fill="#f5f9fb" stroke={ink} strokeWidth={2}/>
    <circle data-sweep cx={o[0]} cy={o[1]} r={r} fill="none" stroke={teal}
      strokeWidth={2.2} strokeDasharray={`${tau*r*p} ${tau*r}`}
      transform={`rotate(${inner?90:-90} ${o[0]} ${o[1]})`}/>
    {ends.map(([x,y],i)=>{
      const angle=start+turns[i]*tau;
      const a=at([x,y],11,angle+Math.PI),b=at([x,y],11,angle+(i===0?-1:1)*Math.PI/2);
      const u=at(b,11,angle+Math.PI);
      return <g data-radial={i} key={i} opacity={i?clamp((p-turns[i])*24):1}>
        <line x1={o[0]} x2={x} y1={o[1]} y2={y} stroke={i?teal:gold} strokeWidth={3}/>
        {inner&&<path d={`M${a}L${u}L${b}`} fill="none" stroke={ink} strokeWidth={1.8}/>}
      </g>;
    })}
    <line data-rotating x1={o[0]} x2={tip[0]} y1={o[1]} y2={tip[1]}
      stroke={teal} opacity={p===1||p===0?0:.85} strokeWidth={1.8} strokeDasharray="4 3"/>
    <Point name={inner?"I":"O"} point={o} dx={inner?-11:1} dy={inner?-15:19}/>
    {!inner&&<>
      <Point name="A" point={A} dx={0} dy={-17}/>
      <Point name="B" point={B} dx={-18} dy={7}/>
      <Point name="C" point={C} dx={18} dy={7}/>
    </>}
    <FigureLabel x={inner?150:199} y={inner?157:94} tex={String(n)} color={gold}/>
  </svg>;
}

function Rectangle({n,t}:{n:number;t:number}){
  const A:RatioPoint=[82,38],B:RatioPoint=[82,185],C:RatioPoint=[278,185],D:RatioPoint=[278,38],O:RatioPoint=[180,111.5];
  const side=clamp(t*3.2),diagonal=clamp((t-.34)*2.8),center=clamp((t-.7)*6);
  return <svg viewBox="0 0 360 228" data-time={t} role="img"
    aria-label={`直角三角形 ABC を補って長方形 ABCD を作る。斜辺 AC の長さは ${n}。等しい対角線 AC、BD の共通の中点 O は A、B、C から等距離。`}>
    <path d={`M${A}L${B}L${C}Z`} stroke={ink} fill="#eef7f8" strokeWidth="2"/>
    <path d="M82 171h14v14" fill="none" stroke={ink} strokeWidth="2"/>
    <path data-complete d={`M${A}h${196*side}M${C}v-${147*side}`} stroke={ink} strokeWidth="2" strokeDasharray="5 4"/>
    <line x1={A[0]} x2={C[0]} y1={A[1]} y2={C[1]} stroke={gold} strokeWidth="3"/>
    <line data-diagonal x1={B[0]} y1={B[1]} x2={B[0]+196*diagonal} y2={B[1]-147*diagonal} stroke={teal} strokeWidth="3"/>
    <Point name="A" point={A} dx={-18} dy={-7}/>
    <Point name="B" point={B} dx={-18} dy={7}/>
    <Point name="C" point={C} dx={18} dy={7}/>
    <Point name="D" point={D} dx={18} dy={-7} visible={clamp((side-.85)*7)}/>
    <Point name="O" point={O} dx={0} dy={-24} visible={center}/>
    <FigureLabel x={180} y={17} tex={`AC=${n}`} width={116} color={gold}/>
  </svg>;
}
function Construct({task,reduced}:{task:CenterTask;reduced:boolean}){
  const t=useSweep(reduced,2600);
  return task.mode==="right"?<Rectangle n={task.n} t={t}/>:
    <CircleSweep inner={task.mode==="in"} n={task.n} t={t}/>;
}
export default function TriangleCenters({task}:{task:CenterTask}){
  return <MovingFigure className="triangle-centers">{reduced=><Construct task={task} reduced={reduced}/>}</MovingFigure>;
}
