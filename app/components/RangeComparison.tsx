"use client";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

type Divide={mode:"divide";coefficient:2|-2;cut:6};
type Meet={mode:"meet";sum?:boolean;lower:number;upper:number;closedLower:boolean;closedUpper:boolean};
export type RangeComparisonTask=Divide|Meet;
const original="#176c82",other="#936114",ink="#153553";
const clamp=(v:number)=>Math.max(0,Math.min(v,1));
const axisStart=130,axisEnd=331;

function Row({y,tex,words,color}:{y:number;tex?:string;words?:string;color:string}){
  return <>
    <path d={`M${axisStart} ${y}H${axisEnd}`} stroke="#8797a7" strokeWidth="1.5"/>
    <Label x={55} y={y} width={110} tex={tex} words={words} color={color}/>
  </>;
}
function End({x,y,color,closed}:{x:number;y:number;color:string;closed:boolean}){
  return <circle cx={x} cy={y} r="6.5" fill={closed?color:"#fff"} stroke={color} strokeWidth={3}/>;
}
function Ray({x,y,toRight,closed=false,color,extent=1}:{
  x:number;y:number;toRight:boolean;closed?:boolean;color:string;extent?:number;
}){
  const head=x+extent*((toRight?axisEnd:axisStart)-x),dx=toRight?-9:9;
  return <g data-ray="">
    <line x1={x} y1={y} x2={head} y2={y} stroke={color} strokeWidth="5"/>
    <path d={`M${head+dx} ${y-7}L${head} ${y}l${dx} 7`} stroke={color} strokeWidth="3.5" fill="none" opacity={clamp(12*extent-1)}/>
    <End x={x} y={y} color={color} closed={closed}/>
  </g>;
}
function DivideRange({task,t}:{task:Divide;t:number}){
  const {coefficient:c,cut}=task;
  const zero=213,x=(n:number)=>zero+14*n;
  const y1=42,y2=134;
  const a=x(cut),b=x(cut/c);
  const travel=clamp((t-.1)/.48),spread=clamp((t-.61)/.27);
  const left=`${c}x<${cut}`,right=`x${c>0?"<":">"}${cut/c}`;
  const xNow=a+(b-a)*travel,yNow=y1+(y2-y1)*travel;
  return <svg viewBox="0 0 340 176" role="img" data-time={t}
    aria-label={`上は ${c}x の値、下は x の値。0 と ${cut} を ${c} で割ると 0 と ${cut/c}。${c>0?"左右は同じ":"左右が入れ替わる"}ので、${right}。`}>
    <g stroke="#6b8096" strokeDasharray="4 4" strokeWidth="1.8">
      <line x1={zero} y1={y1} x2={zero} y2={yNow}/>
      <line x1={a} y1={y1} x2={xNow} y2={yNow}/>
    </g>
    <Row y={y1} tex={left} color={original}/>
    <Ray x={a} y={y1} color={original} toRight={false}/>
    <path d={`M${zero} ${y1-7}v14`} stroke={ink} strokeWidth="2.5"/>
    <Label x={zero} y={17} tex="0" color={ink}/>
    <Label x={a} y={17} tex={String(cut)} color={original}/>
    <Label x={103} y={17} width={110} tex={c+"x\\text{ の値}"} color={original}/>
    {travel<1?<g data-division="" opacity={travel?1:0}>
      <path d={`M${zero} ${yNow-7}v14`} stroke={ink} strokeWidth="2.5"/>
      <End x={xNow} y={yNow} color={other} closed={false}/>
    </g>:<g data-quotient="">
      <Row y={y2} tex={right} color={other}/>
      <Ray x={b} y={y2} color={other} toRight={c<0} extent={spread}/>
      <path d={`M${zero} ${y2-7}v14`} stroke={ink} strokeWidth="2.5"/>
      <Label x={zero} y={159} tex="0" color={ink}/>
      <Label x={b} y={159} tex={String(cut/c)} color={other}/>
      <Label x={103} y={159} width={90} tex={"x\\text{ の値}"} color={other}/>
    </g>}
  </svg>;
}
function Overlap({task,t}:{task:Meet;t:number}){
  const {lower:l,upper:h,closedLower:cl,closedUpper:ch}=task;
  const quantity=task.sum?"a+b":"x";
  const low=cl?"\\ge ":">",high=ch?"\\le ":"<";
  const middle=(l+h)/2,unit=Math.min(48,110/Math.max(1,Math.abs(h-l)));
  const x=(v:number)=>224+(v-middle)*unit,a=x(l),b=x(h);
  const y1=24,y2=79,out=138;
  const travel=clamp((t-.08)/.57),visible=clamp((t-.66)/.18);
  const empty=l>h||(l===h&&!(cl&&ch));
  const result=l===h?`${quantity}=${l}`:`${l}${cl?"\\le ":"<"}${quantity}${high}${h}`;
  const yNow=y1+travel*(out-y1);
  const interval=empty?"重なる点はない。":l===h?`共通するのは ${l} のみ。`:
    `重なりは ${l} ${cl?"以上":"より大きく"} ${h} ${ch?"以下":"未満"}の範囲。`;
  return <svg viewBox="0 0 340 180" role="img" data-time={t}
    aria-label={`${task.sum?"和の範囲。":""}${l} ${cl?"以上":"より大きい範囲"}と ${h} ${ch?"以下":"未満の範囲"}を重ねる。${interval}`}>
    {!empty&&<rect data-band="" x={a} y={y1} width={b-a} height={yNow-y1} fill={ink} opacity=".09"/>}
    <line x1={a} y1={y1} x2={a} y2={yNow} stroke={original} strokeDasharray="4 4" strokeWidth="2"/>
    <line x1={b} y1={y2} x2={b} y2={Math.max(y2,yNow)} stroke={other} strokeDasharray="4 4" strokeWidth="2"/>
    <Row y={y1} tex={quantity+low+l} color={original}/>
    <Ray x={a} y={y1} color={original} toRight closed={cl}/>
    <Row y={y2} tex={quantity+high+h} color={other}/>
    <Ray x={b} y={y2} color={other} toRight={false} closed={ch}/>
    <g data-common="" opacity={visible}>
      <Row y={out} tex={empty?undefined:result} words={empty?(task.sum?"矛盾":"解なし"):undefined} color={ink}/>
      {!empty&&<><line x1={a} x2={b} y1={out} y2={out} stroke={ink} strokeWidth="6"/>
        <End x={a} y={out} closed={cl} color={ink}/>
        {a!==b&&<End x={b} y={out} closed={ch} color={ink}/>}</>}
      <Label x={a} y={163} tex={String(l)} color={ink}/>
      {a!==b&&<Label x={b} y={163} tex={String(h)} color={ink}/>}
    </g>
  </svg>;
}
function Draw({task,reduced}:{task:RangeComparisonTask;reduced:boolean}){
  const t=useSweep(reduced,4700);
  return task.mode==="divide"?<DivideRange task={task} t={t}/>:<Overlap task={task} t={t}/>;
}
export default function RangeComparison({task}:{task:RangeComparisonTask}){
  return <MovingFigure className="range-comparison" data-passage="range-comparison">
    {reduced=><Draw task={task} reduced={reduced}/>}
  </MovingFigure>;
}
