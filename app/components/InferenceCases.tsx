"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {coinSimulation,lowerCoinExample,upperCoinExample} from "../content/coin-simulation";

export type InferenceTask={mode:"lower"|"groups"|"replace"};
const ink="#183452",teal="#176c82",gold="#936114",muted="#aac0c8";

// Start at the observation and add the remaining columns on the side
// specified by the question. Both tails use the same simulated results.
// A frequency becomes readable when its column is completely highlighted.
const labelAt=(i:number)=>.31+.28*i;
export const upperSumAt=labelAt(upperCoinExample.bins.length-1);
export function CoinTail({side,t}:{side:"all"|"upper"|"lower";t:number}){
  const base=155,unit=.052,X=(i:number)=>77+25*i;
  const {counts,trials,tosses}=coinSimulation;
  const selection=side==="lower"?lowerCoinExample:side==="upper"?upperCoinExample:null;
  const bounds=selection?.bins??[];
  const message=selection?`表が ${selection.observed} 回${side==="lower"?"以下":"以上"}の組を選ぶ。`:"";
  return <svg data-time={t} role="img" viewBox="0 0 360 222"
    aria-label={`硬貨を ${tosses} 回ずつ投げた ${trials} 組の計算機実験。`+message+bounds.map(k=>`表 ${k} 回は ${counts[k]} 組。`).join("")}>
    <Label x={31} y={17} words="組数" width={59} color={ink}/>
    <Label x={204} y={206} words="表の回数" width={130} color={ink}/>
    {[1000,2000].map(v=><g key={v}>
      <line x1={54} x2={65} y1={base-v*unit} y2={base-v*unit} stroke={muted} strokeWidth="1.3"/>
      <Label x={28} y={base-v*unit} tex={String(v)} color={ink} width={55}/>
    </g>)}
    <path d="M59 21V155H344" stroke={ink} strokeWidth="2" fill="none"/>
    {counts.map((count,i)=>{
      const pos=bounds.indexOf(i),p=pos<0?0:phase(t,.02+.28*pos,labelAt(pos)),height=count*unit;
      return <g key={i}>
        <rect data-bin={i} x={X(i)-10} y={base-height} width={20} height={height}
          fill={teal} opacity={side==="all"||pos>=0?1:1-.66*t}/>
        {pos>=0&&<rect data-observation={i} x={X(i)-10} y={base-height} width={20} height={height} fill={gold} opacity={p}/>}
        <Label x={X(i)} y={175} tex={String(i)} width={30} color={p===1?gold:ink}/>
        {p===1&&<g>
          <line x1={X(i)} x2={X(i)} y1={base-height-4} y2={pos%2?127:84} stroke={gold} strokeWidth="1.7"/>
          <Label x={X(i)} y={pos%2?110:67} tex={String(count)} color={gold} width={52}/>
        </g>}
      </g>;
    })}
  </svg>;
}

function Groups({t}:{t:number}){
  const X=(score:number)=>61+26*score;
  return <svg role="img" data-time={t} viewBox="0 0 360 182"
    aria-label="A 組は 2 点と 10 点で平均 6 点。B 組は二人とも 5 点。A 組の 2 点は B 組の 5 点を下回る。">
    {[[2,10],[5,5]].map((scores,i)=>{
      const y=i?130:52,mean=(scores[0]+scores[1])/2,p=phase(t,.05,.79);
      return <g key={i}>
        <Label x={22} y={y} tex={i?"B":"A"} color={ink}/>
        <line x1={60} x2={337} y1={y} y2={y} stroke={muted} strokeWidth="2"/>
        {scores.map((s,j)=>{
          const cy=y+i*(j?9:-9);
          return <g key={j}>
            <line data-gap="" x1={X(s)} x2={X(s+(mean-s)*p)} y1={y} y2={y} stroke={teal} strokeWidth={3}/>
            <circle cx={X(s)} cy={cy} r={6.4} fill={teal}/>
            {(!i||j===0)&&<Label x={X(s)} y={y+(i?34:-28)} tex={String(s)} color={teal}/>}
          </g>;
        })}
        {p===1&&<>
          {i===0&&<line x1={X(mean)} x2={X(mean)} y1={y-15} y2={y+15} stroke={gold} strokeWidth="2.2"/>}
          <Label x={X(mean)} y={y-(i?33:30)} color={gold} width={112} tex={String.raw`\text{平均 }${mean}`}/>
        </>}
      </g>;
    })}
  </svg>;
}

function Replace({t}:{t:number}){
  const draw=phase(t,0,.42),restore=phase(t,.54,.94);
  return <svg role="img" data-time={t} viewBox="0 0 360 203"
    aria-label="赤二個、白二個から最初に赤を引いた場合。戻して混ぜれば赤は四個中二個。戻さなければ三個中一個。">
    {[91,269].map((x,i)=>{
      const p=draw-(i?0:restore);
      return <g key={i}>
        <Label x={x} y={18} words={i?"戻さない":"戻す"} color={ink} width={152}/>
        <path d={`M${x-70} 82v56h140V82`} fill="none" stroke={ink} strokeWidth="2.5"/>
        {[0,1,2,3].map(j=><circle key={j} cx={x-48+32*j} cy={111-(j?0:54*p)} r="12"
          fill={j<2?"#b34242":"white"} stroke={j<2?"#b34242":ink} strokeWidth="2"/>)}
        {restore===1&&<Label x={x} y={173} tex={i?"\\dfrac13":"\\dfrac24"} width={80} height={58} color={ink}/>}
      </g>;
    })}
  </svg>;
}

function Scene({mode,reduced}:{mode:InferenceTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,2940);
  if(mode==="lower")return <CoinTail side="lower" t={t}/>;
  return mode==="groups"?<Groups t={t}/>:<Replace t={t}/>;
}
export default function InferenceCases({task}:{task:InferenceTask}){
  return <MovingFigure className="inference-cases">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
