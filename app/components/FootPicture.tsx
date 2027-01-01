"use client";
import {footFrame,lineGap,type LineGap} from "../lib/line-gap";
import type {Pair} from "../lib/point-gap";
import {useFigureMotion,useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
const ink="#153553",teal="#006c60",amber="#9a520a",grey="#5d7486";
const from=([x1,y1]:Pair)=>({x1,y1});
const to=([x2,y2]:Pair)=>({x2,y2});
function Foot({task,reduced}:{task:LineGap;reduced:boolean}){
  const time=useSweep(reduced,3550);
  const {P,H,Q,initial,end,moving,angle,letters}=footFrame(task,time);
  const bounds=Object.values(letters).flatMap(([,y])=>[y-16,y+16]);
  const lo=Math.min(initial[1],end[1],...bounds)-4;
  const hi=Math.max(initial[1],end[1],...bounds)+4;
  const answer=!task.b?lineGap(task).answer:"";
  const distance=answer&&time===1?"d="+answer:"d";
  const title="点Pから直線へ線分を引く。斜辺PQよりも、直角に交わるPHが短い。"+(answer?`PHの長さは${answer}。`:"");
  return <svg role="img" aria-label={title} data-time={time} viewBox={`0 ${lo} 340 ${hi-lo}`}>
    <line data-given="" {...from(initial)} {...to(end)} stroke={teal} strokeWidth="3"/>
    <line data-long="" {...from(P)} {...to(Q)} stroke={grey} strokeDasharray="6 5" strokeWidth="2"/>
    <line data-normal="" {...from(P)} {...to(H)} stroke={amber} strokeWidth="3"/>
    <polyline points={angle.join(" ")} stroke={ink} fill="none" strokeWidth="1.8"/>
    <line data-shortening="" {...from(P)} {...to(moving)} stroke={amber} strokeWidth="3"/>
    <circle cx={moving[0]} cy={moving[1]} r="5" fill={amber}/>
    {[P,Q,H].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4" fill={ink}/>)}
    {Object.entries(letters).map(([key,[x,y]])=><Label key={key} x={x} y={y} tex={key==="d"?distance:key} width={key==="d"?96:44} color={key==="d"?amber:ink}/>)}
  </svg>;
}
// The same perpendicular points from P(-1,-1) through H. One 3-4-5 step
// reaches R(2,3). H lies 6/25 of the way along that step.
function Normal({reduced,stage}:{reduced:boolean;stage:number}){
  const time=useSweep(reduced,stage===3?2750:4000);
  const full=stage===2,compare=stage===0;
  const path=full?time:time*6/25;
  const x=85+135*path,y=215-180*path;
  const label=compare?"直線上の点Qに向かう線分よりも、垂線PHが短い。":
    full?"横に3、縦に4進むと垂直方向の長さは5。直線の左辺の値は25増える。":"点Pでは左辺が負の6。垂直に進むと、直線上のHで左辺が0になる。";
  return <svg className="m2-geometry-svg foot-picture" role="img" aria-label={label} data-time={time} viewBox="0 0 340 260">
    <line x1="17.4" y1="96.8" x2="229.4" y2="255.8" stroke={teal} strokeWidth="2.5"/>
    <path d={compare?"M110.2 181.4l-9.6-7.2 7.2-9.6":"M110.2 181.4l9.6 7.2 7.2-9.6"} fill="none" stroke={ink} strokeWidth="1.8"/>
    {compare?<g>
      <line x1="85" y1="215" x2="37.4" y2="111.8" stroke={grey} strokeWidth="2" strokeDasharray="6 5"/>
      <line x1="85" y1="215" x2="117.4" y2="171.8" stroke={amber} strokeWidth="3"/>
      <line x1="85" y1="215" x2={37.4+80*time} y2={111.8+60*time} data-shortening="" stroke={amber} strokeWidth="3"/>
      <circle cx={37.4+80*time} cy={111.8+60*time} r="5" fill={amber}/>
      <circle cx="37.4" cy="111.8" r="4" fill={ink}/>
      <Label x={49} y={93} tex="Q"/>
      <Label x={137} y={155} tex="H"/>
      <Label x={217} y={75} tex="3x+4y+1=0" color={teal} width={232}/>
    </g>:!full&&<g>
      <Label x={170} y={22} tex="3x+4y+1" width={205} color={teal}/>
      <path d="M68 61H272" stroke={grey} strokeWidth="2"/>
      <path d="M68 54v14M272 54v14" stroke={grey} strokeWidth="2"/>
      <line x1="68" y1="61" x2={68+204*time} y2="61" stroke={amber} strokeWidth="4" data-change-value=""/>
      <circle cx={68+204*time} cy="61" r="5" fill={amber}/>
      <Label x={68} y={85} tex="-6"/><Label x={272} y={85} tex="0"/>
    </g>}
    {full&&<>
      <path d="M85 215h135v-180" stroke={grey} fill="none" strokeWidth="2.5" strokeDasharray="5 4"/>
      <Label x={153} y={239} tex="3"/>
      <Label x={241} y={126} tex="4"/>
      <Label x={147} y={96} tex="5" color={amber}/>
      <Label x={260} y={24} tex="R(2,3)" width={116}/>
      <circle cx="220" cy="35" r="4" fill={ink}/>
    </>}
    {!compare&&<>
      <line x1="85" y1="215" x2={x} y2={y} stroke={amber} strokeWidth="3.3" data-travel=""/>
      <circle cx={x} cy={y} r="5" fill={amber}/>
      <Label x={85} y={182} tex="H"/>
    </>}
    <circle cx="85" cy="215" r="4" fill={ink}/><circle cx="117.4" cy="171.8" r="4" fill={ink}/>
    <Label x={71} y={235} tex="P" width={40}/>
    {!full&&<Label x={126} y={205} tex="d" color={amber}/>}
  </svg>;
}
export function FootExample({stage,reduced}:{stage:number;reduced:boolean}){
  const {system}=useFigureMotion();
  return <Normal key={stage} reduced={reduced||system} stage={stage}/>;
}
export default function FootPicture({task}:{task:LineGap}){
  return <MovingFigure className="foot-picture" data-passage="foot">
    {reduced=><Foot task={task} reduced={reduced}/>}
  </MovingFigure>;
}
