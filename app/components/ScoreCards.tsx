"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ScoreCardsTask={mode:"boundary"|"square"|"spread"|"shift"|"replace"|"draw"} | {mode:"eighths";value:number};
const ink="#14304c",teal="#006c74",gold="#915100";

function Boundary({t}:{t:number}){
 const end=phase(t,.28,.78),reveal=phase(t,.79,.98);
 return <svg role="img" aria-label="1、2、2、3、4、4の6枚。3未満は初めの3枚。3以下なら3のカードが加わり4枚。" viewBox="0 0 312 161" fill="none" data-time={t}>
  {[1,2,2,3,4,4].map((v,i)=>{
    const x=31+50*i,color=v<3?teal:v===3?gold:ink;
    return <g key={i} data-card={v}>
      <rect x={x-21} y={50} width={42} height={58} rx={6} stroke={color} strokeWidth={1.8} fill={color}
        fillOpacity={v<3 ? .11 : v===3 ? .17*end : 0}/>
      <Label x={x} y={79} tex={String(v)} color={color}/>
    </g>;
  })}
  <path d="M10 45V36H152V45" stroke={teal} strokeWidth={2.5}/>
  <Label x={81} y={17} width={135} tex="X&lt;3" color={teal}/>
  <path d="M10 115V124H152" stroke={teal} strokeWidth={2.5}/>
  <path data-extra="" d={`M152 124H${152+50*end}V115`} stroke={gold} strokeWidth={2.5}/>
  <g opacity={reveal}><Label x={106} y={144} width={135} tex={"X\\le3"} color={ink}/></g>
 </svg>;
}

function Squares({spread,t}:{spread:boolean;t:number}){
 const scores=[1,1,5,9],values=scores.map(x=>spread?x-4:x);
 const label=spread?"平均4からの差はマイナス3、マイナス3、1、5。その二乗は9、9、1、25。":
   "等確率の4枚の得点は1、1、5、9。得点を一辺にした正方形の面積は1、1、25、81。";
 const grow=phase(t,.12,.72);
 return <svg role="img" aria-label={label} viewBox="0 0 320 164" fill="none" data-time={t}>
   {values.map((v,i)=>{
     const x=40+80*i,color=v<0?gold:teal,side=Math.abs(v)*(spread?13:8);
     return <g key={i} data-original={scores[i]}>
       <Label x={x} y={18} width={76} color={color} tex={String(v)}/>
       <path d={`M${x-side/2} ${112-side}V112`} stroke={color} strokeWidth={3}/>
       <rect data-square={v} x={x-side/2} y={112-side} width={side*grow} height={side}
         stroke={color} strokeWidth={1.7} fill={color} fillOpacity={.17}/>
       <g opacity={phase(t,.74,.95)}>
         <Label x={x} y={141} width={62} tex={String(v*v)} color={color}/>
       </g>
     </g>;
   })}
 </svg>;
}
function Shift({t}:{t:number}){
 const u=phase(t,.13,.79);
 const x=(v:number)=>75+9*(v+19);
 return <svg role="img" aria-label="上段の両端はマイナス19とマイナス1で平均はマイナス10。全体を7だけ右へ移すと下段の平均はマイナス3。平均からの距離はどちらも9。" viewBox="0 0 338 184" fill="none" data-time={t}>
   {[-19,-10,-1].map(v=><path key={v} d={`M${x(v)} 86L${x(v+7*u)} 126`} stroke="#7a99af" strokeDasharray="4 3" strokeWidth={1.6}/>)}
   {[0,1].map(i=>{
     const offset=i?u*7:0,y=49+86*i;
     const c=x(-10+offset);
     return <g key={i} data-row={i}>
       <path d={`M55 ${y}H320`} stroke="#839aad" strokeWidth={1.5}/>
       <g opacity={i?phase(t,.79,.95):1}>
         <Label x={25} y={y} tex={i?"Z":"Y"} color={ink}/>
         {[-19,-10,-1].map(v=><Label key={v} x={x(v+offset)} y={y+24} width={56} color={ink} tex={String(v+7*i)}/>)}
       </g>
       {[-1,1].map(j=>{
         const color=j===1?teal:gold;
         return <g key={j}>
           <line data-half={j} x1={c} x2={c+j*81} y1={y} y2={y} stroke={color} strokeWidth={4}/>
           <Label x={c+j*40.5} y={y-20} tex="9" color={color}/>
         </g>;
       })}
       <path d={`M${c} ${y-10}v20`} stroke={ink} strokeWidth={2}/>
       <rect x={c-86} y={y-5} width={10} height={10} fill={gold}/>
       <circle cx={c+81} cy={y} r={5.5} fill={teal}/>
     </g>;
   })}
 </svg>;
}

