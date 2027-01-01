import {addRepairExamples,quadraticTopic as topic,m,w,solved,num,poly,vertexForm,linearFactor,substitutionPrep,boundaryPrep,coordinatePrep} from "./math1-quadratic-authoring";
import {addPair,type Worked} from "./math1-topic";
export const intersectionCases:{f:number[];g:number[];xs:number[];ys:number[]}[]=[];
function intersections(p:number,q:number,slope:number,constant:number,otherQuadratic=false):Worked{
 const g=[otherQuadratic?1:0,slope,constant],f=[g[0]+1,slope-p-q,constant+p*q],xs=[...new Set([p,q])].sort((a,b)=>a-b),ys=xs.map(x=>g[0]*x*x+g[1]*x+g[2]);
 intersectionCases.push({f,g,xs,ys});
 return w(m`$y=${poly(f[0],f[1],f[2])}$ と $y=${poly(g[0],g[1],g[2])}$ の共有点を求めなさい。`,xs.map((x,i)=>m`$(${x},${ys[i]})$`).join("、")+"。","同じ点では横座標も縦座標も同じなので、二つの右辺を等しくします。",[m`共有点では二つの高さが等しいので、$${poly(f[0],f[1],f[2])}=${poly(g[0],g[1],g[2])}$。`,m`両辺の同類項をまとめると $${poly(1,-p-q,p*q)}=0$、つまり $${linearFactor(p)}${linearFactor(q)}=0$。したがって $x=${xs.join(",")}$。`,m`$y=${poly(g[0],g[1],g[2])}$ へ戻すと、${xs.map((x,i)=>m`$x=${x}$ のとき $y=${ys[i]}$`).join("、")}。どの点も二つの元の式を満たします。`]);
}
export const sharedPoints=topic("m1-graph-intersections","二つのグラフの共有点","同じ横座標で、二つのグラフの高さが等しい場所を探そう。",[
 m`二つのグラフの共有点は、二つの式を同時に満たす点です。同じ横座標で縦座標も等しいため、右辺同士を等しくして横座標を求めます。`,
 m`$y=x^2$ と $y=x+2$ なら $x^2=x+2$ より $(x-2)(x+1)=0$。$x=-1,2$ です。直線の式へ戻すと $y=1,4$ なので、共有点は $(-1,1),(2,4)$。横座標だけで終わりにしません。`,
 m`二つの放物線でも方法は同じです。整理後の二次の項が消えて一次方程式になる場合もあります。式の形を確かめてから解きます。`,
],"二つの式を同時に満たす横座標を求め、縦座標も計算します。",[
 {id:"parabola-line",title:"二つの高さを等しくする",why:"共有点では二つの関数値が等しくなります。",sample:intersections(-1,2,1,2),
  example:{title:"同じ高さになる場所",prompt:m`$\textcolor{#176c82}{y=x^2}$ と $\textcolor{#936114}{y=-x+2}$ の共有点を求めなさい。`,steps:[
    {title:"",text:m`同じ $x$ で高さが等しくなる条件は $x^2=-x+2$ です。`,tex:m`(x+2)(x-1)=0`},
    {title:"",text:m`$x=-2,1$ を直線の式 $y=-x+2$ に戻すと、高さは順に $4,1$ です。`,tex:m`(-2,4),\quad(1,1)`,drawing:{kind:"quadratic-model",task:{mode:"intersect",touch:false}}},
  ]},items:[intersections(0,3,1,1),intersections(-2,1,2,3),intersections(1,4,-1,2),intersections(-1,-3,0,2),intersections(2,2,2,0),intersections(-2,2,1,-1),intersections(0,1,-2,3),intersections(-1,3,1,0)]},
 {id:"two-parabolas",title:"放物線同士でも同じ横座標で比べる",why:"右辺同士を等しくし、同類項を整理して方程式にします。",sample:intersections(-1,2,1,0,true),
  example:{title:"二つの放物線が接するとき",prompt:m`$\textcolor{#176c82}{y=2x^2+1}$ と $\textcolor{#936114}{y=x^2-2x}$ の共有点を求めなさい。`,steps:[
    {title:"",text:m`二つの高さの差が $0$ になる点を探します。`,tex:m`2x^2+1-(x^2-2x)=(x+1)^2`},
    {title:"",text:m`$x=-1$ でだけ差 $(x+1)^2$ が $0$。高さは $2(-1)^2+1=3$ なので、共有点は $(-1,3)$ だけです。`,drawing:{kind:"quadratic-model",task:{mode:"intersect",touch:true}}},
  ]},items:[intersections(0,2,1,1,true),intersections(-2,1,-1,2,true),intersections(1,3,0,-1,true),intersections(-1,-1,2,0,true),intersections(-2,2,-1,1,true),intersections(0,3,1,-2,true)]},
],[substitutionPrep,coordinatePrep]);
addPair(sharedPoints,"no-shared-point","共有点がないことを式で確かめる","右辺同士を等しくした式が実数解をもたなければ、共有点もありません。",[
 w(m`$y=x^2+1$ と $y=0$ の共有点を求めなさい。`,"共有点はありません。","平方の符号を調べます。",m`$x^2+1=0$ なら $x^2=-1$ となり、実数解がありません。`),
 w(m`$y=x^2+2$ と $y=1$ の共有点を求めなさい。`,"共有点はありません。","右辺同士を等しくして、平方の値を調べます。",m`$x^2+2=1$ より $x^2=-1$。実数では成り立ちません。`),
]);
addPair(sharedPoints,"cancel-quadratic","二次の項が消える共有点計算","右辺を等しくして整理した後の次数で、解く方法を決めます。",[
 w(m`$y=x^2+x$ と $y=x^2+2$ の共有点を求めなさい。`,m`$(2,6)$。`,"両辺の二次の項を引いてみます。",m`$x^2+x=x^2+2$ より $x=2$。どちらの式でも $y=6$ です。`),
 w(m`$y=2x^2-x$ と $y=2x^2+3$ の共有点を求めなさい。`,m`$(-3,21)$。`,"同じ二次の項が消えるので、残る一次方程式を解きます。",[m`同じ高さなので $2x^2-x=2x^2+3$。両辺から $2x^2$ を引くと $-x=3$、よって $x=-3$。`,m`$y=2(-3)^2+3=21$。`]),
]);

