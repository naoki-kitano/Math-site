"use client";
import {useId} from "react";
import {useSweep} from "../lib/use-figure-motion";
import {rangeFrame,type AffineRange} from "../lib/affine-range";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const input="#176c82",output="#97590d",ink="#183452",guide="#a9bdc6";
export function RangePlot({task,stage=2,reduced}:{
  task:AffineRange;stage?:number;reduced:boolean;
}){
  const moving=stage===2;
  const clipId=useId();
  const t=useSweep(reduced||!moving,3100);
  const {x,y,position,origin:o,p,q}=rangeFrame(task);
  const start=position(0),end=position(1),at=position(t);
  // Keep the left tick clear of a guide from the far endpoint crossing underneath.
  const tickPosition=(point:typeof p,i:number)=>{
    const inner=i===0?p.x>0:q.x<0;
    return {
      x:x(point.x)+(inner||point.x===0?(i===0?-19:19):0),
      y:o.y+(!inner&&point.y>=0?21:-21),
    };
  };
  // When the whole domain lies to one side, the moving horizontal
  // guide crosses the near tick. Cut only the guide around its number.
  const tick=p.x>0?tickPosition(p,0):q.x<0?tickPosition(q,1):null;
  const describe=({x,y,open}:typeof p)=>`入力${x}に対応する高さ${y}を${open?"含まない":"含む"}`;
  return <svg className="range-plot" data-time={t} viewBox="0 0 320 212" role="img"
    aria-label={`${describe(p)}。${describe(q)}。入力を増やすと高さは${task.a>0?"上がる":"下がる"}。`}>
    {tick&&<defs><clipPath id={clipId}>
      <path clipRule="evenodd" d={`M0 0H320V212H0Z M${tick.x-14} ${tick.y-13}h28v26h-28Z`}/>
    </clipPath></defs>}
    <path d={`M34 ${o.y}H289 M${o.x} 25V188`} stroke="#8ca0ae" strokeWidth="1.6" fill="none"/>
    <Label tex="x" x={304} y={o.y} width={26}/>
    <Label tex="y" x={o.x} y={13} width={26}/>
    <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke={ink} strokeWidth="2.7"/>
    {[p,q].map((point,i)=><g key={i}>
      {point.x!==0&&point.y!==0&&<path clipPath={tick?`url(#${clipId})`:undefined} d={`M${x(point.x)} ${o.y}V${y(point.y)}H${o.x}`}
        fill="none" stroke={guide} strokeDasharray="4 4" strokeWidth="1.6"/>}
      <Label {...tickPosition(point,i)} tex={String(point.x)} color={input} width={38}/>
      <Label x={o.x+(point.x<0||o.x>238?25:-25)} y={y(point.y)}
        tex={String(point.y)} color={output} width={38}/>
    </g>)}
    <line data-input="" x1={start.x} x2={end.x} y1={o.y} y2={o.y} stroke={input} strokeWidth="5"/>
    {moving&&<>
      <line data-output="" x1={o.x} x2={o.x} y1={start.y} y2={at.y} stroke={output} strokeWidth="5"/>
      <line data-lift="" visibility={at.x===o.x?"hidden":"visible"} x1={at.x} y1={o.y} x2={at.x} y2={at.y} stroke={input} strokeDasharray="5 4" strokeWidth="2"/>
      <line data-level="" clipPath={tick?`url(#${clipId})`:undefined} x1={at.x} y1={at.y} x2={o.x} y2={at.y} stroke={output} strokeDasharray="5 4" strokeWidth="2"/>
      {t>0&&t<1&&<>
        <circle cx={at.x} cy={o.y} r="5.4" fill={input}/>
        <circle cx={o.x} cy={at.y} r="5.4" fill={output}/>
        <circle data-slider="" cx={at.x} cy={at.y} r="6" fill={ink} stroke="white" strokeWidth="1.5"/>
      </>}
    </>}
    {[p,q].map((point,i)=>{
      const a=x(point.x),b=y(point.y);
      const active=moving||i===stage;
      const dot=(cx:number,cy:number,color:string,part:string)=>
        <circle data-end={part} data-open={point.open} cx={cx} cy={cy} r="5.2"
          stroke={color} fill={point.open?"white":color} strokeWidth="2.5"/>;
      return <g key={i} data-limit={i}>
        {active&&!moving&&<path d={`M${a} ${o.y}V${b}H${o.x}`} stroke={output} fill="none"
          strokeWidth="2.4" strokeDasharray="5 4"/>}
        {dot(a,o.y,input,"input")}
        {dot(o.x,b,active?output:guide,"output")}
        {a!==o.x&&b!==o.y&&dot(a,b,ink,"graph")}
      </g>;
    })}
  </svg>;
}

export default function AffineRangePicture({task}:{task:AffineRange}){
  return <MovingFigure className="affine-range-picture">
    {reduced=><RangePlot task={task} reduced={reduced}/>}
  </MovingFigure>;
}
