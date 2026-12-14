import CoordinateDiagram, {type CoordinateDiagramProps as Diagram} from "./CoordinateDiagram";
// The drawn curve is strictly increasing, so its sign change determines this plotted crossing.
const crossing = (() => {
  let left = 0,
    right = 1;
  for (let i = 0; i < 50; i++) {
    const middle = (left + right) / 2;
    if (middle ** 3 + middle < 1) left = middle;
    else right = middle;
  }
  return (left + right) / 2;
})();
const blue="#42648b";
export const limitFigures:Record<string,Record<number,Diagram>>={
 "m3-limit-and-value":{
  0:{title:"点が欠けていても、近づく高さは読める",description:"$x\\ne1$ では $y=x+1$。白い点 $(1,2)$ は含まれませんが、左右からの高さは $2$ に近づきます。",xRange:[-1,3],yRange:[-1,5],curves:[{label:"$y=\\frac{x^2-1}{x-1}$（$x\\ne1$）",value:x=>x+1}],points:[{x:1,y:2,open:true,label:"含まれない点 $(1,2)$"}]},
  1:{title:"関数値を変える前",description:"破線の上端が今の点 $(1,5)$、下端の白丸が左右から近づく先です。",xRange:[-1,3],yRange:[-1,6],segments:[{from:[1,5],to:[1,2],dashed:true}],curves:[{label:"$g(x)=x+1$（$x\\ne1$）",value:x=>x+1}],points:[{x:1,y:2,open:true,label:"近づく高さは $2$"},{x:1,y:5,label:"変更前の点 $(1,5)$"}]}
 },
 "m3-one-sided-limits":{
  0:{title:"左と右で異なる高さ",description:"$x<0$ では $-1$、$x>0$ では $1$。$x=0$ の左右がつながりません。",xRange:[-3,3],yRange:[-2,2],curves:[{label:"$y=\\frac{|x|}{x}$：$x<0$",value:()=>-1,to:0},{label:"$x>0$ の部分",value:()=>1,from:0}],points:[{x:0,y:-1,open:true,label:"左極限 $-1$"},{x:0,y:1,open:true,label:"右極限 $1$"}]},
  1:{title:"分母の符号で向きが変わる",description:"縦軸の右では正に大きく、左では負に大きくなります。二つの枝はつながっていません。",xRange:[-3,3],yRange:[-4,4],curves:[{label:"$y=\\frac{1}{x}$：$x<0$",value:x=>1/x,to:-.02},{label:"$x>0$ の枝",value:x=>1/x,from:.02}]}
 },
 "m3-limits-at-infinity":{
  1:{title:"正負の無限遠で異なる近づき先",description:"$y=\\frac{\\sqrt{x^2+1}}{x}$ は、右の無限遠で $1$、左の無限遠で $-1$ に近づきます。",xRange:[-5,5],yRange:[-3,3],curves:[{label:"$y=\\frac{\\sqrt{x^2+1}}{x}$：$x<0$",value:x=>Math.sqrt(x*x+1)/x,to:-.03},{label:"$x>0$ の枝",value:x=>Math.sqrt(x*x+1)/x,from:.03}],segments:[{from:[-5,1],to:[5,1],dashed:true,label:"$y=1$"},{from:[-5,-1],to:[5,-1],dashed:true,label:"$y=-1$"}]}
 },
 "m3-continuity":{
  0:{title:"約分しても穴は残る",description:"元の式は $x=1$ で分母が $0$ です。",xRange:[-.7,2.7],yRange:[-.35,4],keyTicks:{x:[1,2],y:[1,2,3]},curves:[{label:"$y=x+1$（$x\\ne1$）",value:x=>x+1}],points:[{x:1,y:2,open:true,label:"欠けている点 $(1,2)$"}]},
  1:{title:"傾きは違っても点はつながる",description:"左右の直線が $(0,1)$ で出会います。",xRange:[-2,1.45],yRange:[-1.45,4.2],keyTicks:{x:[-1,1],y:[1,3]},curves:[{label:"$y=x+1$（$x<0$）",value:x=>x+1,to:0},{label:"$y=2x+1$（$x\\ge0$）",value:x=>2*x+1,from:0,color:blue}],points:[{x:0,y:1,label:""}]}
 },
 "m3-intermediate-value":{
  0:{
   title:"交点の横座標を読む",
   description:"$0$ と $1$ の間に、二つのグラフが交わる横座標 $c$ があります。",
   xRange:[-.17,1.19],yRange:[-.25,2.35],independentAxes:true,
   xTicks:[{value:0,label:"$0$"},{value:crossing,label:"$c$"},{value:1,label:"$1$"}],
   curves:[{label:"$y=x^3+x$",value:x=>x*x*x+x,from:0,to:1}],
   segments:[
    {from:[0,1],to:[1,1],label:"$y=1$",color:"#925d16",width:2.5},
    {from:[crossing,0],to:[crossing,1],dashed:true},
   ],
   points:[{x:crossing,y:1,label:""}]
  },
  1:{
   title:"途中で途切れるグラフ",
   description:"$y=\\dfrac1x$ は $x=0$ で途切れ、$x$ 軸と交わりません。",
   xRange:[-1.7,1.7],yRange:[-2.6,2.6],independentAxes:true,
   curves:[{label:"",value:x=>1/x,to:-.02},{label:"",value:x=>1/x,from:.02}],
   points:[{x:-1,y:-1,label:"$(-1,-1)$"},{x:1,y:1,label:"$(1,1)$"}]
  }
 }
};
export default function Math3LimitDiagrams({slug,index}:{slug:string;index:number}){
 const figure=limitFigures[slug]?.[index];
 return figure?<CoordinateDiagram {...figure}/>:null;
}
