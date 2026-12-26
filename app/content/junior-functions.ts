import {J,S,m,q,solved,ns,finish,explained,questionSet} from "./junior-authoring";
const chapter="座標と関数の基礎",sec=["座標と比例","一次関数と二乗"];
const point=(n:number)=>explained(
 m`点 $P(${n},-2)$ の横の座標と縦の座標を答えなさい。`,
 "原点から横、縦の順に移動します。",
 m`$(x,y)$ の順なので、横の座標は $${n}$、縦の座標は $-2$ です。`,
);
function onGraph(n:number){
 const y=2*n+n%2;
 return explained(
  m`点 $P(${n},${y})$ は直線 $y=2x$ 上にありますか。理由も答えなさい。`,
  "横の座標を式に入れ、縦の座標と比べます。",
  m`$x=${n}$ のとき $2x=${2*n}$。${y===2*n?"縦の座標と一致するので、$P$ は直線上にあります。":m`縦の座標 $${y}$ とは異なるので、$P$ は直線上にありません。`}`,
 );
}
const proportion=(n:number,inverse=false)=>solved(inverse?m`$y$ は $x$ に反比例し、$x=2$ のとき $y=${3*n}$ です。関係を式にしなさい。`:m`$y$ は $x$ に比例し、$x=2$ のとき $y=${2*n}$ です。関係を式にしなさい。`,inverse?m`$y=\frac{${6*n}}x$、$x\ne0$。`:m`$y=${n===1?"":n}x$。`,inverse?"反比例では二つの値の積が一定です。":"比例では $x\\ne0$ のとき、$y$ を $x$ で割った値が一定です。",inverse?m`$xy=2\cdot${3*n}=${6*n}$ なので $x\ne0$。両辺を $x$ で割ると $y=\frac{${6*n}}x$ です。`:m`比例なので $y=ax$ と置くと、$${2*n}=2a$ より $a=${n}$。したがって $y=${n===1?"":n}x$ です。$x=2$ を入れると $y=${2*n}$ になり、与えられた組と一致します。`);
function chooseRelation(k:number,inverse:boolean){
 const y=inverse?3*k:2*k;
 const z=inverse?2*k:3*k;
 return explained(
  m`$y$ は $x$ に比例または反比例し、$(x,y)$ は $(2,${y})$ と $(3,${z})$ をとります。どちらかを理由とともに答え、式を求めなさい。`,
  m`二組の値で $\frac yx$ と $xy$ を比べます。`,
  inverse
   ?m`$2\cdot${y}=3\cdot${z}=${6*k}$。積が同じなので反比例し、$y=\frac{${6*k}}x$（$x\ne0$）です。`
   :m`$\frac{${y}}2=\frac{${z}}3=${k}$。比が同じなので比例し、$y=${k}x$ です。`,
 );
}
const relations=(inverse=false)=>questionSet(
 proportion(3,inverse),proportion(1,inverse),
 [proportion(inverse?5:2,inverse),proportion(4,inverse),chooseRelation(inverse?7:2,inverse),proportion(6,inverse)],
 [chooseRelation(inverse?9:4,inverse),proportion(8,inverse)],
);
function linear(a:number,b:number){
 const slope=a===1?"":a===-1?"-":String(a);
 const constant=b===0?"":b>0?`+${b}`:String(b);
 const change=m`$${Math.abs(a)}$ ${a>0?"増える":"減る"}`;
 return solved(
  m`一次関数 $y=${slope}x${constant}$ の傾きと切片を答え、$x=0$ の点を求めなさい。`,
  m`傾き $${a}$、切片 $${b}$。点は $(0,${b})$。`,
  m`$x$ が $1$ 増えたときの $y$ の変化と、$x=0$ のときの $y$ の値を調べます。`,
  m`$x$ が $1$ 増えると $y$ は ${change}ので、傾きは $${a}$。$x=0$ で $y=${b}$ なので、切片は $${b}$ で、点は $(0,${b})$ です。`,
 );
}
const lines=[[2,3],[2,1],[-3,2],[1,-4],[4,0],[-1,5],[3,-2],[-4,1]].map(([a,b])=>linear(a,b));
function slope(x1:number,y1:number,x2:number,y2:number){
 return explained(
  m`直線が $A(${x1},${y1}),B(${x2},${y2})$ を通ります。傾きを求めなさい。`,
  "一方の点からもう一方へ、横と縦にどれだけ動きますか。",
  m`$A$ から $B$ への変化を比べるので、どちらも $B$ の座標から $A$ の座標を引きます。傾きは $\frac{${y2}-${y1}}{${x2}-${x1}}=${(y2-y1)/(x2-x1)}$ です。`,
 );
}
const slopes=[[1,2,3,8],[1,2,3,4],[1,2,3,6],[2,7,5,1],[1,2,3,12],[4,2,1,5],[2,9,4,3],[1,2,3,18]].map(([a,b,c,d])=>slope(a,b,c,d));
function symmetry(a:number,x:number){
 const value=a*x*x;
 return solved(
  m`$y=${a}x^2$ で $x=${x}$ と $x=-${x}$ のときの値を求め、二点の位置関係を答えなさい。`,
  m`どちらも $y=${value}$。二点は $y$ 軸について対称です。`,
  m`$${x}$ と $-${x}$ の二乗を比べます。`,
  m`$${x}^2=(-${x})^2=${x*x}$ なので、どちらも $y=${a}\times${x*x}=${value}$。高さが同じで $x$ 座標の符号だけが違うので、二点は $y$ 軸について対称です。`,
 );
}
const symmetries=[[2,3],[3,2],[-2,2],[2,4],[3,3],[-3,4],[2,5],[-2,3]].map(([a,x])=>symmetry(a,x));
function rate(n:number){
 const end=n+(n%2===0?2:1);
 return solved(
  m`$y=x^2$ で $x$ が $${n}$ から $${end}$ まで増えるときの変化の割合を求めなさい。`,
  m`$${n+end}$。`,
  m`両端の $x$ に対応する $y$ の値を求め、$y$ の増加量を $x$ の増加量で割ります。`,
  m`$y$ の増加量は $${end*end}-${n*n}=${end*end-n*n}$、$x$ の増加量は $${end}-${n}=${end-n}$。その比は $\frac{${end*end}-${n*n}}{${end}-${n}}=${n+end}$ です。`,
 );
}
export const functionBanks=[
 J(chapter,"coordinates","座標とグラフ上の点","横の座標を式に入れ、出てきた値を点の縦の座標と比べます。",[m`点 $(a,b)$ の一つ目は横、二つ目は縦の座標です。`,m`点 $(a,b)$ がグラフ $y=f(x)$ 上にあることと、$b=f(a)$ が成り立つことは同じです。$f(a)$ は、式の $x$ に $a$ を入れて計算した値です。`],"見た目だけでなく、座標を式へ代入して判断します。",[
  {...S("read","二つの座標を読む","横、縦の順です。",ns.map(n=>point(n))),
   example:{prompt:m`点 $P(-3,2)$ の横の座標と縦の座標を答えなさい。`,steps:[
     {title:"",text:m`原点から左へ $3$、上へ $2$。横の座標は $-3$、縦の座標は $2$ です。`,drawing:{kind:"coordinates",task:{tex:"P",x:-3,y:2}}},
   ]}},
  {...S("on-graph","式を満たすか","縦の座標と計算結果を比べます。",ns.map(onGraph)),
   example:{prompt:m`点 $P(-3,2)$ は直線 $y=-2x$ 上にありますか。理由も答えなさい。`,steps:[
     {title:"",text:m`$x=-3$ のとき、直線の高さは $-2\times(-3)=6$ です。点 $P$ の高さ $2$ と違うので、直線上にありません。`,drawing:{kind:"coordinates",task:{tex:"P",x:-3,y:2,slope:-2}}},
   ]}}
 ],sec[0]),
 J(chapter,"proportion","比例と反比例","比例なら対応する値の比が、反比例なら積が一定です。",[m`比例は $y=ax$（$a\ne0$）、反比例は $y=\frac ax$（$a\ne0,x\ne0$）。$a$ は一定の数で、比例定数といいます。比例では $x\ne0$ のときの $\frac yx$、反比例では $xy$ が一定になります。`,"比例のグラフは原点を通る直線です。反比例では横の値を二倍にすると縦の値は半分になります。"],"値の組から一定の数を求め、元の組で確認します。",[
  {...S("direct","比例の式","比を求めます。",relations()),
   example:{prompt:m`$y$ は $x$ に比例し、$x=-2$ のとき $y=6$ です。関係を式にしなさい。`,steps:[
     {title:"",text:m`$x\ne0$ では $y\div x$ が一定です。$x$ を $2$ 倍すると、$y$ も $2$ 倍になります。`,tex:m`\dfrac{6}{-2}=-3,\quad y=-3x`,drawing:{kind:"ratio-table",task:{mode:"direct",x:-2,y:6},workingTex:""}},
   ]}},
  {...S("inverse","反比例の式","積を求めます。",relations(true)),
   example:{prompt:m`$y$ は $x$ に反比例し、$x=-2$ のとき $y=6$ です。関係を式にしなさい。`,steps:[
     {title:"",text:m`積 $xy$ が一定です。$x$ を $2$ 倍にすると、積が変わらないように $y$ は半分になります。`,tex:m`-2\times6=-12,\quad y=\dfrac{-12}{x}\quad(x\ne0)`,drawing:{kind:"ratio-table",task:{mode:"inverse",x:-2,y:6},workingTex:""}},
   ]}}
 ],sec[0]),
 J(chapter,"linear-function","一次関数の傾きと切片","横に $1$ 進んだときの高さの変化が傾きです。",[m`一次関数 $y=ax+b$（$a\ne0$）で、$a$ が傾き、$b$ が切片です。傾きは $\frac{\text{縦の増加量}}{\text{横の増加量}}$。`,m`二点 $(x_1,y_1),(x_2,y_2)$ を通る直線の傾きは $\frac{y_2-y_1}{x_2-x_1}$、$x_2\ne x_1$。横の差が $0$ なら縦の直線です。同じ $x$ に対して $y$ が一つに決まらず、傾きも定まりません。`],"どちらの座標を引くか、その順序をそろえます。",[
  {...S("read","式から読む","傾きと切片の役割を分けます。",lines),
   example:{title:"傾きと切片",prompt:m`一次関数 $y=-2x+4$ の傾きと切片を答え、$x=0$ の点を求めなさい。`,steps:[
     {title:"",text:m`$x=0$ で $y=4$ なので、切片は $4$ です。$(0,4)$ から右に $1$ 進むと $2$ 下がるので、傾きは $-2$ です。`,drawing:{kind:"reading-graphs",task:{mode:"line"}}},
   ]}},
  {...S("slope","二点から傾きへ","増加量の比を求めます。",slopes),
   example:{prompt:m`直線が $A(-1,4),\ B(3,-2)$ を通ります。傾きを求めなさい。`,steps:[
     {title:"",text:m`$A$ から $B$ へ進むので、横も縦も $B$ の座標から $A$ の座標を引きます。右へ $4$、下へ $6$ です。`,tex:m`\dfrac{-2-4}{3-(-1)}=\dfrac{-6}{4}=-\dfrac32`,drawing:{kind:"slope",task:{a:[-1,4],b:[3,-2],numericChanges:true},workingTex:""}},
   ]}}
 ],sec[1]),
 J(chapter,"quadratic-function","二乗に比例する関数","二乗に比例すると、横の値を $2$ 倍にしたとき縦の値は $4$ 倍になります。",[m`$y=ax^2$（$a\ne0$）は $x$ の二乗に比例する関数です。$a=0$ の場合は常に$0$になる定数関数で、ここでは区別します。$x$ を $-x$ に替えても二乗の値は同じなので、グラフは $y$ 軸について対称です。`,m`一次関数と異なり、変化の割合は一定ではありません。指定された二点から、縦の差を横の差で割って求めます。`],"係数と変化の割合を混同しません。",[
  {...S("symmetry","同じ高さの二点","二乗の値を比べます。",symmetries),
   example:{prompt:m`$y=-x^2$ で $x=-2,2$ のときの値を求め、二点の位置関係を答えなさい。`,steps:[
     {title:"",text:m`二乗してから負号を付けるので、どちらも $y=-4$ です。高さが等しく、横の座標が正負逆なので、二点は $y$ 軸について対称です。`,drawing:{kind:"reading-graphs",task:{mode:"reflection"}}},
   ]}},
  {...S("rate","区間の変化の割合",m`両端の $y$ の値を求め、$y$ の増加量を $x$ の増加量で割ります。`,ns.map(rate)),
   example:{prompt:m`$y=x^2$ で $x$ が $1$ から $3$ まで増えるときの変化の割合を求めなさい。`,steps:[
     {title:"",text:m`変化の割合は両端を結ぶ直線の傾きです。$x$ が $2$ 増える間に $y$ は $8$ 増えます。`,tex:m`\dfrac{9-1}{3-1}=\dfrac{8}{2}=4`,drawing:{kind:"rate",task:{curve:[0,1,0,0],at:1,end:3}}},
   ]}}
 ],sec[1])
];
const symmetricRate=(n:number)=>explained(
 m`$y=x^2$ で $x$ が $-${n}$ から $${n}$ まで増えるときの変化の割合を求め、両端の点の位置から理由を説明しなさい。`,
 m`両端の点は $y$ 軸を挟んでどんな位置にありますか。`,
 m`両端は $y$ 軸について対称で、高さはどちらも $${n*n}$ です。縦の変化がないので、変化の割合は $\frac{${n*n}-${n*n}}{${n}-(-${n})}=0$ です。`,
);
const proportionChange=(k:number,factor:number)=>explained(
 m`$y$ は $x$ に比例し、$x=3$ のとき $y=${3*k}$ です。$x$ が $3$ から $${3*factor}$ に増えると、$y$ も $${3*(factor-1)}$ 増えますか。理由も答えなさい。`,
 m`$x$ の値は何倍になりましたか。`,
 m`比例では $x$ を $${factor}$ 倍にすると $y$ も $${factor}$ 倍です。$y$ は $${3*k}$ から $${3*k*factor}$ になり、増えるのは $${3*k*(factor-1)}$ です。`,
);
export const functionChapter=finish(chapter,"functions",functionBanks,sec,[
 {lesson:"proportion",skill:"direct",practice:proportionChange(4,2),review:proportionChange(2,3)},
 {lesson:"quadratic-function",skill:"rate",practice:symmetricRate(2),review:symmetricRate(3)},
]);
