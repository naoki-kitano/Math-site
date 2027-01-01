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

// Describe only the construction on this screen. Keep the accessible
// name stable throughout a sweep, including in the still view.
function description(task:ConstructionTask){
  const {kind,step}=task;
  if(kind==="divide"||kind==="ratio"){
    const {part,count}=task;
    if(step===0)return `線分 AB と、A から出る半直線上の等しい ${count} 区間。${part} 番目の印が D、最後が C。`;
    if(step===1)return (kind==="divide"?"途中の各印を":"D を")+"通る CB の平行線を引く。D に対応する AB 上の点が P。";
    if(kind==="ratio"&&task.compare)
      return `作図した線分では AP が ${part} 区間分、PB が ${count-part} 区間分。`;
    if(kind==="divide")return `線分 AB が ${count} 等分され、A から ${part} 番目の分点が P。`;
    return `AD と AP はそれぞれ ${part} 区間分、DC と PB はそれぞれ ${count-part} 区間分。`;
  }
  if(kind==="bisect-segment"){
    if(step===0)return "A、B を中心に同じ半径で描いた円弧の交点 P、Q を結ぶ。";
    if(step===1)return "三角形 APQ を直線 PQ で折ると、頂点 A が B に重なる。";
    return "直線 PQ が線分 AB の中点 M で AB と直交する。";
  }
  if(kind==="bisect-angle"){
    if(step===0)return "O を中心とする円弧が二辺を P、Q で横切る。OP と OQ は同じ長さ。";
    if(step===1)return "P、Q を中心とする円弧が角の内側で交わる点 R と、半直線 OR。";
    return "半直線 OR を折り目にすると P が Q に重なり、角 POR と角 ROQ が重なる。";
  }
  if(kind==="perpendicular"||kind==="parallel"){
    if(step===0)return "直線の外に点 P。P を中心とする円弧が直線と交わる点が A、B。";
    if(step===1)return "A、B を中心に同じ半径で描いた円弧が直線の反対側で交わる。交点 Q と P を結ぶ。";
    if(kind==="perpendicular")return "直線 PQ で折ると A と B が重なる。PQ は AB の垂直二等分線。";
    if(step===2)return "直線 PQ 上で P から等距離の二点 T、U。T、U を中心とする円弧の交点が C、D。";
    return "直線 PQ は AB に垂直。点 P で PQ に立てた垂線 CD は AB と平行になる。";
  }
  if(kind==="tangent-point"){
    if(step===0)return "円の中心 O と円周上の点 T を結ぶ半径 OT。";
    if(step===1)return "直線 OT 上で T から等距離の二点 A、B を中心に、同じ半径で二組の円弧を描く。";
    return "円弧の二つの交点を結ぶ接線は、点 T で半径 OT と直交する。";
  }
  if(step===0)return "円の中心 O と外点 P を結び、垂直二等分線で OP の中点 M を取る。";
  if(step===1)return "中心 M、直径 OP の円と元の円との交点が T、U。P と各交点を結ぶ。";
  return "接点 T で半径 OT と直線 PT が、接点 U で半径 OU と直線 PU が直交する。";
}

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
