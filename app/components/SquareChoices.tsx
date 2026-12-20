"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,gold,teal} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
export type SquareChoiceTask=
 | {mode:"radical"|"both";root:number}
 | {mode:"split";unit:number};

function Candidates({root,both,t}:{root:number;both:boolean;t:number}){
  const select=phase(t,.54,.76),square=root*root;
  const description=`${root} とマイナス ${root} はどちらも二乗すると ${square}。`+
    (both?"平方根はその両方です。":"根号は正の方を表します。");
  return <svg viewBox="0 0 352 221" data-time={t} role="img" aria-label={description}>
    {[-1,1].map(sign=>{
      const x=176+96*sign,len=phase(t,.09,.33),color=sign>0?teal:gold;
      const right=x-67*sign*len,y=58+54*len;
      return <g key={sign} data-option={sign}>
        <rect x={x-57} y="6" rx="8" width="114" height="44" stroke={color} fill={color} fillOpacity=".08"
          strokeWidth="2.5" opacity={both||sign>0?select:0}/>
        <Label x={x} y={27} width={101} height={42} tex={String(sign*root)} color={color}/>
        <g opacity={phase(t,.09,.17)}>
          <path d={`M${x} 58L${right} ${y}l${sign*3} -12M${right} ${y}l${sign*13} -1`}
            fill="none" stroke={color} strokeWidth="2.6" strokeLinejoin="round"/>
        </g>
      </g>;
    })}
    <Label x={176} y={73} width={83} height={42} words="二乗" color={ink}/>
    <g data-square="" opacity={phase(t,.32,.42)}>
      <Label x={176} y={125} width={97} height={53} tex={String(square)} color={ink}/>
    </g>
    <g data-answer="" opacity={phase(t,.78,.91)}>
      <Label x={176} y={181} width={315} height={57}
        tex={both?`\\textcolor{${gold}}{-${root}},\\quad\\textcolor{${teal}}{${root}}`:`\\sqrt{${square}}=\\textcolor{${teal}}{${root}}`}
        color={ink}/>
    </g>
  </svg>;
}

function Split({unit,t}:{unit:number;t:number}){
  const length=phase(t,.09,.46),sides=phase(t,.45,.63);
  return <svg viewBox="0 0 356 236" data-time={t} role="img"
    aria-label={`面積 ${9*unit} の正方形を九等分すると一枚の面積は ${unit}。元の一辺は小さい正方形の三辺分です。`}>
    <rect x="12" y="12" width="174" height="174" stroke={teal} strokeWidth="2.2" fill={teal} fillOpacity=".05"/>
    {[70,128].map(x=><path key={x} data-grid="" d={`M${x} 12v${174*length} M12 ${x}h${174*length}`} stroke={teal} strokeWidth="1.8"/>)}
    <g opacity={length}>
      <rect x="12" y="128" width="58" height="58" fill={gold} fillOpacity=".15"/>
      <Label x={41} y={157} tex={String(unit)} color={gold}/>
    </g>
    {[41,99,157].map((x,i)=><g key={i} data-side={i} opacity={sides}>
      <path d={`M${x-26} 189h52`} stroke={i?teal:gold} strokeWidth="4.5"/>
      <Label x={x} y={212} width={56} height={43} tex={`\\sqrt{${unit}}`} color={i?teal:gold}/>
    </g>)}
    <Label x={271} y={46} width={162} tex={`${9*unit}=9\\times${unit}`} height={49} color={ink}/>
    <g opacity={phase(t,.69,.88)}>
      <Label x={271} y={122} width={161} height={58} tex={`\\sqrt{${9*unit}}=3\\sqrt{${unit}}`} color={teal}/>
    </g>
  </svg>;
}
function Scene({task,reduced}:{task:SquareChoiceTask;reduced:boolean}){
  const t=useSweep(reduced,3800);
  return task.mode==="split"?<Split {...task} t={t}/>:<Candidates root={task.root} both={task.mode==="both"} t={t}/>;
}
export default function SquareChoices({task}:{task:SquareChoiceTask}){
  return <MovingFigure className="square-choices">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
