"use client";
import {binomialProduct,productFrame,type BinomialPair} from "../lib/binomial-product";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#153553",linear="#146a80",focus="#966013";
const xs=[151,257],ys=[76,127];

function Multiply({task,reduced}:{task:BinomialPair;reduced:boolean}){
  const t=useSweep(reduced,task.exchange?6900:5000);
  const frame=productFrame(task,t);
  const {move,rowPoint,columnPoint,rows,columns,cells,sum,sumStrength}=frame;
  const before=binomialProduct(task,!!task.exchange),end=binomialProduct(task);
  const exchange=task.exchange&&move>0&&move<1;
  const speak=(d:typeof end)=>d.left+d.right+" の一次の項は "+d.sum+"。";
  const explanation=(task.exchange?speak(before)+"定数を入れ替えると、":"")+speak(end);
  return <svg viewBox="0 0 324 206" role="img" aria-label={explanation} data-time={t}>
    <path d="M5 50H309 M98 4V153" fill="none" stroke="#a5b6c4" strokeWidth="1.3"/>
    <Label x={45} y={25} tex={"\\times"} color={ink} width={50}/>
    <Label x={45} y={ys[0]} tex={rows[0]} color={ink} width={86}/>
    <Label x={xs[0]} y={25} tex={columns[0]} color={ink} width={86}/>
    {cells.map((tex,i)=>{
      const x=xs[i%2],y=ys[Math.floor(i/2)];
      const active=frame.focus===i,mid=i===1||i===2;
      return <g data-entry={i} key={i}>
        {active&&<g fill={focus} fillOpacity=".10">
          <rect x={4} y={y-22} width={x+44} height="44" rx="8"/>
          <rect x={x-48} y="3" width="96" height={y+19} rx="8"/>
        </g>}
        <g data-product="" opacity={frame.strength(i)}>
          {mid&&<rect x={x-48} y={y-21} width="96" height="42" fill={linear} opacity=".09" rx="7"/>}
          <Label x={x} y={y} tex={tex} color={mid?linear:ink} width={92}/>
        </g>
      </g>;
    })}
    <g data-constant="row">
      <Label {...rowPoint} tex={before.rows[1]} color={exchange?focus:ink} width={64}/>
    </g>
    <g data-constant="column">
      <Label {...columnPoint} tex={before.columns[1]} color={exchange?focus:ink} width={64}/>
    </g>
    <g data-linear-sum="" opacity={sumStrength}>
      <Label x={162} y={181} width={310} tex={sum} color={linear}/>
    </g>
  </svg>;
}

export default function BinomialProduct({task}:{task:BinomialPair}){
  return <MovingFigure className="binomial-product" data-passage="binomial-product">
    {reduced=><Multiply task={task} reduced={reduced}/>}
  </MovingFigure>;
}
