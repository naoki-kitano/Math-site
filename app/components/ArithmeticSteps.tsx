"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,gold,teal,grid} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type ArithmeticTask=
  | {mode:"groups";total:number;size:number;count:number}
  | {mode:"square";n:number}
  | {mode:"sixths"}
  | {mode:"reciprocal"};

function Groups({task,t}:{task:Extract<ArithmeticTask,{mode:"groups"}>;t:number}){
  const {total,size,count}=task;
  const left=total-size*count,perRow=total/count,margin=left/count;
  const separate=phase(t,.36,.73);
  return <svg viewBox="0 0 356 188" role="img" data-time={t}
    aria-label={`${total}個のうち${size}個ずつ${count}組を取り除きます。残りは${left}個。`}>
    {Array.from({length:count},(_,row)=><rect key={row} data-group={row} x={119+42*separate}
      y={10+43*row} width="175" height="36" rx="9" fill="#f8efdf" stroke={gold} strokeWidth="1.5"
      opacity={phase(t,.02+row*.09,.13+row*.09)}/>)}
    {Array.from({length:total},(_,i)=>{
      const col=i%perRow,removed=col>=margin;
      return <circle key={i} data-item={removed?"take":"leave"}
        cx={removed?145+41*(col-margin)+42*separate:63+41*col-30*separate}
        cy={28+43*Math.floor(i/perRow)} r="10.5" fill={removed?gold:teal}/>;
    })}
    <g opacity={phase(t,.33,.47)}>
      <Label x={244} y={162} width={218} tex={`${size}\\times ${count}=${size*count}`} color={gold}/>
    </g>
    <g opacity={phase(t,.72,.83)}>
      <Label x={54} y={162} width={100} tex={String(left)} color={teal}/>
    </g>
  </svg>;
}

function Squares({n,t}:{n:number;t:number}){
  const first=`(-${n})`,base=String(n);
  const color=(value:string)=>`\\textcolor{${teal}}{${value}}`;
  return <svg viewBox="0 0 356 174" role="img" data-time={t}
    aria-label={`上は負号も含めて二乗するので ${first} の二乗は ${n*n}。下は ${n} の二乗に負号を付けるので ${-n*n}。`}>
    {[first,base].map((atom,i)=>{
      const y=42+88*i,start=i*.42;
      const value=i===0?n*n:-n*n;
      const expanded=color(atom)+"\\times"+color(atom);
      return <g key={i} data-square={i}>
        <Label x={40} y={y} width={78} height={60} tex={(i?"-":"")+color(atom)+"^2"} color={ink}/>
        <g data-expanded="" opacity={phase(t,start+.06,start+.2)}>
          <Label x={92} y={y} width={30} tex="=" color={ink}/>
          <Label x={182} y={y} width={148} height={60} tex={i?"-("+expanded+")":expanded} color={ink}/>
        </g>
        <g data-value="" opacity={phase(t,start+.26,start+.38)}>
          <Label x={272} y={y} width={30} tex="=" color={ink}/>
          <Label x={318} y={y} width={60} height={60} tex={String(value)} color={ink}/>
        </g>
      </g>;
    })}
  </svg>;
}

function Sixths({t}:{t:number}){
  const x=61,w=40;
  const split=phase(t,.11,.39),a=phase(t,.41,.69),b=phase(t,.51,.83);
  return <svg viewBox="0 0 356 224" role="img" data-time={t}
    aria-label="同じ長さを六等分すると、三分の二は四切れ、二分の一は三切れ。つなぐと六分の七です。">
    {[4,3].map((n,row)=>{
      const y=17+66*row,color=row?gold:teal,step=row?3:2;
      return <g key={n}>
        <Label x={27} y={y+15} width={48} height={62} tex={row?"\\dfrac12":"\\dfrac23"} color={color}/>
        <rect x={x} y={y} width={6*w} height="30" stroke={grid} fill="none" strokeWidth="1.8"/>
        <rect data-numerator={n} x={x} y={y} width={n*w} height="30" fill={color}/>
        {[1,2,3,4,5].map(i=><line key={i} x1={x+i*w} x2={x+i*w} y1={y} y2={y+30}
          data-part={i} stroke={i<n?"white":grid} strokeWidth="2.5" opacity={i%step===0?1:split}/>)}
      </g>;
    })}
    <path d={`M${x} 148H${x+6*w}V178H${x}Z`} stroke={grid} strokeWidth="1.7" fill="none"/>
    {[0,1,2,3,4,5,6].map(i=>{
      const first=i<4,k=first?a:b;
      const left=x+(first?i:i-4+4*k)*w;
      return <rect key={i} data-slice={i} x={left} y={148*k+(first?17:83)*(1-k)} width={w} height="30"
        opacity={phase(k,0,.05)} fill={first?teal:gold} stroke="white" strokeWidth="1.8"/>;
    })}
    <path d={`M${x+6*w} 139V187`} stroke={ink} strokeWidth="1.8" strokeDasharray="4 3"/>
    <Label x={x+6*w} y={205} tex="1" color={ink}/>
    <g opacity={phase(t,.84,.91)}>
      <Label x={27} y={163} width={48} height={64} tex={"\\dfrac76"} color={ink}/>
    </g>
  </svg>;
}

function Reciprocal({t}:{t:number}){
  const k=phase(t,.08,.78),factor=1+1.5*k;
  return <svg viewBox="0 0 356 241" role="img" data-time={t}
    aria-label="両方を二分の五倍にすると、三分の二は三分の五に、五分の二は一になります。二つの長さの比は同じです。">
    {[2/3,2/5].map((a,i)=>{
      const y=69+103*i,color=i?gold:teal;
      return <g key={i}>
        <Label x={49} y={y-37} tex={i?"\\dfrac25":"\\dfrac23"} color={color} width={70} height={64}/>
        <Label x={172} y={y-37} tex={"\\times\\dfrac52\\;="} width={158} height={64} color={ink}/>
        <g opacity={phase(t,.77,.85)}>
          <Label x={296} y={y-37} tex={i?"1":"\\dfrac53"} color={color} width={68} height={64}/>
        </g>
        <rect data-scale={i} x="27" y={y} width={180*a*factor} height="19" fill={color}/>
        <path d={`M${27+a*180} ${y}v19`} stroke="white" strokeWidth="2" strokeDasharray="4 3"/>
      </g>;
    })}
    <path d="M207 167V203" stroke={ink} strokeWidth="1.8" strokeDasharray="4 3"/>
    <Label x={207} y={222} tex="1" color={ink}/>
  </svg>;
}

function Scene({task,reduced}:{task:ArithmeticTask;reduced:boolean}){
  const t=useSweep(reduced,3650);
  if(task.mode==="groups")return <Groups task={task} t={t}/>;
  if(task.mode==="square")return <Squares n={task.n} t={t}/>;
  if(task.mode==="sixths")return <Sixths t={t}/>;
  return <Reciprocal t={t}/>;
}
export default function ArithmeticSteps({task}:{task:ArithmeticTask}){
  return <MovingFigure className="arithmetic-steps">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
