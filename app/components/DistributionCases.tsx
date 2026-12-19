"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type DistributionCasesTask={mode:"positions"|"support"|"shape"|"means"|"boundary"};
const ink="#14304c",teal="#006c74",gold="#915100";

function Positions({t}:{t:number}){
 const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
 return <svg role="img" data-time={t} viewBox="0 0 346 164" fill="none"
   aria-label="4回のうち2回赤。赤の位置は1と2、1と3、1と4、2と3、2と4、3と4の六通り。">
   {pairs.map(([a,b],i)=>{
     const x=i<3?17:195,y=28+(i%3)*54;
     return <g key={i} data-pair={`${a+1},${b+1}`} opacity={i?phase(t,.14*i,.14*i+.17):1}>
       <rect x={x-16} y={y-22} rx={7} width={166} height={44} fill="#eef4f7"/>
       {[0,1,2,3].map(j=>{
         const red=j===a||j===b,u=x+7+40*j;
         return <g key={j}>
           <circle data-red={red} cx={u} cy={y} r={16} stroke={red?"#ac3737":"#657d8b"} fill={red?"#fbdcdb":"white"} strokeWidth={2}/>
           <Label x={u} y={y} width={31} words={red?"赤":"白"} color={red?"#952727":ink}/>
         </g>;
       })}
     </g>;
   })}
 </svg>;
}

function Support({t}:{t:number}){
 const x=(v:number)=>48+29*v;
 const right=9-3*phase(t,.26,.81);
 return <svg role="img" aria-label="密度は0から6まで6分の1、ほかは0。4から9で面積があるのは4から6の部分だけ。" data-time={t} viewBox="0 0 348 204" fill="none">
   <path d="M12 160H336M48 169V43" stroke="#627e94" strokeWidth={1.4}/>
   <rect x={x(0)} y={77} width={x(6)-x(0)} height={83} fill="#edf4fa"/>
   <rect data-area="" x={x(4)} y={77} width={x(6)-x(4)} height={83} fill="#98d6d1" opacity={phase(t,.08,.55)}/>
   <path d="M48 77H222M222 160H330M16 160H48" stroke={ink} strokeWidth={2.6}/>
   <path d="M164 77V160M222 77V160" stroke={teal} strokeWidth={2} strokeDasharray="4 3"/>
   <path d="M164 56V41H309V56" stroke={gold} strokeWidth={2}/>
   <Label x={236} y={19} width={164} tex={"4\\le X\\le9"} color={gold}/>
   <line data-width="" x1={x(4)} y1={62} x2={x(right)} y2={62} stroke={teal} strokeWidth={4}/>
   <Label x={21} y={77} tex={"\\dfrac16"} height={60} width={36} color={ink}/>
   <Label x={52} y={22} tex="f(x)" color={ink} width={70}/>
   <Label x={332} y={140} tex="x" width={30} color={ink}/>
   {[0,4,6,9].map(v=><Label x={x(v)} key={v} y={181} tex={String(v)} color={ink}/>)}
 </svg>;
}

// Equal scales for the whole sweep. Sum over successes, including both endpoints.
function binomialMass(p:number){
 let choose=1;
 return Array.from({length:41},(_,k)=>{
   if(k>0)choose=choose*(41-k)/k;
   return choose*p**k*(1-p)**(40-k);
 });
}
const symmetric=binomialMass(.5);
function Shape({t}:{t:number}){
 const p=(50+Math.round(45*phase(t,.08,.83)))/100;
 const x=(k:number)=>46+k*7;
 const y=(q:number)=>149-q*390;
 return <svg role="img" aria-label="40回の成功回数。成功確率0.5では20回の左右で対称。0.95では右端の40回付近に集まり、左に裾を引く。" data-time={t} viewBox="0 0 362 186" fill="none">
   {[.1,.2].map(q=><g key={q}>
      <path d={`M41 ${y(q)}H334`} stroke="#d6e0e9"/>
      <Label x={21} y={y(q)} tex={String(q)} color={ink} width={40}/>
   </g>)}
   <path d="M39 35V149H335" stroke="#637c94" strokeWidth={1.4}/>
   <Label x={66} y={17} width={127} tex="P(X=k)" color={ink}/>
   {([[.5,symmetric,teal],[p,binomialMass(p),gold]] as const).map(([value,heights,color],i)=>
     <g key={i} data-chance={value} opacity={i?phase(t,.08,.34):1}>
       {heights.map((q,k)=><rect key={k} x={x(k)-3} y={y(q)} width={6} height={390*q} fill={color}/>)}
       <Label x={i?233:113} y={i?35:47} tex={`p=${value}`} color={color} width={100}/>
     </g>
   )}
   {[0,10,20,30,40].map(k=><Label key={k} x={x(k)} y={169} width={34} tex={String(k)} color={ink}/>)}
   <Label x={349} y={148} width={23} tex="k" color={ink}/>
 </svg>;
}

