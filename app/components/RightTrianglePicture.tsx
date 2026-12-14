"use client";
import {useSweep} from "../lib/use-figure-motion";
import {triangleAt,type TrigSides} from "../lib/trig-sides";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#193653",teal="#176c82",gold="#936114";

function Trace({task,reduced}:{task:TrigSides;reduced:boolean}){
 const scaled=task.scale!==1;
 const t=useSweep(reduced,scaled?2900:2300);
 const {x,y,dir,sin,cos,k,width,other,topX,topY}=triangleAt(task,t);
 const start=triangleAt(task,0);
 const name=task.focus==="theta"?"\\theta":task.focus;
 const opposite=task.focus==="B"?"AC":"BC";
 const label=scaled?`角 ${task.focus==="theta"?"シータ":"A"} を保ち、三辺を ${task.scale} 倍にする。向かいの辺は ${task.opposite} から ${task.opposite*task.scale}、斜辺は ${task.hypotenuse} から ${task.hypotenuse*task.scale}。`:
  `直角は C。角 ${name} の向かいの辺 ${opposite} は ${task.opposite}、隣の辺は ${task.adjacent}、斜辺 AB は ${task.hypotenuse}。`;
 const initial=!scaled||k===1,finished=k===task.scale;
 // Between the two exact sizes, mark the dilation rather than reporting
 // either endpoint's length on a moving side.
 const lengths=(value:number)=>initial?String(value):finished?`${value}\\to ${value*task.scale}`:`\\times ${task.scale}`;
 const offset=(n:number)=>initial?21:finished?20+20*n:25;
 // On a very short, steep side the two endpoint lengths need the space
 // above C. Only one side can be this steep.
 const left=finished&&cos<.51,right=finished&&sin<.51;
 const radius=Math.min(23,width*cos*.4);
 const corner=Math.min(10,width*Math.min(cos,sin)*.24);
 const progress=Math.min(1,Math.max(0,(t-.18)/.53));
 const showNames=!scaled;
 return <svg viewBox="0 0 328 189" role="img" aria-label={label} data-time={t}>
  <polygon points={`${x},${y} ${other},${y} ${topX},${topY}`} fill="#e7f4f3"/>
  {scaled&&k>1&&<line data-original="" x1={start.other} y1={y} x2={start.topX} y2={start.topY}
    stroke={teal} strokeDasharray="4 4" strokeWidth={2}/>}
  <path data-angle="" d={`M${x+dir*radius} ${y}A${radius} ${radius} 0 0 ${dir<0?1:0} ${x+dir*radius*cos} ${y-radius*sin}`}
    fill="none" stroke={teal} strokeWidth={2.3}/>
  <line data-side="adjacent" x1={x} y1={y} x2={topX} y2={topY} stroke={ink} strokeWidth={2}/>
  <line data-side="hypotenuse" x1={x} y1={y} x2={other} y2={y} stroke={gold} strokeWidth={3}/>
  <line data-side="opposite" x1={topX} y1={topY} x2={other} y2={y} stroke={scaled?teal:ink} strokeWidth={scaled?3.3:2}/>
  {!scaled&&<line data-traced="" x1={topX} y1={topY}
   x2={topX+(other-topX)*progress} y2={topY+(y-topY)*progress} stroke={teal} strokeWidth={4}/>}
  <path data-right="" d={`M${topX-dir*corner*cos} ${topY+corner*sin}l${dir*corner*sin} ${corner*cos}l${dir*corner*cos} ${-corner*sin}`}
    stroke={ink} strokeWidth={1.6} fill="none"/>
  <Label x={x-14*dir} y={y+10} tex={name} color={teal}/>
  {showNames&&<>
   <Label x={other+14*dir} y={y+10} tex={task.focus==="B"?"A":"B"} color={ink}/>
   <Label x={topX} y={topY-18} tex="C" color={ink}/>
  </>}
  <Label x={(x+other)/2} y={y+18} tex={lengths(task.hypotenuse)} width={100} color={gold}/>
  <Label x={left?43:(x+topX)/2-dir*sin*offset(sin)} y={left?topY-12:(y+topY)/2-cos*offset(sin)} tex={lengths(task.adjacent)} width={100} color={ink}/>
  <Label x={right?285:(other+topX)/2+dir*cos*offset(cos)} y={right?topY-12:(y+topY)/2-sin*offset(cos)} tex={lengths(task.opposite)} width={100} color={teal}/>
 </svg>;
}

export function DoubleTriangle({reduce}:{reduce:boolean}){
 return <figure className="moving-figure right-triangle">
  <Trace task={{opposite:3,adjacent:4,hypotenuse:5,scale:2,focus:"A"}} reduced={reduce}/>
 </figure>;
}

export default function RightTrianglePicture({task}:{task:TrigSides}){
 return <MovingFigure className="right-triangle" data-passage="right-triangle">
  {reduced=><Trace task={task} reduced={reduced}/>}
 </MovingFigure>;
}
