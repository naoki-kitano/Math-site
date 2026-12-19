"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ClassTask={mode:"times";times:number[]}|{mode:"estimate";counts:number[]};
const accent="#176c82",ink="#183452",soft="#7890aa",edge=23,base=181,width=126;

function Scene({task,reduced}:{task:ClassTask;reduced:boolean}){
  const t=useSweep(reduced,3440),counted=task.mode==="times";
  const edges=counted?[5,10,15,20]:[0,10,20,30];
  const groups=edges.slice(0,-1).map((a,i)=>task.mode==="times"?
    task.times.filter(x=>a<=x&&x<edges[i+1]):
    Array<number>(task.counts[i]).fill((a+edges[i+1])/2));
  const state=phase(t,.07,.83);
  return <svg role="img" data-time={t} viewBox="0 0 438 224"
    aria-label={counted?"一人を一段にして積む。10、10、11、14 の四人は 10 分以上 15 分未満。15 分は次の階級。":
      "一人分を一段で表す。階級の真ん中の 5 分は一人分、15 分は二人分、25 分は五人分。"}>
    {groups.map((values,i)=>{
      const left=edge+width*i,mid=left+width/2;
      const chosen=counted&&i===1,color=chosen?accent:ink;
      const turn=phase(t,.1*i+.04,.1*i+.72)*Math.PI/2;
      return <g key={i} data-column={i}>
        <rect x={left} y={base-33*values.length} width={width} height={33*values.length}
          stroke={chosen?accent:soft} strokeWidth="2" fill={chosen?"#d9edf1":"#f1f5fa"} opacity={counted?state:1}/>
        {values.map((value,j)=>{
          // The row becomes a column. Consecutive numbers stay 33 units apart.
          const x=mid+(counted?33*(j-(values.length-1)/2)*Math.cos(turn):0);
          const y=base-16.5-33*j*(counted?Math.sin(turn):1);
          const show=counted?1:phase(t,.03+.145*j,.23+.145*j);
          return <g key={j} data-record={value} opacity={show}>
            {j>0&&<path d={`M${left} ${base-33*j}h${width}`}
              stroke={chosen?accent:soft} strokeWidth="1.7" opacity={counted?phase(t,.92,1):1}/>}
            <Label x={x} y={y} tex={String(value)} color={color}/>
          </g>;
        })}
      </g>;
    })}
    <line x1={edge} x2={edge+width*3} y1={base} y2={base} stroke={ink} strokeWidth="2"/>
    {edges.map((value,i)=><g key={i}>
      <line x1={edge+i*width} x2={edge+i*width} y1={base} y2={base+6} stroke={ink} strokeWidth="2"/>
      <Label x={edge+i*width} y={base+24} tex={String(value)} color={ink}/>
    </g>)}
    <Label x={427} y={base+24} width={24} words="分" color={ink}/>
  </svg>;
}
export default function ClassGroups({task}:{task:ClassTask}){
  return <MovingFigure className="class-groups">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
