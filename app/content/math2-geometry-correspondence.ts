import {teal,amber} from "../lib/intersections";
import {tangentData,throughContact,throughOutside} from "../lib/circle-tangents";
import {fraction} from "../lib/exact-tex";
import type {FormulaLesson} from './formula-correspondence';
const m=String.raw;
const diagram=(kind:string,stage:number,animated=false)=>({kind:`m2-geometry-${kind}`,stage,animated});
// In these two examples C is the origin. The second point lies on the
// right vertical tangent, so the m² terms cancel in the other branch.
function tangentSteps():FormulaLesson["steps"]{
 const {a,b,external}=tangentData(throughContact);
 const {a:x,b:y}=tangentData(throughOutside);
 const r=throughOutside.radius;
 if(external||a<=0||b<=0||[...throughContact.center,...throughOutside.center].some(n=>n!==0)
   ||x!==r||y<=r)throw Error("The tangent examples need an oblique radius and the right vertical tangent");
 const point=`P(${x},${y})`,vertical=`x=${x}`;
 const oblique=`y-${y}=m(x-${x})`,constant=`${y}-${x}m`;
 const coefficient=2*x*y,difference=y*y-r*r;
 return [
  {label:'接点を通る直線',text:m`円 $x^2+y^2=${throughContact.radius**2}$ 上の点 $T(${a},${b})$ を通る直線を回します。もう一つの交点が $T$ に重なると、直線は円に接します。`,diagram:diagram('tangent',0,true),formulas:[],question:m`接したとき、直線上で中心 $C$ に最も近い点が $T$ なので、接線は半径 $CT$ に垂直です。`},
  {label:'垂直な直線の式',text:m`$C$ から $T$ へ右に $${a}$、上に $${b}$。半径の傾きは $${fraction(b,a)}$ なので、接線の傾きは $${fraction(-a,b)}$ です。`,diagram:diagram('tangent',1),formulas:[m`y-${b}=-\dfrac{${a}}{${b}}(x-${a})`,m`${a}(x-${a})+${b}(y-${b})=0`]},
  {label:'外から引く二本',text:m`円 $x^2+y^2=${r*r}$ の外の点 $${point}$ を軸に直線を回します。中心 $C$ から直線までの距離が半径 $${r}$ になると、円に接します。`,diagram:diagram('tangent',2,true),formulas:[],question:m`接したときの垂線の足を $A,B$ とします。$B$ での接線は縦の直線 $${vertical}$ です。`},
  {label:'縦の直線が抜ける理由',text:m`$${point}$ を通る直線を $${oblique}$ とおくと、$${vertical}$ のとき必ず $y=${y}$ です。これでは縦の直線 $${vertical}$ を表せません。`,formulas:[],question:'外の点から接線をすべて求めるときは、縦の直線と、傾きで表せる直線を分けて調べます。'},
  {label:'もう一本',text:m`$${oblique}$ を変形すると $mx-y+${constant}=0$。原点からの距離を半径 $${r}$ と等しくします。`,formulas:[m`\dfrac{|${constant}|}{\sqrt{m^2+1}}=${r}`],question:m`両辺を二乗すると $(${constant})^2=${r*r}(m^2+1)$。$m^2$ が消え、$${coefficient}m=${difference}$ なので、もう一本は $y-${y}=${fraction(difference,coefficient)}(x-${x})$ です。`}
 ];
}
export const math2GeometryCorrespondence:Record<string,FormulaLesson>={
 'section-points':{
  title:'点の並びと長さの比',goal:'端から進む割合を、座標の式に表します。',
  check:'',
  steps:[
   {label:'三つに分ける',text:m`$A(0,-1)$、$B(6,2)$ を $AP:PB=1:2$ に内分します。全体を三等分すると、$AP$ は一つ分です。`,formulas:[],diagram:diagram('section',0,true)},
   {label:'一つ分進む',text:m`$A$ から $B$ へ、横の変化 $6-0$ の三分の一だけ進みます。`,formulas:[m`x_P=0+\dfrac{6-0}{3}=2`],diagram:diagram('section',1)},
   {label:'重みが入れ替わる理由',text:m`$x_A=a,x_B=c$ とします。$a$ の係数は $1-\frac13=\frac23$。比 $1:2$ に対し、重みは $2:1$ です。`,formulas:[m`x_P=a+\dfrac{c-a}{3}`,m`=\dfrac{2a+c}{3}`],diagram:diagram('section',2)},
   {label:'縦も同じ割合',text:m`横も縦も変化の三分の一だけ進むと、右に $2$、上に $1$ です。`,formulas:[m`y_P=-1+\dfrac{2-(-1)}3=0`,m`P=(2,0)`],diagram:diagram('section',3,true)},
   {label:'外分では重なりを引く',text:m`$AP:PB=1:2$ に外分すると、$P$ は近い方の $A$ の外側です。$AB$ は $2-1=1$ 区間分なので、$AP=AB$ です。`,formulas:[],diagram:diagram('section-outside',0,true),question:m`異なる二点を $m:n$ に分けるとき、$m,n>0$。外分では $m\ne n$ です。`}
  ]
 },
 'point-distance':{
  title:'二つの差を、三平方の式へ',goal:'横・縦の変化と辺の長さを区別します。',check:'距離には非負の平方根を取ります。',
  steps:[
   {label:'二つの変化',text:m`$A(-1,2)$ から $B(2,-2)$ へは、右に $3$、下に $4$。縦の変化は $-4$ ですが、縦の辺の長さは $4$ です。`,formulas:[],diagram:diagram('distance',0)},
   {label:'斜辺の二乗',text:'直角をはさむ二辺の二乗を足すと、求める斜辺の二乗になります。',formulas:[m`AB^2={\color{#176c82}{3}}^2+{\color{#936114}{(-4)}}^2=25`],diagram:diagram('distance',1)},
   {label:'長さへ戻す',text:'二乗した長さから、非負の平方根を取ります。',formulas:[m`AB=\sqrt{25}=5`],diagram:diagram('distance',2)}
  ]
 },
 'point-line-distance':{
  title:'垂線の長さを測る',goal:'なぜ直線の係数で割るのかを考えます。',check:'',
  steps:[
   {label:'最短の線分',text:m`点 $P(-1,-1)$ から直線 $3x+4y+1=0$ に下ろした垂線の足を $H$ とします。直線上の別の点 $Q$ と結ぶと $PQ$ は斜辺なので、$PH$ より長くなります。`,formulas:[m`PQ^2=PH^2+HQ^2`],diagram:diagram('line-distance',0,true)},
   {label:'直線の左辺を見る',text:m`点 $P$ から垂直にどれだけ進むと、左辺 $3x+4y+1$ は $0$ になるでしょうか。`,formulas:[m`3(-1)+4(-1)+1=-6`],diagram:diagram('line-distance',1,true)},
   {label:'垂直に進む',text:m`直線に沿う向き $(4,-3)$ を左に直角に回すと $(3,4)$。この向きに $5$ 進むと、$3x+4y+1$ は $25$ 増えます。`,formulas:[m`3\cdot 3+4\cdot 4=25`],diagram:diagram('line-distance',2,true)},
   {label:'長さに直す',text:m`垂直に $1$ 進むと、左辺は $25\div5=5$ 増えます。$-6$ から $0$ までの差を $5$ で割ります。`,formulas:[m`PH=\dfrac65`],diagram:diagram('line-distance',3,true)},
   {label:'一般の直線',text:m`直線 $ax+by+c=0$ も同じです。横に $a$、縦に $b$ 進む向きは直線に垂直です。ただし $(a,b)\ne(0,0)$。`,formulas:[m`\dfrac{a^2+b^2}{\sqrt{a^2+b^2}}=\sqrt{a^2+b^2}`],question:m`左辺の変化量を進んだ長さで割ると、垂直に $1$ 進むごとの変化の大きさになります。`},
   {label:'距離の公式',text:m`点 $P(x_0,y_0)$ から直線 $ax+by+c=0$ までの距離は、左辺を $0$ にするための変化の大きさを、垂直に $1$ 進むごとの変化の大きさで割ります。`,formulas:[m`d=\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}`],question:m`$(a,b)\ne(0,0)$。点 $P$ が直線上なら、分子も距離も $0$ です。`}
  ]
 },
 'line-equations':{
  title:'直線上の横と縦の変化',goal:'点を通る式を、横と縦の変化から作ります。',check:'',
  steps:[
   {label:'点からの変化',condition:m`横の変化が $0$ のときは傾きを求められません。縦の直線は $x=a$ と表します。`,text:m`点 $A(-1,-2)$ を通り、傾きが $2$ の直線です。$A$ から右上の点 $P(x,y)$ までの変化を見ます。`,formulas:[],diagram:diagram('point-slope',0)},
   {label:'縦は横の二倍',text:m`傾きが $2$ なら、縦の変化は横の変化の二倍です。一般に点 $(a,b)$ を通り傾きが $m$ なら $y-b=m(x-a)$ です。`,formulas:[m`y-(-2)=2\{x-(-1)\}`,m`y+2=2(x+1)`],diagram:diagram('point-slope',1)},
   {label:'一般の点へ',text:m`左下へ進むと縦も横も負です。比はやはり $2$。括弧を外し、両辺から $2$ を引きます。`,formulas:[m`y+2=2(x+1)`,m`y=2x`],diagram:diagram('point-slope',2)}
  ]
 },
 'parallel-perpendicular':{
  title:'平行移動と直角の回転',goal:'横と縦の変化から直線の方向を決めます。',check:'',
  steps:[
   {label:'平行移動',text:m`横に $1$、縦に $2$ 進む矢印です。平行移動すると、横と縦の変化がどちらも同じなので、傾きは変わりません。`,formulas:[],diagram:diagram('perpendicular',0,true)},
   {label:'直角に回す',text:m`左に直角に回すと、右向きの $1$ は上向きに、上向きの $2$ は左向きになります。`,formulas:[m`mm^\prime=2\left(-\dfrac12\right)=-1`],diagram:diagram('perpendicular',1,true)},
   {label:'指定点を通す',text:m`点 $P(0,1)$ で直角に交わる二直線です。どちらも切片は $1$ です。`,formulas:[],diagram:diagram('perpendicular',2),question:m`垂直な二直線に傾きがあれば、積は $-1$。縦と横の直線も垂直です。`}
  ]
 },
 'circle-equation':{
  title:'中心からの距離',goal:'与えられた点を手がかりに、中心と半径を決めます。',check:'',
  steps:[
   {label:'一定の長さ',text:m`点 $P(x,y)$ が中心 $C(1,-1)$ からの距離を $2$ に保って動くと、半径 $2$ の円を描きます。`,diagram:diagram('radius',0,true),formulas:[m`{\color{#006c60}{(x-1)^2}}+{\color{#9a520a}{(y+1)^2}}=2^2`]},
   {label:'中心からの横と縦の差',text:m`中心が $(a,b)$、半径が $r>0$ なら、横の差 $x-a$ と縦の差 $y-b$ の二乗和が $r^2$ です。`,formulas:[m`(x-a)^2+(y-b)^2=r^2`],question:m`逆に、この式を満たす点は中心からの距離が $r$ なので、円周上にあります。`},
   {label:'中心を探す',text:m`直径の両端が分かれば、その中点が中心です。三点を通る円なら、どの二点からも等距離になる点を探します。`,formulas:[],question:'一直線上にない三点なら、二辺の垂直二等分線が一点で交わります。三点が一直線上なら、円は作れません。'},
   {label:'点を代入できる形',text:m`三点を通る円は、式を展開して係数を決めることもできます。一次の係数を見ると中心が分かります。`,formulas:[m`x^2+y^2+Dx+Ey+F=0`,m`D=-2a,\quad E=-2b`,m`F=a^2+b^2-r^2`],question:'各点の座標を代入すると、係数についての一次方程式が一つずつできます。'}
  ]
 },
 'circle-completing-square':{
  title:'平方を作り、増えた数を引く',goal:'中心と半径を読み、右辺の符号で図形を判断します。',check:'',
  steps:[
   {label:'括弧に入る数',text:m`$x^2+y^2-2x+2y+1=0$ の中心と半径を求めます。平方を作るため、まず $x$ の係数 $-2$ を半分にします。`,formulas:[],motion:{source:m`\dfrac{-2}{2}={\color{#176c82}{-1}}`,target:m`(x{\color{#176c82}{-1}})^2=x^2-2x+1`,parts:[{tex:m`\color{#176c82}{-1}`,color:'#176c82'}]}},
   {label:'増えた分を引く',text:m`平方を作ると $1$ 増えます。その $1$ を引けば、元の $x^2-2x$ と等しくなります。`,formulas:[],motion:{source:m`(x-1)^2=x^2-2x+{\color{#936114}{1}}`,target:m`x^2-2x=(x-1)^2-{\color{#936114}{1}}`,parts:[{tex:m`\color{#936114}{1}`,color:'#936114'}]}},
   {label:'縦の項も同じように',text:m`$y$ の係数 $2$ の半分は $1$。こちらも平方で増える $1$ を引きます。定数は合わせて $-1-1+1=-1$ です。`,formulas:[m`y^2+2y=(y+1)^2-{\color{#936114}{1}}`,m`(x-1)^2+(y+1)^2-1=0`]},
   {label:'中心と半径を読む',text:m`二つの括弧を $0$ にする点が中心 $C(1,-1)$。半径 $1$ の円を原点から右へ $1$、下へ $1$ 移します。`,formulas:[m`(x-1)^2+(y+1)^2=1`],diagram:diagram('completed-circle',0,true)},
   {label:'右辺を0へ',text:m`右辺 $k$ だけを $1$ から $0$ へ近づけます。半径 $\sqrt{k}$ が縮み、$k=0$ では点 $C(1,-1)$ だけが残ります。`,formulas:[m`(x-1)^2+(y+1)^2=k`],diagram:diagram('completed-circle',1,true)},
   {label:'右辺が負なら',text:m`右辺 $k$ を $0$ より小さくします。二乗の和は $0$ 以上なので、式を満たす実数の点はありません。`,formulas:[m`(x-1)^2+(y+1)^2=k`],diagram:diagram('completed-circle',2,true)}
  ]
 },
 'circle-common-chord':{
  title:'差だけで共通点は決まるか',goal:'差の式で残る点を、円の条件で絞り込みます。',check:'',
  steps:[
   {label:'二つの式',text:m`二円 $(x-1)^2+y^2=5$ と $(x+1)^2+y^2=5$ を展開し、右辺を $0$ にそろえます。`,formulas:[],diagram:diagram('chord-terms',0),question:m`上の左辺を $\color{${teal}}{F}$、下の左辺を $\color{${amber}}{G}$ とします。共通点では $F$ も $G$ も $0$ です。`},
   {label:'引き算',text:m`上の式から下の式を引きます。同じ係数の $x^2$ と $y^2$、この例では定数も消えます。`,formulas:[m`-4x=0\ \Rightarrow\ x=0`],diagram:diagram('chord-terms',1,true)},
   {label:'差は0なのに',text:m`$x=0$ は $y$ 軸です。原点 $O$ はこの直線上ですが、二つの円の内側にあります。`,formulas:[],diagram:diagram('chord',0),question:m`$F-G=0$ は、両方が $0$ という意味ではありません。`},
   {label:'円に戻す',text:m`$x=0$ を円の式に戻すと $1+y^2=5$。$y=\pm2$ で初めて、両方の式を満たします。`,formulas:[],diagram:diagram('chord',1,true),question:m`共通点は $P(0,-2), Q(0,2)$。二点を結ぶ線分 $PQ$ が共通弦です。`},
   {label:'ほかの円でも',text:'中心が異なる二円では、二乗の係数をそろえて引くと一次方程式が残ります。',formulas:[],question:'得られた直線と一方の円を連立し、共有点が二つあるか確かめます。'}
  ]
 },
 'circle-tangents':{
  title:'円の接線の求め方',goal:'与えられた点の位置で、接線の求め方を選びます。',check:'',
  steps:tangentSteps()
 },
 'two-circle-position':{
  title:'二円が接する二つの距離',goal:'半径の和と差が境目になる理由を確かめます。',check:'',
  steps:[
   {label:'外接',text:m`半径 $3$ と $1$ の二円を近づけます。中心間の距離 $d$ が半径の和より大きいと、二つの半径を向かい合わせても届きません。`,diagram:diagram('two-circles',0,true),formulas:[],question:m`$d=3+1=4$ で先端が重なります。中心の間で接するので外接です。`},
   {label:'二つの交点',text:m`さらに近づけると、二つの半径と中心間の距離 $d$ を三辺とする三角形ができます。`,diagram:diagram('two-circles',1,true),formulas:[],question:m`$3-1<d<3+1$ なら三角形が上下にでき、交点は $P,Q$ の二つです。`},
   {label:'内接',text:m`中心を近づけると、二つの交点は再び重なります。今度は半径が同じ向きです。`,diagram:diagram('two-circles',2,true),formulas:[],question:m`接点 $T$ までの長さは $3=d+1$。$d=3-1=2$ で内接します。`},
   {label:'内側で離れる',text:m`$d$ が半径の差より小さくなると、小さい円のいちばん遠い点も大きい円の内側です。`,diagram:diagram('two-circles',3,true),formulas:[m`d<2\ \Longrightarrow\ d+1<3`],question:'共有点はありません。'},
   {label:'同じ中心',text:m`中心を重ねても、半径が $3$ と $1$ では円周は重なりません。`,diagram:diagram('two-circles',4,true),formulas:[],question:m`中心が同じときは、半径だけを比べます。`},
   {label:'同じ円',text:'中心を重ねたまま、小さい円の半径を大きくします。半径が等しくなると、円周がすべて重なります。',diagram:diagram('two-circles',5,true),formulas:[],question:'同じ円なので、共有点は無数にあります。'},
   {label:'二つの境目',text:m`中心が異なるとき、外接は半径 $r,s$ の和、内接は差の絶対値が境目です。`,formulas:[m`d=r+s\quad\text{外接}`,m`d=|r-s|\quad\text{内接}`],question:m`$|r-s|<d<r+s$ なら二点で交わり、$d<|r-s|$ または $d>r+s$ なら共有点はありません。`}
  ]
 },
 'figure-intersections':{
  title:'二つの条件を同時に満たす点',goal:'二つの式から一つの文字を消し、交点をすべて求めます。',check:'',
  steps:[
   {label:'二直線',text:m`直線 $y=x+3$ と $y=1$ の交点 $P$ を探します。同じ $x$ で比べて、高さの差が $0$ になる点です。`,diagram:diagram('crossing',0,true),formulas:[m`{\color{#006c60}{x+3}}={\color{#9a520a}{1}}\ \Rightarrow\ P(-2,1)`]},
   {label:'円と直線',text:m`直線 $y=1$ はそのままに、相手を円 $x^2+y^2=5$ に変えます。$x^2=4$ より $x=\pm2$。交点は二つです。`,diagram:diagram('crossing',1,true),formulas:[m`P(-2,1),\quad Q(2,1)`]},
   {label:'実数解を調べる',text:m`二つの式を連立し、実数解をすべて求めます。一方の座標が分かったら、元の式に戻してもう一方を求めます。`,formulas:[],question:'連立した式に実数解がなければ、交点はありません。'}
  ]
 },
 'inequality-regions':{
  title:'境界のどちら側か',goal:'同じ横座標で高さを比べます。',check:'',
  steps:[
   {label:'同じ横座標',text:m`$y>x$ を満たす点の集まりを考えます。$P(0,-1)$ は直線 $y=x$ の下側で、$y>x$ を満たしません。`,formulas:[],diagram:diagram('region',0)},
   {label:'境界上',text:m`横座標を $0$ に保って上げると、原点で $y=x$。$y>x$ に等号はないので、境界は含まず破線です。`,formulas:[],diagram:diagram('region',1,true)},
   {label:'境界の上側',text:m`さらに上げて $P(0,1)$ なら $1>0$。どの横座標でも、直線より上にある点が条件を満たします。`,formulas:[],diagram:diagram('region',2,true)},
   {label:'等号を加える',text:m`$y\geqq x$ なら原点でも成り立ちます。上側は変わらず、直線も含むので実線です。`,formulas:[],diagram:diagram('region',3)},
   {label:'二つの条件',text:m`$x^2+y^2<4$ は半径 $2$ の円の内部。$x\geqq0$ も満たすのは右半分です。`,formulas:[],diagram:diagram('region',4,true),question:m`$(0,2)$ は $x\geqq0$ でも、円周上なので含みません。`}
  ]
 },
 'chapter-three-check':{
  title:'交点の個数と座標',goal:'何を求めるかで、使う条件を選びます。',check:'',
  steps:[
   {label:'個数から考える',text:m`中心 $C(0,0)$、半径 $r$ の円を直線 $y=d$ で切ります。$0<d<r$ なら、垂線の足 $H$ は円の内側です。左右に交点が一つずつあります。`,formulas:[],diagram:diagram('circle-line',0,true)},
   {label:'座標まで求める',text:m`円の式に $y=d$ を代入します。$d=r$ になると、二つの解が $x=0$ に重なります。`,formulas:[m`x^2+{\color{#9a520a}{d^2}}={\color{#006c60}{r^2}}`,m`x=\pm\sqrt{{\color{#006c60}{r^2}}-{\color{#9a520a}{d^2}}}`],diagram:diagram('circle-line',1,true)},
   {label:'式と図で確かめる',text:m`$d>r$ では直線が円に届きません。$x^2=r^2-d^2$ の右辺が負になり、実数解がなくなります。`,formulas:[m`d>r\ \Longrightarrow\ {\color{#006c60}{r^2}}-{\color{#9a520a}{d^2}}<0`],diagram:diagram('circle-line',2,true)}
  ]
 },
 'circle-line-position':{
  title:'中心からの距離と半径',goal:'共有点の個数を、最短距離と半径から決めます。',check:'',
  steps:[
   {label:'直線上の二点',text:m`中心 $C$ から直線に垂線 $CH$ を下ろします。$CH=d$ が半径 $r$ より短いと、$H$ の両側に交点 $P,Q$ ができます。`,diagram:diagram('circle-line',0,true),formulas:[m`HP^2=CP^2-CH^2={\color{#006c60}{r^2}}-{\color{#9a520a}{d^2}}>0`]},
   {label:'接点',text:m`直線を遠ざけると、二つの交点が $H$ に近づきます。$d=r$ で両方が $H$ に重なり、直線はそこで円に接します。`,diagram:diagram('circle-line',1,true),formulas:[m`HP^2={\color{#006c60}{r^2}}-{\color{#9a520a}{d^2}}\ \longrightarrow\ 0`]},
   {label:'届かない',text:m`$d>r$ になると、直線上で中心に最も近い点 $H$ にも半径が届きません。共有点はありません。`,diagram:diagram('circle-line',2,true),formulas:[m`d>r\ \Longrightarrow\ {\color{#006c60}{r^2}}-{\color{#9a520a}{d^2}}<0`]}
  ]
 }
};
