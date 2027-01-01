"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {ink,teal,gold,grid} from "./BCOperationDrawing";
import {phase,offset,type Point} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
export type CongruentTask={mode:"correspond"|"included"};
const mark=([x,y]:Point,tex:string,color=ink,width=42)=>
  <Label x={x} y={y} tex={tex} color={color} width={width} height={40}/>;

function Correspond({t}:{t:number}){
  return <svg viewBox="0 0 356 203" data-time={t} role="img"
    aria-label="合同を表す順で A と D、B と E、C と F が対応します。対応する二組の長さは 5 と 6 です。">
    {[0,1].map(i=>{
      const p=i?phase(t,.22,.4):phase(t,.04,.22),q=i?phase(t,.65,.83):phase(t,.47,.65);
      const s=i?-1:1;
      const a:Point=i?[312,56]:[44,147];
      const b=offset(a,90,i?180:0),c=offset(b,108,i?300:120);
      const [u,v,w]=i?"DEF":"ABC";
      return <g key={i} data-match={i}>
        <path d={`M${a}L${b}L${c}Z`} fill={teal} fillOpacity=".035" stroke={ink} strokeWidth="2"/>
        <line x1={a[0]} y1={a[1]} x2={a[0]+90*s*p} y2={a[1]} stroke={teal} strokeWidth="4" data-first=""/>
        <line x1={b[0]} y1={b[1]} x2={b[0]-54*s*q} y2={b[1]+(c[1]-b[1])*q} stroke={gold} strokeWidth="4" data-second=""/>
        {mark([a[0]-18*s,a[1]+9*s],u)}
        {mark([b[0]+18*s,b[1]+9*s],v)}
        {mark([c[0],c[1]-24*s],w)}
        <g opacity={i?p:1}>{mark([a[0]+45*s,a[1]+25*s],"5",teal)}</g>
        <g opacity={i?q:1}>{mark([b[0]-4*s,(b[1]+c[1])/2-12*s],"6",gold)}</g>
      </g>;
    })}
  </svg>;
}

function Included({t}:{t:number}){
  const turn=phase(t,.12,.71),fixed=turn===1;
  return <svg viewBox="0 0 356 215" data-time={t} role="img"
    aria-label="長さ 5 と 6 の辺を一つの頂点でつなぎます。その間の角を 60 度に合わせると、残る頂点の位置が決まります。">
    {[0,1].map(i=>{
      const a:Point=[32+179*i,156],b=offset(a,90,0),goal=offset(a,108,60);
      const angle=i?102-42*turn:60,c=offset(a,108,angle);
      const [u,v,w]=i?"DEF":"ABC",known=!i||fixed;
      return <g key={i} data-sas={i}>
        {!known&&<path d={`M${a}L${goal}L${b}`} fill="none" stroke={grid} strokeWidth="2" strokeDasharray="5 4"/>}
        {known&&<path d={`M${c}L${b}`} stroke={ink} strokeWidth="2"/>}
        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={teal} strokeWidth="3.5"/>
        <line x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} stroke={gold} strokeWidth="3.5" data-arm=""/>
        <path d={`M${offset(a,22,0)}A22 22 0 0 0 ${offset(a,22,angle)}`} fill="none" stroke={ink} strokeWidth="2"/>
        {mark([a[0]-10,181],u)}{mark([b[0]+10,181],v)}
        {mark([a[0]+45,181],"5",teal)}
        {mark([a[0]+(c[0]-a[0])/2-22,(a[1]+c[1])/2-9],"6",gold)}
        {known&&<>
          {mark([c[0],c[1]-24],w)}
          {mark([a[0]+48,130],"60^\\circ",ink,62)}
        </>}
      </g>;
    })}
  </svg>;
}

function Scene({task,reduced}:{task:CongruentTask;reduced:boolean}){
  const t=useSweep(reduced,4100);
  return task.mode==="correspond"?<Correspond t={t}/>:<Included t={t}/>;
}
export default function CongruentTriangles({task}:{task:CongruentTask}){
  return <MovingFigure className="congruent-triangles">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
