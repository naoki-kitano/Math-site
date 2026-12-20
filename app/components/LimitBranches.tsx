"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type LimitBranchesTask={mode:"near"|"far"|"factor"};

// Parameterize each branch by |x|. A trajectory must never cross the pole.
const graph=(far:boolean,x:number)=>far?Math.hypot(x,1)/x:1/x;
const X=(far:boolean,x:number)=>187+x*(far?29:52);
const Y=(far:boolean,y:number)=>123-y*(far?35:25);
function branch(far:boolean,sign:number){
  const start=far ? .36 : .24,end=far?5.25:2.95;
  return Array.from({length:121},(_,i)=>{
    const x=sign*start*(end/start)**(i/120);
    return `${i?"L":"M"}${X(far,x).toFixed(3)} ${Y(far,graph(far,x)).toFixed(3)}`;
  }).join("");
}
const curves=[false,true].map(far=>[branch(far,-1),branch(far,1)]);
function Branches({t,far}:{t:number;far:boolean}){
  const p=phase(t,.06,.91),u=far ? .4*12.5**p : 2.7*10**(-p);
  const tick=far?4:1;
  return <svg viewBox="0 0 384 246" data-time={t} role="img"
    aria-label={far?"正の側で右へ進むと高さは1へ、負の側で左へ進むと高さはマイナス1へ近づきます。":
      "分母を右から0に近づけると逆数は正の向きに、左から0に近づけると負の向きに、限りなく大きさを増します。"}>
    <path d="M187 8V238M15 123H354" fill="none" stroke={ink} strokeWidth="1.7"/>
    <Label x={362} y={101} width={38} tex="x"/>
    <Label x={164} y={17} width={38} tex="y"/>
    {[-1,1].map((sign,i)=>{
      const x=sign*u,y=graph(far,x),cx=X(far,x),cy=Y(far,y);
      const color=i?teal:gold,unit=sign*(far?1:2);
      return <g key={i} data-side={sign}>
        {far&&<path data-asymptote="" d={`M187 ${Y(far,unit)}H${sign>0?345:18}`} stroke={color} strokeWidth="1.6" strokeDasharray="6 5" opacity=".75"/>}
        <path d={curves[Number(far)][i]} fill="none" stroke={color} strokeWidth="3.2" data-curve=""/>
        <path d={`M${X(far,tick*sign)} 119v8M183 ${Y(far,unit)}h8`} stroke={ink} strokeWidth="1.8"/>
        <Label x={X(far,tick*sign)} y={123+sign*22} width={50} tex={String(sign*tick)}/>
        <Label x={187-sign*26} y={Y(far,unit)} width={48} tex={String(unit)} color={far?color:ink}/>
        <line x1={cx} x2={cx} y1="123" y2={cy} stroke={color} strokeWidth="1.7" strokeDasharray="4 4"/>
        <circle cx={cx} cy="123" r="4" fill={color}/>
        <circle data-moving="" cx={cx} cy={cy} r="6.7" stroke="white" strokeWidth="1.6" fill={color}/>
        {!far&&<Label x={187+sign*70} y={123-sign*99} tex={i?"+\\infty":"-\\infty"} color={color} width={78} height={40}/>}
      </g>;
    })}
  </svg>;
}

function Factor({t}:{t:number}){
  const p=phase(t,.19,.55),q=phase(t,.59,.86);
  return <svg viewBox="0 0 382 144" data-time={t} role="img" aria-label="分子の二つの因子のうち一つだけが、分母の因子と約分されます。残る因子はxひく1です。">
    <Label x={67} y={38} tex="(x-1)" color={teal} width={127} height={49}/>
    <Label x={178} y={38} tex="(x-1)" color={gold} width={104} height={49}/>
    <path d="M11 71H232" stroke={ink} strokeWidth="2"/>
    <Label x={121} y={106} tex="x-1" color={teal} width={120} height={46}/>
    <g stroke={teal} strokeWidth="2.5">
      {[[15,38],[69,106]].map(([x,y])=><line key={y} x1={x} x2={x+104*p} y1={y+22} y2={y+22-44*p}/>)}
    </g>
    <g opacity={q} data-result="">
      <Label x={256} y={71} width={37} tex="="/>
      <Label x={327} y={71} tex="x-1" width={107} color={gold}/>
    </g>
  </svg>;
}

function Scene({mode,reduced}:LimitBranchesTask&{reduced:boolean}){
  const t=useSweep(reduced,mode==="factor"?3300:5100);
  return mode==="factor"?<Factor t={t}/>:<Branches t={t} far={mode==="far"}/>;
}
export default function LimitBranches({task}:{task:LimitBranchesTask}){
  return <MovingFigure className="limit-branches">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
