"use client";
import {useMemo} from "react";
import {throughContact,throughOutside,pivotFrame,pivotNames,type CircleTangent} from "../lib/circle-tangents";
import {amber,teal} from "../lib/intersections";
import type {Pair} from "../lib/point-gap";
import {useFigureMotion,useSweep} from "../lib/use-figure-motion";
import {lineEnds} from "./GraphAxes";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#153553";
const at=([cx,cy]:Pair)=>({cx,cy});
function Pivot({task,reduce,example=false,run=false}:{
  task:CircleTangent;reduce:boolean;example?:boolean;run?:boolean;
}){
  const time=useSweep(reduce||run,3200);
  const {C,P,R,external,branches}=pivotFrame(task,time);
  const [right,up]=task.point;
  const names=useMemo(()=>pivotNames(task),[task]);
  const text=external?"点Pを軸に直線を左右に回す。中心からの垂線の長さが半径に達したとき、二つの垂線の足A、Bが接点になる。":
    run?`中心Cから接点Tへ右に${right}、上に${up}だけ進む。接線はCTに垂直。`:
    "円上の点Tを軸に直線を回す。もう一つの交点がTに重なるとき、直線は半径CTに垂直になる。";
  return <svg role="img" aria-label={text} className={example?"m2-geometry-svg pivot-picture":undefined}
       data-time={time} viewBox="0 0 340 237">
    <circle data-pivot-circle="" {...at(C)} r={R} stroke={ink} strokeWidth="2.4" fill="none"/>
    {!external&&<line {...lineEnds([C,P])} stroke={teal} strokeWidth="3.5"/>}
    {run&&<>
      <polyline points={[C,[P[0],C[1]],P].join(" ")} fill="none" stroke={teal} strokeDasharray="4 4" strokeWidth="2.2"/>
      <Label tex={String(right)} x={(C[0]+P[0])/2} y={C[1]+17} color={teal}/>
      <Label tex={String(up)} x={P[0]-15} y={(C[1]+P[1])/2+5} color={teal}/>
    </>}
    {branches.map(({line,H,corner,second},i)=><g key={i} data-branch={i}>
      <line data-pivot-line="" {...lineEnds(line)} stroke={amber} strokeWidth="3"/>
      {corner.length>0&&<polyline points={corner.join(" ")} stroke={ink} strokeWidth="1.5" fill="none"/>}
      <line data-pivot-normal="" {...lineEnds([C,H])} stroke={teal} strokeWidth={external?3:2}
        strokeDasharray={external?undefined:"4 4"}/>
      {external?<circle {...at(H)} r="4" fill={teal}/>:time<1&&<circle data-second="" {...at(second)} r="4.5" fill={amber}/>}
    </g>)}
    <circle {...at(C)} r="4.5" fill={ink}/>
    <circle data-pivot="" {...at(P)} r="5" fill={amber}/>
    {names.map(({name,x,y})=>(time===1||name!=="A"&&name!=="B")&&
      <Label key={name} x={x} y={y} tex={name} width={28}
         color={name==="P"||name==="T"?amber:name==="C"?ink:teal}/>)}
  </svg>;
}
export function PivotExample({stage,reduce}:{stage:number;reduce:boolean}){
  const {system}=useFigureMotion();
  return <Pivot key={stage} task={stage===2?throughOutside:throughContact} reduce={reduce||system} run={stage===1} example/>;
}
export default function PivotPicture({task}:{task:CircleTangent}){
  return <MovingFigure className="pivot-picture">
    {reduced=><Pivot task={task} reduce={reduced}/>}
  </MovingFigure>;
}
