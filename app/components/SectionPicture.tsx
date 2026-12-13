"use client";
import {sectionFrame,type Division} from "../lib/segment-division";
import {useFigureMotion,useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#153553",teal="#006c60",amber="#9a520a";
const colors=[teal,amber,ink];
const name=(key:string)=>"\\textcolor{"+(key==="AP"?teal:amber)+"}{"+key+"}";

function RatioBands({task,reduced,className}:{task:Division;reduced:boolean;className?:string}){
  const time=useSweep(reduced,4200);
  const {points,bands,order,relation,ab}=sectionFrame(task,time);
  const rule="AB="+relation.replace(/AP|PB/g,name);
  const note=`${task.external?"外分":"内分"}。点の順は ${order.split("").join("、")}。AP を ${task.m} 区間、PB を ${task.n} 区間とすると、AB は${task.external?"その差":"その和"}で ${ab} 区間。`;
  return <svg className={className} role="img" aria-label={note} viewBox="0 0 350 178" data-time={time}>
    {Object.entries(points).map(([key,x])=><g key={key} data-point={key}>
      <line x1={x} y1="8" x2={x} y2="110" stroke="#8194aa" strokeDasharray="3 3"/>
      <Label x={x} y={124} tex={key} color={ink} width={38}/>
    </g>)}
    {bands.map(({key,start,end,y,tip,ticks},i)=>{
      const color=colors[i];
      return <g key={key} data-band={key}>
        <Label x={26} y={y} tex={key} color={color}/>
        <line x1={start} x2={end} y1={y} y2={y} stroke={color} strokeWidth="15" opacity=".12"/>
        <line data-extent="" x1={start} x2={tip} y1={y} y2={y} stroke={color} strokeWidth="15"/>
        {ticks.slice(1,-1).map(v=><line key={v} data-count="" x1={v} x2={v} y1={y-8} y2={y+8} stroke="#fff" strokeWidth="3"/>)}
      </g>;
    })}
    <g opacity={Math.min(1,Math.max(0,(time-.78)/.17))}>
      <Label x={175} y={156} tex={rule} color={ink} width={300}/>
    </g>
  </svg>;
}

export function DivisionExample({reduced,external}:{reduced:boolean;external:boolean}){
  const {system}=useFigureMotion();
  return <RatioBands className="m2-geometry-svg section-picture" task={{m:1,n:2,external}} reduced={reduced||system}/>;
}

export default function SectionPicture({task}:{task:Division}){
  return <MovingFigure className="section-picture" data-passage="section">
    {reduced=><RatioBands task={task} reduced={reduced}/>}
  </MovingFigure>;
}

// A=(0,-1) and B=(6,2). Use 40 units per grid square on both axes,
// so the two projections of AP are each a third of the way to B.
export function ProjectionExample({reduced}:{reduced:boolean}){
  const {system}=useFigureMotion();
  const time=useSweep(reduced||system,2600);
  const x=52+80*Math.min(1,time*2),y=160-40*Math.max(0,time*2-1);
  const done=Math.min(1,Math.max(0,(time-.92)/.08));
  return <svg className="m2-geometry-svg section-picture" viewBox="0 0 350 207" role="img"
      aria-label="A から B へは右に 6、上に 3。どちらも三分の一だけ進んだ P は (2,0)。" data-time={time}>
    <path d="M52 160H292V40 M132 154v12 M212 154v12 M286 80h12 M286 120h12" stroke="#849bac" strokeWidth="1.8" fill="none"/>
    <path d="M52 160L292 40" stroke="#435f78" strokeWidth="2.5"/>
    <path d="M209 74L215 86" stroke={ink} strokeWidth="2"/>
    <path d={`M52 160H${x}`} data-change="x" stroke={teal} strokeWidth="5"/>
    <path d={`M132 160V${y}`} data-change="y" stroke={amber} strokeWidth="5"/>
    <circle cx="52" cy="160" r="5" fill={ink}/>
    <circle cx="292" cy="40" r="5" fill={ink}/>
    <circle cx={x} cy={y} r="6" fill={ink}/>
    <Label x={55} y={105} width={110} tex="A(0,-1)" color={ink}/>
    <Label x={280} y={18} width={108} tex="B(6,2)" color={ink}/>
    <g opacity={Math.min(1,2*time)}>
      <Label x={92} y={184} width={46} tex="2" color={teal}/>
    </g>
    <g opacity={Math.max(0,2*time-1)}>
      <Label x={156} y={139} width={46} tex="1" color={amber}/>
    </g>
    <g opacity={done}>
      <Label x={135} y={76} width={102} tex="P(2,0)" color={ink}/>
    </g>
  </svg>;
}
