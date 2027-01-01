"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
import {plane} from "../lib/quadratic-plot";

export type ModelTask=
  | {mode:"intersect";touch:boolean}
  | {mode:"perimeter"|"area";half:number}
  | {mode:"height";start:number;peakTime:number;end:number};

const ink="#183452",first="#176c82",second="#936114",guide="#92a7b9";
function Compare({touch,t}:{touch:boolean;t:number}){
  const ox=touch?192:180,oy=178;
  const X=(x:number)=>ox+(touch?89:62)*x,Y=(y:number)=>oy-(touch?19:28)*y;
  const left=touch?-1.85:-2.38,right=touch?1.68:2.38;
  const xs=touch?[-1]:[-2,1];
  const {f,arc}=plane({a:touch?2:1,h:0,k:touch?1:0},X,Y);
  const lower=plane({a:1,h:1,k:-1},X,Y);
  const g=touch?lower.f:(x:number)=>2-x;
  const x=left+t*(right-left);
  return <svg data-time={t} viewBox="0 0 360 226" role="img"
    aria-label={touch?"二つの放物線は横座標 −1 で高さが 3 にそろい、接する。":"放物線と直線が同じ高さになる点は (−2,4) と (1,1)。"}>
    <path stroke={guide} strokeWidth="1.6" d={`M12 ${oy}H348M${ox} 9V217`}/>
    <Label x={337} y={oy-20} tex="x" color={ink}/>
    <Label x={ox+19} y={16} tex="y" color={ink}/>
    <Label x={ox-20} y={oy+21} tex="O" color={ink}/>
    <path data-first="" d={arc(left,right)} stroke={first} strokeWidth="3.8" fill="none"/>
    <path data-second="" d={touch?lower.arc(left,right):`M${X(left)} ${Y(g(left))}L${X(right)} ${Y(g(right))}`}
      stroke={second} strokeWidth="3.8" strokeDasharray="10 5" fill="none"/>
    {t<1&&<>
      <line x1={X(x)} x2={X(x)} y1={oy} y2={Y(Math.max(f(x),g(x)))} stroke={guide} strokeDasharray="3 4" strokeWidth="1.6"/>
      <line data-gap="" x1={X(x)} x2={X(x)} y1={Y(f(x))} y2={Y(g(x))} stroke={ink} strokeWidth="2.8"/>
      <circle cx={X(x)} cy={Y(f(x))} r="6.3" fill={first}/>
      <circle cx={X(x)} cy={Y(g(x))} r="6.3" fill={second}/>
    </>}
    {xs.map(root=><g key={root} opacity={x>=root?1:0}>
      <path d={`M${ox} ${Y(f(root))}H${X(root)}V${oy}`} fill="none" stroke={guide} strokeWidth="1.9" strokeDasharray="5 3"/>
      <circle data-shared={root} cx={X(root)} cy={Y(f(root))} r="6.8" fill={ink} stroke="#fff" strokeWidth="1.7"/>
      <Label x={X(root)} y={oy+24} tex={String(root)} color={ink}/>
      <Label x={ox+(root<0?20:-20)} y={Y(f(root))} tex={String(f(root))} color={ink}/>
    </g>)}
  </svg>;
}

function Rectangle({half,t}:{half:number;t:number}){
  const unit=196/half,w=unit*(3+(half-6)*t),h=196-w;
  const x=154-w/2,y=90-h/2;
  return <svg data-time={t} viewBox="0 0 360 238" role="img" aria-label={`横が伸びると縦が同じ長さだけ縮む。二辺をつなぐと常に ${half} センチ。`}>
    <rect data-area="" x={x} y={y} width={w} height={h} fill="#e5f4f3"/>
    <path stroke={first} strokeWidth="4" d={`M${x} ${y}h${w}M${x} ${y+h}h${w}`}/>
    <path stroke={second} strokeWidth="4" d={`M${x} ${y}v${h}M${x+w} ${y}v${h}`}/>
    <Label x={154} y={y+h+21} tex="x" color={first}/>
    <Label x={x+w+48} y={90} tex={`${half}-x`} width={85} color={second}/>
    <line data-width="" x1="56" x2={56+w} y1="218" y2="218" strokeWidth="7" stroke={first}/>
    <line data-height="" x1={56+w} x2="252" y1="218" y2="218" strokeWidth="7" stroke={second}/>
    <path d={`M${56+w} 210v16`} stroke={ink} strokeWidth="2.6"/>
    <Label x={279} y={218} tex={String(half)} color={ink}/>
  </svg>;
}

