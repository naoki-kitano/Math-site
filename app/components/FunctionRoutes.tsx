"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type FunctionRouteTask={mode:"difference"|"number"|"variable"|"product"};

export function PolynomialDifference({t,coefficient:c}:{t:number;coefficient:2|3}){
  const original=`x^2-${c}x`,change=`2xh+h^2-${c}h`;
  const show=phase(t,.1,.33),cancel=phase(t,.38,.62),rest=phase(t,.67,.9);
  return <svg viewBox="0 0 356 189" data-time={t} role="img"
    aria-label={`展開した式のうち、xの二乗ひく${c}xが元の関数値です。この部分を引くと、2xhたすhの二乗ひく${c}hだけが残ります。`}>
    <rect x="9" y="5" width="142" height="96" fill="#e4f2f1" opacity={show} rx="5"/>
    <Label x={80} y={31} tex={original} color={teal} width={136} height={46}/>
    <Label x={166} y={31} tex="+" color={ink} width={28}/>
    <Label x={263} y={31} tex={change} color={ink} width={181} height={46}/>
    <g opacity={show}>
      <Label x={80} y={77} tex={`-(${original})`} color={teal} width={157} height={46}/>
      <path d="M10 112H346" stroke={ink} strokeWidth="2"/>
    </g>
    <g data-cancel="" stroke={teal} strokeWidth="2.5">
      <line x1="32" y1="49" x2={32+96*cancel} y2={49-36*cancel}/>
      <line x1="16" y1="94" x2={16+128*cancel} y2={94-34*cancel}/>
    </g>
    <g opacity={cancel}>
      <Label x={80} y={151} tex="0" color={teal}/>
      <Label x={166} y={151} tex="+" width={28}/>
    </g>
    <g data-remainder="" opacity={rest}>
      <Label x={263} y={151} width={181} height={53} color={ink} tex={change}/>
    </g>
  </svg>;
}

function Arrow({x,y,a,b,q,color=ink}:{x:number;y:number;a:number;b:number;q:number;color?:string}){
  const dx=a-x,dy=b-y,r=Math.hypot(dx,dy),cos=dx/r,sin=dy/r;
  const u=x+dx*q,v=y+dy*q;
  return <g data-flow={q} stroke={color} strokeWidth="2.8" fill="none" opacity={Math.min(1,6*q)}>
    <line x1={x} y1={y} x2={u} y2={v}/>
    <path d={`M${u-9*cos+6*sin} ${v-9*sin-6*cos}L${u} ${v}L${u-9*cos-6*sin} ${v-9*sin+6*cos}`}/>
  </g>;
}

function TwoOrders({t,numeric}:{t:number;numeric:boolean}){
  const start=numeric?"-2":"x";
  return <svg viewBox="0 0 368 196" data-time={t} role="img" aria-label={numeric?
    "マイナス2にまず1を足すとマイナス1、二乗すると1。まず二乗すると4、1を足すと5です。":
    "gからfへ進むとxに1を足した全体を二乗します。fからgへ進むとxの二乗に1を足します。"}>
    {[true,false].map((gFirst,i)=>{
      const y=61+i*95;
      const p=phase(t,.05+.49*i,.23+.49*i),q=phase(t,.26+.49*i,.44+.49*i);
      const a=gFirst?teal:gold,b=gFirst?gold:teal;
      const mid=numeric?(gFirst?"-1":"4"):(gFirst?"x+1":"x^2");
      const out=numeric?(gFirst?"1":"5"):(gFirst?"(x+1)^2":"x^2+1");
      return <g key={i} data-route={i}>
        <Label x={29} y={y} width={56} tex={start} color={ink}/>
        <Label x={89} y={y-29} height={43} tex={gFirst?"g":"f"} color={a}/>
        <Arrow x={60} y={y} a={118} b={y} q={p} color={a}/>
        <g opacity={phase(p,.8,1)}>
          <Label x={165} y={y} width={90} height={46} tex={mid} color={a}/>
        </g>
        <Label x={233} y={y-29} height={43} tex={gFirst?"f":"g"} color={b}/>
        <Arrow x={206} y={y} a={260} b={y} q={q} color={b}/>
        <g opacity={phase(q,.8,1)}>
          <Label x={315} y={y} width={105} height={48} tex={out} color={b}/>
        </g>
      </g>;
    })}
  </svg>;
}

function Product({t}:{t:number}){
  const a=phase(t,.09,.38),b=phase(t,.44,.69),c=phase(t,.73,.94);
  return <svg viewBox="0 0 410 201" data-time={t} role="img" aria-label="同じxをfとgの両方に入れます。二つの出力、xの二乗とxたす1を掛けます。">
    <Label x={20} y={100} tex="x" width={36}/>
    {[true,false].map((top,i)=>{
      const y=top?48:152,color=top?gold:teal;
      return <g data-branch={i} key={i}>
        <Arrow x={38} y={top?89:111} a={99} b={y} q={a} color={color}/>
        <Label x={60} y={top?38:162} height={44} tex={top?"f":"g"} color={color}/>
        <g opacity={phase(a,.74,1)}>
          <Label x={145} y={y} tex={top?"x^2":"x+1"} color={color} width={83} height={48}/>
        </g>
        <Arrow x={187} y={y} a={220} b={top?82:118} q={b} color={color}/>
      </g>;
    })}
    <g opacity={phase(b,.68,1)}>
      <Label x={231} y={100} tex="\times"/>
    </g>
    <Arrow x={253} y={100} a={284} b={100} q={c}/>
    <g opacity={phase(c,.73,1)}>
      <Label x={347} y={100} tex="x^2(x+1)" color={ink} width={124} height={56}/>
    </g>
  </svg>;
}

function Scene({mode,reduced}:FunctionRouteTask&{reduced:boolean}){
  const t=useSweep(reduced,mode==="difference"||mode==="product"?3800:5100);
  if(mode==="difference")return <PolynomialDifference t={t} coefficient={2}/>;
  if(mode==="product")return <Product t={t}/>;
  return <TwoOrders t={t} numeric={mode==="number"}/>;
}
export default function FunctionRoutes({task}:{task:FunctionRouteTask}){
  return <MovingFigure className="function-routes">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