function rectangle(L:number,maximum:boolean):Worked{
 const formula=poly(-1,L,0),h=L/2,area=L*L/4;
 const worked=maximum?solved:w;
 return worked(m`周の長さが $${2*L}\,\mathrm{cm}$ の長方形で、一辺を $x\,\mathrm{cm}$ とします。${maximum?"面積が最大になる辺の長さと最大面積を求めなさい。":"面積を表す関数と、実数の変数 $x$ の定義域を求めなさい。"}辺の長さは正とします。`,maximum?m`二辺はともに $${num(h)}\,\mathrm{cm}$、最大面積は $${num(area)}\,\mathrm{cm}^2$。`:m`$S=${formula}$、$0<x<${L}$。`,maximum?"周の長さから他方の辺を表し、面積を平方完成します。頂点が実際の長方形になるかも確認します。":"向かい合う辺が二本ずつあることから、二辺の和を求めます。",m`他方の辺を $y\,\mathrm{cm}$ とすると $2x+2y=${2*L}$、よって $y=${L}-x$。

二辺の長さは正なので $x>0$ かつ $${L}-x>0$、よって $0<x<${L}$。

面積を $S\,\mathrm{cm}^2$ とすると、$S=x(${L}-x)=${formula}$。`+(maximum?m`

平方完成すると $S=${vertexForm(-1,h,area)}$。範囲内の $x=${num(h)}$ で引く平方が $0$ になります。二辺がともに $${num(h)}\,\mathrm{cm}$ のとき、面積は最大 $${num(area)}\,\mathrm{cm}^2$ です。`:"両端では一辺の長さが $0$ になるので、端は含めません。"));
}
function heightModel(h:number,k:number,last:number):Worked{
 const b=2*h,c=k-h*h;
 return solved(m`教材用のモデルとして、時刻 $t$ 秒の高さ $H$ メートルを $H=-t^2+${b}t+${c}$（$0\le t\le${last}$）で表します。この期間の最高の高さと、その時刻を求めなさい。`,m`$t=${h}$ 秒で、最高の高さは $${k}$ メートル。`,"入力は時刻、出力は高さです。平方完成して頂点の時刻が期間内か確かめます。",m`$H=-(t-${h})^2+${k}$。$0\le${h}\le${last}$ なので、引く平方が $0$ になる時刻は期間内です。$t=${h}$ 秒で最高の高さ $${k}$ メートルになります。`);
}
export const quadraticModel=topic("m1-quadratic-model","数量を表す二次関数","一つの長さを決めると、もう一方の長さはどう決まるだろう？",[
 m`文章から式を作るときは、まず入力と出力が何の量か、単位は何かを決めます。式を計算する前に、その場面で入力がとれる範囲を考えます。`,
 m`周の長さが $12\,\mathrm{cm}$ の長方形で一辺が $x\,\mathrm{cm}$ なら、他方は $(6-x)\,\mathrm{cm}$。面積は $S=x(6-x)$ ですが、長方形の辺が正という条件から $0<x<6$ が必要です。`,
 m`最大値を求めたら、数式の値だけでなく、どの量がいくらになるのかを単位付きで答えます。頂点が求める範囲に入らなければ、その値を場面の答えにはできません。`,
],"式・定義域・単位をそろえ、計算した値を元の場面へ戻します。",[
 {id:"rectangle-model",title:"辺の条件から式と範囲を作る",why:"周の長さから他方の辺を表し、二辺の正の条件を両方使います。",sample:rectangle(6,false),
  example:{title:"一辺が伸びると他方はどうなるか",prompt:m`周が $28\,\mathrm{cm}$ の長方形で、一辺は $x\,\mathrm{cm}$ です。面積 $S\,\mathrm{cm}^2$ を $x$ の式で表し、$x$ の範囲も求めなさい。`,steps:[
    {title:"",text:m`隣り合う二辺の和は周の半分の $14\,\mathrm{cm}$。一辺が伸びた分だけ、他方は縮みます。`,tex:m`S=\textcolor{#176c82}{x}\textcolor{#936114}{(14-x)}`,drawing:{kind:"quadratic-model",task:{mode:"perimeter",half:14}}},
    {title:"",text:m`二辺の長さはどちらも正なので、$x>0$ かつ $14-x>0$ です。`,tex:m`S=-x^2+14x,\quad 0<x<14`},
  ]},items:[rectangle(8,false),rectangle(10,false),rectangle(7,false),rectangle(12,false),rectangle(5,false),rectangle(9,false)]},
 {id:"rectangle-maximum",title:"面積を平方完成し、辺の長さへ戻す",why:"平方の項が $0$ になる長さが、正の辺を作れるかも確認します。",sample:rectangle(6,true),
  example:{title:"面積が最大になる二辺",prompt:m`周が $28\,\mathrm{cm}$ の長方形で、面積が最大になる二辺の長さと、その面積を求めなさい。`,steps:[
    {title:"",text:m`辺の長さを $x,14-x$（単位は $\mathrm{cm}$）とします。$0<x<14$ で面積を平方完成します。`,tex:m`S=x(14-x)=49-(x-7)^2`},
    {title:"",text:m`$S=49-(x-7)^2$ で、範囲内の $x=7$ なら引く数は $0$。一辺 $7\,\mathrm{cm}$ の正方形で最大 $49\,\mathrm{cm}^2$ です。`,drawing:{kind:"quadratic-model",task:{mode:"area",half:14}}},
  ]},items:[rectangle(8,true),rectangle(7,true),rectangle(10,true),rectangle(5,true),rectangle(12,true),rectangle(9,true)]},
 {id:"time-height",title:"時刻と高さを区別して答える",why:"横の変数は時刻、関数値は高さです。頂点の二つの座標の意味を分けます。",sample:heightModel(2,5,4),
  example:{title:"時刻と高さを読み分ける",prompt:m`$t$ 秒後の高さ $H$ メートルが $H=-t^2+8t+1$（$0\le t\le5$）で表されます。この間の最高の高さと時刻を求めなさい。`,steps:[
    {title:"",text:m`時刻 $t$ がいくつのときに一番高くなるか、平方完成して調べます。`,tex:m`H=17-(t-4)^2`},
    {title:"",text:m`$H=17-(t-4)^2$ で、引く数が $0$ になる $t=4$ は範囲内です。最高は $4$ 秒後の $17$ メートルです。`,drawing:{kind:"quadratic-model",task:{mode:"height",start:1,peakTime:4,end:5}}},
  ]},items:[heightModel(1,3,2),heightModel(2,7,4),heightModel(3,10,6),heightModel(2,6,3),heightModel(1,4,2),heightModel(3,12,5)]},
],[substitutionPrep,boundaryPrep]);
sharedPoints.lesson.prerequisites=[{slug:"m1-graph-points",label:"座標とグラフ上の点"},{slug:"m1-quadratic-factor-equation",label:"二次方程式"}];
quadraticModel.lesson.prerequisites=[{slug:"m1-interval-extrema",label:"区間内の最大値・最小値"}];
export const quadraticApplicationTopics=[sharedPoints,quadraticModel];
addRepairExamples(sharedPoints,"parabola-line",["5"]);
addRepairExamples(sharedPoints,"two-parabolas",["4"]);
addRepairExamples(quadraticModel,"rectangle-maximum",["2"]);
