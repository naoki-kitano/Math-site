"use client";
import {tank} from "../content/water-model";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type WaterTask={mode:"slope"|"estimate"|"residual"|"squares"};
const ink="#14304c",teal="#006c74",gold="#915100",grey="#6f879b";
const X=(minutes:number)=>46+36*minutes,Y=(litres:number)=>177-5.8*litres;
const {start,end,first,second}=tank;
const x0=X(start.minutes),x1=X(end.minutes),y0=Y(start.litres),y1=Y(end.litres);
const u=X(first.minutes),v=Y(first.estimate),w=Y(first.litres);

function Reading({task,t}:{task:WaterTask;t:number}){
 const slope=task.mode==="slope",residual=task.mode==="residual";
 const readX=u-(u-X(0))*phase(t,.43,.8);
 const obsY=v+(w-v)*phase(t,.45,.79);
 const intro=`${start.minutes}分から${end.minutes}分の間に、水量は${start.litres}リットルから${end.litres}リットルに減る。`;
 const reading=`${first.minutes}分後の予測は${first.estimate}リットル。`;
 return <svg role="img" data-time={t} viewBox="0 0 360 211" fill="none"
   aria-label={intro+(slope?"":reading)+(residual?`観測値${first.litres}は予測より${first.residual}リットル多い。`:"")}>
   <path d="M46 21V177H345" stroke={grey} strokeWidth={1.6}/>
   <Label x={63} y={16} width={28} tex="y" color={ink}/>
   <Label x={335} y={157} width={28} tex="x" color={ink}/>
   <Label x={30} y={194} tex="0" color={ink} width={30}/>
   {(slope?[start,end]:residual?[first]:[start,first,end]).map(({minutes:m,litres:h})=>{
     const y=Y(m===first.minutes?first.estimate:h),x=X(m);
     return <g key={m}>
       <path d={`M46 ${y}H${x}V177`} stroke={grey} strokeDasharray="4 4"/>
       <Label x={x} y={194} tex={String(m)} width={34} color={ink}/>
       {m!==first.minutes&&<Label x={21} y={y} tex={String(h)} width={40} color={ink}/>}
     </g>;
   })}
   <line data-model="" x1={x0} y1={y0} x2={x1} y2={y1} stroke={ink} strokeWidth={2.4}/>
   {[start,end].map(p=><circle key={p.minutes} cx={X(p.minutes)} cy={Y(p.litres)} r={4.6} fill={ink}/>)}
   {slope?<g strokeWidth={3}>
      <line data-run="" x1={x0} y1={y0} x2={x0+(x1-x0)*phase(t,.1,.45)} y2={y0} stroke={teal}/>
      <line data-fall="" x1={x1} y1={y0} x2={x1} y2={y0+(y1-y0)*phase(t,.5,.88)} stroke={gold}/>
      <g opacity={phase(t,.36,.52)}><Label x={(x1+x0)/2} y={26} tex={`+${tank.duration}`} width={58} color={teal}/></g>
      <g opacity={phase(t,.77,.91)}><Label x={329} y={(y0+y1)/2} tex={String(tank.change)} width={58} color={gold}/></g>
   </g>:<>
      <line data-time-guide="" x1={u} x2={u} y1={Y(0)} y2={Y(0)+(v-Y(0))*phase(t,.05,.42)} stroke={teal} strokeWidth={2.6}/>
      <line data-level-guide="" x1={u} x2={residual?X(0):readX} y1={v} y2={v} stroke={teal} strokeWidth={2.6}/>
      <g opacity={residual?1:phase(t,.77,.94)}>
        <Label x={21} y={v} width={40} tex={String(first.estimate)} color={teal}/>
      </g>
      {residual&&<>
        <line data-residual="" x1={u} y1={v} x2={u} y2={obsY} stroke={gold} strokeWidth={3}/>
        <circle cx={u} cy={obsY} r={5.2} fill={gold}/>
        <g opacity={phase(t,.78,.92)}>
          <Label x={u} y={w-24} width={48} tex={String(first.litres)} color={gold}/>
          <Label x={u+43} y={w+1} width={48} tex={`+${first.residual}`} color={gold}/>
        </g>
      </>}
      <circle cx={u} cy={v} r={5} fill="white" stroke={teal} strokeWidth={2.6} opacity={phase(t,.36,.43)}/>
   </>}
 </svg>;
}

function Squares({t}:{t:number}){
 return <svg role="img" data-time={t} viewBox="0 0 360 198" fill="none"
   aria-label="残差はプラス3とマイナス3。0から上下に同じ長さで、二乗するとどちらも9。">
   <path d="M27 101H346" stroke={grey} strokeDasharray="3 4"/>
   <Label x={14} y={101} tex="0" color={ink} width={24}/>
   {[first,second].map(({minutes,residual},i)=>{
     const x=87+i*176,y=101,side=Math.abs(residual)*19,signed=residual*19;
     const top=Math.min(y,y-signed),color=i?gold:teal;
     const length=phase(t,.09,.37),width=phase(t,.41,.79);
     return <g key={i} data-gap={residual}>
       <Label x={x+26} y={i?53:157} tex={`x=${minutes}`} color={ink} width={92}/>
       <line x1={x} x2={x} y1={y} y2={y-signed*length} stroke={color} strokeWidth={4}/>
       <Label x={x-31} y={y-signed/2} color={color} tex={residual<0?String(residual):`+${residual}`} width={47}/>
       <rect x={x} y={top} height={side} width={side*width} stroke={color} strokeWidth={2} opacity={width} fill={i?"#f7e5c6":"#c4e8e6"}/>
       <g opacity={phase(t,.79,.91)}>
          <Label x={x+side/2} y={y-signed/2} color={color} tex={String(residual**2)} width={36}/>
       </g>
     </g>;
   })}
 </svg>;
}

function Sample({task,reduced}:{task:WaterTask;reduced:boolean}){
 const t=useSweep(reduced,3200);
 return task.mode==="squares"?<Squares t={t}/>:<Reading task={task} t={t}/>;
}

export default function WaterReadings({task}:{task:WaterTask}){
 return <MovingFigure className="water-readings">{reduced=><Sample task={task} reduced={reduced}/>}</MovingFigure>;
}
