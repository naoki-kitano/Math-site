"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";

export type FocusTask={focus:"P"|"Q"|"length"};
const ink="#183452",base="#936114",other="#176c82";
const progress=(x:number)=>Math.max(0,Math.min(1,x));

function Sides({task:{focus},reduced}:{task:FocusTask;reduced:boolean}){
  const length=focus==="length",atP=focus==="P";
  const t=useSweep(reduced,atP?3850:2850);
  const hyp=atP?progress(t/.37):length?progress(t/.43):1;
  const opposite=progress(atP?(t-.46)/.48:length?(t-.46)/.5:(t-.12)/.79);
  const from=atP?53:303,end=atP?303:53;
  const u=213+opposite*(end-213),v=45+120*opposite;
  const desc=length?"直角 R の向かいの斜辺 PQ は 15、QR は 9。残りの辺 PR が未知の長さ。":
    `斜辺 PQ はそのまま。角 ${focus} の向かいは ${atP?"QR":"PR"}、斜辺でない隣は ${atP?"PR":"QR"}。`;
  return <svg data-time={t} role="img" aria-label={desc} viewBox="0 0 360 210">
    <path d="M53 165L213 45L303 165Z" stroke={ink} strokeWidth="2.7" fill="#f3f7fa"/>
    {length&&<path d="M213 45L303 165" stroke="#675597" strokeWidth="4.3"/>}
    <path d="M201.8 53.4l8.4 11.2 11.2-8.4" stroke={base} strokeWidth="2.4" fill="none"/>
    {hyp<1&&<path d={`M213 45L53 165H${53+250*hyp}Z`} fill={base} fillOpacity=".12"/>}
    <line data-hyp="" x1="53" x2={53+250*hyp} y1="165" y2="165" stroke={base} strokeWidth="5"/>
    {!length&&<path data-angle="" d={atP?"M80 165A27 27 0 0 0 74.6 148.8":"M276 165A27 27 0 0 1 286.8 143.4"}
      fill="none" stroke={other} strokeWidth="3" opacity={hyp===1?1:0}/>}
    {opposite>0&&opposite<1&&<path d={`M${from} 165L213 45L${u} ${v}Z`} fill={other} fillOpacity=".15"/>}
    <line data-opposite="" x1="213" y1="45" x2={u} y2={v} stroke={other} strokeWidth="5"/>
    <Label x={31} y={174} tex="P" color={ink}/>
    <Label x={325} y={174} tex="Q" color={ink}/>
    <Label x={213} y={24} tex="R" color={ink}/>
    {length&&<>
      <Label x={117} y={85} tex="x" color={other}/>
      <Label x={277} y={91} tex="9" color="#675597"/>
      <Label x={178} y={188} tex="15" color={base}/>
    </>}
  </svg>;
}

export default function TriangleFocus({task}:{task:FocusTask}){
  return <MovingFigure className="triangle-focus">{reduced=><Sides task={task} reduced={reduced}/>}</MovingFigure>;
}
