"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type OppositeAreasTask={left:-1;right:2};

function Turn({left,right,reduced}:OppositeAreasTask&{reduced:boolean}){
  const t=useSweep(reduced,3900);
  const turn=phase(t,.18,.83);
  const scale=30,ox=155,oy=120;
  const x=(v:number)=>ox+v*scale,y=(v:number)=>oy-v*scale;
  const f=(v:number)=>2*v-1;
  const center=x(.5);
  const triangle=(v:number)=>`${center},${oy} ${x(v)},${oy} ${x(v)},${y(f(v))}`;
  // Keep both signed contributions on the plot. Only a copy turns.
  return <svg viewBox="0 0 358 238" data-time={t} role="img"
    aria-label="直線は横軸と 2 分の 1 で交わります。下の三角形を交点のまわりに半回転すると上の三角形に重なります。面積が等しく、定積分では符号が逆です。">
    <path d="M38 120H318M155 11V228" stroke="#718398" strokeWidth="1.5"/>
    <path d="M125 210H155M155 30H166M190 30H215" stroke="#718398" strokeDasharray="4 3" strokeWidth="1.5"/>
    <polygon data-source-region="" points={triangle(left)} fill={gold} fillOpacity=".17" stroke={gold} strokeWidth="2"/>
    <polygon data-target-region="" points={triangle(right)} fill={teal} fillOpacity=".21" stroke={teal} strokeWidth="2.5"/>
    <line x1={x(left-.12)} y1={y(f(left-.12))} x2={x(right+.12)} y2={y(f(right+.12))} stroke={ink} strokeWidth="2.6"/>
    <path d="M100 168H132" stroke={gold} strokeWidth="1.7"/>
    <path d="M208 72H240" stroke={teal} strokeWidth="1.7"/>
    <polygon data-rotated="" points={triangle(left)} transform={`rotate(${180*turn} ${center} ${oy})`}
      fill={gold} fillOpacity=".12" stroke={gold} strokeWidth="3" strokeDasharray="7 4"/>
    <circle data-pivot="" cx={center} cy={oy} r="4.7" fill={ink} stroke="white" strokeWidth="1.4"/>
    <Label x={332} y={120} tex="x" width={30}/>
    <Label x={136} y={15} tex="y" width={30}/>
    <Label x={287} y={28} tex="y=2x-1" width={120}/>
    <Label x={125} y={102} width={42} tex={String(left)}/>
    <Label x={219} y={140} width={30} tex={String(right)}/>
    <Label x={183} y={150} width={30} height={46} tex="\frac12"/>
    <Label x={178} y={30} width={32} tex={String(f(right))}/>
    <Label x={181} y={210} width={48} tex={String(f(left))}/>
    <Label x={76} y={168} color={gold} width={32} tex="-"/>
    <Label x={264} y={72} color={teal} width={32} tex="+"/>
  </svg>;
}

export default function OppositeAreas({task}:{task:OppositeAreasTask}){
  return <MovingFigure className="opposite-areas">{reduced=><Turn {...task} reduced={reduced}/>}</MovingFigure>;
}
