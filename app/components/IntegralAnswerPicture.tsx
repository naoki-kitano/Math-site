"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import type {Exercise} from "../content/lessons";
import {cut,roundTrips,slices,trace,type RoundTrip,type Slice} from "../lib/integral-pictures";
import {useSweep} from "../lib/use-figure-motion";
import {Formula} from "./MathText";

const high="#007466",low="#345c9a",length="#945412",axis="#6c8197";
const m=String.raw;
type Point=[number,number];
function ParallelSlice({slice,reduced}:{slice:Slice;reduced:boolean}){
  const fraction=useSweep(reduced,2700);
  const {from,to,gap,variable:v}=slice;
  const vertical=v==="x",span=to-from;
  const w=span+(vertical?0:gap),h=span+(vertical?gap:0);
  const scale=Math.min(206/w,126/h);
  const xmin=(308-w*scale)/2, ymax=(196+h*scale)/2;
  const x=(u:number)=>xmin+(u-from)*scale,y=(u:number)=>ymax-(u-from)*scale;
  const pos=([a,b]:Point)=>[x(a),y(b)];
  const segment=(a:Point,b:Point)=>`M${pos(a)}L${pos(b)}`;
  const start=cut(slice,0),end=cut(slice,1),now=cut(slice,fraction);
  const [x0,y0]=pos(now.low),[x1,y1]=pos(now.high);
  const [xl,yl]=pos(end.low),[xh,yh]=pos(end.high);
  const swept=([a,b]:[Point,Point])=>[start.low,start.high,b,a].map(p=>pos(p).join(",")).join(" ");
  const difference=m`{\color{${high}}(${v}+${gap})}-{\color{${low}}${v}}=${gap}`;
  const boundary=vertical?"y":"x";
  return <>
    <svg viewBox="0 0 308 202" role="img" data-sweep={fraction}
      aria-label={vertical?
        `横座標が ${from} から ${to} まで増えても、上の直線と下の直線を結ぶ縦の線分の長さは ${gap}。`:
        `高さが ${from} から ${to} まで増えても、右の直線と左の直線を結ぶ横の線分の長さは ${gap}。`}>
      <polygon points={swept([end.low,end.high])} fill="#f2f8f7"/>
      <polygon data-filled="" points={swept([now.low,now.high])} fill="#b6e5dc"/>
      <path d={`M${xmin-13} ${y(0)}H${xh+19} M${x(0)} ${ymax+10}V${yh-(vertical?16:25)}`} stroke={axis} fill="none" strokeWidth="1.3"/>
      <Label x={xh+31} y={y(0)} tex="x" width={24}/>
      <Label x={x(0)-13} y={vertical?yh-15:yh-23} tex="y" width={24}/>
      {[from,to].map(value=>vertical?
        <g key={value}>
          <path d={`M${x(value)} ${y(0)}V${y(value)}`} stroke={axis} strokeDasharray="3 3"/>
          <Label x={x(value)} y={Math.max(y(0),y(value))+17} tex={String(value)}/>
        </g>:
        <g key={value}>
          <path d={`M${x(0)} ${y(value)}H${x(value)}`} stroke={axis} strokeDasharray="3 3"/>
          <Label x={Math.min(x(0),x(value))-17} y={y(value)} tex={String(value)} width={34}/>
        </g>)}
      <path d={segment(start.low,start.high)+segment(end.low,end.high)} stroke={axis} strokeWidth="1.4" fill="none"/>
      <path d={segment(start.low,end.low)} stroke={low} strokeWidth="3.2" strokeLinecap="round"/>
      <path d={segment(start.high,end.high)} stroke={high} strokeWidth="3.2" strokeLinecap="round"/>
      <Label x={vertical?xl+40:xl-12} y={vertical?yl:yh-19} width={70} tex={boundary+"="+v} color={low}/>
      <Label x={vertical?xh+54:xh-6} y={vertical?yh-6:yh-19} width={96} tex={boundary+"="+v+"+"+gap} color={high}/>
      <g data-cut="">
        <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={length} strokeWidth="4"/>
        <circle cx={x0} cy={y0} r="4.8" fill={low} stroke="white" strokeWidth="1.4"/>
        <circle cx={x1} cy={y1} r="4.8" fill={high} stroke="white" strokeWidth="1.4"/>
      </g>
    </svg>
    <figcaption>{vertical?"縦の長さ":"横の長さ"} <Formula tex={difference}/></figcaption>
  </>;
}

