"use client";
import {arcStrokes,placeLabels,type DrawingLabel,type LabelBox,type Stroke,type XY} from '../lib/diagram-labels';
import CoordinateCaption from './CoordinateCaption';
import {DiagramLayoutContext} from './DiagramLayout';
import {useContext,useId,useSyncExternalStore} from 'react';
import {Formula,MathText} from './MathText';
import type {CoordinateDiagramProps} from './CoordinateDiagram';
const query='(max-width: 600px)';
const subscribe=(onChange:()=>void)=>{const media=window.matchMedia(query);media.addEventListener('change',onChange);return()=>media.removeEventListener('change',onChange);};
const teal='#176c82',ochre='#936114';
/** Geometry-only opt-in: labels stay readable without changing other subjects. */
export default function Math2CoordinateDiagram({title,description,pairedDescription,xRange,yRange,curves=[],points=[],segments=[],circles=[],areas=[],arcs=[],tick=1,xTicks,axisDescription,compact=false,hideTickLabels=false}:CoordinateDiagramProps){
 const focused=useContext(DiagramLayoutContext)&&!compact;
 const narrow=useSyncExternalStore(subscribe,()=>window.matchMedia(query).matches,()=>false);
 const small=narrow||focused||compact;
 const id=useId().replaceAll(':',''),width=small?320:640,height=small?300:440,pad=small?34:40;
 const scale=Math.min((width-2*pad)/(xRange[1]-xRange[0]),(height-2*pad)/(yRange[1]-yRange[0]));
 const pw=(xRange[1]-xRange[0])*scale,ph=(yRange[1]-yRange[0])*scale,left=(width-pw)/2,top=(height-ph)/2;
 const X=(x:number)=>left+(x-xRange[0])*scale,Y=(y:number)=>top+(yRange[1]-y)*scale;
 const ticks=(r:[number,number])=>{const all=Array.from({length:Math.min(60,Math.max(0,Math.floor(r[1]/tick)-Math.ceil(r[0]/tick)+1))},(_,i)=>(Math.ceil(r[0]/tick)+i)*tick);const stride=small?Math.max(1,Math.ceil(all.length/5)):1;return all.filter((_,i)=>i%stride===0);};
 const fontSize=small?18:16;
 const label=(tex:string,x:number,y:number,key:string,color='#263c53',w=72)=>
  <foreignObject key={key} x={x-w/2} y={y-20} width={w} height="40">
   <div className="m2-coordinate-label" style={{fontSize,color}}><Formula tex={tex}/></div>
  </foreignObject>;
 const position=([x,y]:XY):XY=>[X(x),Y(y)];
 const xy=(p:{x:number;y:number}):XY=>[X(p.x),Y(p.y)];
 const paths=curves.map(c=>{
  const from=Math.max(xRange[0],c.from??xRange[0]),to=Math.min(xRange[1],c.to??xRange[1]);
  return Array.from({length:201},(_,i):XY=>{const x=from+(to-from)*i/200;return [X(x),Y(c.value(x))]});
 });
 const cColor=(i:number)=>circles[i]?.color??(i===0?teal:ochre);
 const cName=(i:number)=>circles.length===1?'C':`C_{${i+1}}`;
 const pName=(i:number)=>{const p=points[i],center=circles.findIndex(c=>Math.abs(c.x-p.x)<1e-8&&Math.abs(c.y-p.y)<1e-8);const named=p.symbol??p.label.match(/\$([A-Z](?:_\{?\d+\}?)?)(?:\(|\$)/)?.[1];if(named)return named;if(center>=0)return cName(center);return (p.label.includes('垂足')?'H':`P_{${i+1}}`);};
 const inX=(v:number)=>v>=xRange[0]&&v<=xRange[1],inY=(v:number)=>v>=yRange[0]&&v<=yRange[1];
 // Reserve tick and axis text before placing points. The drawing and the
 // placement pass share projected coordinates, including steep lines.
 const strokes:Stroke[]=segments.map(s=>[position(s.from),position(s.to)]);
 for(const path of paths){
  for(let i=1;i<path.length;i++)strokes.push([path[i-1],path[i]]);
 }
 for(const a of arcs)strokes.push(...arcStrokes(xy(a),a.r*scale,a.from,a.to));
 if(inY(0))strokes.push([[left,Y(0)],[left+pw,Y(0)]]);
 if(inX(0))strokes.push([[X(0),top],[X(0),top+ph]]);
 const ticksX=xTicks??ticks(xRange).filter(x=>x!==0).map(value=>({value,label:`$${Number(value.toFixed(2))}$`}));
 const ticksY=ticks(yRange).filter(y=>y!==0);
 const reserved:LabelBox[]=[];
 if(inY(0))reserved.push({center:[left+pw+17,Y(0)-17],width:22,height:22});
 if(inX(0))reserved.push({center:[X(0)+19,top-14],width:22,height:22});
 if(!hideTickLabels){
  for(const t of ticksX)reserved.push({center:[X(t.value),top+ph+17],width:32,height:20});
  for(const t of ticksY)reserved.push({center:[left-19,Y(t)],width:31,height:20});
 }
 type Mark=DrawingLabel&{tex:string;color:string};
 const names:Mark[]=points.map((p,i)=>{
  const tex=pName(i);
  return {anchor:xy(p),offset:p.labelOffset??[0,-24],tex,width:tex.length>1?26:17,height:21,color:'#0b1f3a'};
 });
 circles.forEach((c,i)=>{
  if(points.some(p=>p.x===c.x&&p.y===c.y))return;
  names.push({anchor:xy(c),offset:c.labelOffset??[0,24],tex:cName(i),width:circles.length>1?25:16,height:19,color:cColor(i)});
 });
 for(const s of segments){
  const full=s.label?.match(/\$([^$]+)\$/)?.[1];
  if(!full)continue;
  const parts=full.split('='),tex=parts.length>2?`${parts[0]}=${parts.at(-1)}`:full;
  const a=position(s.from), b=position(s.to), vertical=Math.abs(a[0]-b[0])<1e-8;
  const fraction=/\\[td]?frac/.test(tex);
  const chars=tex.replace(/\\sqrt/g,'√').replace(/\\[td]?frac/g,'').replace(/[{}]/g,'').length-(fraction?1:0);
  const relations=tex.match(/[=<>:-]/g)?.length??0;
  const w=Math.min(150,Math.ceil((chars*.68+relations*.60+.1)*fontSize));
  const offset:XY=vertical&&/^x=/.test(tex)?[0,-Math.abs(a[1]-b[1])/2-53]:vertical?[w/2+12,0]:[0,-23];
  names.push({anchor:[(a[0]+b[0])/2,(a[1]+b[1])/2],offset:s.labelOffset??offset,
   tex,along:[a,b],width:w,height:fraction?36:22,color:s.color??'#42648b'});
 }
 const centers=placeLabels({
  width,height,dots:[...points,...circles].map(xy),lines:strokes,reserved,
  circles:circles.map(c=>({center:xy(c),radius:c.r*scale})),
 },names);
 return <figure className={`math-figure m2-coordinate-figure ${compact?'m2-compact':focused?'panel focused-coordinate':'panel'}`}>
  {!compact&&<CoordinateCaption id={id+'-description'} title={title} description={description} pairedDescription={pairedDescription}/>}
  <svg className="coordinate-diagram" style={{maxWidth:focused?undefined:640,margin:'0 auto'}} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={title} aria-describedby={compact?undefined:id+'-description'}>
   <title>{title}</title>{compact&&<desc>{description.replaceAll('$','')}</desc>}
   <defs><clipPath id={id}><rect x={left} y={top} width={pw} height={ph}/></clipPath></defs>
   <g clipPath={`url(#${id})`}>
    {ticks(xRange).map(x=><line key={'gx'+x} x1={X(x)} x2={X(x)} y1={top} y2={top+ph} stroke="#edf1f4"/>)}
    {ticks(yRange).map(y=><line key={'gy'+y} x1={left} x2={left+pw} y1={Y(y)} y2={Y(y)} stroke="#edf1f4"/>)}
    {areas.map((a,i)=>{const xs=Array.from({length:201},(_,j)=>a.from+(a.to-a.from)*j/200);const poly=[...xs.map(x=>[X(x),Y(a.upper(x))]),...xs.reverse().map(x=>[X(x),Y(a.lower(x))])];return <polygon key={i} points={poly.map(p=>p.join(',')).join(' ')} fill="#00a88b" fillOpacity=".14"/>;})}
    {inY(0)&&<line x1={left} x2={left+pw} y1={Y(0)} y2={Y(0)} stroke="#8e9cae"/>}
    {inX(0)&&<line x1={X(0)} x2={X(0)} y1={top} y2={top+ph} stroke="#8e9cae"/>}
    {circles.map((c,i)=><circle key={i} cx={X(c.x)} cy={Y(c.y)} r={c.r*scale} fill="none" stroke={cColor(i)} strokeWidth="2.5" strokeDasharray={c.dashed?'5 4':undefined}/>)}
    {curves.map((c,i)=><path key={i} d={'M'+paths[i].join(' L')} fill="none" stroke={c.color??teal} strokeWidth="2.5" strokeDasharray={c.dashed?'5 4':undefined}/>)}
    {arcs.map((a,i)=><path key={i} d={Array.from({length:161},(_,j)=>{const t=a.from+(a.to-a.from)*j/160;return `${j?'L':'M'}${X(a.x+a.r*Math.cos(t))},${Y(a.y+a.r*Math.sin(t))}`;}).join(' ')} fill="none" stroke={a.color??teal} strokeWidth={a.width??3}/>)}
    {segments.map((s,i)=><line key={i} x1={X(s.from[0])} x2={X(s.to[0])} y1={Y(s.from[1])} y2={Y(s.to[1])} stroke={s.color??'#42648b'} strokeWidth={s.width??2} strokeDasharray={s.dashed?'4 4':undefined}/>)}
    {points.map((p,i)=><circle key={i} cx={X(p.x)} cy={Y(p.y)} r={small?3.5:4.5} fill={p.open?'white':'#0b1f3a'} stroke={p.open?'#0b1f3a':'white'} strokeWidth="1.5"/>)}
    {circles.map((c,i)=>points.some(p=>p.x===c.x&&p.y===c.y)?null:<circle key={i} cx={X(c.x)} cy={Y(c.y)} r="3" fill={cColor(i)}/>)}
   </g>
   {!hideTickLabels&&ticksX.map(t=>label(t.label.replaceAll('$',''),X(t.value),top+ph+17,'tx'+t.value,'#58697c',48))}
   {!hideTickLabels&&ticksY.map(y=>label(String(Number(y.toFixed(2))),left-19,Y(y),'ty'+y,'#58697c',44))}
   {inY(0)&&label('x',left+pw+17,Y(0)-17,'x','#58697c',24)}
   {inX(0)&&label('y',X(0)+19,top-14,'y','#58697c',24)}
   {names.map(({tex,color,width:w},i)=>label(tex,centers[i][0],centers[i][1],'label'+i,color,Math.max(54,w+30)))}
  </svg>
  <figcaption>
   {axisDescription&&<p className="meta"><MathText text={axisDescription}/></p>}
   {curves.map((c,i)=><p key={'l'+i}><span className="figure-key" data-dashed={c.dashed} style={{color:c.color??teal}} aria-hidden="true"/><MathText text={c.label}/></p>)}
   {circles.map((c,i)=>c.label&&<p key={'c'+i} ><span className="figure-key" data-dashed={c.dashed} style={{color:cColor(i)}} aria-hidden="true"/><MathText text={c.label}/></p>)}
   {!compact&&(points.length>0||segments.some(s=>s.label))&&<details className="m2-figure-details"><summary>座標と長さを確かめる</summary>{points.map((p,i)=>{
    const name=pName(i);
    const namedInLabel=p.label.includes(`$${name}(`)||p.label.includes(`$${name}$`);
    return <p key={i}>{!namedInLabel&&<><Formula tex={name}/><span>：</span></>}<MathText text={p.label}/></p>;
   })}{segments.filter(s=>s.label).map((s,i)=><p key={'s'+i}><MathText text={s.label!}/></p>)}</details>}
  </figcaption>
 </figure>;
}
