"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {afterDraw,drawPaths,drawFraction as ratio,type DrawTask,type TreeTask,type ReplacementTask} from "../lib/draw-bag";
import {NumberedBall} from "./OutcomeSpace";
export type {DrawTask} from "../lib/draw-bag";

const ink="#183452",teal="#176c82";
const names=["赤","青"],colors=["#aa403d","#2768a6"];
function Branch({a,b,active,p}:{a:[number,number];b:[number,number];active:boolean;p:number}){
  const [x,y]=a,[u,v]=b;
  return <g>
    <line x1={x} x2={u} y1={y} y2={v} stroke="#b6c7d5" strokeWidth={2}/>
    <path d={`M${x} ${y}L${x+(u-x)*p} ${y+(v-y)*p}`} data-part={p}
      stroke={active?teal:"none"} strokeWidth="4" fill="none"/>
  </g>;
}

function Paths({task,t}:{task:TreeTask;t:number}){
  const {branches,total,denominator,selected,mixed,replace}=drawPaths(task);
  const policy=replace?"戻す":"戻さない";
  const description=mixed?"赤から青と青から赤の各経路":"赤から赤の経路";
  function node(i:number,x:number,y:number,n:number,d:number){
    return <g data-choice={i}>
      <Label x={x} y={y} width={28} words={names[i]} color={colors[i]}/>
      <Label x={x+29} y={y} width={26} height={54} tex={ratio(n,d)} color={ink}/>
    </g>;
  }
  return <svg role="img" aria-label={`最初の玉を${policy}とき、${description}の確率は${denominator}分の${selected[0].ways}。`}
    viewBox="0 0 360 268" data-time={t}>
    <Label x={72} y={16} words="一回目" width={80}/>
    <Label x={181} y={16} words="二回目" width={80}/>
    {branches.map(({first,leaves},i)=><g key={first}>
      <Branch a={[8,149]} b={[42,90+i*118]} active={leaves.some(leaf=>leaf.selected)} p={phase(t,.04,.35)}/>
      {node(i,59,90+i*118,task[first],total)}
    </g>)}
    {branches.flatMap(({remaining,leaves},i)=>leaves.map(({selected:shown,ways,second},j)=>{
      const y=60.5+59*(2*i+j),p=phase(t,.36,.7);
      return <g key={2*i+j}>
        <Branch a={[104,90+i*118]} b={[151,y]} active={shown} p={p}/>
        {node(j,168,y,remaining[second],remaining.total)}
        {shown&&<g data-leaf={2*i+j} opacity={phase(t,.7,.88)}>
          <line x1="216" x2="236" y1={y} y2={y} stroke={teal} strokeWidth="3"/>
          <Label x={272} y={y} width={72} words={names[i]+"・"+names[j]} color={ink}/>
          <Label x={330} y={y} height={54} tex={ratio(ways,denominator)} color={teal}/>
        </g>}
      </g>;
    }))}
  </svg>;
}

function BagState({task,t}:{task:ReplacementTask;t:number}){
  const replace=task.mode==="return";
  const lift=phase(t,.09,.42)-(replace?phase(t,.59,.91):0);
  const y=99-68*lift,rim=69;
  const contents=afterDraw(task,"red",y>=rim);
  const n=task.red+task.blue,spacing=Math.min(66,288/(n-1));
  return <svg role="img" data-time={t} data-rim={rim} viewBox="0 0 360 146"
    aria-label={`袋の中は${contents.total}個、そのうち赤玉は${contents.red}個。`}>
    <path stroke={teal} strokeWidth="2" fill="#f2f7f7" d={`M12 ${rim}V129H348V${rim}`}/>
    <Label x={192} y={31} words="袋の中の赤の割合" width={194}/>
    <Label x={311} y={31} height={58} color={teal} tex={ratio(contents.red,contents.total)}/>
    {Array.from({length:n},(_,i)=><NumberedBall key={i} n={i+1} isRed={i<task.red}
      x={180+(i-(n-1)/2)*spacing} y={i?99:y}/>)}
  </svg>;
}

function isBag(task:DrawTask):task is ReplacementTask {
  return task.mode==="return"||task.mode==="keep-out";
}

function Model({task,reduced}:{task:DrawTask;reduced:boolean}){
  const t=useSweep(reduced,3350);
  return isBag(task)?<BagState task={task} t={t}/>:<Paths task={task} t={t}/>;
}

export default function DrawTree({task}:{task:DrawTask}){
  return <MovingFigure className="draw-tree">{reduced=><Model task={task} reduced={reduced}/>}</MovingFigure>;
}
