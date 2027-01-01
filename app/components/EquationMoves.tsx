"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,gold,teal} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
export type EquationTask={mode:"remove"|"fraction"|"isolate"|"eliminate"|"cost"|"zero-factors"|"add-square"};
const equations={
  remove:{rows:[["3x+2","14"],["3x","12"],["x","4"]],ops:["-2","\\div3"],how:"両辺から 2 を引き、両辺を 3 で割ると x は 4 です。"},
  fraction:{rows:[["\\dfrac{x}{3}+1","4"],["\\dfrac{x}{3}","3"],["x","9"]],ops:["-1","\\times3"],how:"両辺から 1 を引き、両辺を 3 倍すると x は 9 です。"},
  isolate:{rows:[["3x-5","y"],["3x","y+5"],["x","\\dfrac{y+5}{3}"]],ops:["+5","\\div3"],how:"両辺に 5 を足し、両辺を 3 で割ると x を y で表せます。"},
};

function BothSides({mode,t}:{mode:keyof typeof equations;t:number}){
  const {rows,ops,how}=equations[mode];
  const xs=[90,262];
  return <svg viewBox="0 0 352 264" role="img" data-time={t} aria-label={how}>
    {rows.map((row,i)=>{
      const y=30+101*i;
      return <g key={i} data-line={i} opacity={i?phase(t,.36+.46*(i-1),.44+.46*(i-1)):1}>
        {row.map((tex,j)=><Label key={j} x={xs[j]} y={y} width={142} height={60} tex={tex} color={ink}/>)}
        <Label x={176} y={y} tex="=" color={ink}/>
      </g>;
    })}
    {ops.map((tex,i)=>{
      const y=58+101*i,start=.07+i*.46;
      const drop=phase(t,start,start+.27),color=i?gold:teal;
      return <g key={i} data-op={i} opacity={phase(t,start,start+.08)}>
        {xs.map(x=><g key={x}>
          <path d={`M${x-39} ${y}v${43*drop}`} fill="none" stroke={color} strokeWidth="2.7"/>
          <path d={`M${x-46} ${y-7+43*drop}l7 7 7 -7`} fill="none" stroke={color} strokeWidth="2.7"/>
          <Label x={x+8} y={y+21} width={78} height={40} tex={tex} color={color}/>
        </g>)}
      </g>;
    })}
  </svg>;
}
function Eliminate({t}:{t:number}){
  const join=phase(t,.12,.47);
  return <svg viewBox="0 0 352 215" data-time={t} role="img"
    aria-label="二式を縦に足します。y の項は和が 0。3x が 12 なので x は 4、y は 3 です。">
    <rect data-cancel="" x="102" y="5" width="66" height={46+54*join} rx="8"
      opacity={join} fill={gold} fillOpacity=".08" stroke={gold} strokeWidth="2"/>
    {["2x","x"].map((x,i)=>{
      const y=28+55*i;
      return <g key={x}>
        <Label x={61} y={y} tex={x} width={69} color={ink}/>
        <Label x={207} y={y} tex="=" color={ink}/>
        <Label x={280} y={y} width={75} tex={i?"1":"11"} color={ink}/>
        <Label x={135} y={y} width={64} tex={i?"-y":"+y"} color={gold}/>
      </g>;
    })}
    <Label x={16} y={83} width={31} tex="+" color={ink}/>
    <path d="M12 109H340" stroke={ink} strokeWidth="1.8"/>
    <g data-add="" opacity={phase(t,.43,.57)}>
      <Label x={61} y={138} tex="3x" color={teal} width={74}/>
      <Label x={135} y={138} tex="+0" color={gold} width={64}/>
      <Label x={207} y={138} tex="=" color={ink}/>
      <Label x={280} y={138} tex="12" color={teal} width={74}/>
    </g>
    <g opacity={phase(t,.68,.83)}>
      <Label x={176} y={186} width={327} height={48} tex={"x=4,\\quad4-y=1,\\quad y=3"} color={ink}/>
    </g>
  </svg>;
}

