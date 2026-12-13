"use client";
import {Formula} from "./MathText";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {waveData,waveMotion,type Wave} from "../lib/wave-math";
import {useSweep} from "../lib/use-figure-motion";

const blue="#136880",previous="#75879d",mark="#a1530b",axis="#859ab0";
const turns=Array.from({length:121},(_,i)=>i/120);
function Graph({task,reduced}:{task:Wave;reduced:boolean}){
  const {fn,a,b,d,ask}=task,{lo,hi,landmarks,source,expr}=waveData(task);
  const phases=[b!==1,a!==1,d!==0].filter(Boolean).length;
  const t=useSweep(reduced,phases===1?3000:phases*1900);
  const {width,factor,offset}=waveMotion(task,t);
  const x0=48,w=268*Math.min(1,b);
  const top=Math.max(Math.abs(a),hi),bottom=Math.min(-Math.abs(a),lo);
  const Y=(v:number)=>34+138*(top-v)/(top-bottom);
  const value=fn==="sin"?Math.sin:Math.cos;
  const path=(scale:number,mult:number,level:number)=>turns.map((u,k)=>
    (k?"L":"M")+(x0+w*u*scale)+" "+Y(level+mult*value(2*Math.PI*u))).join(" ");
  const n=fn==="sin"?1:2;
  const note=ask==="period"?"点線から実線への横幅の変化と一周期の終点。":
    "点線が元の波、実線が移した波。四分の一周ずつ進んだときの高さは "+landmarks.map(p=>p.end).join("、")+"。";
  const ticks=landmarks.map(p=>p.x);
  const other=b>1?{x:x0+w,tex:landmarks[4].u}:null;
  return <>
    <figcaption>
      <span><Formula tex={"y="+source}/></span>
      <span><Formula tex={"y="+expr}/></span>
    </figcaption>
    <svg viewBox="0 0 360 246" role="img" aria-label={note} data-time={t}>
      {[...new Set([lo,d,hi])].map(y=><g key={y}>
        {y!==0&&<line x1={x0} x2={321} y1={Y(y)} y2={Y(y)}
          stroke={y===d?mark:"#ccdae2"} strokeDasharray={y===d?"6 5":"2 4"} strokeWidth="1.4"/>}
        <Label x={21} y={Y(y)} width={40} tex={String(y)} color={y===d&&d?mark:blue}/>
      </g>)}
      <path d={`M${x0} 9 V181 M38 ${Y(0)} H331`} stroke={axis} strokeWidth="1.6" fill="none"/>
      <Label x={64} y={13} width={24} tex="y"/>
      <Label x={344} y={Y(0)} width={23} tex="x"/>
      <path d={`M${x0} 187 H320`} stroke={axis} strokeWidth="1.4"/>
      {ticks.map((tex,i)=>{
        const x=x0+w*i/(4*b);
        if(ask==="period"&&i%2)return null;
        return <g key={i}>
          <path d={`M${x} 187 v5`} stroke={axis} strokeWidth="1.6"/>
          {i>0&&<line x1={x} x2={x} y1={Y(landmarks[i].end)+8} y2="187" stroke="#bccdd7" strokeDasharray="3 4" strokeWidth="1.4"/>}
          <Label x={x} y={217} width={48} tex={tex.replace("\\frac","\\dfrac")} color={i===4&&b!==1?blue:undefined}/>
        </g>;
      })}
      {other&&<>
        <path d={`M${other.x} 187 v5`} stroke={axis} strokeWidth="1.6"/>
        <Label x={other.x} y={217} width={49} tex={other.tex} color={previous}/>
      </>}
      <path d={path(1,1,0)} data-source="" fill="none" stroke={previous} strokeDasharray="6 4" strokeWidth="2.3"/>
      {landmarks.map((p,i)=><circle key={i} cx={x0+w*i/4} cy={Y(p.start)} r="4" fill="white" stroke={previous} strokeWidth="2"/>)}
      <path d={path(width,factor,offset)} data-wave="" fill="none" stroke={blue} strokeWidth="3.1"/>
      {landmarks.map((p,i)=>{
        const x=x0+w*i/4,y=Y(p.start),u=x0+w*i/4*width,v=Y(p.start*factor+offset);
        const focus=i===n&&ask!=="period"||i===4&&ask==="period";
        const k=focus?mark:blue;
        return <g key={i}>
          {focus&&<path d={`M${x} ${y} H${u} V${v}`} fill="none" stroke={mark} strokeWidth="2.4" strokeDasharray="4 3"/>}
          <circle data-landmark={i} cx={u} cy={v} r={focus?6:5} fill={k} stroke="white" strokeWidth="1.5"/>
        </g>;
      })}
    </svg>
  </>;
}
export default function WavePicture({task}:{task:Wave}){
  return <MovingFigure className="wave-picture">
    {reduced=><Graph task={task} reduced={reduced}/>}
  </MovingFigure>;
}
