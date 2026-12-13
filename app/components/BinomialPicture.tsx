"use client";
import {memo,useMemo} from "react";
import {chooseFactors,type BinomialChoice} from "../lib/binomial-choice";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const teal="#00695f",gold="#945006";
const m=String.raw;

const Pick=memo(function Pick({x,y,tex,constant}:{x:number;y:number;tex:string;constant:boolean}){
  return <g data-factor={constant?"b":"x"}>
    <rect x={x-15} y={y-14} width={30} height={28} rx="4" fill={constant?"#fae7c8":"#d9f2eb"}/>
    <Label x={x} y={y} tex={tex} color={constant?gold:teal} width={36}/>
  </g>;
});

export function ChoiceGrid({task,reduced}:{task:BinomialChoice;reduced:boolean}){
  const data=useMemo(()=>chooseFactors(task),[task]);
  const {n,rows,count,xFactor,constant,power,r,single}=data;
  const t=useSweep(reduced,1450+count*315);
  const separate=count>5;
  const height=(separate?Math.ceil(count/2):count)*38+96;
  const visible=Math.min(count,1+Math.floor(t*count));
  const factor=power===1?xFactor:xFactor==="x"?"x":m`(${xFactor})`;
  const b=constant<0?m`(${constant})`:String(constant);
  const product=m`{\color{${teal}}${factor}${power===1?"":"^"+power}}\cdot {\color{${gold}}${b}${r===1?"":"^"+r}}=${single}`;

  return <svg viewBox={`0 0 376 ${height}`} className="binomial-grid" data-time={t} role="img"
    aria-label="一つの枠が一つの括弧。選ぶ場所が変わっても、同じ個数ずつ選んだ積は等しい。">
    <g data-product=""><Label x={188} y={23} tex={product} width={356}/></g>
    {rows.slice(0,visible).map((row,i)=>{
      const cx=separate?98+(i%2)*180:188,cy=66+(separate?Math.floor(i/2):i)*38;
      return <g key={i} data-picks="">
        {i===visible-1&&t<1&&<rect x={cx-n*17-2} y={cy-17} width={n*34+4} height={34}
          rx="7" stroke="#47758b" strokeWidth="1.8" fill="none"/>}
        {row.map((isB,k)=><Pick key={k} x={cx+34*(k-(n-1)/2)} y={cy}
          constant={isB} tex={isB?String(constant):xFactor}/>)}
      </g>;
    })}
    <g data-count=""><Label x={188} y={height-20} tex={m`${visible}\text{ 通り}`} width={116}/></g>
  </svg>;
}

export default function BinomialPicture({task}:{task:BinomialChoice}){
  return <MovingFigure className="binomial-picture">{reduced=><ChoiceGrid task={task} reduced={reduced}/>}</MovingFigure>;
}
