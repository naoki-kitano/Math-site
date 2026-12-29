"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type OutcomeTask={mode:"toss"|"weight"|"sum"|"both"};
const ink="#183452",teal="#176c82",gold="#936114",red="#aa403d",blue="#2768a6";

function Row({x,y,faces}:{x:number;y:number;faces:string}){
  return <g data-flips={faces}>
    <rect x={x-44} y={y-17} width="88" height="34" fill="#f2f6f8" rx={4}/>
    <rect x={x-14} y={y-17} width="28" height="34" fill="#d1e8eb"/>
    {[...faces].map((f,i)=><Label key={i} x={x+28*(i-1)} y={y} words={f} width={27} color={i===1?teal:ink}/>)}
  </g>;
}
function Tosses({t}:{t:number}){
  const first=phase(t,.03,.37),second=phase(t,.43,.87);
  const sides=["表","裏"];
  return <svg role="img" aria-label="二回目は裏で固定。初めと最後を表か裏にすると、表裏表、表裏裏、裏裏表、裏裏裏。"
    viewBox="0 0 360 190" data-time={t}>
    <Row x={47} y={95} faces="□裏□"/>
    {sides.map((a,i)=>{
      const y=49+i*92;
      return <g key={i}>
        <line data-level="1" x1={91} y1={95} x2={91+45*first} y2={95+(y-95)*first} stroke={teal} strokeWidth="2"/>
        <g opacity={phase(first,.6,1)}><Row x={180} y={y} faces={a+"裏□"}/></g>
        {sides.map((b,j)=>{
          const last=y+(j?23:-23);
          return <g key={j}>
            <line data-level="3" x1={224} y1={y} x2={224+45*second} y2={y+(last-y)*second} stroke={teal} strokeWidth="2"/>
            <g opacity={phase(second,.6,1)}><Row x={313} y={last} faces={a+"裏"+b}/></g>
          </g>;
        })}
      </g>;
    })}
  </svg>;
}

export function NumberedBall({n,x,y,isRed=n!==5}:{n:number;x:number;y:number;isRed?:boolean}){
  const color=isRed?red:blue;
  return <g data-id={n} data-colour={isRed?"red":"blue"}>
    <circle r="18" fill={isRed?"#fbe7e5":"#deebff"} stroke={color} strokeWidth="2.5" cx={x} cy={y}/>
    <Label x={x} y={y} tex={String(n)} color={color} width={32}/>
  </g>;
}
function SingleBall({t}:{t:number}){
  const p=phase(t,.08,.75);
  return <svg role="img" aria-label="赤玉は1から4、青玉は5。二色でも等確率の結果は五つ。"
    viewBox="0 0 360 147" data-time={t}>
    {[1,2,5,3,4].map((n,i)=>{
      const x=52+(i+p*(n-1-i))*64,y=87-(n===5?62*Math.sin(p*Math.PI):0);
      return <NumberedBall n={n} x={x} y={y} key={n}/>;
    })}
    <g opacity={phase(t,.75,.96)}>
      <path d="M28 114v6h240v-6" fill="none" stroke={red} strokeWidth="2.5"/>
    </g>
  </svg>;
}

const pairs=Array.from({length:5},(_,i)=>i+1).flatMap(a=>Array.from({length:5-a},(_,i)=>[a,a+1+i]));
function BothRed({t}:{t:number}){
  const sequence=[...pairs].sort((a,b)=>a[1]-b[1]);
  return <svg role="img" aria-label="上二段は二個とも赤の六組。下段は青の5を含む四組。"
    viewBox="0 0 360 191" data-time={t}>
    {sequence.map(([a,b],i)=>{
      const both=b<5,x=both?72+108*(i%3):48+88*(i-6),y=both?31+60*Math.floor(i/3):158;
      return <g key={10*a+b} data-combination={10*a+b}>
        <rect x={x-43} y={y-26} width="86" height="52" rx="6" fill={both?"#fceeed":"#eef4f8"}/>
        <g opacity={phase(t,.065*i,.065*i+.24)}>
          <NumberedBall x={x-20} y={y} n={a}/><NumberedBall x={x+20} y={y} n={b}/>
        </g>
      </g>;
    })}
  </svg>;
}

const die=[1,2,3,4,5,6];
function Dice({t}:{t:number}){
  const X=(i:number)=>94+(i-1)*46,Y=(i:number)=>77+(i-1)*34;
  return <svg role="img" aria-label="赤が行、白が列。36組のうち、和が2は1と1だけ。和が11は5と6、6と5の二組。"
    viewBox="0 0 360 269" data-time={t}>
    <Label x={209} y={14} words="白の目" color={ink} width={94}/>
    <Label x={20} y={162} words="赤" color={red} width={38}/>
    {die.map(n=><g key={n}>
      <Label x={X(n)} y={43} tex={String(n)} color={ink}/>
      <Label x={52} y={Y(n)} tex={String(n)} color={red} width={34}/>
    </g>)}
    {die.flatMap(a=>die.map(b=>{
      const sum=a+b,shown=sum===2||sum===11,col=sum===2?teal:gold;
      const p=sum===2?phase(t,.05,.35):phase(t,.43+.17*(a-5),.72+.17*(a-5));
      return <g key={10*a+b} data-roll={10*a+b}>
        <rect x={X(b)-21} y={Y(a)-15} width="42" height="30" rx="3" fill="#eef3f6"/>
        {shown&&<g opacity={p}>
          <rect x={X(b)-21} y={Y(a)-15} width="42" height="30" rx="3" stroke={col} strokeWidth="2" fill={sum===2?"#dbedef":"#fff2d7"}/>
          <Label x={X(b)} y={Y(a)} tex={String(sum)} color={col} width={40}/>
        </g>}
      </g>;
    }))}
  </svg>;
}
function Model({mode,reduced}:{mode:OutcomeTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3000);
  switch(mode){
    case "toss":return <Tosses t={t}/>;
    case "sum":return <Dice t={t}/>;
    case "weight":return <SingleBall t={t}/>;
    case "both":return <BothRed t={t}/>;
  }
}

export default function OutcomeSpace({task}:{task:OutcomeTask}){
  return <MovingFigure className="outcome-space">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
