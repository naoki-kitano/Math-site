"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
import {piRatio} from "../lib/radians";
import {closedEnd,coefficients,endAngle,extrema,intersections,radians,type Harmonic,type Heights} from "../lib/harmonic-angle";

const m=String.raw;
const xColor="#176c82",yColor="#936114",teal="#087664",axis="#98acbf",ink="#193858";

function Direction({task,t}:{task:Extract<Harmonic,{mode:"combine"}>;t:number}){
  const {R,r,a,b,cos,sin}=coefficients(task);
  const angle=radians(task.phase),c=Math.cos(angle),s=Math.sin(angle),cy=94,d=81;
  const position=(x:string,y:string)=>m`\left({\color{${xColor}}{${x}}},{\color{${yColor}}{${y}}}\right)`;
  return <svg className="harmonic-picture" data-time={t} viewBox="0 0 368 224" role="img"
    aria-label="左の点の横と縦の座標が二つの係数。どちらも原点からの距離で割ると、角が変わらずに右の単位円上に移る。">
    {[90,278].map((ox,i)=>{
      const radius=i?d*(1-t+t/r):d;
      const x=ox+radius*c,y=cy-radius*s;
      const arcLabel=Math.abs(task.phase)===30||task.phase===150?52:Math.abs(task.phase)===60?32:43;
      const labelX=ox+c*radius*.57-Math.sign(c)*Math.abs(s)*16;
      const labelY=cy-s*radius*.57-Math.sign(s)*Math.abs(c)*16;
      return <g key={i} data-triangle={i}>
        <path d={`M${ox-76} ${cy}h152 M${ox} ${cy-76}v152`} fill="none" stroke={axis} strokeWidth="1.5"/>
        {!!i&&<>
          <circle data-unit="" cx={ox} cy={cy} r={d/r} fill="none" stroke={axis} strokeWidth="2"/>
          <path d={`M${ox} ${cy}l${d*c} ${-d*s}v${d*s}H${ox}`} fill="none" stroke={axis} strokeWidth="1.8" strokeDasharray="5 4"/>
        </>}
        <path d={`M${ox+21} ${cy} A21 21 0 0 ${s<0?1:0} ${ox+21*c} ${cy-21*s}`} fill="none" stroke={teal} strokeWidth="2"/>
        {!i&&<Label x={ox+arcLabel*Math.cos(angle/2)} y={cy-arcLabel*Math.sin(angle/2)} width={24} tex={m`\varphi`}/>}
        <line data-side="x" x1={ox} y1={cy} x2={x} y2={cy} stroke={xColor} strokeWidth="4"/>
        <line data-side="y" x1={x} y1={cy} x2={x} y2={y} stroke={yColor} strokeWidth="4"/>
        <line data-radius="" x1={ox} y1={cy} x2={x} y2={y} stroke={teal} strokeWidth="3.5"/>
        <circle data-point="" cx={x} cy={y} r="5.6" stroke="white" strokeWidth="1.5" fill={teal}/>
        {i?<>
          <line data-measure="" x1={ox} y1={cy} x2={ox-Math.sign(c)*d/r} y2={cy} stroke={teal} strokeWidth="2.5"/>
          <Label x={ox-Math.sign(c)*d/r*.55} y={cy+Math.sign(s)*17} tex="1" color={teal} width={30}/>
        </>
          :<Label x={labelX} y={labelY} tex={R} color={teal} width={60}/>}
        <Label x={ox} y={190} tex={i?position(cos,sin):position(a,b)} width={165}/>
      </g>;
    })}
  </svg>;
}

