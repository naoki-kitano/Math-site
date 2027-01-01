"use client";
import {Fragment,useMemo} from "react";
import {type SubstitutionRoots,substitutionPlan} from "../lib/substitution-roots";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const ink="#173352",allowed="#006d70",other="#8a5017";
const part=(t:number,start:number,end:number)=>Math.max(0,Math.min(1,(t-start)/(end-start)));

function Roots({task,reduced}:{task:SubstitutionRoots;reduced:boolean}){
  const t=useSweep(reduced,3550);
  const {entries,zero,heading}=useMemo(()=>substitutionPlan(task),[task]);
  const power=task.expression==="power";
  const span=part(t,0,.3);
  const first=power?zero:zero+(15-zero)*span,last=zero+(310-zero)*span;
  const description=(power?`${task.base} の x 乗は正なので、t は 0 より右だけ。`:
    "対数の値 t は実数全体。真数 x は正。")+entries.map(row=>row.result===null?
      `${row.v} は除く。`:`t が ${row.v} のとき x は ${row.result.replace(/\\frac\{1\}\{(\d+)\}/,"$1 分の 1")}。`).join("");
  return <svg viewBox="0 0 344 216" data-time={t} role="img" aria-label={description}>
    <Label x={172} y={18} width={295} tex={heading} color={ink}/>
    <path d="M13 76H312" stroke="#9eacbb" strokeWidth="1.6"/>
    <Label x={329} y={76} tex="t" color={ink} width={24}/>
    <line data-allowed="" x1={first} x2={last} y1={76} y2={76} stroke={allowed} strokeWidth="4"/>
    {span===1&&<path stroke={allowed} fill="none" strokeWidth="3.3"
      d={"M301 70l9 6-9 6"+(power?"":" M24 70l-9 6 9 6")}/>}
    {!task.values.includes(0)&&<Label x={zero} y={53} tex="0" color={ink}/>}
    {power?<circle data-open="" cx={zero} cy="76" r="5" fill="white" stroke={allowed} strokeWidth="2.5"/>:
      <line x1={zero} x2={zero} y1="70" y2="82" stroke={ink} strokeWidth="1.6"/>}
    {entries.map(({v,pos,center,equation,result},i)=>{
      const valid=result!==null;
      const tone=span<1?ink:valid?allowed:other;
      const travel=part(t,.3+.16*i,.56+.16*i);
      const reveal=part(t,.52+.16*i,.62+.16*i);
      const answer=part(t,.69+.16*i,.82+.16*i);
      return <Fragment key={v}>
        <Label x={pos} y={53} tex={String(v)} color={tone}/>
        <circle data-value={v} cx={pos} cy={76} r="5.7" stroke="white" strokeWidth="1.3" fill={tone}/>
        <line data-link={v} x1={pos} y1={83} x2={pos+(center-pos)*travel} y2={83+36*travel}
          stroke={tone} strokeWidth="1.7" strokeDasharray={valid?undefined:"4 3"}/>
        <g opacity={reveal}>
          <Label x={center} y={138} width={150} tex={equation} color={tone}/>
        </g>
        <g opacity={answer} data-choice={valid?"keep":"exclude"}>
          {valid?<Label x={center} y={184} width={150} tex={"x="+result} color={tone}/>:
            <Label x={center} y={184} width={120} words="除く" color={tone}/>}
        </g>
      </Fragment>;
    })}
  </svg>;
}

export default function SubstitutionPicture({task}:{task:SubstitutionRoots}){
  return <MovingFigure className="root-choice">{reduced=><Roots task={task} reduced={reduced}/>}</MovingFigure>;
}
