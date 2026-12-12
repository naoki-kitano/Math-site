import type {Exercise} from '../content/lessons';
import CoordinateDiagram,{type CoordinateDiagramProps} from './CoordinateDiagram';

const square=(v:string,a:number)=>a===0?`${v}^2`:`(${v}${a<0?'+':'-'}${Math.abs(a)})^2`;

export function geometryAnswerFigure(exercise:Exercise):CoordinateDiagramProps|null{
 const spec=exercise.region;
 if(!spec)return null;
 if(spec.kind==='half-plane'){
  const b=spec.intercept,above=spec.side==='above',side=above?'上側':'下側';
  const line=(x:number)=>x+b;
  return {
   title:'解答の領域図',
   description:`直線の${side}。${spec.closed?'実線の境界も含む。':'破線の境界は含まない。'}`,
   xRange:[-3,3],yRange:[b-3,b+3],
   curves:[{label:`境界 $y=x+${b}$`,value:line,dashed:!spec.closed}],
   areas:[{
    from:-3,to:3,upper:above?()=>b+3:line,lower:above?line:()=>b-3,
    label:`直線の${side}`,
   }],
  };
 }
 const {h,k,closed,outside}=spec,r=2;
 const left=spec.side==='left',side=left?'左':'右';
 const halfHeight=(x:number)=>Math.sqrt(Math.max(0,r*r-(x-h)**2));
 const upper=(x:number)=>k+halfHeight(x),lower=(x:number)=>k-halfHeight(x);
 return {
  title:'解答の領域図',
  description:outside?'円の外側と右半平面の重なり。円周を除き、縦軸上では上下の二部分を含む。':
   `円の内部の${side}半分。${closed?'円弧も直径も含む。':'円弧は含まず、直径は両端を除いて含む。'}`,
  xRange:[h-3,h+3],yRange:[k-3,k+3],
  circles:[{x:h,y:k,r,labelOffset:[19,18],label:`境界 $${square('x',h)}+${square('y',k)}=4$`,dashed:!closed}],
  areas:outside?[
   {from:h,to:h+r,upper:()=>k+3,lower:upper,label:'上側の円外'},
   {from:h,to:h+r,upper:lower,lower:()=>k-3,label:'下側の円外'},
   {from:h+r,to:h+3,upper:()=>k+3,lower:()=>k-3,label:'右側の円外'}
  ]:[{from:left?h-r:h,to:left?h:h+r,upper,lower,label:`${side}半円の領域`}],
  segments:outside?[
   {from:[h,k-3],to:[h,k-r],label:`境界 $x=${h}$`,labelOffset:[40,0]},
   {from:[h,k+r],to:[h,k+3]},
  ]:[{from:[h,k-r],to:[h,k+r],label:`境界 $x=${h}$`}],
  points:[
   {x:h,y:k-r,label:`$A(${h},${k-r})$`,labelOffset:[left?19:-19,15],open:!closed},
   {x:h,y:k+r,label:`$B(${h},${k+r})$`,labelOffset:[left?19:-19,-15],open:!closed},
  ]
 };
}
export default function Math2GeometryAnswerDiagram({exercise}:{exercise:Exercise}){
 const figure=geometryAnswerFigure(exercise),spec=exercise.region;
 if(!figure||!spec)return null;
 return <div data-geometry-answer={exercise.id}>
  <CoordinateDiagram {...figure} directLabels compact/>
  {(spec.kind==='half-plane'||spec.outside)&&<p className="meta">色の付いた領域は、図の外にも続きます。</p>}
 </div>;
}
