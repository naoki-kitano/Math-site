"use client";
import { useContext, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import {DiagramLayoutContext, StillIllustrations} from "./DiagramLayout";
const narrowQuery="(max-width: 600px)";
const subscribeViewport=(callback:()=>void)=>{const media=window.matchMedia(narrowQuery);media.addEventListener("change",callback);return()=>media.removeEventListener("change",callback);};
import { MathText } from "./MathText";
import { pointMarkers, PointMark, PointCaption } from "./CoordinatePointMarkers";
import Math2CoordinateDiagram from './Math2CoordinateDiagram';
import CoordinateCaption from "./CoordinateCaption";
import SectionDiagram, {type Measurements} from "./SectionDiagram";
import {coordinateTicks,tickLabelWidth} from "../lib/coordinate-ticks";
export type Curve = { label:string; value:(x:number)=>number; color?:string; dashed?:boolean; from?:number; to?:number };
export type Dot = { x:number;y:number;label:string;symbol?:string;open?:boolean;labelOffset?:[number,number] };
export type Segment = { from:[number,number];to:[number,number];label?:string;dashed?:boolean;color?:string;width?:number;labelOffset?:[number,number] };
export type Circle = { x:number;y:number;r:number;label:string;dashed?:boolean;color?:string;labelOffset?:[number,number] };
export type Area = { from:number;to:number;upper:(x:number)=>number;lower:(x:number)=>number;label:string };
export type Arc = { x:number;y:number;r:number;from:number;to:number;label:string;symbol?:string;labelOffset?:[number,number];color?:string;width?:number };
export type CoordinateDiagramProps = {
 title:string;description:string;xRange:[number,number];yRange:[number,number];
 curves?:Curve[];points?:Dot[];segments?:Segment[];circles?:Circle[];areas?:Area[];arcs?:Arc[];tick?:number;
 xTicks?:{value:number;label:string}[];
 // Use the coordinates being compared even when the regular scale skips them.
 keyTicks?:{x:number[];y:number[]};
 axisDescription?:string;
 measurements?:Measurements;
 directLabels?:boolean;
 responsive?:boolean;
 /** Use the full panel to compare function values. Keep geometric figures to scale. */
 independentAxes?:boolean;
 /** The surrounding step already explains and names this graph. */
 integrated?:boolean;
 // When paired with the explanation, replace the heading and caption.
 // An empty string leaves the full description for screen readers.
 pairedDescription?:string;
 compact?:boolean;
 hideTickLabels?:boolean;
 axisLabels?:boolean|{x:string;y:string;widthEm?:number};
};
// Equal scale on both axes preserves distances, angles, and circles.
export default function CoordinateDiagram(props:CoordinateDiagramProps){
 if(props.measurements)return <SectionDiagram figure={props} measurements={props.measurements}/>;
 return props.directLabels?<Math2CoordinateDiagram {...props}/>:<LegacyCoordinateDiagram {...props}/>;
}
function LegacyCoordinateDiagram({title,description,xRange,yRange,curves=[],points=[],segments=[],circles=[],areas=[],arcs=[],tick=1,xTicks,keyTicks,compact=false,responsive=false,integrated=false,pairedDescription,independentAxes=false,axisLabels=true,axisDescription}:CoordinateDiagramProps){
 const markers=pointMarkers(points);
 const clip=useId().replace(/:/g,"");
 const narrow=useSyncExternalStore(subscribeViewport,()=>window.matchMedia(narrowQuery).matches,()=>false);
 const still=useContext(StillIllustrations);
 // A full explanation keeps the finished drawing, but on a phone it
 // still needs the same legible labels as the individual step.
 const focused=!!useContext(DiagramLayoutContext)||integrated||(still&&narrow);
 const small=narrow&&(responsive||focused),svgRef=useRef<SVGSVGElement>(null);
 const [renderedWidth,setRenderedWidth]=useState(0);
 useEffect(()=>{
  const svg=svgRef.current;if(!focused||!svg)return;
  const observer=new ResizeObserver(()=>setRenderedWidth(svg.getBoundingClientRect().width));
  observer.observe(svg);return()=>observer.disconnect();
 },[focused]);
 // Compact plots keep one viewBox through the first paint. The labels
 // stay at least 14 CSS pixels tall, including on the shortest phones.
 const width=focused?(compact||small?320:360):small?320:640;
 const labelSize=focused?Math.max(compact?20:18,14*width/(renderedWidth||width)):small?18:14;
 const padding=focused?Math.max(30,Math.ceil(1.2*labelSize)+6):small?32:36;
 const height=focused?280:small?Math.max(260,Math.min(480,Math.round((width-2*padding)*(yRange[1]-yRange[0])/(xRange[1]-xRange[0])+2*padding))):440;
 const ticks=(range:[number,number])=>Array.from({length:Math.max(0,Math.min(60,Math.floor(range[1]/tick)-Math.ceil(range[0]/tick)+1))},(_,i)=>(Math.ceil(range[0]/tick)+i)*tick);
 const labeledTicks=(range:[number,number])=>{const values=ticks(range),stride=small||focused?Math.max(1,Math.ceil(values.length/(focused&&renderedWidth>0&&renderedWidth<260?5:7))):1;return values.filter((_,i)=>i%stride===0);};
 const yNumbers=(keyTicks?.y??labeledTicks(yRange)).filter(y=>y!==0);
 // Leave room for signed / decimal tick labels outside the plotted lines.
 const gutter=Math.max(padding,Math.ceil(Math.max(...yNumbers.map(v=>tickLabelWidth(v,labelSize)))+9));
 const fitX=(width-2*gutter)/(xRange[1]-xRange[0]);
 const fitY=(height-2*padding)/(yRange[1]-yRange[0]);
 const scale=Math.min(fitX,fitY);
 const separate=independentAxes&&!circles.length&&!arcs.length;
 const scaleX=separate?fitX:scale,scaleY=separate?fitY:scale;
 const plotWidth=(xRange[1]-xRange[0])*scaleX,plotHeight=(yRange[1]-yRange[0])*scaleY;
 const left=(width-plotWidth)/2,top=(height-plotHeight)/2;
 // SVG precision must be stable across the server and browser math libraries.
 const px=(x:number)=>Number((left+(x-xRange[0])*scaleX).toFixed(4)),py=(y:number)=>Number((top+(yRange[1]-y)*scaleY).toFixed(4));
 const plotX=Math.min(left+plotWidth,Math.max(left,px(0)));
 const plotY=Math.min(top+plotHeight,Math.max(top,py(0)));
 const axisWidth=typeof axisLabels==="object"&&axisLabels.widthEm?Math.ceil(labelSize*axisLabels.widthEm):24;
 const axisLeft=Math.min(width-axisWidth,left+plotWidth+6);
 const labels=coordinateTicks({
  width,height,size:labelSize,grid:{left,top,right:left+plotWidth,bottom:top+plotHeight},
  horizontal:xTicks?[]:(keyTicks?.x??labeledTicks(xRange)).filter(x=>x!==0).map(value=>({value,at:px(value)})),
  vertical:yNumbers.map(value=>({value,at:py(value)})),
  occupied:[
   ...points.flatMap(p=>{
    const x=px(p.x),y=py(p.y),[dx,dy]=p.labelOffset??[15,-16];
    const boxes=[{left:x-8,right:x+8,top:y-8,bottom:y+8}];
    if(p.symbol)boxes.push({left:x+dx-labelSize*.55,right:x+dx+labelSize*.55,top:y+dy-labelSize*.7,bottom:y+dy+labelSize*.7});
    return boxes;
   }),
   ...(xTicks??[]).map(t=>({left:px(t.value)-28,right:px(t.value)+28,top:top+plotHeight+2,bottom:top+plotHeight+37})),
   ...(axisLabels?[{left:plotX+10,right:plotX+12+axisWidth,top:2,bottom:30},{left:axisLeft-2,right:width,top:plotY-28,bottom:plotY+1}]:[]),
  ],
 });
 const path=(curve:Curve)=>{
  const from=Math.max(xRange[0],curve.from??xRange[0]),to=Math.min(xRange[1],curve.to??xRange[1]);
  let result="",previous:number|null=null;
  for(let i=0;i<=320;i++){
   const x=from+(to-from)*i/320,y=curve.value(x);
   if(!Number.isFinite(y)){previous=null;continue;}
   const connected=previous!==null&&Math.abs(y-previous)<(yRange[1]-yRange[0])*2;
   result+=(connected?"L":"M")+px(x).toFixed(2)+","+py(y).toFixed(2);
   previous=y;
  }
  return result;
 };
 const areaPath=(area:Area)=>{
  const xs=Array.from({length:161},(_,i)=>area.from+(area.to-area.from)*i/160);
  return [...xs.map(x=>[px(x),py(area.upper(x))]),...xs.reverse().map(x=>[px(x),py(area.lower(x))])]
   .map(([x,y])=>x.toFixed(2)+","+y.toFixed(2)).join(" ");
 };
 const symbolAt=(tex:string,x:number,y:number,key:string)=>{
  const size=labelSize+2;
  const cx=Math.max(size,Math.min(width-size,x)),cy=Math.max(size,Math.min(height-size,y));
  return <foreignObject key={key} x={cx-size} y={cy-size*.7} width={2*size} height={2*size}>
   <div className="coordinate-point-symbol" style={{fontSize:size}}><MathText text={`$${tex}$`}/></div>
  </foreignObject>;
 };
 return <figure className={`panel math-figure legacy-coordinate${focused?" focused-coordinate":""}${responsive?" responsive-coordinate":""}`}>
  <CoordinateCaption id={`${clip}-description`} title={title} description={description}
    integrated={integrated} pairedDescription={pairedDescription}/>
  <svg ref={svgRef} className="coordinate-diagram" viewBox={"0 0 "+width+" "+height} role="img" aria-label={title} aria-describedby={`${clip}-description`}>
   <title>{title}</title>
   <defs><clipPath id={clip}><rect x={left} y={top} width={plotWidth} height={plotHeight}/></clipPath></defs>
   <g clipPath={"url(#"+clip+")"}>
    {(xTicks?.map(t=>t.value)??keyTicks?.x??ticks(xRange)).map(x=><line key={"x"+x} x1={px(x)} y1={top} x2={px(x)} y2={top+plotHeight} stroke="#d7e3ed"/>)}
    {(keyTicks?.y??ticks(yRange)).map(y=><line key={"y"+y} x1={left} y1={py(y)} x2={left+plotWidth} y2={py(y)} stroke="#d7e3ed"/>)}
    {areas.map((a,i)=><polygon key={i} points={areaPath(a)} fill="#00a88b" fillOpacity=".16"/>)}
    <line x1={left} x2={left+plotWidth} y1={py(0)} y2={py(0)} stroke="#526176"/>
    <line x1={px(0)} x2={px(0)} y1={top} y2={top+plotHeight} stroke="#526176"/>
    {circles.map((c,i)=><circle key={i} cx={px(c.x)} cy={py(c.y)} r={c.r*scale} fill="none" stroke={c.color??"#087c70"} strokeWidth="2.5" strokeDasharray={c.dashed?"6 5":undefined}/>)}
    {arcs.map((a,i)=><path key={i} d={Array.from({length:161},(_,j)=>{const angle=a.from+(a.to-a.from)*j/160;return (j?"L":"M")+px(a.x+a.r*Math.cos(angle))+","+py(a.y+a.r*Math.sin(angle));}).join(" ")} fill="none" stroke={a.color??"#087c70"} strokeWidth={a.width??4}/>)}
    {curves.map((c,i)=><path key={i} d={path(c)} fill="none" stroke={c.color??"#087c70"} strokeWidth="2.5" strokeDasharray={c.dashed?"6 5":undefined}/>)}
    {segments.map((s,i)=><line key={i} x1={px(s.from[0])} y1={py(s.from[1])} x2={px(s.to[0])} y2={py(s.to[1])} stroke={s.color??"#42648b"} strokeWidth={s.width??2} strokeDasharray={s.dashed?"6 5":undefined}/>)}
   </g>
   {markers.map(({point,shape},i)=>point.x>=xRange[0]&&point.x<=xRange[1]&&point.y>=yRange[0]&&point.y<=yRange[1]&&
    <g key={i} transform={`translate(${px(point.x)},${py(point.y)})`} data-point-shape={shape}><PointMark shape={shape}/></g>)}
   {xTicks?.map(t=><foreignObject key={t.value} x={px(t.value)-28} y={top+plotHeight+2} width="56" height="32"><div style={{fontSize:focused?labelSize:small?18:13,lineHeight:1.2,textAlign:"center",color:"#43566b"}}><MathText text={t.label}/></div></foreignObject>)}
   {labels.map(({value,x,y,anchor})=><text key={anchor+value} x={x} y={y} textAnchor={anchor} fontSize={labelSize} fill="#43566b">{Number(value.toFixed(2))}</text>)}
   {points.map((point,i)=>{
    if(!point.symbol)return null;
    const [dx,dy]=point.labelOffset??[15,-16];
    return symbolAt(point.symbol,px(point.x)+dx,py(point.y)+dy,"point-symbol"+i);
   })}
   {arcs.map((arc,i)=>{
    if(!arc.symbol)return null;
    const mid=(arc.from+arc.to)/2,[dx,dy]=arc.labelOffset??[0,0];
    return symbolAt(arc.symbol,px(arc.x+arc.r*Math.cos(mid))+dx,py(arc.y+arc.r*Math.sin(mid))+dy,"arc-symbol"+i);
   })}
   {axisLabels&&<><foreignObject x={axisLeft} y={plotY-27} width={axisWidth} height="28"><div style={{fontSize:labelSize,lineHeight:1.1}}><MathText text={typeof axisLabels==="object"?axisLabels.x:"$x$"}/></div></foreignObject><foreignObject x={plotX+12} y="2" width={axisWidth} height="28"><div style={{fontSize:labelSize,lineHeight:1.1}}><MathText text={typeof axisLabels==="object"?axisLabels.y:"$y$"}/></div></foreignObject></>}
  </svg>
  <figcaption>{axisDescription&&<p className="meta"><MathText text={axisDescription}/></p>}
   {curves.filter(c=>c.label).map((c,i)=><p key={"curve"+i}><span className="figure-key" data-dashed={c.dashed} style={{color:c.color??"#087c70"}} aria-hidden="true"/><MathText text={c.label}/></p>)}
   {circles.map((c,i)=><p key={"circle"+i}><span aria-hidden="true" className="figure-key" data-dashed={c.dashed} style={{color:c.color??"#087c70"}}/><MathText text={c.label}/></p>)}
   {arcs.filter(a=>a.label).map((a,i)=><p key={"arc"+i}><span aria-hidden="true" className="figure-key" style={{color:a.color??"#087c70"}}/><MathText text={a.label}/></p>)}
   <PointCaption entries={markers}/>
   {segments.filter(s=>s.label).map((s,i)=><p key={"line"+i}><span aria-hidden="true" className="figure-key" data-dashed={s.dashed} style={{color:s.color??"#42648b"}}/><MathText text={s.label!}/></p>)}
   {areas.filter(a=>a.label).map((a,i)=><p key={"area"+i}><MathText text={a.label}/></p>)}
  </figcaption>
 </figure>;
}
