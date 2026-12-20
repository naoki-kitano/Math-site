"use client";
import {gapFrame,slopeRule,type Endpoints} from "../lib/point-gap";
import {useSweep} from "../lib/use-figure-motion";
import {Formula} from "./MathText";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#153553",teal="#006c60",amber="#9a520a";
const m=String.raw;
const tint=(color:string,t:string)=>"\\textcolor{"+color+"}{"+t+"}";
const square=(n:number,color:string)=>tint(color,n<0?"("+n+")":String(n))+"^2";

type TraceTask=Endpoints&{numericChanges?:true};
type Mode="distance"|"slope"|"components";
function Trace({task,reduced,mode}:{task:TraceTask;reduced:boolean;mode:Mode}){
  const slope=mode==="slope",vector=mode==="components";
  const t=useSweep(reduced,4100);
  const {ax,ay,bx,by,cx,dx,dy,sx,sy,axis,x,y,startOffset,endOffset,xLabel,yLabel,progress,show}=gapFrame(task,t);
  const direction=Math.atan2(by-ay,bx-ax);
  const signed=(n:number)=>(n>0?"+":"")+n;
  const abstract=vector
    ?m`\overrightarrow{AB}=(${tint(teal,String(dx))},${tint(amber,String(dy))})`
    :slope
    ?dx===0?"x="+task.a[0]:slopeRule(dx,dy,tint(teal,String(dx)),tint(amber,String(dy)),!task.numericChanges)
    :axis
    ?m`AB=\left|${tint(dx?teal:amber,String(dx||dy))}\right|=${Math.abs(dx||dy)}`
    :"AB^2="+square(dx,teal)+"+"+square(dy,amber);
  const description=`A (${task.a}) から B (${task.b}) への変化は横が ${dx}、縦が ${dy}。`+
    (vector?"横と縦の変化を順に並べるとベクトルの成分になる。":slope?dx?"傾きは縦の変化を横の変化で割った値。":"横の変化が 0 なので x が一定。":axis?"二点間の距離は、変化した方の絶対値。":"この二つの変化が直角をはさむので、距離の二乗は変化の二乗の和。");
  const horizontal=dy===0;
  return <svg viewBox={slope?"0 0 350 258":"0 0 350 212"} role="img" aria-label={description} data-time={t}>
    <path d={`M${ax} ${ay}L${bx} ${by}`} stroke="#8497a7" strokeWidth="2" strokeDasharray="4 4"/>
    <g fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      {dx!==0&&<g stroke={teal}>
        <line visibility={x===ax?"hidden":"visible"} data-horizontal="" x1={ax} x2={x} y1={ay} y2={ay}/>
        {Math.abs(x-ax)>12&&<path opacity={axis?1:1-progress} d={`M${x-8*sx} ${ay-5}l${8*sx} 5l${-8*sx} 5`}/>}
      </g>}
      {dy!==0&&<g stroke={amber}>
        <line visibility={y===ay?"hidden":"visible"} data-vertical="" x1={bx} x2={bx} y1={ay} y2={y}/>
        {Math.abs(y-ay)>12&&<path opacity={axis?1:1-progress} d={`M${bx-5} ${y+8*sy}l5 ${-8*sy}l5 ${8*sy}`}/>}
      </g>}
      {vector&&<g opacity={progress}>
        <line data-direct="" x1={ax} x2={bx} y1={ay} y2={by} stroke={ink} strokeWidth="2.5"/>
        {[-.45,.45].map(angle=><line data-head="" key={angle} x1={bx} y1={by}
          x2={bx-13*Math.cos(direction+angle)} y2={by-13*Math.sin(direction+angle)}
          stroke={ink} strokeWidth="2.5"/>)}
      </g>}
      {!vector&&!axis&&<g opacity={progress}>
        <path d={`M${bx-12*sx} ${ay}v${-12*sy}h${12*sx}`} stroke={ink} strokeWidth="1.6"/>
        <line data-direct="" x1={ax} x2={bx} y1={ay} y2={by} stroke={ink} strokeWidth="2.5"/>
      </g>}
    </g>
    <circle cx={ax} cy={ay} r="4.7" fill={ink}/><circle cx={bx} cy={by} r="4.7" fill={ink}/>
    <Label x={horizontal?ax:ax-startOffset*(sx||1)} y={horizontal?ay-23:ay} width={125} color={ink} tex={"A("+task.a+")"}/>
    <Label x={dx?bx:bx-69} y={dx?by-22*(sy||1):by} width={125} color={ink} tex={"B("+task.b+")"}/>
    <g opacity={xLabel}><Label x={dx?cx:bx-57} y={dx?ay+23*(sy||1):92} width={100} color={dx?teal:ink} tex={task.numericChanges?signed(dx):m`\Delta x=${dx}`}/></g>
    <g opacity={yLabel}><Label x={dy?bx+endOffset*(sx||1):cx} y={dy?92:147} width={100} color={dy?amber:ink} tex={task.numericChanges?signed(dy):m`\Delta y=${dy}`}/></g>
    {show>0&&<g data-rule="" opacity={show}>{slope?<foreignObject x="0" y="176" width="350" height="82"><div className="moving-label slope-result"><Formula tex={abstract} display/></div></foreignObject>:
        <Label x={175} y={192} width={330} color={ink} tex={abstract}/>}</g>}
  </svg>;
}

export default function DisplacementPicture({task,mode="distance"}:{task:TraceTask;mode?:Mode}){
  return <MovingFigure className="distance-picture" data-passage={mode==="distance"?"displacement":mode}>
    {reduced=><Trace task={task} reduced={reduced} mode={mode}/>}
  </MovingFigure>;
}
