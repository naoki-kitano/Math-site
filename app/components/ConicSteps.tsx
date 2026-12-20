"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {between,ink,teal,gold,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {ellipseModel,hyperbolaModel,parabolaModel,type EllipseTask,type HyperbolaTask,type ParabolaTask,type ConicTask} from "../content/conic-constructions";
export type {ConicTask};

const guide="#7892ac",o:Point=[178,108];
const map=(scale:number)=>([x,y]:Point):Point=>[o[0]+scale*x,o[1]-scale*y];
function Axes({cy=108,origin=[159,cy+20]}:{cy?:number;origin?:Point}){
  return <>
    <path d={`M16 ${cy}H312M178 ${cy*2-14}V30`} stroke={guide} strokeWidth="1.5" fill="none"/>
    <Label x={333} y={cy} tex="x" color={ink}/>
    <Label x={178} y={14} tex="y" color={ink}/>
    <Label x={origin[0]} y={origin[1]} tex="O" color={ink}/>
  </>;
}
function Parabola({task,t}:{task:ParabolaTask;t:number}){
  const {focus,foot,directrix,axis,at}=parabolaModel(task);
  // Keep a common scale on both axes, with 45 pixels from O to F.
  const scale=45/Math.abs(task.p),xy=map(scale),vertical=task.vertical;
  const extent=(vertical?125:94)/scale;
  const f=xy(focus),h=xy(foot),a=phase(t,.05,.43),b=phase(t,.43,.77);
  const points=Array.from({length:81},(_,i)=>xy(at((i/40-1)*extent)));
  const p=between(o,f,a),q=between(o,h,a);
  const half=b*(vertical?135:92)/scale;
  const start=xy(axis(-task.p,-half)),end=xy(axis(-task.p,half));
  const corner=10/scale,toward=corner*Math.sign(task.p);
  return <svg viewBox="0 0 356 220" role="img" data-time={t}
    aria-label={`頂点 O から軸に沿って同じ距離だけ反対方向に進むと、焦点 F（${focus}）と点 H（${foot}）。H で軸に垂直な直線 ${directrix} が準線です。`}>
    <Axes/>
    <polyline data-parabola="" points={points.join(" ")} stroke={ink} strokeWidth="2.6" fill="none"/>
    <line x1={o[0]} y1={o[1]} x2={p[0]} y2={p[1]} stroke={teal} strokeWidth="3"/>
    <line x1={o[0]} y1={o[1]} x2={q[0]} y2={q[1]} stroke={gold} strokeWidth="3"/>
    <line data-directrix="" x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]} stroke={gold} strokeWidth="2.6"/>
    <g opacity={phase(t,.43,.51)}>
      {[-1,1].map(k=>{
        const a=xy(axis(k*task.p/2,5/scale)),b=xy(axis(k*task.p/2,-5/scale));
        return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={ink} strokeWidth="2"/>;
      })}
      <Label x={f[0]+(vertical?21:0)} y={f[1]-(vertical?0:21)} tex="F" color={teal}/>
      <Label x={h[0]+(vertical?21:-20)} y={h[1]-20} tex="H" color={gold}/>
    </g>
    <g opacity={phase(t,.77,.9)}>
      <path d={`M${xy(axis(-task.p+toward,0))}L${xy(axis(-task.p+toward,corner))}L${xy(axis(-task.p,corner))}`} fill="none" stroke={ink} strokeWidth="1.6"/>
      <Label x={70} y={vertical?42:56} tex={directrix} color={gold} width={96}/>
    </g>
    <circle data-focus="" cx={p[0]} cy={p[1]} r="5" fill={teal}/>
    <circle data-foot="" cx={q[0]} cy={q[1]} r="4.5" fill={gold}/>
    <circle cx={o[0]} cy={o[1]} r="3.5" fill={ink}/>
  </svg>;
}

function Ellipse({task,t}:{task:EllipseTask;t:number}){
  const {a,b,vertical}=task,{rx,ry,c,axis}=ellipseModel(task);
  const u=vertical?17:21,cy=122;
  const at=(s:number,r:number):Point=>{const [x,y]=axis(s,r);return [178+u*x,cy-u*y];};
  const p=at(0,b),angle=phase(t,.08,.64)*Math.acos(b/a);
  const f=at(c,0),end=phase(t,.65,.75),triangle=phase(t,.75,.91);
  return <svg viewBox="0 0 356 244" role="img" data-time={t}
    aria-label={`短軸の端 P を中心に、長さ ${a} の線分を左右に振ります。長軸との交点が二つの焦点です。直角三角形の斜辺が ${a}、短い方の半径が ${b}、中心と焦点の距離が ${c} です。`}>
    <Axes cy={cy}/>
    <ellipse cx="178" cy={cy} rx={u*rx} ry={u*ry} stroke={ink} fill="none" strokeWidth="2.5"/>
    <path opacity={triangle} d={`M178 ${cy}L${p}L${f}Z`} stroke={teal} strokeWidth="2.2" fill="#e1f2ee"/>
    <path opacity={triangle} d="M178 111h11v11" stroke={ink} strokeWidth="1.6" fill="none"/>
    {[-1,1].map(sign=>{
      const q=at(sign*a*Math.sin(angle),b-a*Math.cos(angle));
      const sweep=Number(vertical===(sign===1));
      return <g key={sign}>
        <path opacity={1-triangle} d={`M${at(0,b-a)}A${a*u} ${a*u} 0 0 ${sweep} ${q}`}
          fill="none" stroke={gold} strokeWidth="2.2" strokeDasharray="4 3"/>
        <line opacity={sign===1?1:1-triangle} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={gold} strokeWidth="3"/>
        <circle data-focal-sweep={sign} cx={q[0]} cy={q[1]} r="4.6" fill={gold}/>
        <g opacity={end}>
          <Label tex={sign>0?"F_2":"F_1"} x={vertical?153:178+71*sign} y={vertical?cy-55*sign:cy+22} color={gold}/>
        </g>
      </g>;
    })}
    <circle cx={p[0]} cy={p[1]} r="4.5" fill={ink}/>
    <Label tex="P" x={vertical?269:147} y={vertical?104:22} color={ink}/>
    <g opacity={triangle}>
      <Label tex={String(a)} x={vertical?226:225} y={vertical?78:68} color={gold}/>
      <Label tex={String(b)} x={vertical?214:157} y={vertical?142:82} color={teal}/>
      <Label tex={String(c)} x={vertical?157:210} y={vertical?99:142} color={teal}/>
    </g>
  </svg>;
}

