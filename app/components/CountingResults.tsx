"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ResultTask={mode:"set"|"keep"|"place"|"letters"|"grid"};
const teal="#176c82",gold="#936114",ink="#183452";

function Grouped({mode,t}:{mode:ResultTask["mode"];t:number}){
  const set=mode==="set",letters=mode==="letters",place=mode==="place";
  const choices=set?["ABC","ACB","BAC","BCA","CAB","CBA"]:letters?
    ["A_1A_2B_1B_2","A_1A_2B_2B_1","A_2A_1B_1B_2","A_2A_1B_2B_1"]:["1\\to2","2\\to1"];
  const results=place?["12","21"]:[set?"\\{A,B,C\\}":letters?"AABB":"\\{1,2\\}"];
  const note=set?"A、B、Cのどの順で選んでも、持っていく三冊は同じ。":
    letters?"二つのAと二つのBの仮番号をそれぞれ入れ替えても、見えるのは同じAABB。":
    place?"1から2の順なら12。2から1の順なら21。":"1と2はどちらから選んでも同じ二枚。";
  const cols=set?3:2,w=360/cols,rows=set||letters?2:1;
  const target=rows===2?90:103;
  return <svg role="img" aria-label={note} data-time={t} viewBox={`0 0 360 ${rows===2?180:135}`}>
    {choices.map((name,i)=>{
      const x=w*(.5+i%cols),y=i<cols?24:156,dx=place?0:180-x;
      const endY=target+Math.sign(y-target)*20,startY=y-Math.sign(y-target)*21;
      const p=phase(t,.08+.35*i/choices.length,.54+.35*i/choices.length);
      return <g key={i}>
        <line data-edge={i} x1={x} y1={startY} x2={x+p*dx} y2={startY+p*(endY-startY)}
          stroke={teal} strokeWidth="2.5" strokeLinecap="round"/>
        <rect x={x-w/2+4} y={y-20} width={w-8} height="40" rx="4" fill="#eef3f6"/>
        <Label x={x} y={y} tex={name} color={ink} width={w-10} height={40}/>
      </g>;
    })}
    {results.map((v,i)=>{
      const x=place?w*(.5+i):180;
      return <g key={v} data-outcome={v} opacity={phase(t,.52,.92)}>
        <rect x={x-70} y={target-21} width="140" height="42" rx="5" fill="#d8eeef"/>
        <Label x={x} y={target} tex={v} color={teal} width={132} height={40}/>
      </g>;
    })}
  </svg>;
}

const path="右上右右上右上右";
const steps=[...path].map((step,i)=>{
  const before=path.slice(0,i),right=before.split("右").length-1;
  return {step,x:55+50*right,y:156-44*(i-right)};
});
const xs=[55,105,155,205,255,305],ys=[24,68,112,156];
function Route({t}:{t:number}){
  return <svg role="img" aria-label={`SからGへ進む一例。${[...path].join("、")}。${path.length}歩のうち上は3歩。`}
    viewBox="0 0 360 221" data-time={t}>
    {xs.map(x=><line key={x} x1={x} x2={x} y1={24} y2={156} stroke="#b4c6d2" strokeWidth="2"/>)}
    {ys.map(y=><line key={y} x1={55} x2={305} y1={y} y2={y} stroke="#b4c6d2" strokeWidth="2"/>)}
    <Label tex="S" x={31} y={156} color={ink}/><Label tex="G" x={329} y={24} color={ink}/>
    {steps.map(({step,x,y},i)=>{
      const p=phase(t*steps.length-i,0,.9),right=step==="右",cx=26+44*i,color=right?teal:gold;
      return <g key={i} data-direction={step}>
        <line x1={x} y1={y} x2={x+(right?50*p:0)} y2={y-(right?0:44*p)}
          stroke={color} strokeWidth="6" strokeLinecap="round" opacity={p>0?1:0}/>
        <rect x={cx-20} y="178" width="40" height="40" rx="4" fill="#eef3f6"/>
        <g opacity={phase(p,0,.4)}>
          <rect x={cx-20} y="178" width="40" height="40" rx="4" fill={color} opacity=".1"/>
          <Label x={cx} y={198} words={step} color={color} width={36}/>
        </g>
      </g>;
    })}
    <circle cx={55} cy={156} r="5" fill={ink}/><circle cx={305} cy={24} r="5" fill={ink}/>
  </svg>;
}
function Model({mode,reduced}:{mode:ResultTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,mode==="grid"?4600:2600);
  return mode==="grid"?<Route t={t}/>:<Grouped mode={mode} t={t}/>;
}
export default function CountingResults({task}:{task:ResultTask}){
  return <MovingFigure className="counting-results">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
