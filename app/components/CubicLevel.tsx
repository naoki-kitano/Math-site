"use client";
import {crossing,levelProblems,rootPlot,type FixedLevel,type LevelTask} from "../content/cubic-level";
import {valueAt,slopeAt,type Cubic} from "../lib/polynomial-variation";
import {useMemo} from "react";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#153553",teal="#007665",ochre="#97550b",grey="#8296ac";
const unit=(t:number)=>Math.max(0,Math.min(1,t));
const count=levelProblems.count;
const cuts=[count.left,-1,1,count.right];
const zeros=cuts.slice(1).map((b,i)=>crossing(count.curve,cuts[i],b));
const scales={
  count:[165,150,67,28],decreasing:[168,119,77,13.5],minimum:[42,169,118,29]
} as const;
const captions={
  count:"山は横軸より上、谷は下。増加、減少、増加の三つの区間で横軸を一度ずつ横切る。",
  decreasing:"右下がりの曲線が直線y=3と交わるのはx=−1。高さが3以上の部分を横軸に移すと、−1とその左側。",
  minimum:"xが0以上の部分をたどる。下から近づけた水平線は、x=1のときだけ高さ0で曲線に触れる。"
};

// The two endpoint tangents determine the exact cubic segment.
function segment(curve:Cubic,x:(u:number)=>number,y:(v:number)=>number){
  return (a:number,b:number)=>{
    const h=(b-a)/3;
    const f=(u:number)=>valueAt(curve,u);
    return `M${x(a)} ${y(f(a))} C${x(a+h)} ${y(f(a)+slopeAt(curve,a)*h)} ${x(b-h)} ${y(f(b)-slopeAt(curve,b)*h)} ${x(b)} ${y(f(b))}`;
  };
}

function CountRoots({curve,reduced}:{curve:Cubic;reduced:boolean}){
  const {turns,cuts,zeros,x,y}=useMemo(()=>rootPlot(curve),[curve]);
  const f=(u:number)=>valueAt(curve,u);
  const path=segment(curve,x,y);
  const t=useSweep(reduced,5500);
  const end=(i:number)=>cuts[i]+unit((t-.32*i)/.28)*(cuts[i+1]-cuts[i]);
  const position=Math.max(...cuts.slice(0,-1).map((_,i)=>t>=.32*i?end(i):cuts[0]));
  const spoken=`左から増加、減少、増加。極大値${f(turns[0])}、極小値${f(turns[1])}。`+
    (turns.some(u=>f(u)===0)?"横軸に接する点は一度だけ数える。":"")+`横軸との共有点は${zeros.length}個。`;
  return <svg role="img" aria-label={spoken} viewBox="0 0 340 232" data-time={t}>
    <path d={`M10 ${y(0)}H309 M${x(0)} 9V191`} stroke={grey} fill="none" strokeWidth="1.5"/>
    <Label x={324} y={y(0)} tex="x" width={28}/>
    <Label x={x(0)+18} y={16} tex="y" width={30}/>
    {turns.map(u=><g key={u} data-extreme={u}>
      {u!==0&&<line x1={x(u)} x2={x(u)} y1={y(f(u))} y2="195" stroke={grey} strokeWidth="1.5" strokeDasharray="4 4"/>}
      <Label x={x(u)} y={213} tex={`f(${u})=${f(u)}`} width={106} color={ink}/>
    </g>)}
    <path data-underlay="" d={path(cuts[0],cuts[3])} fill="none" stroke="#a1b5c7" strokeWidth="2.5"/>
    {cuts.slice(0,-1).map((a,i)=>t>.32*i&&<path key={i} data-section={i}
      d={path(a,end(i))} fill="none" stroke={i===1?ochre:teal} strokeWidth="3.2"/>)}
    {turns.map(u=>f(u)!==0&&<rect data-turn={u} key={u} x={x(u)-4} y={y(f(u))-4} width="8" height="8" fill={ink}/>)}
    {zeros.map((u,i)=>position>=u-1e-9&&<g key={i}>
      {turns.includes(u)&&<circle data-contact="" cx={x(u)} cy={y(0)} r="9" fill="none" stroke="#514495" strokeWidth="1.6"/>}
      <circle data-zero={i} cx={x(u)} cy={y(0)} r="5.5" fill="#514495" stroke="white" strokeWidth="1.3"/>
    </g>)}
  </svg>;
}

