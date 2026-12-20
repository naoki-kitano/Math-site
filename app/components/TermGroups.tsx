"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,gold,teal,grid} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
export type TermGroupTask=
 | {mode:"collect";terms:[string,string,string,string]}
 | {mode:"product";terms:[string,string,string,string]}
 | {mode:"distribute";copies:number;constant:number};

function Reorder({task,t}:{task:Exclude<TermGroupTask,{mode:"distribute"}>;t:number}){
  const {terms}=task,product=task.mode==="product";
  const p=phase(t,.08,.63),arc=Math.sin(Math.PI*p)*44,finish=phase(t,.65,.8);
  const slide=phase(t,.21,.5);
  const shades=product?[gold,teal]:[teal,gold];
  return <svg viewBox="0 0 356 172" role="img" data-time={t}
    aria-label={product?"積の順序を入れ替え、3 と負の 2、x と x を掛けます。":"符号ごと項の順序を入れ替え、2x と 4x、5 と負の 3 をまとめます。"}>
    {shades.map((stroke,i)=><rect key={i} data-shade={i} opacity={finish} x={6+180*i} y="45"
      width="164" height="46" rx="7" stroke={stroke} strokeWidth="2" fill="none"/>)}
    {terms.map((tex,i)=>{
      const j=i===1?1:i===2?-1:0;
      return <g key={i} data-term={i}>
        <Label x={46+88*(i+j*slide)} y={68+j*arc} tex={tex} width={78} height={42} color={shades[i%2]}/>
      </g>;
    })}
    {product&&[90,178,266].map(x=><Label key={x} x={x} y={68} width={30} tex={"\\cdot"} color={ink}/>)}
    <g opacity={phase(t,.77,.89)}>
      <Label x={178} y={135} width={264} height={55} tex={product
        ?`\\textcolor{${gold}}{-6}\\textcolor{${teal}}{x^2}`
        :`\\textcolor{${teal}}{6x}\\textcolor{${gold}}{+2}`} color={ink}/>
    </g>
  </svg>;
}

function Distribute({copies,constant,t}:{copies:number;constant:number;t:number}){
  const split=phase(t,.35,.75);
  return <svg viewBox="0 0 356 215" role="img" data-time={t}
    aria-label={`x と ${constant} の組を ${copies} 組並べます。x は ${copies} 個、${constant} も ${copies} 個です。`}>
    {Array.from({length:copies},(_,i)=>{
      const y=26+46*i;
      return <g data-copy={i} key={i} opacity={phase(t,.1*i,.1*i+.1)}>
        <rect x="113" y={y-19} width="130" height="38" rx="6" opacity={1-split} stroke={grid} fill="none" strokeWidth="2"/>
        <Label x={150-62*split} y={y} width={48} tex="x" color={teal}/>
        <Label x={206+62*split} y={y} width={62} tex={String(constant)} color={gold}/>
      </g>;
    })}
    <g opacity={phase(t,.74,.85)}>
      <path d="M21 146H155" stroke={teal} strokeWidth="2"/>
      <path d="M186 146H350" stroke={gold} strokeWidth="2"/>
      <Label x={88} y={179} width={160} tex={`${copies}\\times x=${copies}x`} color={teal}/>
      <Label x={267} y={179} width={176} tex={`${copies}\\times(${constant})=${copies*constant}`} color={gold}/>
    </g>
  </svg>;
}

function Scene({task,reduced}:{task:TermGroupTask;reduced:boolean}){
  const t=useSweep(reduced,3600);
  if(task.mode==="distribute")return <Distribute {...task} t={t}/>;
  return <Reorder task={task} t={t}/>;
}
export default function TermGroups({task}:{task:TermGroupTask}){
  return <MovingFigure className="term-groups">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
