import {circleCutExample,ellipseExample,focalExample,hyperbolaExample,moveExample,restoreExample,tangentExample} from "./conic-constructions";
import {root} from "./math1-trig-authoring";
import {C,S,m,q,nums,f,finish} from "./mathc-authoring";
import {ellipseTangent,hyperbolaTangent} from "./mathc-extra-skills";
const chapter="二次曲線",sec=["距離から曲線へ","位置と共有点"];
function parabola(p:number,vertical=false){
 return q(m`放物線 $${vertical?`x^2=${4*p}y`:`y^2=${4*p}x`}$ の焦点と準線を求めなさい。`,vertical?m`焦点 $(0,${p})$、準線 $y=${-p}$。`:m`焦点 $(${p},0)$、準線 $x=${-p}$。`,"二乗されていない文字が軸の方向です。係数を四で割ります。",m`$4p=${4*p}$ より $p=${p}$。`+(vertical?m`$x^2=4py$ の焦点は $(0,p)$、準線は $y=-p$。`:m`$y^2=4px$ の焦点は $(p,0)$、準線は $x=-p$。`));
}
function ellipse(n:number,vertical=false){
 const a=n+2,b=n,c=root(a*a-b*b);
 return q(m`楕円 $${vertical?m`\frac{x^2}{${b*b}}+\frac{y^2}{${a*a}}=1`:m`\frac{x^2}{${a*a}}+\frac{y^2}{${b*b}}=1`}$ の長軸の向き、頂点、焦点を求めなさい。`,vertical?m`長軸は縦。頂点 $(0,\pm${a}),(\pm${b},0)$、焦点 $(0,\pm${c})$。`:m`長軸は横。頂点 $(\pm${a},0),(0,\pm${b})$、焦点 $(\pm${c},0)$。`,"大きい分母の平方根が長半径です。",m`$a=${a},b=${b},c^2=a^2-b^2=${a*a-b*b}$。焦点は長軸上にあります。`);
}
function hyperbola(n:number,vertical=false){
 const a=n,b=n+1,c=root(a*a+b*b);
 return q(m`双曲線 $${vertical?m`\frac{y^2}{${a*a}}-\frac{x^2}{${b*b}}=1`:m`\frac{x^2}{${a*a}}-\frac{y^2}{${b*b}}=1`}$ の頂点・焦点・漸近線を求めなさい。`,vertical?m`頂点 $(0,\pm${a})$、焦点 $(0,\pm${c})$、漸近線 $y=\pm${f(a,b)}x$。`:m`頂点 $(\pm${a},0)$、焦点 $(\pm${c},0)$、漸近線 $y=\pm${f(b,a)}x$。`,m`正の項の文字が開く方向です。中心から焦点までの距離 $c$ は、$c^2=a^2+b^2$ で求めます。`,m`$c^2=a^2+b^2=${a*a+b*b}$。漸近線は右辺を $0$ にした式 $${vertical?m`\frac{y^2}{${a*a}}-\frac{x^2}{${b*b}}=0`:m`\frac{x^2}{${a*a}}-\frac{y^2}{${b*b}}=0`}$ を二本の直線に分けます。`);
}
function shift(n:number,ellipseCase=false){
 return ellipseCase?q(m`楕円 $\frac{x^2}9+\frac{y^2}4=1$ を横に $${n}$、縦に $-1$ 平行移動した曲線の方程式と中心を求めなさい。`,m`$\frac{(x-${n})^2}9+\frac{(y+1)^2}4=1$、中心 $(${n},-1)$。`,"移動後の座標から移動量を引くと、移動前の座標に戻ります。",m`元の $x,y$ に $x-${n},y+1$ を入れます。中心 $(0,0)$ は $(${n},-1)$ へ移ります。`):
 q(m`放物線 $(y+1)^2=4(x-${n})$ の頂点、焦点、準線を求めなさい。`,m`頂点 $(${n},-1)$、焦点 $(${n+1},-1)$、準線 $x=${n-1}$。`,"元の放物線の特徴を、同じ移動量だけ動かします。",m`$y^2=4x$ を $(${n},-1)$ だけ移動しています。焦点 $(1,0)$、準線 $x=-1$ も一緒に動かします。`);
}
function intersection(n:number,none=false){
 if(!none&&n===1){
  return q(m`円 $x^2+y^2=9$ と直線 $x=-1$ の共有点をすべて求めなさい。`,
   m`$\left(-1,\pm 2\sqrt{2}\right)$。`,"固定された座標を円の式に入れ、もう一方の座標を求めます。",
   m`$x=-1$ を代入すると $y^2=9-(-1)^2=8$。二乗すると $8$ になる数は正負二つあるので、$y=\pm 2\sqrt{2}$ です。`);
 }
 const a=n+1,k=none?a+1:n;
 return q(m`円 $x^2+y^2=${a*a}$ と直線 $x=${k}$ の共有点をすべて求めなさい。`,none?"共有点はありません。":m`$\left(${k},\pm${root(a*a-k*k)}\right)$。`,"一方の式をもう一方に代入し、実数の座標を持つか調べます。",m`$y^2=${a*a}-${k*k}=${a*a-k*k}$。`+(none?"実数の二乗は非負なので、成り立ちません。":n===nums[0]?m`正なので正負二つの平方根を取ります。$x=${k}$ と $y=\pm${root(a*a-k*k)}$ を戻すと、$${k}^2+(\pm${root(a*a-k*k)})^2=${a*a}$ となります。`:"正なので正負二つの平方根があり、両方を元の式に戻して確認します。"));
}
function tangent(n:number,ellipseCase=false){
 return ellipseCase?q(m`${n===2?"円":"楕円"} $\frac{x^2}{${n*n}}+\frac{y^2}4=1$ 上の点 $(${n},0)$ における接線を求め、接点が一つであることも確かめなさい。`,m`$x=${n}$。この直線を代入すると $y=0$ だけです。`,"頂点では縦の接線を考えます。傾きを無理に定めません。",m`この${n===2?"円":"楕円"}は $-${n}\leqq x\leqq${n}$ にあり、$x=${n}$ と置くと $1+\frac{y^2}4=1$ から $y=0$。曲線はこの直線の片側にあり、$(${n},0)$ で接します。`):
 q(m`放物線 $y^2=4x$ 上の点 $(${n*n},${2*n})$ における接線を求め、共有点を確かめなさい。`,m`$x-${n}y+${n*n}=0$。共有点は $(${n*n},${2*n})$ のみ。`,"点を通る直線を代入し、二次方程式が重解になるようにします。",m`点を通る直線を $x=${n*n}+k(y-${2*n})$ と置くと $(y-${2*n})(y+${2*n}-4k)=0$。重解の条件は $k=${n}$。代入後は $(y-${2*n})^2=0$ です。`);
}
export const conicBanks=[
 C(chapter,"parabola","放物線の焦点と準線","一点と一直線からの距離が等しい点を集めます。",[m`焦点 $(p,0)$ と準線 $x=-p$、$p\ne0$ からの距離が等しい点 $(x,y)$ は $\sqrt{(x-p)^2+y^2}=|x+p|$ を満たします。`,m`両辺は非負なので二乗しても同値。整理すると $y^2=4px$ です。頂点は原点、軸は $x$ 軸。$p$ が負なら左に開きます。`],m`準線までの距離は垂線の長さです。頂点は、焦点とそこから準線に下ろした垂線の足との中点です。`,[
  {...S("horizontal","横に開く放物線",m`係数から $p$ を求め、焦点の座標を決めます。`,[3,1,-2,-4,5,-6,7,-8].map(p=>parabola(p))),
   example:focalExample(false,3)},
  {...S("vertical","縦に開く放物線","二つの座標の役割を交換します。",[3,-1,-2,-4,5,-6,7,-8].map(p=>parabola(p,true))),
   example:focalExample(true,-5)}
 ],sec[0]),
 C(chapter,"ellipse","楕円の軸と焦点","二つの焦点までの距離の和が一定になる曲線です。",[m`焦点 $(\pm c,0)$ までの距離の和が $2a$、$a>c>0$ のとき楕円になります。$b^2=a^2-c^2$ と置くと $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$。`,m`距離を $d_1,d_2$ とすると $d_1+d_2=2a$、二乗の差から $d_1-d_2=\frac{2cx}{a}$（左の焦点からを $d_1$ とする）。よって $d_1=a+\frac{cx}{a}$ を二乗して標準形へ整理できます。逆に標準形では $|x|\leqq a$ なのでこの二つの距離の式は正となり、元の和に戻ります。`],m`長軸の両端では二距離の和が長軸の長さ $2a$ になります。短軸の端では両方の距離が $a$ なので $c^2=a^2-b^2$ です。`,[
  {...S("horizontal","長軸が横の楕円","軸と焦点を同じ方向に置きます。",nums.map(n=>ellipse(n))),
   example:ellipseExample(false)},
  {...S("vertical","長軸が縦の楕円","大きい分母が付く文字を見ます。",nums.map(n=>ellipse(n,true))),
   example:ellipseExample(true)}
 ],sec[0]),
 C(chapter,"hyperbola","双曲線の頂点と漸近線","二つの焦点までの距離の差の絶対値が一定になります。",[m`焦点 $(\pm c,0)$ までの距離の差の絶対値が $2a$、$c>a>0$ のとき、$b^2=c^2-a^2$ として $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$。`,m`右側の曲線で左焦点への距離を $d_1$ とすると $d_1-d_2=2a$、$d_1^2-d_2^2=4cx$ より $d_1+d_2=\frac{2cx}{a}$。$d_1=\frac{cx}{a}+a$ を二乗して整理します。逆に標準形の右側の曲線は $x\geqq a$ なので、得た距離は正。左側の曲線は対称移動で同じ絶対値条件を満たします。`],m`$\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$ の頂点は $(\pm a,0)$、焦点は $(\pm\sqrt{a^2+b^2},0)$。漸近線は $y=\pm\frac ba x$ です。`,[
  {...S("horizontal","左右に開く双曲線","正の二乗の項を見て、左右に開くか上下に開くかを判断します。",nums.map(n=>hyperbola(n))),
   example:hyperbolaExample(false)},
  {...S("vertical","上下に開く双曲線","漸近線の傾きも座標に合わせます。",nums.map(n=>hyperbola(n,true))),
   example:hyperbolaExample(true)}
 ],sec[0]),
 C(chapter,"conic-shift","二次曲線の平行移動","曲線と一緒に、中心・焦点・準線を動かします。",[m`横に $h$、縦に $k$ 動かした曲線は、元の式の $x,y$ を $x-h,y-k$ に置き換えます。`,m`括弧内の符号だけを暗記せず、移動後から移動量を引いて元へ戻すと考えます。焦点や準線も同じ移動をします。`],m`移動後の点 $(x,y)$ から移動量 $(h,k)$ を引くと元の点です。元の式に $(x-h,y-k)$ を入れます。`,[
  {...S("parabola","頂点と焦点の移動","基準の放物線へ戻して考えます。",nums.map(n=>shift(n))),
   example:moveExample(false)},
  {...S("ellipse","式を移動する","元の式の二つの座標を置き換えます。",nums.map(n=>shift(n,true))),
   example:moveExample(true)}
 ],sec[1]),
 C(chapter,"conic-intersection","曲線と直線の共有点","同時に成り立つ二つの式を、代入して解きます。",[m`共有点の座標は、曲線と直線の両方の式を満たします。代入後に二次方程式になれば、実数解の個数が共有点の個数に対応します。`,m`代入して $x^2=k$ になったら、$k>0$ では $x=\pm\sqrt{k}$ の二つを調べます。$k=0$ なら $x=0$ だけ、$k<0$ なら実数解はありません。`],m`一方の式をもう一方に代入すると、二つを同時に満たす座標だけが残ります。各解に対応するもう一方の座標も求めます。`,[
  {...S("two","二つの共有点","二乗から正負両方の根を取ります。",nums.map(n=>intersection(n))),
   example:circleCutExample(3)},
  {...S("none","共有点がない場合","実数の二乗が非負であることを使います。",nums.map(n=>intersection(n,true))),
   example:circleCutExample(5)}
 ],sec[1]),
 C(chapter,"conic-tangent","二次曲線の接線","接点を通り、そこで曲線と同じ方向を向く直線を求めます。",[m`放物線 $y^2=4px$ 上の点 $(x_0,y_0)$ の接線は $yy_0=2p(x+x_0)$。代入した二次方程式の二つの根が一致する条件から求められます。`,m`$a,b>0$ とします。楕円（$a=b$ の円も含む）$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ 上の点 $(x_0,y_0)$ では $\frac{xx_0}{a^2}+\frac{yy_0}{b^2}=1$。座標を $u=\frac xa,v=\frac yb$ と置くと単位円です。その接線 $uu_0+vv_0=1$（半径と接線が垂直）へ座標を戻すと、この式になります。縦の接線もこの形なら表せます。`,m`双曲線では負の項を保ち $\frac{xx_0}{a^2}-\frac{yy_0}{b^2}=1$。接線の式を代入すると、接点が重解になることでも確かめられます。円・楕円で一点接触を確かめる場合と、一般の曲線の接線の定義は区別します。`],m`直線を代入すると、接点では二つの交点が一つに重なります。傾きで表せない垂直な接線もあります。`,[
  {...S("parabola","重解から接線へ","接点を既知の根として因数分解します。",nums.map(n=>tangent(n))),
   example:tangentExample(false)},
  {...S("vertical","縦の接線","傾きが定まらない直線も扱います。",nums.map(n=>tangent(n,true))),
   example:tangentExample(true)},
  {...ellipseTangent,example:restoreExample},
  {...hyperbolaTangent,example:{prompt:m`双曲線 $\frac{x^2}{9}-\frac{y^2}{3}=1$ 上の点 $(6,3)$ における接線を求めなさい。`,steps:[
     {title:"",text:m`接点は $\frac{6^2}{9}-\frac{3^2}{3}=1$ を満たします。双曲線の負号を保ち、接点の座標を係数に使います。`,transfer:{"source":"(\\textcolor{#176c82}{6},\\textcolor{#936114}{3})","target":"\\frac{\\textcolor{#176c82}{6}x}{9}-\\frac{\\textcolor{#936114}{3}y}{3}=1","parts":[{"tex":"6","color":"#176c82"},{"tex":"3","color":"#936114"}],"template":"\\frac{\\textcolor{#176c82}{x_0}x}{9}-\\frac{\\textcolor{#936114}{y_0}y}{3}=1"}},
     {title:"",text:m`接線は $\frac23x-y=1$。$3y=2x-3$ を双曲線の式に代入すると、接点の $x=6$ が重解です。`,tex:m`\begin{aligned}3x^2-(2x-3)^2&=27\\(x-6)^2&=0\end{aligned}`},
   ]}}
 ],sec[1])
];
export const conicChapter=finish(chapter,"conics",conicBanks,sec,{
 family:"horizontal",
 otherSections:{
  "mc-conic-shift-parabola":[
   q(m`$y^2=4x$ を平行移動して、頂点を $(-1,2)$ に移します。移動後の式と焦点を求めなさい。`,
    m`$(y-2)^2=4(x+1)$、焦点 $(0,2)$。`,
    m`移動後の点を元へ戻す式を作り、焦点は頂点と同じ量だけ動かします。`,
    m`移動量は $(-1,2)$。移動後の $(x,y)$ に対応する元の点は $(x+1,y-2)$。元の焦点は $(1,0)$ です。`),
   q(m`$y^2=4x$ を平行移動して、頂点を $(2,3)$ に移します。移動後の式と焦点を求めなさい。`,
    m`$(y-3)^2=4(x-2)$、焦点 $(3,3)$。`,
    "平行移動では、頂点から焦点への移動量は変わりません。",
    m`移動量は $(2,3)$。元の点は $(x-2,y-3)$ です。焦点は頂点から右へ $1$ のままです。`)
  ]
 },
 review:q(m`焦点が $F(3,0)$、準線が $x=-3$ の放物線の方程式と、開く向きを求めなさい。`,
  m`$y^2=12x$。右に開きます。`,
  m`点 $P(x,y)$ から準線までの距離は、横座標の差の絶対値です。`,
  m`$\sqrt{(x-3)^2+y^2}=|x+3|$ を二乗すると $(x-3)^2+y^2=(x+3)^2$。$x=\frac{1}{12}y^2\geqq0$ です。`),
 practice:q(m`焦点が $F(-2,0)$、準線が $x=2$ の放物線の方程式と、開く向きを求めなさい。`,
  m`$y^2=-8x$。左に開きます。`,
  m`点 $P(x,y)$ から焦点までと準線までの距離を等しく置きます。`,
  m`$\sqrt{(x+2)^2+y^2}=|x-2|$。両辺は非負なので二乗して $(x+2)^2+y^2=(x-2)^2$。整理すると $x=-\frac18 y^2\leqq0$ です。`)
});
