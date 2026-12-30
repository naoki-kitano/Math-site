"use client";
import {partsAt,turnParts,type Compound} from "../lib/compound-angle";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
const ink="#183653",axis="#91a4b8",base="#176c82",side="#936114";
const m=String.raw;
function Arrow({x,y,X,Y,color,part}:{x:number;y:number;X:number;Y:number;color:string;part:string}){
  const d=Math.hypot(X-x,Y-y);
  if(d<.001)return null;
  const u=(X-x)/d,v=(Y-y)/d,k=Math.min(10,d*.55);
  return <g data-part={part}>
    <line x1={x} y1={y} x2={X} y2={Y} stroke={color} strokeWidth={Math.min(d,4)}/>
    <path d={`M${X-k*u-k*v*.5} ${Y-k*v+k*u*.5} L${X} ${Y} L${X-k*u+k*v*.5} ${Y-k*v-k*u*.5}`}
      fill="none" stroke={color} strokeWidth={Math.min(d,3.5)} strokeLinejoin="round"/>
  </g>;
}
export function AdditionPlot({task,reduced,start=false}:{task:Compound;reduced:boolean;start?:boolean}){
  const {b}=turnParts(task);
  const t=useSweep(start||reduced,2600);
  const {a,u,hx,hy,x,y}=partsAt(task,start?0:t);
  const horizontal=task.fn==="cos",slope=task.fn==="tan";
  // On the tangent diagram the moving rise can sweep across the
  // entire first angle. Mark it outside the radius. A clockwise
  // turn needs a second arc since it retraces part of that angle.
  const clockwiseSlope=slope&&b<0;
  const r=126,ox=106,oy=clockwiseSlope?207:b<0?114:183;
  const alphaRadius=clockwiseSlope?200:145;
  const startGuide=slope?alphaRadius+5:r;
  const X=(v:number)=>ox+v*r,Y=(v:number)=>oy-v*r;
  const H=X(hx),K=Y(hy),P=X(x),Q=Y(y);
  const ax=(angle:number,d:number)=>ox+d*Math.cos(angle);
  const ay=(angle:number,d:number)=>oy-d*Math.sin(angle);
  const arc=(v:number,w:number,d:number)=>`M${ax(v,d)} ${ay(v,d)} A${d} ${d} 0 0 ${w>v?0:1} ${ax(w,d)} ${ay(w,d)}`;
  const last=a+u;
  // Place the signed label between the two arcs, clear of the
  // original ray even for the smaller turn in the review problem.
  const turnLabel=a+(clockwiseSlope?2*b/3:b/2);
  const labelRadius=clockwiseSlope?173:168;
  const angle=u+a/2;
  const turn=b>0?"反時計回り":"時計回り";
  const vertical=slope&&Math.abs(x)<1e-10;
  const note=start?"半径が1の直角三角形。横の辺は余弦、縦の辺は正弦を表す。":
    "半径を"+turn+"に回す。"+(slope?
      "横軸と破線のなす角がα。回した後の縦の移動を横の移動で割ると傾きになる。横の移動が0なら正接は定義されない。":
      (horizontal?"下に二辺の横の移動を矢印で示す。":"右に二辺の縦の移動を矢印で示す。")+
      (horizontal===(b>0)?"逆向きの分は差し引く。":"同じ向きの長さを足す。"));
  return <svg viewBox="0 0 360 256" className="addition-picture" role="img" aria-label={note}
    data-time={t} data-zero-x={vertical||undefined}>
    <path d={`M26 ${oy} H${horizontal||start||slope?308:331} M${ox} 24 V${oy+19}`} stroke={axis} strokeWidth="1.6"/>
    <Label x={horizontal||start||slope?325:346} y={oy} tex="x" width={25}/>
    <Label x={83} y={18} tex="y" width={24}/>
    {!start&&<>
      <path data-start-ray={slope?"":undefined} d={`M${ox} ${oy} L${ax(a,startGuide)} ${ay(a,startGuide)}`} fill="none" stroke={axis} strokeDasharray="5 4" strokeWidth="2"/>
      {slope&&<g data-start-angle="">
        <path d={arc(0,a,alphaRadius)} stroke={ink} strokeWidth="1.8" fill="none"/>
        <path d={`M${ax(a,alphaRadius-5)} ${ay(a,alphaRadius-5)} L${ax(a,alphaRadius+5)} ${ay(a,alphaRadius+5)}`}
          stroke={ink} strokeWidth="1.8" fill="none"/>
        <Label x={ax(a/2,alphaRadius+22)} y={ay(a/2,alphaRadius+22)} tex={m`\alpha`} width={30}/>
      </g>}
      <path data-rotation="" d={arc(a,last,145)} stroke={ink} strokeWidth="2.3" fill="none"/>
      {Math.abs(u)>.095&&<path d={`M${ax(last-.064*Math.sign(u),139)} ${ay(last-.064*Math.sign(u),139)} L${ax(last,145)} ${ay(last,145)} L${ax(last-.064*Math.sign(u),151)} ${ay(last-.064*Math.sign(u),151)}`}
        stroke={ink} strokeWidth="2.5" strokeLinejoin="round" fill="none"/>}
      {t===1&&b!==0&&<Label x={ax(turnLabel,labelRadius)} y={ay(turnLabel,labelRadius)} tex={b<0?m`-\beta`:m`\beta`} width={48}/>}
    </>}
    {!start&&!slope&&(horizontal?<g>
      <path d={`M${ox} ${oy} V212 M${H} ${K} V239 M${P} ${Q} V239`} stroke={axis} strokeDasharray="4 4" strokeWidth="1.6" fill="none"/>
      <Arrow part="first" x={ox} y={212} X={H} Y={212} color={base}/>
      <Arrow part="second" x={H} y={239} X={P} Y={239} color={side}/>
    </g>:<g>
      <path d={`M${ox} ${oy} H290 M${H} ${K} H323 M${P} ${Q} H323`} stroke={axis} strokeDasharray="4 4" strokeWidth="1.6" fill="none"/>
      <Arrow part="first" x={290} y={oy} X={290} Y={K} color={base}/>
      <Arrow part="second" x={323} y={K} X={323} Y={Q} color={side}/>
    </g>)}
    {!slope&&<>
      <line data-base="" x1={ox} y1={oy} x2={H} y2={K} stroke={base} strokeWidth="4"/>
      <line data-side="" x1={H} y1={K} x2={P} y2={Q} stroke={side} strokeWidth="4"/>
      <path d={arc(u,last,35)} fill="none" stroke={ink} strokeWidth="1.6"/>
      <g className="probe-letter">
        {!start&&<circle cx={ax(angle,57)} cy={ay(angle,57)} r="13" fill="var(--letter-paper,white)"/>}
        <Label x={ax(angle,57)} y={ay(angle,57)} tex={m`\alpha`} width={27}/>
      </g>
    </>}
    {slope&&<>
      <Arrow part="run" x={ox} y={oy} X={P} Y={oy} color={base}/>
      <Arrow part="rise" x={P} y={oy} X={P} Y={Q} color={side}/>
      {vertical&&<Label x={53} y={Q} tex="x=0" color={base} width={80}/>}
    </>}
    <line data-radius="" x1={ox} y1={oy} x2={P} y2={Q} stroke={ink} strokeWidth={vertical?1.5:2.5}/>
    <circle cx={ox} cy={oy} r="3" fill={ink}/>
    <circle data-result="" cx={P} cy={Q} r="5.3" fill={ink}/>
    <Label x={ox-20} y={oy+14} tex="O" width={28}/>
    {start&&<>
      <Label x={(ox+H)/2} y={oy+27} color={base} tex={m`\cos\alpha`} width={82}/>
      <Label x={H+49} y={(oy+Q)/2} color={side} tex={m`\sin\alpha`} width={80}/>
      <Label x={(ox+P)/2-15} y={(oy+Q)/2-13} tex="1" width={22}/>
    </>}
  </svg>;
}
export default function AdditionPicture({task}:{task:Compound}){
  return <MovingFigure className="addition-picture">{reduced=><AdditionPlot task={task} reduced={reduced}/>}</MovingFigure>;
}
