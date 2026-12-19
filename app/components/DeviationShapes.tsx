"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
import {phase} from "../lib/chapter-geometry";

export type DeviationTask={mode:"offsets"|"squares";values:number[]}|{mode:"scatter"};
const ink="#183452",teal="#176c82",gold="#936114",soft="#8096ad";
const color=(n:number)=>n===0?ink:n<0?gold:teal;
const signed=(n:number)=>(n>0?"+":"")+n;
const center=(values:number[])=>values.reduce((a,b)=>a+b,0)/values.length;

function Offsets({values,t}:{values:number[];t:number}){
  const mean=center(values),x=152;
  const unit=Math.min(42,96/Math.max(1,mean-Math.min(...values)),136/Math.max(1,Math.max(...values)-mean));
  return <svg role="img" data-time={t} viewBox="0 0 370 225"
    aria-label={`平均 ${mean} を基準に上から記録順。`+values.map(n=>`${n} の偏差は ${signed(n-mean)}。`).join("")}>
    <line x1={x} x2={x} y1="38" y2="211" stroke={ink} strokeDasharray="4 4" strokeWidth="2"/>
    <Label x={x} y={20} tex={`\\bar x=${mean}`} color={ink} width={100}/>
    {values.map((v,i)=>{
      const y=60+i*45,d=v-mean,end=x+unit*d,p=phase(t,.03+.14*i,.54+.14*i),c=color(d);
      return <g key={i} data-index={i}>
        <line x1="52" y1={y} x2="294" y2={y} stroke="#dce5ec" strokeWidth="2"/>
        <line data-delta="" x1={x} y1={y} x2={x+(end-x)*p} y2={y} stroke={c} strokeWidth="5"/>
        <circle cx={end} cy={y} r={5.5} fill={c}/>
        <Label x={23} y={y} tex={String(v)} color={ink}/>
        <g opacity={p}><Label x={331} y={y} tex={signed(d)} color={c} width={64}/></g>
      </g>;
    })}
  </svg>;
}

function Squares({values,t}:{values:number[];t:number}){
  const mean=center(values),lift=phase(t,.15,.84),y=133;
  return <svg role="img" data-time={t} viewBox="0 0 366 194"
    aria-label="偏差の絶対値を一辺として正方形を作る。面積はもとの順に 0、4、9、1。">
    {values.map((v,i)=>{
      const d=v-mean,c=color(d),x=47+91*i,width=Math.abs(d)*26;
      return <g key={i} data-index={i}>
        <Label x={x} y={23} tex={signed(d)} color={c} width={66}/>
        <rect data-area="" x={x-width/2} y={y-width*lift} width={width} height={width*lift} fill={c} fillOpacity=".18" stroke={c} strokeWidth="2.4"/>
        <line x1={x-width/2} x2={x+width/2} y1={y} y2={y} stroke={c} strokeWidth="4.6"/>
        {d===0&&<circle cx={x} cy={y} r={4} fill={ink}/>}
        {lift===1&&<Label x={x} y={y+29} tex={String(d*d)} color={c}/>}
      </g>;
    })}
  </svg>;
}

function Scatter({t}:{t:number}){
  return <svg role="img" data-time={t} viewBox="0 0 360 213"
    aria-label="平均はともに 5。A 組では全員が平均から 1 点、B 組では全員が平均から 3 点離れている。同じ点数の二人を上下に並べる。">
    <line x1="193" y1="34" x2="193" y2="192" stroke={soft} strokeWidth="1.9" strokeDasharray="5 4"/>
    <Label x={193} y={18} tex="5" color={ink}/>
    {[1,3].map((r,i)=>{
      const row=i?162:79,dx=r*40,c=i?gold:teal;
      const p=phase(t,.06+i*.34,.51+i*.34);
      return <g data-class={i} key={i}>
        <Label x={24} y={row} tex={i?"B":"A"} color={c}/>
        {[-1,1].map(dir=><g key={dir}>
          <line data-half="" x1={193} x2={193+dx*dir*p} y1={row} y2={row} stroke={c} strokeWidth="3.1"/>
          {[row-10,row+10].map(y=><circle key={y} cx={193+dx*dir} cy={y} r={6.5} fill={c}/>)}
          <Label x={193+(dx+23)*dir} y={row} tex={String(5+r*dir)} color={ink}/>
        </g>)}
        {p===1&&<Label x={193+dx/2} y={row-25} tex={String(r)} color={c}/>}
      </g>;
    })}
  </svg>;
}
function Scene({task,reduced}:{task:DeviationTask;reduced:boolean}){
  const t=useSweep(reduced,3140);
  if(task.mode==="scatter")return <Scatter t={t}/>;
  return task.mode==="offsets"?<Offsets t={t} values={task.values}/>:<Squares t={t} values={task.values}/>;
}
export default function DeviationShapes({task}:{task:DeviationTask}){
  return <MovingFigure className="deviation-shapes">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
