"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type RecurrenceStepsTask={mode:"rules"|"layers"|"positive"|"negative"|"constant"};
const ink="#14304c",teal="#006c74",gold="#915100";

function Branch({t}:{t:number}){
 const difference=phase(t,.84,.98);
 return <svg role="img" aria-label="二つの規則で5の次はどちらも11。11に6を足すと17、11を2倍して1を足すと23。第3項で異なる。" viewBox="0 0 322 209" data-time={t} fill="none">
   <path d="M9 42H312M53 6V202" stroke="#b8cad7" strokeWidth={1.5}/>
   <Label x={26} y={22} tex="n" color={ink}/>
   {[0,1,2].map(i=><Label key={i} x={80+106*i} y={22} tex={String(i+1)} color={ink}/>)}
   {[0,1].map(i=>{
     const y=95+78*i,color=i?gold:teal;
     return <g key={i}>
       <Label x={26} y={y} tex={i?"b_n":"a_n"} color={color}/>
       {[0,1].map(j=>{
         const f=phase(t,.015+j*.43,.28+j*.43);
         const x=102+106*j,u=x+55*f;
         return <g key={j} data-operation={i?"multiply-add":"add"} opacity={Math.min(1,5*f)}>
           <Label x={x+27} y={y-32} width={99} color={color} tex={i?"\\times 2+1":"+6"}/>
           <path d={`M${x} ${y}H${u}m-7 -5 7 5 -7 5`} stroke={color} strokeWidth={2.2} strokeLinejoin="round"/>
         </g>;
       })}
       {[5,11,i?23:17].map((v,j)=><g key={j} opacity={j?phase(t,.26+.43*(j-1),.4+.43*(j-1)):1} data-value={v}>
         {j===2&&<rect x={269} y={y-20} width={46} height={40} rx={6} stroke={color} opacity={difference} strokeWidth={2}/>}
         <Label x={80+106*j} y={y} tex={String(v)} color={color}/>
       </g>)}
     </g>;
   })}
 </svg>;
}

