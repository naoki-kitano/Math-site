"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,gold,teal,grid} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type SignedTask=
  | {mode:"shift";start:number;term:number;subtract:boolean}
  | {mode:"multiply";value:number;factor:number}
  | {mode:"divide";whole:number;step:number};

function Jump({x,end,y,t,color,order}:{x:number;end:number;y:number;t:number;color:string;order:number}){
  const tip=x+(end-x)*t,sign=Math.sign(end-x);
  const head=Math.min(12,Math.abs(tip-x)),base=tip-sign*head;
  return <g data-jump={order} data-tip={tip} data-origin={x} fill={color}>
    <line x1={x} y1={y} x2={base} y2={y} stroke={color} strokeWidth="3.5"/>
    <polygon points={`${tip},${y} ${base},${y-head*.52} ${base},${y+head*.52}`}/>
  </g>;
}

function Shift({task,t}:{task:Extract<SignedTask,{mode:"shift"}>;t:number}){
  const {start,term,subtract}=task;
  const left=start+term,dest=subtract?start-term:left;
  const x=(v:number)=>178+33*(v-start);
  const shown=phase(t,subtract ? .42 : .09,.85);
  return <svg viewBox="0 0 356 147" data-time={t} role="img"
    aria-label={`${start} から ${subtract?"右":"左"}へ ${-term} 進むと ${dest}。`}>
    <path d="M13 91H343" stroke={ink} strokeWidth="2"/>
    {Array.from({length:9},(_,i)=>i-4+start).map(n=><g key={n}>
      <path d={`M${x(n)} 84V99`} stroke={n===0?ink:grid} strokeWidth={n===0?2.5:1.8}/>
      {[0,start,left,start-term].includes(n)&&
        <Label x={x(n)} y={121} width={42} tex={String(n)} color={n===dest?teal:n===start?gold:ink}/>}
    </g>)}
    <circle cx={x(start)} cy="91" r="5" fill={gold}/>
    {subtract&&<g opacity={1-phase(t,.36,.52)}>
      <Jump x={x(start)} end={x(left)} y={60} t={phase(t,.02,.27)} color={gold} order={0}/>
      <Label x={(x(start)+x(left))/2} y={27} tex={String(term)} width={65} color={gold}/>
    </g>}
    <path d={`M${x(start)} 55V85`} stroke={gold} strokeWidth="2" strokeDasharray="4 3"/>
    <g opacity={subtract?phase(t,.37,.47):1}>
      <Jump x={x(start)} end={x(dest)} y={60} t={shown} color={teal} order={1}/>
      <Label x={(x(start)+x(dest))/2} y={27} tex={subtract?"+"+(-term):String(term)} width={65} color={teal}/>
    </g>
    <g opacity={phase(t,.85,.91)}>
      <path d={`M${x(dest)} 62V88`} stroke={teal} strokeWidth="2" strokeDasharray="4 3"/>
      <circle data-result="" cx={x(dest)} cy="91" r="5" fill={teal}/>
    </g>
  </svg>;
}

function Product({task,t}:{task:Extract<SignedTask,{mode:"multiply"}>;t:number}){
  const {value,factor}=task,scale=Math.abs(factor);
  const a=value*scale,b=value*factor,unit=144/Math.abs(b);
  const x=(n:number)=>178+n*unit;
  return <svg viewBox="0 0 356 213" data-time={t} role="img"
    aria-label={`${value} の矢印の長さを ${scale} 倍すると ${a}。向きを反転すると ${b}。`}>
    <path d="M178 27V199" stroke={grid} strokeWidth="1.8" strokeDasharray="5 4"/>
    <Label x={178} y={15} tex="0" color={ink}/>
    {[value,a,b].map((n,i)=>{
      const y=48+66*i,color=i===2?teal:gold;
      const k=i===0?1:i===1?phase(t,.09,.43):phase(t,.49,.84);
      return <g key={i}>
        <Jump x={178} end={x(n)} y={y} t={k} color={color} order={i}/>
        <circle cx={178} cy={y} r="3.7" fill={ink}/>
        <g opacity={phase(k,.79,1)}>
          <Label x={x(n)+(i===0?-7:0)} y={y-25} tex={String(n)} color={color} width={60}/>
        </g>
      </g>;
    })}
    <g opacity={phase(t,.02,.09)}>
      <Label x={255} y={114} words={scale+"倍"} width={110} color={ink}/>
    </g>
    <g opacity={phase(t,.43,.49)}>
      <Label x={91} y={180} words="向きを逆に" width={150} color={ink}/>
    </g>
  </svg>;
}

function Quotient({task,t}:{task:Extract<SignedTask,{mode:"divide"}>;t:number}){
  const {step,whole}=task,count=whole/step;
  const x=(i:number)=>322-288*i/count;
  return <svg viewBox="0 0 356 138" data-time={t} role="img"
    aria-label={`0 から ${step} ずつ ${count} 回移動すると ${whole}。`}>
    <path d="M15 84H341" stroke={ink} strokeWidth="2"/>
    {Array.from({length:count+1},(_,i)=><g key={i}>
      <path d={`M${x(i)} 76V91`} stroke={ink} strokeWidth="2"/>
      <Label x={x(i)} y={112} tex={String(i*step)} color={i===count?teal:ink} width={60}/>
      {i>0&&<>
        <Jump x={x(i-1)} end={x(i)} y={55} t={phase(t,.05+.84*(i-1)/count,.05+.84*i/count)} color={teal} order={i}/>
        <g opacity={phase(t,.05+.84*(i-1)/count,.14+.84*(i-1)/count)}>
          <Label x={(x(i-1)+x(i))/2} y={24} tex={String(step)} color={teal} width={72}/>
        </g>
      </>}
    </g>)}
  </svg>;
}

function Scene({task,reduced}:{task:SignedTask;reduced:boolean}){
  const t=useSweep(reduced,3300);
  if(task.mode==="shift")return <Shift task={task} t={t}/>;
  if(task.mode==="multiply")return <Product task={task} t={t}/>;
  return <Quotient task={task} t={t}/>;
}
export default function SignedSteps({task}:{task:SignedTask}){
  return <MovingFigure className="signed-steps">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
