"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type LatticeTask={mode:"step"|"nonnegative"|"positive"};
const ink="#14304c",teal="#006c74",gold="#915100",axis="#627890";
const X=(a:number)=>91+11*a,Y=(a:number)=>162-11*a;
const locations=[[55,17],[137,54],[167,84],[229,117],[238,198]];
const points=locations.map(([lx,ly],i)=>{
 const k=i-1,a=5*k,b=8-3*k;
 return {k,a,b,x:X(a),y:Y(b),lx,ly};
});

function Model({mode,reduced}:{mode:LatticeTask["mode"];reduced:boolean}){
 const t=useSweep(reduced,3850),all=mode==="step",strict=mode==="positive";
 const words=all?"整数解の一部。0、8の組から右へ5、下へ3ずつ進む。逆向きにも整数解がある。":
   strict?"軸上の点を除くと、両方が正の組は5と5、10と2。":
   "負の成分を持つ点を外す。0と8、5と5、10と2の三組が残る。";
 const shade=phase(t,.18,.62);
 return <svg fill="none" viewBox="0 0 300 218" data-time={t} role="img" aria-label={words}>
   {!all&&<rect x={X(0)+(strict?4:0)} y={34} width={188-(strict?4:0)} height={Y(0)-34-(strict?4:0)} fill={teal} opacity={.055*shade}/>}
   <path d="M13 162H291l-8 -4m8 4l-8 4M91 202V39l-4 8m4-8l4 8" stroke={axis} strokeWidth={1.35}/>
   <Label x={282} y={140} width={31} tex="x" color={ink}/>
   <Label x={110} y={29} width={31} tex="y" color={ink}/>
   <Label x={75} y={181} tex="O" color={ink} width={30}/>
   {points.slice(1).map(({k,x,y},j)=>{
     const prior=points[j],p=all?phase(t,.04+.20*[3,0,1,2][j],.24+.20*[3,0,1,2][j]):1;
     const forward=k>0,ax=forward?prior.x:x,ay=forward?prior.y:y;
     return <line key={k} x1={ax} y1={ay} x2={ax+p*(forward?55:-55)} y2={ay+p*(forward?33:-33)}
       stroke="#8196a8" strokeWidth={1.65} strokeDasharray="4 4"/>;
   })}
   {points.map(({k,a,b,x,y,lx,ly},i)=>{
     const valid=all||(strict?a>0&&b>0:a>=0&&b>=0);
     const show=all&&k!==0?phase(t,.18+.2*[3,0,0,1,2][i],.28+.2*[3,0,0,1,2][i]):1;
     const start=all&&k===0;
     const hide=strict&&(a<0||b<0)?1:valid?0:shade;
     return <g key={k} data-parameter={k} data-accepted={valid?"yes":"no"} opacity={show}>
       <circle cx={x} cy={y} r={4.8} fill="white" stroke={start?gold:hide>.5?axis:teal} strokeWidth={2}/>
       <circle cx={x} cy={y} r={4.8} fill={start?gold:teal} opacity={1-hide}/>
       <g opacity={1-hide}><Label x={lx} y={ly} width={106} tex={`(${a},${b})`} color={start?gold:teal}/></g>
     </g>;
   })}
 </svg>;
}
export default function LatticeSolutions({task}:{task:LatticeTask}){
 return <MovingFigure className="lattice-solutions">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
