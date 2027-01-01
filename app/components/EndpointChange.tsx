"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type EndpointChangeTask={mode:"square"|"exp"};
const axis=151;

// The endpoint positions are evaluated at the same x, even as the lower one reverses direction.
function Change({mode,reduced}:EndpointChangeTask&{reduced:boolean}){
  const time=useSweep(reduced,4100);
  const square=mode==="square";
  const delta=(square ? .44 : .46)*phase(time,.08,.88);
  const x=(square?1:0)+delta;
  const upper=square?2:1;
  const X=(t:number)=>32+(square?101:149)*t;
  const Y=(t:number)=>axis-(square?16:18)*(square?t*t:Math.exp(t));
  const graph=(a:number,b:number)=>Array.from({length:81},(_,i)=>{
    const t=a+(b-a)*i/80;
    return `${X(t)},${Y(t)}`;
  }).join(" ");
  const region=(a:number,b:number)=>`${X(a)},${axis} ${graph(a,b)} ${X(b)},${axis}`;
  const changes=[
    {start:1,end:square?x:1-x,color:square?gold:teal,label:square?"\\Delta x":"-\\Delta x",center:square?155:146},
    {start:upper,end:square?2*x:1+2*x,color:teal,label:"2\\Delta x",center:square?278:250}
  ];
  return <svg viewBox="0 0 370 226" role="img" data-time={time}
    aria-label={square?"x を 1 から増やすと、左端は増分だけ右に動き、左の帯が減ります。右端は増分の 2 倍だけ右に動き、右の帯が増えます。":"x が 0 のときは上下端とも 1 です。x を増やすと下端は左へ、上端は右へ動くので、面積は両側で増えます。"}>
    {square&&<polygon points={region(x,2)} fill={ink} fillOpacity=".10"/>}
    <path d="M12 151H338M32 9V178" fill="none" stroke="#73879b" strokeWidth="1.5"/>
    {changes.map(({start,end,color,label,center},i)=>{
      const a=X(start),b=X(end),direction=Math.sign(b-a);
      return <g key={i}>
        <polygon data-change={i} points={region(start,end)} fill={color} fillOpacity=".32"/>
        <path d={`M${a} ${Y(start)}V151 M${a} 180V186`} stroke="#718797" strokeDasharray="4 3" strokeWidth="1.6"/>
        <line data-end={i} x1={b} x2={b} y1={Y(end)} y2={axis} stroke={color} strokeWidth="2.5"/>
        <circle cx={b} cy={Y(end)} r="4" fill={color}/>
        <line data-arrow={i} x1={a} x2={b} y1="186" y2="186" stroke={color} strokeWidth="3"/>
        {Math.abs(b-a)>10&&<path d={`M${b-direction*8} 180L${b} 186L${b-direction*8} 192`} fill="none" stroke={color} strokeWidth="3"/>}
        <Label x={center} y={210} width={88} tex={label} color={color}/>
      </g>;
    })}
    {!square&&<circle cx={X(1)} cy="186" r="5" fill={ink} stroke="white" strokeWidth="2"/>}
    <polyline points={graph(0,square?2.92:1.97)} fill="none" stroke={ink} strokeWidth="2.7"/>
    <Label x={351} y={axis} width={27} tex="t"/>
    <Label x={15} y={17} width={28} tex="y"/>
    <Label x={126} y={32} width={104} tex={square?"y=t^2":"y=e^t"}/>
    <Label x={15} y={170} width={28} tex="0"/>
    <Label x={X(1)} y={168} width={26} tex="1"/>
    {square&&<Label x={X(2)} y={168} width={26} tex="2"/>}
  </svg>;
}

export default function EndpointChange({task}:{task:EndpointChangeTask}){
  return <MovingFigure className="endpoint-change">{reduced=><Change {...task} reduced={reduced}/>}</MovingFigure>;
}
