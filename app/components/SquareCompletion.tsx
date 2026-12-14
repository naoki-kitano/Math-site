"use client";
import {clamp} from "../lib/section-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

type Completion={half:number;constant:number};
const ink="#193653",teal="#007166",gold="#965414";
const m=String.raw;
const signed=(n:number)=>(n<0?"":"+")+n;

// Choose p, then expand. Only write an equality when the two sides
// contain all their terms. Keep the added square visible throughout.
function Complete({half,constant,reduced}:Completion&{reduced:boolean}){
  const t=useSweep(reduced,5150);
  const first=clamp((t-.08)/.24),last=clamp((t-.59)/.28);
  const expand=t>=.43,placed=last===1;
  const square=half*half,term=signed(2*half)+"x",tail=signed(constant);
  const fill=signed(half);
  const base=m`x^2\textcolor{${teal}}{${term}}`;
  const binomial=m`(x\textcolor{${teal}}{${fill}})^2`;
  // Travel just below the first copy so that the added value remains legible.
  const x=150+92*last;
  const y=76+58*Math.sqrt(last);
  const note=`一次の係数 ${2*half} を半分にして ${half}。二乗で増える ${square} を引くと元の値に戻る。`;
  return <svg viewBox="0 0 320 156" data-time={t} role="img" aria-label={note}>
    <Label x={160} y={21} tex={m`${2*half}\div2=${half}`} color={teal} width={238}/>
    {!expand&&<>
      <Label x={98} y={76} tex={base} color={ink} width={108}/>
      {first===1?<Label x={216} y={76} tex={binomial} color={ink} width={96}/>:<>
        <Label x={188} y={76} tex="(x" color={ink}/>
        <Label x={250} y={76} tex=")^2" color={ink}/>
        {first>.42&&<Label x={196+23*clamp(first/.56)} y={21+first*55} tex={fill} color={teal}/>}
      </>}
    </>}
    {expand&&<Label x={160} y={76} color={ink} width={306}
      tex={m`${base}\textcolor{${gold}}{+${square}}=${binomial}`}/>}
    {last>.19&&!placed&&<Label x={x} y={y} tex={String(square)} color={gold}/>}
    {placed&&<Label x={160} y={134} color={ink} width={320}
      tex={m`${base}${tail}=${binomial}\textcolor{${gold}}{-${square}}${tail}`}/>}
  </svg>;
}

export default function SquareCompletion({task}:{task:Completion}){
  return <MovingFigure className="complete-square">{reduced=><Complete {...task} reduced={reduced}/>}</MovingFigure>;
}
