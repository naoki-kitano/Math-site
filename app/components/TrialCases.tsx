"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type TrialTask={mode:"dice"|"return"|"keep-out"|"order"|"six"|"empty"};
const ink="#183452",teal="#176c82",gold="#936114",red="#aa403d",blue="#2768a6",pale="#dfedef";
const faces=[1,2,3,4,5,6];

function Dice({t}:{t:number}){
  const rows=phase(t,.06,.42),cols=phase(t,.46,.89);
  return <svg data-time={t} role="img" viewBox="0 0 354 215"
    aria-label="一回目の目が素数になる三行と、二回目の目が4以下になる四列の交わりは12マス。">
    <Label x={49} y={125} words="一回目" width={78}/>
    <Label x={230} y={13} words="二回目" width={78}/>
    {faces.map((i,r)=>{
      const prime=i===2||i===3||i===5;
      return <g key={i}>
        <Label x={99} y={62+25*r} width={30} tex={String(i)} color={prime?teal:ink}/>
        <Label x={138+37*r} y={36} width={30} tex={String(i)} color={i<5?gold:ink}/>
        {faces.map((j,c)=><rect key={j} data-cell={`${i},${j}`} x={121+37*c} y={51+25*r} width={34} height={22} rx="2" fill="#edf1f5"/>)}
        {prime&&<rect data-row={i} x={121} y={51+25*r} width={219*rows} height={22} fill="#a9d2da"/>}
      </g>;
    })}
    {[1,2,3,4].map((i,r)=><rect data-col={i} key={i} x={121+37*r} y={51} width={34} height={147*cols} fill="#e4b768" opacity={.58}/>)}
    {[2,3,5].flatMap(i=>[1,2,3,4].map(j=>
      <rect data-common={`${i},${j}`} key={i*10+j} x={121+37*(j-1)} y={51+25*(i-1)} width="34" height="22" fill={teal}
        opacity={phase(cols,(i-1)*25/147,((i-1)*25+22)/147)}/>))}
  </svg>;
}
function AfterFirst({t,replace}:{t:number;replace:boolean}){
  const slide=phase(t,.08,.4)-(replace?phase(t,.59,.93):0),outside=151-109*slide<120;
  return <svg data-time={t} role="img" viewBox="0 0 366 184"
    aria-label={replace?"どちらを引いても戻すと赤は3個のうち2個。":"赤を引くと残り2個のうち赤は1個。青を引くと残りは2個とも赤。"}>
    <Label x={42} y={19} words="一個目" width={80}/>
    <Label x={201} y={19} words="袋の中" width={88}/>
    <Label x={315} y={19} words="赤の割合" width={101}/>
    {[0,1].map(i=>{
      const y=65+i*76;
      return <g key={i}>
        {slide<.46&&<g opacity={1-phase(slide,.1,.46)}><Label x={42} y={y} words={i?"青":"赤"} color={i?blue:red}/></g>}
        <path d={`M120 ${y-28}h151v56H120`} stroke={teal} strokeWidth={2} fill="#f5f9fa"/>
        {[0,1,2].map(j=>{
          const first=j===0,isRed=first?i===0:j===1||i===1,color=isRed?red:blue;
          const x=first?151-109*slide:151+j*47;
          return <g key={j} data-token={isRed?"red":"blue"}>
            <circle cx={x} cy={y} r="19" fill={isRed?"#fce7e4":"#deecff"} stroke={color} strokeWidth="2"/>
            <Label x={x} y={y} width={32} words={isRed?"赤":"青"} color={color}/>
          </g>;
        })}
        <Label x={315} y={y} height={60} tex={outside?`\\dfrac${1+i}2`:"\\dfrac23"} color={ink}/>
      </g>;
    })}
  </svg>;
}
function Order({t}:{t:number}){
  return <svg viewBox="0 0 352 207" data-time={t} role="img"
    aria-label="成功が二回の並びは失敗の位置で分ける。失敗は確率3分の2、成功は3分の1で、どの順でも積は27分の2。">
    {["一回目","二回目","三回目","積"].map((s,j)=>
      <Label x={j===3?303:44+82*j} y={15} words={s} key={s} width={76}/>)}
    {[0,1,2].map(i=><g key={i} data-order={i} opacity={phase(t,.01+.29*i,.23+.29*i)}>
      {[0,1,2].map(j=>{
        const x=44+82*j,y=60+59*i,bad=i===j,color=bad?gold:teal;
        return <g key={j}>
          <rect x={x-39} y={y-28} rx={4} width="77" height="56" fill={bad?"#fff0d8":pale}/>
          <Label x={x-13} y={y} width={51} words={bad?"失敗":"成功"} color={color}/>
          <Label x={x+24} y={y} width={26} height={55} tex={bad?"\\dfrac23":"\\dfrac13"} color={color}/>
        </g>;
      })}
      <Label x={303} y={60+59*i} height={55} tex={"\\dfrac2{27}"} color={ink}/>
    </g>)}
  </svg>;
}
function Remaining({t,empty}:{t:number;empty:boolean}){
  const p=phase(t,.05,.51),q=phase(t,.56,.92);
  return <svg data-time={t} role="img" viewBox="0 0 350 145"
    aria-label={empty?"1未満のカードは残らず、確率の分母が0になる。":"1を除いた五枚に絞ると、偶数は2と4と6の三枚。"}>
    {faces.map(n=>{
      const off=empty||n===1,even=!off&&n%2===0,x=40+(n-1)*54,y=57+(off?-30:17)*p;
      return <g key={n} data-card={n} opacity={off?1-.4*p:1}>
        <rect x={x-22} y={y-21} width={44} height={42} rx={4} fill={even&&q>.01?pale:"#edf2f6"}
          stroke={even?teal:"none"} strokeOpacity={q} strokeWidth={3}/>
        <Label x={x} y={y} tex={String(n)} color={even&&q>.01?teal:ink}/>
      </g>;
    })}
    <g opacity={phase(t,.45,.58)}>
      <path d={empty?"M18 96H332":"M72 100v7H332v-7"} fill="none" stroke={ink} strokeWidth="1.8"/>
      <Label x={empty?175:202} y={126} width={220} words={empty?"条件に合うカードなし":"残った五枚"} color={ink}/>
    </g>
  </svg>;
}
function Model({mode,reduced}:{mode:TrialTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3200);
  switch(mode){
    case "dice":return <Dice t={t}/>;
    case "order":return <Order t={t}/>;
    case "return":case "keep-out":return <AfterFirst t={t} replace={mode==="return"}/>;
    case "six":case "empty":return <Remaining t={t} empty={mode==="empty"}/>;
  }
}
export default function TrialCases({task}:{task:TrialTask}){
  return <MovingFigure className="trial-cases">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
