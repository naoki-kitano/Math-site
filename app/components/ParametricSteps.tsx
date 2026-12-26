"use client";
import {Arrow,ink,teal,gold,type Point} from "./BCOperationDrawing";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {ellipseTraceModel,polarLocus,polarPointModel,traceModel,onParabola,type BoundedTrace,type EquationTask,type EllipseTrace,type PolarTask,type TraceTask} from "../content/parametric-constructions";
export type {TraceTask};

const guide="#7892ac";

function Plot({task,t}:{task:Extract<TraceTask,{mode:"line"|"range"}>;t:number}){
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

function PolarLocus({task,t}:{task:EquationTask;t:number}){
  const line=task.mode==="abscissa",k=phase(t,.07,.84);
  const unit=line?28:27,cx=line?116:92,cy=115;
  const xy=([x,y]:Point):Point=>[cx+unit*x,cy-unit*y];
  const {point,angle}=polarLocus(task,k),p=xy(point);
  const a=xy([6,0]),place=phase(t,.85,.92),l=22;
  const arcEnd=[cx+l*Math.cos(angle),cy-l*Math.sin(angle)];
  const trace=Array.from({length:121},(_,j)=>xy(polarLocus(task,j*k/120).point)).join(" ");
  // Unit directions at P, towards O and A. O and A are the two cases
  // in which the feet meet a diameter endpoint.
  const left=Math.hypot(cx-p[0],cy-p[1]),right=Math.hypot(a[0]-p[0],cy-p[1]);
  const size=Math.min(11,.46*left,.46*right);
  const corner=(i:number,j:number):Point=>[
    p[0]+size*(i*(cx-p[0])/left+j*(a[0]-p[0])/right),
    p[1]+size*(i*(cy-p[1])/left+j*(cy-p[1])/right)
  ];
  return <svg viewBox="0 0 356 230" role="img" data-time={t}
    aria-label={line
      ?"点が上下に動いて角度と距離が変わっても、横の成分は3。点は縦の直線上を動きます。"
      :"点 A（6，0）から回転する半直線に垂線を下ろします。足 P は線分 OA を直径とする円を一周します。"}>
    <PolarGrid cx={cx} cy={cy}/>
    {line?<g>
      <line x1={p[0]} x2={p[0]} y1={14} y2={214} stroke={teal} strokeWidth="2.6"/>
      <line data-span="" x1={cx} y1={cy} x2={p[0]} y2={cy} stroke={teal} strokeWidth="3.2"/>
      <Label x={158} y={137} tex="3" color={teal}/>
      <Label x={258} y={67} tex="x=3" width={87} color={teal}/>
    </g>:<g>
      <circle data-rim="" cx={cx+3*unit} cy={cy} r={3*unit} stroke={guide} strokeWidth="1.8" fill="none"/>
      <line x1={cx} y1={cy} x2={a[0]} y2={cy} stroke={ink} strokeWidth="2.2"/>
      <polyline data-locus="" points={trace} fill="none" stroke={teal} strokeWidth="2.6"/>
      <line data-drop="" x1={a[0]} y1={cy} x2={p[0]} y2={p[1]} stroke={gold} strokeWidth="2.8"/>
      {size>3&&<polyline data-right-mark="" points={[corner(1,0),corner(1,1),corner(0,1)].join(" ")} stroke={ink} strokeWidth="1.7" fill="none"/>}
      <circle cx={a[0]} cy={cy} r="4.5" fill={ink}/>
      <circle cx={cx+3*unit} cy={cy} r="3.6" fill={ink}/>
      <Label x={278} y={cy+20} tex="A" color={ink}/>
      <Label x={cx+3*unit} y={cy+21} tex="3" color={ink}/>
    </g>}
    <line data-ray="" x1={cx} y1={cy} x2={p[0]} y2={p[1]} stroke={ink} strokeWidth="2.7"/>
    <path d={`M${cx+l} ${cy}A${l} ${l} 0 0 ${angle<0?1:0} ${arcEnd}`} fill="none" stroke={ink} strokeWidth="2" opacity={place}/>
    <g opacity={place}>
      <Label x={cx+49} y={cy-20} tex={"\\theta"} color={ink}/>
      <Label x={line?cx+20:161} y={line?59:73} tex="r" color={ink}/>
      <Label x={line?223:173} y={line?22:14} tex="P" color={teal}/>
    </g>
    <circle cx={cx} cy={cy} r="3.8" fill={ink}/>
    <circle data-polar="" cx={p[0]} cy={p[1]} r="4.9" fill={teal}/>
  </svg>;
}

function TracedInterval({task,t}:{task:BoundedTrace;t:number}){
  const {low,high,shift,includeLow}=task;
  const left=48,origin=131,scale=29;
  const min=Math.min(0,low+shift),max=Math.max(0,high+shift);
  const y=(v:number)=>54+139*(max-v)/(max-min);
  const at=(u:number):Point=>[origin+scale*u*u,y(u+shift)];
  // With a linear parameter the exact quadratic control point has
  // abscissa a*b. The dashed arc gives way to the trace of the allowed t.
  const arc=(a:number,b:number)=>
    `M${at(a).join(" ")} Q${origin+scale*a*b} ${y((a+b)/2+shift)} ${at(b).join(" ")}`;
  const progress=phase(t,.06,.92);
  const cursor=low+(high-low)*progress;
  const [cx,cy]=at(cursor);
  const active=progress>0&&progress<1;
  const gap=Math.min(y(low+shift)-cy,cy-y(high+shift));
  const spoken=`左の t と右の点の高さを対応させる。点 (${onParabola(task,includeLow?low:high)}) は通り、点 (${onParabola(task,includeLow?high:low)}) は通らない。`;
  return <svg viewBox="0 0 340 230" role="img" aria-label={spoken} data-time={t}>
    <path d={`M${left} 30V213 M${origin} 30V213 M99 ${y(0)}H311`} fill="none" stroke={guide} strokeWidth="1.4"/>
    <Label x={left} y={15} tex="t" color={ink}/>
    <Label x={origin} y={15} tex="y" color={ink}/>
    <Label x={325} y={y(0)} width={28} tex="x" color={ink}/>
    <path data-range="" d={arc(low,high)} fill="none" stroke={guide} strokeDasharray="5 4" strokeWidth="1.7"/>
    <line data-domain="" x1={left} x2={left} y1={y(low+shift)} y2={y(high+shift)} stroke={teal} strokeWidth="4"/>
    <path data-traced="" d={arc(low,cursor)} fill="none" stroke={teal} strokeWidth="3.4"/>
    {active&&<g>
      <line data-follow="" opacity={Math.min(1,Math.max(0,(gap-14)/8))} x1={left} x2={cx} y1={cy} y2={cy} stroke={gold} strokeWidth="2" strokeDasharray="5 3"/>
      {[left,cx].map(x=><circle key={x} cx={x} cy={cy} r="5" fill={gold} stroke="white" strokeWidth="1"/>)}
    </g>}
    {[low,high].map((u,i)=>{
      const [x,v]=onParabola(task,u),[px,py]=at(u);
      const included=i===0?includeLow:!includeLow;
      const toSide=px+54+42<340;
      return <g key={u} data-limit={u}>
        <path d={`M${left+8} ${py}H77 M118 ${py}H${px}`} fill="none" stroke={guide} strokeWidth="1.4" strokeDasharray="3 3"/>
        <Label x={20} y={py} tex={String(u)} color={teal} width={38}/>
        <Label x={97} y={py-(v===0?18:0)} tex={String(v)} color={ink} width={38}/>
        <Label x={toSide?px+54:px} y={toSide?py-(v===0?22:0):py+(i===0?22:-24)}
          tex={`(${x},${v})`} width={84} color={ink}/>
        {[left,px].map(h=><circle key={h} cx={h} cy={py} r="5.5" fill={included?teal:"white"} stroke={teal} strokeWidth="2.6"/>)}
      </g>;
    })}
  </svg>;
}

function Scene({task,reduced}:{task:TraceTask;reduced:boolean}){
  const t=useSweep(reduced,3800);
  if(task.mode==="bounded")return <TracedInterval t={t} task={task}/>;
  if(task.mode==="ellipse")return <EllipsePath t={t} task={task}/>;
  if(task.mode==="projection"||task.mode==="bearing")return <PolarPoint t={t} task={task}/>;
  if(task.mode==="abscissa"||task.mode==="diameter")return <PolarLocus t={t} task={task}/>;
  return <Plot t={t} task={task}/>;
}
export default function ParametricSteps({task}:{task:TraceTask}){
  return <MovingFigure className="parametric-steps">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
