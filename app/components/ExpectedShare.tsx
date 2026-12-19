"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ShareTask={mode:"cash"|"score"|"fee"|"risk"};
const ink="#183452",teal="#176c82",gold="#936114";
function Balance({t,cash}:{t:number;cash:boolean}){
  const list=cash?[0,0,0,0,0,600]:[0,0,0,3,3,6],mean=list.reduce((a,b)=>a+b,0)/list.length;
  const p=phase(t,.16,.84),scale=100/list[5],target=141-scale*mean;
  return <svg role="img" aria-label={cash?"六本の受取額の合計600円を均等に分けると、一本100円。":"六つの等確率な結果の得点を均等に分けると、一つ2点。"}
    data-time={t} viewBox="0 0 362 164">
    {list.map((value,i)=>{
      const x=28+46*i,h=scale*(value*(1-p)+mean*p);
      return <g key={i}>
        <Label x={x} y={17} tex={String(value)} width={45} color={ink}/>
        <rect x={x-19} y={141-scale*value} width={38} height={scale*value} fill="#e8eef2" stroke="#94adbb" strokeWidth="1.5"/>
        <rect data-height={value} x={x-19} y={141-h} width={38} height={h} fill={teal}/>
      </g>;
    })}
    <line x1={4} x2={280} y1={141} y2={141} stroke={ink} strokeWidth="2"/>
    <g opacity={phase(t,.42,.84)}>
      <path stroke={gold} strokeWidth="2" strokeDasharray="6 3" d={`M5 ${target}H303`}/>
      <Label x={330} y={target} tex={String(mean)} color={gold} width={58}/>
      <Label x={330} y={target-31} words="平均" color={gold} width={56}/>
    </g>
  </svg>;
}

function Fee({t}:{t:number}){
  const p=phase(t,.12,.84);
  return <svg role="img" aria-label="当たりでも外れでも80円払う。利益は520円かマイナス80円。"
    data-time={t} viewBox="0 0 360 152">
    <Label x={129} y={17} words="受取額" width={88}/>
    <Label x={302} y={17} words="利益" width={70}/>
    {[600,0].map((v,i)=>{
      const y=59+61*i,x=173+78*p;
      return <g key={i}>
        <Label x={41} y={y} words={i?"外れ":"当たり"} width={80}/>
        <Label x={129} y={y} tex={String(v)} width={64}/>
        <Label x={213} y={y-12} tex="-80" width={72} color={gold}/>
        <g data-fee={v} opacity={p}>
          <line x1={173} y1={y+8} x2={x} y2={y+8} stroke={gold} strokeWidth="2"/>
          <path d={`M${x-9} ${y+2}l9 6 -9 6`} stroke={gold} strokeWidth="2" fill="none"/>
        </g>
        <g opacity={phase(t,.72,.9)}><Label x={302} y={y} tex={String(v-80)} color={teal} width={90}/></g>
      </g>;
    })}
  </svg>;
}

function Risk({t}:{t:number}){
  const p=phase(t,.08,.8),m=phase(t,.83,.98);
  return <svg role="img" aria-label="Aの受取額は50円。Bの受取額は0円か100円で、平均はその中点の50円。"
    data-time={t} viewBox="0 0 360 154">
    {["A","B"].map((name,i)=>{
      const y=52+55*i;
      return <g key={name}>
        <Label x={26} y={y} tex={name} width={36}/>
        <line x1={74} x2={318} y1={y} y2={y} stroke="#adbdcc" strokeWidth="2"/>
      </g>;
    })}
    {[0,50,100].map((n,i)=><Label key={n} x={74+122*i} y={16} width={68} tex={String(n)}/>)}
    <circle cx={196} cy={52} r={8} fill={teal}/>
    {[-1,1].map(s=>{
      const x=196+s*122;
      return <g key={s}>
        <line data-from={s} x1={x} x2={x-s*122*p} y1={107} y2={107} stroke={teal} strokeWidth="4"/>
        <circle cx={x} cy={107} r={8} fill={teal}/>
      </g>;
    })}
    <g opacity={m}>
      <path d="M196 62V98" strokeDasharray="5 3" stroke={gold} strokeWidth="2.2"/>
      <path d="M196 97l10 10 -10 10 -10 -10Z" fill="white" stroke={gold} strokeWidth="3"/>
      <Label x={196} y={137} words="平均" width={80} color={gold}/>
    </g>
  </svg>;
}

function Model({mode,reduced}:{mode:ShareTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3000);
  if(mode==="fee")return <Fee t={t}/>;
  if(mode==="risk")return <Risk t={t}/>;
  return <Balance t={t} cash={mode==="cash"}/>;
}
export default function ExpectedShare({task}:{task:ShareTask}){
  return <MovingFigure className="expected-share">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
