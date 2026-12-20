"use client";
import {Arrow,ink,teal,gold,type Point} from "./BCOperationDrawing";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {ellipseTraceModel,polarPointModel,traceModel,type EllipseTrace,type PolarTask,type TraceTask} from "../content/parametric-constructions";
export type {TraceTask};

const guide="#7892ac";

function Plot({task,t}:{task:Exclude<TraceTask,EllipseTrace|PolarTask>;t:number}){
  const line=task.mode==="line",{at,from,current}=traceModel(task);
  const cx=line?121:72,cy=line?78:177,u=line?14:25;
  const map=(h:number):Point=>{const [x,y]=at(h);return [cx+u*x,cy-u*y];};
  const trace=(a:number,b:number)=>Array.from({length:65},(_,i)=>map(a+(b-a)*i/64)).join(" ");
  const h=current(phase(t,.07,.82)),p=map(h),edge=line?2.75:2.8;
  const rail=(s:number)=>(line?185:72)+s*(line?42:94);
  const end=phase(t,.83,.92);
  return <svg viewBox="0 0 356 250" role="img" data-time={t}
    aria-label={line
      ?"下の数直線の t と上の点が連動します。t が −3 なら（0，−7）、2 なら（5，3）。直線は両側へ続きます。"
      :"下の数直線で t を0から増やすと、点は（0，3）から放物線の上側を進みます。t が2で（4，5）。下の点線は t が負のため通りません。"}>
    <path d={`M20 ${cy}H310M${cx} 194V28`} stroke={guide} fill="none" strokeWidth="1.5"/>
    <Label x={333} y={cy} tex="x" color={ink}/>
    <Label x={cx} y={13} tex="y" color={ink}/>
    <Label x={cx-20} y={cy+17} tex="O" color={ink}/>
    <polyline data-route="" points={trace(line?-3.65:0,edge)} fill="none" stroke={teal} strokeWidth="2"/>
    {line?<g>
      <Arrow a={map(-3)} b={map(-3.65)}/>
      <Label x={92} y={176} tex="-7" color={teal} width={56}/>
      <circle cx={cx} cy={176} r="4" fill={teal}/>
    </g>:<g>
      <polyline data-excluded="" points={trace(-edge,0)} stroke={guide} strokeDasharray="5 4" strokeWidth="2.2" fill="none"/>
      <Label x={49} y={102} tex="3" color={teal}/>
      <Label x={205} y={125} tex="t&lt;0" color={ink} width={82}/>
      <circle cx={cx} cy={102} r="4.5" fill={teal}/>
    </g>}
    <Arrow a={map(line?2:edge-.25)} b={map(edge)}/>
    <polyline data-visited="" points={trace(from,h)} stroke={teal} strokeWidth="3.5" fill="none"/>
    <circle data-pos="" cx={p[0]} cy={p[1]} r="5" fill={gold}/>
    <g opacity={end}>
      <Label x={line?251:162} y={line?37:22} tex={line?"(5,3)":"(4,5)"} color={gold} width={94}/>
    </g>
    <line x1={line?31:72} y1={211} x2={312} y2={211} stroke={ink} strokeWidth="1.7"/>
    {line&&<Arrow a={[56,211]} b={[31,211]} color={ink}/>}
    <Arrow a={[289,211]} b={[312,211]} color={ink}/>
    <Label x={334} y={211} tex="t" color={ink}/>
    {(line?[-3,0,2]:[0,2]).map(z=><g key={z}>
      <path d={`M${rail(z)} 206v10`} stroke={ink} strokeWidth="1.8"/>
      <Label x={rail(z)} y={234} tex={String(z)} color={ink}/>
    </g>)}
    {!line&&<circle cx={rail(0)} cy={211} r="4" fill={ink}/>}
    <circle data-input="" cx={rail(h)} cy={211} r="5" fill={gold}/>
  </svg>;
}

