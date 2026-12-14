"use client";
import {deviations,type Pairs} from "../lib/deviation-products";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const teal="#007268",gold="#945314",ink="#173551";
function mark(i:number,x:number,y:number,color:string){
  if(i===0)return <circle cx={x} cy={y} r="5" fill={color}/>;
  if(i===1)return <rect x={x-4.5} y={y-4.5} width="9" height="9" fill={color}/>;
  if(i===2)return <path d={`M${x} ${y-6}l6 6 -6 6 -6-6Z`} fill={color}/>;
  return <path d={`M${x} ${y-6}l6 11h-12Z`} fill={color}/>;
}

// Each row stays attached to one point as its two deviations make a rectangle.
function Products({pairs,reduced}:{pairs:Pairs;reduced:boolean}){
  const {x,y,rows,scale}=deviations(pairs);
  const t=useSweep(reduced,4900);
  const ox=72,oy=103;
  const a11y=`平均は ${x} と ${y}。`+rows.map(r=>`偏差 ${r.dx} と ${r.dy} の積は ${r.product}。`).join("");
  const active=Math.floor(4*t);
  return <svg viewBox="0 0 358 196" role="img" aria-label={a11y} data-time={t}>
    <path d="M9 103H136M72 35V176" stroke={ink} opacity={.6} fill="none" strokeWidth={1.6}/>
    <Label x={158} y={oy} tex={`x-${x}`} color={ink}/>
    <Label x={ox} y={17} tex={`y-${y}`} color={ink}/>
    <Label x={221} y={20} tex={`x-${x}`} width={51}/>
    <Label x={275} y={20} tex={`y-${y}`} width={51}/>
    <Label x={330} y={20} words="積"/>
    <path d="M177 37H352M301 6V188" stroke="#a5b6c5" fill="none" strokeWidth={1.25}/>
    {rows.map(({dx,dy,product},i)=>{
      const progress=Math.max(0,Math.min(1,4*t-i));
      const u=ox+scale*dx,v=oy-scale*dy;
      const color=product<0?gold:teal;
      const grow=Math.min(1,progress*1.5);
      return <g key={i}>
        {i===active&&<>
          <rect x={Math.min(ox,u)} y={oy+(Math.min(oy,v)-oy)*grow}
            width={Math.abs(u-ox)} height={Math.abs(v-oy)*grow} fill={color} opacity=".14"/>
          <path d={`M${ox} ${v}H${u}V${oy}`} fill="none" stroke={color} strokeWidth={1.6} strokeDasharray="4 3"/>
        </>}
      </g>;
    })}
    {rows.map(({dx,dy,product},i)=>{
      const u=ox+scale*dx,v=oy-scale*dy;
      const h=58+37*i;
      const color=product<0?gold:teal;
      const shown=i<active||t*4>=i+.66,current=i===active;
      return <g key={i} data-deviation={i} data-u={u} data-v={v}>
        {current&&<>
          <circle cx={u} cy={v} r={9} fill="none" stroke={color} strokeWidth="1.75"/>
          <rect x="178" y={h-16} width="174" height="32" rx="6" fill={color} opacity=".11"/>
        </>}
        {mark(i,u,v,shown||current?color:ink)}
        {mark(i,189,h,shown||current?color:ink)}
        <Label x={221} y={h} tex={String(dx)} color={ink}/>
        <Label x={275} y={h} tex={String(dy)} color={ink}/>
        {shown&&<Label x={330} y={h} tex={String(product)} color={color}/>}
      </g>;
    })}
  </svg>;
}

export default function DeviationProducts({pairs}:{pairs:Pairs}){
  return <MovingFigure className="deviation-products">{reduced=><Products reduced={reduced} pairs={pairs}/>}</MovingFigure>;
}
