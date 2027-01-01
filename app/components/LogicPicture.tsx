"use client";

import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";

type Ranges={mode:"inclusion"|"negation";boundary:number;upper?:number};
type Exchange={
  mode:"implication";
  change:"converse"|"inverse"|"contrapositive";
  p:[string,string];q:[string,string];
};
export type LogicTask=Ranges|Exchange;
const teal="#176c82",gold="#936114",ink="#153553";
function advance(t:number,start:number,end:number){
  const u=Math.min(1,Math.max(0,(t-start)/(end-start)));
  return u*u*(3-2*u);
}

function Stop({x,y,closed,color}:{x:number;y:number;closed:boolean;color:string}){
  return <circle data-closed={String(closed)} cx={x} cy={y} r="6" stroke={color} strokeWidth="3" fill={closed?color:"#fff"}/>;
}
function Ray({x,y,right,closed,color,u=1}:{x:number;y:number;right:boolean;closed:boolean;color:string;u?:number}){
  const end=x+((right?328:90)-x)*u,dx=right?-9:9;
  return <>
    <line data-ray="" x1={x} y1={y} x2={end} y2={y} stroke={color} strokeWidth="4.5"/>
    <path d={`M${end+dx} ${y-7}L${end} ${y}l${dx} 7`} stroke={color} strokeWidth="3" fill="none" opacity={advance(u,.24,.57)}/>
    <Stop x={x} y={y} closed={closed} color={color}/>
  </>;
}

function RangePair({task,t}:{task:Ranges;t:number}){
  const {boundary,upper}=task;
  const test=task.mode==="inclusion",bounded=upper!==undefined;
  const a=test?175:bounded?142:207,b=274;
  const probe=a+121*(1-advance(t,.1,.78));
  const amount=advance(t,.23,.85);
  const description=test?`p と q の境目は ${boundary}。この値を含むのは p だけ。`
    :bounded?`上の条件は ${boundary} 以上 ${upper} 未満。否定は ${boundary} 未満、または ${upper} 以上。`
    :`上の条件は ${boundary} 以下。否定は ${boundary} より大きい範囲。`;
  return <svg viewBox="0 0 340 149" data-time={t} role="img" aria-label={description}>
    {test&&<>
      <rect data-probe="" x={probe-13} y="30" width="26" height="86" rx="7" fill={ink} opacity=".08"/>
      <Label x={probe} y={15} tex="x" color={ink}/>
    </>}
    {(bounded?[a,b]:[a]).map((x,i)=><g key={x}>
      <path d={`M${x} 46V111`} stroke="#70889c" strokeDasharray="3 4" strokeWidth="1.4"/>
      <Label x={x} y={132} width={55} tex={String(i?upper:boundary)} color={ink}/>
    </g>)}
    {[46,102].map((y,i)=><g key={y}>
      <Label x={38} y={y} width={76} color={i?gold:teal}
        {...(test?{tex:i?"q":"p"}:{words:i?"否定":"条件"})}/>
      <path d={`M86 ${y}H332`} stroke="#92a6b6" strokeWidth="1.5"/>
      {i===0&&bounded?<g>
        <line data-between="" x1={a} y1={y} x2={b} y2={y} stroke={teal} strokeWidth="5"/>
        <Stop x={a} y={y} closed color={teal}/><Stop x={b} y={y} closed={false} color={teal}/>
      </g>:<g opacity={i===0||test?1:advance(t,.08,.21)}>
        <Ray x={a} y={y} right={test||i===1&&!bounded} closed={i===0} color={i?gold:teal} u={test||i===0?1:amount}/>
        {bounded&&<Ray x={b} y={y} right closed color={gold} u={amount}/>}
      </g>}
    </g>)}
  </svg>;
}

function Implication({task,t}:{task:Exchange;t:number}){
  const {p,q,change}=task;
  const swap=change!=="inverse",flip=change!=="converse";
  const when=swap ? .29 : .5;
  const changed=flip&&t>=when;
  const flash=flip?Math.max(0,1-Math.abs(t-when)/.18):0;
  const u=swap?advance(t,flip ? .43 : .1,.91):0;
  const y=swap?80:34;
  const end=flip?1:0;
  return <svg viewBox={swap?"0 0 340 160":"0 0 340 68"} data-time={t} role="img"
    aria-label={(swap?q:p)[end]+" ならば "+(swap?p:q)[end]}>
    <Label x={170} y={y} width={48} tex="\Rightarrow" color={ink}/>
    {[p,q].map((pair,i)=>{
      // Keep the implication in place. Each whole condition passes on a
      // different side, so neither covers the arrow or the other condition.
      const x=170+(i?106:-106)*Math.cos(Math.PI*u);
      const h=y+(i?1:-1)*54*Math.sin(Math.PI*u);
      const color=i?gold:teal;
      return <g key={i} data-condition={i?"q":"p"}>
        <rect x={x-53} y={h-19} width="106" height="38" rx="7" fill={color} fillOpacity={.045+.13*flash}
          stroke={color} strokeWidth={1.6+1.5*flash}/>
        <Label x={x} y={h} width={104} tex={pair[changed?1:0]} color={color}/>
      </g>;
    })}
  </svg>;
}
function Draw({task,reduced}:{task:LogicTask;reduced:boolean}){
  const t=useSweep(reduced,task.mode==="implication"&&task.change==="inverse"?2700:4250);
  return task.mode==="implication"?<Implication task={task} t={t}/>:<RangePair task={task} t={t}/>;
}
export default function LogicPicture({task}:{task:LogicTask}){
  return <MovingFigure className="logic-picture" data-passage="logic-picture">
    {reduced=><Draw task={task} reduced={reduced}/>}
  </MovingFigure>;
}
