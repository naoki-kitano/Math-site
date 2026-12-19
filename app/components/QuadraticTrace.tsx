"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";

type Curve={a:number;h:number;k:number};
export type TraceTask=Curve&({mode:"plot"|"bound"}|{mode:"interval";left:number;right:number});
const axis="#90a5b9",ink="#183452",teal="#176c82",gold="#97590d";

// The tangents through the endpoints of this quadratic meet at the
// horizontal midpoint. This keeps every intermediate arc on the graph.
function plane(task:Curve,X:(x:number)=>number,Y:(y:number)=>number){
  const {a,h,k}=task;
  const f=(x:number)=>a*(x-h)**2+k;
  function arc(p:number,q:number){
    const b=a*(p-h)*(q-h)+k;
    return `M${X(p)} ${Y(f(p))} Q${X((p+q)/2)} ${Y(b)} ${X(q)} ${Y(f(q))}`;
  }
  return {f,arc};
}

function Branches({task,t}:{task:Curve&{mode:"plot"|"bound"};t:number}){
  const {a,h,k}=task,below=a>0;
  const ox=h<0?290:65,oy=below?45:172;
  const X=(x:number)=>ox+59*x,Y=(y:number)=>oy-32*y;
  const {f,arc}=plane(task,X,Y);
  const plot=task.mode==="plot",side=h<0?1:-1;
  const reach=Math.sqrt(Math.abs(((below?1:-1)-k)/a));
  const distance=Math.min(1,t/.63);
  const spread=plot?distance+(reach-1)*Math.max(0,(t-.67)/.33):reach;
  const y=Y(k+a*distance**2);
  // Continue the range beyond the sample height, leaving the two
  // comparison points and the axis label in view.
  const end=y+(Y(below?1:-1)-y)*Math.max(0,(t-.67)/.33);
  const label=plot?
    "頂点の両側で軸から等しい距離にある二点を取り、三点を通る放物線を描く。": "同じ高さの二点から縦軸へたどり、頂点の高さを端とする値域を読む。";
  return <svg viewBox="0 0 360 219" role="img" aria-label={label} data-time={t}>
    <path d={`M13 ${oy}H345M${ox} 10V207`} fill="none" stroke={axis} strokeWidth="1.5"/>
    <Label x={338} y={oy+20} tex="x" color={ink}/>
    <Label x={ox-19} y={16} tex="y" color={ink}/>
    <Label x={ox+20*side} y={oy+(below?22:-21)} tex="O" color={ink}/>
    <path data-axis="" d={`M${X(h)} ${below?35:13}V${below?204:182}`} strokeDasharray="5 5" strokeWidth="1.7" stroke={ink}/>
    <line x1={X(h)} x2={ox} y1={Y(k)} y2={Y(k)} stroke={teal} strokeDasharray="5 5" strokeWidth="2"/>
    <Label x={X(h)} y={oy+(below?-25:25)} color={teal} tex={String(h)}/>
    <Label x={ox+23*side} y={Y(k)} color={teal} tex={String(k)}/>
    <line data-height="" x1={X(h)-59*distance} y1={y} x2={X(h)+59*distance} y2={y} stroke={gold} strokeWidth="2"/>
    <line x1={X(h)} y1={y} x2={ox} y2={y} stroke={gold} strokeDasharray="5 4" strokeWidth="1.6"/>
    <path data-arc="" d={arc(h-spread,h+spread)} stroke={teal} strokeWidth="3.5" fill="none"/>
    {!plot&&<>
      <line data-output="" x1={ox} x2={ox} y1={Y(k)} y2={end} stroke={teal} strokeWidth="4"/>
      <circle cx={ox} cy={Y(k)} r="5" fill={teal}/>
      {t===1?<path d={`M${ox-7} ${end+(below?9:-9)}L${ox} ${end}L${ox+7} ${end+(below?9:-9)}`} fill="none" stroke={teal} strokeWidth="3"/>:
        <circle cx={ox} cy={end} r="5" fill={end===y?gold:teal}/>}
    </>}
    {plot&&distance===1&&<Label x={ox+23*side} y={Y(f(h+1))} tex={String(f(h+1))} color={gold}/>}
    {[-1,1].map(sign=>{
      const x=X(h+sign*distance);
      return <g key={sign}>
        {plot&&distance===1&&<>
          <line x1={x} x2={x} y1={oy} y2={y} stroke={gold} strokeDasharray="5 4" strokeWidth="1.6"/>
          <Label x={x} y={oy+(below?-25:25)} tex={String(h+sign)} color={gold}/>
        </>}
        <circle data-mirror={sign} cx={x} cy={y} r="5.7" fill={gold}/>
      </g>;
    })}
    <circle data-vertex="" cx={X(h)} cy={Y(k)} r="6.1" fill={teal}/>
  </svg>;
}
function Restricted({task,t}:{task:Extract<TraceTask,{mode:"interval"}>;t:number}){
  const {left,right,h}=task;
  const X=(x:number)=>50+65*x,Y=(y:number)=>183-29.5*y;
  const {f,arc}=plane(task,X,Y);
  const xs=h>left&&h<right?[left,h,right]:[left,right];
  const u=left+t*(right-left);
  const seen=xs.filter(x=>x<=u);
  const levels=[...new Set(seen.map(f))];
  return <svg viewBox="0 0 360 220" role="img" data-time={t}
    aria-label="指定された区間の上だけをたどり、両端と、区間内に頂点があればその高さも比べる。">
    <rect x={X(left)} y={10} width={X(right)-X(left)} height="173" fill="#e2f4f1"/>
    <path d="M10 183H350M50 8V201" stroke={axis} strokeWidth="1.5"/>
    <Label x={70} y={15} tex="y" color={ink}/>
    <Label x={341} y={164} tex="x" color={ink}/>
    <Label x={28} y={201} tex="O" color={ink}/>
    <path d={arc(-.16,4.16)} stroke="#96acbf" strokeWidth="2" strokeDasharray="6 5" fill="none"/>
    <path d={`M${X(h)} 16V183`} stroke={axis} strokeDasharray="4 4" strokeWidth="1.7"/>
    <line data-domain="" x1={X(left)} x2={X(right)} y1="183" y2="183" stroke={teal} strokeWidth="4"/>
    {[...new Set([...xs,h])].map(x=><Label key={x} x={X(x)} y={202} tex={String(x)} color={xs.includes(x)?teal:ink}/>)}
    {[left,right].map(x=><circle key={x} cx={X(x)} cy={183} r="4.6" fill={teal}/>)}
    {levels.map(y=><g key={y} data-level={y}>
      <line x1={50} y1={Y(y)} x2={X(Math.max(...seen.filter(x=>f(x)===y)))} y2={Y(y)} stroke={gold} strokeDasharray="5 4" strokeWidth="1.8"/>
      <Label x={23} y={Y(y)} tex={String(y)} color={gold}/>
    </g>)}
    <path data-arc="" d={arc(left,u)} fill="none" stroke={teal} strokeWidth="4"/>
    <line x1={X(u)} y1={183} x2={X(u)} y2={Y(f(u))} stroke={teal} strokeWidth="2.2"/>
    {seen.map(x=><g key={x}>
      <line x1={X(x)} x2={X(x)} y1={183} y2={Y(f(x))} stroke={teal} strokeDasharray="5 4" strokeWidth="1.7"/>
      <circle data-candidate={x} cx={X(x)} cy={Y(f(x))} r="5.5" fill={gold}/>
    </g>)}
    <circle data-cursor="" cx={X(u)} cy={Y(f(u))} r="5.8" fill={gold}/>
  </svg>;
}

function Trace({task,reduced}:{task:TraceTask;reduced:boolean}){
  const t=useSweep(reduced,task.mode==="plot"?3350:2750);
  return task.mode==="interval"?<Restricted task={task} t={t}/>:<Branches task={task} t={t}/>;
}
export default function QuadraticTrace({task}:{task:TraceTask}){
  return <MovingFigure className="quadratic-trace">{reduced=><Trace task={task} reduced={reduced}/>}</MovingFigure>;
}
