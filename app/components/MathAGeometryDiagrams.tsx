import {compassPath} from "../lib/compass";
import {arcStrokes,placeLabels,type Stroke,type XY} from "../lib/diagram-labels";
import {MathText} from "./MathText";
import {geometryFigure,type GeoFigure,type Point} from "../content/matha-geometry-figures";
// Round only SVG output so server and browser math libraries produce identical attributes.
const screen=(value:number)=>Number(value.toFixed(4));
export function GeometryDrawing({figure,className=""}:{figure:GeoFigure;className?:string}){
 const pts=Object.values(figure.points),bounds=[...pts,...(figure.circles??[]).filter(c=>!c.arcs).flatMap(c=>[[c.center[0]-c.radius,c.center[1]-c.radius],[c.center[0]+c.radius,c.center[1]+c.radius]])];
 const xmin=Math.min(...bounds.map(p=>p[0])),xmax=Math.max(...bounds.map(p=>p[0])),ymin=Math.min(...bounds.map(p=>p[1])),ymax=Math.max(...bounds.map(p=>p[1]));
 const scale=Math.min(220/(xmax-xmin||1),158/(ymax-ymin||1)),x=(n:number)=>screen(160+(n-(xmin+xmax)/2)*scale),y=(n:number)=>screen(118-(n-(ymin+ymax)/2)*scale);
 const edge=(names:string[],i:number,dashed=false)=>{const a=figure.points[names[0]],b=figure.points[names[1]];return <line key={(dashed?"d":"e")+i} x1={x(a[0])} y1={y(a[1])} x2={x(b[0])} y2={y(b[1])} stroke={dashed?"#81929b":"#30485e"} strokeWidth="2" strokeDasharray={dashed?"5 4":undefined}/>;};
 const projected=(p:Point):XY=>[x(p[0]),y(p[1])];
 const at=(key:string)=>projected(figure.points[key]);
 const nodes=Object.entries(figure.points).map(([name,p])=>{
  const dx=p[0]-(xmin+xmax)/2,dy=p[1]-(ymin+ymax)/2;
  const offset:XY=figure.labelOffsets?.[name]??(Math.abs(dx)>Math.abs(dy)?[dx>0?20:-20,0]:[0,dy>0?-22:22]);
  return {name,label:figure.labels?.[name]??name,anchor:projected(p),offset};
 });
 const named=nodes.filter(n=>n.label);
 const measures=(figure.measures??[]).map(([a,b,tex,dx,dy])=>{
  const [x1,y1]=at(a),[x2,y2]=at(b);
  const center:XY=[(x1+x2)/2+dx,(y1+y2)/2+dy];
  return {center,tex,width:tex.length>2?59:15,height:17};
 });
 const lines:Stroke[]=[...figure.edges,...(figure.dashed??[])].map(([a,b])=>[at(a),at(b)]);
 for(const c of figure.circles??[])for(const [a,b] of c.arcs??[]){
  lines.push(...arcStrokes(projected(c.center),c.radius*scale,a*Math.PI/180,b*Math.PI/180));
 }
 const centers=placeLabels({
  width:320,height:236,dots:nodes.map(n=>n.anchor),
  lines,
  circles:figure.circles?.filter(c=>!c.arcs).map(c=>({center:projected(c.center),radius:screen(c.radius*scale)})),
  reserved:measures,
 },named.map(node=>({...node,width:node.label.length>1?29:19,height:22})));
 return <figure className={`math-a-figure ${className}`.trim()}><svg viewBox="0 0 320 236" role="img" aria-label="本文の点と線分を対応させる図形">
 {(figure.circles??[]).map((c,i)=>c.arcs
  ?<path key={i} d={compassPath(x(c.center[0]),y(c.center[1]),screen(c.radius*scale),c.arcs)} fill="none" stroke="#4a9285" strokeWidth="2"/>
  :<circle key={i} cx={x(c.center[0])} cy={y(c.center[1])} r={screen(c.radius*scale)} fill="none" stroke="#4a9285" strokeWidth="2"/>)}
 {figure.edges.map((e,i)=>edge(e,i))}{figure.dashed?.map((e,i)=>edge(e,i,true))}
 {figure.angleMarks?.map(([a,vertex,b,radius],i)=>{
  // Draw the minor angle from the same two rays as the question.
  const p=figure.points[vertex];
  const ray=(name:string)=>{
   const q=figure.points[name],dx=q[0]-p[0],dy=p[1]-q[1];
   const ratio=radius/Math.hypot(dx,dy);
   return [screen(dx*ratio),screen(dy*ratio)];
  };
  const [ax,ay]=ray(a),[bx,by]=ray(b);
  return <path key={"angle"+i} d={`M${screen(x(p[0])+ax)} ${screen(y(p[1])+ay)} A${radius} ${radius} 0 0 ${ax*by-ay*bx>0?1:0} ${screen(x(p[0])+bx)} ${screen(y(p[1])+by)}`} fill="none" stroke="#087c70" strokeWidth="2"/>;
 })}
 {figure.rightAngles?.map(([corner,a,b],i)=>{
  const p=figure.points[corner],pa=figure.points[a],pb=figure.points[b],da=Math.hypot(pa[0]-p[0],pa[1]-p[1]),db=Math.hypot(pb[0]-p[0],pb[1]-p[1]);
  const u=[(pa[0]-p[0])/da*8,-(pa[1]-p[1])/da*8],v=[(pb[0]-p[0])/db*8,-(pb[1]-p[1])/db*8],px=x(p[0]),py=y(p[1]);
  return <path key={"r"+i} d={`M${screen(px+u[0])} ${screen(py+u[1])} l${screen(v[0])} ${screen(v[1])} l${screen(-u[0])} ${screen(-u[1])}`} fill="none" stroke="#4a9285" strokeWidth="1.5"/>;
 })}
 {figure.arrows?.map(([a,b],i)=>{
  const p=figure.points[a],end=figure.points[b],dx=x(end[0])-x(p[0]),dy=y(end[1])-y(p[1]),len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,px=x(end[0]),py=y(end[1]);
  return <path key={"a"+i} d={`M${screen(px-8*ux-4*uy)} ${screen(py-8*uy+4*ux)} L${px} ${py} L${screen(px-8*ux+4*uy)} ${screen(py-8*uy-4*ux)}`} fill="none" stroke="#30485e" strokeWidth="1.5"/>;
 })}
 {measures.map(({center:[cx,cy],tex},i)=><foreignObject key={"m"+i} x={cx-33} y={cy-13} width="66" height="27"><div style={{fontSize:15,lineHeight:"24px",textAlign:"center"}}><MathText text={"$"+tex+"$"}/></div></foreignObject>)}
 {nodes.map(({name,anchor})=><circle key={name} cx={anchor[0]} cy={anchor[1]} r="2.5" fill="#30485e"/>)}
 {named.map(({name,label},i)=>
  <foreignObject key={"label-"+name} x={centers[i][0]-28} y={centers[i][1]-14} width="56" height="40">
   <div style={{fontSize:20,textAlign:"center",lineHeight:1.4}}><MathText text={"$"+label+"$"}/></div>
  </foreignObject>)}
 </svg><figcaption><MathText text={figure.caption}/></figcaption></figure>;
}
export default function MathAGeometryDiagrams({slug,index}:{slug:string;index:number}){
 const figure=geometryFigure(slug,index);return figure?<GeometryDrawing figure={figure}/>:null;
}
