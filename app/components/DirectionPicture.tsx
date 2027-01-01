"use client";
import {directionFrame,directions,type Direction} from "../lib/line-direction";
import {useFigureMotion,useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {Formula} from "./MathText";

const ink="#153553",teal="#006c60",amber="#9a520a";
type Triangle=ReturnType<typeof directionFrame>["moving"];
function Arrow({shape:{start:a,vertex:b,tip:c}}:{shape:Triangle}){
  const x=(c[0]-a[0])/92,y=(c[1]-a[1])/92;
  return <g strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <line data-run="" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={teal}/>
    <line data-rise="" x1={b[0]} y1={b[1]} x2={c[0]} y2={c[1]} stroke={amber}/>
    <line data-vector="" x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} stroke={ink}/>
    <path d={`M${c[0]-10*x+5*y} ${c[1]-10*y-5*x}L${c[0]} ${c[1]}l${-10*x-5*y} ${-10*y+5*x}`} stroke={ink}/>
  </g>;
}
const tint=(n:number,color:string)=>"\\textcolor{"+color+"}{"+n+"}";
function Caption({shape:{vertex:b},cx,dx,dy,turned,letter,value,side=1}:{
  shape:Triangle;cx:number;dx:number;dy:number;turned:boolean;letter:string;value:string;side?:number;
}){
  const xColor=turned?amber:teal,yColor=turned?teal:amber;
  const quotient="\\dfrac{"+tint(dy,yColor)+"}{"+tint(dx,xColor)+"}";
  const same=value==="\\frac{"+dy+"}{"+dx+"}";
  const tex=letter+"="+quotient+(same?"":"="+value);
  return <>
    <Label x={cx} y={b[1]+(turned?-22:22*Math.sign(dy))} width={57} color={xColor} tex={String(dx)}/>
    <g opacity={side}><Label x={b[0]+(turned?-1:1)*Math.sign(dx)*22} y={76} width={57} color={yColor} tex={String(dy)}/></g>
    <foreignObject x={cx-85} y="146" width="170" height="80">
      <div className="moving-label slope-result"><Formula tex={tex} display/></div>
    </foreignObject>
  </>;
}
function Trace({task,reduced,intro}:{task:Direction;reduced:boolean;intro?:boolean}){
  const {turn,run,rise}=task;
  const time=useSweep(reduced,turn?4200:3000);
  const {dx,dy,shift,source,moving,target,settle}=directionFrame(task,time);
  const {slope,result}=directions(task);
  const description=`横に ${run}、縦に ${rise} の変化を${turn?"反時計回りに直角に回す":"平行移動する"}と、横に ${dx}、縦に ${dy} の変化になる。`;
  return <svg className={intro?"m2-geometry-svg direction-picture":undefined} role="img" aria-label={description} data-time={time} viewBox="0 0 350 226">
    <g data-original=""><Arrow shape={source}/></g>
    <Caption shape={source} cx={85} dx={run} dy={rise} turned={false} letter="m" value={slope} side={1-Math.min(1,shift*40,Math.max(0,(.8-shift)*6))}/>
    <g data-moving="" opacity={Math.min(1,shift*3)}><Arrow shape={moving}/></g>
    <g data-after="" opacity={settle}>
      <Caption shape={target} cx={265} dx={dx} dy={dy} turned={turn} letter="m'" value={result}/>
    </g>
  </svg>;
}
export function DirectionExample({turn,reduced}:{turn:boolean;reduced:boolean}){
  const {system}=useFigureMotion();
  return <Trace key={String(turn)} task={{run:1,rise:2,turn}} reduced={reduced||system} intro/>;
}
export default function DirectionPicture({task}:{task:Direction}){
  return <MovingFigure className="direction-picture" data-passage="direction">
    {reduced=><Trace task={task} reduced={reduced}/>}
  </MovingFigure>;
}
