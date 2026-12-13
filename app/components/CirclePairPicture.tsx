"use client";
import {useMemo} from "react";
import {circleStops,circlePairFrame,circlePairNames,type TwoCircles} from "../lib/two-circles";
import {teal,amber} from "../lib/intersections";
import {useFigureMotion,useSweep} from "../lib/use-figure-motion";
import {lineEnds} from "./GraphAxes";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import type {Pair} from "../lib/point-gap";

const ink="#153553";
const at=([cx,cy]:Pair)=>({cx,cy});
const wording={
  apart:"二つの半径を向かい合わせても、先端にすき間が残る。",
  outside:"向かい合わせた二つの半径が、中心どうしの間で接点に届く。",
  cross:"二つの半径が同じ点に届く。中心を結ぶ直線の反対側にも、対称なもう一つの共有点がある。",
  within:"同じ向きに伸びる二つの半径が、同じ接点に届く。",
  inside:"小さい円のいちばん遠い点も、大きい円の内側にある。",
  concentric:"同じ中心から半径を回しても、二つの先端は重ならない。",
  same:"中心も半径も同じなので、どの向きでも半径の先端が重なる。"
};
const introText=[
  "二円を近づける。距離が半径の和になると、二円の間ですき間がなくなり、外接する。",
  "距離が半径の和を下回ると、接点が上下二つの交点に分かれる。",
  "距離が半径の差まで縮むと、二つの交点が一つに戻り、二円は内接する。",
  "距離が半径の差より小さくなると、小さい円は大きい円の内側に入り、共有点がなくなる。",
  "二円の中心を重ねても、半径が異なるので円周は重ならない。",
  "同じ中心のまま半径をそろえると、二つの円周はすべて重なる。"
];

function PairView({task,reduce,stage}:{task:TwoCircles;reduce:boolean;stage?:number}){
  const intro=stage!==undefined;
  const time=useSweep(reduce,2700);
  const {A,B,R,S,U,V,d,which,points,match}=circlePairFrame(task,time,intro);
  const labels=useMemo(()=>circlePairNames(task,intro),[task,intro]);
  const y=202;
  const mid=(A[0]+B[0])/2;
  const showLower=points?.length===2&&(intro||time===1);
  return <svg data-time={time} className={intro?"m2-geometry-svg pair-picture":undefined}
      role="img" aria-label={intro?introText[stage]:wording[which]} viewBox="0 0 340 244">
    <circle data-round="r" {...at(A)} r={R} strokeWidth="3" stroke={teal} fill="none"/>
    <circle data-round="s" {...at(B)} r={S} strokeWidth="3" stroke={amber}
        strokeDasharray={which==="same"?"5 5":undefined} fill="none"/>
    <line {...lineEnds([A,B])} stroke="#526176" strokeDasharray="4 4" strokeWidth="1.6"/>
    {showLower&&<path d={`M${A}L${points[1]}L${B}`} stroke={ink} fill="none" strokeWidth="1.3" strokeDasharray="3 4"/>}
    <line data-arm="r" {...lineEnds([A,U])} stroke={teal} strokeWidth={which==="within"||!d?6:3}/>
    <line data-arm="s" {...lineEnds([B,V])} stroke={amber} strokeWidth="3"/>
    <circle {...at(A)} r="4" fill={d?teal:ink}/>
    {d>0&&<circle {...at(B)} r="4" fill={amber}/>}
    {!match&&<circle {...at(U)} r="4" fill={teal}/>}
    <circle {...at(V)} r="4" fill={match?ink:amber}/>
    {showLower&&<circle data-mirror="" {...at(points[1])} r="4" fill={ink}/>}
    {d>0&&<path d={`M${A[0]} ${y-8}v8H${B[0]}v-8`} fill="none" strokeWidth="1.8" stroke={ink}/>}
    <Label x={mid} y={224} width={88} tex={intro&&time!==1&&stage!==5?"d":"d="+d}/>
    {time===1&&labels.map(({name,x,y},i)=><Label key={i} x={x} y={y} tex={name} width={32}
      color={name==="A"||name===String(task.r)?teal:name==="B"||name===String(task.s)?amber:ink}/>)}
  </svg>;
}
export function PairExample({stage,reduce}:{stage:number;reduce:boolean}){
  const {system}=useFigureMotion();
  return <PairView key={stage} stage={stage} task={circleStops[stage]} reduce={system||reduce}/>;
}
export default function CirclePairPicture({task}:{task:TwoCircles}){
  return <MovingFigure className="pair-picture">
    {reduced=><PairView task={task} reduce={reduced}/>}
  </MovingFigure>;
}