function Layers({t}:{t:number}){
 const side=36,x=82,y=45;
 return <svg role="img" aria-label="一辺1の正方形の外に3個、5個、7個を順に並べると一辺4の正方形になる。足した個数は4の二乗から1を引いた15。" viewBox="0 0 300 209" data-time={t} fill="none">
   <rect x={x} y={y} width={side} height={side} stroke="#68869b" strokeDasharray="4 3" strokeWidth={1.6}/>
   <Label x={x+side/2} y={y+side/2} tex="1" color={ink}/>
   {[1,2,3].map(i=>{
     const color=i===2?gold:teal;
     return <g key={i} data-layer={i} opacity={phase(t,.035+.293*(i-1),.29+.293*(i-1))}>
       {Array.from({length:2*i+1},(_,j)=><rect key={j} data-unit="" x={x+side*Math.min(i,j)} y={y+side*Math.min(i,2*i-j)}
         width={side} height={side} fill={color} fillOpacity={.17} stroke={color} strokeWidth={1.6}/>)}
       <path d={`M${x+side*(i+.5)} 32V41`} stroke={color} strokeWidth={2}/>
       <Label x={x+side*(i+.5)} y={16} tex={String(2*i+1)} color={color}/>
     </g>;
   })}
   <g opacity={phase(t,.86,.99)}>
     <path d="M64 45H74M69 45V189M64 189H74" stroke={ink} strokeWidth={1.6}/>
     <Label x={43} y={117} tex="4" color={ink}/>
   </g>
 </svg>;
}
function Differences({negative,t}:{negative:boolean;t:number}){
 const a=negative?1:3,p=negative?-2:2,scale=negative?9.5:27;
 const origin=negative?144:78,end=(v:number)=>origin+v*scale;
 const deltas=[5-a,p*(5-a),p*p*(5-a)];
 const words=negative?"1からの差は4、マイナス8、16。左右に反転しながら長さが2倍になる。":"3からの差は2、4、8。右に向いたまま長さが2倍になる。";
 return <svg role="img" aria-label={words} viewBox="0 0 330 223" data-time={t} fill="none">
   <path d={`M${origin} 8V187`} stroke="#62778b" strokeWidth={1.8} strokeDasharray="4 3"/>
   <path d="M46 188H318" stroke={ink} strokeWidth={1.4}/>
   <Label x={origin} y={205} tex={String(a)} color={ink}/>
   {deltas.map((d,i)=>{
     const color=d<0?gold:teal,y=41+i*57,start=.06+.443*(i-1);
     const u=i?phase(t,start,start+.13):1,v=i?phase(t,start+.13,start+.36):1;
     const prior=i?deltas[i-1]:d,moving=prior+v*(d-prior),x=end(moving),h=y-(1-u)*57;
     const head=Math.sign(moving)*Math.min(7,Math.abs(x-origin)*.4);
     const appear=i?phase(t,start+.36,start+.435):1;
     return <g key={i} data-delta={d}>
       <path data-change="" d={`M${origin} ${h}H${x}m${-head} ${-Math.abs(head)*.7} L${x} ${h}l${-head} ${Math.abs(head)*.7}`}
         stroke={moving<0?gold:teal} opacity={u} strokeWidth={3} strokeLinejoin="round"/>
       <g data-final="" opacity={appear}>
         <path d={`M${end(d)} ${y+5}`+(!negative&&i<2?`V${y+20}M${end(d)} ${y+51}`:"")+"V192"} stroke="#869fb0" strokeWidth={1.25} strokeDasharray="3 4"/>
         <Label x={22} y={y} tex={`a_${i+1}`} color={ink}/>
         <Label x={end(d/2)} y={y-21} width={54} tex={d>0?`+${d}`:String(d)} color={color}/>
         <Label x={end(d)} y={205} tex={String(a+d)} color={ink}/>
       </g>
     </g>;
   })}
 </svg>;
}
function FirstTerm({t}:{t:number}){
 const shift=phase(t,.12,.7),delta=4*shift,x=(s:number)=>48+13*s;
 return <svg role="img" aria-label="上段の和は3、8、15。各点を右に4ずらすと下段は7、12、19。0からの長さだけ4増え、二つ目と三つ目の区間の長さは5と7のまま。" viewBox="0 0 328 174" data-time={t} fill="none">
   {[3,8,15].map(v=><path key={v} d={`M${x(v)} 76L${x(v+delta)} 101`} stroke="#8ba6b9" strokeDasharray="4 3" strokeWidth={1.5}/>)}
   {[0,1].map(i=>{
     const y=31+93*i,offset=i?delta:0,ends=[0,3+offset,8+offset,15+offset];
     const appear=i?phase(t,.7,.85):1;
     return <g key={i} data-sums={i}>
       <Label x={19} y={y+29} width={36} tex={i?"S_n":"T_n"} color={ink}/>
       <Label x={x(0)} y={y+30} width={32} tex="0" color={ink}/>
       {ends.slice(1).map((value,j)=>{
         const a=x(ends[j]),b=x(value),color=j===0?gold:teal;
         return <g key={j}>
           <rect data-interval="" x={a} y={y-15} width={b-a} height={30} rx={4} fill={color} fillOpacity={.1} stroke={color} strokeWidth={1.7}/>
           <g opacity={j?1:appear}>
             <Label x={(a+b)/2} y={y} width={36} color={color} tex={String([3+4*i,5,7][j])}/>
           </g>
           <g opacity={appear}>
             <Label x={b} y={y+30} width={38} color={ink} tex={String([3,8,15][j]+4*i)}/>
           </g>
         </g>;
       })}
     </g>;
   })}
 </svg>;
}

function Model({task,reduced}:{task:RecurrenceStepsTask;reduced:boolean}){
 const t=useSweep(reduced,4100);
 if(task.mode==="positive"||task.mode==="negative")return <Differences negative={task.mode==="negative"} t={t}/>;
 if(task.mode==="constant")return <FirstTerm t={t}/>;
 return task.mode==="rules"?<Branch t={t}/>:<Layers t={t}/>;
}
export default function RecurrenceSteps({task}:{task:RecurrenceStepsTask}){
 return <MovingFigure className="recurrence-steps">{reduced=><Model task={task} reduced={reduced}/>}</MovingFigure>;
}