function DirectionTip({angle,point,dx,dy,color=teal}:{angle:number;point:Point;dx:number;dy:number;color?:string}){
  const [x,y]=point,length=Math.hypot(dx,dy);
  const side=(s:number)=>[x-(14*dx+s*7*dy)/length,y-(14*dy-s*7*dx)/length];
  return <polygon data-direction={angle} points={[[x,y],side(1),side(-1)].join(" ")} fill={color}/>;
}

function EllipsePath({task,t}:{task:EllipseTrace;t:number}){
  const {at,includes,limit}=ellipseTraceModel(task),u=22,cx=175,cy=101;
  const k=phase(t,.06,.92),angle=limit*k;
  const point=(h:number):Point=>{const [x,y]=at(h);return [cx+u*x,cy-u*y];};
  const rail=(h:number)=>43+128*h/Math.PI;
  const trace=(a:number,b:number)=>Array.from({length:121},(_,i)=>point(a+(b-a)*i/120)).join(" ");
  const p=point(angle),ends=includes(limit);
  return <svg viewBox="0 0 356 264" role="img" data-time={t}
    aria-label={task.half
      ?"t が0からπまで増えると、点は右端から上半分を通って左端に着きます。左右の端をともに含みます。"
      :"t が0から2πに近づくと点は右端から反時計回りに一周します。右端は t が0のときに含まれます。"}>
    <path d="M19 101H308M175 188V26" fill="none" stroke={guide} strokeWidth="1.5"/>
    <Label x={332} y={cy} tex="x" color={ink}/>
    <Label x={192} y={14} tex="y" color={ink}/>
    <Label x={156} y={cy+20} tex="O" color={ink}/>
    <Label x={65} y={cy+19} tex="-4" color={ink}/>
    <Label x={282} y={cy+19} tex="4" color={ink}/>
    <Label x={153} y={23} tex="3" color={ink}/>
    {!task.half&&<Label x={151} y={181} tex="-3" color={ink}/>}
    <polyline data-allowed="" points={trace(0,limit)} stroke={guide} strokeWidth="1.8" fill="none"/>
    {task.half&&<polyline data-excluded="" points={trace(Math.PI,2*Math.PI)} stroke={guide} strokeDasharray="5 5" strokeWidth="1.8" fill="none"/>}
    <polyline data-arc="" points={trace(0,angle)} stroke={teal} strokeWidth="2.9" fill="none"/>
    {[Math.PI/4,Math.PI*1.25].filter(h=>angle>=h).map(h=>
      <DirectionTip key={h} angle={h} point={point(h)} dx={-4*Math.sin(h)} dy={-3*Math.cos(h)}/>
    )}
    <circle cx={point(0)[0]} cy={cy} r="4.5" fill={teal}/>
    {includes(angle)&&<circle data-pos="" cx={p[0]} cy={p[1]} r="5" fill={gold}/>}
    <path d="M31 210H313M107 205v10M171 205v10M299 205v10" stroke={guide} strokeWidth="1.8" fill="none"/>
    <line data-domain="" x1={43} y1={210} x2={rail(limit)} y2={210} stroke={teal} strokeWidth="3.2"/>
    <circle cx={43} cy={210} r="4.5" fill={teal}/>
    {includes(angle)&&<circle data-input="" cx={rail(angle)} cy={210} r="5" fill={gold}/>}
    <circle data-end="" cx={rail(limit)} cy={210} r="4.7" stroke={teal} strokeWidth="2.1" fill={ends?(k===1?gold:teal):"white"}/>
    <Label x={334} y={210} tex="t" color={ink}/>
    <Label x={43} y={237} tex="0" color={ink}/>
    <Label x={107} y={238} height={48} tex={"\\frac{\\pi}{2}"} color={ink}/>
    <Label x={171} y={237} tex={"\\pi"} color={ink}/>
    <Label x={299} y={237} tex={"2\\pi"} color={ink}/>
  </svg>;
}

