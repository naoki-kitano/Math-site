"use client";
import {type LogInterval,logIntervals} from "../lib/log-interval";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const ink="#143453",domain="#006c74",bound="#91500e";
const start=119,finish=333;
const part=(t:number,begin:number,end:number)=>Math.max(0,Math.min(1,(t-begin)/(end-begin)));

function Axis({y,words,tex,tone,opacity=1}:{y:number;words:string;tex:string;tone:string;opacity?:number}){
  return <g>
    <Label x={54} y={y-13} width={104} words={words} color={tone}/>
    <g opacity={opacity}><Label x={54} y={y+13} width={106} tex={tex} color={tone}/></g>
    <path d={`M${start-3} ${y}H${finish+3}`} fill="none" stroke="#8199ad" strokeWidth="1.5"/>
    <Label x={350} y={y} width={22} tex="x" color={ink}/>
  </g>;
}

function End({x,y,tone,closed=false}:{x:number;y:number;tone:string;closed?:boolean}){
  if(x===start||x===finish){
    const d=x===start?-1:1;
    return <path data-arrow={d} d={`M${x-9*d} ${y-6}l${9*d} 6l${-9*d} 6`}
      stroke={tone} strokeWidth="3.3" fill="none"/>;
  }
  return <circle cx={x} cy={y} r="5.5" stroke={tone} strokeWidth="2.8" fill={closed?tone:"white"}/>;
}

export function LogIntervals({task,reduced,stage=2}:{task:LogInterval;reduced:boolean;stage?:number}){
  const t=useSweep(reduced||stage<2,3250);
  const g=logIntervals(task);
  const {lower,upper,mark,label,below,closed,end}=g;
  const far=end===null?finish:upper;
  const tip=below?start:finish;
  const from=below?lower:mark,to=below?mark:far;
  const fall=part(t,.06,.66),overlap=part(t,.56,.94);
  // A retained endpoint descends only from the row which constrains it.
  const cuts=[{x:mark,top:94,tone:bound},...(below?[{x:lower,top:32,tone:domain}]:
    end===null?[]:[{x:upper,top:32,tone:domain}])];
  const tick=66+stage*62;
  const explanation=`真数は正なので x は ${task.left} より大きい。`+
    (end===null?"":`また ${end} より小さい。`)+
    (stage>0?`真数の比較から、x は ${g.cut} ${below?(closed?"以下":"未満"):(closed?"以上":"より大きい")}。`:"")+
    (stage===2?"両方の条件が重なる部分が解。":"");
  return <svg className="log-intervals" viewBox={`0 0 363 ${tick+22}`}
    data-time={t} role="img" aria-label={explanation}>
    <Axis y={32} words="真数条件" tex={g.domain} tone={domain}/>
    {stage>=1&&<Axis y={94} words="真数の比較" tex={g.comparison} tone={bound}/>}
    {stage===2&&<>
      <Axis y={156} words="共通範囲" tex={g.solution} tone={ink} opacity={part(t,.8,.96)}/>
      <rect data-overlap="" x={from} width={to-from} y={32} height={124*fall}
        fill={domain} opacity={.09*part(t,0,.16)}/>
      {cuts.map(({x,top,tone})=><g key={x}>
        <line data-descend="" x1={x} x2={x} y1={top} y2={top+(156-top)*fall}
          stroke={tone} strokeDasharray="4 4" strokeWidth="1.6"/>
        {fall>0&&fall<1&&<End x={x} y={top+(156-top)*fall} tone={tone} closed={x===mark&&closed}/>}
      </g>)}
    </>}
    <g data-row="domain">
      <line x1={lower} x2={far} y1={32} y2={32} stroke={domain} strokeWidth="4.5"/>
      <End x={lower} y={32} tone={domain}/><End x={far} y={32} tone={domain}/>
    </g>
    {stage>=1&&<g data-row="comparison">
      <line x1={mark} x2={tip} y1={94} y2={94} stroke={bound} strokeWidth="4.5"/>
      <End x={mark} y={94} tone={bound} closed={closed}/><End x={tip} y={94} tone={bound}/>
    </g>}
    {stage===2&&<g data-row="solution" opacity={part(t,.54,.66)}>
      <line x1={from} x2={from+(to-from)*overlap} y1={156} y2={156} stroke={ink} strokeWidth="4.5"/>
      <End x={from} y={156} tone={ink} closed={!below&&closed}/>
      {(to!==finish||overlap===1)&&<End x={to} y={156} tone={ink} closed={below&&closed}/>}
    </g>}
    <Label x={lower} y={tick} tex={String(task.left)} color={ink}/>
    {end!==null&&<Label x={upper} y={tick} tex={String(end)} color={ink}/>}
    {stage>0&&<Label x={mark} y={tick} tex={label} color={ink}/>}
  </svg>;
}

export default function LogIntervalPicture({task}:{task:LogInterval}){
  return <MovingFigure className="log-interval-figure">{reduced=><LogIntervals task={task} reduced={reduced}/>}</MovingFigure>;
}
