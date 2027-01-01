"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold,grid} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
export type RatioTableTask={mode:"direct"|"inverse";x:number;y:number};

function Scene({task,reduced}:{task:RatioTableTask;reduced:boolean}){
  const t=useSweep(reduced,4900),{x,y}=task,inverse=task.mode==="inverse";
  const k=inverse?x*y:y/x,value=inverse?y/2:y*2;
  const drop=phase(t,.21,.51);
  const words=`x を ${x} から ${2*x} に 2 倍すると、y は ${y} から ${value} になります。${inverse?"積":"y を x で割った値"}はどちらも ${k} です。`;
  return <svg viewBox="0 0 356 273" role="img" aria-label={words} data-time={t}>
    <path d="M8 43H348M177 3V202" stroke={grid} strokeWidth="2" fill="none"/>
    {[45,133].map((col,i)=>{
      const operation=!!i&&inverse?"\\div2":"\\times2",color=i?teal:ink;
      return <g key={i}>
        <Label x={col} y={20} tex={i?"y":"x"} color={color}/>
        <Label x={col} y={78} width={73} height={45} tex={String(i?y:x)} color={color}/>
        <g data-change={i} opacity={phase(t,.21,.29)}>
          <path d={`M${col-26} 101v${44*drop}l-6 -7M${col-26} ${101+44*drop}l6 -7`} fill="none" stroke={color} strokeWidth="2.2"/>
          <Label x={col+9} y={121} tex={operation} width={64} height={42} color={color}/>
        </g>
        <g data-next={i} opacity={phase(t,.5,.6)}>
          <Label x={col} y={173} width={76} height={45} tex={String(i?value:2*x)} color={color}/>
        </g>
      </g>;
    })}
    <Label x={265} y={20} width={154} height={39} tex={inverse?"xy":"y\\div x"} color={gold}/>
    {[x,2*x].map((a,i)=>{
      const b=i?value:y;
      const expression=inverse?`${a}\\times${b}=${k}`:`\\dfrac{${b}}{${a}}=${k}`;
      return <g key={a} data-constant={i} opacity={i?phase(t,.58,.72):phase(t,.05,.18)}>
        <Label x={266} y={i?173:78} width={176} height={68} tex={expression} color={gold}/>
      </g>;
    })}
    <g data-law="" opacity={phase(t,.76,.89)}>
      <Label x={178} y={236} width={332} height={71} color={ink}
        tex={inverse?`y=\\dfrac{\\textcolor{${gold}}{${k}}}{x}\\quad(x\\ne 0)`:`y=\\textcolor{${gold}}{${k}}x`}/>
    </g>
  </svg>;
}

export default function RatioTable({task}:{task:RatioTableTask}){
  return <MovingFigure className="ratio-table">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
