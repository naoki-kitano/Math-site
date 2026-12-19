"use client";
import {growth,repaymentYear,type BalanceTask,type Deposit,type Repayment} from "../content/balance";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {Formula} from "./MathText";

const teal="#086b70",amber="#96550c",ink="#183452";
const clamp=(x:number)=>Math.min(1,Math.max(0,x));
const stage=(t:number,start:number,duration:number)=>clamp((t-start)/duration);

// Two balances undergo exactly the same operations. Multiplication changes
// their distance, subtracting the same amount from both leaves it fixed.
function Loan({task,reduced}:{task:Repayment;reduced:boolean}){
 const t=useSweep(reduced,5200);
 const {initial,percent,payment}=task;
 const factor=growth(percent);
 const {fixed,afterInterest,end,before,after}=repaymentYear(task);
 const rows=[
  [fixed,initial,before],
  [fixed+payment,afterInterest,after],
  [fixed,end,after],
 ];
 const x=(col:number)=>48+122*col;
 const y=(row:number)=>44+76*row;
 return <>
   <svg viewBox="0 0 340 217" data-time={t} role="img"
    aria-label={`最初の一年。単位は円。基準${fixed}と借入残高${initial}の差は${before}。利息が付くと差は${after}。双方から${payment}を引いても差は${after}のままです。`}>
    {["基準","借入残高","差"].map((title,i)=>
     <Label key={title} x={x(i)} y={14} width={110} color={i===2?teal:ink} words={title}/>)}
    {rows.map((values,i)=>{
     const shown=i?stage(t,i===1?.36:.79,.1):1;
     return <g key={i} data-amounts={i} opacity={shown}>
       <Label x={109} y={y(i)} tex="-" width={33}/>
       <Label x={231} y={y(i)} tex="=" width={33}/>
       {values.map((v,j)=><g key={j}>
         {j===2&&<rect x={x(j)-40} y={y(i)-16} width="80" height="32" rx="8" fill="#d9f0ed"/>}
         <Label x={x(j)} y={y(i)} width={85} tex={String(v)} color={j===2?teal:ink}/>
       </g>)}
     </g>;
    })}
    {[0,1].map(i=>{
     const f=stage(t,i?.55:.1,.26);
     return <g key={i} data-transaction={i}>
      {[0,1,2].map(j=>{
       const keep=i===1&&j===2;
       const op=i?`-${payment}`:`\\times${factor}`;
       const color=i&&!keep?amber:teal;
       const start=y(i)+19,here=start+37*f,left=x(j)-38;
       return <g key={j} opacity={clamp(f*5)}>
         <line x1={left} y1={start} x2={left} y2={here} stroke={color} strokeWidth="2"/>
         <polyline points={`${left-4},${here-5} ${left},${here} ${left+4},${here-5}`}
          opacity={clamp((f-.16)*4)} stroke={color} fill="none"
          strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/>
         <Label x={x(j)+7} y={y(i)+38} width={84} color={color}
          {...(keep?{words:"同じ"}:{tex:op})}/>
       </g>;
      })}
     </g>;
    })}
   </svg>
   <figcaption style={{opacity:stage(t,.89,.11)}}>
    <Formula tex={`L-A_{k+1}=${factor}(L-A_k)`}/>
   </figcaption>
 </>;
}

// An end-of-year deposit starts at its own tick. Only intervals traversed
// AFTER that tick increase its exponent. Show the first, second and last.
function Deposits({task,reduced}:{task:Deposit;reduced:boolean}){
 const {years,percent,payment}=task;
 const factor=growth(percent);
 const t=useSweep(reduced,1800+years*500);
 const elapsed=(years-1)*stage(t,.1,.79);
 const year=Math.floor(elapsed);
 const x=(k:number)=>78+236*k/(years-1);
 const active=years===2?[0,1]:[0,1,years-1];
 const ticks=Array.from({length:years},(_,i)=>i);
 return <svg viewBox={`0 0 340 ${31+active.length*61}`} data-time={t} role="img"
   aria-label={`毎年末に${payment}円を入金。${years>3?"初回、二回目、最終回を抜粋。":""}初回の入金に利息が付くのは${years-1}回、最後の入金には0回です。`}>
   <Label x={28} y={15} words="年末" width={54}/>
   {ticks.map(i=><g key={i}>
     <Label x={x(i)} y={15} tex={String(i+1)} width={30}/>
     <path d={`M${x(i)} 32 v${61*active.length-40}`} stroke="#c3d1da" strokeDasharray="3 5"/>
   </g>)}
   {years>3&&<g fill={ink} aria-hidden="true" data-omitted={years-3}>
     {[134,141,148].map(y=><circle key={y} cx={28} cy={y} r={1.9}/>)}
   </g>}
   {active.map((k,i)=>{
     const y=49+61*i;
     const color=k===years-1?amber:teal;
     const start=x(k),end=x(Math.max(k,elapsed)),count=year-k;
     const expression=count>0?`${payment}\\times ${factor}^{${count}}`:String(payment);
     return <g key={k} data-deposit={k+1}>
       <Label x={28} y={y} width={56} words={k===0?"初回":k===years-1?"最後":"二回目"} color={color}/>
       <circle cx={start} cy={y} r="6" fill="white" stroke={color} strokeWidth="2"/>
       {count>=0&&<>
         <path d={`M${start} ${y} H${end}`} stroke={color} strokeWidth="3"/>
         <circle data-principal="" cx={end} cy={y} r="6" fill={color}/>
         <rect x="86" y={y+11} width="218" height="33" fill="#f0f6fa" rx="8"/>
         <Label x={195} y={y+27} tex={expression} width={210} color={color}/>
       </>}
     </g>;
   })}
 </svg>;
}
export default function BalancePicture({task}:{task:BalanceTask}){
 return <MovingFigure className="balance-picture">
  {reduced=>task.kind==="loan"?<Loan reduced={reduced} task={task}/>:<Deposits reduced={reduced} task={task}/>}
 </MovingFigure>;
}
