"use client";
import {Fragment} from "react";
import {between,boxGuide,boxScene,diagonalProjection,edges,movesBox,names,type BoxScene,type BoxTask,type Point3,type Point2} from "../lib/box-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel,MovingFigure} from "./MovingFigure";

const ink="#142f49",teal="#007569",blue="#2658a8",bronze="#a05712";
const normal:Record<string,Point2>={
 A:[-14,8],B:[6,15],C:[15,3],D:[-13,-10],E:[-15,-3],F:[13,10],G:[15,-3],H:[-5,-15],
 P:[-15,0],Q:[-15,0],R:[15,0],S:[-15,0],
};
const below:Record<string,Point2>={
 A:[9.5,-8.6],B:[14,5],C:[0,15],D:[-14,4],E:[-3,-15],F:[15,0],G:[14,7],H:[-15,0],
 P:[2,16],Q:[-15,-8],R:[-15,-7],
};

function Segment({a,b,color=ink,dashed=false,width=3,part}:{
 a:Point2;b:Point2;color?:string;dashed?:boolean;width?:number;part?:string;
}){
 return <line data-edge={part} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color}
  strokeWidth={width} strokeDasharray={dashed?"5 4":undefined}/>;
}
function Dot({p,color}:{p:Point2;color:string}){
 return <circle cx={p[0]} cy={p[1]} r={3.8} fill={color} stroke="white" strokeWidth={1.3}/>;
}
function Face({scene,face,color}:{scene:BoxScene;face:string;color:string}){
 const points=face.split("").map(k=>scene.screen[k].join(",")).join(" ");
 return <polygon data-face={face} points={points} stroke={color} strokeWidth={1.7} fill={color} fillOpacity={.13}/>;
}

function Statement({task,scene}:{task:BoxTask;scene:BoxScene}){
 const {screen:v,context,hidden}=scene;
 function highlight(edge:string,color:string){
  return <Segment a={v[edge[0]]} b={v[edge[1]]} part={edge} color={color} width={4}/>;
 }
 return <g opacity={context}>
  {edges.map(edge=><Segment key={edge} a={v[edge[0]]} b={v[edge[1]]} color={hidden.includes(edge)?"#879aae":"#698099"}
    width={1.55} dashed={hidden.includes(edge)}/>)}
  {task.kind==="lines"&&<>{highlight(task.first,teal)}{highlight(task.second,bronze)}</>}
  {task.kind==="line-plane"&&<><Face scene={scene} face={task.face} color={blue}/>{highlight(task.edge,teal)}</>}
  {task.kind==="planes"&&<><Face scene={scene} face={task.first} color={teal}/><Face scene={scene} face={task.second} color={bronze}/></>}
  {task.kind==="projection"&&<Face scene={scene} face="ABCD" color={blue}/>}
  {task.kind==="distance"&&<><Face scene={scene} face="ABCD" color={blue}/>{highlight("AB",ink)}{highlight("EA",blue)}</>}
 </g>;
}

function Construction({scene}:{scene:BoxScene}){
 const {guide,points,screen:v,travel:t,project,scale,context}=scene;
 if(!guide)return null;
 const reach=(a:string,b:string,u:number)=>project(between(points[a],points[b],u));
 if(guide.mode==="drop"){
  const {edge,target}=guide;
  const a=reach(edge[0],target[0],t),b=reach(edge[1],target[1],t);
  return <g data-copy={target} opacity={Math.min(1,t*6)}>
   <Segment a={a} b={b} color="white" width={5} dashed/>
   <Segment a={a} b={b} color={bronze} width={2.6} part="copy" dashed/>
   <Dot p={a} color={bronze}/><Dot p={b} color={bronze}/>
  </g>;
 }
 const {origin:o,a,b,axis}=guide;
 const phase=(lo:number,hi:number)=>Math.max(0,Math.min(1,(t-lo)/(hi-lo)));
 function square(x:string,y:string,tone:string,amount:number,size=12){
  const move=(k:string)=>between(points[o],points[k],size/(scale*Math.hypot(...points[k].map((u,i)=>u-points[o][i]))));
  const A=move(x),B=move(y);
  const C:Point3=[A[0]+B[0]-points[o][0],A[1]+B[1]-points[o][1],A[2]+B[2]-points[o][2]];
  return <polyline data-right={x+o+y} opacity={amount} points={[A,C,B].map(p=>project(p).join(",")).join(" ")} stroke={tone} strokeWidth={1.8}/>;
 }
 function trace(k:string,color:string,u:number){
  return <Segment part={"trace-"+o+k} a={v[o]} b={reach(o,k,u)} color={color} width={3.6}/>;
 }
 if(guide.mode==="normal"){
  return <>
   {trace(a,blue,phase(0,.33))}
   {square(axis,a,blue,phase(.26,.41),16)}
   {trace(b,bronze,phase(.48,.86))}
   {square(axis,b,bronze,phase(.83,1))}
  </>;
 }
 return <g data-cross-section={a+o+b}>
  <g opacity={context}>{trace(axis,ink,phase(0,.24))}</g>
  {trace(a,teal,phase(.24,.55))}
  {trace(b,bronze,phase(.55,.9))}
  {square(a,b,ink,phase(.9,1))}
 </g>;
}

