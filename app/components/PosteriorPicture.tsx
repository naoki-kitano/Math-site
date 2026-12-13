"use client";
import {posteriorFrame,redInk,blueInk,blueFill,type BoxDraw} from "../lib/posterior";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

function Draw({task,reduced}:{task:BoxDraw;reduced:boolean}){
  const t=useSweep(reduced,3800);
  const {rows,red,fromA,all,first,last,lastA,mark}=posteriorFrame(task,t);
  return <svg viewBox="0 0 320 128" data-time={t} role="img"
    aria-label={`同じ確率の${all}通りのうち、赤の${red}通りを残します。枠の内側は箱Aから赤の${fromA}通りです。`}>
    {rows.map(({name,dots,label})=><g key={name} data-box={name}>
      <Label {...label} tex={name} width={32}/>
      {dots.map(({x,y,isRed,opacity},i)=>
        <circle key={i} data-colour={isRed?"red":"blue"} opacity={opacity} cx={x} cy={y} r="6.5"
          fill={isRed?redInk:blueFill} stroke={isRed?redInk:blueInk} strokeWidth="2"/>)}
    </g>)}
    {mark>0&&<g opacity={mark} fill="none">
      <rect data-chosen="" x={first-12} y={46} width={lastA-first+24} height={28}
        rx={9} stroke="#176c82" strokeWidth="2.7"/>
      <path data-all-red="" d={`M${first-12},81v7H${last+12}v-7`} stroke="#203958" strokeWidth="1.9"/>
      <Label x={160} y={110} tex={String(red)} width={46}/>
    </g>}
  </svg>;
}

export default function PosteriorPicture({task}:{task:BoxDraw}){
  return <MovingFigure className="posterior-picture">
    {reduced=><Draw task={task} reduced={reduced}/>}
  </MovingFigure>;
}
