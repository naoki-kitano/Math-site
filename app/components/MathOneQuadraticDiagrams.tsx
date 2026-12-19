"use client";
import Math1QuadraticDiagram from "./Math1QuadraticDiagram";
import CoordinateDiagram,{type CoordinateDiagramProps as Diagram} from "./CoordinateDiagram";
const blue="#42648b";
const parabola=(h:number,k:number,a=1)=>{
 const base=h===0?"x":`(x${h<0?"+":"-"}${Math.abs(h)})`;
 const shift=k===0?"":`${k<0?"":"+"}${k}`;
 return {label:`$y=${a===1?"":a===-1?"-":a}${base}^2${shift}$`,value:(x:number)=>a*(x-h)**2+k};
};
function vertexFigure(h:number,k:number,a:number,title:string):Diagram{return {title,description:"軸から左右に同じ距離の点は、同じ高さです。",xRange:[h-3,h+3],yRange:[Math.min(k,k+a)-2,Math.max(k,k+4*a)+2],curves:[parabola(h,k,a)],points:[{x:h,y:k,label:`頂点 $(${h},${k})$`},{x:h-1,y:k+a,label:`$(${h-1},${k+a})$`},{x:h+1,y:k+a,label:`$(${h+1},${k+a})$`}],segments:[{from:[h,Math.min(k,k+a)-2],to:[h,Math.max(k,k+4*a)+2],dashed:true,label:`軸 $x=${h}$`}]};}
function intervalFigure(l:number,r:number):Diagram{return {title:"区間と頂点の位置",description:l<1?"頂点が区間内にあるので、両端のほかに頂点の高さも比べます。":"頂点は区間の左。右へ進むほど軸から離れ、高さが増します。",xRange:[-1,4],yRange:[-1,6],curves:[{label:`$y=(x-1)^2$、$${l}\\le x\\le${r}$`,value:x=>(x-1)**2,from:l,to:r}],points:[{x:l,y:(l-1)**2,label:`左端 $(${l},${(l-1)**2})$`},{x:r,y:(r-1)**2,label:`右端 $(${r},${(r-1)**2})$`},...(l<1?[{x:1,y:0,label:"頂点 $(1,0)$"}]:[])],segments:[{from:[1,-1],to:[1,6],dashed:true,label:"軸 $x=1$"}]};}
export const mathOneQuadraticFigures:Record<string,(Diagram|undefined)[]>={
 "m1-graph-points":[{title:"横座標から高さを確かめる",description:"横座標 $2$ のとき、曲線の高さは $5$ です。",xRange:[-3,3],yRange:[-1,7],curves:[{label:"$y=x^2+1$",value:x=>x*x+1}],points:[{x:2,y:5,label:"$(2,5)$"}]}],
 "m1-domain-range":[{title:"指定された三つの入力だけ",description:"入力は $-1,0,1$ だけ。間を線で結ばず、値域は $\\{0,1\\}$ です。",xRange:[-2,2],yRange:[-1,2],points:[{x:-1,y:1,label:"$(-1,1)$"},{x:0,y:0,label:"$(0,0)$"},{x:1,y:1,label:"$(1,1)$"}]},{title:"区間のすべての入力",description:"$0\\le x\\le2$ の入力から $1\\le y\\le5$ の出力が得られます。両端を含む線分です。",xRange:[-1,3],yRange:[-1,6],curves:[{label:"$y=2x+1$、$0\\le x\\le2$",value:x=>2*x+1,from:0,to:2}],points:[{x:0,y:1,label:"左端 $(0,1)$"},{x:2,y:5,label:"右端 $(2,5)$"}]}],
 "m1-basic-parabola":[{title:"頂点と左右対称",description:"$x=1$ と $x=-1$ で高さは同じです。",xRange:[-3,3],yRange:[-1,5],curves:[{label:"$y=x^2$",value:x=>x*x}],points:[{x:0,y:0,label:"頂点 $(0,0)$"},{x:1,y:1,label:"$(1,1)$"},{x:-1,y:1,label:"$(-1,1)$"}]},{title:"同じ縮尺で開き方を比べる",description:"$x=1$ で高さはそれぞれ $1,2$。同じ高さでは、係数が大きい方が縦の軸に近くなります。",xRange:[-3,3],yRange:[-1,5],curves:[{label:"$y=x^2$",value:x=>x*x},{label:"破線：$y=2x^2$",value:x=>2*x*x,color:blue,dashed:true}],points:[{x:1,y:1,label:"$y=x^2$ の $(1,1)$"},{x:1,y:2,label:"$y=2x^2$ の $(1,2)$"}]}],
 "m1-parabola-translation":[{title:"点の座標には移動量を足す",description:"どちらの座標にも移動量を足します。",xRange:[-1,5],yRange:[-1,5],points:[{x:1,y:1,label:"移動前 $(1,1)$"},{x:3,y:2,label:"移動後 $(3,2)$"}],segments:[{from:[1,1],to:[3,1],dashed:true,label:"横へ $2$"},{from:[3,1],to:[3,2],dashed:true,color:"#955014",label:"縦へ $1$"}]},{title:"放物線全体を同じだけ移す",description:"右へ $2$ 移したので、移動前の横座標は $x-2$ です。",xRange:[-2,5],yRange:[-1,6],curves:[{label:"移動前 $y=x^2$",value:x=>x*x,color:blue,dashed:true},{label:"移動後 $y=(x-2)^2+1$",value:x=>(x-2)**2+1}],points:[{x:0,y:0,label:"$(0,0)$"},{x:2,y:1,label:"$(2,1)$"}]}],
 "m1-quadratic-graph":[vertexFigure(1,-3,2,"頂点と二つの確認点"),vertexFigure(-2,1,1,"平方完成で頂点の位置を読む")],
 "m1-parabola-extrema":[vertexFigure(2,1,1,"最小値と、それをとる入力"),vertexFigure(-2,1,1,"平方完成後の最小値")],
 "m1-interval-extrema":[intervalFigure(0,3),intervalFigure(2,3)],
 "m1-equation-graph":[{title:"解は共有点の横座標",description:"$y=0$ になる二点の横座標が方程式の解です。",xRange:[-3,4],yRange:[-3,5],curves:[{label:"$y=x^2-x-2$",value:x=>x*x-x-2}],points:[{x:-1,y:0,label:"$(-1,0)$"},{x:2,y:0,label:"$(2,0)$"}]},{...vertexFigure(1,0,1,"重解なら一点で接する"),description:"最も低い頂点だけが $x$ 軸上にあります。"}],
 "m1-quadratic-inequality":[{title:"関数値が負になる入力を選ぶ",description:"$x^2-x-2<0$ の解は $-1<x<2$。関数値が $0$ となる値は、厳密不等号の解に含みません。",xRange:[-3,4],yRange:[-4,6],curves:[{label:"$y=x^2-x-2$",value:x=>x*x-x-2}],points:[{x:-1,y:0,label:"左の交点 $(-1,0)$"},{x:2,y:0,label:"右の交点 $(2,0)$"}]},{title:"二つの交点の間で正",description:"$-x^2+x+2>0$ の解は $-1<x<2$。上に凸なので内側で $x$ 軸より上です。",xRange:[-3,4],yRange:[-6,4],curves:[{label:"$y=-x^2+x+2$",value:x=>-x*x+x+2}],points:[{x:-1,y:0,label:"$(-1,0)$"},{x:2,y:0,label:"$(2,0)$"}]}],
 "m1-quadratic-inequality-boundaries":[{...vertexFigure(1,0,1,"頂点以外では正"),description:"$x=1$ だけが高さ $0$ です。これを除く全ての点で高さは正です。"},{...vertexFigure(0,1,1,"横軸と交わらず、常に正"),description:"最も低い頂点でも高さは $1$ です。"}],
 "m1-graph-intersections":[{title:"同じ横座標で二つの高さが一致",description:"共有点の横座標では、直線と放物線の高さが等しくなります。",xRange:[-3,4],yRange:[-1,6],curves:[{label:"$y=x^2$",value:x=>x*x},{label:"$y=x+2$",value:x=>x+2,color:blue,dashed:true}],points:[{x:-1,y:1,label:"$(-1,1)$"},{x:2,y:4,label:"$(2,4)$"}]}],
 "m1-quadratic-model":[undefined,{title:"辺の長さと面積",description:"$0<x<6$ で $S=-(x-3)^2+9$。両端は長方形にならず、頂点では面積 $9$ を実際にとれます。",axisLabels:{x:"$x$",y:"$S$"},xTicks:[{value:0,label:"$0$"},{value:3,label:"$3$"},{value:6,label:"$6$"}],axisDescription:"辺の長さ $x$（$\\mathrm{cm}$）と面積 $S$（$\\mathrm{cm}^2$）",xRange:[-1,7],yRange:[-1,10],curves:[{label:"$S=-(x-3)^2+9$、$0<x<6$",value:x=>9-(x-3)**2,from:0,to:6}],points:[{x:0,y:0,open:true,label:""},{x:6,y:0,open:true,label:""},{x:3,y:9,label:"最大面積 $9$、一辺 $3$"}]}],
};
export default function MathOneQuadraticDiagrams({slug,index,step,complete}:{slug:string;index:number;step?:number;complete?:boolean}){
 const finished=complete??step===undefined;
 if(slug==="m1-quadratic-model"&&index===0)return <Math1QuadraticDiagram kind="m1-quadratic-rectangle" stage={finished||((step??0)>=2)?1:0} reduce/>;
 const figure=mathOneQuadraticFigures[slug]?.[index];if(!figure)return null;
 // Translation has two distinct drawings. Other graphs are revealed by
 // the worked step they explain, with no empty axes before that step.
 if(slug==="m1-parabola-translation"&&!finished){
  const before:Diagram={...figure,title:"移動前の位置",points:figure.points?.slice(0,1),segments:[],
   curves:figure.curves?.slice(0,1),
   description:index===0?"点 $(1,1)$ から、横と縦にどれだけ進むかを考えます。":"移動前の放物線は、頂点が原点にあります。"};
  return <CoordinateDiagram responsive axisLabels {...before}/>;
 }
 return <CoordinateDiagram responsive axisLabels={!figure.axisDescription} {...figure}/>;
}
