"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ChoiceTableTask=
  | {mode:"passage"|"drinks"}
  | {mode:"digits"|"even";cards:number[]};
const ink="#183452",teal="#176c82",gold="#936114",gray="#587381";

function rowsFor(task:ChoiceTableTask){
  switch(task.mode){
    case "passage":return {
      first:"入口",second:"出口",rows:["A","B","C"],cols:["1","2"],
      value:(a:string,b:string)=>`(${a},${b})`,
    };
    case "drinks":return {
      first:"パン",second:"飲み物",rows:["白パン","黒パン"],cols:["A","B","C"],
      value:(a:string,b:string)=>a==="黒パン"&&b==="C"?null:b,
    };
    default:return {
      first:"十の位",second:"一の位",
      rows:task.cards.filter(a=>a!==0).map(String),
      cols:task.cards.filter(b=>task.mode==="digits"||b%2===0).map(String),
      value:(a:string,b:string)=>a===b?null:a+b,
    };
  }
}

function Grid({task,reduced}:{task:ChoiceTableTask;reduced:boolean}){
  const {rows,cols,value,first,second}=rowsFor(task);
  // For an even number the units digit determines which branches to inspect.
  const byColumn=task.mode==="even",size=byColumn?cols.length:rows.length;
  const t=useSweep(reduced,3300);
  const w=258/cols.length,h=46;
  const X=(i:number)=>91+w*(i+.5),Y=(i:number)=>72+h*(i+.5);
  const note=rows.map(a=>{
    const entries=cols.map(b=>value(a,b)).filter(Boolean);
    return `${first} ${a} では ${entries.join("、")}。`;
  }).join("");
  return <svg role="img" aria-label={note} data-time={t} viewBox={`0 0 360 ${78+h*rows.length}`}>
    <Label x={46} y={48} words={first} color={ink} width={90}/>
    <Label x={220} y={15} words={second} color={ink} width={118}/>
    {cols.map((col,i)=><Label key={i} x={X(i)} y={50} tex={col} color={byColumn?gold:ink}/>)}
    {rows.map((row,i)=><g key={row}>
      <Label x={46} y={Y(i)} width={90} color={byColumn?ink:teal}
        {...(task.mode==="drinks"?{words:row}:{tex:row})}/>
      {cols.map((col,j)=>{
        const item=value(row,col),k=byColumn?j:i,l=byColumn?i:j;
        const progress=t*size-k,p=phase(progress,.06+.21*l,.39+.21*l);
        const x=X(j),y=Y(i),color=byColumn?gold:teal;
        return <g key={col} data-cell={item??"skip"} data-part={k}>
          <rect x={x-w/2+2} y={y-21} width={w-4} height={42} rx="3" fill="#f1f5f7"/>
          <rect data-piece="" x={x-w/2+2} y={y-21} width={(w-4)*(byColumn?1:p)} height={42*(byColumn?p:1)}
            rx="3" opacity={item?".11":".055"} fill={item?color:gray}/>
          <g opacity={p}><Label x={x} y={y} tex={item??"\\times"} color={item?color:gray} width={w-3}/></g>
        </g>;
      })}
    </g>)}
  </svg>;
}
export default function ChoiceTable({task}:{task:ChoiceTableTask}){
  return <MovingFigure className="choice-table">{reduced=><Grid task={task} reduced={reduced}/>}</MovingFigure>;
}
