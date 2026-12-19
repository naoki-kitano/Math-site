"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {NumberedBall} from "./OutcomeSpace";

type Tree={mode:"red"|"mixed"|"mixed-out";red:3;blue:2};
type Bag={mode:"return"|"keep-out";red:4;blue:1};
export type DrawTask=Tree|Bag;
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

function Paths({task,t}:{task:Tree;t:number}){
  const mixed=task.mode!=="red",out=Number(task.mode==="mixed-out"),counts=[task.red,task.blue],total=task.red+task.blue;
  function node(i:number,x:number,y:number,first?:number){
    const removed=first===undefined?0:out;
    return <g data-choice={i}>
      <Label x={x} y={y} width={28} words={names[i]} color={colors[i]}/>
      <Label x={x+29} y={y} width={26} height={54} tex={`\\dfrac${counts[i]-(i===first?removed:0)}${total-removed}`} color={ink}/>
    </g>;
  }
  const selected=(i:number,j:number)=>mixed?i!==j:i===0&&j===0;
  return <svg role="img" aria-label={out?"赤から青も青から赤も、二回目の分母は4。各経路の確率は20分の6。":mixed?"色が違う経路は赤から青と青から赤。どちらも確率は25分の6。":"二つの赤の枝を順にたどる。確率は25分の9。"}
    viewBox="0 0 360 268" data-time={t}>
    <Label x={72} y={16} words="一回目" width={80}/>
    <Label x={181} y={16} words="二回目" width={80}/>
    {counts.map((n,i)=><g key={i}>
      <Branch a={[8,149]} b={[42,90+i*118]} active={mixed||!i} p={phase(t,.04,.35)}/>
      {node(i,59,90+i*118)}
    </g>)}
    {counts.flatMap((a,i)=>counts.map((b,j)=>{
      const y=60.5+59*(2*i+j),shown=selected(i,j),p=phase(t,.36,.7);
      return <g key={2*i+j}>
        <Branch a={[104,90+i*118]} b={[151,y]} active={shown} p={p}/>
        {node(j,168,y,i)}
        {shown&&<g data-leaf={2*i+j} opacity={phase(t,.7,.88)}>
          <line x1="216" x2="236" y1={y} y2={y} stroke={teal} strokeWidth="3"/>
          <Label x={273} y={y} width={72} words={names[i]+"・"+names[j]} color={ink}/>
          <Label x={330} y={y} height={54} tex={`\\dfrac${a*b}{${total*(total-out)}}`} color={teal}/>
        </g>}
      </g>;
    }))}
  </svg>;
}

function BagState({task,t}:{task:Bag;t:number}){
  const replace=task.mode==="return";
  const lift=phase(t,.09,.42)-(replace?phase(t,.59,.91):0);
  const out=Number(lift>.5),red=task.red-out,total=red+task.blue;
  return <svg role="img" data-time={t} viewBox="0 0 360 146"
    aria-label={replace?"赤玉を袋に戻すと、赤はまた5個のうち4個。":"赤玉を取り出すと、残り4個のうち赤は3個。"}>
    <path stroke={teal} strokeWidth="2" fill="#f2f7f7" d="M12 69V129H348V69"/>
    <Label x={192} y={31} words="袋の中の赤の割合" width={194}/>
    <Label x={311} y={31} height={58} color={teal} tex={`\\dfrac${red}${total}`}/>
    {[1,2,3,4,5].map((n,i)=><NumberedBall n={n} key={n} x={48+66*i} y={99-(n===1?68*lift:0)}/>)}
  </svg>;
}

function Model({task,reduced}:{task:DrawTask;reduced:boolean}){
  const t=useSweep(reduced,3350);
  return task.red===3?<Paths task={task} t={t}/>:<BagState task={task} t={t}/>;
}

export default function DrawTree({task}:{task:DrawTask}){
  return <MovingFigure className="draw-tree">{reduced=><Model task={task} reduced={reduced}/>}</MovingFigure>;
}
