"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
export type RemainderTask={mode:"positive"|"negative"};

function Model({positive,reduced}:{positive:boolean;reduced:boolean}){
 const t=useSweep(reduced,3800),p=phase(t,.22,.7);
 const a=positive?17:-17,b=5,q=Math.floor(a/b),r=a-b*q;
 const old=q+(positive?-1:1),origin=old*b;
 const x=(n:number)=>148+(n-b*q)*22;
 const left=x(origin+(q-old)*b*p),target=x(a);
 const signed=(n:number)=>n>0?"+"+n:String(n);
 const formula=(k:number)=>a+"=5\\times "+(k<0?"("+k+")":k)+signed(a-b*k);
 const start=1-phase(t,.13,.21),show=phase(t,.72,.82);
 const blue="#235692",teal="#006c74",gold="#94500a",ink="#14304c";
 const label=positive?"10から17までの差は7。基準を15に移すと差は2。":"マイナス15からマイナス17までの差はマイナス2。基準をマイナス20に移すと差は3。";
 return <svg role="img" aria-label={label} viewBox="0 0 300 172" data-time={t} fill="none" strokeLinecap="round">
  <path d="M14 87H286l-8 -4m8 4l-8 4" stroke="#627890" strokeWidth={1.5}/>
  {[-1,0,1].map(i=>{
    const n=b*(q+i),cx=x(n);
    return <g key={n} data-multiple={n}>
     <path d={`M${cx} 81v12`} stroke={ink} strokeWidth={1.8}/>
     <Label x={cx} y={112} tex={String(n)} color={ink} width={58}/>
    </g>;
  })}
  <path d={`M${target} 39V87`} stroke={blue} strokeDasharray="3 3"/>
  <circle cx={target} cy={87} r={4} fill={blue}/>
  <Label x={target} y={22} tex={String(a)} color={blue}/>
  <path d={`M${left} 87V51 H${target}V64`} stroke={show>0?teal:gold} strokeWidth={2.8}/>
  <circle data-origin="" cx={left} cy={87} r={4.8} fill={show>0?teal:gold}/>
  {t<.22?<g opacity={start}>
    <Label x={x(origin)} y={22} tex={signed(a-origin)} color={gold}/>
    <Label x={150} y={150} width={286} color={gold} tex={formula(old)}/>
  </g>:<g opacity={show}>
    <Label x={x(q*b)-10} y={22} tex={signed(r)} color={teal}/>
    <Label x={150} y={150} width={286} color={teal} tex={formula(q)}/>
  </g>}
 </svg>;
}
export default function RemainderShift({task}:{task:RemainderTask}){
 return <MovingFigure className="remainder-shift">{reduced=><Model positive={task.mode==="positive"} reduced={reduced}/>}</MovingFigure>;
}
