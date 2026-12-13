"use client";
import {planeDistanceFrame,type PlaneDistance} from "../lib/plane-distance";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#183958",gold="#92560b",teal="#007666";
const pair=(list:number[][])=>list.map(v=>v.join(",")).join(" ");

function Projection({task,reduced}:{task:PlaneDistance;reduced:boolean}){
  const t=useSweep(reduced,task.q?3100:1950);
  const {foot:h,point:p,target:q,tip,mark,floor,across,along,turn,height,base,total}=planeDistanceFrame(task,t);
  const {p:[x,y]}=task;
  const description=q
    ?"平面を横から見ると、垂線 PH と平面上の HQ が直角をはさみ、PQ が斜辺になる。"
    :"点 P は平面の下にある。横と奥の座標を保って上へ進むと、平面上の H に着く。";
  const root=Math.sqrt(total);
  const outset=14*(1-turn);
  const length=Number.isInteger(root)?String(root):"\\sqrt{"+total+"}";
  return <svg viewBox="0 0 320 214" data-time={t} role="img" aria-label={description}>
    <g opacity={1-turn}>
      <polygon points={pair(floor)} fill="#e5eef5" stroke="#889fb6" strokeWidth={1.6}/>
      <polyline points={pair(across)} stroke="#a2b7ca" strokeWidth={1.5} fill="none"/>
    </g>
    <polyline data-plane="" points={pair(along)} stroke="#788fa6" strokeWidth="1.7"/>
    <line x1={57} y1={49} x2={floor[3][0]} y2={floor[3][1]} stroke="#788fa6" strokeWidth="1.4"/>
    <Label tex="z=0" x={41} y={36} width={76} color={ink}/>
    {q&&<>
      <polygon points={pair([h,p,q])} fill="#007666" fillOpacity=".075"/>
      <line x1={h[0]} y1={h[1]} x2={q[0]} y2={q[1]} stroke={gold} strokeWidth="3.5"/>
      <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={ink} strokeWidth="3.5"/>
      <circle data-q="" cx={q[0]} cy={q[1]} r="4" fill={gold}/>
      <Label x={q[0]+18} y={q[1]-15-outset} tex="Q" width={30} color={gold}/>
      <Label x={(h[0]+q[0])/2} y={(h[1]+q[1])/2-17-outset} tex={String(base)} color={gold}/>
      {turn===1&&<Label x={(p[0]+q[0])/2+30} y={(p[1]+q[1])/2+17} tex={length} color={ink} width={68}/>}
    </>}
    <line x1={p[0]} y1={p[1]} x2={h[0]} y2={h[1]} stroke={ink} strokeDasharray="4 4" strokeWidth={2}/>
    <line data-normal="" x1={p[0]} y1={p[1]} x2={h[0]} y2={q?h[1]:tip[1]} stroke={teal} strokeWidth={3.5}/>
    <circle data-p="" cx={p[0]} cy={p[1]} r={4.8} fill={ink}/>
    <Label x={q?p[0]-15:p[0]} y={p[1]+(q?12:21)} width={q?26:176} tex={q?"P":"P("+task.p+")"}/>
    {!q&&t<1&&<circle data-climbing="" cx={tip[0]} cy={tip[1]} r="4" fill={teal}/>}
    {(q||t===1)&&<>
      <polyline points={pair(mark)} stroke={ink} fill="none" strokeWidth="1.8"/>
      <circle data-h="" cx={h[0]} cy={h[1]} r={4.5} fill={teal}/>
      {!q&&<line x1={h[0]+21} y1={39} x2={h[0]+3} y2={h[1]-5} stroke="#788fa6" strokeWidth="1.4"/>}
      <Label x={q?h[0]-14:h[0]+26} y={q?h[1]-17-outset:24} width={q?26:142} tex={q?"H":`H(${x},${y},0)`} color={teal}/>
      <Label x={h[0]+(q?-20:23)} y={(p[1]+h[1])/2} tex={String(height)} width={30} color={teal}/>
    </>}
  </svg>;
}

export default function PlaneDistancePicture({task}:{task:PlaneDistance}){
  return <MovingFigure className="plane-distance">{reduced=><Projection task={task} reduced={reduced}/>}</MovingFigure>;
}
