"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
import {functionName,ordinateFrame,type Ordinate} from "../lib/ordinate";

const teal="#007666",gold="#98560c",ink="#183958",axis="#91a6bb",m=String.raw;
const part=(u:number)=>Math.max(0,Math.min(u,1));

function description(task:Ordinate){
  switch(task.mode){
    case "compare":return "紺色のグラフが指定する高さと、丸で囲んだ点の高さを、同じ横座標で比べる。";
    case "level":return "指定した高さの水平線が、放物線の左と右で交わる。各交点から横軸へ下ろして二つの値を読む。";
    case "read":return "指定した横座標からグラフへ、次に縦軸へたどって点の高さを読む。";
    case "intercept":return "与えた点を固定し、傾きを保って直線を上下に動かす。点を通るときの縦軸との交点が切片。";
  }
}
function Reading({task,reduced}:{task:Ordinate;reduced:boolean}){
  const from=task.mode==="compare"?task.fromY:undefined;
  const t=useSweep(reduced,from===undefined?2750:1350);
  const {x,h,y,path,X,Y,c,intercept}=ordinateFrame(task,t);
  const ox=X(0),oy=Y(0);
  const level=task.mode==="level",shift=task.mode==="intercept",compare=task.mode==="compare";
  const side=Math.sign(x),height=shift?task.slope*x+c:h;
  const given=from===undefined?y:from+(y-from)*t;
  const trace=from===undefined?t:1;
  const v=part(2*trace),w=part(2*trace-1),vertical=Y(h*v);
  const originSign=intercept<0?-1:1;
  const name=shift?m`y=${task.slope}x+c`:functionName(task);
  const dot=(a:number,b:number)=><circle data-hit="" cx={X(a)} cy={Y(b)} r="5" fill={teal} stroke="white" strokeWidth="1.2"/>;
  return <svg className="ordinate-picture" data-time={t} viewBox="0 0 364 264" role="img" aria-label={description(task)}>
    <path d={`M17 ${oy}H336 M${ox} 27V207`} stroke={axis} strokeWidth="1.5" fill="none"/>
    <Label x={349} y={oy} tex="x" width={26}/>
    <Label x={ox} y={13} tex="y" width={26}/>
    <Label x={ox+originSign*16} y={oy+originSign*16} tex="O" width={26}/>
    <path data-graph="" d={path} stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round"/>
    {level?<>
      <Label x={ox-19} y={Y(h)-15} width={40} color={gold} tex={String(h)}/>
      <line data-level="" x1={X(-x*v)} y1={Y(h)} x2={X(x*v)} y2={Y(h)} stroke={gold} strokeWidth="3"/>
      <circle cx={ox} cy={Y(h)} r="4.5" fill={gold}/>
      {[-x,x].map(a=><g key={a}>
        {v===1&&<>
          <line data-drop="" x1={X(a)} y1={Y(h)} x2={X(a)} y2={Y(h*(1-w))} stroke={teal} strokeWidth="2.5" strokeDasharray="5 3"/>
          {dot(a,h)}
        </>}
        {t===1&&<Label x={X(a)} y={oy+17} tex={String(a)} color={teal} width={56}/>}
      </g>)}
    </>:<>
      <Label x={X(x)} y={oy+17*Math.sign(y)} tex={String(x)} color={ink} width={54}/>
      {(compare||shift)&&<>
        <circle data-given-point="" cx={X(x)} cy={Y(given)} r="7.8" stroke={gold} strokeWidth="3" fill="white"/>
        {(from===undefined||t===0||t===1)&&<Label x={X(x)+side*23} y={Y(given)} tex={String(given)} color={gold} width={36}/>}
      </>}
      {shift?<>
        <line data-shift="" x1={X(x)} y1={Y(y)} x2={X(x)} y2={Y(height)} stroke={gold} strokeWidth="2.8" strokeDasharray="4 3"/>
        {dot(x,height)}
        <circle data-intercept="" cx={ox} cy={Y(c)} r="5" fill={teal}/>
        {t===1&&<Label x={ox-40} y={Y(c)} width={76} tex={`c=${intercept}`} color={teal}/>}
      </>:<>
        <line data-input="" x1={X(x)} y1={oy} x2={X(x)} y2={vertical} stroke={teal} strokeWidth="2.7" strokeDasharray="6 3"/>
        {v===1&&<>
          <line data-output="" x1={X(x)} y1={Y(h)} x2={X(x*(1-w))} y2={Y(h)} stroke={teal} strokeWidth="2.7" strokeDasharray="6 3"/>
          {dot(x,h)}
        </>}
        <circle data-path-tip="" cx={X(x*(1-w))} cy={vertical} r="4.3" fill={teal}/>
        {trace===1&&<Label x={ox-19*side} y={Y(h)} tex={String(h)} color={teal} width={36}/>}
      </>}
    </>}
    <Label x={182} y={238} tex={name} width={242} color={ink}/>
  </svg>;
}
export default function OrdinatePicture({task}:{task:Ordinate}){
  return <MovingFigure className="ordinate-picture">{reduced=><Reading task={task} reduced={reduced}/>}</MovingFigure>;
}