function Hyperbola({task,t}:{task:HyperbolaTask;t:number}){
  const {vertical,a,b}=task,{axis,at,c,run,rise}=hyperbolaModel(task);
  const focus=task.view==="focus",u=16.5,cy=122;
  const xy=([x,y]:Point):Point=>[178+u*x,cy-u*y];
  const corner=xy([run,rise]),left=xy([-run,rise]);
  const edge=focus?1:1+phase(t,.24,.86)*(102/(rise*u)-1);
  const k=phase(t,.18,.77),angle=Math.atan2(b,a)*(1-k);
  const arm=xy(axis(c*Math.cos(angle),c*Math.sin(angle)));
  const label=phase(t,.78,.9);
  return <svg viewBox="0 0 356 244" role="img" data-time={t}
    aria-label={focus
      ?`原点から長方形の角までの長さは ${c}。線分を回し、${vertical?"縦":"横"}軸上の両側に焦点を取ります。`
      :`原点から右に ${run}、上下に ${rise} の角を通る直線を延ばすと、双曲線の二本の漸近線になります。`}>
    <Axes cy={cy} origin={focus?[159,cy+20]:vertical?[161,cy+37]:[141,cy+18]}/>
    <rect x={left[0]} y={left[1]} width={2*run*u} height={2*rise*u}
      fill="none" stroke={guide} strokeWidth="1.8"/>
    {[-1,1].map(sign=>{
      const points=Array.from({length:97},(_,j)=>xy(at(sign,(j/48-1)*(vertical?6.9:6.15))));
      return <polyline key={sign} data-branch={sign} points={points.join(" ")} fill="none" stroke={ink} strokeWidth="2.6"/>;
    })}
    <path d={`M178 ${cy}H${corner[0]}V${corner[1]}Z`} fill="#e1f2ee" stroke={teal} strokeWidth="2.3"/>
    <path d={`M${corner[0]-10} ${cy}v-10h10`} fill="none" stroke={ink} strokeWidth="1.6"/>
    <Label x={focus?178+u*run/2:vertical?229:213} y={cy+17} tex={String(run)} color={teal}/>
    <g opacity={focus?label:1}>
      <Label x={corner[0]-16} y={cy-(vertical?20:25)} tex={String(rise)} color={teal}/>
    </g>
    {focus?<g>
      <path d={`M${corner}A${c*u} ${c*u} 0 0 ${vertical?0:1} ${arm}`} fill="none" stroke={gold} strokeWidth="1.7" strokeDasharray="4 3"/>
      <line data-arm="" x1={178} y1={cy} x2={arm[0]} y2={arm[1]} stroke={gold} strokeWidth="3"/>
      <circle cx={arm[0]} cy={arm[1]} r="4.5" fill={gold}/>
      <g opacity={label}>
        <Label x={vertical?158:246} y={vertical?52:104} tex={String(c)} color={gold}/>
        {[-1,1].map(sign=>{
          const f=xy(axis(c*sign,0));
          return <g key={sign}>
            {sign<0&&<line x1={178} y1={cy} x2={f[0]} y2={f[1]} stroke={gold} strokeWidth="2.5"/>}
            <circle data-hyperbola-focus={sign} cx={f[0]} cy={f[1]} r="4.5" fill={gold}/>
            <Label x={vertical?(sign>0?209:202):178+103*sign} y={vertical?cy-(sign>0?97:88)*sign:cy+18} tex={sign<0?"F_1":"F_2"} color={gold}/>
          </g>;
        })}
      </g>
    </g>:<g>
      {[-1,1].map(sign=>{
        const p=xy([-run*edge,-sign*rise*edge]),q=xy([run*edge,sign*rise*edge]);
        return <line key={sign} data-asymptote={sign} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={teal} strokeWidth="2.4" strokeDasharray="7 4"/>;
      })}
    </g>}
    <circle cx={178} cy={cy} r="3.5" fill={ink}/>
  </svg>;
}

function Scene({task,reduced}:{task:ConicTask;reduced:boolean}){
  const t=useSweep(reduced,3450);
  if(task.mode==="ellipse")return <Ellipse t={t} task={task}/>;
  if(task.mode==="hyperbola")return <Hyperbola t={t} task={task}/>;
  return <Parabola t={t} task={task}/>;
}
export default function ConicSteps({task}:{task:ConicTask}){
  return <MovingFigure className="conic-steps">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
