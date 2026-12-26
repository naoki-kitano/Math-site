import {boundedParabola,ellipseTrace,polarEquationExample,polarExample,traceExample} from "./parametric-constructions";
import {C,S,m,q,nums,finish,type Q} from "./mathc-authoring";
const chapter="媒介変数と極座標",sec=["媒介変数","極座標と曲線"];
function lineRange(full:boolean):Q{
 const hint=m`$y$ から $t$ に戻し、どの $y$ ならその点に行けるか確かめます。`;
 return full?q(
  m`$x=3t-1,\ y=t-2$ で $t$ は実数全体を動きます。軌跡は直線 $x=3y+5$ 全体ですか。理由も説明しなさい。`,
  m`はい。直線 $x=3y+5$ 全体です。`,hint,
  m`$t=y+2$ より $x=3(y+2)-1=3y+5$。逆に、直線上のどの点にも実数 $t=y+2$ が対応します。`):
 q(m`$x=2t+1,\ y=t+2$ で $t$ は実数全体を動きます。軌跡は直線 $x=2y-3$ の $y\geqq0$ の部分だけですか。理由も説明しなさい。`,
  m`いいえ。直線 $x=2y-3$ 全体です。`,hint,
  m`$t=y-2$ より $x=2(y-2)+1=2y-3$。どの実数 $y$ にも $t=y-2$ が対応します。例えば $y=-1$ なら $t=-3$ です。`);
}
function fallingCoordinate(n:5|6):Q{
 const a=n===5?0:2,b=n-a;
 return {
  prompt:m`$x=t^2,\ y=${n}-t$、$t>${a}$ のとき、点 $(x,y)$ の軌跡を条件付きの式で表しなさい。`,
  hint:m`$t$ が大きくなると、$y$ は増えますか、減りますか。`,
  answer:m`$x=(${n}-y)^2$、$y<${b}$。`,
  working:m`$t=${n}-y$ を代入します。$${n}-y>${a}$ より $y<${b}$。逆に $y<${b}$ なら $t=${n}-y$ で元の点に戻れます。`,
  answerInSteps:true,
  steps:[
   {title:"式と条件に同じ値を入れる",text:m`$y=${n}-t$ から $t=${n}-y$。これを $x$ の式と $t$ の条件に入れます。`,
    tex:m`x=(${n}-y)^2,\quad ${n}-y>${a}`},
   {title:"境界より下だけを通る",text:m`$-y>-${b}$ なので、負の数で割ると $y<${b}$。逆にこの範囲なら $t=${n}-y>${a}$ で元の点に戻れます。`,
    tex:m`x=(${n}-y)^2\quad(y<${b})`}
  ]
 };
}
function eliminate(n:number,restricted=false){
 if(n===5||n===6)return restricted?fallingCoordinate(n):lineRange(n===6);
 if(restricted&&n===7)return q(
  m`$x=t^2,\ y=t+7$、$t\leqq1$ のとき、点 $(x,y)$ の軌跡を条件付きの式で表しなさい。`,
  m`$x=(y-7)^2$、$y\leqq8$。`,m`$y$ が最大になるのはどの $t$ のときですか。`,
  m`$t=y-7$ を代入すると $x=(y-7)^2$。$t\leqq1$ は $y\leqq8$ と同じ条件です。逆に $y\leqq8$ なら $t=y-7$ で元の点に戻れます。`);
 return restricted?q(m`$x=t^2,y=t+${n}$、$t\geqq0$ のとき、点 $(x,y)$ の軌跡を条件付きの式で表しなさい。`,m`$x=(y-${n})^2$、$y\geqq${n}$。`,"文字を消した後も、元の実数の範囲を残します。",m`$t=y-${n}$ より $x=(y-${n})^2$。$t\geqq0$ は $y\geqq${n}$。逆にこの条件を満たす点には $t=y-${n}\geqq0$ が対応します。`):
 q(m`$x=t+${n},y=2t-1$、$t\in\mathbb R$ のとき、媒介変数を消去し、軌跡を求めなさい。`,m`直線 $y=2x-${2*n+1}$ 全体。`,"一つの式から動かしている実数を表し、もう一つへ代入します。",m`$t=x-${n}$ なので $y=2(x-${n})-1=2x-${2*n+1}$。$t$ がすべての実数を動くと $x$ もすべての実数を動きます。`);
}
function trigCurve(n:number,half=false){
 return q(m`$x=${n===1?"":n}\cos t,y=2\sin t$、$${half?m`0\leqq t\leqq\pi`:m`0\leqq t<2\pi`}$ の軌跡と、$t=0$ からの進む向きを答えなさい。`,m`$\frac{x^2}{${n*n}}+\frac{y^2}4=1$ の${half?m`$y\geqq0$ の部分`:"全体"}。$(${n},0)$ から上側へ、反時計回りに進みます。`,"正弦と余弦を二乗して足します。範囲と動く順も確認します。",m`$\left(\frac x{${n}}\right)^2+\left(\frac y2\right)^2=\cos^2t+\sin^2t=1$。`+(half?m`この範囲では $\sin t\geqq0$ なので $y\geqq0$。`:"一周分の角度を動くので全体を通ります。")+m`$t=0$ で $(${n},0)$、$t=\frac\pi2$ で $(0,2)$。${half&&n===nums[0]?m`$t=\pi$ では $(-${n},0)$ に着きます。`:""}`);
}
function polar(n:number,inverse=false){
 if(inverse&&[2,4,5,7,8].includes(n)){
  const d=n===2?1:n-2,negativeY=n===2||n===4||n===7,y=negativeY?-d:d;
  const r=m`${d===1?"":d}\sqrt2`,theta=negativeY?m`\frac{5\pi}4`:m`\frac{3\pi}4`;
  return q(m`直交座標 $(-${d},${y})$ を、$r\geqq0,0\leqq\theta<2\pi$ の極座標で表しなさい。`,
   m`$(r,\theta)=\left(${r},${theta}\right)$。`,
   m`距離を求め、横と縦の符号から象限を選びます。`,
   m`$r=\sqrt{${d*d}+${d*d}}=${r}$。$\cos\theta=-\frac{1}{\sqrt2}$、$\sin\theta=${negativeY?"-":""}\frac{1}{\sqrt2}$ なので、第 $${negativeY?3:2}$ 象限の角を選びます。`);
 }
 return inverse?q(m`直交座標 $(-${n},0)$ を、$r\geqq0,0\leqq\theta<2\pi$ の極座標で表しなさい。`,m`$(r,\theta)=(${n},\pi)$。`,"原点からの距離と、正の横軸からの角度に分けます。",m`距離は $r=${n}$。負の横軸上なので $\theta=\pi$。$r\cos\theta=-${n},r\sin\theta=0$ と確かめられます。`):
 q(m`極座標 $(r,\theta)=\left(${2*n},\frac\pi3\right)$ を直交座標で表しなさい。`,m`$(x,y)=(${n},${n===1?"":n}\sqrt3)$。`,"横は余弦、縦は正弦を掛けます。",m`$x=${2*n}\cos\frac\pi3=${n}$、$y=${2*n}\sin\frac\pi3=${n===1?"":n}\sqrt3$。`);
}
function polarEquation(n:number,circle=false):Q{
 if(circle&&n===1){
  const first=m`両辺に $r$ を掛けると $r^2=-2r\cos\theta$。$x^2+y^2=-2x$ で平方を作ります。`;
  const circleTex="(x+1)^2+y^2=1";
  const origin=m`$r>0$ なら両辺を $r$ で割って元に戻せます。$r=0$ のときも、$\theta=\frac\pi2$ なら元の式を満たすので、原点も含まれます。`;
  return {...q(m`$r\geqq0$ とします。極方程式 $r=-2\cos\theta$ の表す曲線を直交座標の式で表し、原点が含まれるか答えなさい。`,
   m`$${circleTex}$。原点も含まれます。`,m`両辺に $r$ を掛けて $r^2$ と $r\cos\theta$ を作ります。`,
   m`${first} $${circleTex}$。${origin}`),
   steps:[{title:"",text:first,tex:circleTex},{title:"原点を元の式で確かめる",text:origin}],
   answerInWorking:true,answerInSteps:true};
 }
 return circle?q(m`$r\geqq0$ とします。極方程式 $r=${2*n}\cos\theta$ の表す曲線を直交座標の式で表し、原点が含まれるか答えなさい。`,m`$(x-${n})^2+y^2=${n*n}$。原点も含まれます。`,m`両辺に距離を掛け、二乗の和と横座標に置き換えます。$0$ で割らないようにします。`,m`$r^2=${2*n}r\cos\theta$ より $x^2+y^2=${2*n}x$。原点以外では $r>0$ なので逆に割って元へ戻せます。原点も $r=0,\theta=\frac\pi2$ で元の式を満たします。`):
 q(m`極方程式 $r\cos\theta=${n}$ を直交座標で表し、その図形を答えなさい。ただし $r\geqq0$。`,m`直線 $x=${n}$。`,"距離と余弦の積は横座標です。",m`$x=r\cos\theta$ より $x=${n}$。直線上の任意の点に距離と偏角を対応させれば、元の式を満たします。`);
}
export const curveBanks=[
 C(chapter,"parametric-elimination","媒介変数の消去と範囲","式から $t$ を消しても、点が通る範囲は残します。",[m`$x=f(t),y=g(t)$ のように、共通の実数 $t$ を使って曲線を表すことを媒介変数表示といいます。$t$ は点を動かすための数です。`,m`$t$ を消した方程式だけでは余分な点が入ることがあります。元の範囲から座標の範囲を求め、逆にその点へ戻る $t$ があるか確かめます。`],m`端の点を通るのは、その点を与える $t$ が範囲内にあるときです。`,[
  {...S("line","一次式から消去する","片方から変数を解きます。",nums.map(n=>eliminate(n))),
   example:traceExample(true)},
  {...S("range","範囲を残す",m`$t$ の範囲を $y$ の条件へ書き換えます。`,nums.map(n=>eliminate(n,true))),
   example:traceExample(false)}
 ],sec[0]),
 C(chapter,"parametric-ellipse","円・楕円の媒介変数表示","角度を動かして、曲線上の点を順にたどります。",[m`$x=a\cos t,y=b\sin t$、$a,b>0$ は $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ を満たします。$a=b$ なら円です。`,m`同じ方程式でも $t$ の範囲で描く部分が変わります。座標が同じ場所に戻ることと、その間の進む向きも読み取りましょう。`],m`$t$ を増やすと点は $(a,0)$ から $(0,b)$ へ進みます。$0\leqq t\leqq\pi$ なら $\sin t\geqq0$ なので上半分だけです。`,[
  {...S("whole","一周する範囲","正弦と余弦が一周することを使います。",nums.map(n=>trigCurve(n))),
   example:ellipseTrace(false)},
  {...S("half","半周する範囲","正弦の符号から上下を決めます。",nums.map(n=>trigCurve(n,true))),
   example:ellipseTrace(true)}
 ],sec[0]),
 C(chapter,"polar-coordinates","極座標と直交座標","距離と角度の表し方を、横と縦の表し方へ変えます。",[m`極座標 $(r,\theta)$ は、原点からの距離 $r\geqq0$ と、正の横軸からの角度 $\theta$ です。$x=r\cos\theta,y=r\sin\theta$。`,m`原点以外では $r=\sqrt{x^2+y^2}$ を求め、$\cos\theta=\frac xr$ と $\sin\theta=\frac yr$ をともに満たす角度を選びます。原点では角度を一つに決められず、どの角度でも同じ点を表します。`],m`原点以外では、横と縦の符号から角度の候補を絞ります。原点では $r=0$ なので、どの角度でも同じ点です。`,[
  {...S("cartesian","横と縦へ直す","距離に余弦・正弦を掛けます。",nums.map(n=>polar(n))),
   example:polarExample(false)},
  {...S("polar","距離と角度へ直す","余弦と正弦の符号を両方確かめます。",nums.map(n=>polar(n,true))),
   example:polarExample(true)}
 ],sec[1]),
 C(chapter,"polar-equation","極方程式で表す直線と円","距離と角度の式を、座標の関係へ読み替えます。",[m`$r\cos\theta=x,r\sin\theta=y,r^2=x^2+y^2$ を使います。`,m`式を変形するときに $r$ で割ると、原点を落とす可能性があります。まず掛け算で変換し、原点とそれ以外に分けて同じ図形か確かめます。`],m`$r$ で割る操作は $r=0$ を除きます。原点が元の条件を満たすかは、元の極方程式で確かめます。`,[
  {...S("line","横座標を読む","余弦との積を横座標へ置き換えます。",nums.map(n=>polarEquation(n))),
   example:polarEquationExample(false)},
  {...S("circle","円の式へ直す","距離を掛け、平方完成します。",nums.map(n=>polarEquation(n,true))),
   example:polarEquationExample(true)}
 ],sec[1])
];
export const curveChapter=finish(chapter,"curves",curveBanks,sec,{
 family:"range",
 otherSections:{
  "mc-polar-coordinates-cartesian":[
   q(m`極座標 $\left(2,\frac\pi3\right)$ と $\left(2,\frac{5\pi}3\right)$ は同じ点ですか。直交座標に直して答えなさい。`,
    m`異なる点です。$(1,\sqrt3)$ と $(1,-\sqrt3)$ です。`,
    m`余弦と正弦の両方を比べます。`,
    m`どちらも $\cos\theta=\frac12$ ですが、$\sin\theta$ は順に $\frac{\sqrt3}2,-\frac{\sqrt3}2$ です。`),
   q(m`極座標 $\left(2,\frac\pi6\right)$ と $\left(2,\frac{5\pi}6\right)$ は同じ点ですか。直交座標に直して答えなさい。`,
    m`異なる点です。$(\sqrt3,1)$ と $(-\sqrt3,1)$ です。`,
    m`正弦と余弦の両方を比べます。`,
    m`どちらも $\sin\theta=\frac12$ ですが、$\cos\theta$ は順に $\frac{\sqrt3}2,-\frac{\sqrt3}2$ です。`)
  ]
 },
 review:boundedParabola({mode:"bounded",shift:-1,low:-2,high:1,includeLow:false}),
 practice:boundedParabola({mode:"bounded",shift:2,low:-1,high:2,includeLow:true})
});
