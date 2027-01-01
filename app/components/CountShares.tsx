"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold,grid,pale} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

import {shareFrame,type ShareTask,type CompareShares,type CountedGroup} from "../lib/count-shares";

export type {ShareTask};
const red="#b3413f";

function Rows({task:{part,total},t}:{task:CountedGroup;t:number}){
  const groups=total/part,spacing=Math.min(34,104/(groups-1));
  const highlight=phase(t,.13,.46),gap=phase(t,.46,.76)*12;
  return <svg viewBox="0 0 356 204" data-time={t} role="img" aria-label={`${total}人を${part}人ずつの${groups}組に分けると、この階級の${part}人は一組分です。`}>
    {Array.from({length:total},(_,i)=>{
      const x=166+((i%part)-(part-1)/2)*29,y=53+Math.floor(i/part)*spacing-(i<part?gap:0);
      return <circle data-row={Math.floor(i/part)} key={i} cx={x} cy={y} r="10.5" stroke={teal} strokeWidth="1.8" fill={teal} fillOpacity={i<part?.15+.85*highlight:.15}/>;
    })}
    <path d="M35 27H25V169H35" stroke={ink} strokeWidth="2" fill="none"/>
    <Label x={26} y={187} tex={String(total)} color={ink}/>
    <g opacity={highlight}>
      <path d={`M287 ${40-gap}h8v26h-8`} stroke={teal} strokeWidth="2" fill="none"/>
      <Label x={319} y={53-gap} tex={String(part)} color={teal}/>
    </g>
  </svg>;
}

function Outcomes({t,balls}:{t:number;balls?:CountedGroup}){
  const cards=!balls,part=balls?.part??4;
  const n=balls?.total??5,dx=cards?62:Math.min(46,280/(n-1)),select=phase(t,.16,.64);
  const x=(i:number)=>178+(i-(n-1)/2)*dx;
  const a=x(cards?1:0)-dx*.4,b=x(cards?4:part-1)+dx*.4;
  const color=cards?teal:red;
  return <svg viewBox="0 0 356 214" data-time={t} role="img" aria-label={cards?
    "1から5の5枚のうち、1のカードだけを残すと、ほかの4枚が1ではないカードです。":
    `同じ確率で引ける${n}個の玉のうち、赤玉${part}個をまとめます。`}>
    {Array.from({length:n},(_,i)=>{
      const chosen=cards?i>0:i<part;
      const y=95-(chosen?58*select:0);
      return <g data-outcome={i} key={i}>
        {cards?<><rect x={x(i)-23} y={y-30} width="46" height="60" rx="5" fill={chosen?pale:"#fff4db"} stroke={chosen?teal:gold} strokeWidth="2.4"/>
          <Label x={x(i)} y={y} tex={String(i+1)} color={chosen?teal:gold}/></>:
          <circle cx={x(i)} cy={y} r="16" fill={chosen?red:"white"} stroke={chosen?red:ink} strokeWidth="2.3"/>}
      </g>;
    })}
    <g opacity={phase(t,.64,.81)}>
      <path d={`M${a} 75v8H${b}v-8`} stroke={color} fill="none" strokeWidth="2.4"/>
      <Label x={(a+b)/2} y={105} color={color} tex={String(part)}/>
    </g>
    <path d="M24 144v9H332v-9" stroke={ink} strokeWidth="2.4" fill="none"/>
    <Label x={178} y={181} tex={String(n)} color={ink}/>
  </svg>;
}

function Estimate({t}:{t:number}){
  return <svg viewBox="0 0 356 202" data-time={t} role="img" aria-label="調べた100個の20倍が全体の2000個です。赤玉も同じ割合だと見積もると、15個の20倍で約300個です。">
    <path d="M10 106H346" stroke={grid} strokeWidth="1.5"/>
    {[false,true].map((isRed,i)=>{
      const y=68+106*i,q=isRed?phase(t,.53,.84):phase(t,.09,.4);
      const x=142+84*q,color=isRed?red:ink;
      return <g key={i} data-estimate={i}>
        <Label x={34} y={y} words={isRed?"赤玉":"合計"} width={65} height={44} color={color}/>
        <Label x={96} y={y} tex={isRed?"15":"100"} width={61} color={color}/>
        <g opacity={q>0?1:0}>
          <path d={`M136 ${y}H${x}m-9 -6l9 6l-9 6`} fill="none" stroke={color} strokeWidth="2.5"/>
          <Label x={181} y={y-28} tex="\times20" width={89} height={41} color={color}/>
        </g>
        <g opacity={isRed?phase(t,.84,.94):1}>
          <Label x={292} y={y} tex={isRed?"\\text{約}\\,300":"2000"} width={116} height={45} color={color}/>
        </g>
      </g>;
    })}
  </svg>;
}

function CommonWhole({task,t}:{task:CompareShares;t:number}){
  const {rows,aligned}=shareFrame(task,t),balls=task.unit==="balls";
  const left=98,span=238,accent=balls?red:teal;
  const labels=rows.map(({name,total,part})=>balls?`袋 ${name} は ${total} 個中赤玉 ${part} 個`:`${name} 組は ${total} 人中 ${part} 人`);
  const end=left+span*Math.min(...rows.map(r=>r.marked));
  return <svg viewBox="0 0 356 154" data-time={t} role="img"
    aria-label={labels.join("、")+"。全体の長さをそろえると、色のついた長さで割合を比べられます。"}>
    {rows.map(({name,part,total,unit,whole,marked},i)=>{
      const y=39+76*i;
      return <g key={name} data-group={name}>
        <Label x={16} y={y} tex={name} width={31} color={ink}/>
        <Label x={59} y={y} width={64} height={72} tex={`\\dfrac{${part}}{${total}}`} color={ink}/>
        <rect data-whole="" x={left} y={y-15} width={span*whole} height={30} fill={balls?"white":pale} stroke="#6c8198" strokeWidth="1.6"/>
        <rect data-part="" x={left} y={y-15} width={span*marked} height={30} fill={accent}/>
        <g stroke="white" strokeWidth="1.5" opacity={1-phase(t,.1,.39)}>
          {Array.from({length:total-1},(_,j)=>{
            const x=left+span*unit*(j+1);
            return <line key={j} x1={x} y1={y-15} x2={x} y2={y+15}
              stroke={j+1<part?"white":j+1===part?"none":"#92a7bc"}/>;
          })}
        </g>
      </g>;
    })}
    {aligned&&<g data-aligned="" stroke={ink} strokeWidth="1.7" strokeDasharray="4 4">
      <line x1={end} x2={end} y1={54} y2={100}/>
      <line x1={left+span} x2={left+span} y1={54} y2={100}/>
    </g>}
  </svg>;
}

function Scene({task,reduced}:{task:ShareTask;reduced:boolean}){
  const t=useSweep(reduced,task.mode==="compare"?2900:3800);
  if(task.mode==="compare")return <CommonWhole t={t} task={task}/>;
  if(task.mode==="class")return <Rows t={t} task={task}/>;
  if(task.mode==="estimate")return <Estimate t={t}/>;
  return <Outcomes t={t} balls={task.mode==="red"?task:undefined}/>;
}

export default function CountShares({task}:{task:ShareTask}){
  return <MovingFigure className="count-shares">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
