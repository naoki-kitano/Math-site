"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type CountingTask={mode:"union"|"outside"|"books"|"roles"|"code"|"number"};
const ink="#183452",teal="#176c82",gold="#936114",muted="#6b7985";
const range=(n:number)=>Array.from({length:n},(_,i)=>i);

function Group({x,y,n,title,color,below=false}:{
  x:number;y:number;n:number;title:string;color:string;below?:boolean;
}){
  const w=n*22,dir=below?1:-1,mid=x+w/2;
  return <g>
    <path d={`M${x} ${y}v${dir*7}h${w}v${-dir*7}`} fill="none" stroke={color} strokeWidth="2"/>
    <Label x={mid-10} y={y+dir*29} width={title.length*24+4} words={title} color={color}/>
    <Label x={mid+title.length*12+2} y={y+dir*29} tex={String(n)} color={color} width={25}/>
  </g>;
}

// The two marks for one person share an x coordinate. Only the four
// common to both days coincide when the attendance lists are merged.
function Days({outside,t}:{outside:boolean;t:number}){
  const a=phase(t,.14,.78),gap=outside?0:27*(1-a),X=(i:number)=>(outside?26:59)+i*22;
  const note=outside?"15人のうち少なくとも一日来られる人は12人。残る3人がどちらも来られない人。"
    :"月曜の9人と火曜の7人のうち、同じ4人を重ねると12人になる。";
  const mid=outside?66:89;
  const dots=(start:number,n:number,dy:number)=>range(n).map(i=>{
    const j=start+i,both=j>=5&&j<=8;
    return <circle key={j} data-entry={j} cx={X(j)} cy={mid+dy} r="8" fill={!outside&&both?gold:teal}/>;
  });
  return <svg role="img" aria-label={note} data-time={t} viewBox={outside?"0 0 360 136":"0 0 360 178"}>
    {outside?<>
      <Group x={15} y={48} n={15} title="全体" color={ink}/>
      <Group x={15} y={85} n={12} title="来られる人" color={teal} below/>
      <Group x={279} y={85} n={3} title="残り" color={gold} below/>
      {dots(0,12,0)}
      {range(3).map(i=><circle key={i} data-rest="" cx={X(12+i)} cy={mid} r="8" fill={gold} opacity={.16+.84*a}/>)}
    </>:<>
      <Group x={48} y={47} n={9} title="月曜" color={teal}/>
      <Group x={158} y={131} n={7} title="火曜" color={teal} below/>
      <g data-day="mon">{dots(0,9,-gap)}</g>
      <g data-day="tue">{dots(5,7,gap)}</g>
    </>}
  </svg>;
}

function Places({mode,t}:{mode:CountingTask["mode"];t:number}){
  const repeat=mode==="code"||mode==="number";
  const entries=repeat?"012345":mode==="books"?"ABCD":"ABCDE";
  const total=repeat?3:mode==="books"?4:2;
  const w=219/entries.length;
  const note=repeat?(mode==="number"?"百の位は0以外の5通り、十の位と一の位は各6通り。":"最初の桁も0から5まで。どの桁も同じ6通り。")
    :mode==="books"?"Aから順に本を置く例。使える本は4冊から1冊ずつ減る。":"Aを最初に選んだら、次はBからEの4人。";
  return <svg role="img" aria-label={note} data-time={t} viewBox={`0 0 360 ${41+total*42}`}>
    <Label x={36} y={16} words={repeat?"左から":"順番"} color={ink} width={69}/>
    <Label x={174} y={16} words="候補" color={ink} width={90}/>
    <Label x={324} y={16} words="通り" color={teal} width={70}/>
    {range(total).map(i=>{
      const y=56+i*42,k=t*total-i;
      const first=repeat?Number(mode==="number"&&i===0):i;
      const p=i===0?1:phase(k,-.12,.29);
      return <g key={i} data-place={i+1} opacity={p}>
        <Label x={36} y={y} tex={String(i+1)} color={ink}/>
        {[...entries].map((c,j)=>{
          const x=64+w*(j+.5),skip=j<first,selected=!repeat&&i===j;
          return <g key={c} data-option={skip?"-":c}>
            <rect x={x-w/2+1} y={y-19} width={w-2} height={38} rx="3" fill={skip?"#eef2f5":"#e4f0f2"}/>
            {selected&&<rect data-chosen="" x={x-w/2+2} y={y-18} width={w-4} height={36}
              rx="3" stroke={gold} strokeWidth="2.4" opacity={phase(k,.43,.76)} fill="#fbf2dd"/>}
            <Label x={x} y={y} tex={skip?"\\times":c} color={skip?muted:ink} width={w-2}/>
          </g>;
        })}
        <Label x={324} y={y} tex={String(entries.length-first)} color={teal}/>
      </g>;
    })}
  </svg>;
}
function Count({mode,reduced}:{mode:CountingTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,mode==="outside"?1800:3400);
  return mode==="union"||mode==="outside"?<Days outside={mode==="outside"} t={t}/>:<Places mode={mode} t={t}/>;
}
export default function CountingModels({task}:{task:CountingTask}){
  return <MovingFigure className="counting-models">{reduced=><Count mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
