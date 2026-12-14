import CoordinateDiagram,{type CoordinateDiagramProps as Diagram} from "./CoordinateDiagram";
const m=String.raw;
export const math3IntegralFigures:Record<string,Record<number,Diagram>>={
 "m3-antiderivative-constant":{0:{title:"高さが違っても傾きは同じ",description:m`$x^2+C$ は上下に平行移動した曲線です。同じ横の座標での傾きは、どれも $2x$ です。`,xRange:[-2,2],yRange:[-3,6],curves:[
 {label:m`$y=x^2$`,value:x=>x*x},{label:m`$y=x^2+2$`,value:x=>x*x+2,color:"#42648b"},{label:m`$y=x^2-2$`,value:x=>x*x-2,color:"#a4513a"}]}},
 "m3-trig-substitution":{
 0:{title:"余弦が正になる範囲",description:m`右半円では $\cos\theta>0$。白丸の両端では $\cos\theta=0$ です。`,xRange:[-1.35,1.35],yRange:[-1.35,1.35],tick:2,
 axisLabels:{x:m`$\cos\theta$`,y:m`$\sin\theta$`,widthEm:2.65},
 axisDescription:m`図は $\sin\theta=x=\frac12$、$\theta=\frac\pi6$ の例です。`,
 circles:[{x:0,y:0,r:1,label:"半径 $1$",color:"#64748b"}],
 arcs:[{x:0,y:0,r:1,from:-Math.PI/2,to:Math.PI/2,label:m`$-\dfrac\pi2<\theta<\dfrac\pi2$`,color:"#087c70"},
 {x:0,y:0,r:0.35,from:0,to:Math.PI/6,label:"",symbol:m`\theta`,labelOffset:[14,-4],color:"#526176",width:1.5}],
 segments:[{from:[0,0],to:[Math.sqrt(3)/2,0.5],color:"#64748b"},{from:[0,0],to:[Math.sqrt(3)/2,0],label:m`$\cos\theta=\sqrt{1-x^2}$`,color:"#176c82",width:4},{from:[Math.sqrt(3)/2,0],to:[Math.sqrt(3)/2,0.5],label:m`$\sin\theta=x$`,color:"#925d16",width:4}],
 points:[{x:Math.sqrt(3)/2,y:0.5,label:""},{x:0,y:1,open:true,label:""},{x:0,y:-1,open:true,label:""}]},
 1:{title:"上半円の高さを根号で表す",description:m`$y=\sqrt{1-x^2}$ は上半円です。両端の白丸 $(-1,0)$ と $(1,0)$ は、被積分関数の分母が $0$ になるので除きます。`,xRange:[-1.3,1.3],yRange:[-0.3,1.3],tick:0.5,
 curves:[{label:m`$y=\sqrt{1-x^2}$（$-1<x<1$）`,value:x=>Math.sqrt(1-x*x),from:-1,to:1}],points:[{x:-1,y:0,open:true,label:""},{x:1,y:0,open:true,label:""}]}
 }
};
export default function Math3IntegralDiagrams({slug,index}:{slug:string;index:number}){
 const figure=math3IntegralFigures[slug]?.[index];
 return figure?<CoordinateDiagram {...figure}/>:null;
}