function Peak({task,t}:{task:Exclude<ModelTask,{mode:"intersect"}>;t:number}){
  const time=task.mode==="height";
  const end=time?task.end:task.half,h=time?task.peakTime:end/2,k=h*h+(time?task.start:0);
  const ox=56,oy=189;
  const X=(x:number)=>ox+252*x/end,Y=(y:number)=>oy-153*y/k;
  const {f,arc}=plane({a:-1,h,k},X,Y);
  const x=end*t;
  return <svg data-time={t} viewBox="0 0 360 232" role="img"
    aria-label={time?`${h} 秒後に高さが最大の ${k} メートルになる。`:`辺が ${h} センチのときに面積が最大の ${k} 平方センチになる。両端は除く。`}>
    <path d={`M12 ${oy}H348M${ox} 8V220`} stroke={guide} strokeWidth="1.6"/>
    <Label x={339} y={oy+21} tex={time?"t":"x"} color={ink}/>
    <Label x={ox+20} y={16} tex={time?"H":"S"} color={ink}/>
    <Label x={ox-20} y={oy+20} tex="O" color={ink}/>
    <path data-profile="" d={arc(0,end)} stroke={guide} strokeWidth="3" fill="none"/>
    <path data-partial="" d={arc(0,x)} stroke={first} strokeWidth="3.6" fill="none"/>
    {t<1&&<line data-altitude="" x1={X(x)} x2={X(x)} y1={oy} y2={Y(f(x))} stroke={second} strokeWidth="2.4"/>}
    <g opacity={x>=h?1:0}>
      <path d={`M${ox} ${Y(k)}H${X(h)}V${oy}`} stroke={guide} strokeWidth="2" strokeDasharray="5 4" fill="none"/>
      <Label x={X(h)} y={oy+21} tex={String(h)} color={second}/>
      <Label x={ox-25} y={Y(k)} tex={String(k)} color={first}/>
      <circle data-maximum="" cx={X(h)} cy={Y(k)} r="6.5" fill={first}/>
    </g>
    {t<1&&<circle data-current="" cx={X(x)} cy={Y(f(x))} r="5.8" fill={second}/>}
    {time&&<line x1={X(end)} x2={X(end)} y1={oy} y2={Y(f(end))} stroke={guide} strokeWidth="1.6" strokeDasharray="4 4"/>}
    {[0,end].map(u=><circle data-end={u} key={u} cx={X(u)} cy={Y(f(u))} r="5.8" fill={time?first:"#fff"} stroke={first} strokeWidth="3"/>)}
    <Label x={X(end)} y={oy+21} tex={String(end)} color={ink}/>
  </svg>;
}

function Model({task,reduced}:{task:ModelTask;reduced:boolean}){
  const t=useSweep(reduced,task.mode==="perimeter"?3200:4080);
  if(task.mode==="intersect")return <Compare touch={task.touch} t={t}/>;
  if(task.mode==="perimeter")return <Rectangle half={task.half} t={t}/>;
  return <Peak task={task} t={t}/>;
}

export default function QuadraticModel({task}:{task:ModelTask}){
  return <MovingFigure className="quadratic-model">{reduced=><Model task={task} reduced={reduced}/>}</MovingFigure>;
}
