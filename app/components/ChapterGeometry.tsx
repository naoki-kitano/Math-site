"use client";
import {useSweep} from "../lib/use-figure-motion";
import {bisectorFrame,cornerFrame,foldPoint,offset,phase,type Bisector,type Corner,type Point} from "../lib/chapter-geometry";
import {compassPath} from "../lib/compass";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";

const ink="#183955",teal="#007666",gold="#935609",blue="#385baf",guide="#738b9c";

function point([x,y]:Point,name:string,dx:number,dy:number,color=ink){
  return <g data-vertex={name}>
    <circle cx={x} cy={y} r={3.4} fill={color}/>
    <Label x={x+dx} y={y+dy} tex={name} width={26} color={color}/>
  </g>;
}

function segment(a:Point,b:Point,color=ink,progress=1,dashed=false){
  return <line x1={a[0]} y1={a[1]} x2={a[0]+(b[0]-a[0])*progress} y2={a[1]+(b[1]-a[1])*progress}
    stroke={color} strokeWidth={dashed?1.6:2.25} strokeDasharray={dashed?"4 3":undefined}/>;
}

function arc([x,y]:Point,r:number,start:number,end:number,color:string,t=1){
  if(t===0)return null;
  return <path d={compassPath(x,y,r,[[start,start+(end-start)*t]])} fill="none"
    data-arc="" data-x={x} data-y={y} data-radius={r} stroke={color} strokeWidth={2.3}/>;
}

function sweep(center:Point,r:number,start:number,end:number,color:string,t:number){
  return <>
    {arc(center,r,start,end,color,t)}
    {t>0&&t<1&&segment(center,offset(center,r,start+(end-start)*t),color,1,true)}
  </>;
}

function cap(o:Point,r:number,a:number,b:number,color:string,moving=false){
  const start=offset(o,r,a),end=offset(o,r,b);
  return <path data-cap={b-a} data-x={o[0]} data-y={o[1]} data-angle={a}
    d={`M${o.join(" ")}L${start.join(" ")}A${r} ${r} 0 0 0 ${end.join(" ")}Z`}
    fill={color} fillOpacity={moving ? .43 : .18} stroke={color} strokeWidth={1.5}/>;
}

function degrees(o:Point,r:number,direction:number,value:number,color:string){
  const [x,y]=offset(o,r,direction);
  return <Label x={x} y={y} color={color} tex={`${value}^\\circ`} width={58}/>;
}

function Triangle({task,reduced}:{task:Corner;reduced:boolean}){
  const {a,b,cross}=task;
  const t=useSweep(reduced,2550);
  const {A,B,C,D,E,c,extension,left,right,turn,translatedA,translatedB}=cornerFrame(task,t);
  return <svg viewBox="0 0 320 204" data-time={t} role="img"
    aria-label={cross?`角ACBと向かい合う角DCEはともに${c}度。隣り合う角BCDは${a+b}度。`:
      `頂点Cを通る平行線まで角Aと角Bを移すと、${a}度、${c}度、${b}度が一直線に並ぶ。`}>
    {segment(A,B,cross?guide:ink)}
    {segment(A,C)}{segment(B,C)}
    {point(A,"A",-13,11)}{point(B,"B",14,11)}
    {point(C,"C",cross?-28:0,cross?0:-21)}
    {cross?<g>
      {segment(C,D)}{segment(C,E)}
      {extension===1&&<>{point(D,"D",19,-5)}{point(E,"E",-18,-5)}</>}
      {cap(C,26,180+a,360-b,teal)}
      {degrees(C,54,270+(a-b)/2,c,teal)}
      {turn>0&&cap(C,26,180+a+turn,360-b+turn,teal,true)}
      {turn===180&&<>
        {degrees(C,54,90+(a-b)/2,c,teal)}
        {cap(C,26,-b,a,gold)}
        {degrees(C,67,(a-b)/2,a+b,gold)}
      </>}
    </g>:<g>
      {segment(C,[25,C[1]],guide,phase(t,0,.15))}
      {segment(C,[299,C[1]],guide,phase(t,0,.15))}
      {cap(A,23,0,a,teal)}{cap(B,23,180-b,180,gold)}
      {degrees(A,57,a/2,a,teal)}{degrees(B,56,180-b/2,b,gold)}
      {left<0&&cap(translatedA,23,left,left+a,teal,true)}
      {right>0&&cap(translatedB,23,180-b+right,180+right,gold,true)}
      {right===180&&<>
        {cap(C,23,180+a,360-b,blue)}
        {degrees(C,56,270+(a-b)/2,c,blue)}
      </>}
    </g>}
  </svg>;
}

