"use client";
import Math1QuadraticDiagram from "./Math1QuadraticDiagram";
import CoordinateDiagram,{type CoordinateDiagramProps as Diagram} from "./CoordinateDiagram";
const blue="#42648b";
export const mathOneQuadraticFigures:Record<string,(Diagram|undefined)[]>={
 "m1-graph-intersections":[{title:"同じ横座標で二つの高さが一致",description:"共有点の横座標では、直線と放物線の高さが等しくなります。",xRange:[-3,4],yRange:[-1,6],curves:[{label:"$y=x^2$",value:x=>x*x},{label:"$y=x+2$",value:x=>x+2,color:blue,dashed:true}],points:[{x:-1,y:1,label:"$(-1,1)$"},{x:2,y:4,label:"$(2,4)$"}]}],
 "m1-quadratic-model":[undefined,{title:"辺の長さと面積",description:"$0<x<6$ で $S=-(x-3)^2+9$。両端は長方形にならず、頂点では面積 $9$ を実際にとれます。",axisLabels:{x:"$x$",y:"$S$"},xTicks:[{value:0,label:"$0$"},{value:3,label:"$3$"},{value:6,label:"$6$"}],axisDescription:"辺の長さ $x$（$\\mathrm{cm}$）と面積 $S$（$\\mathrm{cm}^2$）",xRange:[-1,7],yRange:[-1,10],curves:[{label:"$S=-(x-3)^2+9$、$0<x<6$",value:x=>9-(x-3)**2,from:0,to:6}],points:[{x:0,y:0,open:true,label:""},{x:6,y:0,open:true,label:""},{x:3,y:9,label:"最大面積 $9$、一辺 $3$"}]}],
};
export default function MathOneQuadraticDiagrams({slug,index,step,complete}:{slug:string;index:number;step?:number;complete?:boolean}){
 const finished=complete??step===undefined;
 if(slug==="m1-quadratic-model"&&index===0)return <Math1QuadraticDiagram kind="m1-quadratic-rectangle" stage={finished||((step??0)>=2)?1:0} reduce/>;
 const figure=mathOneQuadraticFigures[slug]?.[index];if(!figure)return null;
 return <CoordinateDiagram responsive axisLabels={!figure.axisDescription} {...figure}/>;
}
