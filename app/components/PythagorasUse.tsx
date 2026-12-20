"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,gold,teal,pale} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type PythagorasTask={mode:"frame"}|{mode:"hypotenuse"|"leg";a:number;b:number};

function Frame({t}:{t:number}){
  const more=phase(t,.2,.8);
  return <svg viewBox="0 0 356 244" data-time={t} role="img" aria-label="一辺8の正方形に置いた4枚の直角三角形をそのままにして、右へ幅2だけ枠を広げると、その帯の分だけ余白が増えます。">
    <rect x="65" y="38" width="184" height="184" fill={pale}/>
    <path data-triangles="" d="M134 38H249V107H134ZM65 107H134V222H65Z" fill="#fff" stroke={ink} strokeWidth="2"/>
    <path d="M134 38L249 107M65 107L134 222" stroke={ink} strokeWidth="2"/>
    <rect data-extra="" x="249" y="38" width={46*more} height="184" fill="#ffe0a5"/>
    <rect data-frame="" x="65" y="38" width={184+46*more} height="184" fill="none" stroke={ink} strokeWidth="2.5"/>
    <path d="M249 38V222" stroke={ink} strokeWidth="2" strokeDasharray="6 5" opacity={more}/>
    <Label x={157} y={17} tex="8"/>
    <Label x={43} y={130} tex="8"/>
    <g opacity={phase(t,.8,.9)}><Label x={272} y={17} tex="2" color={gold}/></g>
  </svg>;
}

function Squares({task,t}:{task:Exclude<PythagorasTask,{mode:"frame"}>;t:number}){
  const {a,b,mode}=task,leg=mode==="leg";
  const scale=Math.min(324/(a+2*b),234/(b+2*a));
  const w=scale*a,h=scale*b,x=178-w/2,y=133+h/2;
  const early=phase(t,.09,.44),late=phase(t,.52,.89);
  const left=leg?late:early,right=leg?early:late;
  const bText=leg?"b":String(b),cText=leg?String(Math.hypot(a,b)):"c";
  const description=leg?
    `斜辺 ${cText} の正方形から辺 ${a} の正方形の面積を引くと、残りの辺 b の正方形の面積になります。`:
    `直角を挟む長さ ${a} と ${b} の辺に作った二つの正方形の面積を足すと、斜辺 c の正方形の面積になります。`;
  return <svg viewBox="0 0 356 266" data-time={t} role="img" aria-label={description}>
    <g strokeWidth="2.5" strokeLinejoin="round">
      <path d={`M${x} ${y-h}V${y}h${w}`} stroke={teal} fill="none"/>
      <path d={`M${x} ${y-h}l${w} ${h}`} stroke={gold}/>
      <rect data-area="a" x={x} y={y} width={w} height={w*early} fill={pale} stroke={teal}/>
      <rect data-area="b" x={x-h*left} y={y-h} width={h*left} height={h} fill={pale} stroke={teal}/>
      <polygon data-area="c" points={`${x},${y-h} ${x+w},${y} ${x+w+h*right},${y-w*right} ${x+h*right},${y-h-w*right}`} fill="#ffedcb" stroke={gold}/>
      <path d={`M${x} ${y-12}h12v12`} fill="none" stroke={ink} strokeWidth="2"/>
    </g>
    <g opacity={phase(early,.7,1)}><Label x={x+w/2} y={y+w/2} tex={`${a}^2`} color={teal} height={44}/></g>
    <g opacity={phase(left,.7,1)}><Label x={x-h/2} y={y-h/2} tex={`${bText}^2`} color={teal} width={66} height={44}/></g>
    <g opacity={phase(right,.7,1)}><Label x={x+(w+h)/2} y={y-(h+w)/2} tex={`${cText}^2`} color={gold} width={66} height={44}/></g>
  </svg>;
}

function Scene({task,reduced}:{task:PythagorasTask;reduced:boolean}){
  const t=useSweep(reduced,4100);
  return task.mode==="frame"?<Frame t={t}/>:<Squares task={task} t={t}/>;
}
export default function PythagorasUse({task}:{task:PythagorasTask}){
  return <MovingFigure className="pythagoras-use">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