function PolarGrid({cx,cy}:{cx:number;cy:number}){
  return <>
    <path d={`M19 ${cy}H310M${cx} 207V29`} fill="none" stroke={guide} strokeWidth="1.5"/>
    <Label x={332} y={cy} tex="x" color={ink}/>
    <Label x={cx} y={14} tex="y" color={ink}/>
    <Label x={cx-20} y={cy+21} tex="O" color={ink}/>
  </>;
}

function PolarPoint({task,t}:{task:PolarTask;t:number}){
  const forward=task.mode==="projection",{at,radius,end}=polarPointModel(task);
  const cx=forward?100:178,cy=164,u=forward?23:38;
  const k=phase(t,.05,forward ? .55 : .8),labels=phase(t,.81,.90);
  const [x,y]=at(k),px=cx+u*x,py=cy-u*y;
  const r=forward?29:radius*u,h=k*end;
  const arc=`M${cx+r} ${cy}A${r} ${r} 0 0 0 ${cx+r*Math.cos(h)} ${cy-r*Math.sin(h)}`;
  const foot=phase(t,.55,.8);
  return <svg viewBox="0 0 356 226" role="img" data-time={t}
    aria-label={forward
      ?"長さ6の線分を正の横軸から60度回します。先端から横軸に垂線を下ろすと、横が3、縦が3かけるルート3です。"
      :"原点を中心に長さ3の線分を正の横軸から反時計回りに半回転させると、点（−3，0）に着きます。"}>
    <PolarGrid cx={cx} cy={cy}/>
    <path d={arc} stroke={forward?ink:gold} strokeWidth="2.8" fill="none"/>
    <line data-ray="" x1={cx} y1={cy} x2={px} y2={py} stroke={ink} strokeWidth="2.8"/>
    {forward?<g>
      <line data-height="" x1={px} y1={py} x2={px} y2={py+(cy-py)*foot} stroke={gold} strokeWidth="3.2"/>
      <line data-base="" x1={cx} y1={cy} x2={cx+(px-cx)*foot} y2={cy} stroke={teal} strokeWidth="3.2"/>
      <g opacity={labels}>
        <path d={`M${px-10} ${cy}v-10h10`} fill="none" stroke={ink} strokeWidth="1.7"/>
        <Label x={118} y={81} tex="6" color={ink}/>
        <Label x={146} y={138} tex={"\\frac{\\pi}{3}"} height={46} color={ink}/>
        <Label x={134} y={186} tex="3" color={teal}/>
        <Label x={214} y={102} tex={"3\\sqrt3"} width={78} color={gold}/>
      </g>
    </g>:<g>
      <circle cx={cx-radius*u} cy={cy} r="5.5" stroke={ink} strokeWidth="2" fill="white"/>
      <Label x={63} y={194} tex="(-3,0)" width={100} color={ink}/>
      <g opacity={labels}>
        <Label x={119} y={143} tex="3" color={ink}/>
        <Label x={222} y={88} tex={"\\pi"} color={gold}/>
      </g>
      {k>=.75&&<DirectionTip angle={.75*Math.PI} point={[cx-r/Math.SQRT2,cy-r/Math.SQRT2]} dx={-1} dy={1} color={gold}/>}
    </g>}
    <circle data-polar="" cx={px} cy={py} fill={teal} r="5"/>
  </svg>;
}

function Scene({task,reduced}:{task:TraceTask;reduced:boolean}){
  const t=useSweep(reduced,3800);
  if(task.mode==="ellipse")return <EllipsePath t={t} task={task}/>;
  if(task.mode==="projection"||task.mode==="bearing")return <PolarPoint t={t} task={task}/>;
  return <Plot t={t} task={task}/>;
}
export default function ParametricSteps({task}:{task:TraceTask}){
  return <MovingFigure className="parametric-steps">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
