"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
import {phase} from "../lib/chapter-geometry";

export type HeightTask={mode:"inside"|"outside"|"diagonal"|"tower"|"survey"};
const teal="#176c82",gold="#936114",ink="#183452",soft="#738ba4";
function corner(x:number,y:number,side=1,above=1){
  return <path d={`M${x} ${y-11*above}h${11*side}v${11*above}`} fill="none" stroke={ink} strokeWidth="1.9"/>;
}

// Extend the base first, so the foot still lands on the line AB at an obtuse angle.
function Altitude({outside,t}:{outside:boolean;t:number}){
  const u=outside?32:44,A=outside?153:48,B=A+6*u,y=outside?119:143;
  const X=A+(outside?-1:1)*2*u*Math.sqrt(3),Y=y-2*u;
  const extender=outside?phase(t,.03,.33):1;
  const drop=phase(t,outside?.35:.08,.87);
  const offset=outside?-1:1;
  return <svg role="img" data-time={t} viewBox={outside?"0 0 384 163":"0 0 360 192"}
     aria-label={outside?"A の左へ延長した直線上に垂線の足 H がくる。角 CAH は 30 度。":"角 A は 30 度。C から辺 AB へ垂線を下ろした長さが高さ h。"}>
    <path d={`M${A} ${y}L${X} ${Y}L${B} ${y}Z`} stroke={ink} strokeWidth="2.5" fill="#f1f6fa"/>
    <line data-base="" x1={A} y1={y} x2={B} y2={y} stroke={gold} strokeWidth="4"/>
    {outside&&<line data-extension="" x1={A} y1={y} x2={A+(X-A)*extender} y2={y} stroke={soft} strokeWidth="2.5" strokeDasharray="6 4"/>}
    <path d={`M${A+offset*27} ${y}A27 27 0 0 ${outside?1:0} ${A+offset*27*Math.sqrt(3)/2} ${y-13.5}`}
      fill="none" stroke={teal} strokeWidth="2.6"/>
    <line data-drop="" x1={X} y1={Y} x2={X} y2={Y+2*u*drop} stroke={teal} strokeWidth="3.9"/>
    <Label x={X} y={Y-24} tex="C" color={ink}/>
    <Label x={A} y={y+22} tex="A" color={ink}/>
    <Label x={B} y={y+22} tex="B" color={ink}/>
    <Label x={(A+B)/2-(outside?0:27)} y={y+22} tex="6" color={gold}/>
    <Label x={outside?A-24:(A+X)/2-8} y={outside?y-30:(y+Y)/2-20} tex="4" color={ink}/>
    <Label x={A+offset*(outside?71:89)} y={y-(outside?17:20)} width={57} tex={"30^\\circ"} color={teal}/>
    {drop===1&&<>
      {corner(X,y,outside?1:-1)}
      <Label x={X} y={y+22} tex="H" color={teal}/>
      <Label x={X+offset*22} y={Y+u+5} tex="h" color={teal}/>
    </>}
  </svg>;
}
function Tower({t}:{t:number}){
  const high=phase(t,.04,.53),low=phase(t,.61,.96);
  return <svg role="img" viewBox="0 0 340 249" data-time={t}
    aria-label="目 E から水平に引いた線の高さを Q とする。塔 FT は、目より上の QT と目の高さに等しい FQ に分かれる。">
    <path d="M49 211H253M79 211V187L239 27V211" stroke={ink} strokeWidth="2.5" fill="none"/>
    <path d="M79 187H239" stroke={ink} strokeDasharray="6 4" strokeWidth="2.4" fill="none"/>
    <path d="M109 187A30 30 0 0 0 100.2132 165.7868" fill="none" stroke={ink} strokeWidth="2.6"/>
    {corner(239,187,-1)}
    <line data-sight="" x1="239" y1="187" x2="239" y2={187-160*high} stroke={teal} strokeWidth="5"/>
    <line data-eye="" x1="239" y1="187" x2="239" y2={187+24*low} stroke={gold} strokeWidth="5"/>
    <path d="M289 27h10V211h-10" fill="none" stroke={soft} strokeWidth="2"/>
    <Label x={318} y={119} tex="H" color={ink}/>
    <Label x={58} y={187} tex="E" color={ink}/>
    <Label x={258} y={22} tex="T" color={ink}/>
    <Label x={211} y={165} tex="Q" color={ink}/>
    <Label x={239} y={231} tex="F" color={ink}/>
    <Label x={266} y={112} tex="h" color={teal}/>
    <Label x={270} y={197} tex="1.5" color={gold} width={58}/>
    <Label x={146} y={161} tex={"45^\\circ"} color={ink} width={60}/>
    <Label x={159} y={231} tex="10" color={ink}/>
  </svg>;
}

