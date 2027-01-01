"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
import {raiseMean} from "../lib/box-samples";
import {phase} from "../lib/chapter-geometry";

export type MeasureTask={mode:"halves"|"span"|"compare"|"retain"};
const ink="#183452",teal="#176c82",gold="#936114",soft="#6e859f";

function Halves({t}:{t:number}){
  const split=phase(t,.06,.36),mark=phase(t,.39,.82);
  return <svg role="img" viewBox="0 0 398 165" data-time={t}
    aria-label="小さい順に四つずつに分ける。下の四つの中央は 3 と 5 で第一四分位数は 4。上の四つの中央は 9 と 11 で第三四分位数は 10。">
    <line x1="199" x2="199" y1="8" y2="85" stroke={soft} strokeDasharray="5 5" strokeWidth="2"/>
    {[[1,3,5,6],[8,9,11,14]].map((group,i)=>{
      const x=199+(i?1:-1)*(84+18*split),color=i?gold:teal;
      return <g data-half={i} key={i}>
        <rect x={x-82} y={15} width="164" height="54" rx="6" fill={color} opacity={.08*split}/>
        {group.map((value,k)=>{
          const mid=k===1||k===2,pos=x+(k-1.5)*42;
          return <g key={k}>
            {mid&&<line data-pair="" x1={pos} x2={pos+(x-pos)*mark} y1="65" y2={65+35*mark} stroke={color} strokeWidth="2.6"/>}
            <Label x={pos} y={42} tex={String(value)} color={mid&&split===1?color:ink}/>
          </g>;
        })}
        {mark===1&&<Label x={x} y={127} tex={i?"Q_3=10":"Q_1=4"} color={color} width={136}/>}
      </g>;
    })}
  </svg>;
}

// The width of each box is measured in data units, never in ranks.
function Box({left,right,median,y}:{left:number;right:number;median:number;y:number}){
  return <g data-box="">
    <rect x={left} y={y-17} width={right-left} height="34" fill="#eaf4f7" stroke={teal} strokeWidth="2.8"/>
    <line data-median="" x1={median} x2={median} y1={y-17} y2={y+17} stroke={gold} strokeWidth="4"/>
  </g>;
}
function Span({t}:{t:number}){
  const all=phase(t,.04,.42),middle=phase(t,.49,.9),x=(a:number)=>30+24*(a-1);
  return <svg role="img" viewBox="0 0 372 205" data-time={t}
    aria-label="最小値 1 と最大値 14 の間が範囲。第一四分位数 4 と第三四分位数 10 の間が箱の幅。中央値は 7。">
    <path d="M30 77v28M30 91H342M342 77v28" stroke={ink} strokeWidth="2.6" fill="none"/>
    <Box left={x(4)} right={x(10)} median={x(7)} y={91}/>
    {[1,4,7,10,14].map(a=><Label key={a} x={x(a)} y={133} tex={String(a)} color={a===4||a===10?teal:a===7?gold:ink}/>)}
    <line data-total="" x1={x(1)} x2={x(1)+312*all} y1="47" y2="47" stroke={ink} strokeWidth="3"/>
    <line data-inner="" x1={x(4)} x2={x(4)+144*middle} y1="158" y2="158" stroke={teal} strokeWidth="3"/>
    <path d="M30 39v16M342 39v16" stroke={ink} strokeWidth="2.6"/>
    <path d="M102 150v16M246 150v16" stroke={teal} strokeWidth="2.6"/>
    {all===1&&<Label x={186} y={23} tex="13" color={ink}/>}
    {middle===1&&<Label x={174} y={183} tex="6" color={teal}/>}
  </svg>;
}
function Compare({t}:{t:number}){
  const x=(a:number)=>72+52*(a-4),k=phase(t,.06,.85);
  return <svg role="img" viewBox="0 0 375 214" data-time={t}
    aria-label="目盛りは共通。A の四分位数は 4、6、8。B は 7、8、9。B の中央値は右にあるが、箱は A の方が長い。">
    {[[4,6,8],[7,8,9]].map(([a,b,c],i)=>{
      const y=63+104*i;
      return <g key={i}>
        <Label x={26} y={y} tex={i?"B":"A"} color={ink}/>
        <Box left={x(a)} right={x(c)} median={x(b)} y={y}/>
        {[a,b,c].map(n=><Label key={n} x={x(n)} y={y-39} tex={String(n)} color={n===b?gold:teal}/>)}
        <line data-width="" x1={x(a)} x2={x(a)+k*(x(c)-x(a))} y1={y+29} y2={y+29} stroke={teal} strokeWidth="4"/>
      </g>;
    })}
  </svg>;
}
function Retain({t}:{t:number}){
  const {before,index,rank,from,to,five}=raiseMean;
  const [min,q1,median,q3,max]=five;
  const x=(a:number)=>32+304*(a-min)/(max-min);
  const q=phase(t,.1,.87),moving=from+(to-from)*q;
  return <svg role="img" viewBox="0 0 368 177" data-time={t}
    aria-label={`七つの記録のうち ${rank} 番目だけを ${from} から ${to} に動かす。最小値 ${min}、四分位数 ${q1}、${median}、${q3}、最大値 ${max} の位置は動かない。`}>
    <path d="M32 29v26M32 42H336M336 29v26" stroke={ink} strokeWidth="2.5" fill="none"/>
    <Box left={x(q1)} right={x(q3)} median={x(median)} y={42}/>
    {five.map((n,i)=><line data-fixed="" key={i} x1={x(n)} x2={x(n)} y1="63" y2="107" stroke={soft} strokeWidth="2" strokeDasharray="4 4"/>)}
    <line data-change="" x1={x(from)} x2={x(moving)} y1="114" y2="114" stroke={gold} strokeWidth="2.4"/>
    {before.values.map((value,i)=>{
      const n=i===index?moving:value,color=i===index?gold:ink;
      return <g key={i}>
        <circle data-rank={i+1} cx={x(n)} cy="114" r="6.5" fill={color}/>
        {(i!==index||q===1||q===0)&&<Label x={x(n)} y={142} tex={String(n)} color={color}/>}
      </g>;
    })}
    {q===1&&<Label x={x(from)} y={87} tex={String(from)} color={gold}/>}
    {q>0&&<circle cx={x(from)} cy="114" r="5" fill="none" stroke={gold} strokeWidth="2.4"/>}
  </svg>;
}
function Scene({mode,reduced}:MeasureTask&{reduced:boolean}){
  const t=useSweep(reduced,mode==="compare"?2450:3340);
  if(mode==="span")return <Span t={t}/>;
  if(mode==="halves")return <Halves t={t}/>;
  return mode==="compare"?<Compare t={t}/>:<Retain t={t}/>;
}
export default function BoxMeasures({task}:{task:MeasureTask}){
  return <MovingFigure className="box-measures">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