function DoublePass({trip,reduced}:{trip:RoundTrip;reduced:boolean}){
  const fraction=useSweep(reduced,4000);
  const {x,y}=trip,d=Math.hypot(x,y);
  const current=trace(trip,fraction);
  const scale=105/y,ox=139-x*scale/2,oy=121;
  const right=ox+x*scale,top=oy-y*scale;
  const markX=ox+scale*current.x,markY=oy-scale*current.y;
  const barX=103,barWidth=180;
  const bar=(name:string,level:number,value:number,color:string)=><g>
    <Label x={47} y={level} words={name} width={94}/>
    <path d={`M${barX} ${level}h${barWidth}`} stroke="#e6edf2" strokeWidth="9"/>
    <line x1={barX} x2={barX+barWidth*value/(2*d)} y1={level} y2={level}
      stroke={color} strokeWidth="9" data-measure={name}/>
  </g>;
  return <svg viewBox="0 0 308 250" role="img" data-sweep={fraction}
    aria-label={`点は (${x}, ${y}) から原点へ行き、同じ線分を戻ります。通った部分は重なりを一度だけ数えます。帰りはその長さが ${d} のまま、道のりは ${d} から ${2*d} に増えます。`}>
    <path d={`M${ox-12} ${oy}H${right+43}M${ox} ${oy+9}V12`} stroke={axis} fill="none" strokeWidth="1.3"/>
    <Label x={ox-14} y={14} tex="y" width={24}/>
    <Label x={right+56} y={oy} tex="x" width={24}/>
    <Label x={ox-16} y={oy+7} tex="O" width={26}/>
    <Label x={ox-32} y={oy-16} tex="t=0" width={62}/>
    <Label x={right+44} y={top-3} tex={`(${x},${y})`} width={79}/>
    <Label x={right+50} y={top+20} tex="t=-1,1" width={88}/>
    <path d={`M${ox} ${oy}L${right} ${top}`} stroke="#c7d3df" strokeWidth="4" fill="none"/>
    <path d={`M${right} ${top}L${current.t>=0?ox:markX} ${current.t>=0?oy:markY}`} stroke={high} strokeWidth="5" fill="none"/>
    <circle cx={ox} cy={oy} r="3.2" fill="#142941"/>
    <circle cx={right} cy={top} r="3.2" fill="#142941"/>
    <circle cx={markX} cy={markY} r="6.4" fill={length} stroke="white" strokeWidth="1.6" data-position=""/>
    <Label x={47} y={163} tex="t" width={34}/>
    <path d={`M${barX} 163h${barWidth}`} stroke={axis} strokeWidth="1.6"/>
    {[-1,0,1].map((t,i)=><Label key={i} x={barX+i*barWidth/2} y={148} tex={String(t)}/>)}
    <circle cx={barX+barWidth*fraction} cy={163} r={5} fill={length}/>
    {bar("通った部分",186,current.covered,high)}
    {bar("道のり",213,current.travelled,length)}
    {[0,d,2*d].map((v,i)=><g key={i}>
      <path d={`M${barX+i*barWidth/2} 176V221`} stroke={axis} strokeDasharray="2 3"/>
      <Label x={barX+i*barWidth/2} y={233} tex={String(v)}/>
    </g>)}
  </svg>;
}

export const integralAnswerIds=[...Object.keys(slices),...Object.keys(roundTrips)];
export default function IntegralAnswerPicture({exercise}:{exercise:Exercise}){
  const slice=slices[exercise.id],trip=roundTrips[exercise.id];
  if(!slice&&!trip)return null;
  return <MovingFigure className="integral-answer-picture" data-integral={slice?slice.variable:"trip"}>{reduced=><>
    {slice?<ParallelSlice slice={slice} reduced={reduced}/>:<DoublePass trip={trip} reduced={reduced}/>}
    {trip&&<figcaption>帰りは道のりだけが増えます。</figcaption>}
  </>}</MovingFigure>;
}
