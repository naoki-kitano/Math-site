"use client";
import {areaPlot} from "../lib/area-motion";
import {evaluate,curveFormula,fractionText,type AreaTask,type Quadratic} from "../lib/area-gap";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#153553",grid="#8194aa",teal="#006c60",amber="#9a520a",indigo="#455aa1";
const tint=(color:string,value:string)=>"\\textcolor{"+color+"}{"+value+"}";
const measure=(value:number)=>Number.isInteger(value)?String(value):fractionText(2*value,2);

function Trace({task,reduced}:{task:AreaTask;reduced:boolean}){
  const time=useSweep(reduced,5200);
  const {first,second,left,right,pieces,stops,t,x,y,high,low,curve,patch,samples,area,integral,arc,point,detail}=areaPlot(task,time);
  const done=time===1;
  const axes=!task.second,other=axes?ink:amber;
  const onAxis=left<=0&&right>=0;
  // The top of the plot can be the x-axis, a vertex or a height mark.
  // Reserve a row above it for y, even when x = 0 is the right endpoint.
  const above=onAxis?17:0;
  const color=(p:Quadratic)=>p===first?teal:other;
  const formula=(p:Quadratic,subtracted=false)=>{
    const v=curveFormula(p);
    const value=subtracted&&/[+-]/.test(v)?"("+v+")":v;
    // Allow a small gutter at a crossing, even for x−(−x+1).
    return tint(color(p),value.replaceAll("+","{+}").replaceAll("-","{-}"));
  };
  const total=(signed:boolean)=>{
    const terms=pieces.map((p,i)=>{
      const negative=signed&&!p.above;
      return (negative?"-":i?"+":"")+tint(p.above?teal:indigo,fractionText(p.amount));
    }).join("");
    return terms+(pieces.length>1?"="+fractionText(signed?integral:area):"");
  };
  const spoken=(curve:Quadratic)=>curveFormula(curve).replaceAll("x^2","x の二乗").replaceAll("-"," マイナス ");
  const f=spoken(first),g=spoken(second);
  const description=task.signed?"定積分では軸の下の部分に負の符号が付きます。面積では符号を変えずに足します。":
    pieces.map(p=>p.from+" から "+p.to+" までの高さは "+spoken(p.height)+"。").join("");
  return <svg viewBox={"0 "+(-above)+" 350 "+((task.signed?267:228)+above)} role="img" data-time={time} data-sample={t}
    aria-label={`y=${f} と ${axes?"x 軸":"y="+g} の間。${description}`} fill="none">
    {[first,...(axes?[]:[second])].map((p,i)=>{
      const mid=axes?175:87+i*175;
      return <g className="area-key" data-dashed={!!i||undefined} key={i}>
        <Label x={mid} width={174} y={15-above} color={color(p)} tex={"y="+curveFormula(p)}/>
      </g>;
    })}
    <path d={`M36 ${y(0)} H329`} stroke={grid} strokeWidth={1.4}/>
    {onAxis&&<>
      <path d={`M${x(0)} 40 V166`} stroke={grid} strokeWidth={1.4}/>
      <Label x={x(0)} y={26} tex="y" color={ink} width={24}/>
    </>}
    <Label x={339} y={y(0)} tex="x" color={ink} width={20}/>
    {[low,high].filter(v=>v!==0&&Number.isInteger(v)).map(v=><g key={v}>
      <path stroke={grid} strokeWidth={1} strokeDasharray="2 4" d={`M35 ${y(v)} H313`} opacity={.5}/>
      <Label x={18} y={y(v)} tex={String(v)} color={ink} width={35}/>
    </g>)}
    {pieces.map((p,i)=>{
      const fill=task.signed&&!p.above?indigo:teal;
      return <g key={i} data-band={p.above?1:-1}>
        <path d={patch(p.from,p.to)} fill={fill} opacity={.055}/>
        {t>p.from&&<path d={patch(p.from,Math.min(p.to,t))} fill={fill} opacity={.16} data-filled=""/>}
      </g>;
    })}
    {stops.map(u=>{
      const highY=Math.max(evaluate(first,u),evaluate(second,u));
      return <g key={u} data-boundary={u}>
        <path d={`M${x(u)} ${y(highY)} V165`} stroke={ink} strokeDasharray="3 3" opacity={.6}/>
        <Label x={x(u)} y={179} tex={measure(u)} width={42} color={ink}/>
      </g>;
    })}
    {!stops.includes(0)&&onAxis&&<Label x={x(0)} y={179} tex="0" width={28} color={ink}/>}
    {!axes&&<path d={curve(second)} data-curve="second" stroke={other} strokeWidth={2.6} strokeDasharray="7 3"/>}
    <path d={curve(first)} data-curve="first" stroke={teal} strokeWidth={2.6}/>
    {(done?samples:[t]).map(u=>{
      const a=y(evaluate(first,u)),b=y(evaluate(second,u));
      const top=Math.min(a,b),bottom=Math.max(a,b),h=bottom-top;
      return <g key={u} data-strip={u}>
        <line x1={x(u)} x2={x(u)} y1={top} y2={bottom} stroke={ink} strokeWidth={3.5}/>
        {h<1?<circle cx={x(u)} cy={top} r={4.2} fill="white" stroke={ink} strokeWidth={2}/>:
          [a,b].map((v,i)=><path key={i} d={`M${x(u)-6} ${v} h12`} strokeWidth={Math.min(3,h*.44)} stroke={i?other:teal}/>)}
      </g>;
    })}
    {detail&&<g data-enlarged={detail.to}>
      <rect x={x(0)} y={y(detail.height)} width={x(detail.to)-x(0)} height={y(0)-y(detail.height)}
        stroke={grid} strokeDasharray="3 3"/>
      <path d={`M${x(0)} ${y(detail.height)} L${detail.left} ${detail.bottom} M${x(detail.to)} ${y(detail.height)} L${detail.right} ${detail.bottom}`} stroke={grid} strokeWidth={1}/>
      <rect x={detail.left-3} y={detail.top-3} width={detail.right-detail.left+6}
        height={detail.bottom-detail.top+6} rx={3} fill="white" stroke={grid}/>
      {detail.middle?
        <Label x={78} y={72} words="縦に拡大" width={98} color={ink}/>:
        <Label x={219} y={58} words="拡大" width={59} color={ink}/>}
      <g transform={`translate(${detail.left} ${detail.bottom}) scale(${detail.scaleX} ${detail.scaleY}) translate(${-x(0)} ${-y(0)})`}>
        <path d={patch(0,detail.end)} fill={teal} opacity={.2}/>
        {[first,second].map((p,i)=><path key={i} d={"M"+point(p,0)+arc(p,0,detail.to)} stroke={color(p)}
          strokeWidth={2} vectorEffect="non-scaling-stroke" strokeDasharray={i?"5 2":undefined}/>)}
        <line data-detail={detail.at} x1={x(detail.at)} x2={x(detail.at)}
          y1={y(evaluate(detail.upper,detail.at))} y2={y(evaluate(detail.lower,detail.at))}
          stroke={ink} strokeWidth={3} vectorEffect="non-scaling-stroke"/>
      </g>
    </g>}
    {task.signed?<>
      <Label x={43} y={211} words="定積分" color={ink} width={70}/>
      <Label x={43} y={248} words="面積" color={ink} width={70}/>
      <Label x={199} y={211} tex={total(true)} color={ink} width={236}/>
      <Label x={199} y={248} tex={total(false)} color={ink} width={236}/>
    </>:<>
      <Label x={21} y={210} words="高さ" color={ink} width={42}/>
      {pieces.map((p,i)=>{
        const here=t>=p.from&&t<=p.to;
        const width=x(p.to)-x(p.from);
        return <g key={i} data-order={p.above?"first":"second"}>
          {(done||here)&&<rect x={x(p.from)} y={194} width={width} height={31} rx={5}
            fill={color(p.upper)} fillOpacity={.09}/>}
          <Label x={x((p.from+p.to)/2)} y={210} width={width}
            tex={formula(p.upper)+"-"+formula(p.lower,true)} color={ink}/>
        </g>;
      })}
    </>}
  </svg>;
}

export default function AreaPicture({task}:{task:AreaTask}){
  return <MovingFigure className="area-picture" data-passage="gap">
    {reduced=><Trace task={task} reduced={reduced}/>}
  </MovingFigure>;
}
