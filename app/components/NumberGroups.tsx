"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,gold,teal,grid} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
import type {NumberGroupTask,Shares,Discount,Factors,Common} from "../content/number-groups";
export type {NumberGroupTask};

function Split({task,t}:{task:Shares;t:number}){
  const {first,second,total}=task,parts=first+second,size=total/parts;
  const gap=phase(t,.39,.72);
  return <svg viewBox="0 0 356 170" role="img" data-time={t}
    aria-label={`${total}個を${size}個ずつ${parts}組に分け、${first}組と${second}組に分けます。`}>
    {Array.from({length:parts},(_,i)=>{
      const x=38+40*i+(i<first?-13:13)*gap;
      const color=i<first?teal:gold;
      return <g key={i} data-bundle={i}>
        <rect x={x-17} y="20" width="34" height="85" rx="6" fill="none" stroke={color} strokeWidth="1.8" opacity={phase(t,.11,.35)}/>
        {Array.from({length:size},(_,j)=><circle key={j} cx={x} cy={34+19*j} fill={color} r="6"/>)}
      </g>;
    })}
    <g opacity={phase(t,.7,.85)}>
      <Label x={68} y={137} width={134} tex={`${size}\\times${first}=${size*first}`} color={teal}/>
      <Label x={251} y={137} width={190} tex={`${size}\\times${second}=${size*second}`} color={gold}/>
    </g>
  </svg>;
}

function Price({task,t}:{task:Discount;t:number}){
  const {price,percent}=task,n=100/percent,value=price/n;
  const take=phase(t,.25,.7),width=300/n;
  return <svg viewBox="0 0 356 178" data-time={t} role="img"
    aria-label={`${price}円を${n}等分して、値引き分の${value}円を外します。残りは${price-value}円。`}>
    <Label x={178} y={19} words={`定価 ${price}円`} width={246} color={ink}/>
    <path d="M19 55V43H319V55" fill="none" stroke={grid} strokeWidth="2"/>
    {Array.from({length:n},(_,i)=>{
      const cut=i===n-1,color=cut?gold:teal,x=19+width*i+(cut?17*take:0);
      return <g key={i} data-share={i}>
        <rect x={x+1} y="64" width={width-2} height="42" rx="4" stroke={color} fill={cut?"#fcf0da":"#d9efed"}/>
        <Label x={x+width/2} y={85} width={54} tex={String(value)} color={color}/>
      </g>;
    })}
    <g opacity={phase(t,.68,.82)}>
      <Label x={139} y={141} words={`支払い ${price-value}円`} width={226} color={teal}/>
      <Label x={299} y={141} words="値引き" width={100} color={gold}/>
    </g>
  </svg>;
}

function BreakDown({task,t}:{task:Factors;t:number}){
  const [a,b,c,d]=task.leaves,numbers=[a*b,c*d];
  return <svg viewBox="0 0 356 203" data-time={t} role="img"
    aria-label={`${a*b*c*d}を${a*b}と${c*d}の積に分けます。素数だけになると${task.leaves.join("かける")}です。`}>
    <Label x={178} y={20} tex={String(a*b*c*d)} width={80} color={ink}/>
    {numbers.map((n,i)=>{
      const x=86+i*184,reveal=phase(t,.08,.3);
      return <g key={i} data-branch={i}>
        <line x1="178" y1="39" x2={178+(x-178)*reveal} y2={39+36*reveal} stroke={grid} strokeWidth="2.5"/>
        <g opacity={reveal}><Label x={x} y={93} tex={String(n)} width={68} color={gold}/></g>
        {[0,1].map(j=>{
          const end=x+(j?45:-45),k=phase(t,.34+i*.24,.56+i*.24);
          return <g key={j} data-leaf={2*i+j}>
            <line x1={x} y1="112" x2={x+(end-x)*k} y2={112+40*k} stroke={grid} strokeWidth="2.5"/>
            <g opacity={k}><Label x={end} y={173} tex={String(task.leaves[2*i+j])} color={teal}/></g>
          </g>;
        })}
      </g>;
    })}
  </svg>;
}

function Match({task,t}:{task:Common;t:number}){
  const {shared,other}=task,g=shared.reduce((a,b)=>a*b);
  const x=(j:number)=>92+72*j;
  return <svg viewBox="0 0 356 146" data-time={t} role="img"
    aria-label={`${other[0]*g}と${other[1]*g}の素因数を並べると、${shared.join("、")}が一組ずつ対応し、残りは${other.join("と")}。`}>
    {shared.map((_,j)=><rect key={j} data-match={j} opacity={phase(t,.1+.22*j,.3+.22*j)}
      x={x(j)-18} y="8" rx="8" width="36" height="130" stroke={teal} strokeWidth="1.8" fill="#e1f3f0"/>)}
    {other.map((last,i)=>{
      const y=42+62*i;
      return <g key={i} data-product={i}>
        <Label x={36} y={y} width={68} tex={`${g*last}=`} color={ink}/>
        {[...shared,last].map((n,j)=><g key={j}>
          {j>0&&<Label x={x(j)-36} y={y} tex={"\\times"} width={35} color={ink}/>}
          <Label x={x(j)} y={y} tex={String(n)} width={37} color={j===shared.length?gold:teal}/>
        </g>)}
      </g>;
    })}
  </svg>;
}

function Scene({task,reduced}:{task:NumberGroupTask;reduced:boolean}){
  const t=useSweep(reduced,3380);
  if(task.mode==="shares")return <Split task={task} t={t}/>;
  if(task.mode==="discount")return <Price task={task} t={t}/>;
  if(task.mode==="factors")return <BreakDown task={task} t={t}/>;
  return <Match task={task} t={t}/>;
}
export default function NumberGroups({task}:{task:NumberGroupTask}){
  return <MovingFigure className="number-groups">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