function Cost({t}:{t:number}){
  const detach=phase(t,.12,.38),divide=phase(t,.5,.77);
  return <svg viewBox="0 0 352 185" role="img" data-time={t}
    aria-label="380 円のうち袋代は 20 円。残り 360 円は 120 円が三つです。">
    <Label x={176} y={21} width={124} height={39} tex="380" color={ink}/>
    <path d="M16 50V42H320V50" stroke={ink} strokeWidth="2" fill="none"/>
    <rect data-goods="" x="16" y="61" width="288" height="44" fill={teal} fillOpacity=".11" stroke={teal} strokeWidth="2"/>
    <rect data-bag="" x={304+17*detach} y="61" width="16" height="44" fill={gold}/>
    <path d={`M${312+17*detach} 107v15`} stroke={gold} strokeWidth="2"/>
    <Label x={311+8*detach} y={142} width={62} height={37} tex="20" color={gold}/>
    <g opacity={detach}>
      <Label x={155} y={143} width={244} height={47} tex="380-20=360" color={teal}/>
    </g>
    {[0,1,2].map(i=><g key={i} data-item={i}>
      {i!==0&&<path d={`M${16+96*i} 61v${44*divide}`} stroke={teal} strokeWidth="2"/>}
      <g opacity={divide}><Label x={64+96*i} y={83} width={84} height={39} tex="120" color={teal}/></g>
    </g>)}
  </svg>;
}
function ZeroFactors({t}:{t:number}){
  const split=phase(t,.06,.35);
  return <svg viewBox="0 0 352 186" data-time={t} role="img"
    aria-label="左の因数が 0 になるとき x は 1、右の因数が 0 になるとき x は負の 4 です。">
    <Label x={176} y={23} width={306} height={43}
      tex={`\\textcolor{${teal}}{(x-1)}\\textcolor{${gold}}{(x+4)}=0`} color={ink}/>
    {[-1,1].map((sign,i)=>{
      const x=176+88*sign,from=i?188:110,to=from+(x-from)*split;
      const y=43+38*split,color=i?gold:teal;
      return <g key={i} data-branch-root={i}>
        <path d={`M${from} 43L${to} ${y}`} strokeWidth="2.6" stroke={color}/>
        <g opacity={phase(t,.32,.47)}>
          <Label x={x} y={106} width={156} height={44} tex={i?"x+4=0":"x-1=0"} color={color}/>
        </g>
        <g data-choice="" opacity={phase(t,.56+i*.16,.67+i*.16)}>
          <Label x={x} y={155} width={149} height={44} tex={i?"x=-4":"x=1"} color={color}/>
        </g>
      </g>;
    })}
  </svg>;
}

function AddSquare({t}:{t:number}){
  const fall=phase(t,.27,.64),placed=fall===1;
  const term=`\\textcolor{${teal}}{-2x}`,one=`\\textcolor{${gold}}{+1}`;
  const equation=placed?`x^2${term}${one}=4${one}`:`x^2${term}=4`;
  return <svg viewBox="0 0 352 216" data-time={t} role="img"
    aria-label="一次の係数を半分にすると負の 1。その二乗の 1 を両辺に足すと、左辺は x から 1 を引いた数の二乗になります。">
    <Label x={90} y={26} tex={"-2\\div2=-1"} color={teal} width={172} height={48}/>
    <g opacity={phase(t,.1,.23)}>
      <Label x={267} y={26} tex={"(-1)^2=1"} color={gold} width={158} height={48}/>
    </g>
    {!placed&&[0,1].map(i=><g key={i} data-unit={i} opacity={phase(t,.26,.34)}>
      <Label x={i?287-17*fall:215-60*fall} y={68+23*fall} width={66} height={41} tex="+1" color={gold}/>
    </g>)}
    <g data-square-both="">
      <Label x={176} y={134} tex={equation} color={ink} width={337} height={52}/>
    </g>
    <g data-complete="" opacity={phase(t,.7,.88)}>
      <Label x={176} y={188} tex={`(x\\textcolor{${teal}}{-1})^2=5`} color={ink} width={275} height={53}/>
    </g>
  </svg>;
}
function Scene({task,reduced}:{task:EquationTask;reduced:boolean}){
  const t=useSweep(reduced,4500);
  switch(task.mode){
    case "eliminate":return <Eliminate t={t}/>;
    case "cost":return <Cost t={t}/>;
    case "zero-factors":return <ZeroFactors t={t}/>;
    case "add-square":return <AddSquare t={t}/>;
    default:return <BothSides mode={task.mode} t={t}/>;
  }
}
export default function EquationMoves({task}:{task:EquationTask}){
  return <MovingFigure className="equation-moves">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
