"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {between,teal,ink,gold,grid,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {bubbleSize,ranked,type ChartTask,type DaysTask,type RequestTask,type SizeTask} from "../content/chart-constructions";
export type {ChartTask};

function Requests({task,t}:{task:RequestTask;t:number}){
  const {bars}=ranked(task),x=(i:number)=>78+83*i,percent=(r:number)=>192-1.5*r;
  const done=phase(t,.09,.85)*2;
  const points=bars.map((bar,i):Point=>[x(i),percent(bar.share)]);
  const index=Math.min(Math.floor(done),1),p=between(points[index],points[index+1],done-index);
  return <svg viewBox="0 0 356 236" role="img" data-time={t}
    aria-label={`棒は件数、折れ線は累積比率。${bars.map(d=>d.name+"が"+d.count+"件、ここまでで"+d.share+"パーセント").join("。")}。`}>
    <Label x={47} y={16} words="件数" width={80} color={teal}/>
    <Label x={279} y={16} words="累積比率" width={118} color={gold}/>
    <path d="M36 42V192H286V42" stroke={grid} strokeWidth="2" fill="none"/>
    {[0,5,10].map(n=><Label key={n} x={15} y={192-15*n} tex={String(n)} width={30} color={teal}/>)}
    {[0,100].map(n=><Label key={n} x={321} y={percent(n)} tex={`${n}\\%`} width={69} color={gold}/>)}
    {bars.map(({name,count},i)=><g key={name}>
      <rect data-bar={i} x={x(i)-32} y={192-15*count} width={64} height={15*count}
        fill={i<=1?"#d6eeeb":"#edf5f4"} stroke={teal} strokeWidth="1.8"/>
      <Label x={x(i)} y={169} tex={String(count)} color={teal}/>
      <Label x={x(i)} y={216} words={name} width={95} color={ink}/>
    </g>)}
    <polyline data-cumulative="" points={[...points.slice(0,index+1),p].join(" ")} stroke={gold} strokeWidth="3.2" fill="none"/>
    {points.map(([cx,cy],i)=><circle key={i} opacity={Number(i<=done)} cx={cx} cy={cy} r="4.5" fill={gold}/>)}
    <circle data-current="" cx={p[0]} cy={p[1]} r="4.5" fill={gold}/>
    <g opacity={phase(t,.48,.58)}>
      <line x1={x(1)} y1={points[1][1]} x2={286} y2={points[1][1]} stroke={gold} strokeDasharray="4 3" strokeWidth="1.7"/>
      <Label x={321} y={points[1][1]} tex={`${bars[1].share}\\%`} width={69} color={gold}/>
    </g>
  </svg>;
}

function Bubbles({task,t}:{task:SizeTask;t:number}){
  const {scale,next}=bubbleSize(task),r=35,cy=110;
  const outer=r*(1+(scale-1)*phase(t,.09,.74)),labels=phase(t,.75,.86);
  return <svg viewBox="0 0 356 222" role="img" data-time={t}
    aria-label={`半径 ${task.radius} の円を縦横 ${scale} 倍に拡大します。外側の正方形も円も、面積は ${scale**2} 倍です。`}>
    {([66,243] as const).map((cx,i)=>{
      const radius=i?outer:r;
      return <g key={cx}>
        <rect x={cx-radius} y={cy-radius} width={2*radius} height={2*radius} fill="none" stroke={grid} strokeWidth="2"/>
        <circle data-size={i} cx={cx} cy={cy} r={radius} stroke={teal} strokeWidth="2.5" fill="#e1f3f0"/>
        {i===1&&<path opacity={labels} d={`M${cx-radius} ${cy}h${2*radius}M${cx} ${cy-radius}v${2*radius}`}
          stroke="#819ba9" strokeWidth="1.6" strokeDasharray="5 3"/>}
        <line x1={cx} y1={cy} x2={cx+radius} y2={cy} stroke={gold} strokeWidth="3"/>
        <circle cx={cx} cy={cy} r="3.6" fill={gold}/>
        <g opacity={i?labels:1}>
          <Label x={cx} y={18} words={`${i?task.after:task.people}人`} width={114} color={ink}/>
          <Label x={cx+radius/2} y={cy-16} tex={String(i?next:task.radius)} color={gold}/>
          <Label x={cx} y={202} tex={`${(i?next:task.radius)**2}\\pi`} width={94} color={teal}/>
        </g>
      </g>;
    })}
  </svg>;
}

function Week({task,t}:{task:DaysTask;t:number}){
  const days=Array.from("月火水木金土日");
  const pos=(i:number):Point=>[57+i*44,192-task.visits[i]*3.75];
  const progress=phase(t,.05,.88)*6,index=Math.min(5,Math.floor(progress));
  const p=between(pos(index),pos(index+1),progress-index);
  return <svg viewBox="0 0 356 236" role="img" data-time={t}
    aria-label={`図書室の利用者数。${task.visits.map((v,i)=>days[i]+"曜"+v+"人").join("、")}。`}>
    <Label x={50} y={14} words="人数" width={80} color={ink}/>
    {[0,10,20,30,40].map(n=>{
      const y=192-n*3.75;
      return <g key={n}>
        <path d={`M41 ${y}H341`} stroke={grid} strokeWidth={n===0?2:1}/>
        <Label x={19} y={y} tex={String(n)} width={38} color={ink}/>
      </g>;
    })}
    {days.map((label,i)=><Label key={i} x={pos(i)[0]} y={216} words={label} width={38} color={ink}/>)}
    <polyline data-week="" points={[...days.slice(0,index+1).map((_,i)=>pos(i)),p].join(" ")} stroke={teal} strokeWidth="3" fill="none"/>
    {days.map((label,i)=><circle key={label} data-day={i} cx={pos(i)[0]} cy={pos(i)[1]} r="4.5" fill={teal}/>)}
    <circle data-current="" cx={p[0]} cy={p[1]} r="5.8" fill={gold}/>
  </svg>;
}

function Scene({task,reduced}:{task:ChartTask;reduced:boolean}){
  const t=useSweep(reduced,3550);
  if(task.mode==="requests")return <Requests task={task} t={t}/>;
  if(task.mode==="bubble")return <Bubbles task={task} t={t}/>;
  return <Week task={task} t={t}/>;
}
export default function ChartSteps({task}:{task:ChartTask}){
  return <MovingFigure className="chart-steps">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
