"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {PolynomialDifference} from "./FunctionRoutes";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type DifferenceQuotientTask={mode:"subtract"|"reciprocal"|"chord"|"corner"|"smooth"|"powers"};

function CrossOut({x,y,width,q}:{x:number;y:number;width:number;q:number}){
  return <line data-cross="" x1={x-width/2} x2={x-width/2+q*width}
    y1={y+18} y2={y+18-36*q} stroke={teal} strokeWidth="2.6"/>;
}

function Reciprocal({t}:{t:number}){
  const q=phase(t,.17,.55),done=phase(t,.65,.9);
  return <svg viewBox="0 0 357 139" role="img" data-time={t}
    aria-label="差商の分子はマイナスhで、分母はhかけるxかけるxたすh。上下のhを約分しても負号は残ります。">
    <Label x={65} y={34} tex="-" color={gold} width={32}/>
    <Label x={91} y={34} tex="h" color={teal} width={31}/>
    <path d="M10 67H154" stroke={ink} strokeWidth="2"/>
    <Label x={25} y={101} width={38} tex="h" color={teal}/>
    <Label x={94} y={101} width={111} height={46} tex="x(x+h)"/>
    <CrossOut x={91} y={34} width={32} q={q}/>
    <CrossOut x={25} y={101} width={32} q={q}/>
    <g data-final="" opacity={done}>
      <Label x={179} y={67} width={36} tex="="/>
      <Label x={214} y={67} width={31} tex="-" color={gold}/>
      <Label x={289} y={67} width={133} height={112} tex="\dfrac{1}{x(x+h)}"/>
    </g>
  </svg>;
}
function Secants({t,mode}:{t:number;mode:"chord"|"corner"|"smooth"}){
  const smooth=mode==="smooth",chord=mode==="chord";
  const scale=smooth?77:88,x0=185,y0=smooth?122:184;
  const x=(n:number)=>x0+n*scale,y=(n:number)=>y0-n*scale;
  const d=smooth?1.15:1.65;
  const h=d-(d-(smooth ? .19 : .56))*phase(t,.06,.94);
  const f=(u:number)=>smooth?u*Math.abs(u):Math.abs(u);
  const curve=smooth?"M92.6 232.88Q138.8 122 185 122Q231.2 122 277.4 11.12":"M22 21L185 184L348 21";
  return <svg viewBox="0 0 370 249" role="img" data-time={t} aria-label={smooth?
    "原点を固定し、左右から点を近づけます。二本の割線は同じ直線に重なり、傾きが0に近づきます。":chord?
    "絶対値のグラフで、左右に同じだけ離れた二点を結ぶと水平です。この線は原点を通りません。":
    "原点から左の点を結ぶと傾きはマイナス1、右の点を結ぶと1です。原点に近づけても二つの傾きは変わりません。"}>
    <path d={`M12 ${y0}H355M185 8V234`} fill="none" stroke={ink} strokeWidth="1.65"/>
    <Label x={348} y={y0-20} tex="x" width={36}/>
    <Label x={163} y={17} tex="y" width={38}/>
    <path d={curve} fill="none" stroke={teal} strokeWidth="3.5"/>
    {chord&&<line data-chord="" x1={x(-h)} x2={x(h)} y1={y(h)} y2={y(h)} stroke={gold} strokeWidth="3.5"/>}
    {[-1,1].map(s=>{
      const u=s*h,a=x(u),b=y(f(u));
      return <g key={s} data-side={s}>
        {smooth?<line data-secant="" x1={x0} y1={y0} x2={x(1.28*s)} y2={y(1.28*s*h)} stroke={gold} strokeWidth="3.4"/>:
          !chord&&<line data-secant="" x1={x0} y1={y0} x2={a} y2={b} stroke={gold} strokeWidth="4.5"/>}
        {!smooth&&<g>
          <line x1={a} x2={a} y1={b} y2={y0} stroke={ink} strokeDasharray="5 5" strokeWidth="1.5"/>
          <Label x={a} y={213} width={66} tex={s<0?"-h":"h"}/>
        </g>}
        <circle cx={a} cy={b} r="6.6" stroke="white" strokeWidth="1.6" fill={gold}/>
        {!chord&&!smooth&&<>
          <Label x={x0+s*67-19} y={45} width={55} words="傾き" color={gold}/>
          <Label x={x0+s*67+25} y={45} width={48} tex={s<0?"-1":"1"} color={gold}/>
        </>}
      </g>;
    })}
    <circle cx={x0} cy={y0} r="5.7" fill={ink}/>
    <Label x={smooth?160:204} y={smooth?y0-23:213} width={40} tex="O"/>
    {smooth&&<Label x={286} y={213} width={156} height={60} tex="y=|h|x" color={gold}/>}
  </svg>;
}

function Powers({t}:{t:number}){
  return <svg viewBox="0 0 354 200" data-time={t} role="img"
    aria-label="二つの累乗を微分します。元の指数を前に掛け、指数から1を引くと、2分の1はマイナス2分の1に、マイナス2分の1はマイナス2分の3になります。">
    <path d="M6 100H348" stroke="#c9d7df" strokeWidth="1.6"/>
    {["\\frac12","-\\frac12"].map((r,i)=>{
      const y=50+100*i,a=.02+.48*i;
      return <g key={i} data-power={i}>
        <Label x={36} y={y} width={70} height={88} tex={`x^{${r}}`} color={teal}/>
        <path d={`M69 ${y}H94l-9 -6m9 6l-9 6`} stroke={ink} strokeWidth="2.5" fill="none"/>
        <g opacity={phase(t,a,a+.16)}>
          <Label x={157} y={y} width={132} height={98} tex={`${r.replace("frac","dfrac")}x^{${r}-1}`}/>
        </g>
        <g opacity={phase(t,a+.21,a+.42)}>
          <Label x={232} y={y} width={33} tex="="/>
          <Label x={299} y={y} width={110} height={98} tex={`${r.replace("frac","dfrac")}x^{${i?"-\\frac32":"-\\frac12"}}`} color={gold}/>
        </g>
      </g>;
    })}
  </svg>;
}

function Scene({mode,reduced}:DifferenceQuotientTask&{reduced:boolean}){
  const t=useSweep(reduced,mode==="powers"?4900:4100);
  if(mode==="subtract")return <PolynomialDifference t={t} coefficient={3}/>;
  if(mode==="reciprocal")return <Reciprocal t={t}/>;
  if(mode==="powers")return <Powers t={t}/>;
  return <Secants mode={mode} t={t}/>;
}
export default function DifferenceQuotient({task}:{task:DifferenceQuotientTask}){
  return <MovingFigure className="difference-quotient">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
