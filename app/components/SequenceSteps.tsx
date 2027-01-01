"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

import {compareNext,readBothWays,gapValues,type SequenceStepsTask,type IndexedRule} from "../lib/sequence-steps";
export type {SequenceStepsTask} from "../lib/sequence-steps";
const ink="#14304c",teal="#006c74",gold="#915100";

function Indices({t,rule}:{t:number;rule:IndexedRule}){
 const {index,here,next,added}=compareNext(rule);
 const description=`添字に1を足すと第${index+1}項になり、値は${next}。第${index}項の値${here}に1を足すと${added}。`;
 const slide=phase(t,.05,.4),read=phase(t,.4,.56),add=phase(t,.63,.91);
 return <svg role="img" aria-label={description} viewBox="0 0 300 170" data-time={t} fill="none">
   <rect data-index="" x={106+108*slide} y={48} width={60} height={3} rx={1.5} fill={teal}/>
   <Label x={39} y={32} tex="n" color={ink}/>
   <Label x={39} y={96} tex="a_n" color={ink}/>
   <path d="M79 6V119" stroke="#b6c8d3" strokeWidth={1.5}/>
   {[here,next].map((v,i)=><g key={i}>
     <Label x={136+i*108} y={32} tex={String(index+i)} color={i?teal:ink}/>
     <Label x={136+i*108} y={96} tex={String(v)} color={i?teal:gold}/>
   </g>)}
   <path d="M167 32H209L202 26M209 32L202 38" stroke={teal} strokeWidth={2}/>
   <Label x={190} y={14} tex="+1" color={teal}/>
   <path data-read="" d="M244 54V77L238 70M244 77L250 70" opacity={read} stroke={teal} strokeWidth={2}/>
   <g data-add="" opacity={add}>
     <path d="M136 112V131L130 124M136 131L142 124" stroke={gold} strokeWidth={2}/>
     <Label x={166} y={122} tex="+1" color={gold}/>
     <Label x={136} y={149} tex={String(added)} color={gold}/>
   </g>
 </svg>;
}

// Read the same number in opposite directions depending on its row.
function Locate({t,rule}:{t:number;rule:IndexedRule}){
 const {index,value,other}=readBothWays(rule);
 const description=`第${index}項の値は${value}。値が${index}になるのは第${other}項。`;
 return <svg role="img" aria-label={description} viewBox="0 0 300 132" data-time={t} fill="none">
  <Label x={27} y={27} words="番号" width={53} color={ink}/>
  <Label x={76} y={27} tex="n" color={ink}/>
  <Label x={27} y={105} words="値" color={ink}/>
  <Label x={76} y={105} tex="a_n" color={ink}/>
  <path d="M103 5V127" stroke="#b6c8d3" strokeWidth="1.5"/>
  {[value,other].map((answer,i)=>{
    const x=152+97*i,dir=i?-1:1,start=i?105:27;
    const progress=phase(t,.05+.47*i,.35+.47*i);
    const tip=start+dir*(21+35*progress);
    return <g key={i} data-given={i?"value":"index"}>
      <rect x={x-25} y={start-19} width="50" height="38" rx="7" fill="#ddf4ee"/>
      <Label x={x} y={start} tex={String(index)} color={teal}/>
      <path data-read-to={tip} stroke={teal} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"
        d={`M${x} ${start+dir*21}V${tip}m-6 ${-dir*7}L${x} ${tip}l6 ${-dir*7}`}
        opacity={Math.min(1,progress*4)}/>
      <g data-sought={i?"index":"value"} opacity={phase(t,.35+.47*i,.46+.47*i)}>
        <Label x={x} y={start+78*dir} tex={String(answer)} color={ink}/>
      </g>
    </g>;
  })}
 </svg>;
}

function Gaps({t,task}:{t:number;task:Extract<SequenceStepsTask,{mode:"gaps"}>}){
 const {first,step,index}=task,dir=step<0?1:-1;
 const terms=gapValues(task),dt=.88/(index-1);
 const x=(i:number)=>150+62*(i-(index-1)/2),y=(i:number)=>48+26*(step<0?i:index-1-i);
 const description=`初項${first}に公差${step}を${index-1}回足すと、第${index}項は${terms.at(-1)}。`;
 return <svg role="img" aria-label={description} viewBox="0 0 300 182" data-time={t} fill="none">
   {terms.map((term,i)=><g key={i}>
     <Label x={x(i)} y={16} tex={`a_{${i+1}}`} color={ink}/>
     <path d={`M${x(i)} 32V${y(i)-16}`} stroke="#b6c8d3" strokeDasharray="3 4"/>
     {i>0&&<g data-gap={i} opacity={phase(t,dt*(i-1),dt*i-.06)}>
       <path d={`M${x(i)-48} ${y(i)-dir*21}l29 ${dir*13}l-4 ${-dir*9}m4 ${dir*9}l-9 ${dir*2}`} strokeWidth={2.1} stroke={teal}/>
       <Label x={x(i)-36} y={y(i)+(step<0?9:34)} tex={(step>0?"+":"")+step} color={teal}/>
     </g>}
     <g data-term={i+1} opacity={i===0?1:phase(t,dt*i-.06,dt*i+.026)}>
       <Label x={x(i)} y={y(i)} tex={String(term)} color={ink}/>
     </g>
   </g>)}
 </svg>;
}
function Model({task,reduced}:{task:SequenceStepsTask;reduced:boolean}){
 const t=useSweep(reduced,4100);
 if(task.mode==="gaps")return <Gaps task={task} t={t}/>;
 return task.mode==="index"?<Indices rule={task} t={t}/>:<Locate rule={task} t={t}/>;
}
export default function SequenceSteps({task}:{task:SequenceStepsTask}){
 return <MovingFigure className="sequence-steps">{reduced=><Model task={task} reduced={reduced}/>}</MovingFigure>;
}
