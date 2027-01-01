"use client";
import {useMemo} from "react";
import {distanceDrawing,middleDrawing,placement,type DistanceLocus,type MiddleLocus,type Locus} from "../lib/locus";
import {midpointRule} from "../content/locus-exercises";
import {teal,amber} from "../lib/intersections";
import type {Pair} from "../lib/point-gap";
import {useSweep} from "../lib/use-figure-motion";
import {GraphAxes,lineEnds} from "./GraphAxes";
import {FigureLabel,MovingFigure} from "./MovingFigure";

const ink="#173a5d";
const dot=([cx,cy]:Pair)=>({cx,cy});
// A turning radius and a moving axis crossing cannot always avoid a letter.
// Paint the name last and leave a small gap in the stroke behind its ink.
function Name({at:[x,y],tex,color,anchor}:{at:Pair;tex:string;color:string;anchor?:Pair}){
  const distance=anchor?Math.hypot(x-anchor[0],y-anchor[1]):0;
  return <g className="locus-name" data-name={tex}>
    {anchor&&distance>30&&<line {...lineEnds([anchor,[x,y]])} stroke={color} strokeWidth="1.3"
      strokeDasharray={`0 8 ${distance-21} 14`} opacity={Math.min(1,(distance-30)/5)}/>}
    <ellipse cx={x} cy={y} rx="12" ry="13" fill="var(--locus-surface, white)"/>
    <FigureLabel x={x} y={y} tex={tex} color={color} width={30}/>
  </g>;
}

function Distances({task,reduce}:{task:DistanceLocus;reduce:boolean}){
  const time=useSweep(reduce,task.ratio===1?3000:5400);
  const {A,B,C,R,path,frame,first,second,sample,barScale}=useMemo(()=>distanceDrawing(task),[task]);
  const {P,pa,pb,label}=sample(time);
  const description=R?`円を一周する間、長さは変わってもPAは常にPBの${task.ratio}倍。`:
    "垂直二等分線上で点Pを動かすと、PAとPBはいつも同じ長さ。";
  return <svg viewBox="0 0 340 300" role="img" aria-label={description} data-time={time} data-ox={frame.ox} data-oy={frame.oy}
      data-unit={frame.s} data-length-scale={barScale}>
    <GraphAxes frame={frame}/>
    {R?<circle data-locus-circle="" {...dot(C)} r={R} stroke={ink} strokeWidth="2.5" fill="none"/>:
      <line data-locus-line="" {...lineEnds(path)} stroke={ink} strokeWidth="2.5"/>}
    {([A,B] as Pair[]).map((point,i)=>{
      const color=i?amber:teal,letter=i?"B":"A";
      const y=i?281:250;
      return <g key={i} stroke={color}>
        <line data-segment={letter} {...lineEnds([point,P])} strokeWidth="3.5"/>
        <circle data-locus={letter} {...dot(point)} r="5" fill={color}/>
        <g stroke="none">
          <FigureLabel x={34} y={y} width={60} color={color} tex={"P"+letter}/>
        </g>
        <line data-length={letter} x1="72" x2={72+(i?pb:pa)} y1={y} y2={y} strokeWidth="9"/>
        {i===0&&Array.from({length:task.ratio-1},(_,j)=>{
          const at=72+pb*(j+1);
          return <line key={j} data-copy="" x1={at} x2={at} y1={y-5} y2={y+5} stroke="white" strokeWidth="2.25"/>;
        })}
      </g>;
    })}
    <circle data-locus="P" {...dot(P)} r="5.5" fill={ink} stroke="white" strokeWidth="1.5"/>
    <Name tex="A" at={placement(frame,first)} color={teal}/>
    <Name tex="B" at={placement(frame,second)} color={amber}/>
    <Name tex="P" at={placement(frame,label)} color={ink}/>
  </svg>;
}

function Middle({task,reduce}:{task:MiddleLocus;reduce:boolean}){
  const time=useSweep(reduce,3400);
  const {frame,O,origin,domain,image,sample}=useMemo(()=>middleDrawing(task),[task]);
  const {P,Q,pName,qName,active}=sample(time);
  const {tex}=useMemo(()=>midpointRule(task),[task]);
  const text="中点Pを選ぶと、原点Oから同じ方向に距離を倍にした点Qが対応する。"+
    (task.exclude?"PもQも、白丸で示した"+(task.exclude==="left"?"左":"右")+"端を含まない。":"両端も対応する。");
  return <svg viewBox="0 0 340 270" role="img" aria-label={text} data-time={time}
      data-unit={frame.s} data-ox={frame.ox} data-oy={frame.oy}>
    <GraphAxes frame={frame}/>
    {active&&<line data-common-midpoint="" {...lineEnds([O,Q])} stroke={ink} strokeDasharray="5 3" strokeWidth="2.5"/>}
    <line data-map="Q" {...lineEnds(domain)} stroke={amber} strokeWidth="3"/>
    <line data-map="P" {...lineEnds(image)} stroke={teal} strokeWidth="4.5"/>
    <circle {...dot(O)} r="4" fill={ink}/>
    {[domain,image].map((line,i)=>{
      const color=i?teal:amber,letter=i?"P":"Q";
      return <g key={letter}>
        {line.map((p,j)=><circle key={j} data-end={letter+j} {...dot(p)} r="4.5" stroke={color} strokeWidth="2"
          fill={task.exclude===(j?"right":"left")?"white":color}/>)}
        {active&&<circle data-locus={letter} {...dot(i?P:Q)} opacity={task.exclude?Math.min(1,time*8):1} r="6" fill={color} stroke="white" strokeWidth="1.5"/>}
      </g>;
    })}
    <Name at={origin} tex="O" color={ink}/>
    <Name at={pName} anchor={active?P:undefined} tex="P" color={teal}/>
    <Name at={qName} anchor={active?Q:undefined} tex="Q" color={amber}/>
    <FigureLabel x={170} y={250} width={326} color={teal} tex={tex}/>
  </svg>;
}

export default function LocusPicture({task}:{task:Locus}){
  return <MovingFigure className="locus-picture">
    {reduce=>task.kind==="middle"?<Middle task={task} reduce={reduce}/>:<Distances task={task} reduce={reduce}/>}
  </MovingFigure>;
}
