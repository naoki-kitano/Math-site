"use client";
import {Fragment} from "react";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type BinaryPlaceTask={mode:"read"|"write"|"carry"};
const ink="#14304c",teal="#006c74",gold="#915100",rule="#b9c9d7";

function Weights({t}:{t:number}){
 const bits=Array.from("11001",Number);
 return <svg data-time={t} viewBox="0 0 300 164" role="img" fill="none" aria-label="左から16、8、4、2、1の位。数字が1の三つの位から16と8と1を足して25。">
  {["数字","重み","値"].map((w,j)=><Label key={w} x={27} y={23+40*j} width={54} words={w} color={ink}/>)}
  {bits.map((bit,i)=>{
    const x=83+i*48,value=2**(4-i),q=phase(t,.04+(4-i)*.13,.22+(4-i)*.13);
    return <g key={i} data-weight={value}>
     <rect x={x-21} y={4} width={42} height={118} rx={4} fill={bit?teal:rule} opacity={q*(bit ? .09:.14)}/>
     <Label x={x} y={23} tex={String(bit)} color={bit?teal:ink}/>
     <g opacity={q}>
      <Label x={x} y={63} tex={String(value)} color={ink}/>
      <Label x={x} y={103} tex={String(value*bit)} color={bit?teal:gold}/>
     </g>
    </g>;
  })}
  <g opacity={phase(t,.76,.94)}><Label x={150} y={143} width={270} tex="16+8+1=25" color={teal}/></g>
 </svg>;
}

function Divide({t}:{t:number}){
 const start=22;
 return <svg data-time={t} viewBox="0 0 300 228" role="img" fill="none" aria-label="22を2で繰り返し割る。余り0、1、1、0、1を右端から順に書くと10110。">
  <path d="M12 178H288" stroke={rule} strokeWidth={1.6}/>
  <Label x={48} y={202} width={88} words="二進法" color={ink}/>
  {Array.from({length:5},(_,i)=>{
    const a=Math.floor(start/2**i),b=Math.floor(a/2),r=a%2;
    const y=20+34*i,q=phase(t,.02+i*.19,.19+i*.19);
    const appear=Math.min(1,3*q),place=Math.max(0,q*2-1),pulse=phase(t,.04+i*.19,.1+i*.19)*(1-phase(t,.18+i*.19,.24+i*.19));
    const x=258-37*i;
    return <g key={i} data-dividend={a}>
     <g opacity={appear}>
      <rect x={234} y={y-16} width={48} height={32} rx={5} fill={teal} opacity={pulse*.18}/>
      {[String(a),"=","2\\times",String(b),"+",String(r)].map((tex,j)=>
       <Label key={j} x={[34,73,122,176,215,258][j]} y={y} tex={tex} width={j===2?62:44} color={j===5?teal:ink}/>)}
     </g>
     <g opacity={place}>
      <rect x={x-16} y={184} width={32} height={36} rx={4} fill={teal} opacity={.08+.12*pulse}/>
      <Label x={x} y={202} width={32} tex={String(r)} color={teal}/>
     </g>
    </g>;
  })}
 </svg>;
}

function Carry({t}:{t:number}){
 const x=(i:number)=>266-50*i;
 return <svg data-time={t} viewBox="0 0 300 182" role="img" fill="none" aria-label="二進法の1011と101を足す。1を二つずつ左隣に繰り上げて、和は10000。">
   <Label x={23} y={99} tex="+" color={ink}/>
   <path d="M10 123H290" stroke={ink} strokeWidth={1.6}/>
   {["1011","101"].map((line,j)=><g key={j}>
    {[...line].reverse().map((digit,i)=><Label key={i} x={x(i)} y={61+38*j} tex={digit} color={ink}/>)}
   </g>)}
   {[0,1,2,3].map(i=>{
    const p=phase(t,.04+.21*i,.24+.21*i),q=phase(p,.35,.96);
    return <Fragment key={i}>
     <rect x={x(i)-21} y={6} width={42} height={167} fill={teal} rx={5} opacity={.12*phase(p,0,.22)*(1-phase(p,.74,1))}/>
     <g data-result={i} opacity={phase(p,.08,.35)}>
       <Label x={x(i)} y={152} tex="0" color={teal}/>
     </g>
     <g data-carry={i} opacity={phase(q,.5,.63)}>
       <rect x={x(i)-50*q-12} y={12} width={24} height={25} fill={gold} fillOpacity={.1} rx={5}/>
       <Label x={x(i)-50*q} y={23} tex={"\\scriptstyle 1"} color={gold} width={35}/>
     </g>
    </Fragment>;
   })}
   <g opacity={phase(t,.88,.97)}><Label x={x(4)} y={152} tex="1" color={teal}/></g>
 </svg>;
}
function Model({mode,reduced}:{mode:BinaryPlaceTask["mode"];reduced:boolean}){
 const t=useSweep(reduced,mode==="read"?3150:4800);
 if(mode==="read")return <Weights t={t}/>;
 return mode==="write"?<Divide t={t}/>:<Carry t={t}/>;
}
export default function BinaryPlaces({task}:{task:BinaryPlaceTask}){
 return <MovingFigure className="binary-places">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
