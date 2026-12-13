"use client";
import {useMemo} from "react";
import {regionPlot,type Region} from "../lib/regions";
import {teal,amber} from "../lib/intersections";
import {useFigureMotion,useSweep} from "../lib/use-figure-motion";
import type {Pair} from "../lib/point-gap";
import {GraphAxes,lineEnds} from "./GraphAxes";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#163750",fill="#c4eae3";
const at=([cx,cy]:Pair)=>({cx,cy});
const stroke=(active:boolean)=>active?undefined:"7 5";

function Verdict({x,y,tex,ok,width}:{x:number;y:number;tex:string;ok:boolean;width:number}){
  return <g data-condition={tex} data-pass={String(ok)}>
    <Label x={x} y={y} tex={tex} width={width}/>
    <Label x={x+width/2+14} y={y} tex={ok?"\\checkmark":"\\times"} width={24} color={ok?teal:amber}/>
  </g>;
}
function pointText(spec:Region){
  if(spec.kind==="half-plane")
    return "点Pの縦座標を変えると、直線の"+(spec.side==="above"?"上側":"下側")+"で条件が成り立つ。境界は"+(spec.closed?"含む。":"含まない。");
  return "円の"+(spec.outside?"外部":"内部")+"の"+(spec.side==="left"?"左":"右")+"側。円弧は"+(spec.closed?"実線":"破線")+
    "、縦の境界は"+(spec.cutClosed?"実線":"破線")+"。両端は"+(spec.closed&&spec.cutClosed?"含む。":"含まない。");
}
function Graph({task,reduce,stage}:{task:Region;reduce:boolean;stage?:number}){
  const scene=useMemo(()=>regionPlot(task),[task]);
  const t=useSweep(reduce,scene.kind==="joint"?4700:3200);
  const time=stage===0 ? 0 : stage===1 ? .5*t : stage===2 ? .5+t*.5 : stage===3 ? .5 : t;
  const {p,ok}=scene.probe(time),P=scene.project(p);
  const className=stage===undefined?undefined:"m2-geometry-svg region-picture";
  const joint=scene.kind==="joint";
  // Keep the moving letter off the arc throughout the sweep and while
  // P settles on an endpoint. Do not cover the open/closed dot.
  const letter:Pair=!joint?[P[0]-60,P[1]-scene.slope*14]:scene.outside?
    [P[0]+scene.sign*28,P[1]-13]:
    [scene.top[0]+scene.sign*22+(P[0]-scene.top[0])*.2,P[1]+20];
  const end=joint&&time>=.92;
  const moving=ok.every(Boolean)?teal:amber;
  const xy=(a:Pair)=>"("+a+")";
  return <svg role="img" aria-label={pointText(task)} className={className} data-time={time}
      data-ox={scene.ox} data-oy={scene.oy} data-unit={scene.scale} viewBox={joint?"0 0 340 302":"0 0 340 270"}>
    {joint?<path data-region-fill="" d={scene.paint} fill={fill}/>:
      <polygon data-region-fill="" points={scene.polygon.join(" ")} fill={fill}/>}
    <GraphAxes frame={scene}/>
    {joint?<>
      <path data-arc="" d={scene.arc} fill="none" stroke={teal} strokeWidth="3" strokeDasharray={stroke(scene.includeArc)}/>
      {scene.cuts.map((ends,i)=><g key={i}>
        <line {...lineEnds(ends)} stroke="white" strokeWidth="5"/>
        <line data-cut="" {...lineEnds(ends)} stroke={ink} strokeWidth="3" strokeDasharray={stroke(scene.includeCut)}/>
      </g>)}
      {[scene.bottom,scene.top].map((pos,i)=><g key={i} className="tip-caption">
        <circle data-tip={i} {...at(pos)} r="5" stroke={ink} strokeWidth="2.5" fill={scene.includeTips?ink:"white"}/>
        <Label x={pos[0]-scene.sign*60} y={pos[1]} width={91}
           tex={xy([(pos[0]-scene.ox)/scene.scale,(scene.oy-pos[1])/scene.scale])}/>
      </g>)}
      <Verdict x={153} y={251} width={245} tex={scene.first} ok={ok[0]}/>
      <Verdict x={153} y={282} width={245} tex={scene.second} ok={ok[1]}/>
    </>:<>
      <line data-edge="" {...lineEnds([scene.low,scene.high])} stroke={ink} strokeWidth="3"
        strokeDasharray={stroke(task.closed)}/>
      <Verdict x={149} y={250} width={148} tex={scene.condition} ok={ok[0]}/>
      <line x1={P[0]-8} x2={letter[0]+14} y1={P[1]} y2={letter[1]} stroke={moving} strokeWidth="1.6"/>
    </>}
    <circle data-test-point="" {...at(P)} r={end?10:6}
       stroke={end?moving:"white"} strokeWidth="2" fill={end?"none":moving}/>
    <g className="probe-letter"><Label x={letter[0]} y={letter[1]} tex="P" color={moving} width={28}/></g>
  </svg>;
}

const strict:Region={kind:"half-plane",slope:1,intercept:0,side:"above",closed:false};
const withEdge:Region={...strict,closed:true};
const overlap:Region={kind:"circle-region",h:0,k:0,side:"right",closed:false,cutClosed:true};
export function RegionExample({stage,reduce}:{stage:number;reduce:boolean}){
  const {system}=useFigureMotion();
  return <Graph key={stage} task={stage===4?overlap:stage===3?withEdge:strict} stage={stage}
    reduce={stage===0||stage===3||reduce||system}/>;
}

export default function RegionPicture({task}:{task:Region}){
  return <MovingFigure className="region-picture">
    {reduce=><Graph task={task} reduce={reduce}/>}
  </MovingFigure>;
}