// The circle and sine graph share a single pixel scale for height. The same
// column on the two rows reads the original angle and the angle after shifting.
const ox=81,cy=86,radius=52,left=155,right=353;
const tick=(angle:number)=>piRatio(angle).replace("\\frac","\\dfrac");
function Plot({task,t}:{task:Heights;t:number}){
  const {phase}=task;
  const end=endAngle(task),span=right-left,theta=end*t,closed=closedEnd(task);
  const X=(a:number)=>left+span*a/end;
  const C=(a:number)=>ox+radius*Math.cos(radians(a+phase));
  const Y=(a:number)=>cy-radius*Math.sin(radians(a+phase));
  const {r,R}=coefficients(task);
  const line=task.mode==="roots"?intersections(task):null;
  const levelY=line?cy-radius*line.target/r:cy;
  const wideLevel=task.mode==="roots"&&task.level==="sqrt3";
  const extremaAt=task.mode!=="roots"?extrema(task):null;
  const marks=line?line.all:extremaAt!.candidates;
  const key=line?line.all:[...extremaAt!.max,...extremaAt!.min];
  const dot=line?yColor:ink;
  const endColor=key.includes(end)?dot:teal;
  // On a full turn an intersection can be close to the first or last tick.
  // The corresponding pair of angles matters more than an extra boundary tick.
  const ticks=[...new Set([0,...marks,end])].sort((a,b)=>a-b)
    .filter(a=>key.includes(a)||key.every(v=>Math.abs(X(v)-X(a))>=35));
  const path=Array.from({length:101},(_,i)=>{
    const u=i*theta/100;
    return (i?"L":"M")+X(u)+" "+Y(u);
  }).join(" ");
  const caption=line?"水平線と交わる点で上下の角が対応する。":"円の一番上と下に届くか、端の高さと比べる。";
  return <svg className="harmonic-picture" data-time={t} viewBox="0 0 380 268" role="img"
    aria-label={"円上の点の高さが右の曲線の高さ。上段は元の角、下段は合成した角。"+caption+(closed?"":"曲線の白い右端は含めない。")}>
    <path d={`M${ox} ${cy-radius}v${2*radius} M${ox-radius} ${cy}H${right+9} M${left} ${cy-radius-8}v${2*radius+16}`} stroke={axis} strokeWidth="1.5" fill="none"/>
    <circle cx={ox} cy={cy} r={radius} fill="none" stroke={axis} strokeWidth="2.2"/>
    <Label x={ox} y={12} width={60} tex={R}/>
    <Label x={ox} y={158} width={66} tex={"-"+R}/>
    <Label x={left} y={10} tex="y" width={22}/>
    {line&&<>
      <line data-level="" x1={wideLevel?42:33} y1={levelY} x2={right+4} y2={levelY} stroke={yColor} strokeWidth="2.2"/>
      <Label x={wideLevel?21:14} y={levelY} width={wideLevel?42:28} tex={line.height} color={yColor}/>
    </>}
    {end!==360&&<path data-domain="" d={`M${C(0)} ${Y(0)}A${radius} ${radius} 0 0 0 ${C(end)} ${Y(end)}`}
       stroke={teal} strokeWidth="5" fill="none"/>}
    <line x1={ox} y1={cy} x2={C(0)} y2={Y(0)} stroke={ink} strokeDasharray="4 4" strokeWidth="2"/>
    <circle cx={C(0)} cy={Y(0)} r="4.2" fill={ink}/>
    <line data-arm="" x1={ox} y1={cy} x2={C(theta)} y2={Y(theta)} stroke={teal} strokeWidth="3"/>
    <line data-height-link="" x1={C(theta)} y1={Y(theta)} x2={X(theta)} y2={Y(theta)} stroke={line&&t===1&&line.all.includes(end)?yColor:teal} strokeWidth="1.9" strokeDasharray="5 3"/>
    <path data-trace="" d={path} fill="none" stroke={teal} strokeWidth="3.4" strokeLinejoin="round"/>
    <circle data-tip="" cx={C(theta)} cy={Y(theta)} r="5.7" fill={teal} stroke="white" strokeWidth="1.4"/>
    {t<1&&<circle data-height="" cx={X(theta)} cy={Y(theta)} r="5.7" fill={teal} stroke="white" strokeWidth="1.4"/>}
    {ticks.map(a=><g key={a} data-angle={a}>
      {a<=theta&&<line x1={X(a)} y1={Y(a)+6} x2={X(a)} y2={164} stroke={axis} strokeWidth="1.7" strokeDasharray="3 4"/>}
      <Label x={X(a)} y={194} width={54} tex={tick(a)}/>
      <Label x={X(a)} y={242} width={54} tex={tick(a+phase)} color={xColor}/>
    </g>)}
    <Label x={102} y={194} width={28} tex={m`\theta`}/>
    <Label x={102} y={242} width={28} tex="u" color={xColor}/>
    {key.map(a=>a<=theta&&a!==360&&<circle key={a} data-circle-hit={a} cx={C(a)} cy={Y(a)} r="5.4" fill={dot} stroke="white" strokeWidth="1.5"/>)}
    {key.map(a=>a<=theta&&<circle data-mark={a} key={a} cx={X(a)} cy={Y(a)} r="5.2" fill={dot} stroke="white" strokeWidth="1.5"/>)}
    <circle data-origin="" cx={left} cy={Y(0)} r="4" fill={key.includes(0)?dot:teal}/>
    {t===1&&<circle data-end="" cx={right} cy={Y(end)} r="5.4" stroke={endColor} fill={closed?endColor:"white"} strokeWidth="2.4"/>}
  </svg>;
}
export function HarmonicPlot({task,reduced}:{task:Harmonic;reduced:boolean}){
  const t=useSweep(reduced,task.mode==="combine"?2100:3550);
  return task.mode==="combine"?<Direction task={task} t={t}/>:<Plot task={task} t={t}/>;
}
export default function HarmonicPicture({task}:{task:Harmonic}){
  return <MovingFigure className="harmonic-picture">{reduced=><HarmonicPlot task={task} reduced={reduced}/>}</MovingFigure>;
}