function Triangle({scene,answer,showAngle}:{scene:BoxScene;answer:boolean;showAngle:boolean}){
 const {points,screen,project,triangle,travel,scale,angle}=scene;
 if(!triangle)return null;
 const {top,bottom,foot}=triangle,angleTask="kind" in triangle;
 const v=screen[bottom],u=screen[top],w=screen[foot];
 // Project one endpoint onto the base. For distances move the landing point
 // along the base towards the foot of the perpendicular instead.
 const projected=project(between(points[angleTask?top:bottom],points[foot],travel));
 const base=Math.hypot(...points[bottom].map((x,i)=>x-points[foot][i])),height=points[top][2];
 const local=(x:number,y:number)=>{
  const p=between(points[foot],points[bottom],x/(scale*base));
  p[2]=y/scale;
  return project(p);
 };
 const mark=Math.min(11,base*scale*.2,height*scale*.18);
 const anglePoints=Array.from({length:20},(_,i)=>{
  const theta=angle*i/19,r=Math.min(24,base*scale*.4);
  return local(base*scale-r*Math.cos(theta),r*Math.sin(theta)).join(",");
 });
 return <>
  {answer&&<g>
   <polygon points={[u,v,projected].map(p=>p.join(",")).join(" ")} fill={teal} fillOpacity={.085}/>
   <Segment a={u} b={w} width={1.9} color={angleTask?ink:blue} dashed={angleTask} part={top+foot}/>
   <g opacity={travel}>
    <Segment a={v} b={w} width={2.7} color={angleTask?blue:ink} part={bottom+foot}/>
    <polyline points={[local(mark,0),local(mark,mark),local(0,mark)].map(p=>p.join(",")).join(" ")} stroke={ink} strokeWidth={1.6}/>
   </g>
   {angleTask&&showAngle&&<polyline data-angle={top+bottom+foot} opacity={Math.max(0,travel*8-7)} points={anglePoints.join(" ")} stroke={bronze} strokeWidth={2.6}/>}
  </g>}
  <Segment a={v} b={u} color={teal} width={3.6} part={bottom+top}/>
  {answer&&<>
   <Segment a={angleTask?v:u} b={projected} color={blue} width={3.2} part="travelling"/>
   <Dot p={projected} color={blue}/>
  </>}
 </>;
}

