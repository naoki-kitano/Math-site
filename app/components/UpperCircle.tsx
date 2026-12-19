"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";

export type UpperTask={mode:"point"|"peak"|"sign"|"reflection"|"height"|"abscissa"};
const ink="#193653",vertical="#176c82",horizontal="#936114",guide="#849caf";
const O=190,B=188,r=143,part=(t:number)=>Math.max(0,Math.min(1,t));
const names={
  point:"半径 15 の上半円をたどって点 P に到着。横座標は −9、縦座標は 12。",
  peak:"単位円を 90 度までたどると、縦軸上の点 (0,1) に着く。",
  sign:"高さ 3/5 の二点のうち、鈍角に対応する左側の点を選ぶ。横座標は −4/5。",
  reflection:"30 度と 150 度の点は縦軸について対称。高さは同じで横座標だけが逆符号になる。",
  height:"高さ sin40° の直線と上半円の交点は 40 度と 140 度。範囲に含むのは 40 度だけ。",
  abscissa:"横座標 −cos40° の直線が上半円と交わるのは、範囲から除いた 140 度の点だけ。",
};
function Radius({peak,t}:{peak:boolean;t:number}){
  const a=(peak?Math.PI/2:Math.atan2(12,-9))*part(t/.58);
  const c=Math.cos(a),s=Math.sin(a);
  const x=O+r*c,y=B-r*s;
  const k=part((t-.58)/.37);
  return <>
    {(!peak||t<.58)&&<path data-turn="" d={`M${O+35} ${B} A35 35 0 0 0 ${O+35*c} ${B-35*s}`} fill="none" stroke={ink} strokeWidth="2"/>}
    <line data-radius="" x1={O} y1={B} x2={x} y2={y} stroke={ink} strokeWidth="3"/>
    {peak?<g opacity={k}>
      <path d={`M${O} ${B-14}h14v14`} fill="none" stroke={ink} strokeWidth="2"/>
      <Label x={O+51} y={B-37} tex={"90^\\circ"} width={68} color={ink}/>
      <Label x={O-26} y={B-r-20} tex="1" color={vertical}/>
    </g>:<g opacity={k}>
      <path d={`M${x} ${B}V${y}H${O}`} stroke={guide} strokeDasharray="4 4" fill="none" strokeWidth="2"/>
      <Label x={O-r*.6} y={B+23} tex="-9" color={horizontal} width={61}/>
      <Label x={O+25} y={B-r*.8} tex="12" color={vertical}/>
      <Label x={133} y={143} tex="15" color={ink}/>
      <Label x={214} y={140} tex={"\\theta"} color={ink}/>
    </g>}
    {k>0&&<>
      <line x1={O} y1={B} x2={O+(x-O)*k} y2={B} stroke={horizontal} strokeWidth="4.8"/>
      <line x1={O} y1={B} x2={O} y2={B+(y-B)*k} stroke={vertical} strokeWidth="4.8"/>
    </>}
    <circle data-tip="" cx={x} cy={y} r="6" fill={ink}/>
    <g opacity={k}><Label x={peak?O+24:O-r*.6-21} y={peak?B-r+25:B-r*.8-17} tex="P" color={ink}/></g>
  </>;
}

type ChordMode=Exclude<UpperTask["mode"],"point"|"peak">;
function Candidates({mode,t}:{mode:ChordMode;t:number}){
  const sign=mode==="sign",side=mode==="abscissa",reflect=mode==="reflection";
  const interval=side||mode==="height";
  const h=sign?3/5:reflect?1/2:Math.sin(40*Math.PI/180);
  const c=Math.sqrt(1-h*h),y=B-h*r,left=O-c*r,right=O+c*r;
  const move=part(t/.65),u=right+(left-right)*move,v=B-166*move;
  const project=part((t-.65)/.31);
  return <>
    {sign&&<path data-quadrant="" d={`M${O} ${B}H${O-r}A${r} ${r} 0 0 1 ${O} ${B-r}Z`} fill={vertical} fillOpacity={.12*project}/>}
    {interval&&<>
      <path data-allowed="" d={`M${right} ${y}A${r} ${r} 0 0 0 ${left} ${y}`} stroke={ink} fill="none" strokeWidth="5"/>
      <Label x={right+25} y={y-18} tex={"40^\\circ"} width={64} color={ink}/>
      <Label x={left-28} y={y-18} tex={"140^\\circ"} width={72} color={ink}/>
    </>}
    {!reflect&&(side?<Label x={left} y={215} tex={"-\\cos40^\\circ"} color={horizontal} width={136}/>:
      <Label x={O+(sign?23:58)} y={y+(sign?31:23)} height={sign?60:28} tex={sign?"\\dfrac35":"\\sin40^\\circ"} color={vertical} width={113}/>)}
    {side?<line data-query="" x1={left} y1={B} x2={left} y2={v} stroke={horizontal} strokeWidth="3.4"/>:
      <line data-query="" x1={right} x2={u} y1={y} y2={y} stroke={vertical} strokeWidth="3.4"/>}
    {[left,right].map((x,i)=>{
      const chosen=i===0;
      const visible=interval||!chosen||move===1;
      const color=sign&&!chosen?guide:ink;
      return <g key={x} opacity={visible?1:0}>
        {!interval&&<g opacity={project}>
          <path d={`M${O} ${B}L${x} ${y}`} stroke={color} strokeWidth="2.4"/>
          <path d={`M${x} ${y}V${B}`} stroke={guide} strokeDasharray="4 4" strokeWidth="1.7"/>
          <line data-foot="" x1={O} y1={B} x2={O+(x-O)*project} y2={B} stroke={sign&&!chosen?guide:horizontal} strokeWidth="4.8"/>
          <Label x={x} y={B+(sign?32:25)} width={126} height={sign?60:28} color={sign&&!chosen?"#536c7d":horizontal}
            tex={(chosen?"-":"")+(sign?"\\dfrac45":"\\cos30^\\circ")}/>
          {reflect&&<Label x={x+(chosen?-16:16)} y={y-24} width={77} tex={chosen?"150^\\circ":"30^\\circ"} color={ink}/>}
        </g>}
        <circle data-candidate={i} cx={x} cy={y} r="6.4" stroke={color} strokeWidth="3" fill={interval&&chosen?"#fff":color}/>
      </g>;
    })}
  </>;
}

function Semicircle({task:{mode},reduced}:{task:UpperTask;reduced:boolean}){
  const t=useSweep(reduced,3600);
  return <svg role="img" aria-label={names[mode]} viewBox={mode==="sign"?"0 0 380 254":"0 0 380 238"} data-time={t}>
    <path d={`M12 ${B}H369M${O} 11V219`} stroke={guide} strokeWidth="1.6"/>
    <path d={`M${O-r} ${B}a${r} ${r} 0 0 1 ${2*r} 0`} stroke={guide} fill="none" strokeWidth="2.8"/>
    <Label x={358} y={167} tex="x" color={ink}/>
    <Label x={O+20} y={16} tex="y" color={ink}/>
    <Label x={O-21} y={B+23} tex="O" color={ink}/>
    {mode==="point"||mode==="peak"?<Radius peak={mode==="peak"} t={t}/>:<Candidates mode={mode} t={t}/>}
  </svg>;
}

export default function UpperCircle({task}:{task:UpperTask}){
  return <MovingFigure className="upper-circle">{reduced=><Semicircle task={task} reduced={reduced}/>}</MovingFigure>;
}
