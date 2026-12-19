"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type GroupingTask={mode:"times"|"opponents"|"exclude"};
const ink="#183452",teal="#176c82",gold="#936114";
const schedules=[["AB","CD"],["AC","BD"],["AD","BC"]];

function Matches({timed,t}:{timed:boolean;t:number}){
  const labels=timed?["午前","午後"]:["先","後"];
  const note=timed?"午前と午後を交換すると別の日程。三組の対戦にはそれぞれ二つの日程がある。":
    "先と後を入れ替えても対戦は同じ。ABとCD、ACとBD、ADとBCの三通り。";
  return <svg role="img" aria-label={note} viewBox="0 0 360 248" data-time={t}>
    {[88,272].map(x=>labels.map((name,j)=><Label key={name+x} x={x+(j?37:-37)} y={16}
      words={name} width={70} color={ink}/>))}
    {schedules.map(([a,b],i)=>{
      const y=66+71*i,p=phase(t,.06+.1*i,.68+.1*i),angle=p*Math.PI;
      return <g key={a} data-round={i}>
        {[88,272].map((x,j)=><g key={j}>
          <rect x={x-73} y={y-33} width="146" height="66" fill="#f2f6f8" rx="6"/>
          {[a,b].map((name,k)=>{
            const dir=k?1:-1,cx=x+dir*37*(j?Math.cos(angle):1),cy=y+dir*(j?17*Math.sin(angle):0);
            return <g key={name} data-pair={name}>
              <Label x={cx} y={cy} tex={name} color={k?gold:teal} width={64}/>
            </g>;
          })}
        </g>)}
        <g opacity={phase(p,.82,1)}>
          <Label x={180} y={y} tex={timed?"\\ne":"="} width={34} color={ink}/>
        </g>
      </g>;
    })}
  </svg>;
}

const odds=[1,3,5,7];
function RemoveEven({t}:{t:number}){
  const hide=phase(t,.06,.27),shift=phase(t,.27,.55);
  return <svg role="img" aria-label="偶数を除くと1、3、5、7が残る。このうち三枚を選ぶ組は四つ。"
    viewBox="0 0 360 178" data-time={t}>
    <Label x={180} y={16} words="偶数を一枚も含まない組" color={ink} width={334}/>
    {[1,2,3,4,5,6,7,8].map((number,i)=>{
      const odd=number%2===1,x=26+i*44+(odd?shift*(88-i*22):0);
      if(!odd&&hide===1)return null;
      return <g key={number} opacity={odd?1:1-hide} data-card={number}>
        <rect x={x-18} y="37" width="36" height="45" fill={odd?"#e1f0f2":"#f1f4f6"} rx="4"/>
        <Label x={x} y={60} tex={String(number)} color={odd?teal:ink} width={35}/>
      </g>;
    })}
    {odds.map((omit,i)=>{
      const x=i%2?266:94,y=i<2?108:152;
      const text=`\\{${odds.filter(n=>n!==omit).join(",")}\\}`;
      return <g key={omit} data-omit={omit} opacity={phase(t,.53+.09*i,.69+.09*i)}>
        <rect x={x-81} y={y-19} width="162" height="38" fill="#f4f7fa" rx="4"/>
        <Label x={x} y={y} tex={text} width={155} height={35} color={teal}/>
      </g>;
    })}
  </svg>;
}

function Model({mode,reduced}:{mode:GroupingTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,mode==="exclude"?3400:2700);
  return mode==="exclude"?<RemoveEven t={t}/>:<Matches timed={mode==="times"} t={t}/>;
}
export default function GroupingCases({task}:{task:GroupingTask}){
  return <MovingFigure className="grouping-cases">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
