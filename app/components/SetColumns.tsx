"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {setMembers,setName,type SetOperation} from "../content/math1-set-membership";
import {useSweep} from "../lib/use-figure-motion";

export type SetColumnsTask={
  op:SetOperation;
  first:number[];second:number[];
};
const blue="#176c82",amber="#936114",ink="#153553";
const clamp=(v:number)=>Math.max(0,Math.min(v,1));

function ColumnRows({task,reduced}:{task:SetColumnsTask;reduced:boolean}){
  const t=useSweep(reduced,4800);
  const {first,second,op}=task;
  const omit=op==="complement";
  const {columns,answer}=setMembers(op,first,second);
  const x=(i:number)=>207+(i-(columns.length-1)/2)*Math.min(58,225/Math.max(1,columns.length-1));
  const label=setName(op);
  const names=omit?["U","A"]:["A","B"];
  const y=[22,66,134];
  const action=omit?"全体集合の中で A にない数":op==="union"?"片方または両方にある数":"両方にある数";
  const text=`${names[0]} は ${first.join("、")}。${names[1]} は ${second.join("、")}。${action}を一度ずつ集めると ${answer.join("、")}。`;
  return <svg viewBox="0 0 340 157" data-time={t} role="img" aria-label={text}>
    {[...names,label].map((v,i)=><Label key={i} x={36} y={y[i]} width={72} tex={v} color={[blue,amber,ink][i]}/>)}
    <path d="M6 98H338" stroke="#a4b6c4" strokeWidth="1.5"/>
    {columns.map((n,i)=>{
      const selected=answer.includes(n);
      const u=clamp((t-.21-i*.045)/.38),down=u*u*(3-2*u);
      // A shared value has one destination. Pick its lower copy so that a
      // moving label never passes through the same digit in the other row.
      const source=second.includes(n)?1:0;
      const d=(y[2]-y[source])*down;
      const shade=clamp((t-.04-i*.045)/.13);
      return <g key={n} data-column={n}>
        <rect x={x(i)-19} y={2} width="38" height="85" rx="8" fill={ink} opacity={selected ? .09*shade : 0}/>
        {[first,second].map((list,j)=>list.includes(n)&&(
          <g key={j} data-member={j} opacity={selected?1:1-.47*shade}>
            <rect x={x(i)-16} y={y[j]-16} width="32" height="32" rx="6" fill="white" stroke={j?amber:blue} strokeWidth="1.6"/>
            {(!selected||source!==j||d>=33)&&<Label x={x(i)} y={y[j]} tex={String(n)} color={j?amber:blue} width={38}/>}
          </g>
        ))}
        {selected&&<g data-collected={source}>
          <rect x={x(i)-16} y={y[source]+d-16} width="32" height="32" rx="6" fill="#eef6fa" stroke={ink} strokeWidth="2" opacity={clamp(d/6)}/>
          <Label x={x(i)} y={y[source]+d} tex={String(n)} color={d>0?ink:source?amber:blue} width={38}/>
        </g>}
      </g>;
    })}
  </svg>;
}
export default function SetColumns({task}:{task:SetColumnsTask}){
  return <MovingFigure className="set-columns" data-passage="set-columns">
    {reduced=><ColumnRows task={task} reduced={reduced}/>}
  </MovingFigure>;
}