function Trace({goal,reduced}:FixedLevel&{reduced:boolean}){
  const {curve,left,right}=levelProblems[goal];
  const [ox,oy,sx,sy]=scales[goal];
  const x=(u:number)=>ox+sx*u,y=(v:number)=>oy-sy*v;
  const f=(u:number)=>valueAt(curve,u);
  const path=segment(curve,x,y);
  const t=useSweep(reduced,goal==="count"?5900:4200);
  const ends=goal==="count"?[left,-1,1,right]:[left,1,right];
  const split=unit((t-.02)/.32),extend=unit((t-.38)/.3),drop=unit((t-.7)/.21);
  const level=unit((t-.63)/.28);
  const height=y(f(-1)),start=x(-1);
  return <svg role="img" aria-label={captions[goal]} viewBox="0 0 340 232" data-time={t}>
    <path d={`M13 ${oy}H310 M${ox} 9V221`} stroke={grey} strokeWidth="1.3"/>
    <Label x={324} y={oy} tex="x" width={26}/>
    <Label x={ox+17} y={16} tex="y" width={30}/>
    <path data-underlay="" d={path(left,right)} fill="none" stroke={goal==="decreasing"?ink:"#b6c6cf"} strokeWidth="2.5"/>
    {goal!=="decreasing"&&ends.slice(1).map((b,i)=>{
      const a=ends[i];
      const u=unit((t-.32*i)/.28),v=a+(b-a)*u;
      if(!u)return null;
      return <path key={i} data-section={i} d={path(a,v)} fill="none" stroke={f(b)>f(a)?teal:ochre} strokeWidth="3.2"/>;
    })}
    {goal==="count"&&<>
      {[-1,1].map(u=><g key={u}>
        <rect data-turn={u} x={x(u)-4} y={y(f(u))-4} width="8" height="8" fill={ink}/>
        <Label x={x(u)} y={y(f(u))+u*26} tex={`(${u},${f(u)})`} width={88}/>
      </g>)}
      {zeros.map((z,i)=>t>=.32*i+.28*(z-ends[i])/(ends[i+1]-ends[i])&&
        <circle key={i} data-zero={i} cx={x(z)} cy={oy} r="5.5" fill="#514495" stroke="white" strokeWidth="1.3"/>)}
    </>}
    {goal==="decreasing"&&<>
      <Label x={264} y={height-24} tex={`y=${f(-1)}`} width={70} color={ochre}/>
      <line data-bound="" x1="309" y1={height} x2={309-293*split} y2={height} stroke={ochre} strokeWidth="2.5"/>
      {split===1&&<>
        <path data-selected="" d={path(-1,-1+(left+1)*extend)} stroke={teal} strokeWidth="4.5" fill="none"/>
        <line data-projection="" x1={start} y1={height} x2={start} y2={height+(oy-height)*drop} stroke={ink} strokeWidth="1.6" strokeDasharray="4 3"/>
        <circle cx={start} cy={height} r="5" fill={ink}/>
      </>}
      {drop===1&&<>
        <line data-answer-ray="" x1={start} y1={oy} x2="19" y2={oy} stroke={teal} strokeWidth="4"/>
        <path d={`M12 ${oy}l11 -6v12z`} fill={teal}/>
        <circle cx={start} cy={oy} r="5" fill={teal}/>
        <Label x={start} y={oy+25} tex="-1"/>
      </>}
    </>}
    {goal==="minimum"&&<>
      <rect data-endpoint="" x={ox-4} y={y(f(0))-4} width="8" height="8" fill={ink}/>
      <Label x={81} y={y(f(0))-22} tex={`(0,${f(0)})`} width={78}/>
      <line data-contact-level="" x1="15" x2="308" y1={oy+37*(1-level)} y2={oy+37*(1-level)}
        stroke={ink} opacity={level>0?1:0} strokeDasharray={level<1?"5 4":undefined} strokeWidth="2.2"/>
      {level===1&&<>
        <circle data-min="" cx={x(1)} cy={oy} r="5.5" fill={ink} stroke="white" strokeWidth="1.2"/>
        <Label x={x(1)} y={oy+27} tex="(1,0)" width={80}/>
      </>}
    </>}
  </svg>;
}

export default function CubicLevel({task}:{task:LevelTask}){
  return <MovingFigure className="rate-picture" data-passage="cubic-level">
    {reduced=>task.goal==="roots"?<CountRoots curve={task.curve} reduced={reduced}/>:<Trace {...task} reduced={reduced}/>}
  </MovingFigure>;
}
