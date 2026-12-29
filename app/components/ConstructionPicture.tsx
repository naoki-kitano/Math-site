"use client";
import {Fragment,useMemo} from "react";
import {armDashes,constructionPlan,partitionCounts,onCircle,towards,type ConstructionTask,type ConstructionPlan} from "../lib/construction";
import {foldPoint} from "../lib/chapter-geometry";
import {compassPath} from "../lib/compass";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {Formula} from "./MathText";

const colors={ink:"#15314f",guide:"#678598",blue:"#285c9a",teal:"#006e71",gold:"#9a5209"};
const clamp=(t:number)=>Math.min(1,Math.max(0,t));
type Route=ConstructionPlan["paths"][number];

function Draw({path,now,labels}:{path:Route;now:number;labels:ConstructionPlan["labels"]}){
  const {id,tone,time:[start,end],fade}=path;
  const f=end===start?Number(now>=end):clamp((now-start)/(end-start));
  if(!f)return null;
  const stroke=colors[tone],strokeWidth=tone==="guide"?1.65:2.4;
  const opacity=fade===undefined?1:1-.74*clamp((now-fade)*4);
  if(path.kind==="fold"){
    const {a,b,p,q}=path;
    const tip=foldPoint(p,q,f);
    const triangle=(v:typeof p)=>[a,v,b].map(point=>point.join(",")).join(" ");
    return <g opacity={opacity}>
      <polygon points={triangle(p)} fill={colors.teal} fillOpacity=".12"/>
      <polygon points={triangle(tip)} fill={stroke} fillOpacity=".18"/>
      {f<1&&<>
        <polyline points={triangle(tip)} fill="none" stroke={stroke} strokeWidth="2"/>
        <circle data-fold="" cx={tip[0]} cy={tip[1]} r="4" fill={stroke}/>
      </>}
    </g>;
  }
  if(path.kind==="parallel"){
    if(f>=1)return null;
    const k=1+f*(path.scale-1);
    const a=towards(path.origin,path.a,k),b=towards(path.origin,path.b,k);
    return <line data-slide="" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={stroke} strokeWidth={strokeWidth}/>;
  }
  if(path.kind==="segment"){
    const {a,b}=path,to=towards(a,b,f);
    return <line data-line={id} x1={a[0]} y1={a[1]} x2={to[0]} y2={to[1]}
      stroke={stroke} strokeWidth={strokeWidth} opacity={opacity}/>;
  }
  const {center:[x,y],radius,from,to}=path;
  const angle=from+(to-from)*f,tip=onCircle(path.center,radius,angle);
  const arcs=angle-from>180?compassPath(x,y,radius,[[from,from+180],[from+180,angle]]):
    compassPath(x,y,radius,[[from,angle]]);
  return <g opacity={opacity} data-arc={id} data-radius={radius} data-cx={x} data-cy={y}>
    <path d={arcs} stroke={stroke} fill="none" strokeWidth={strokeWidth}/>
    {path.compass&&f<1&&<>
      <line data-arm="" x1={x} y1={y} x2={tip[0]} y2={tip[1]} stroke={stroke} strokeWidth={1.5} strokeDasharray={armDashes(path.center,tip,labels,now)}/>
      <circle cx={tip[0]} cy={tip[1]} r="3" fill={stroke}/>
    </>}
  </g>;
}

function description(task:ConstructionTask){
  if(task.kind==="divide")return `補助半直線の等間隔の印を平行線で移し、線分 AB を ${task.count} 等分する。`;
  if(task.kind==="ratio"&&task.compare&&task.step===2)
    return `作図した線分では AP が ${task.part} 区間分、PB が ${task.count-task.part} 区間分。`;
  if(task.kind==="ratio")return `A から ${task.count} 区間のうち ${task.part} 区間を取った点 D と、平行線で AB 上に移した点 P。`;
  if(task.kind==="bisect-segment")return "交点 P、Q を通る直線で折ると A と B が重なる。交点 M が AB の中点。";
  if(task.kind==="bisect-angle")return "OP と OQ、PR と QR がそれぞれ等しく、OR で折ると二つの角が重なる。";
  if(task.kind==="perpendicular")return "P、Q は A、B から等距離。直線 PQ が AB の垂直二等分線になる。";
  if(task.kind==="parallel")return "直線 PQ は AB に垂直。点 P で PQ に立てた垂線 CD は AB と平行になる。";
  return tangentDescription[task.kind];
}

const tangentDescription={
  "tangent-outside":"円の中心 O と外点 P を直径の両端とする補助円。交点 T、U で元の円の半径と接線が直交する。",
  "tangent-point":"接点 T の両側に同じ距離の点 A、B を取り、垂直二等分線で半径に垂直な接線を作る。",
};

function Construction({task,reduced}:{task:ConstructionTask;reduced:boolean}){
  const t=useSweep(reduced,3550),now=task.step+t;
  const plan=useMemo(()=>constructionPlan(task),[task]);
  const {width,height,paths,labels}=plan;
  const counts=task.kind==="ratio"?partitionCounts(plan,task,now):[];
  return <svg role="img" aria-label={description(task)} viewBox={`0 0 ${width} ${height}`}
    data-time={t} data-step-number={task.step} data-construction={task.kind}>
    {paths.map(path=><Draw key={path.id} path={path} now={now} labels={labels}/>)}
    {counts.map(({id,tone,points,middle:[x,y],units,complete})=><g key={id} data-partition-count={id}>
      {points.map(([u,v],i)=><line key={i} x1={u} y1={v-5} x2={u} y2={v+5} stroke={colors[tone]} strokeWidth="2"/>)}
      {complete&&<Label x={x} y={y-18} tex={String(units)} color={colors[tone]}/>}
    </g>)}
    {labels.map(({id,at,tone,text,start,position:[x,y]})=>now>=start&&<Fragment key={id}>
      <circle data-point={id} cx={at[0]} cy={at[1]} fill={colors[tone]} stroke="white" strokeWidth={1} r={text?4:2.8}/>
      {text&&<Label x={x} y={y} tex={text} color={colors[tone]}/>}
    </Fragment>)}
  </svg>;
}

export default function ConstructionPicture({task}:{task:ConstructionTask}){
  const goal=task.kind==="ratio"&&task.compare?task.goal:null;
  const tinted=(text:string,color:string)=>`\\textcolor{${color}}{${text}}`;
  return <MovingFigure className="compass-figure">{reduced=><>
    {goal&&<figcaption data-partition-goal={goal.join(":")}>目標
      <Formula tex={`${tinted("AP",colors.teal)}:${tinted("PB",colors.gold)}=${tinted(String(goal[0]),colors.teal)}:${tinted(String(goal[1]),colors.gold)}`}/>
    </figcaption>}
    <Construction task={task} reduced={reduced}/>
  </>}</MovingFigure>;
}
