"use client";
import {traceDomain,type MissingValue} from "../lib/missing-value";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
const axis="#8398af",guide="#879eb3",color="#176c82",except="#984c12";
const cx=141,cy=101,rail=205,unit=16;

function HoleDrawing({task,reduced}:{task:MissingValue;reduced:boolean}){
  const t=useSweep(reduced,3800),{a,height,ends,moving}=traceDomain(task,t);
  const X=(x:number)=>cx+(x-a)*unit,Y=(y:number)=>cy-(y-height)*unit;
  const missing="("+a+","+height+")";
  const note="下の数直線で除いた入力 "+a+" の真上に、グラフの白丸 "+missing+" がある。白丸の両側だけが元のグラフ。";
  return <svg viewBox="0 0 360 242" data-time={t} role="img" aria-label={note}>
    <line x1="29" x2="316" y1={Y(0)} y2={Y(0)} stroke={axis} strokeWidth="1.6"/>
    <line x1={X(0)} x2={X(0)} y1="14" y2="182" stroke={axis} strokeWidth="1.6"/>
    <Label x={337} y={Y(0)} width={24} tex="x"/>
    <Label x={X(0)+16} y={15} width={22} tex="y"/>
    <line x1="29" x2="316" y1={rail} y2={rail} stroke={axis} strokeWidth="1.6"/>
    <Label x={337} y={rail} width={24} tex="x"/>
    <line x1={cx} x2={cx} y1={rail} y2={cy} stroke={except} strokeDasharray="4 4" strokeWidth="2"/>
    {ends.map(({x,y},i)=>{
      const u=X(x),v=Y(y);
      return <g key={i} data-side={i}>
        {moving&&<line x1={u} x2={u} y1={rail} y2={v} stroke={guide} strokeDasharray="4 3" strokeWidth="1.8"/>}
        <line data-domain="" x1={cx} y1={rail} x2={u} y2={rail} stroke={color} strokeWidth="3.4"/>
        <line data-image="" x1={cx} y1={cy} x2={u} y2={v} stroke={color} strokeWidth="3.4"/>
        {t>=.95&&<g fill="none" stroke={color} strokeWidth="2.8">
          <path d={`M${u-(i?10:-10)} ${rail-5} L${u} ${rail} L${u-(i?10:-10)} ${rail+5}`}/>
          <path d={`M${u-(i?11:-11)} ${v+(i?2:-2)} L${u} ${v} L${u-(i?2:-2)} ${v+(i?11:-11)}`}/>
        </g>}
        {moving&&[v,rail].map(y=><circle key={y} cx={u} cy={y} r="4.7" fill={color} stroke="white" strokeWidth="1.5"/>)}
      </g>;
    })}
    {[cy,rail].map(y=><circle key={y} data-exclusion="" cx={cx} cy={y} r="6" fill="white" stroke={except} strokeWidth="2.7"/>)}
    <Label x={cx} y={226} width={46} tex={String(a)} color={except}/>
    <Label x={274} y={73} width={122} tex={missing} color={except}/>
    <path d={`M${cx+13} ${cy-5} H188 L219 77`} fill="none" stroke={except} strokeWidth="1.6"/>
  </svg>;
}
export default function HolePicture({task}:{task:MissingValue}){
  return <MovingFigure className="hole-picture">
    {reduced=><HoleDrawing task={task} reduced={reduced}/>}
  </MovingFigure>;
}
