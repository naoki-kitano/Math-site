"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type EventTask={mode:"one-head"|"first-tail"|"both-sides"|"union"|"exclusive"};
const ink="#183452",teal="#176c82",gold="#936114",slate="#5d6f80";

function OneHead({t}:{t:number}){
  const p=phase(t,.12,.76);
  const rows=["表表表","表表裏","表裏表","裏表表","裏裏裏","表裏裏","裏表裏","裏裏表"];
  return <svg role="img" aria-label="全八通りのうち表が一回なのは、表裏裏、裏表裏、裏裏表の三通り。" viewBox="0 0 360 157" data-time={t}>
    {rows.map((row,i)=>{
      const keep=row.split("表").length===2;
      const x=48+88*(i%4),y=(i<4?31:76)+(keep?6:-6)*p;
      return <g key={row} data-flip={row}>
        <rect x={x-41} y={y-20} width="82" height="40" rx="4" fill="#eff4f6"/>
        {keep&&<rect x={x-41} y={y-20} width="82" height="40" rx="4" fill="#daedef" stroke={teal} strokeWidth="2" opacity={p}/>}
        <Label x={x} y={y} words={row} color={keep?ink:slate} width={82}/>
      </g>;
    })}
    <g opacity={phase(t,.6,.96)}>
      <path d="M98 107v6h254v-6" fill="none" stroke={teal} strokeWidth={2}/>
      <Label x={225} y={135} words="表が一回の三通り" color={teal} width={233}/>
    </g>
  </svg>;
}

function TossFilter({t,tail}:{t:number;tail:boolean}){
  const p=phase(t,.12,.75),q=phase(t,.6,.96);
  const rows=tail?["裏裏裏","裏裏表","裏表裏","裏表表"]:["表表表","表表裏","表裏表","表裏裏","裏裏裏","裏裏表","裏表裏","裏表表"];
  return <svg role="img" aria-label={tail?"一番目が裏の四列から、裏裏裏だけを除く。":"全八列。表表表と裏裏裏を分けると、表も裏も出る列が六つ残る。"}
    viewBox="0 0 360 157" data-time={t}>
    {rows.map((row,i)=>{
      const col=i%4,same=!col,x=48+88*col+(same?-3:3)*p,y=tail?54+(same?-18:18)*p:(i<4?33:79)+(same?24:-4)*p;
      return <g key={row} data-flip={row}>
        <rect x={x-41} y={y-20} width="82" height="40" rx="4" fill="#eff4f6"/>
        <rect x={x-41} y={y-20} width="82" height="40" rx="4" fill={same?"#e8ecf0":"#daedef"} opacity={p}/>
        <Label words={row} x={x} y={y} color={same?slate:ink} width={82}/>
      </g>;
    })}
    <g opacity={q}>
      <path d="M98 104v7h254v-7" fill="none" stroke={teal} strokeWidth={2}/>
      <Label x={45} y={138} words="除く" color={slate} width={80}/>
      <Label x={225} y={138} words={tail?"表が一回以上":"表も裏も出る"} color={teal} width={210}/>
    </g>
  </svg>;
}

function Multiples({overlap,t}:{overlap:boolean;t:number}){
  const top=overlap?[2,4,6,8,12,10]:[2,4,6,8],bottom=overlap?[10,5]:[5];
  const dx=44,x0=180-dx*top.length/2;
  const dy=37*(1-phase(t,.12,.83)),last=x0+dx*top.length;
  const note=overlap?"2の倍数六枚と5の倍数二枚で、10は同じ一枚。合わせて七枚。":
    "9以下の2の倍数は2、4、6、8。5の倍数は5だけで、共通するカードはない。";
  return <svg role="img" aria-label={note} viewBox="0 0 360 201" data-time={t}>
    <Label x={x0+dx*(top.length-1)/2} y={53-dy} words="2の倍数" color={teal} width={140}/>
    <path d={`M${x0-21} ${76-dy}v-7h${dx*top.length-2}v7`} stroke={teal} strokeWidth="2" fill="none"/>
    <Label x={last-dx*(bottom.length-1)/2} y={147+dy} words="5の倍数" color={gold} width={122}/>
    <path d={`M${last+21} ${124+dy}v7h-${dx*bottom.length-2}v-7`} stroke={gold} strokeWidth="2" fill="none"/>
    {[top,bottom].flatMap((row,k)=>row.map((n,i)=>{
      const x=k?last-dx*(row.length-1-i):x0+dx*i;
      const shared=n===10,col=shared?ink:k?gold:teal;
      // Once the cards touch, print one number for their shared value.
      const joined=shared&&dy<18;
      const y=100+(k?dy:-dy);
      if(joined&&k)return null;
      return <g key={10*n+k} data-card={n} data-row={k}>
        <rect x={x-19} y={y-18} width="38" height={36+(joined?2*dy:0)} rx="4" fill={shared?"#dce4f2":k?"#fff0d8":"#dbedef"}/>
        <g opacity={shared&&k?phase(dy,18,25):1}><Label tex={String(n)} x={x} y={y} width={38} color={col}/></g>
      </g>;
    }))}
  </svg>;
}
function Model({mode,reduced}:{mode:EventTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,2800);
  if(mode==="one-head")return <OneHead t={t}/>;
  return mode==="both-sides"||mode==="first-tail"?<TossFilter t={t} tail={mode==="first-tail"}/>:<Multiples overlap={mode==="union"} t={t}/>;
}
export default function EventComparison({task}:{task:EventTask}){
  return <MovingFigure className="event-comparison">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