function Survey({t}:{t:number}){
  const a=phase(t,.08,.45),b=phase(t,.51,.92);
  return <svg role="img" viewBox="0 0 358 211" data-time={t}
    aria-label="測った辺 AB の向かいは直角 C。求める辺 AC の向かいは角 B の 45 度。">
    <path d="M43 169L179 33L315 169Z" fill="#f1f6fa" stroke={ink} strokeWidth="2.6"/>
    <path d="M73 169A30 30 0 0 0 64.213 147.787" fill="none" stroke={ink} strokeWidth="2.6"/>
    <path d="M167 45l12 12l12 -12" fill="none" stroke={teal} strokeWidth="3.2"/>
    <line data-ground="" x1="43" y1="169" x2={43+272*a} y2="169" stroke={teal} strokeWidth="4.1"/>
    <path d="M285 169A30 30 0 0 1 293.787 147.787" fill="none" stroke={gold} strokeWidth="3"/>
    <line data-bank="" x1="43" y1="169" x2={43+136*b} y2={169-136*b} stroke={gold} strokeWidth="4.1"/>
    <Label x={24} y={174} tex="A" color={ink}/>
    <Label x={334} y={174} tex="B" color={gold}/>
    <Label x={179} y={15} tex="C" color={teal}/>
    <Label x={113} y={142} tex={"45^\\circ"} color={ink} width={60}/>
    <Label x={245} y={142} tex={"45^\\circ"} color={gold} width={60}/>
    <Label x={179} y={191} tex="8" color={teal}/>
    <Label x={84} y={87} tex="x" color={gold}/>
  </svg>;
}

function Diagonal({t}:{t:number}){
  const a=phase(t,.04,.28),up=phase(t,.32,.56),down=phase(t,.61,.9);
  return <svg role="img" viewBox="0 0 324 234" data-time={t}
    aria-label="長さ 8 の対角線 AC を底辺とする上の三角形の高さは 3、下の三角形の高さは 4。">
    <path d="M65 104L125 32L257 104Z" fill={teal} fillOpacity={.12*up}/>
    <path d="M65 104L195 200L257 104Z" fill={gold} fillOpacity={.13*down}/>
    <path d="M65 104L125 32L257 104L195 200Z" fill="none" stroke={ink} strokeWidth="2.4"/>
    <line data-split="" x1="65" y1="104" x2={65+192*a} y2="104" stroke={ink} strokeWidth="3"/>
    <line data-upper="" x1="125" y1="32" x2="125" y2={32+72*up} stroke={teal} strokeWidth="4"/>
    <line data-lower="" x1="195" y1="200" x2="195" y2={200-96*down} stroke={gold} strokeWidth="4"/>
    {up===1&&corner(125,104,-1)}
    {down===1&&corner(195,104,1,-1)}
    <Label x={44} y={104} tex="A" color={ink}/>
    <Label x={125} y={15} tex="B" color={teal}/>
    <Label x={278} y={104} tex="C" color={ink}/>
    <Label x={195} y={219} tex="D" color={gold}/>
    {a===1&&<Label x={157} y={125} tex="8" color={ink}/>}
    {up===1&&<Label x={145} y={73} tex="3" color={teal}/>}
    {down===1&&<Label x={172} y={155} tex="4" color={gold}/>}
  </svg>;
}

function Scene({mode,reduced}:HeightTask&{reduced:boolean}){
  const t=useSweep(reduced,mode==="diagonal"?3800:3150);
  if(mode==="diagonal")return <Diagonal t={t}/>;
  if(mode==="survey")return <Survey t={t}/>;
  if(mode==="tower")return <Tower t={t}/>;
  return <Altitude outside={mode==="outside"} t={t}/>;
}
export default function Heights({task}:{task:HeightTask}){
  return <MovingFigure className="heights">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
