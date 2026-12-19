"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type IntersectionTask={mode:"part"|"disjoint"|"independent"};
const ink="#183452",teal="#176c82",gold="#936114";
const nums=[1,2,3,4,5,6];

function Part({t}:{t:number}){
  const a=phase(t,.02,.4),b=phase(t,.47,.87);
  return <svg role="img" viewBox="0 0 364 220" data-time={t}
    aria-label="全体を三列と五行に等分。左の二列が A。その中の上三行が B でもある部分。十五マスのうち六マス。">
    {nums.slice(0,5).flatMap((i,r)=>[0,1,2].map(c=>
      <g key={i*10+c}>
        <rect x={164+c*61} y={64+r*30} width="58" height="27" rx="2" fill="#e6ebf2"/>
        {c<2&&<rect data-in="a" x={164+c*61} y={64+r*30} width="58" height="27" rx="2" fill={teal} opacity={a}/>}
        {c<2&&r<3&&<rect data-in="both" x={164+c*61} y={64+r*30} width="58" height="27" rx="2" fill={gold} stroke={teal} strokeWidth={2} opacity={b}/>}
      </g>
    ))}
    <path data-width={a} d={`M164 58v-6h${119*a}v6`} stroke={teal} strokeWidth={2} fill="none"/>
    <Label x={223} y={24} tex={"P(A)=\\frac23"} color={teal} width={148} height={46}/>
    <g opacity={b}>
      <path d="M158 64H150V151H158" fill="none" stroke={gold} strokeWidth={2}/>
      <Label x={73} y={108} tex={"P_A(B)=\\dfrac35"} width={143} height={60} color={gold}/>
    </g>
  </svg>;
}

function Events({t,overlap}:{t:number;overlap:boolean}){
  const a=phase(t,0,.33),b=phase(t,.35,.69),match=phase(t,.71,.92);
  return <svg role="img" viewBox="0 0 360 139" data-time={t}
    aria-label={overlap?"共通するのは3の列だけ。":"A と B が同じ列に入る目はない。"}>
    <Label x={23} y={57} tex="A" color={teal} width={32}/>
    <Label x={23} y={105} tex="B" color={gold} width={32}/>
    {nums.map(n=>{
      const x=68+(n-1)*52,inA=n<=3,inB=n===6||n===(overlap?3:4);
      return <g key={n} data-face={n}>
        <Label x={x} y={15} tex={String(n)} color={ink} width={42}/>
        {[inA,inB].map((active,k)=>
          <g key={k}>
            <rect x={x-20} y={38+48*k} width={40} height={38} rx="4" fill="#eef2f5"/>
            {active&&<rect data-set={k?"B":"A"} x={x-20} y={38+48*k} width={40} height={38} rx="4"
              fill={k?gold:teal} opacity={k?b:a}/>}
          </g>)}
        {inA&&inB&&<rect data-both="" x={x-24} y={32} width="48" height="98" rx="8"
          fill="none" stroke={ink} strokeWidth={3} opacity={match}/>}
      </g>;
    })}
  </svg>;
}
function Model({mode,reduced}:{mode:IntersectionTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,2950);
  return mode==="part"?<Part t={t}/>:<Events t={t} overlap={mode==="independent"}/>;
}

export default function Intersection({task}:{task:IntersectionTask}){
  return <MovingFigure className="intersection-figure">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