function Sums({replace,t}:{replace:boolean;t:number}){
 const appear=phase(t,.1,.65);
 const label=replace?"カードを戻すと2と2の和4、2と8の和も8と2の和も10、8と8の和16。四通りが等確率。":
    "カードを戻さないので、同じ数字の組は出ない。残る二通りの和はどちらも10。";
 return <svg role="img" aria-label={label} viewBox="0 0 304 192" data-time={t} fill="none">
  <path d="M12 50H292M12 116H292M89 6V183M193 6V183" stroke="#b1c6d5" strokeWidth={1.5}/>
  <Label x={45} y={25} width={83} tex="X+Y" color={ink}/>
  {[2,8].map((v,i)=><g key={v}>
    <Label x={141+104*i} y={25} width={85} tex={`Y=${v}`} color={teal}/>
    <Label x={45} y={83+66*i} width={80} tex={`X=${v}`} color={gold}/>
    {[2,8].map((w,j)=>{
      const x=141+104*j,y=83+66*i,removed=!replace&&i===j;
      return <g key={w} data-total={v+w}>
        {removed&&<g opacity={appear}>
          <path d={`M${x-16} ${y-14}l32 28m0 -28 -32 28`} stroke="#708393" strokeWidth={2.3}/>
        </g>}
        {!removed&&<rect x={x-44} y={y-25} width={88} height={50} fill={v+w===10?"#d5eeeb":"#ebf0f5"} opacity={appear} rx={6}/>}
        <g opacity={removed?1-phase(t,.04,.1):replace?phase(t,.07+.14*(2*i+j),.3+.14*(2*i+j)):1}>
          <Label x={x} y={y} tex={String(v+w)} color={ink}/>
        </g>
      </g>;
    })}
  </g>)}
 </svg>;
}

function Eighths({value,t}:{value:number;t:number}){
 const divide=phase(t,.22,.58),open=phase(t,.32,.60);
 const show=phase(t,.60,.88);
 const unit=String.raw`\dfrac18`;
 return <svg role="img" aria-label={`左右の確率はそれぞれ8分の1。中央の4分の3を6等分すると、同じ確率の8枚はマイナス${value}が1枚、0が6枚、${value}が1枚。`}
   viewBox="0 0 328 98" data-time={t} fill="none">
  {[-1,1].map(sign=>{
   const x=164+140*sign;
   return <g key={sign} data-end={sign*value}>
    <Label x={x} y={26} tex={unit} color={gold} width={40} height={50}/>
    <rect x={x-20} y={57} width={40} height={36} rx={3} fill="#fff1d9" stroke={gold} strokeWidth={1.8}/>
    <Label x={x} y={75} tex={String(sign*value)} color={gold} width={40}/>
   </g>;
  })}
  <Label x={164-27*open} y={26} tex={String.raw`\dfrac34`} color={teal} height={50}/>
  {show>0&&<g opacity={show}>
   <Label x={164} y={26} tex="=" color={teal} width={22}/>
   <Label x={191} y={26} tex={String.raw`\dfrac68`} color={teal} height={50}/>
  </g>}
  <rect data-middle={6} x={44} y={57} width={240} height={36} rx={3} fill="#e3f6f3" stroke={teal} strokeWidth={1.8}/>
  {t<.22&&<g opacity={1-phase(t,.06,.22)}><Label x={164} y={75} tex="0" color={teal}/></g>}
  {[1,2,3,4,5].map(i=><line key={i} data-cut={i} x1={44+40*i} x2={44+40*i} y1={57} y2={57+36*divide} stroke={teal} strokeWidth={1.8}/>)}
  {t>.46&&<g opacity={phase(t,.46,.70)}>
   {[0,1,2,3,4,5].map(i=><Label key={i} x={64+40*i} y={75} tex="0" color={teal} width={38}/>)}
  </g>}
 </svg>;
}

function Cards({task,reduced}:{task:ScoreCardsTask;reduced:boolean}){
 const t=useSweep(reduced,3200);
 if(task.mode==="eighths")return <Eighths value={task.value} t={t}/>;
 if(task.mode==="shift")return <Shift t={t}/>;
 if(task.mode==="replace"||task.mode==="draw")return <Sums t={t} replace={task.mode==="replace"}/>;
 return task.mode==="boundary"?<Boundary t={t}/>:<Squares spread={task.mode==="spread"} t={t}/>;
}
export default function ScoreCards({task}:{task:ScoreCardsTask}){
 return <MovingFigure className="score-cards">{reduced=><Cards task={task} reduced={reduced}/>}</MovingFigure>;
}
