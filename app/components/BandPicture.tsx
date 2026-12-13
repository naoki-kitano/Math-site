"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
import {bandAngle,bandData,type Band} from "../lib/trig-band";

const ink="#193957",axis="#8b9caf",teal="#00745f",edge="#974b00",blue="#155985";
const m=String.raw;
const large=(tex:string)=>tex.replace("\\frac","\\dfrac");
const alpha=(a:number)=>Math.PI*a/180;
const radius=70,height=103,rail=216;
const px=(a:number)=>180+radius*Math.cos(alpha(a));
const py=(a:number)=>height-radius*Math.sin(alpha(a));
const origin=67,span=246;
const X=(a:number,end:number)=>origin+span*a/end;
const Y=(v:number)=>112-24*v;
const clip=Math.atan(3)*180/Math.PI;

// Each branch stops at the edge of the window. A vertical line at
// an asymptote is only a guide. Never join samples on opposite sides.
function branchPath(lo:number,hi:number,end:number){
  const middle=180*Math.round((lo+hi)/360);
  const begin=Math.max(lo,middle-clip),finish=Math.min(hi,middle+clip);
  if(begin>=finish)return;
  const n=Math.ceil((finish-begin)/1.5);
  return Array.from({length:n+1},(_,i)=>{
    const a=begin+(finish-begin)*i/n;
    return (i?"L":"M")+X(a,end)+" "+Y(Math.tan(alpha(a)));
  }).join("");
}
function trace(lo:number,hi:number){
  if(hi<=lo)return;
  const n=Math.ceil((hi-lo)/180);
  let path="M"+px(lo)+" "+py(lo);
  for(let i=1;i<=n;i++){
    const a=lo+(hi-lo)*i/n;
    path+=` A${radius} ${radius} 0 0 0 ${px(a)} ${py(a)}`;
  }
  return path;
}
export function BandPlot({task,reduced,boundaries=false}:{task:Band;reduced:boolean;boundaries?:boolean}){
  const data=bandData(task);
  const {end,coordinate:k,points,spans,roots,poles,value,closed,line}=data;
  const tan=task.fn==="tan",cos=task.fn==="cos";
  const t=useSweep(boundaries||reduced,4200+poles.length*500);
  const head=bandAngle(points,t),x=(d:number)=>X(d,end);
  const active=spans.some(s=>(head>s.lo||head===s.lo&&s.left)&&(head<s.hi||head===s.hi&&s.right));
  const bounds=[0,...poles,end];
  const reading=Math.tan(alpha(head));
  const current=active?teal:ink;
  const note=(tan?"正接のグラフを漸近線で分け、条件に合う部分":"単位円を反時計回りにたどり、条件に合う弧")+
    "と、その角の区間を下の数直線に同じ色で示す。白い丸の端は含まない。";
  return <svg className="band-picture" viewBox="0 0 360 284" role="img" aria-label={boundaries?"単位円と縦線の交点に対応する二つの角を下の数直線に示す。":note} data-time={t}>
    {tan?<g>
      <path d={`M${origin} 35 V193 M${origin} 112 H325`} fill="none" stroke={axis} strokeWidth="1.6"/>
      <Label x={85} y={15} width={125} tex={m`y=\tan\theta`}/>
      <Label x={343} y={112} width={24} tex={m`\theta`}/>
      {poles.map(a=><line key={a} data-pole={a} x1={x(a)} x2={x(a)} y1="29" y2={rail}
        stroke={edge} strokeWidth="2" strokeDasharray="5 4"/>)}
      {bounds.slice(1).map((b,i)=><path key={b} data-branch=""
        d={branchPath(bounds[i],b,end)} stroke={axis} strokeWidth="2.5" fill="none"/>)}
      <line data-level="" x1={origin} x2={origin+span} y1={Y(k)} y2={Y(k)} stroke={blue} strokeWidth="2"/>
      <Label x={33} y={Y(k)} width={66} tex={large(value)} color={blue}/>
    </g>:<g>
      <path d="M92 103 H268 M180 15 V192" fill="none" stroke={axis} strokeWidth="1.6"/>
      <Label x={283} y={height} width={25} tex="x"/>
      <Label x={cos&&k>0?154:206} y={14} width={25} tex="y"/>
      <circle cx="180" cy={height} r={radius} fill="none" stroke={axis} strokeWidth="2.3"/>
      <path data-level="" d={cos?`M${180+radius*k} 15 V191`:`M103 ${height-radius*k} H268`}
        fill="none" stroke={blue} strokeWidth="2"/>
      <Label x={cos?54:52} y={cos?35:height-radius*k} width={cos?105:102} tex={large(line)} color={blue}/>
    </g>}
    <line x1={origin} x2={origin+span} y1={rail} y2={rail} stroke={axis} strokeWidth="2"/>
    <Label x={343} y={rail} tex={m`\theta`} width={23}/>
    {!boundaries&&spans.map(s=>{
      if(head<=s.lo)return null;
      const hi=Math.min(s.hi,head);
      const segment=tan?branchPath(s.lo,hi,end):trace(s.lo,hi);
      return <g key={s.lo} data-band={s.lo}>
        {segment&&<path data-arc="" d={segment} stroke={teal} fill="none" strokeWidth="5"/>}
        <line data-span="" x1={x(s.lo)} x2={x(hi)} y1={rail} y2={rail} stroke={teal} strokeWidth="5"/>
      </g>;
    })}
    {t<1&&<g>
      {tan?<line x1={x(head)} x2={x(head)} y1={Y(Math.max(-3,Math.min(3,reading)))} y2={rail}
        stroke={current} strokeWidth="1.5" strokeDasharray="3 3" visibility={poles.includes(head)?"hidden":"visible"}/>:
        <line x1="180" y1={height} x2={px(head)} y2={py(head)} stroke={current} strokeWidth="1.8"/>}
      {(!tan||Math.abs(reading)<=3)&&<circle data-cursor="" cx={tan?x(head):px(head)} cy={tan?Y(reading):py(head)}
        r="5.2" fill={current}/>}
      <circle data-reading="" cx={x(head)} cy={rail} r="5.2" fill={current}/>
    </g>}
    {tan&&<circle data-open-end="" cx={x(end)} cy={Y(0)} r="5.4" stroke={k===0?blue:axis} strokeWidth="2.3" fill="white"/>}
    {roots.map(a=><circle key={a} data-limit={a} cx={tan?x(a):px(a)} cy={tan?Y(k):py(a)}
      r="5.4" stroke={blue} strokeWidth="2.3" fill={closed?blue:"white"}/>)}
    {points.map(({a,label,included,boundary,pole,adjacent},i)=>{
      const marked=(!boundaries&&adjacent)||pole||boundary;
      const color=pole?edge:boundary?blue:ink;
      const above=!tan&&(a===end||cos&&a===0);
      const dx=!tan?0:(i&&x(a)-x(points[i-1].a)<29?5:0)-(i+1<points.length&&x(points[i+1].a)-x(a)<29?5:0);
      return <g key={a} data-end={a}>
        {marked?<circle cx={x(a)} cy={rail} r="5" stroke={color} strokeWidth="2.4" fill={included?color:"white"}/>:
          <path d={`M${x(a)} ${rail-5} v10`} stroke={ink} strokeWidth="1.8"/>}
        <Label x={x(a)+dx} y={above?193:251} width={50} tex={large(label)} color={color}/>
      </g>;
    })}
  </svg>;
}
export default function BandPicture({task}:{task:Band}){
  return <MovingFigure className="band-picture">{reduced=><BandPlot task={task} reduced={reduced}/>}</MovingFigure>;
}
