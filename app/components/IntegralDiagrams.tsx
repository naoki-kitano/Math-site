"use client";
import CoordinateDiagram, {type CoordinateDiagramProps as Diagram} from "./CoordinateDiagram";
const blue="#42648b";
export const integralFigures:Record<string,Record<number,Diagram>>={
 "antiderivatives":{
  0:{title:"定数を足しても傾きは同じ",description:"曲線の高さは違っても、同じ横の値での傾きは一致します。どちらも微分すると同じ関数になります。",xRange:[-2,2],yRange:[-1,6],
   curves:[{label:"$y=x^2$",value:x=>x*x,color:blue},{label:"$y=x^2+3$",value:x=>x*x+3}],points:[{x:1,y:1,label:"$(1,1)$：傾き $2$"},{x:1,y:4,label:"$(1,4)$：傾き $2$"}],
   segments:[{from:[.5,0],to:[1.5,2],dashed:true,label:"下の曲線の接線の一部"},{from:[.5,3],to:[1.5,5],dashed:true,label:"上の曲線の接線の一部"}]},
  1:{title:"傾き三の直線は一つではない",description:"すべての原始関数を表すには、縦の位置を決める定数が必要です。ここでは三本の例を描いています。",xRange:[-2,2],yRange:[-4,4],
   curves:[{label:"$y=3x-1$",value:x=>3*x-1,color:blue},{label:"$y=3x$",value:x=>3*x},{label:"$y=3x+1$",value:x=>3*x+1,color:"#0b1f3a"}]}
 },
 "integral-constant":{
  0:{title:"一点の条件で高さが決まる",description:"傾きだけなら縦の位置は自由です。点 $(0,3)$ を通る条件を加えると、一つの曲線に決まります。",xRange:[-2,2],yRange:[-1,6],
   curves:[{label:"条件を満たす $y=x^2+3$",value:x=>x*x+3},{label:"$y=x^2$ はこの点を通らない",value:x=>x*x,dashed:true,color:blue}],points:[{x:0,y:3,label:"指定点 $(0,3)$"}]},
  1:{title:"点の条件は積分した式へ入れる",description:"積分した式へ横座標 $1$ と高さ $2$ を入れます。$1-2+C=2$ より $C=3$ です。",xRange:[-1,3],yRange:[-2,6],
   curves:[{label:"$y=x^2-2x+3$",value:x=>x*x-2*x+3},{label:"比較：$y=x^2-2x$",value:x=>x*x-2*x,dashed:true,color:blue}],points:[{x:1,y:2,label:"指定点 $(1,2)$"}]}
 },
 "definite-integrals":{
  0:{title:"軸より上の部分を足し合わせる",description:"この区間では高さが非負なので、定積分は三角形の面積と一致します。",xRange:[-.5,2.5],yRange:[-.5,4.5],
   curves:[{label:"$y=2x$",value:x=>2*x}],areas:[{from:0,to:2,upper:x=>2*x,lower:()=>0,label:"$\\int_0^2 2x\\,dx=4$"}],segments:[{from:[2,0],to:[2,4],label:"右端 $x=2$"}],points:[{x:0,y:0,label:"$(0,0)$"},{x:2,y:4,label:"$(2,4)$"}]},
 },
 "chapter-seven-check":{
  0:{title:"導関数と点の二つの条件を見る",description:"曲線は指定点を通り、各点の傾きは与えられた導関数と一致します。",xRange:[-3,2],yRange:[0,6],
   curves:[{label:"$y=x^2+x+2$",value:x=>x*x+x+2}],points:[{x:-1,y:2,label:"指定点 $(-1,2)$"}]},
 }
};
export default function IntegralDiagrams({slug,index}:{slug:string;index:number}){
 const figure=integralFigures[slug]?.[index];return figure?<CoordinateDiagram {...figure}/>:null;
}
