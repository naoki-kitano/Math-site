import type {FormulaLesson, FormulaStep} from "./formula-correspondence";

const m=String.raw;
const step=(kind:string,stage:number,label:string,text:string):FormulaStep=>({
 label,text,formulas:[],diagram:{kind:"mc-"+kind,stage,animated:true}
});

export const mathCCorrespondence:Record<string,FormulaLesson>={
 "mc-vector-division":{
  title:"比から点の位置を決める",goal:"比を、始点から進む割合に直します。",check:"",
  steps:[
   step("division",0,"全体を三等分する",m`線分 $AB$ を $AP:PB=1:2$ に内分する点 $P$ を探します。$P$ は $A$ と $B$ の間なので、$AB$ を $1+2=3$ 等分します。`),
   step("division",1,"始点から一つ分",m`$A$ から $B$ へ一つ分進んだ点が $P$ です。`),
   step("division",2,"比を変える",m`$2:1$ に変えると、$P$ は二つ分の位置へ移ります。始点も終点も同じです。`),
   step("division",3,"外分点が $B$ の先に来るとき",m`$PA:PB=2:1$ に外分する点は、$B$ に近いので $B$ の先です。$PA=2PB$ なので、$AB=PA-PB=PB$ です。`),
   step("division",4,"外分点が $A$ の手前に来るとき",m`$PA:PB=1:2$ に外分する点は、$A$ に近いので $A$ の手前です。$AB=PB-PA=PA$ で、$A$ から $B$ とは反対向きに進みます。`),
   {label:"始点からの倍率",text:m`$A,B$ は異なる点、$m,n>0$。$AP:PB=m:n$ のとき、上の式が内分、下が外分（$m\ne n$）です。`,formulas:[m`\overrightarrow{AP}=\frac{m}{m+n}\overrightarrow{AB}`,m`\overrightarrow{AP}=\frac{m}{m-n}\overrightarrow{AB}`]}
  ]
 },
 "mc-space-coordinates":{
  title:"空間の距離を測る",goal:"床の対角線を、次の三角形の一辺にします。",check:"",
  steps:[
   step("distance",0,"床にできる直角三角形",m`$O$ から横に $3$、奥に $4$ 進んだ点を $H$ とします。床の対角線 $OH$ は、直角三角形の斜辺です。`),
   step("distance",1,"高さを加える",m`$H$ から真上に $2$ 進むと $P(3,4,2)$。$xy$ 平面に下ろした垂線の足 $H(3,4,0)$ は、$z$ だけが $0$ です。`),
   step("distance",2,"二度目の三平方",m`$OH$ と $HP$ が直角に交わるので、空間の距離 $OP$ にも三平方の定理が使えます。`),
   step("distance",3,"平面の下に移す",m`$P$ を $H$ の真下の $(3,4,-2)$ に移します。垂線の足は同じ $H$。平面までの距離は高さの絶対値です。`)
  ]
 },
 "mc-complex-roots":{
  title:m`$z^3=1$ になる点を探す`,goal:m`$z^3=1$ となる点を円の上で探します。`,check:"",
  steps:[
   step("roots",0,"長さを決める",m`$|z|^3=1$ なので、$|z|=1$。解はすべて単位円上にあります。まず $1^3=1$ なので、$z=1$ が一つ目の解です。`),
   step("roots",1,"一周を三等分する",m`三乗すると偏角は $3$ 倍になります。$z$ が一周の $\frac13$ だけ回ると、$z^3$ は一周して $1$ に戻ります。`),
   step("roots",2,"残りの向きを見つける",m`$z$ をさらに $\frac{2\pi}3$ だけ回すと、$z^3$ はもう一周します。左下の点が三つ目の解です。次は最初の点に戻ります。`),
   {label:"別の数の累乗根",text:m`$z^n=w$（$n$ は正の整数）で、$|w|=R>0$、$|z|=r$ とします。$w$ の偏角 $\phi$ に $2\pi$ の整数倍を足してから $n$ で割ると、解の偏角 $\theta$ が求まります。`,formulas:[m`r=\sqrt[n]{R},\quad \theta=\frac{\phi+2k\pi}{n}`,m`k=0,1,\ldots,n-1`]}
  ]
 },
 "mc-ellipse":{
  title:'二つの焦点からの距離の和',goal:"楕円上で点が動くと、二距離の和がどうなるかを見ます。",check:"",
  steps:[
   step("ellipse",0,"短軸の端で測る",m`長半径 $5$、短半径 $3$ の楕円です。二つの焦点からの距離の和は、長軸の長さ $10$ で一定です。短軸の端 $P$ では二つの距離が等しいので、それぞれ $5$ です。`),
   step("ellipse",1,"長軸の端まで動かす",m`$P$ が右へ動くと、左の焦点からの距離が増えた分だけ、右の焦点からの距離が減ります。右端でも、二つの距離をつないだ帯の長さは $10$ です。`),
   step("ellipse",2,"焦点の位置を求める",m`短軸の端に戻ると、$OP=3$、$PF_2=5$。中心 $O$ から焦点までの距離は三平方の定理で求まります。`),
   {label:"長軸の向き",text:m`長半径 $a$、短半径 $b$ とすると $c=\sqrt{a^2-b^2}$。大きい分母の座標軸が長軸で、二焦点はその上にあります。`,formulas:[m`\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\quad(a>b>0)`,m`F_1(-c,0),\quad F_2(c,0)`]}
  ]
 },
 "mc-parametric-ellipse":{
  title:"媒介変数と点の通り道",goal:"同じ楕円の方程式でも、点が通る部分は変数の範囲で決まります。",check:"",
  steps:[
   step("trace",0,"出発点を決める",m`$x=3\cos t,\ y=2\sin t$。$t=0$ の点は右端です。`),
   step("trace",1,"半周する",m`$0\leqq t\leqq\pi$ では $\sin t\geqq0$。点は上半分を通って左端に着きます。`),
   step("trace",2,"出発点に戻る",m`$\pi\leqq t\leqq2\pi$ では $\sin t\leqq0$。残りの下半分を通ります。`),
   {label:"軌跡と範囲",text:m`$t$ を消すと楕円の方程式が残ります。上半分だけを表すなら $y\geqq0$ も必要です。`,formulas:[m`\frac{x^2}{9}+\frac{y^2}{4}=\cos^2 t+\sin^2 t=1`]}
  ]
 },
 "mc-matrix-product":{
  title:"一つの行と一つの列で、何が求まる？",goal:"商品の個数と単価から、一店舗の売上を求めます。",check:"",
  steps:[
   step("sales",0,"行と列を読む",m`左の行は食パン、菓子パンの販売個数です。右の列は同じ順の単価（円）です。`),
   step("sales",1,"同じ商品の数を組にする","それぞれの個数に、その商品の単価を掛けます。"),
   step("sales",2,"一成分にまとめる","二種類のパンの売上を足すと、この店舗の売上が求まります。これが行列の積の一成分です。")
  ]
 }
};
