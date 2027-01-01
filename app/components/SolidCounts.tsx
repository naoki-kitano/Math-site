"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type CountTask={mode:"prism"|"pyramid"|"octahedron"};
type Point=[number,number];
const ink="#14304c",teal="#006c74",gold="#94500a";

// A parallel projection of a regular pentagon or square. Raise a copy,
// contract it to a single point or join a second apex below the square.
function ring(n:number,y:number,size=1):Point[]{
  return Array.from({length:n},(_,i)=>{
    const a=(i/n+.041)*2*Math.PI;
    return [78+64*size*Math.cos(a),y+25*size*Math.sin(a)];
  });
}
const apex=(y:number):Point=>[78,y];
function ribs(t:number,mode:CountTask["mode"]){
  const oct=mode==="octahedron",pinch=mode==="pyramid",n=oct?4:5;
  const lift=phase(t,.035,.63),shrink=pinch?phase(t,.08,.78):0;
  const base=ring(n,oct?88:133),upper=ring(n,pinch?40-18*shrink:133-91*lift,1-shrink);
  const high=apex(20),low=apex(88+68*lift);
  const line=(a:Point,b:Point,key:string,color:string,back:boolean=false)=>
    <line key={key} data-rib={key} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}
      stroke={color} strokeWidth={back?1.8:2.5} strokeDasharray={back?"4 4":undefined} opacity={back ? .7 : 1}/>;
  const side=(a:Point,b:Point,c:Point,d:Point,i:number,show:number)=>
    <polygon key={i} data-side={i} points={[a,b,c,d].map(p=>p.join(",")).join(" ")}
      fill={i%2?gold:teal} fillOpacity={show*(i%2 ? .1 : .15)}/>;
  const point=(p:Point,i:number)=>
    <circle key={i} cx={p[0]} cy={p[1]} r={3.5} fill={ink} stroke="white" strokeWidth={1}/>;
  // In projection, a face winding reverses when it passes behind the
  // silhouette. A back edge keeps its dashed stroke if both faces hide it.
  const turn=(a:Point,b:Point,c:Point)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const front=base.map((p,i)=>turn(p,base[(i+1)%n],oct?high:upper[i])>=0);
  const lower=base.map((p,i)=>oct&&turn(p,base[(i+1)%n],low)<0);
  return <>
    {base.map((p,i)=>{
      const j=(i+1)%n;
      return side(p,base[j],oct?high:upper[j],oct?high:upper[i],i,front[i]?1:.25);
    })}
    {oct&&base.map((p,i)=>side(p,base[(i+1)%n],low,low,i,lift*(lower[i]?1:.25)))}
    {!oct&&shrink<1&&<polygon data-cap="" points={upper.map(p=>p.join(",")).join(" ")} fill={teal} fillOpacity=".13"/>}
    {base.map((p,i)=>line(p,base[(i+1)%n],"ring-"+i,teal,!front[i]&&!lower[i]))}
    {!oct&&shrink<1&&upper.map((p,i)=>line(p,upper[(i+1)%n],"rim-"+i,teal))}
    {base.map((p,i)=>line(p,oct?high:upper[i],"rise-"+i,gold,!front[i]&&!front[(i+n-1)%n]))}
    {oct&&base.map((p,i)=>line(p,low,"fall-"+i,gold,!lower[i]&&!lower[(i+n-1)%n]))}
    {base.map(point)}
    {oct?<>{point(high,8)}{point(low,9)}</>:shrink===1?point(upper[0],9):upper.map(point)}
  </>;
}

function Model({mode,reduced}:{mode:CountTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3400),oct=mode==="octahedron",prism=mode==="prism";
  const counts=prism?["5+5=10","10+5=15","2+5=7"]:
    oct?["4+2=6","4+4+4=12","4+4=8"]:["5+1=6","5+5=10","1+5=6"];
  const title=prism?"五角形を真上へ移し、対応する五組の頂点を辺で結ぶ。":
    oct?"正方形の上下に一つずつ頂点を置く。正方形の四辺に加え、上下に四辺ずつある。":
    "五角柱の上の五角形を一点に縮める。上面とその五辺がなくなり、頂点が一つになる。";
  const totals=counts.map((s,i)=>["頂点","辺","面"][i]+s.split("=")[1]).join("、");
  return <svg fill="none" role="img" data-time={t} aria-label={title+totals+"。"} viewBox="0 0 300 176" strokeLinejoin="round">
    {ribs(t,mode)}
    {["頂点","辺","面"].map((name,i)=>
      <g key={name} data-count={i}>
        <Label x={223} y={20+i*54} width={112} words={name} color={ink}/>
        <g opacity={phase(t,(prism ? .39 : oct ? .52 : .78)+.055*i,.86+.06*i)}>
          <Label x={223} y={43+i*54} width={146} tex={counts[i]} color={i===0?ink:i===1?gold:teal}/>
        </g>
      </g>)}
  </svg>;
}
export default function SolidCounts({task}:{task:CountTask}){
  return <MovingFigure className="solid-counts">{reduced=><Model mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
