"use client";
import {useMemo} from "react";
import {type PowerOrder,powerGraph} from "../lib/power-order";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const ink="#153655",curve="#446688",level="#925310",active="#006f71";
const part=(t:number,start:number,end:number)=>Math.max(0,Math.min(1,(t-start)/(end-start)));
type Graph=ReturnType<typeof powerGraph>;

function arc(graph:Graph,from:number,to:number){
  const count=Math.ceil(90*Math.abs(to-from));
  const start=graph.point(from);
  let d=`M${start.x} ${start.y}`;
  for(let j=1;j<=count;j++){
    const {x,y}=graph.point(from+(to-from)*j/count);
    d+=`L${x} ${y}`;
  }
  return d;
}

function Boundary({y,closed}:{y:number;closed:boolean}){
  return <circle data-boundary="" cx={166} cy={y} r="5" stroke={active} strokeWidth="2.6"
    fill={closed?active:"white"}/>;
}

function Plot({task,reduced}:{task:PowerOrder;reduced:boolean}){
  const t=useSweep(reduced,task.relation==="="?2650:3900);
  const graph=useMemo(()=>powerGraph(task),[task]);
  const {side,cut,closed,increasing,lhs,rhs,label}=graph;
  const whole=useMemo(()=>arc(graph,-1,1),[graph]);
  const sign=increasing?1:-1;
  const start=graph.point(-sign);
  const sweep=part(t,0,side ? .42 : .72);
  // Keep the height label attached to a short horizontal segment at rest.
  const levelProgress=sweep<.5 ? .31+.38*sweep:sweep;
  const projection=side?part(t,.21,.52):part(t,.36,.91);
  const trace=side*part(t,.52,.95);
  const end=graph.point(trace);
  const edge=arc(graph,0,trace);
  const boundary=label.replace(/\\frac\{(\d+)\}\{(\d+)\}/,"$2 分の $1");
  const solution=side?`境界 ${boundary} を${closed?"含めて":"含めず"}、${side===1?"右":"左"}側が解。`:
    `交点から下へたどると x は ${boundary}。`;
  const description=`${increasing?"右上がり":"右下がり"}の指数関数と水平線が一点で交わる。${solution}`;
  return <svg viewBox="0 0 345 211" data-time={t} role="img" aria-label={description}>
    <path d="M15 167H316" stroke={ink} strokeWidth="1.6" fill="none"/>
    <Label x={331} y={167} tex="x" color={ink} width={24}/>
    {cut===0&&<>
      <path d="M166 172V18" stroke={ink} strokeWidth="1.5" fill="none"/>
      <Label x={148} y={17} tex="y" color={ink} width={24}/>
    </>}
    <path data-graph="" d={whole} stroke={curve} strokeWidth="2.7" fill="none"/>
    <Label x={166+54*sign} y={26} width={140} tex={"y="+lhs} color={curve}/>
    <Label x={166-91*sign} y={86} width={122} tex={"y="+rhs} color={level}/>
    <line data-threshold="" x1={start.x} x2={start.x+270*sign*levelProgress} y1="114" y2="114"
      stroke={level} strokeDasharray="6 4" strokeWidth="2.3"/>
    {levelProgress>=.5&&<>
      <line data-project="" x1="166" x2="166" y1="114" y2={114+53*projection} stroke={active}
        strokeWidth={cut===0?3:2} strokeDasharray={cut===0?undefined:"4 3"}/>
      {trace!==0&&<>
        <path data-between="" d={edge+`V114Z`} fill={active} fillOpacity=".13"/>
        <path data-selected="" d={edge} stroke={active} strokeWidth="4" fill="none"/>
        <line data-interval="" x1="166" x2={end.x} y1="167" y2="167" stroke={active} strokeWidth="4"/>
        {t<.95?<g>
          <line data-cursor="" x1={end.x} x2={end.x} y1={end.y} y2="167"
            stroke={active} strokeWidth="1.6" strokeDasharray="4 3"/>
          <circle data-match="" cx={end.x} cy={end.y} r="4" fill={active}/>
          <circle cx={end.x} cy="167" r="4" fill={active}/>
        </g>:<path data-ray="" d={`M${end.x-10*side} 161l${10*side} 6l${-10*side} 6`}
          stroke={active} strokeWidth="3.5" fill="none"/>}
      </>}
      <Boundary y={114} closed={closed}/>
    </>}
    <g opacity={part(projection,.9,1)}>
      <Boundary y={167} closed={closed}/>
      <Label x={166} y={190} width={76} tex={label} color={active}/>
    </g>
  </svg>;
}

export default function PowerOrderPicture({task}:{task:PowerOrder}){
  return <MovingFigure className="power-order">{reduced=><Plot task={task} reduced={reduced}/>}</MovingFigure>;
}
