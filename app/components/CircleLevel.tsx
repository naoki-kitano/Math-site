"use client";
import {useFigureMotion,useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label} from "./MovingFigure";

const ink="#153553",teal="#006c60",amber="#9a520a",grey="#8091a5";

// One coordinate frame throughout: K is the square of the distance from
// (1,-1). For K < 0 there must not even be a point at the former center.
export default function CircleLevel({stage,reduce}:{stage:number;reduce:boolean}){
  const {system}=useFigureMotion();
  const time=useSweep(reduce||system,3400);
  const shift=stage===0?time:1;
  const k=stage===0?1:2-stage-time;
  const cx=112+57*shift,cy=75+57*shift;
  const label=[
    "半径1の円を右へ1、下へ1移すと、中心が点Cに移る。",
    "中心Cを固定して、右辺の値を1から0へ近づける。半径はその平方根で、最後はCだけが残る。",
    "右辺が0のときの解は一点C。右辺が負になると、その点も消える。"
  ][stage];
  return <svg className="m2-geometry-svg circle-picture" role="img" aria-label={label} data-time={time} viewBox="0 0 348 256">
    <g fill="none" stroke={grey} strokeWidth="1.5">
      <path d="M34 75H302m-8-4l8 4-8 4M112 193V9m-4 8 4-8 4 8"/>
      <path d="M169 70v10M107 132h10"/>
      {k>=0&&<path d={`M${cx} 75V${cy}H112`} strokeDasharray="5 5"/>}
    </g>
    <Label x={320} y={75} tex="x"/><Label x={88} y={12} tex="y"/>
    {shift===1&&<>
      <Label x={95} y={93} tex="O"/>
      <Label x={169} y={57} tex="1"/>
      <Label x={88} y={132} tex="-1"/>
    </>}
    {k>0&&<circle data-level="" cx={cx} cy={cy} r={57*Math.sqrt(k)} fill="none" stroke={teal} strokeWidth="3"/>}
    {stage===0&&<line x1={cx} y1={cy} x2={cx+57} y2={cy} stroke={amber} strokeWidth="3"/>}
    {k>=0&&<circle cx={cx} cy={cy} r="4.5" fill={ink} data-center=""/>}
    {time===1&&k>=0&&<Label x={cx+18} y={cy-18} tex="C"/>}
    {stage===0&&time===1&&<Label x={198} y={152} tex="1" color={amber}/>}
    {stage>0&&<>
      <path d="M62 213h224M74 207v12M174 207v12M274 207v12" stroke={grey} strokeWidth="2"/>
      {[-1,0,1].map(v=><Label key={v} x={174+100*v} y={237} tex={String(v)}/>)}
      <Label x={309} y={213} tex="k" color={amber}/>
      <circle data-k="" cx={174+100*k} cy={213} r="6" fill={amber}/>
    </>}
  </svg>;
}
