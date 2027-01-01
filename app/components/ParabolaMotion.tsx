"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";

export type ParabolaTask=
  | {mode:"symmetric"|"width";a:number}
  | {mode:"point"|"shift";h:number;k:number;x:number};

const ink="#183452",teal="#176c82",gold="#97590d",guide="#889fb8";
const clamp=(v:number)=>Math.max(0,Math.min(1,v));

// A quadratic Bézier represents a parabola exactly. The two endpoint
// tangents meet above/below the vertex, at the opposite ordinate.
function arc(x:number,y:number,dx:number,dy:number){
  return `M${x-dx} ${y+dy} Q${x} ${y-dy} ${x+dx} ${y+dy}`;
}

function Width({a,compare,t}:{a:number;compare:boolean;t:number}){
  const X=(x:number)=>180+60*x,Y=(y:number)=>40-30*y;
  const u=compare?clamp(t*2):t;
  // Stop at the same input, then keep one point still and match its height.
  const v=u+(Math.sqrt(-a)-1)*clamp((t-.59)/.41);
  const curve=(c:number)=>arc(X(0),Y(0),60*Math.sqrt(-4.7/c),30*4.7);
  const label=compare?"同じ横座標で高さを比べ、次に同じ高さまでの横幅を比べる。":"原点から左右に同じだけ離れた二点の高さは等しい。";
  return <svg viewBox="0 0 360 222" data-time={t} aria-label={label} role="img">
    <path d="M14 40H346M180 9V183" stroke={guide} strokeWidth="1.5"/>
    <Label x={332} y={20} tex="x" color={ink}/>
    <Label x={200} y={18} tex="y" color={ink}/>
    <Label x={157} y={18} tex="O" color={ink}/>
    <Label x={X(1)} y={18} tex="1" color={ink}/>
    <Label x={X(compare?Math.sqrt(-a):-1)} y={18} tex={String(compare?Math.sqrt(-a):-1)} color={ink}/>
    <path data-tight="" d={curve(a)} stroke={teal} strokeWidth="3.6" fill="none"/>
    {compare&&<path data-wide="" d={curve(-1)} stroke={gold} strokeWidth="3.2" strokeDasharray="9 4" fill="none"/>}
    <circle cx={X(0)} cy={Y(0)} r="4.5" fill={ink}/>
    <path d={`M${X(u)} 40V${Y(a*u*u)}H${X(compare?0:-u)}${compare?"":"V40"}`} stroke={teal} fill="none" strokeDasharray="5 4" strokeWidth="2"/>
    {compare&&<>
      <path d={`M${X(v)} 40V${Y(-v*v)}H${X(u)}`} fill="none" stroke={gold} strokeWidth="2" strokeDasharray="5 4"/>
      <circle data-wide-dot="" cx={X(v)} cy={Y(-v*v)} r="5.8" fill={gold}/>
      <Label x={66} y={203} width={125} tex="y=-x^2" color={gold}/>
    </>}
    {(compare?[1]:[-1,1]).map(s=><circle key={s} data-tight-dot={s} cx={X(s*u)} cy={Y(a*u*u)} r="5.8" fill={teal}/>)}
    {u===1&&<Label x={compare?155:205} y={Y(a)-18} tex={String(a)} color={ink}/>}
    <Label x={compare?246:180} y={203} tex={`y=${a}x^2`} width={155} color={teal}/>
  </svg>;
}

type Translation=Extract<ParabolaTask,{h:number}>;
function Shift({task,t}:{task:Translation;t:number}){
  const {mode,h,k,x}=task;
  const graph=mode==="shift",y=x*x;
  const origin=graph?263:222;
  const X=(u:number)=>origin+43*u,Y=(v:number)=>111-37*v;
  const dx=h*(graph?t:clamp(2*t)),dy=k*(graph?t:clamp(2*t-1));
  const curve=(u:number,v:number)=>arc(X(u),Y(v),43*Math.sqrt(2.55-v),-37*(2.55-v));
  const name=graph?"頂点と曲線上のもう一点が同じ向きに同じ距離だけ動く。":"横の座標を先に、縦の座標を次に変える。";
  return <svg viewBox="0 0 360 222" role="img" aria-label={name} data-time={t}>
    <path d={`M13 111H347M${origin} 12V208`} stroke={guide} strokeWidth="1.5" fill="none"/>
    <Label x={333} y={131} tex="x" color={ink}/>
    <Label x={242} y={17} tex="y" color={ink}/>
    <Label x={origin+19} y={131} tex="O" color={ink}/>
    {graph?<g>
      <path d={curve(0,0)} fill="none" stroke={guide} strokeDasharray="7 5" strokeWidth="2.3"/>
      <path data-curve="" d={curve(dx,dy)} fill="none" stroke={teal} strokeWidth="3.2"/>
      <path d={`M${origin} 111L${X(dx)} ${Y(dy)}`} stroke={teal} strokeDasharray="5 4" strokeWidth="2"/>
      <circle cx={origin} cy={111} r="4.8" stroke={teal} strokeWidth="2" fill="white"/>
      <circle data-vertex="" cx={X(dx)} cy={Y(dy)} r="6.1" fill={teal}/>
      {t===1&&<>
        <Label x={108} y={201} width={120} tex={`(${h},${k})`} color={teal}/>
        <Label x={58} y={152} width={116} tex={`(${x+h},${y+k})`} color={gold}/>
      </>}
    </g>:<>
      <Label x={131} y={48} width={108} tex={`(${x},${y})`} color={ink}/>
      {t===1&&<Label x={67} y={177} width={125} tex={`(${x+h},${y+k})`} color={gold}/>}
    </>}
    <path data-displacement="" d={`M${X(x)} ${Y(y)}${graph?"L"+X(x+dx)+" "+Y(y+dy):"H"+X(x+dx)+"V"+Y(y+dy)}`} fill="none" stroke={gold} strokeDasharray="6 4" strokeWidth="2.5"/>
    {!graph&&<g stroke={gold} fill="none" strokeWidth="2.4">
      {t>=.34&&<path d="M144 69L136 74L144 79"/>}
      {t>=.92&&<path d="M88 121L93 129L98 121"/>}
    </g>}
    <circle cx={X(x)} cy={Y(y)} r="4.8" stroke={ink} strokeWidth="2" fill="white"/>
    <circle data-sample="" cx={X(x+dx)} cy={Y(y+dy)} r="6.1" fill={gold}/>
  </svg>;
}

function Plot({task,reduced}:{task:ParabolaTask;reduced:boolean}){
  const t=useSweep(reduced,task.mode==="width"?3650:2600);
  return "a" in task?<Width a={task.a} compare={task.mode==="width"} t={t}/>:<Shift task={task} t={t}/>;
}
export default function ParabolaMotion({task}:{task:ParabolaTask}){
  return <MovingFigure className="parabola-motion">{reduced=><Plot task={task} reduced={reduced}/>}</MovingFigure>;
}
