"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {Arrow,ink,gold,teal,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type RouteTask={mode:"independent"|"dependent"|"meet"|"segment"|"whole"|"between"};
const m=String.raw;
function towards([x,y]:Point,[a,b]:Point,t:number):Point{return [x+t*(a-x),y+t*(b-y)];}

function Basis({t,dependent}:{t:number;dependent:boolean}){
  const point=(i:number):Point=>dependent?[140+24*i,179-48*i]:[43+31*(i<3?i:2*i-3),164-31*(i<3?i:6-i)];
  const q=phase(t,.63,.94);
  return <svg role="img" aria-label={dependent?"a を三本つなぐ。後ろの二本を b 一本で置き換えても、終点は変わらない。":"a を三本、b を二本つなぐと、横に 7、縦に 1 進む。"} viewBox="0 0 360 210" data-time={t}>
    <Label x={dependent?123:32} y={dependent?191:185} tex="O" color={ink}/>
    {Array.from({length:dependent?3:5},(_,i)=>{
      const a=point(i),b=point(i+1),p=phase(t,.03+.18*i,.23+.18*i);
      const c=dependent||i<3?teal:gold;
      return <g key={i} data-step={i}>
        <g opacity={i&&dependent?1-.78*q:1}><Arrow a={a} b={towards(a,b,p)} color={c}/></g>
        <g opacity={p}>
          <Label x={(a[0]+b[0])/2+(dependent?-27:i<3?-18:7)}
            y={(a[1]+b[1])/2+(dependent?-6:i<3?-16:-25)} tex={i<3?m`\vec a`:m`\vec b`} color={c}/>
        </g>
      </g>;
    })}
    {dependent?<g>
      <g data-replacement=""><Arrow a={point(1)} b={towards(point(1),point(3),q)} color={gold}/></g>
      <path d="M180 79l16 8" stroke={teal} strokeWidth="2.6" opacity={q}/>
      <g opacity={q}><Label tex={m`\vec b`} x={221} y={96} color={gold}/></g>
      <Label tex="(3,6)" x={269} y={32} width={96} color={ink}/>
    </g>:<>
      <path d="M43 164H260V133" stroke="#8796a5" strokeWidth="1.6" fill="none" strokeDasharray="5 4" opacity={q}/>
      <g opacity={q}>
        <Label tex="7" x={151} y={187} color={ink}/>
        <Label tex="1" x={282} y={157} color={ink}/>
      </g>
      <Label tex="(7,1)" x={310} y={120} width={93} color={ink}/>
    </>}
  </svg>;
}

function Crossing({t}:{t:number}){
  const k=phase(t,.08,.81),q=phase(t,.84,.98);
  const onL:Point=[97+104*k,183-52*k],onM:Point=[253-52*k,183-52*k];
  return <svg role="img" aria-label="直線 l 上を t が 0 から三分の二まで、直線 m 上を s が 0 から三分の一まで動く。二点が重なる位置は P(4,2)。" viewBox="0 0 360 219" data-time={t}>
    <path d="M32 183H341 M97 210V10" stroke="#a4b2bc" strokeWidth="1.5"/>
    <Label x={334} y={200} tex="x" color={ink}/>
    <Label x={120} y={16} tex="y" color={ink}/>
    <Label x={72} y={157} tex="O" color={ink}/>
    <path d="M45 209L305 79" fill="none" stroke={teal} strokeWidth="2" opacity=".6"/>
    <path d="M78 8L279 209" fill="none" stroke={gold} strokeWidth="2" opacity=".6"/>
    <Label x={323} y={71} tex={m`\ell`} color={teal}/>
    <Label x={55} y={20} tex="m" color={gold}/>
    <line x1="97" y1="183" x2={onL[0]} y2={onL[1]} stroke={teal} strokeWidth="4"/>
    <line x1="253" y1="183" x2={onM[0]} y2={onM[1]} stroke={gold} strokeWidth="4"/>
    <circle cx={onL[0]} cy={onL[1]} r="5" fill={teal} data-on="l"/>
    <circle cx={onM[0]} cy={onM[1]} r="5" fill={gold} data-on="m"/>
    <g opacity={q}>
      <circle cx="201" cy="131" r="5" fill={ink}/>
      <Label tex="P(4,2)" x={238} y={72} width={114} color={ink}/>
      <Label tex={m`t=\frac23`} x={135} y={120} height={48} width={88} color={teal}/>
      <Label tex={m`s=\frac13`} x={284} y={150} height={48} width={88} color={gold}/>
    </g>
  </svg>;
}