function Construction({task,reduced}:{task:Bisector;reduced:boolean}){
  const proof=task.mode==="angle"&&task.proof;
  const t=useSweep(reduced,proof?2070:2900);
  const shape=bisectorFrame(task,t), {A,B,r,P,Q}=shape;
  if(!shape.angle){
    const {alpha,h}=shape, expand=task.mode==="expand";
    const reach=phase(t,.6,.98);
    return <svg viewBox="0 0 320 208" data-time={t} role="img"
      aria-label="両端から同じ半径の円弧を描き、交点PとQを結ぶ。両端から等距離の二点が垂直二等分線を決める。">
      {segment(A,B)}{point(A,"A",-20,2)}{point(B,"B",20,2)}
      {expand?<>{arc(A,r,-alpha-10,alpha+10,teal)}{arc(B,r,170-alpha,190+alpha,gold)}</>:
        [alpha,-alpha].map((theta,i)=><g key={i}>
          {sweep(A,r,theta-11,theta+11,teal,phase(t,0,.29))}
          {sweep(B,r,169-theta,191-theta,gold,phase(t,.29,.58))}
        </g>)}
      {expand&&h===0&&<circle cx={P[0]} cy={P[1]} r={4} fill={blue}/>}
      {((expand&&h>16)||t>=.58)&&<>
        {segment(A,P,teal,1,true)}{segment(B,P,gold,1,true)}
        {segment(A,Q,teal,1,true)}{segment(B,Q,gold,1,true)}
        {point(P,"P",26,-3,blue)}{point(Q,"Q",26,4,blue)}
      </>}
      {reach>0&&segment([P[0],P[1]-16],[Q[0],Q[1]+16],blue,reach)}
      {reach===1&&<path d="M160 93h11v11" stroke={blue} strokeWidth="2" fill="none"/>}
    </svg>;
  }

  const {O,R,tip,theta}=shape;
  const draw=proof?1:t;
  const sides=phase(draw,.29,.68),line=phase(draw,.68,1);
  const fold=foldPoint(P,Q,phase(t,.06,.9));
  return <svg viewBox="0 0 300 196" data-time={t} role="img"
    aria-label={proof?"共通な辺ORで三角形OPRを折り返すと、点Pが点Qに重なり、二つの角も重なる。":
      "点PとQは頂点Oから等距離。PとQから同じ半径の円弧を描いた交点RとOを結ぶ。"}>
    {proof&&[P,Q].map((v,i)=><polygon key={i} points={[O,v,R].map(p=>p.join(" ")).join(" ")}
      fill={i===0?teal:gold} opacity={.11}/>)}
    {segment(O,A)}{segment(O,B)}
    {point(O,"O",-17,10)}{point(A,"A",18,0)}{point(B,"B",theta<90?22:0,theta<90?6:-23)}
    {!proof&&sweep(O,r,-4,theta+4,teal,phase(draw,0,.28))}
    {draw>=.28&&<>
      {segment(O,P,teal)}{segment(O,Q,teal)}
      {point(P,"P",0,21,teal)}{point(Q,"Q",-20,0,teal)}
    </>}
    {!proof&&<>{sweep(P,r,theta-10,theta+10,gold,sides)}{sweep(Q,r,-10,10,gold,sides)}</>}
    {sides===1&&<>
      {segment(P,R,gold,1,!proof)}{segment(Q,R,gold,1,!proof)}
      {point(R,"R",25,4,gold)}
    </>}
    {line>0&&segment(O,tip,blue,line)}
    {proof&&<>
      <polygon data-fold="" points={[O,fold,R].map(p=>p.join(" ")).join(" ")} fill={teal} fillOpacity=".22"/>
      {segment(O,fold,teal)}{segment(fold,R,gold)}
      <circle data-paper="" cx={fold[0]} cy={fold[1]} r={4} fill={teal}/>
      {t>=.9&&<>{arc(O,25,0,theta/2,blue)}{arc(O,30,theta/2,theta,blue)}</>}
    </>}
  </svg>;
}

export function CornerPicture({task}:{task:Corner}){
  return <MovingFigure className="chapter-geometry">{reduced=><Triangle task={task} reduced={reduced}/>}</MovingFigure>;
}
export function BisectorPicture({task}:{task:Bisector}){
  return <MovingFigure className="chapter-geometry">{reduced=><Construction task={task} reduced={reduced}/>}</MovingFigure>;
}