function Means({t}:{t:number}){
 const n=4+Math.round(12*phase(t,.13,.81));
 const x=(v:number)=>180+20*(v-40);
 return <svg role="img" data-time={t} viewBox="0 0 360 198" fill="none"
   aria-label="標本平均の分布。4個なら標準誤差は2、16個なら1。同じ平均40を中心に、個数を4倍にすると横の広がりは半分になる。">
   <path d="M16 150H344M180 22V150" stroke="#9bb0bf" strokeDasharray="4 3"/>
   {([[4,teal],[n,gold]] as const).map(([count,color],i)=>{
     const se=4/Math.sqrt(count);
     const points=Array.from({length:161},(_,j)=>{
       const m=32+j/10;
       return `${x(m)},${150-(120/se)*Math.exp(-.5*((m-40)/se)**2)}`;
     });
     return <g key={i} data-sample-size={count} opacity={i?phase(t,.10,.29):1}>
       <polyline points={points.join(" ")} stroke={color} strokeWidth={2.5}/>
       <line data-spread="" x1={x(40-se)} x2={x(40+se)} y1={i?161:151} y2={i?161:151} strokeWidth={5} stroke={color} strokeLinecap="butt"/>
       <Label x={i?281:79} y={48} color={color} width={108} tex={`n=${count}`}/>
       <g opacity={i?phase(t,.8,.92):1}><Label x={i?281:79} y={75} color={color} width={102} tex={i?"\\mathrm{SE}=1":"\\mathrm{SE}=2"}/></g>
     </g>;
   })}
   {[36,38,40,42,44].map(v=><g key={v}>
     <path d={`M${x(v)} 148v6`} stroke={ink}/>
     <Label x={x(v)} y={180} width={40} tex={String(v)} color={ink}/>
   </g>)}
   <Label x={343} y={127} width={31} tex={"\\bar x"} color={ink}/>
 </svg>;
}

function Boundary({t}:{t:number}){
 const x=(k:number)=>45+44*(k-71);
 const slide=phase(t,.18,.8);
 const boundary=x(74+.5*slide);
 // The right endpoint of the selected bars is half a unit beyond 74.
 let probability=.8**400;
 for(let k=0;k<71;k++)probability*=.25*(400-k)/(k+1);
 const bars=Array.from({length:7},(_,i)=>{
   const q=probability,k=71+i;
   probability*=.25*(400-k)/(k+1);
   return {k,q};
 });
 return <svg role="img" data-time={t} viewBox="0 0 358 195" fill="none"
   aria-label="71回から77回を拡大。74回以下には74の棒も含むので、境界を74の中心から右端の74.5まで動かす。">
   {bars.map(({k,q})=><g key={k}>
     <rect data-count={k} x={x(k)-22} width={44} height={2300*q} y={157-2300*q} fill={k>74?"#eff4fa":k===74?"#76cbc5":"#bce5e2"} stroke={k>74?"#8098a9":teal} strokeWidth={1.5}/>
     <Label x={x(k)} y={177} tex={String(k)} width={36} color={ink}/>
   </g>)}
   <path d="M12 157H347" stroke={ink} strokeWidth={1.7}/>
   <Label x={343} y={129} tex="k" width={20} color={ink}/>
   <Label x={75} y={44} tex="P(X=k)" width={120} color={ink}/>
   <line x1={x(74)} x2={x(74)} y1={54} y2={157} stroke={ink} strokeDasharray="4 3" strokeWidth={1.6}/>
   <line data-edge-at="" x1={boundary} x2={boundary} y1={37} y2={157} stroke={gold} strokeWidth={3.5}/>
   <Label x={187} y={18} tex={"74\\to74.5"} width={131} color={gold}/>
 </svg>;
}

function Sample({task,reduced}:{task:DistributionCasesTask;reduced:boolean}){
 const t=useSweep(reduced,3400);
 if(task.mode==="means")return <Means t={t}/>;
 if(task.mode==="boundary")return <Boundary t={t}/>;
 if(task.mode==="shape")return <Shape t={t}/>;
 return task.mode==="positions"?<Positions t={t}/>:<Support t={t}/>;
}

export default function DistributionCases({task}:{task:DistributionCasesTask}){
 return <MovingFigure className="distribution-cases">{reduced=><Sample task={task} reduced={reduced}/>}</MovingFigure>;
}
