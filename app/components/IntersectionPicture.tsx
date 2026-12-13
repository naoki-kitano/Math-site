"use client";
import {useMemo} from "react";
import {crossing,cut,height,amber,teal,type Intersection,type LinePair,type FixedCut,type ObliqueCut} from "../lib/intersections";
import {around,frameFor,type Frame} from "../lib/cartesian-frame";
import {placeLabels,type Stroke} from "../lib/diagram-labels";
import type {Pair} from "../lib/point-gap";
import {useFigureMotion,useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {GraphAxes,lineEnds} from "./GraphAxes";

const ink="#153553",grey="#637e92";
function labels(f:Frame,dots:Pair[],lines:Stroke[],circles:{center:Pair;radius:number}[]=[]){
  return placeLabels({
    width:340,height:234,dots,lines:[...f.axes,...lines],circles,
    reserved:[{center:[327,f.oy],width:28,height:27},{center:[f.ox,13],width:28,height:27}]
  },dots.map(anchor=>{
    // Prefer the outside of the circle, beyond each end of the chord.
    // Otherwise the two letters can point to its midpoint instead.
    const center=circles[0]?.center;
    const offset:Pair=!center?[18,-20]:anchor===center?[0,22]:
      [anchor[0]<center[0]?-21:21,anchor[1]>center[1]?21:-21];
    return {anchor,offset,width:23,height:25};
  }));
}
const intro=frameFor(around([0,0],2.7));
function compare(task:LinePair,basic:boolean){
  const hit=crossing(task);
  const end=hit?.[0]??1.45;
  const start=hit?end+(end>0?-1.6:1.6):-1.45;
  const values=[task.first,task.second];
  const f=basic?intro:frameFor(values.flatMap(line=>[height(line,start),height(line,end)]));
  const dots=hit?[f.project(hit)]:[];
  const lines=values.map(line=>f.clip(height(line,end),[1,line[0]]));
  const bars=values.map(line=>f.project(height(line,start))) as [Pair,Pair];
  const names=labels(f,dots,[...lines,bars]);
  const title=hit?"横座標をそろえた二点が交点Pで重なり、縦座標の差が0になる。":
    "同じ横座標で比べると二直線の高さの差は一定で、二点は重ならない。";
  return {f,hit,start,end,lines,names,bars,values,title};
}

function secant(task:FixedCut|ObliqueCut,basic:boolean){
  const {center,square,foot,along,points}=cut(task);
  const f=basic?intro:frameFor(around(center,Math.sqrt(square)));
  const line=f.clip(foot,along);
  const C=f.project(center),r=f.s*Math.sqrt(square);
  const dots=points.map(f.project),H=f.project(foot);
  const names=labels(f,[...dots,C],[line,[C,H]],[{center:C,radius:r}]);
  const title=task.method==="oblique"?"直線をたどると円と二度交わる。左から順に交点P、Q。":
    "直線に沿って中心に最も近い位置から両側へ同じ長さだけ進むと、円周上の二点P、Qに届く。";
  return {f,C,r,line,dots,H,names,title};
}
const point=([cx,cy]:Pair)=>({cx,cy});
function Lines({task,time,basic}:{task:LinePair;time:number;basic:boolean}){
  const {f,hit,start,end,lines,names,bars,values,title}=useMemo(()=>compare(task,basic),[task,basic]);
  const x=start+(end-start)*time;
  const [a,b]=values.map(line=>f.project(height(line,x)));
  return <svg className={basic?"m2-geometry-svg crossing-picture":undefined}
      viewBox="0 0 340 234" role="img" aria-label={title} data-time={time} data-unit={f.s} data-ox={f.ox} data-oy={f.oy}>
    <GraphAxes frame={f}/>
    <line data-first="" {...lineEnds(lines[0])} stroke={teal} strokeWidth="3"/>
    <line data-second="" {...lineEnds(lines[1])} stroke={amber} strokeWidth="3"/>
    <line {...lineEnds(bars)} stroke={grey} strokeWidth="2" strokeDasharray="6 4"/>
    {bars.map((p,i)=><circle {...point(p)} key={i} fill="white" stroke={i?amber:teal} strokeWidth="2" r="4"/>)}
    <line {...lineEnds([a,b])} stroke={ink} strokeWidth="3.5" data-gap=""/>
    {hit&&time===1?<g>
      <circle {...point(a)} r="5.5" fill={ink}/>
      <Label x={names[0][0]} y={names[0][1]} tex="P" width={32}/>
    </g>:<>
      <circle {...point(a)} fill={teal} r="5"/>
      <circle {...point(b)} fill={amber} r="5"/>
    </>}
  </svg>;
}

function Cut({task,time,basic}:{task:FixedCut|ObliqueCut;time:number;basic:boolean}){
  const {f,C,r,line,H,dots,names,title}=useMemo(()=>secant(task,basic),[task,basic]);
  const [start,end]=dots;
  const tilted=task.method==="oblique";
  const from=tilted?start:H;
  const to=(p:Pair,t:number):Pair=>[from[0]+(p[0]-from[0])*t,from[1]+(p[1]-from[1])*t];
  const a=tilted?start:to(start,time),b=to(end,time);
  return <svg className={basic?"m2-geometry-svg crossing-picture":undefined}
      viewBox="0 0 340 234" role="img" aria-label={title} data-time={time} data-unit={f.s} data-ox={f.ox} data-oy={f.oy}>
    <GraphAxes frame={f}/>
    <circle data-locus="" {...point(C)} r={r} stroke={teal} strokeWidth="3" fill="none"/>
    <line data-given="" {...lineEnds(line)} stroke={amber} strokeWidth="2.5"/>
    {!tilted&&<line {...lineEnds([C,H])} stroke={grey} strokeWidth="2" strokeDasharray="6 4"/>}
    <line data-span="" {...lineEnds([a,b])} stroke={amber} strokeWidth="5"/>
    <circle {...point(C)} r="4" fill={ink}/>
    {[a,b].map((p,i)=><circle key={i} {...point(p)} r="5.5" fill={time===1||tilted&&!i?ink:amber}/>)}
    {time===1&&names.map(([x,y],i)=><Label key={i} x={x} y={y} tex={["P","Q","C"][i]} width={33}/>)}
  </svg>;
}
function Sweep({task,reduced,basic=false}:{task:Intersection;reduced:boolean;basic?:boolean}){
  const time=useSweep(reduced,3000);
  return task.method==="oblique"||task.method==="fixed"?<Cut task={task} time={time} basic={basic}/>:
    <Lines task={task} time={time} basic={basic}/>;
}
const setup:Intersection[]=[
  {method:"height",first:[1,3],second:[0,1]},
  {method:"fixed",center:[0,0],square:5,axis:"y",at:1}
];
export function IntersectionExample({stage,reduce}:{stage:number;reduce:boolean}){
  const {system}=useFigureMotion();
  return <Sweep key={stage} task={setup[stage]} reduced={reduce||system} basic/>;
}
export default function IntersectionPicture({task}:{task:Intersection}){
  return <MovingFigure className="crossing-picture">
    {reduced=><Sweep task={task} reduced={reduced}/>}
  </MovingFigure>;
}