function Segment({t}:{t:number}){
  const k=phase(t,.02,.5)+phase(t,.66,.94)/3;
  return <svg role="img" aria-label="A を出発し、t が 1 になると線分の端 B に着く。P に着くときの t は三分の四で、線分から先へ出ている。" viewBox="0 0 360 204" data-time={t}>
    <path d="M14 173L340 10" stroke="#8796a5" strokeWidth="2.2"/>
    <path d="M52 154L238 61" stroke={teal} strokeWidth="6"/>
    <path data-extra="" d={`M238 61l${186*Math.max(0,k-1)} ${-93*Math.max(0,k-1)}`} stroke={gold} strokeWidth="4" strokeDasharray="7 3"/>
    <Label x={36} y={131} tex="A" color={ink}/>
    <Label x={65} y={182} tex="t=0" width={83} color={teal}/>
    <Label x={220} y={40} tex="B" color={ink}/>
    <Label x={242} y={95} tex="t=1" width={71} color={teal}/>
    <Label x={280} y={15} tex="P" color={gold}/>
    <g opacity={phase(t,.86,.98)}>
      <Label x={317} y={64} tex={m`t=\frac43`} width={84} height={51} color={gold}/>
    </g>
    {[[52,154],[238,61],[300,30]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4" fill={ink}/>)}
    <circle data-current="" cx={52+186*k} cy={154-93*k} r="7" fill={k>1?gold:teal} stroke="#fff" strokeWidth="1.5"/>
  </svg>;
}

function LineRange({whole,t}:{whole:boolean;t:number}){
  // One unit of t advances by (2,-1). Pause briefly at both endpoints.
  const k=whole?-1+phase(t,.04,.27)+phase(t,.37,.6)+phase(t,.7,.93):phase(t,.04,.5)-.5*phase(t,.63,.93);
  const at=(v:number):Point=>[136+82*v,74+41*v];
  const [x,y]=at(k);
  return <svg viewBox="0 0 360 207" data-time={t} role="img"
    aria-label={whole?"t が負なら A の手前、1 を超えると B の先。どちらも同じ直線上。":"始点 A は t が 0、終点 B は t が 1。線分ではこの間だけを動く。"}>
    <path d="M12 12L346 179" stroke="#92a5b4" strokeWidth="2" strokeDasharray={whole?undefined:"6 5"}/>
    <path d={whole?"M12 12L346 179":"M136 74L218 115"} stroke={teal} strokeWidth="4"/>
    {[0,1].map(i=><g key={i}>
      <circle cx={at(i)[0]} cy={at(i)[1]} r="4" fill={ink}/>
      <Label tex={i?"B":"A"} x={at(i)[0]+13} y={at(i)[1]-31} color={ink}/>
      <Label tex={i?"t=1":"t=0"} x={at(i)[0]-22} y={at(i)[1]+42} color={ink} width={83}/>
    </g>)}
    {whole&&<g>
      <path d="M12 12l9 12 6 -12z M346 179l-9 -12 -6 12z" fill={teal}/>
      <Label tex="t=-1" x={45} y={83} color={teal} width={93}/>
      <Label tex="t=2" x={270} y={189} color={teal} width={84}/>
      <path d="M51 39l6 -12M297 162l6 -12" stroke={teal} strokeWidth="2.2"/>
    </g>}
    <circle data-current="" cx={x} cy={y} r="6" fill={gold} stroke="white" strokeWidth="1.6"/>
    <g opacity={phase(t,.91,.99)}><Label tex="P" x={whole?321:190} y={whole?126:59} color={gold}/></g>
  </svg>;
}

function Scene({mode,reduced}:{mode:RouteTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3100);
  if(mode==="whole"||mode==="between")return <LineRange t={t} whole={mode==="whole"}/>;
  if(mode==="segment")return <Segment t={t}/>;
  if(mode==="meet")return <Crossing t={t}/>;
  return <Basis dependent={mode==="dependent"} t={t}/>;
}
export default function VectorRoutes({task}:{task:RouteTask}){
  return <MovingFigure className="vector-routes">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
