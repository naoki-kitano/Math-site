"use client";
import {useMemo} from "react";
import {changeAt,pointChange,type Change,type MapName} from "../lib/point-change";
import {placeLabels,type Stroke} from "../lib/diagram-labels";
import {type Pair} from "../lib/point-gap";
import {circularPath,polar} from "../lib/radians";
import {lineEnds} from "./GraphAxes";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";

const ink="#203b54",grey="#8ca1b6",blue="#25558a",xColor="#936114",yColor="#176c82";
const o:Pair=[102,110],radius=73;
const map=(x:number,y:number):Pair=>[o[0]+radius*x,o[1]-radius*y];
const dot=([cx,cy]:Pair)=>({cx,cy});
const clamp=(s:number)=>Math.max(0,Math.min(1,s));
const flat:Stroke=[[10,110],[194,110]],upright:Stroke=[[102,16],[102,204]];
const diagonal:Stroke=[[35,177],[169,43]];
const mirrors:Partial<Record<MapName,Stroke>>={horizontal:flat,vertical:upright,complement:diagonal};
const instructions={
  horizontal:"横軸に垂線を下ろし、同じ長さだけ反対側へ延ばす。縦の符号だけが変わる。",
  vertical:"縦軸までの距離と同じだけ反対側へ進む。横の符号だけが変わる。",
  complement:"直線 y=x に対して対称な点は、横と縦の値が入れ替わる。",
  quarter:"反時計回りに直角だけ回す。横は元の縦の符号を変えた値、縦は元の横の値になる。",
  half:"半回転で直径の反対側へ移る。横と縦の符号がともに変わる。",
  cycle:"一周すると、同じ点に戻る。座標は変わらない。",
};
type Parts=[string,string];
const rules:Record<MapName,Parts>={
  horizontal:["x","-y"],vertical:["-x","y"],complement:["y","x"],
  quarter:["-y","x"],half:["-x","-y"],cycle:["x","y"],
};
function names(task:Change){
  const {via,p,q}=pointChange(task);
  const a=map(p.x,p.y),b=map(q.x,q.y);
  const mirror=mirrors[via];
  const anchors=via==="cycle"?[a]:[a,b];
  const lines:Stroke[]=[flat,upright,[o,a],[o,b]];
  if(mirror)lines.push(mirror,[a,b]);
  return placeLabels({
    width:207,height:220,lines,dots:[a,b,o],circles:[{center:o,radius}],
    reserved:[{center:[193,128],width:20,height:20},{center:[118,14],width:18,height:20}],
  },anchors.map(anchor=>({anchor,width:17,height:19,
    offset:[(anchor[0]-o[0])*.27,(anchor[1]-o[1])*.27],searchRadius:30})));
}
const col=[270,320];
const color=(l:string)=>l.endsWith("x")?xColor:yColor;
function CoordinateRow({name,y,letters}:{name:string;y:number;letters:Parts}){
  return <g data-row={name}>
    <Label x={227} y={y} width={24} tex={name}/>
    <Label x={243} y={y} width={14} tex="("/>
    <Label x={295} y={y} width={12} tex=","/>
    <Label x={346} y={y} width={15} tex=")"/>
    {letters.map((v,i)=><Label key={i} x={col[i]} y={y} width={44} color={color(v)} tex={v}/>)}
  </g>;
}
function Track({target,index,t}:{target:string;index:number;t:number}){
  const from=col[target.endsWith("x")?0:1],to=col[index],dy=99;
  const a=Math.atan2(-dy,to-from);
  const p:Pair=[from+(to-from)*t,61+dy*t];
  const head=[polar(p,10,a+Math.PI-.44),p,polar(p,10,a+Math.PI+.44)];
  const stroke=color(target);
  const ends=lineEnds([[from,61],p]);
  return <g data-transfer={target}>
    <line {...ends} stroke="#f4f8fb" strokeWidth="7"/>
    <line data-vector="" {...ends} stroke={stroke} strokeWidth="2.5"/>
    {t>.12&&<path d={"M"+head.join("L")} stroke={stroke} fill="none" strokeWidth="2.5"/>}
  </g>;
}
function ChangeDrawing({task,reduce}:{task:Change;reduce:boolean}){
  const t=useSweep(reduce,3900);
  const u=clamp(t/.66);
  const {via,p,q,start,angle,end,foot}=changeAt(task,u);
  const a=map(p.x,p.y),b=map(q.x,q.y),r=map(...end);
  const mirror=mirrors[via],target=rules[via],cycle=via==="cycle";
  const [P,Q]=useMemo(()=>names(task),[task]);
  // A reflection draws two equal segments. A rotation traces the circle.
  // Keep the original label in place and name the image only on arrival.
  const transform=`rotate(${-start*180/Math.PI} ${o[0]} ${o[1]})`;
  const scale=cycle?.73:1;
  const sweep=start+u*angle;
  const pointer=polar(o,radius*scale,sweep);
  const arrow=[polar(o,radius*scale-5,sweep-.16),pointer,polar(o,radius*scale+5,sweep-.16)];
  return <svg viewBox="0 0 360 220" data-time={t} role="img" aria-label={instructions[via]}>
    <circle data-unit="" {...dot(o)} r={radius} stroke={grey} strokeWidth="1.8" fill="none"/>
    {[flat,upright].map((s,i)=><line key={i} {...lineEnds(s)} stroke={grey} strokeWidth="1.5"/>)}
    <Label x={193} y={128} width={22} tex="x"/>
    <Label x={118} y={14} width={20} tex="y"/>
    <line {...lineEnds([o,a])} stroke={ink} strokeWidth="2.2"/>
    {mirror?<g>
      <line data-mirror="" {...lineEnds(mirror)} stroke={blue} strokeWidth="2.4" strokeDasharray="5 3"/>
      <line data-normal="" {...lineEnds([a,r])} stroke={blue} strokeWidth="3.2"/>
      {u>=.5&&<circle data-foot="" {...dot(map(...foot))} fill="white" stroke={blue} strokeWidth="2.2" r="3.4"/>}
      {u===1&&<line {...lineEnds([o,b])} stroke={blue} strokeWidth="2.2"/>}
    </g>:<>
      <path data-trace="" d={circularPath(o,radius*scale,u*angle)} transform={transform}
        stroke={blue} strokeWidth="3" fill="none"/>
      <line data-rotor="" {...lineEnds([o,r])} stroke={blue} strokeWidth="2.5"/>
      {u*angle>.2&&<polygon points={arrow.join(" ")} fill={blue}/>}
    </>}
    <circle {...dot(o)} r="3.3" fill={ink}/>
    <circle data-p="" {...dot(a)} fill={ink} stroke="white" strokeWidth="1.5" r="5.5"/>
    <Label x={P[0]} y={P[1]} width={23} tex="P"/>
    {u===1&&!cycle&&<>
      <circle data-q="" {...dot(b)} fill={blue} stroke="white" strokeWidth="1.5" r="5.5"/>
      <Label x={Q[0]} y={Q[1]} width={24} tex="Q" color={blue}/>
    </>}
    <CoordinateRow name="P" y={37} letters={["x","y"]}/>
    {target.map((v,i)=><Track key={i} index={i} target={v} t={clamp((t-.43-i*.14)/.43)}/>)}
    {t===1&&<CoordinateRow name={cycle?"P":"Q"} y={184} letters={target}/>}
  </svg>;
}
export default function ChangePicture({task}:{task:Change}){
  return <MovingFigure className="change-picture">
    {reduce=><ChangeDrawing task={task} reduce={reduce}/>}
  </MovingFigure>;
}
