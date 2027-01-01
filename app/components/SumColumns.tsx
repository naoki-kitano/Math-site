"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type SumColumnsTask={mode:"reverse"|"ratio"|"adjacent"|"wide"|"twice"|"half"};
const ink="#14304c",teal="#006c74",gold="#915100";
function Reciprocals({wide,t}:{wide:boolean;t:number}){
 const gap=wide?2:1,count=5+gap;
 const x=(i:number)=>(i+.5)*336/count;
 const slide=phase(t,.12,.54)*gap,group=phase(t,.56,.78);
 const description=wide?"下段を二列右へずらす。3分の1から5分の1が消え、1、2分の1、マイナス6分の1、マイナス7分の1が残る。":
   "下段を一列右へずらす。2分の1から5分の1が消え、1とマイナス6分の1が残る。";
 return <svg viewBox="0 0 336 132" data-time={t} fill="none" role="img" aria-label={description}>
   {Array.from({length:count},(_,i)=>{
     const match=i>=gap&&i<5;
     return <rect key={i} data-cancel={match} x={x(i)-22} y={4} width={44} height={123} rx={8} opacity={group}
       fill={match?"#dfe7ee":i<gap?"#cceae8":"#f6e7cd"} fillOpacity={match ? .48 : .82}/>;
   })}
   {[0,1,2,3,4].map(i=><g key={i}>
     <Label x={x(i)} y={33} height={60} color={i<gap?teal:ink} tex={i===0?"1":`\\dfrac1{${i+1}}`}/>
     <g data-fraction={i+gap+1}>
       <Label x={x(i+slide)} y={98} height={60} color={i+gap>=5?gold:ink} tex={`\\dfrac{-1}{${i+gap+1}}`}/>
     </g>
   </g>)}
 </svg>;
}

function Weights({half,t}:{half:boolean;t:number}){
 const x=(i:number)=>84+47*i;
 const slide=phase(t,.12,.5);
 const label=half?"\\tfrac12 S":"2S";
 const description=`${half?"2分の1":"2"}のk乗の係数。下段を一列右へ送ると、上から下を引いた係数は1が五つとマイナス5。`;
 return <svg viewBox="0 0 350 188" data-time={t} fill="none" role="img" aria-label={description}>
   <path d="M56 6V182M7 40H341M7 133H341" stroke="#b2c4d4" strokeWidth={1.6}/>
   <Label x={28} y={19} tex="k" color={ink}/>
   <Label x={28} y={64} tex="S" color={ink}/>
   <g data-factor="" opacity={phase(t,.5,.53)}><Label x={28} y={109} width={54} height={44} tex={label} color={teal}/></g>
   <Label x={28} y={159} words="差" color={ink}/>
   {[0,1,2,3,4,5].map(i=><g key={i}>
     <Label x={x(i)} y={19} tex={String(i+1)} color={ink}/>
     {i<5&&<>
       <Label x={x(i)} y={64} tex={String(i+1)} color={ink}/>
       <g data-weight={i+1}><Label x={x(i+slide)} y={109} tex={String(i+1)} color={teal}/></g>
     </>}
     <g data-difference={i<5?1:-5} opacity={phase(t,.53+i*.068,.64+i*.068)}>
       <Label x={x(i)} y={159} tex={i<5?"1":"-5"} color={i<5?ink:gold}/>
     </g>
   </g>)}
 </svg>;
}

function Columns({task,reduced}:{task:SumColumnsTask;reduced:boolean}){
 const t=useSweep(reduced,4350);
 if(task.mode==="adjacent"||task.mode==="wide")return <Reciprocals wide={task.mode==="wide"} t={t}/>;
 if(task.mode==="twice"||task.mode==="half")return <Weights half={task.mode==="half"} t={t}/>;
 const reverse=task.mode==="reverse";
 const terms=Array.from({length:5},(_,i)=>reverse?3+2*i:2*(-2)**i);
 const lower=reverse?[...terms].reverse():terms.map(v=>-2*v);
 const count=terms.length+Number(!reverse);
 const x=(i:number)=>60+(i+.5)*294/count;
 const slide=reverse?0:phase(t,.21,.54);
 const labels=reverse?["S_5","S_5","2S_5"]:["S","-2S","3S"];
 const description=reverse?"3、5、7、9、11とその逆順を上下に並べる。中央の7も7と組み、どの列の和も14になる。":
   "2、−4、8、−16、32の和を−2倍し、下段を右に一列ずらす。上から下を引くと途中の四列は0。左に2、右に64が残る。";
 return <svg viewBox="0 0 360 158" data-time={t} fill="none" role="img" aria-label={description}>
   <path d="M58 6V150M5 99H355" stroke="#a9c4d3" strokeWidth={1.6}/>
   {labels.map((s,i)=><g key={i} opacity={i<2?1:phase(t,.58,.68)}>
     <Label x={28} y={[24,72,128][i]} tex={s} width={54} color={ink}/>
   </g>)}
   {Array.from({length:count},(_,i)=>{
     const top=terms[i]??0,sub=lower[reverse?i:i-1]??0,value=reverse?top+sub:top-sub;
     const show=phase(t,.58+i*.051,.67+i*.051);
     const color=value===0?"#466478":reverse?teal:gold;
     return <g key={i} data-result={value} opacity={show}>
       <rect x={x(i)-22} y={3} width={44} height={90} rx={7} fill={color} fillOpacity={value===0 ? .05 : .1}/>
       <Label x={x(i)} y={128} tex={String(value)} color={color}/>
     </g>;
   })}
   {terms.map((v,i)=><Label key={i} x={x(i)} y={24} tex={String(v)} color={ink}/>)}
   {lower.map((v,i)=><g key={i} data-lower={v} opacity={reverse?phase(t,.09*i,.09*i+.15):phase(t,.01,.18)}>
     <Label x={x(i+slide)} y={72} tex={String(v)} color={teal}/>
   </g>)}
 </svg>;
}
export default function SumColumns({task}:{task:SumColumnsTask}){
 return <MovingFigure className="sum-columns">{reduced=><Columns task={task} reduced={reduced}/>}</MovingFigure>;
}