// P,Q,R belong to the three faces meeting at A. Connect points only
// within the same face. A parallel cut is a translation of the whole base.
function Section({scene,parallel,answer}:{scene:BoxScene;parallel:boolean;answer:boolean}){
 const {cut,screen,points,project,travel,focus}=scene;
 const outline=parallel?cut.map((k,i)=>project(between(points["ABCD"[i]],points[k],travel))):cut.map(k=>screen[k]);
 return <>
  {answer&&<>
   <polygon data-section={cut.join("")} points={outline.map(p=>p.join(",")).join(" ")}
     fill={teal} fillOpacity={parallel ? .16 : .16*Math.max(0,5*travel-4)}/>
   {outline.map((a,i)=>{
    const j=(i+1)%cut.length,b=outline[j];
    const t=parallel?1:Math.min(1,Math.max(0,travel*cut.length-i));
    const end:Point2=[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
    const len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const tick=(s:number):Point2=>[(a[0]+b[0])/2+s*(b[1]-a[1])/len,(a[1]+b[1])/2-s*(b[0]-a[0])/len];
    return <Fragment key={i}>
     {t>0&&<Segment a={a} b={end} part={cut[i]+cut[j]} color={teal} width={3.6}/>}
     <g opacity={focus}><Segment a={tick(-5)} b={tick(5)} width={2}/></g>
    </Fragment>;
   })}
  </>}
  {cut.map(key=><Dot key={key} p={screen[key]} color={teal}/>)}
 </>;
}

function Labels({task,scene}:{task:BoxTask;scene:BoxScene}){
 const {screen:v,focus,triangle,cut,context,direction}=scene;
 const corner=task.kind==="section"&&!task.parallel;
 const parallel=task.kind==="section"&&task.parallel;
 // Do not name anonymous midpoints, or add unrelated vertices to EAB.
 // At the start of the sweep give way to the translating face or segment.
 const visible=task.kind==="distance"?["E","A","B"]:parallel?names:[...names,...cut];
 const extra=1-Math.min(1,scene.travel*8);
 const offsets={...(corner?below:normal)};
 if((task.kind==="lines"&&["BE","DE"].includes(task.second))||
    (task.kind==="projection"&&task.bottom==="B"&&task.top==="E"))offsets.D=[15,-11];
 if(triangle?.foot==="D"&&triangle.bottom==="A")offsets.D=[15,17];
 if(scene.guide?.mode==="normal"&&scene.guide.origin==="D")offsets.D=[-20,-4];
 if(task.kind==="projection"&&task.top==="H"&&task.bottom==="C")offsets.F=[-14,12];
 const slice=scene.guide?.mode==="slice"?scene.guide:null;
 if(slice?.origin==="A"&&slice.axis==="B")offsets.D=[14,-11];
 const end:Record<string,Point2>=slice?Object.fromEntries([slice.origin,slice.a,slice.b].map(k=>{
  const p=scene.points[k];
  return [k,[p[slice.along===0?1:0]?12:-12,p[slice.along===2?1:2]?-11:11] as Point2];
 })):triangle?{
  [triangle.top]:[direction*15,-6],[triangle.bottom]:[-direction*15,9],[triangle.foot]:[direction*15,10],
 }:corner?{P:[14,9],Q:[-14,9],R:[0,-16]}:{};
 return <>
  {visible.map(k=>{
    const finish=end[k];
    const nearCut=parallel&&"DF".includes(k);
    // D and F are inside the projection. Give a travelling copy clear
    // passage, then restore the names before comparing the lines.
    const crossing=scene.guide?.mode==="drop"&&"DF".includes(k);
    const room=crossing?Math.max(0,1-scene.travel*12,1-(1-scene.travel)*12):1;
    const opacity=finish?1:context*(nearCut||triangle?extra:room);
    if(opacity===0)return null;
    const [x,y]=v[k],start=offsets[k];
    const dx=start[0]+focus*((finish??start)[0]-start[0]);
    const dy=start[1]+focus*((finish??start)[1]-start[1]);
    return <g data-vertex={k} key={k} opacity={opacity}>
     <FigureLabel x={x+dx} y={y+dy} width={24} tex={k} color={ink}/>
    </g>;
  })}
  {task.kind==="distance"&&<>
   <FigureLabel x={(v.A[0]+v.B[0])/2} y={(v.A[1]+v.B[1])/2+15} width={32} tex={String(task.base)} color={ink}/>
   <FigureLabel x={v.A[0]-18} y={(v.A[1]+v.E[1])/2} width={34} tex={String(task.height)} color={blue}/>
  </>}
  {task.kind==="section"&&(parallel?<FigureLabel
   x={(v.E[0]+v.H[0])/2-11-7*focus}
   y={(v.E[1]+v.H[1])/2-13*(1-focus)}
   width={32} tex={String(task.side)} color={ink}/>
   :context>0&&<g opacity={context}>
    <FigureLabel x={(v.E[0]+v.F[0])/2} y={(v.E[1]+v.F[1])/2-16} width={32} tex={String(task.side)} color={ink}/>
   </g>)}
 </>;
}

function describe(task:BoxTask,answer:boolean){
 const diagonal=answer?diagonalProjection(task):null;
 if(diagonal){
  const {bottom:a,top:b,foot:c}=diagonal;
  return `点 ${b} を底面の ${c} に下ろし、直角三角形 ${a}${c}${b} を正面から見る。角 ${c}${a}${b} は鋭角。`;
 }
 const guide=answer?boxGuide(task):null;
 if(guide?.mode==="drop")return `上面の ${guide.edge} の写しを、向きを変えずに底面の ${guide.target} に移して比べる。`;
 if(guide?.mode==="normal")return `${guide.origin}${guide.axis} は底面で交わる ${guide.origin}${guide.a} と ${guide.origin}${guide.b} の両方に垂直。`;
 if(guide?.mode==="slice")return `交線 ${guide.origin}${guide.axis} の方向から見ると、二面の角 ${guide.a}${guide.origin}${guide.b} が直角と分かる。`;
 switch(task.kind){
  case "lines":return `直方体で直線 ${task.first} と ${task.second} の通るところを示す。`;
  case "planes":return `直方体で平面 ${task.first} と平面 ${task.second} を示す。`;
  case "line-plane":return `直方体で直線 ${task.edge} と平面 ${task.face} を示す。`;
  case "projection":return answer?`${task.top} を ${task.foot} に下ろす。元の線分とその影の共通の端は ${task.bottom}。`
    :`直方体の底面と、線分 ${task.bottom}${task.top} を示す。`;
  case "distance":return answer?"底面上の点を B から A へ動かすと、E までの距離は垂線 EA の長さまで縮む。"
   :`底面上の AB は ${task.base}、縦の AE は ${task.height}。点 E と B を結ぶ。`;
  case "section":return !answer?(task.parallel?"縦の四辺の中点を示す。":"A に集まる三辺の中点 P、Q、R を示す。")
   :task.parallel?"底面を真上に、縦の辺の中点まで移す。":"同じ面で P と Q、Q と R、R と P を順に結び、切り口を正面から見る。";
 }
}

function Drawing({task,time,answer,description,showAngle=true}:{task:BoxTask;time:number;answer:boolean;description?:string;showAngle?:boolean}){
 const scene=boxScene(task,time);
 return <svg role="img" aria-label={description??describe(task,answer)} viewBox="0 0 300 208" fill="none" strokeLinecap="round"
   strokeLinejoin="round" data-time={time} data-focus={scene.focus} data-context={scene.context}>
   <Statement scene={scene} task={task}/>
   {answer&&scene.guide&&<Construction scene={scene}/>}
   {scene.triangle&&(answer||task.kind!=="line-plane")&&<Triangle scene={scene} answer={answer} showAngle={showAngle}/>}
   {task.kind==="section"&&<Section scene={scene} parallel={task.parallel} answer={answer}/>}
   <Labels task={task} scene={scene}/>
 </svg>;
}
// End the first step at the foot of the perpendicular. For the next
// step start there and turn the triangle towards the viewer. The arc
// only appears when comparing the line with its projection.
export function BoxComparison({task,turn,reduced}:{
 task:Extract<BoxTask,{kind:"distance"|"projection"}>;turn:boolean;reduced:boolean;
}){
 const t=useSweep(reduced,turn?2000:2400);
 const time=turn ? .46+.54*t : .46*t;
 const description=task.kind==="distance"
   ? `直方体で AB は ${task.base}、AE は ${task.height}。`+
     (turn?"側面を正面から見ると、EB は直角三角形 EAB の斜辺。":"底面上の点を B から A へ近づけると、E からの距離は垂線 EA の長さまで縮む。")
   : turn ? `三角形を正面から見る。元の線分と影が作る角の頂点は ${task.bottom}。`
     : `${task.top} を ${task.foot} に下ろす。底面上の ${task.bottom} は動かない。`;
 return <figure className="box-picture box-comparison">
  <Drawing task={task} time={time} answer description={description} showAngle={turn}/>
 </figure>;
}
export function BoxGivens({task}:{task:BoxTask}){
 return <div className="box-givens" data-box-task={task.kind}><Drawing task={task} time={0} answer={false}/></div>;
}
function Turn({task,reduced}:{task:BoxTask;reduced:boolean}){
 const mode=boxGuide(task)?.mode;
 const t=useSweep(reduced,mode==="drop"||mode==="normal"?3600:4100);
 return <Drawing task={task} time={reduced ? .46 : t} answer/>;
}
export function BoxAnswer({task}:{task:BoxTask}){
 if(!movesBox(task))return <figure className="moving-figure box-picture" data-box-task={task.kind}><Drawing task={task} time={0} answer/></figure>;
 return <MovingFigure className="box-picture" data-box-task={task.kind}>{reduced=><Turn task={task} reduced={reduced}/>}</MovingFigure>;
}
