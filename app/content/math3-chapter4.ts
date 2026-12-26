import {threeStepExample,type Calculation as Question,calculation as q,problemContent,solutionSteps,withResult} from "./math3-worked";
import type { Lesson, Exercise, Example } from "./lessons";
const m = String.raw;
const ex=threeStepExample("途中式");
export const math3Chapter4Lessons:Lesson[]=[];
export const math3Chapter4Exercises:Exercise[]=[];
// Pick a recovery example deliberately. Reordering the walkthrough must
// not silently change the question shown after a mistake.
function add(slug:string,title:string,description:string,introduction:string[],rule:string,examples:Example[],ready:Question[],guided:Question[],practice:Question[],review:Question[],prerequisite:string,methodCheck:Example) {
  const lesson:Lesson={slug:`m3-${slug}`,title,chapter:"微分法",subject:"数学III",description,basicsTitle:title,introduction,rule,examples,guidedAfterExamples:true,
    prerequisites:[{slug:prerequisite,label:"前提を確かめる"}],
    supplements:[{id:"method",title:"考え方を確かめる",text:introduction.join("\n")+"\n"+rule,tex:"",check:methodCheck.prompt,answer:methodCheck.steps.map(s=>s.text).join("\n")}]
  };
  math3Chapter4Lessons.push(lesson);
  for(const [stage,items] of [["ready",ready],["guided",guided],["practice",practice],["review",review]] as const){
    items.forEach((item,i)=>math3Chapter4Exercises.push({id:`${lesson.slug}-${stage}-${i+1}-v1`,lesson:lesson.slug,stage,family:slug,kind:"paper",answerInSteps:true,...problemContent(item),repair:"method"}));
  }
}

export const math3DerivativeOrder=[
 "derivative-meaning","derivative-definition","differentiability","power-derivatives",
 "trigonometric-derivatives","exponential-log-derivatives","product-derivative","quotient-derivative",
 "chain-rule","chain-rule-functions","simplify-before-derivative","logarithmic-differentiation",
 "implicit-derivative","inverse-derivative","parametric-derivative","second-derivative","choose-derivative"
].map(slug=>"m3-"+slug);

add("derivative-meaning","微分係数と導関数","二点を結ぶ直線の傾きが、二点を近づけるとどう変わるかを見ます。",[
 m`$x$ が $a$ から $a+h$ へ動く間の平均変化率は $\dfrac{f(a+h)-f(a)}h$（$h\ne0$）です。分子は関数値の増加量、分母は入力の増加量です。`,
 m`$h\to0$ の極限が有限の値として存在するとき、その値を $f'(a)$ と書き、$a$ での微分係数といいます。グラフの接線の傾きに対応します。`,
 m`各点の微分係数を $x$ の関数として表したものが導関数 $f'(x)$ です。$f(x)=x^2$ なら $f'(x)=2x$、$f'(3)=6$。$f(3)=9$ は点の高さであり、傾きとは別です。`
],m`微分係数は一点での数、導関数は傾きを与える関数です。有限の傾きが存在する点で扱います。`,[
 ex("割線と接線の違い",m`$f(x)=x^2$ です。$x=1$ から $\frac32$ までの平均変化率は、$f'(1)$ と同じですか。`,m`$x=1$ から $1+h$ までの平均変化率は、$\frac{(1+h)^2-1}{h}=2+h$（$h\ne0$）です。`,m`$h=\frac12$ では割線の傾きは $\frac52$。一方、$h\to0$ で傾きは $2$ に近づきます。`,m`$f'(1)=2$。幅が $\frac12$ のときの平均変化率は、接線の傾きより $\frac12$ 大きい値です。`),
 ex("高さと傾きを分ける",m`$f(x)=x^2-1$、$f'(x)=2x$ のとき $x=2$ でのグラフの点と接線の傾きを求めなさい。`,m`点の高さには $f$、傾きには $f'$ を使います。`,m`$f(2)=2^2-1=3$、$f'(2)=2\cdot2=4$。`,m`点は $(2,3)$、傾きは $4$。`)
],[
 q(m`$f(x)=x^2$ の $f(-2)$ は？`,m`$4$`,m`負の数を括弧で囲んで代入します。`,m`$f(-2)=(-2)^2=4$。`),
 q(m`$x$ が $1$ から $1+h$ へ変わるとき、入力の増加量は？`,m`$h$`,m`入力の増加量は、終わりと始めの横座標の差です。`,m`$(1+h)-1=h$。`)
],[
 q(m`$f(x)=x^2$ の $2$ から $2+h$ までの平均変化率を求め、その極限から $f'(2)$ を求めなさい。`,m`平均変化率 $4+h$（$h\ne0$）、$f'(2)=4$。`,m`平均変化率の分子は $f(2+h)-f(2)$、分母は $(2+h)-2=h$ です。`,m`$\dfrac{f(2+h)-f(2)}h=\dfrac{(2+h)^2-2^2}h=4+h\to4$（$h\to0$）。`),
 q(m`$f(x)=x^2+2$、$f'(x)=2x$。$x=-1$ での点と傾きを求めなさい。`,m`点 $(-1,3)$、傾き $-2$。`,m`点には $f(-1)$、傾きには $f'(-1)$ を使います。`,m`$f(-1)=1+2=3$、$f'(-1)=-2$。`)
],[
 q(m`$f(x)=x^2$ の $x=1$ から $x=3$ までの平均変化率は？`,m`$4$`,m`平均変化率は $\frac{f(3)-f(1)}{3-1}$ です。関数値の増加量を入力の増加量で割ります。`,m`$\dfrac{9-1}{3-1}=4$。`),
 q(m`$f(x)=3x-2$ の $x=0$ から $x=2$ までの平均変化率は？`,m`$3$`,m`平均変化率 $\frac{f(2)-f(0)}{2-0}$ に、$f(2)=4,f(0)=-2$ を入れます。`,m`$\dfrac{4-(-2)}2=3$。`),
 q(m`$f'(x)=3x^2$ のとき $f'(-2)$ は？`,m`$12$`,m`導関数に $-2$ を代入します。`,m`$f'(-2)=3(-2)^2=12$。`),
 q(m`$f(x)=x^2$ の $x=-1$ から $-1+h$ までの平均変化率と $f'(-1)$ は？`,m`$-2+h$（$h\ne0$）、$f'(-1)=-2$。`,m`平均変化率は $\frac{f(-1+h)-f(-1)}h$。その $h\to0$ の極限が微分係数です。`,m`$\dfrac{f(-1+h)-f(-1)}h=\dfrac{(-1+h)^2-(-1)^2}h=-2+h\to-2$（$h\to0$）。`),
 q(m`$f(x)=x^2+1$、$f'(x)=2x$。$f(0)$ と $f'(0)$ は？`,m`$f(0)=1$、$f'(0)=0$。`,m`高さと傾きにそれぞれ代入します。`,m`高さは $0^2+1=1$、傾きは $2\cdot0=0$。`),
 q(m`$f'(2)=5$ だけから $f(2)=5$ といえますか。`,m`いえません。`,m`二つの記号が表す量を比べます。`,m`$f'(2)$ は傾き、$f(2)$ は関数値です。例えば $f(x)=5x$ なら $f'(2)=5$ でも $f(2)=10$。`)
],[
 q(m`$f(x)=x^2$ の $x=3$ から $3+h$ までの平均変化率と $f'(3)$ は？`,m`$6+h$（$h\ne0$）、$f'(3)=6$。`,m`平均変化率の分子は $f(3+h)-f(3)$、分母は $h$ です。`,m`$\dfrac{f(3+h)-f(3)}h=\dfrac{(3+h)^2-3^2}h=6+h\to6$（$h\to0$）。`),
 q(m`$f(x)=x^2-3$、$f'(x)=2x$。$x=-2$ での点と傾きは？`,m`点 $(-2,1)$、傾き $-4$。`,m`点には元の関数、傾きには導関数を使います。`,m`$f(-2)=4-3=1$、$f'(-2)=-4$。`)
],"m3-limit-and-value",
 ex("区間を縮める",m`$f(x)=x^2$ の $x=1$ から $1+h$ までの平均変化率と $f'(1)$ を求めなさい。`,m`平均変化率は「関数値の増加量 ÷ 入力の増加量」です。入力の増加量は $h$ です。`,m`$\dfrac{(1+h)^2-1}{h}=\dfrac{2h+h^2}{h}=2+h$（$h\ne0$）。これの $h\to0$ の極限は $2$。`,m`平均変化率は $2+h$（$h\ne0$）、$f'(1)=2$。`));

const derivativeDefinitionCheck=ex("引く式全体を括弧に入れる",m`定義から $f(x)=x^2-3x$ の導関数を求めなさい。`,m`導関数は差商 $\frac{f(x+h)-f(x)}h$ の極限なので、二つの関数値を式に当てはめます。`,m`$\dfrac{\begin{aligned}&(x+h)^2-3(x+h)\\&{}-(x^2-3x)\end{aligned}}h=\dfrac{2xh+h^2-3h}h=2x+h-3$。`,m`$h\to0$ より $f'(x)=2x-3$（実数全体）。`);
add("derivative-definition","差商から導く微分","差商の分子から入力の増分をくくり出すと、極限を取れる形になります。",[
 m`導関数の定義は $f'(x)=\lim_{h\to0}\dfrac{f(x+h)-f(x)}h$ です。$x$ を固定し、$h$ をゼロへ近づけます。`,
 m`$f(x+h)$ では元の式のすべての $x$ を $x+h$ に置き換えます。引く $f(x)$ 全体にも括弧を付けます。`,
 m`$h\ne0$ の間に式を整理して約分します。最初に $h=0$ を入れると分母がゼロになり、変化率を求められません。`
],m`約分は $h\ne0$ で行い、最後に $h\to0$。微分公式を使わず、差商の極限として説明します。`,[
 ex("元の関数値をまとめて引く",m`定義から $f(x)=x^2-3x$ の導関数を求めなさい。`,
  {text:m`差商の分子は $f(x+h)-f(x)$ です。まず、二つの $x$ に $x+h$ を入れます。`,tex:m`f(x+h)=(x+h)^2-3(x+h)`},
  {text:m`展開すると、元の $f(x)=x^2-3x$ と同じ部分が現れます。これをまとめて引きます。`,tex:m`f(x+h)-f(x)=2xh+h^2-3h`,drawing:{"kind": "difference-quotient", "task": {"mode": "subtract"}, "workingTex": ""}},
  {text:m`$h\ne0$ のまま割り、$h\to0$ とします。したがって $f'(x)=2x-3$ です。`,tex:m`\dfrac{2xh+h^2-3h}{h}=2x+h-3`}),
 ex("通分すると残るもの",m`定義から $f(x)=\dfrac1x$ の導関数を求めなさい。`,
  {text:m`$x\ne0$、$h\ne0$、$x+h\ne0$ とします。差商の分子を通分します。`,tex:m`\dfrac1{x+h}-\dfrac1x=\dfrac{x-(x+h)}{x(x+h)}`},
  {text:m`$x-(x+h)=-h$ です。差を $h$ で割り、上下の $h$ を約分しても負号は残ります。`,tex:m`\dfrac{-h}{hx(x+h)}=-\dfrac1{x(x+h)}`,drawing:{"kind": "difference-quotient", "task": {"mode": "reciprocal"}, "workingTex": ""}},
  {text:m`$h\to0$ で分母の $x(x+h)$ は $x^2$ に近づきます。`,tex:m`f'(x)=-\dfrac1{x^2}\quad(x\ne0)`})
],[
 q(m`$f(x)=x^2+x$ の $f(x+h)$ を書きなさい。`,m`$(x+h)^2+(x+h)$`,m`二つの $x$ を両方置き換えます。`,m`二乗の中も一次の項も入力は $x+h$ です。`),
 q(m`$h\ne0$ で $\frac{3h+h^2}{h}$ を簡単にしなさい。`,m`$3+h$`,m`分子を $h$ でくくります。`,m`$\frac{h(3+h)}{h}=3+h$。`)
],[
 q(m`定義から $f(x)=x^2+x$ の導関数を求めなさい。`,m`$f'(x)=2x+1$`,m`定義の $f(x+h)-f(x)$ に二つの式を入れ、共通因子 $h$ を取り出します。`,m`$\dfrac{\begin{aligned}&(x+h)^2+(x+h)\\&{}-(x^2+x)\end{aligned}}h=2x+h+1\to2x+1$。`),
 q(m`定義から $f(x)=\frac{2}{x}$ の導関数を求めなさい。`,m`$f'(x)=-\frac{2}{x^2}$（$x\ne0$）。`,m`差商の分子 $\frac{2}{x+h}-\frac{2}{x}$ を通分すると、$h$ と約分できる因子が現れます。`,m`$\dfrac{\frac{2}{x+h}-\frac{2}{x}}{h}=-\dfrac{2}{x(x+h)}\to-\dfrac{2}{x^2}$。$h\to0$ の途中でも $x+h\ne0$ となる範囲で通分します。`)
],[
 q(m`定義から $f(x)=2x+1$ を微分しなさい。`,m`$f'(x)=2$`,m`定義の差商 $\frac{f(x+h)-f(x)}h$ に、$f(x+h)=2(x+h)+1$ を入れます。`,m`$\frac{[2(x+h)+1-(2x+1)]}{h}=\frac{2h}{h}=2$ なので極限も $2$。`),
 q(m`定義から定数関数 $f(x)=7$ を微分しなさい。`,m`$f'(x)=0$`,m`入力を変えても関数値は同じです。`,m`$\frac{7-7}{h}=0$ の極限は $0$。`),
 q(m`定義から $f(x)=2x^2$ を微分しなさい。`,m`$f'(x)=4x$`,m`$2(x+h)^2-2x^2$ を展開します。`,m`$\frac{4xh+2h^2}{h}=4x+2h\to4x$。`),
 q(m`定義から $f(x)=x^2-1$ の $f'(2)$ を求めなさい。`,m`$f'(2)=4$`,m`$f(2+h)-f(2)$ を作ります。`,m`$\frac{[(2+h)^2-1-3]}{h}=4+h\to4$。`),
 q(m`定義から $f(x)=x^3$ を微分しなさい。`,m`$f'(x)=3x^2$`,m`三乗を展開すると分子の各項に $h$ が残ります。`,m`$\frac{[(x+h)^3-x^3]}{h}=3x^2+3xh+h^2\to3x^2$。`),
 q(m`定義から $f(x)=\sqrt{x}$ を $x>0$ で微分しなさい。`,m`$f'(x)=\frac{1}{2\sqrt{x}}$（$x>0$）。`,m`差商の分子・分母に $\sqrt{x+h}+\sqrt{x}$ を掛けて有理化します。`,m`$\dfrac{\sqrt{x+h}-\sqrt{x}}h=\dfrac1{\sqrt{x+h}+\sqrt{x}}\to\dfrac1{2\sqrt{x}}$。$x>0$ なので、十分小さな $|h|$ で $x+h>0$ です。`)
],[
 q(m`定義から $f(x)=x^2+2x$ を微分しなさい。`,m`$f'(x)=2x+2$`,m`定義の $f(x+h)-f(x)$ を展開し、$h\ne0$ で約分して極限を取ります。`,m`$\frac{[2xh+h^2+2h]}{h}=2x+h+2\to2x+2$。`),
 q(m`定義から $f(x)=\frac{3}{x}$ を微分しなさい。`,m`$f'(x)=-\frac{3}{x^2}$（$x\ne0$）。`,m`差商の分子 $\frac3{x+h}-\frac3x$ を通分すると、共通因子 $h$ が現れます。`,m`$\frac{[\frac{3}{x+h}-\frac{3}{x}]}{h}=-\frac{3}{[x(x+h)]}\to-\frac{3}{x^2}$。`)
],"m3-factorization-limits",derivativeDefinitionCheck);

add("differentiability","連続性と微分可能性","グラフがつながっていても、左右の傾きが違う点では微分できません。",[
 m`$a$ で微分可能なら $a$ で連続です。差商を $D(h)$ とすると $f(a+h)-f(a)=hD(h)$。$D(h)$ が有限の値へ近づくので、この差はゼロへ近づきます。`,
 m`連続でも微分できない例があります。$f(x)=|x|$ は $0$ で連続ですが、差商 $\frac{|h|}{h}$ は右で $1$、左で $-1$ となり、一つの傾きに定まりません。`,
 m`折れ曲がりを調べるときは、グラフの印象だけでなく左右の差商の極限を比較します。`
],m`有限な左右の差商の極限が一致すれば、その値が微分係数です。連続であることだけでは微分可能とはいえません。`,[
 ex("左右の二点を結べばよいか",m`$f(x)=|x|$ で、$x=\pm h$（$h>0$）の二点を結ぶと水平です。$f'(0)=0$ といえますか。`,
  {text:m`二点の高さはどちらも $h$ です。結んだ直線の傾きは $0$ ですが、原点を通りません。`,tex:m`f(-h)=f(h)=h`,drawing:{"kind": "difference-quotient", "task": {"mode": "chord"}, "workingTex": ""}},
  {text:m`原点での微分係数を調べるには、原点を固定します。左の傾きは $\dfrac h{-h}=-1$、右は $\dfrac hh=1$ です。`,tex:m`\dfrac{h}{-h}=-1,\quad\dfrac{h}{h}=1`,drawing:{"kind": "difference-quotient", "task": {"mode": "corner"}, "workingTex": ""}},
  m`$h\to0+0$ としても左右の傾きが一致しないので、$f'(0)$ は存在しません。`),
 ex("左右の傾きが近づく先",m`$f(x)=x|x|$ は $x=0$ で微分可能ですか。`,
  {text:m`原点と点 $(h,h|h|)$ を結びます。$h\ne0$ なので、割線の傾きは次のようになります。`,tex:m`\dfrac{f(h)-f(0)}h=\dfrac{h|h|}{h}=|h|`},
  {text:m`左右に同じだけ離れた点では、傾き $|h|$ は同じです。原点に近づけると、割線は水平に近づきます。`,tex:m`|h|\to0`,drawing:{"kind": "difference-quotient", "task": {"mode": "smooth"}, "workingTex": ""}},
  m`左右の差商がどちらも $0$ に近づくので、原点で微分可能です。$f'(0)=0$ です。`)
],[
 q(m`$h<0$ のとき $\frac{|h|}{h}$ は？`,m`$-1$`,m`$h$ は負です。絶対値を外すときの符号に注意します。`,m`$h<0$ なので $|h|=-h$。$h\ne0$ なので $\frac{-h}{h}$ の $h$ を約分できます。`),
 q(m`$f(x)=|x|$ の $\lim_{x\to0}f(x)$ と $f(0)$ は？`,m`どちらも $0$。`,m`$|x|$ は数直線上で $0$ からの距離です。`,m`どちらから $0$ に近づいても距離は $0$ に近づき、$x=0$ では距離そのものが $0$ です。`)
],[
 q(m`$f(x)=2|x|$ の $0$ での微分可能性を調べなさい。`,m`微分不可能。`,m`差商 $\frac{2|h|}{h}$ の左右を比べます。`,m`右極限 $2$、左極限 $-2$ で一致しません。`),
 q(m`$f(x)=x|x|+x$ の $f'(0)$ を定義から求めなさい。`,m`$f'(0)=1$`,m`差商を $|h|+1$ に直します。`,m`$\frac{[h|h|+h]}{h}=|h|+1\to1$。`)
],[
 q(m`$f(x)=|x-1|$ は $x=1$ で微分可能ですか。`,m`微分不可能。`,m`$f(1+h)=|h|$ です。`,m`差商 $\frac{|h|}{h}$ の左右の極限は $1$ と $-1$。`),
 withResult(q(m`$f(x)=|x|$ の $f'(2)$ を求めなさい。`,m`$1$`,m`$2$ の十分近くでは $x>0$ です。`,m`$2$ の近くでは $x>0$ なので $f(x)=x$。この直線の傾きは $1$ だから $f'(2)=1$ です。`)),
 q(m`$f(x)=|x|$ の $f'(-2)$ を求めなさい。`,m`$-1$`,m`$-2$ の十分近くでは $x<0$ です。`,m`近くでは $f(x)=-x$ なので微分係数は $-1$。`),
 q(m`$f(0)=1$、$x\ne0$ で $f(x)=0$。$0$ で微分可能ですか。`,m`微分不可能。`,m`微分可能なら連続であることを使えます。`,m`$\lim_{x\to0}f(x)=0\ne f(0)$ なので不連続。したがって微分可能ではありません。`),
 q(m`$f(x)=\sqrt{x}$ は端点 $0$ で有限な右側の微分係数をもちますか。`,m`もちません。`,m`$h>0$ で差商 $\frac{\sqrt{h}}{h}$ を調べます。`,m`$\frac{1}{\sqrt{h}}\to+\infty$。連続ですが、有限な傾きはありません。`),
 withResult(q(m`$f(x)=|x|^2$ の $f'(0)$ は？`,m`$0$`,m`$|x|^2=x^2$ と整理できます。`,m`$|x|^2=x^2$。$h\ne0$ なら $0$ での差商は $\dfrac{h^2-0}{h}=h$。この差商の極限は $f'(0)=\lim_{h\to0}h=0$ です。`))
],[
 q(m`$f(x)=|x+2|$ は $x=-2$ で微分可能ですか。`,m`微分不可能。`,m`$x=-2+h$ と置くと差商に $|h|$ が現れます。`,m`$f(-2)=0$、差商 $\frac{|h|}{h}$ の左右の極限は異なります。`),
 withResult(q(m`$f(x)=2x|x|$ の $f'(0)$ を定義で求めなさい。`,m`$0$`,m`微分係数の定義で、$x=0$ と $x=h$ の間の平均変化率を調べます。`,m`$h\ne0$ のとき $\frac{f(h)-f(0)}h=\frac{2h|h|}h=2|h|$。$h\to0$ で $2|h|\to0$ なので、$f'(0)=0$ です。`))
],"m3-continuity",
 ex("左右の傾きが違う",m`$f(x)=|x|$ は $x=0$ で微分可能ですか。`,m`$f(0)=0$ として左右の差商を調べます。`,m`$\dfrac{f(h)-f(0)}h=\dfrac{|h|}h$ は $h>0$ で $1$、$h<0$ で $-1$。`,m`一致しないので微分不可能です。関数は $0$ で連続です。`));

const powerDerivativesCheck=ex("分母を負の指数に直す",m`$y=\frac{3}{x^2}-2x+5$ を微分しなさい。`,m`$\frac{3}{x^2}=3x^{-2}$ と見て、各項を別々に微分します。`,m`$y'=3(-2)x^{-3}-2+0=-6x^{-3}-2$。`,m`$y'=-\frac{6}{x^3}-2$（$x\ne0$）。`);
add("power-derivatives","累乗の微分","根号や逆数を累乗に直すと、微分前の指数が係数に現れます。",[
 m`正の整数 $n$ について $(x^n)'=nx^{n-1}$。指数を係数に移し、指数を一つ下げます。差商で $(x+h)^n$ を展開すると、$h$ で割った後に残る定数項が $nx^{n-1}$ になります。`,
 m`負の整数や分数の指数でも、微分できる範囲で $(x^r)'=rx^{r-1}$ を使います。$\frac{1}{x}=x^{-1}$、$\sqrt{x}=x^{\frac{1}{2}}$ と見ます。負の整数指数は $x\ne0$、分数指数はまず $x>0$ で扱います。これらの公式は後の商・合成関数・逆関数の微分でも確かめられます。`,
 m`和・差は項ごとに微分し、定数倍は定数を残します。定数項の微分はゼロです。例えば $(3x^2-4x+7)'=6x-4$。`,
 m`定義域と微分できる範囲は同じとは限りません。$\sqrt{x}$ は $x=0$ でも値をもちますが、導関数 $\frac{1}{2\sqrt{x}}$ は $x>0$ で扱います。`
],m`指数を係数に掛け、指数を $1$ 下げます。$\sqrt{x}$ を微分する式は $x>0$ で使えます。`,[
 powerDerivativesCheck,
 ex("分数の指数からも1を引く",m`$y=\sqrt{x}+\dfrac1{\sqrt{x}}$ を微分しなさい。`,
  {text:m`根号と分母があるので $x>0$ です。逆数では指数の符号が変わります。`,tex:m`y=x^{\frac12}+x^{-\frac12}`},
  {text:m`元の指数を係数に掛け、指数から $1$ を引きます。負の指数はさらに小さくなります。`,tex:m`y'=\dfrac12x^{-\frac12}-\dfrac12x^{-\frac32}`,drawing:{"kind": "difference-quotient", "task": {"mode": "powers"}, "workingTex": ""}},
  {text:m`二つの項を足し、負の指数の分を分母に戻します。`,tex:m`y'=\dfrac1{2\sqrt{x}}-\dfrac1{2x\sqrt{x}}\quad(x>0)`})
],[
 q(m`$\frac{1}{x^3}$ を累乗で表しなさい。`,m`$x^{-3}$（$x\ne0$）。`,m`分母の累乗は負の指数で表します。`,m`$x^{-3}=\frac{1}{x^3}$ です。`),
 q(m`$x>0$ とします。$\sqrt{x}$ を $x$ の累乗で表し、その指数から $1$ を引くといくつですか。`,m`$-\frac{1}{2}$`,m`二乗すると $x$ になる累乗を考えます。`,m`$\sqrt{x}=x^{\frac12}$ なので、引き算は $\frac12-1=\frac12-\frac22$ です。`)
],[
 q(m`$y=\frac{2}{x}-3x^2+4$ を微分しなさい。`,m`$y'=-\frac{2}{x^2}-6x$（$x\ne0$）。`,m`$\frac{2}{x}=2x^{-1}$ として項ごとに微分します。`,m`$y'=2(-1)x^{-2}-3\cdot2x+0$。`),
 q(m`$y=2\sqrt{x}-\frac{1}{\sqrt{x}}$ を微分しなさい。`,m`$y'=\frac{1}{\sqrt{x}}+\frac{1}{2x\sqrt{x}}$（$x>0$）。`,m`第二項には元の負号と指数の負号があります。`,m`$y'=2\cdot\frac{1}{2}x^{-\frac{1}{2}}-(-\frac{1}{2})x^{-\frac{3}{2}}$。`)
],[
 withResult(q(m`$y=x^3-2x+7$ を微分しなさい。`,m`$y'=3x^2-2$`,m`$x$ を動かしたとき、$7$ の部分は変化しますか。`,m`定数 $7$ の微分は $0$ です。$y'=3x^2-2\cdot1+0=3x^2-2$。`)),
 q(m`$y=\frac{1}{x}$ を微分しなさい。`,m`$y'=-\frac{1}{x^2}$（$x\ne0$）。`,m`指数は $-1$ から $-2$ へ変わります。`,m`$(x^{-1})'=-x^{-2}$。`),
 q(m`$y=-\frac{3}{x^2}$ を微分しなさい。`,m`$y'=\frac{6}{x^3}$（$x\ne0$）。`,m`係数 $-3$ と指数 $-2$ を掛けます。`,m`$(-3x^{-2})'=(-3)(-2)x^{-3}$。`),
 withResult(q(m`$y=\sqrt{x}$ を $x>0$ で微分しなさい。`,m`$y'=\frac{1}{2\sqrt{x}}$`,m`$x^{\frac{1}{2}}$ を微分します。`,m`$\sqrt{x}=x^{\frac12}$ なので、$y'=\frac{1}{2}x^{-\frac{1}{2}}=\frac{1}{2\sqrt{x}}$。`)),
 q(m`$y=x\sqrt{x}$ を $x>0$ で微分しなさい。`,m`$y'=\frac32\sqrt{x}$`,m`先に同じ底の指数を足します。`,m`$x\sqrt{x}=x^{\frac{3}{2}}$ より $y'=\frac{3}{2}x^{\frac{1}{2}}$。`),
 q(m`$y=\frac{1}{\sqrt{x}}$ を微分しなさい。`,m`$y'=-\frac{1}{2x\sqrt{x}}$（$x>0$）。`,m`指数 $-\frac{1}{2}$ から $1$ を引きます。`,m`$y'=-\frac{1}{2}x^{-\frac{3}{2}}$。$x^{\frac{3}{2}}=x\sqrt{x}$ です。`),
 withResult(q(m`$y=x^{\frac{2}{3}}$ を $x>0$ で微分しなさい。`,m`$y'=\frac{2}{3}x^{-\frac{1}{3}}$`,m`$\frac{2}{3}-1$ を計算します。`,m`$y'=\frac{2}{3}x^{\frac{2}{3}-1}=\frac{2}{3}x^{-\frac{1}{3}}$。`)),
 q(m`$y=\frac{x^2+1}{x}$ を微分しなさい。`,m`$y'=1-\frac{1}{x^2}$（$x\ne0$）。`,m`先に各項を $x$ で割ります。`,m`$y=x+x^{-1}$ より $y'=1-x^{-2}$。`),
 q(m`$f(x)=\sqrt{x}$ の $f'(4)$ は？`,m`$\frac{1}{4}$`,m`導関数を求めた後で代入します。`,m`$f'(4)=\frac{1}{2\sqrt{4}}=\frac{1}{4}$。`),
 q(m`$y=\sqrt{x}$ の定義域と、有限な通常の導関数をもつ範囲を答えなさい。`,m`定義域 $x\ge0$、微分できる範囲 $x>0$。`,m`端点 $0$ の右の差商は $\frac{1}{\sqrt{h}}$ です。`,m`$0$ で値はありますが、右の差商は発散して有限な傾きがありません。`)
],[
 q(m`$y=4x-\frac{2}{x}$ を微分しなさい。`,m`$y'=4+\frac{2}{x^2}$（$x\ne0$）。`,m`$-2x^{-1}$ では負号が二つ掛かります。`,m`$y'=4-2(-1)x^{-2}$。`),
 q(m`$y=3x\sqrt{x}$ を $x>0$ で微分しなさい。`,m`$y'=\frac92\sqrt{x}$`,m`$3x^{\frac{3}{2}}$ にまとめます。`,m`$y'=3\cdot\frac{3}{2}x^{\frac{1}{2}}$。`),
 q(m`$y=\frac{2}{\sqrt{x}}+1$ を微分しなさい。`,m`$y'=-\frac{1}{x\sqrt{x}}$（$x>0$）。`,m`定数項と負の分数指数の項を分けます。`,m`$y'=2(-\frac{1}{2})x^{-\frac{3}{2}}+0$。`),
 q(m`$f(x)=2\sqrt{x}$ の $f'(9)$ は？`,m`$\frac{1}{3}$`,m`先に $f'(x)=\frac{1}{\sqrt{x}}$ を作ります。`,m`$f'(9)=\frac{1}{\sqrt{9}}=\frac{1}{3}$。`)
],"m3-derivative-definition",powerDerivativesCheck);

const trigonometricDerivativesCheck=ex("負号を保って微分する",m`$y=2\sin x-3\cos x$ を微分しなさい。`,m`項ごとに微分し、余弦の微分の負号を残します。`,m`$y'=2\cos x-3(-\sin x)$。`,m`$y'=2\cos x+3\sin x$。`);
add("trigonometric-derivatives","三角関数の微分","弧度法で余弦を微分すると、正弦に負号が付きます。",[
 m`角度は弧度法で表します。$(\sin x)'=\cos x$、$(\cos x)'=-\sin x$、$(\tan x)'=\frac{1}{\cos^2 x}$。正接は $\cos x\ne0$ の範囲で扱います。`,
 m`正弦の公式は加法定理と $\lim_{h\to0}\frac{\sin h}{h}=1$、$\lim_{h\to0}\frac{\cos h-1}{h}=0$ から導けます。$\sin(x+h)-\sin x=\sin x(\cos h-1)+\cos x\sin h$ を $h$ で割ると、極限は $\cos x$ です。`,
 m`余弦も $\cos(x+h)-\cos x=\cos x(\cos h-1)-\sin x\sin h$ より差商の極限は $-\sin x$。正接の公式は、この後の商の微分で $\tan x=\frac{\sin x}{\cos x}$ からも確かめます。`,
 m`元の係数は残します。$(-2\cos x)'=(-2)(-\sin x)=2\sin x$。関数値を求める問題と、傾きを求める問題を分けましょう。`
],m`$(\sin x)'=\cos x$、$(\cos x)'=-\sin x$。傾きには元の関数ではなく導関数を使います。`,[
 ex("余弦の項の符号",m`$y=2\sin x-3\cos x$ を微分しなさい。`,
  m`余弦を微分すると負号が付きます。元の係数 $-3$ も残します。`,
  {text:m`係数と導関数を掛けます。`,tex:m`y'=2\cos x-3(-\sin x)`},
  m`負号が二つ重なるので、$y'=2\cos x+3\sin x$ です。`),
 ex("正接の傾き",m`$f(x)=\tan x$ の $f'(\frac{\pi}{4})$ を求めなさい。`,
  m`$\cos\dfrac{\pi}{4}=\dfrac1{\sqrt2}\ne0$ なので、正接の微分公式が使えます。`,
  {text:m`分母では余弦の値を二乗します。`,tex:m`f'(x)=\dfrac1{\cos^2x},\quad\cos^2\dfrac\pi4=\dfrac12`},
  m`$\dfrac12$ の逆数を取るので、$f'(\dfrac\pi4)=2$ です。`)
],[
 q(m`$\sin0$ と $\cos0$ は？`,m`$\sin0=0$、$\cos0=1$。`,m`単位円で角 $0$ に対応する点はどこですか。`,m`角 $0$ の点は右端の $(1,0)$。横座標が余弦、縦座標が正弦です。`),
 q(m`$\tan x$ が定義されない条件を $\cos x$ で表しなさい。`,m`$\cos x=0$`,m`$\tan x=\frac{\sin x}{\cos x}$ の分母を見ます。`,m`分母がゼロでは割れません。`)
],[
 q(m`$y=3\sin x-2\cos x$ を微分しなさい。`,m`$y'=3\cos x+2\sin x$`,m`$-2$ に $-\sin x$ を掛けます。`,m`$y'=3\cos x-2(-\sin x)$。`),
 q(m`$f(x)=2\tan x$ の $f'(0)$ は？`,m`$2$`,m`係数 $2$ を残し、$\cos0=1$ を代入します。`,m`$f'(x)=\frac{2}{\cos^2 x}$ より $f'(0)=2$。`)
],[
 q(m`$y=\sin x+x$ を微分しなさい。`,m`$y'=\cos x+1$`,m`$x$ の微分も書きます。`,m`$(\sin x)'=\cos x$、$x'=1$ を足します。`),
 withResult(q(m`$y=-\cos x$ を微分しなさい。`,m`$y'=\sin x$`,m`元の負号と公式の負号を区別します。`,m`余弦を微分すると、負号がもう一つ付きます。$y'=-(-\sin x)=\sin x$。`)),
 withResult(q(m`$y=4\cos x+5$ を微分しなさい。`,m`$y'=-4\sin x$`,m`係数の $4$ と足している $5$ は微分でどう扱いますか。`,m`$4$ は係数として残り、定数項 $5$ の微分は $0$。$y'=4(-\sin x)+0=-4\sin x$。`)),
 withResult(q(m`$y=\sin x-\cos x+x^2$ を微分しなさい。`,m`$y'=\cos x+\sin x+2x$`,m`三つの項を独立に微分します。`,m`$-\cos x$ の微分は $+\sin x$ です。$y'=\cos x-(-\sin x)+2x=\cos x+\sin x+2x$。`)),
 withResult(q(m`$y=\tan x-x$ を微分しなさい。`,m`$y'=\frac{1}{\cos^2 x}-1$（$\cos x\ne0$）。`,m`正接と一次式を別々に微分します。`,m`$\tan x$ を使えるのは $\cos x\ne0$ のときです。$y'=(\tan x)'-x'=\frac{1}{\cos^2 x}-1$。`)),
 q(m`$f(x)=\sin x$ の $f'(0)$ は？`,m`$1$`,m`微分係数を求めるので、導関数 $f'(x)=\cos x$ に $x=0$ を入れます。`,m`$f'(x)=\cos x$ より $f'(0)=1$。`),
 q(m`$f(x)=\cos x$ の $f'(-\frac{\pi}{6})$ を求めなさい。`,m`$\frac12$。`,m`求めるのは傾きです。微分してから角を代入します。`,m`$f'(x)=-\sin x$。$\sin(-\frac\pi6)=-\frac12$ なので、$f'(-\frac\pi6)=-(-\frac12)=\frac12$ です。`),
 q(m`$f(x)=\sin x+\cos x$ の $f'(\frac{\pi}{4})$ は？`,m`$0$`,m`導関数では二つの値が差になります。`,m`$f'(\frac{\pi}{4})=\cos (\frac{\pi}{4})-\sin (\frac{\pi}{4})=0$。`),
 q(m`$f(x)=\tan x$ の $f'(\frac{\pi}{2})$ を求められますか。`,m`求められません。元の関数がその点で未定義です。`,m`$\cos (\frac{\pi}{2})$ を確かめます。`,m`$\cos (\frac{\pi}{2})=0$ なので $\tan (\frac{\pi}{2})$ も微分係数も存在しません。`),
 q(m`$(\cos x)'=\sin x$ を正しく直しなさい。`,m`$(\cos x)'=-\sin x$`,m`加法定理の差商の符号を見ます。`,m`$\frac{[\cos (x+h)-\cos x]}{h}=\frac{\cos x(\cos h-1)}{h}-\frac{\sin x\sin h}{h}\to-\sin x$。`)
],[
 q(m`$y=-2\cos x+x$ を微分しなさい。`,m`$y'=2\sin x+1$`,m`$-2$ と余弦の微分の負号を掛けます。`,m`$y'=-2(-\sin x)+1$。`),
 q(m`$f(x)=2\sin x$ の $f'(\pi)$ は？`,m`$-2$`,m`$\cos\pi=-1$ を使います。`,m`$f'(\pi)=2\cos\pi=-2$。`),
 q(m`$y=3\tan x+2$ を微分しなさい。`,m`$y'=\frac{3}{\cos^2 x}$（$\cos x\ne0$）。`,m`$3$ は何に掛かっていますか。$2$ は $x$ で変化しますか。`,m`$y'=3\cdot\dfrac1{\cos^2 x}+0$ です。正接が定義される条件は $\cos x\ne0$ です。`),
 q(m`$f(x)=\cos x-\sin x$ の $f'(0)$ は？`,m`$-1$`,m`二つの項に負号が付きます。`,m`$f'(0)=-\sin0-\cos0=-1$。`)
],"m3-trigonometric-limits",trigonometricDerivativesCheck);

const exponentialLogDerivativesCheck=ex("指数か、底か",m`$y=x^2+2^x$ を微分しなさい。`,m`第一項は底が変数、第二項は指数が変数です。`,m`$(x^2)'=2x$、$(2^x)'=2^x\log2$。`,m`$y'=2x+2^x\log2$。`);
add("exponential-log-derivatives","指数・対数関数の微分","変数が指数にあるか、対数の真数にあるかを読み分けます。",[
 m`この章では $\log x$ は自然対数（底 $e$）です。$(e^x)'=e^x$、$(\log x)'=\frac{1}{x}$（$x>0$）が基本です。`,
 m`指数関数の差商は $\frac{[e^{x+h}-e^x]}{h}=\frac{e^x(e^h-1)}{h}$。$\lim_{h\to0}\frac{e^h-1}{h}=1$ より導関数も $e^x$ です。`,
 m`対数の差商では $u=\frac{h}{x}$ とおくと $\frac{[\log (x+h)-\log x]}{h}=\dfrac{1}{x}\dfrac{\log (1+u)}{u}\to\frac{1}{x}$ です（$x>0$、十分小さい $h$）。`,
 m`一般の底では $(a^x)'=a^x\log a$（$a>0$）、$(\log_a x)'=\frac{1}{x\log a}$（$a>0,\ a\ne1,\ x>0$）。後者は $\log_a x=\frac{\log x}{\log a}$ から分かります。前者は後で $a^x=e^{x\log a}$ を合成関数として微分しても確かめられます。`
],m`$x^a$ と $a^x$ は別の形です。対数の条件 $x>0$ を、導関数の見た目だけで広げません。`,[
 ex("変数は底か指数か",m`$y=x^2+2^x$ を微分しなさい。`,
  m`$x^2$ は底が変数です。指数の $2$ を前に出し、指数を $1$ 減らすと $(x^2)'=2x$ です。`,
  {text:m`$2^x$ は指数が変数です。底 $2$ の自然対数を掛けます。`,tex:m`(2^x)'=2^x\log 2`},
  m`二つの導関数を足すと、$y'=2x+2^x\log 2$ です。`),
 ex("対数の底をそろえる",m`$y=\log x+\log_2x$ を微分しなさい。`,
  {text:m`$x>0$ で底を $e$ にそろえます。`,tex:m`\log_2x=\dfrac{\log x}{\log2}=\dfrac1{\log2}\log x`},
  {text:m`$\dfrac1{\log2}$ は定数です。$\log x$ だけを微分します。`,tex:m`y'=\dfrac1x+\dfrac1{\log2}\cdot\dfrac1x`},
  m`したがって $y'=\dfrac1x+\dfrac1{x\log2}$ です（$x>0$）。`)
],[
 q(m`$e^0$ と $\log1$ は？`,m`$e^0=1$、$\log1=0$。`,m`指数と対数の対応を使います。`,m`$e^0=1$。$e$ を何乗すると $1$ かを表す $\log 1$ は $0$ です。`),
 q(m`$x>0$ とします。$\log_2x$ を自然対数で表しなさい。`,m`$\frac{\log x}{\log 2}$（$x>0$）。`,m`$y=\log_2 x$ と置いて指数の式に戻します。`,m`$2^y=x$ の両辺の自然対数を取ると $y\log 2=\log x$。$y$ を求めるために $\log 2$ で割ります。`)
],[
 q(m`$y=x^3+3^x$ を微分しなさい。`,m`$y'=3x^2+3^x\log3$`,m`変数の位置で分けます。`,m`$(x^3)'=3x^2$、$(3^x)'=3^x\log3$。`),
 q(m`$y=2\log x-\log_3x$ を微分しなさい。`,m`$y'=\frac{2}{x}-\frac{1}{x\log 3}$（$x>0$）。`,m`底の変換で $\log_3x=\frac1{\log3}\log x$。$\frac1{\log3}$ は定数として残します。`,m`$y'=\frac{2\cdot1}{x}-\frac{(\frac{1}{\log 3})\cdot1}{x}$。`)
],[
 q(m`$y=e^x+x^2$ を微分しなさい。`,m`$y'=e^x+2x$`,m`指数関数は同じ形で残ります。`,m`$(e^x)'=e^x$ と $(x^2)'=2x$ を足します。`),
 withResult(q(m`$y=3e^x-4$ を微分しなさい。`,m`$y'=3e^x$`,m`係数と定数項を区別します。`,m`係数 $3$ は残り、定数項 $-4$ の微分は $0$。$y'=3e^x-0=3e^x$。`)),
 q(m`$y=5^x$ を微分しなさい。`,m`$y'=5^x\log5$`,m`底が $e$ でないので対数の因子が付きます。`,m`$(a^x)'=a^x\log a$ に $a=5$ を入れます。`),
 q(m`$y=(\frac{1}{2})^x$ を微分しなさい。`,m`$y'=-(\frac{1}{2})^x\log 2$`,m`$\log (\frac{1}{2})=-\log 2$ です。`,m`$y'=(\frac{1}{2})^x\log (\frac{1}{2})$。`),
 q(m`$y=\log x-x$ を微分しなさい。`,m`$y'=\frac{1}{x}-1$（$x>0$）。`,m`対数と一次式を別々に微分します。`,m`$(\log x)'=\frac{1}{x}$、$x'=1$。`),
 q(m`$y=\log_{10}x$ を微分しなさい。`,m`$y'=\frac{1}{x\log 10}$（$x>0$）。`,m`定数 $\frac{1}{\log 10}$ を外に出します。`,m`$y=(\frac{1}{\log 10})\log x$ より $y'=\frac{\frac{1}{\log 10}}{x}$。`),
 q(m`$f(x)=e^x$ の $f'(-1)$ を求めなさい。`,m`$\frac1e$。`,m`自然指数関数を微分するとどうなりますか。`,m`$f'(x)=e^x$ に $x=-1$ を入れると、$f'(-1)=e^{-1}=\frac1e$ です。`),
 q(m`$f(x)=\log x$ の $f'(2)$ は？`,m`$\frac{1}{2}$`,m`微分係数なので、導関数 $f'(x)=\frac1x$ に $x=2$ を代入します。`,m`$f'(2)=\frac{1}{2}$。`),
 q(m`$(\log x)'=\frac{1}{x}$ より $f(x)=\log x$ の $f'(-1)=-1$ としてよいですか。`,m`できません。元の関数がその点で実数として未定義です。`,m`対数の真数条件を見ます。`,m`適用範囲は $x>0$ であり $-1$ は範囲外です。`),
 q(m`$y=e^x+2\log x-\frac{1}{x}$ を微分しなさい。`,m`$y'=e^x+\frac{2}{x}+\frac{1}{x^2}$（$x>0$）。`,m`最後の項を $-x^{-1}$ と見ます。`,m`$y'=e^x+2(\frac{1}{x})-(-x^{-2})$。`)
],[
 q(m`$y=4^x+x^4$ を微分しなさい。`,m`$y'=4^x\log4+4x^3$`,m`変数の位置が異なります。`,m`指数関数は $\log4$ を掛け、累乗は指数を一つ下げます。`),
 q(m`$y=2e^x-\log x$ を微分しなさい。`,m`$y'=2e^x-\frac{1}{x}$（$x>0$）。`,m`対数の前の負号を残します。`,m`$y'=2(e^x)'-(\log x)'$。`),
 q(m`$y=\log_5x$ を微分しなさい。`,m`$y'=\frac{1}{x\log 5}$（$x>0$）。`,m`底を $e$ に変換します。`,m`$y=\frac{\log x}{\log 5}$ より $y'=\frac{\frac{1}{x}}{\log 5}$。`),
 q(m`$f(x)=3\log x$ の $f'(3)$ は？`,m`$1$`,m`先に $f'(x)=\frac{3}{x}$ を作ります。`,m`$f'(3)=\frac{3}{3}=1$。`)
],"m3-exponential-log-limits",exponentialLogDerivativesCheck);

add("product-derivative","積の微分","二つの因子がそれぞれ変わるため、積の導関数には二つの項が現れます。",[
 m`$u(x)$ と $v(x)$ がともに微分可能なら $(uv)'=u'v+uv'$。一方を微分して他方を残す項を、両方の側から作ります。$(uv)'=u'v'$ ではありません。`,
 m`理由は積の増加量を $u(x+h)v(x+h)-u(x)v(x)=[u(x+h)-u(x)]v(x+h)+u(x)[v(x+h)-v(x)]$ と分けられるからです。`,
 m`$h$ で割って極限を取ると $u'v+uv'$。微分可能な $v$ は連続なので $v(x+h)\to v(x)$ です。二つの因子の変化を足し合わせる必要があります。`
],m`積の形を見つけたら、まず二つの項を書く。共通因子をくくるのはその後です。`,[
 ex("一方が減る積",m`$y=(2-x)e^x$ を微分しなさい。`,
  m`$u=2-x$、$v=e^x$ と置きます。$u'=-1$、$v'=e^x$ です。`,
  {text:m`一方だけを微分した二つの項を足します。負号は $u$ を微分した項に付きます。`,tex:m`y'=-e^x+(2-x)e^x`,transfer:{"source": "u'v=\\textcolor{#176c82}{-e^x},\\quad uv'=\\textcolor{#936114}{(2-x)e^x}", "target": "y'=\\textcolor{#176c82}{-e^x}+\\textcolor{#936114}{(2-x)e^x}", "parts": [{"tex": "-e^x", "color": "#176c82"}, {"tex": "(2-x)e^x", "color": "#936114"}], "template": "y'=\\textcolor{#176c82}{u'v}+\\textcolor{#936114}{uv'}"}},
  m`共通の $e^x$ をくくると、$y'=(1-x)e^x$ です。`),
 ex("対数を含む積",m`$y=x^2\log x$ を微分しなさい。`,
  m`$x>0$ です。$u=x^2$、$v=\log x$ と置くと、$u'=2x$、$v'=\dfrac1x$ です。`,
  {text:m`微分していない方の因子を残します。`,tex:m`y'=2x\log x+x^2\cdot\dfrac1x`,transfer:{"source": "u'v=\\textcolor{#176c82}{2x\\log x},\\quad uv'=\\textcolor{#936114}{x^2\\cdot\\dfrac1x}", "target": "y'=\\textcolor{#176c82}{2x\\log x}+\\textcolor{#936114}{x^2\\cdot\\dfrac1x}", "parts": [{"tex": "2x\\log x", "color": "#176c82"}, {"tex": "x^2\\cdot\\dfrac1x", "color": "#936114"}], "template": "y'=\\textcolor{#176c82}{u'v}+\\textcolor{#936114}{uv'}"}},
  m`$x^2\cdot\dfrac1x=x$ なので、$y'=2x\log x+x$ です（$x>0$）。`)
],[
 q(m`$y=x\sin x$ の二つの因子と、それぞれの導関数を答えなさい。`,m`因子 $x,\sin x$、導関数 $1,\cos x$。`,m`積を作っている二つの式を別々に微分します。`,m`$x'=1$、$(\sin x)'=\cos x$。`),
 q(m`$x^2\cdot(\frac{1}{x})$ を整理しなさい。`,m`$x$（$x\ne0$）。`,m`共通の因子 $x$ を約分します。`,m`$\frac{x^2}{x}=x$。元の分母の条件は残ります。`)
],[
 withResult(q(m`$y=2xe^x$ を微分しなさい。`,m`$y'=2e^x(1+x)$`,m`積の微分では、微分しない方の因子はそのまま残します。`,m`$2x$ と $e^x$ を一方ずつ微分し、二つの項を足します。$y'=2e^x+2xe^x=2e^x(1+x)$。`)),
 q(m`$y=x\log x$ を微分しなさい。`,m`$y'=\log x+1$（$x>0$）。`,m`$x$ を微分する項と対数を微分する項を作ります。`,m`$y'=1\cdot\log x+\frac{x\cdot1}{x}=\log x+1$。`)
],[
 q(m`$y=x\sin x$ を微分しなさい。`,m`$y'=\sin x+x\cos x$`,m`一方を微分したらもう一方はそのままです。`,m`$y'=1\cdot\sin x+x\cdot\cos x$。`),
 q(m`$y=x^2\cos x$ を微分しなさい。`,m`$y'=2x\cos x-x^2\sin x$`,m`余弦を微分した項の符号を確認します。`,m`$y'=2x\cos x+x^2(-\sin x)$。`),
 withResult(q(m`$y=(x+1)e^x$ を微分しなさい。`,m`$y'=e^x(x+2)$`,m`$x+1$ の導関数は $1$ です。`,m`$(x+1)'=1$ なので、$y'=e^x+(x+1)e^x=e^x(x+2)$。`)),
 q(m`$y=\sin x\cos x$ を微分しなさい。`,m`$y'=\cos^2x-\sin^2x$`,m`二つの三角関数を一方ずつ微分します。`,m`$y'=\cos x\cos x+\sin x(-\sin x)$。`),
 q(m`$y=e^x\log x$ を微分しなさい。`,m`$y'=e^x\log x+\frac{e^x}{x}$（$x>0$）。`,m`指数関数と対数関数の積です。`,m`$y'=e^x\log x+e^x(\frac{1}{x})$。`),
 q(m`$y=\sqrt{x}\log x$ を微分しなさい。`,m`$y'=\frac{\log x+2}{2\sqrt{x}}$（$x>0$）。`,m`積の二つの因子をそれぞれ微分します。根号は分数の指数で表せます。`,m`$y'=\frac{\log x}{2\sqrt{x}}+\frac{\sqrt{x}}{x}=\frac{\log x}{2\sqrt{x}}+\frac{1}{\sqrt{x}}$。`),
 q(m`$y=x^2e^x$ を微分しなさい。`,m`$y'=e^x(x^2+2x)$`,m`共通因子 $e^x$ をくくれます。`,m`$y'=2xe^x+x^2e^x$。`),
 q(m`$f(x)=x\cos x$ の $f'(0)$ は？`,m`$1$`,m`代入する前に積を微分します。`,m`$f'(x)=\cos x-x\sin x$ より $f'(0)=1$。`),
 q(m`$(xe^x)'=e^x$ は正しいですか。正しく直しなさい。`,m`誤り。$(xe^x)'=e^x+xe^x$。`,m`$e^x$ の変化に対応する項があるか確かめます。`,m`$x$ を残して $e^x$ を微分する $xe^x$ も必要です。`),
 q(m`$y=3x\sin x$ を微分しなさい。`,m`$y'=3\sin x+3x\cos x$`,m`定数 $3$ は全体の外に残せます。`,m`$y'=3(1\cdot\sin x+x\cos x)$。`)
],[
 q(m`$y=x^2\sin x$ を微分しなさい。`,m`$y'=2x\sin x+x^2\cos x$`,m`$x^2$ の変化と正弦の変化を分けます。`,m`$y'=(x^2)'\sin x+x^2(\sin x)'$。`),
 withResult(q(m`$y=(x-1)e^x$ を微分しなさい。`,m`$y'=xe^x$`,m`先に $x-1$、次に $e^x$ だけを微分した項を作ります。`,m`二つの項に共通する $e^x$ をくくります。$y'=e^x+(x-1)e^x=xe^x$。`)),
 q(m`$y=2x\log x$ を微分しなさい。`,m`$y'=2\log x+2$（$x>0$）。`,m`定数 $2$ を残します。`,m`$y'=2(\log x+\frac{x}{x})=2\log x+2$。`),
 q(m`$f(x)=xe^x$ の $f'(0)$ は？`,m`$1$`,m`先に積の微分で $f'$ を求めます。`,m`$f'(x)=e^x+xe^x$ より $f'(0)=1$。`)
],"m3-exponential-log-derivatives",
 ex("二つの項を足す",m`$y=(x+2)e^x$ を微分しなさい。`,
 m`積の公式に $u=x+2,v=e^x$ と $u'=1,v'=e^x$ を当てはめます。`,
 m`$y'=1\cdot e^x+(x+2)e^x$。`,m`$y'=(x+3)e^x$ です。`));

add("quotient-derivative","商の微分","商と分母の積が分子に等しいことから、商の微分の引き算が決まります。",[
 m`微分可能な $u,v$ に対し、$v\ne0$ の範囲で $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$。分子を微分した項から、分母を微分した項を引きます。`,
 m`$y=\frac{u}{v}$ とおけば $u=yv$。積の微分で $u'=y'v+yv'$ となり、$y'$ について解くと $y'=\frac{u'-yv'}{v}=\frac{u'v-uv'}{v^2}$ です。商が微分可能であること自体は差商を通分して確かめられます。`,
 m`引く項全体に括弧を付けましょう。分子を整理してから約分し、元の分母がゼロになる値は最後まで除きます。`
],m`分母は二乗。分子は「分子を微分 × 分母 − 分子 × 分母を微分」。`,[
 ex("分子と分母を入れ替えると",m`$y=\dfrac{x+1}{x}$ を微分しなさい。`,
  m`分母から $x\ne0$ です。分子を $u=x+1$、分母を $v=x$ とすると、$u'=v'=1$ です。`,
  {text:m`$u$ を微分した項から、$v$ を微分した項を引きます。`,tex:m`y'=\dfrac{x-(x+1)}{x^2}`,transfer:{"source": "u'v=\\textcolor{#176c82}{x},\\quad uv'=\\textcolor{#936114}{x+1}", "target": "y'=\\dfrac{\\textcolor{#176c82}{x}-(\\textcolor{#936114}{x+1})}{x^2}", "parts": [{"tex": "x", "color": "#176c82"}, {"tex": "x+1", "color": "#936114"}], "template": "y'=\\dfrac{\\textcolor{#176c82}{u'v}-(\\textcolor{#936114}{uv'})}{x^2}"}},
  m`分子は $x-(x+1)=-1$。したがって $y'=-\dfrac1{x^2}$ です（$x\ne0$）。`),
 ex("正接の公式を確かめる",m`商の公式で $y=\tan x=\dfrac{\sin x}{\cos x}$ を微分しなさい。`,
  m`$\cos x\ne0$ とします。$u=\sin x$、$v=\cos x$ なら、$u'=\cos x$、$v'=-\sin x$ です。`,
  {text:m`$v'$ に負号があります。$uv'$ 全体を括弧に入れて引きます。`,tex:m`y'=\dfrac{\cos^2x-(-\sin^2x)}{\cos^2x}`,transfer:{"source": "u'v=\\textcolor{#176c82}{\\cos^2x},\\quad uv'=\\textcolor{#936114}{-\\sin^2x}", "target": "y'=\\dfrac{\\textcolor{#176c82}{\\cos^2x}-(\\textcolor{#936114}{-\\sin^2x})}{\\cos^2x}", "parts": [{"tex": "\\cos^2x", "color": "#176c82"}, {"tex": "-\\sin^2x", "color": "#936114"}], "template": "y'=\\dfrac{\\textcolor{#176c82}{u'v}-(\\textcolor{#936114}{uv'})}{\\cos^2x}"}},
  {text:m`分子では負号が重なり、$\cos^2x+\sin^2x=1$ になります。`,tex:m`y'=\dfrac1{\cos^2x}\quad(\cos x\ne0)`})
],[
 q(m`$y=\frac{x^2+1}{x-1}$ の分子・分母と、それぞれの導関数を答えなさい。`,m`分子 $x^2+1$ は $2x$、分母 $x-1$ は $1$。`,m`分子 $x^2+1$ と分母 $x-1$ を、それぞれ項ごとに微分します。`,m`定数項はそれぞれゼロになります。`),
 q(m`$x+1-(x-1)$ を整理しなさい。`,m`$2$`,m`括弧内の両項の符号を変えます。`,m`$x+1-x+1=2$。`)
],[
 q(m`$y=\frac{x}{x-1}$ を微分しなさい。`,m`$y'=-\frac{1}{(x-1)^2}$（$x\ne1$）。`,m`商の公式で $u=x,v=x-1$、$u'=v'=1$ と対応させます。`,m`$y'=\frac{[1(x-1)-x\cdot1]}{(x-1)^2}$。`),
 q(m`$y=\frac{1}{\cos x}$ を微分しなさい。`,m`$y'=\frac{\sin x}{\cos^2 x}$（$\cos x\ne0$）。`,m`分子の定数の微分はゼロです。`,m`$y'=\frac{[0\cdot\cos x-1(-\sin x)]}{\cos^2 x}$。`)
],[
 q(m`$y=\frac{1}{x}$ を商の公式で微分しなさい。`,m`$y'=-\frac{1}{x^2}$（$x\ne0$）。`,m`分子 $1$ の微分はゼロです。`,m`$y'=\frac{0\cdot x-1\cdot1}{x^2}$。`),
 q(m`$y=\frac{x+1}{x-1}$ を微分しなさい。`,m`$y'=-\frac{2}{(x-1)^2}$（$x\ne1$）。`,m`分子で $(x+1)$ 全体を引きます。`,m`$y'=\frac{[x-1-(x+1)]}{(x-1)^2}$。`),
 q(m`$y=\frac{x^2}{x+1}$ を微分しなさい。`,m`$y'=\frac{x(x+2)}{(x+1)^2}$（$x\ne-1$）。`,m`商の公式に $u=x^2,v=x+1,u'=2x,v'=1$ を当てはめます。`,m`$y'=\frac{[2x(x+1)-x^2]}{(x+1)^2}=\frac{x^2+2x}{(x+1)^2}$。`),
 q(m`$y=\frac{\sin x}{x}$ を微分しなさい。`,m`$y'=\frac{x\cos x-\sin x}{x^2}$（$x\ne0$）。`,m`分子を微分する項が先です。`,m`$y'=\frac{[\cos x\cdot x-\sin x\cdot1]}{x^2}$。`),
 q(m`$y=\frac{e^x}{x}$ を微分しなさい。`,m`$y'=\frac{e^x(x-1)}{x^2}$（$x\ne0$）。`,m`$e^x$ の導関数も $e^x$ です。`,m`$y'=\frac{xe^x-e^x}{x^2}$。`),
 q(m`$y=\frac{\log x}{x}$ を微分しなさい。`,m`$y'=\frac{1-\log x}{x^2}$（$x>0$）。`,m`商の公式で $u=\log x,v=x$。分子は $u'v-uv'=\frac1x\cdot x-\log x\cdot1$ です。`,m`$y'=\frac{[(\frac{1}{x})x-\log x]}{x^2}$。対数の条件も残します。`),
 q(m`$y=\frac{x}{x^2+1}$ を微分しなさい。`,m`$y'=\frac{1-x^2}{(x^2+1)^2}$`,m`分母の導関数は $2x$ です。`,m`$y'=\frac{[x^2+1-x(2x)]}{(x^2+1)^2}$。分母は常に正です。`),
 q(m`$y=\frac{x^2-1}{x-1}$ を微分し、条件も答えなさい。`,m`$y'=1$（$x\ne1$）。`,m`約分しても元の分母の条件は残ります。`,m`$y=x+1$（$x\ne1$）より $y'=1$。$x=1$ では元の関数が未定義です。`),
 q(m`$f(x)=\frac{x}{x+1}$ の $f'(1)$ は？`,m`$\frac{1}{4}$`,m`$f'(x)=\frac{1}{(x+1)^2}$ に代入します。`,m`$f'(1)=\frac{1}{(1+1)^2}=\frac{1}{4}$。`),
 q(m`$(\frac{u}{v})'=\frac{u'}{v'}$ は正しいですか。$u=x,\ v=x+1$ で確かめなさい。`,m`正しくありません。実際は $\frac{1}{(x+1)^2}$。`,m`商の公式と、提案された式を比べます。`,m`$\frac{u'}{v'}=1$ ですが、商の公式は $\frac{[x+1-x]}{(x+1)^2}$。例えば $x=1$ で値が異なります。`)
],[
 q(m`$y=\frac{x-1}{x+1}$ を微分しなさい。`,m`$y'=\frac{2}{(x+1)^2}$（$x\ne-1$）。`,m`引く括弧の負号に注意します。`,m`$y'=\frac{[x+1-(x-1)]}{(x+1)^2}$。`),
 q(m`$y=\frac{\cos x}{x}$ を微分しなさい。`,m`$y'=\frac{-x\sin x-\cos x}{x^2}$（$x\ne0$）。`,m`余弦の微分の負号を残します。`,m`$y'=\frac{[(-\sin x)x-\cos x]}{x^2}$。`),
 q(m`$y=\frac{2\log x}{x}$ を微分しなさい。`,m`$y'=\frac{2(1-\log x)}{x^2}$（$x>0$）。`,m`定数 $2$ を外に残します。`,m`$y'=\frac{2[(\frac{1}{x})x-\log x]}{x^2}$。`),
 q(m`$y=\frac{x^2-4}{x-2}$ を微分し、条件も答えなさい。`,m`$y'=1$（$x\ne2$）。`,m`因数分解してから約分します。`,m`$y=x+2$ は $x\ne2$ で元の式と同じ。したがってその範囲で $y'=1$。`)
],"m3-product-derivative",
 ex("引く順序を固定する",m`$y=\frac{x}{x+1}$ を微分しなさい。`,m`商の公式 $y'=\frac{u'v-uv'}{v^2}$ に、$u=x,v=x+1,u'=v'=1$ を当てはめます。`,m`$y'=\dfrac{1(x+1)-x\cdot1}{(x+1)^2}=\dfrac{x+1-x}{(x+1)^2}$。`,m`$y'=\frac{1}{(x+1)^2}$（$x\ne-1$）。`));

add("chain-rule","合成関数の微分","入力の変化を内側、外側の順に伝えるので、二つの変化率を掛けます。",[
 m`$y=(2x+1)^3$ は、$x$ をまず $u=2x+1$ に変え、次に $y=u^3$ に変える関数です。内側の式全体を一つの入力として見ます。`,
 m`合成関数の微分は $\dfrac{dy}{dx}=\dfrac{dy}{du}\dfrac{du}{dx}$。外側 $y=u^3$ の導関数 $\frac{dy}{du}=3u^2$ と、内側 $u=2x+1$ の導関数 $\frac{du}{dx}=2$ を、公式の二つの因子に当てはめます。`,
 m`一般に $y=f(g(x))$ なら $y'=f'(g(x))g'(x)$。内側と外側が対応する点で微分可能なことが条件です。小さな変化では $\Delta u$ はおよそ $g'(x)\Delta x$、$\Delta y$ はおよそ $f'(u)\Delta u$ なので、二つの変化率が掛かると見られます。この見方は近似で、$\Delta u=0$ の場合も微分公式は成り立ちます。`
],m`外側の導関数 $\frac{dy}{du}$ と内側の導関数 $\frac{du}{dx}$ を掛け、$u$ を元の式に戻します。`,[
 ex("内側の変化率が負のとき",m`$y=(1-2x)^3$ を微分しなさい。`,
  m`$u=1-2x$ と置くと $y=u^3$。$x$ が増えると $u$ は減るので、内側の変化率は負です。`,
  {text:m`外側は $u$ で、内側は $x$ で微分し、二つの変化率を掛けます。`,tex:m`\dfrac{dy}{dx}=3u^2\cdot(-2)`,transfer:{"source": "\\dfrac{dy}{du}=\\textcolor{#176c82}{3u^2},\\quad \\dfrac{du}{dx}=\\textcolor{#936114}{-2}", "target": "\\dfrac{dy}{dx}=\\textcolor{#176c82}{3u^2}\\cdot(\\textcolor{#936114}{-2})", "parts": [{"tex": "3u^2", "color": "#176c82"}, {"tex": "-2", "color": "#936114"}], "template": "\\dfrac{dy}{dx}=\\textcolor{#176c82}{\\dfrac{dy}{du}}\\cdot(\\textcolor{#936114}{\\dfrac{du}{dx}})"}},
  m`$u=1-2x$ を戻すと、$y'=-6(1-2x)^2$ です。`),
 ex("内側が二次式の場合",m`$y=(x^2+1)^3$ を微分しなさい。`,
  m`最後の操作は三乗です。三乗する前の式を $u=x^2+1$ と置くと、$y=u^3$ です。`,
  {text:m`外側の微分は $3u^2$。内側は $x^2+1$ なので、掛ける変化率は $2x$ です。`,tex:m`\dfrac{dy}{dx}=3u^2\cdot2x`,transfer:{"source": "\\dfrac{dy}{du}=\\textcolor{#176c82}{3u^2},\\quad \\dfrac{du}{dx}=\\textcolor{#936114}{2x}", "target": "\\dfrac{dy}{dx}=\\textcolor{#176c82}{3u^2}\\cdot\\textcolor{#936114}{2x}", "parts": [{"tex": "3u^2", "color": "#176c82"}, {"tex": "2x", "color": "#936114"}], "template": "\\dfrac{dy}{dx}=\\textcolor{#176c82}{\\dfrac{dy}{du}}\\cdot\\textcolor{#936114}{\\dfrac{du}{dx}}"}},
  {text:m`$u=x^2+1$ を戻します。`,tex:m`y'=3(x^2+1)^2\cdot2x=6x(x^2+1)^2`})
],[
 withResult(q(m`$(3x-1)^4$ の内側の式と外側の操作は？`,m`内側 $3x-1$、外側は四乗。`,m`最後に行う計算を見ます。`,m`$u=3x-1$ と置くと $u^4$。内側は $3x-1$、外側は四乗です。`)),
 q(m`$u=x^2-2x$ の $\frac{du}{dx}$ は？`,m`$2x-2$`,m`内側だけを項ごとに微分します。`,m`$(x^2-2x)'=2x-2$。`)
],[
 withResult(q(m`$y=(3x-1)^4$ を微分しなさい。`,m`$y'=12(3x-1)^3$`,m`最後の操作は四乗です。かっこの中を $u$ と置きます。`,m`$u=3x-1$ と置くと $y=u^4$。$\frac{dy}{du}=4u^3$ と $\frac{du}{dx}=3$ を掛けます。$y'=4(3x-1)^3\cdot3=12(3x-1)^3$。`)),
 withResult(q(m`$y=(x^2-1)^3$ を微分しなさい。`,m`$y'=6x(x^2-1)^2$`,m`三乗する前の式を $u$ として、二つの変化率を考えます。`,m`$u=x^2-1$ と置くと $y=u^3$。$3u^2$ に内側の微分 $2x$ を掛けて、$y'=3(x^2-1)^2\cdot2x=6x(x^2-1)^2$。`))
],[
 withResult(q(m`$y=(1-x)^3$ を微分しなさい。`,m`$y'=-3(1-x)^2$`,m`内側の微分は $-1$ です。`,m`三乗を微分するとき、内側は $1-x$ のままです。最後に $(1-x)'=-1$ を掛けて、$y'=3(1-x)^2\cdot(-1)=-3(1-x)^2$。`)),
 withResult(q(m`$y=(x^2+x)^2$ を微分しなさい。`,m`$y'=2(x^2+x)(2x+1)$`,m`内側全体の微分を掛けます。`,m`$u=x^2+x$ と置くと $y=u^2$。$u'=2x+1$ なので、$y'=2u(2x+1)=2(x^2+x)(2x+1)$。`)),
 withResult(q(m`$y=\sqrt{2x+1}$ を微分しなさい。`,m`$y'=\frac{1}{\sqrt{2x+1}}$（$x>-\frac{1}{2}$）。`,m`外側は平方根、内側の微分は $2$ です。`,m`$2x+1>0$ では内側の微分 $2$ を掛けて、$y'=\dfrac1{2\sqrt{2x+1}}\cdot2=\frac{1}{\sqrt{2x+1}}$（$x>-\frac{1}{2}$）。`),{title:"",text:m`定義域は $x\ge-\frac{1}{2}$。左端では右からの差商 $\frac{\sqrt{2h}}{h}$ が $h\to0+$ で発散し、有限の傾きはありません。`}),
 withResult(q(m`$y=\frac{1}{3x+1}$ を微分しなさい。`,m`$y'=-\frac{3}{(3x+1)^2}$（$x\ne-\frac{1}{3}$）。`,m`$(3x+1)^{-1}$ と見ます。`,m`$3x+1\ne0$ が必要です。逆数を $-1$ 乗と見て、$y'=-(3x+1)^{-2}\cdot3=-\frac{3}{(3x+1)^2}$（$x\ne-\frac{1}{3}$）。`)),
 withResult(q(m`$y=(x^3+1)^2$ を微分しなさい。`,m`$y'=6x^2(x^3+1)$`,m`外側は二乗、内側は三次式です。`,m`二乗を微分し、内側の微分 $3x^2$ を掛けます。$y'=2(x^3+1)\cdot3x^2=6x^2(x^3+1)$。`)),
 withResult(q(m`$y=\sqrt{x^2+1}$ を微分しなさい。`,m`$y'=\frac{x}{\sqrt{x^2+1}}$`,m`平方根を微分した後、内側 $x^2+1$ の変化率を掛けます。`,m`$x^2+1>0$ なので、すべての実数で平方根の微分が使えます。$y'=\dfrac1{2\sqrt{x^2+1}}\cdot2x=\frac{x}{\sqrt{x^2+1}}$。`)),
 withResult(q(m`$y=\frac{1}{x^2+1}$ を微分しなさい。`,m`$y'=-\frac{2x}{(x^2+1)^2}$`,m`外側は逆数です。`,m`分母は常に正です。逆数を $-1$ 乗と見て、$y'=-(x^2+1)^{-2}\cdot2x=-\frac{2x}{(x^2+1)^2}$。`)),
 q(m`$f(x)=(3-2x)^4$ の $f'(1)$ を求めなさい。`,m`$-8$。`,m`内側の変化率の符号を確かめます。`,m`内側の微分は $-2$。$f'(x)=4(3-2x)^3\cdot(-2)$ なので、$f'(1)=4\cdot1^3\cdot(-2)=-8$ です。`),
 withResult(q(m`$((x^2+1)^3)'=3(2x)^2$ を正しく直しなさい。`,m`$6x(x^2+1)^2$`,m`外側を微分した段階では内側はそのままです。`,m`三乗の微分では $x^2+1$ をそのまま残します。内側の微分 $2x$ は別に掛けるので、$3(x^2+1)^2\cdot2x=6x(x^2+1)^2$ です。`)),
 withResult(q(m`$y=(2-x)^{-2}$ を微分しなさい。`,m`$y'=\frac{2}{(2-x)^3}$（$x\ne2$）。`,m`指数の負号と内側の微分の負号を掛けます。`,m`指数の $-2$ と内側の微分 $-1$ を掛けると、係数は $2$ です。$y'=(-2)(2-x)^{-3}\cdot(-1)=\frac{2}{(2-x)^3}$（$x\ne2$）。`))
],[
 withResult(q(m`$y=(2-x)^4$ を微分しなさい。`,m`$y'=-4(2-x)^3$`,m`内側の微分は負です。`,m`内側の微分は $-1$。$y'=4(2-x)^3\cdot(-1)=-4(2-x)^3$。`)),
 withResult(q(m`$y=(x^2+2)^2$ を微分しなさい。`,m`$y'=4x(x^2+2)$`,m`二乗の微分に内側の微分を掛けます。`,m`二乗を微分し、内側の微分 $2x$ を掛けます。$y'=2(x^2+2)\cdot2x=4x(x^2+2)$。`)),
 withResult(q(m`$y=\sqrt{3x+1}$ を微分しなさい。`,m`$y'=\frac{3}{2\sqrt{3x+1}}$（$x>-\frac{1}{3}$）。`,m`内側の微分は $3$ です。`,m`$3x+1>0$ では内側の微分 $3$ を掛けて、$y'=\frac{1}{2\sqrt{3x+1}}\cdot3=\frac{3}{2\sqrt{3x+1}}$（$x>-\frac{1}{3}$）。`),{title:"",text:m`定義域は $x\ge-\frac13$。左端の右差商 $\frac{\sqrt{3h}}h$ は $h\to0+$ で発散します。`}),
 withResult(q(m`$y=\frac{1}{x^2+2}$ を微分しなさい。`,m`$y'=-\frac{2x}{(x^2+2)^2}$`,m`逆数を外側と見ます。`,m`$x^2+2$ は常に正です。逆数の微分に $2x$ を掛けて、$y'=-(x^2+2)^{-2}\cdot2x=-\frac{2x}{(x^2+2)^2}$。`))
],"m3-quotient-derivative",
 ex("内側の倍率を掛ける",m`$y=(2x+1)^3$ を微分しなさい。`,m`連鎖律 $\frac{dy}{dx}=\frac{dy}{du}\frac{du}{dx}$ の二つの因子を、$y=u^3$ と $u=2x+1$ から求めます。`,m`$\frac{dy}{du}=3u^2$、$\frac{du}{dx}=2$。公式に当てはめると $\frac{dy}{dx}=3u^2\cdot2=3(2x+1)^2\cdot2$。`,m`$y'=6(2x+1)^2$。`));

const chainRuleFunctionsCheck=ex("指数の内側を微分する",m`$y=e^{x^2}$ を微分しなさい。`,m`$u=x^2,y=e^u$ とすると、連鎖律の二因子は $\frac{dy}{du}=e^u$ と $\frac{du}{dx}=2x$ です。`,m`$\frac{dy}{dx}=\frac{dy}{du}\frac{du}{dx}=e^u\cdot2x=e^{x^2}\cdot2x$。`,m`$y'=2xe^{x^2}$。`);
add("chain-rule-functions","三角・指数・対数の合成","内側の式に名前を付けると、どの関数を何で微分するかが見えます。",[
 m`$\sin(2x)$ は、内側 $2x$ の正弦です。外側の微分は $\cos(2x)$、内側の微分は $2$ なので、導関数は $2\cos(2x)$ です。`,
 m`内側の $g$ が微分可能なら $(e^{g(x)})'=e^{g(x)}g'(x)$。$g(x)>0$ なら $(\log g(x))'=\frac{g'(x)}{g(x)}$。外側の公式を使ってから内側の微分を掛ける手順は同じです。`,
 m`$\sin^2x$ は $(\sin x)^2$ の略であり、$\sin(x^2)$ とは違います。前者の外側は二乗、後者の外側は正弦です。`
],m`最後に行う操作が外側の関数です。$(\sin^2 x)'=2\sin x\cos x$、$\{\sin(x^2)\}'=2x\cos(x^2)$ と、掛ける内側の微分が変わります。`,[
 ex("指数の内側を微分する",m`$y=e^{x^2}$ を微分しなさい。`,
  m`指数を $u=x^2$ と置くと、外側は指数関数 $y=e^u$ です。`,
  {text:m`$e^u$ を $u$ で微分すると $e^u$ です。これに、指数の変化率を掛けます。`,tex:m`\dfrac{dy}{dx}=e^u\cdot2x`,transfer:{"source": "\\dfrac{dy}{du}=\\textcolor{#176c82}{e^u},\\quad \\dfrac{du}{dx}=\\textcolor{#936114}{2x}", "target": "\\dfrac{dy}{dx}=\\textcolor{#176c82}{e^u}\\cdot\\textcolor{#936114}{2x}", "parts": [{"tex": "e^u", "color": "#176c82"}, {"tex": "2x", "color": "#936114"}], "template": "\\dfrac{dy}{dx}=\\textcolor{#176c82}{\\dfrac{dy}{du}}\\cdot\\textcolor{#936114}{\\dfrac{du}{dx}}"}},
  {text:m`$u=x^2$ を戻します。`,tex:m`y'=e^{x^2}\cdot2x=2xe^{x^2}`}),
 ex("どこまでが正弦の中か",m`$y=\sin^2(2x)$ と $z=\sin(2x^2)$ を微分しなさい。`,m`$y$ は $\sin(2x)$ を最後に二乗します。$z$ は $2x^2$ の正弦を取るのが最後です。`,m`$y'=2\sin(2x)\cdot\cos(2x)\cdot2$。$z'=\cos(2x^2)\cdot4x$。`,m`$y'=4\sin(2x)\cos(2x)$、$z'=4x\cos(2x^2)$。後者の $x$ は $2x^2$ を微分したときに出てきます。`)
],[
 withResult(q(m`$\log(x^2+1)$ の内側と外側は？`,m`内側 $x^2+1$、外側は自然対数。`,m`最後に何を計算するかを見ます。`,m`$u=x^2+1$ と置くと $\log u$。内側は $x^2+1$、外側は自然対数です。`)),
 withResult(q(m`$\cos^2x$ を括弧を使って書きなさい。`,m`$(\cos x)^2$`,m`指数 $2$ の位置を $\cos(x^2)$ と比べます。`,m`$\cos^2 x$ は余弦の値を二乗する記号なので、$(\cos x)^2$ です。`))
],[
 withResult(q(m`$y=e^{3x}$ を微分しなさい。`,m`$y'=3e^{3x}$`,m`内側 $3x$ の微分を掛けます。`,m`$u=3x$ と置くと $y=e^u$。$e^u$ に $u'=3$ を掛けて、$y'=e^{3x}\cdot3=3e^{3x}$。`)),
 withResult(q(m`$y=\cos^2x$ を微分しなさい。`,m`$y'=-2\cos x\sin x$`,m`先に括弧を使い、何を二乗しているかを示します。`,m`$\cos^2x=(\cos x)^2$ なので、外側は二乗、内側は余弦です。$y'=2\cos x\cdot(-\sin x)=-2\cos x\sin x$。`))
],[
 withResult(q(m`$y=\sin(3x-1)$ を微分しなさい。`,m`$y'=3\cos(3x-1)$。`,m`正弦に入る角全体を一つの関数と見ます。`,m`$u=3x-1$ と置くと $u'=3$。角を保ったまま、$y'=\cos(3x-1)\cdot3=3\cos(3x-1)$ です。`)),
 withResult(q(m`$y=\cos(1-x)$ を微分しなさい。`,m`$y'=\sin(1-x)$`,m`余弦の微分と内側の微分はどちらも負号をもちます。`,m`余弦の微分と内側の微分で負号が二つ付きます。$y'=-\sin(1-x)\cdot(-1)=\sin(1-x)$。`)),
 withResult(q(m`$y=\tan(2x)$ を微分しなさい。`,m`$y'=\frac{2}{\cos^2 (2x)}$（$\cos(2x)\ne0$）。`,m`正接の公式に内側の微分 $2$ を掛けます。`,m`$\cos(2x)\ne0$ のとき、正接の微分に角の変化率を掛けて、$y'=\frac{1}{\cos^2(2x)}\cdot2=\frac{2}{\cos^2(2x)}$。`)),
 withResult(q(m`$y=e^{-x}$ を微分しなさい。`,m`$y'=-e^{-x}$`,m`内側 $-x$ の微分は $-1$ です。`,m`指数 $-x$ の微分は $-1$。$y'=e^{-x}\cdot(-1)=-e^{-x}$。`)),
 withResult(q(m`$y=\log(2x+1)$ を微分しなさい。`,m`$y'=\frac{2}{2x+1}$（$x>-\frac{1}{2}$）。`,m`真数の逆数に、真数の微分を掛けます。`,m`真数条件 $2x+1>0$ より $x>-\frac{1}{2}$。真数の微分は $2$ なので、$y'=\frac{1}{2x+1}\cdot2=\frac{2}{2x+1}$。`)),
 withResult(q(m`$y=\log(x^2+1)$ を微分しなさい。`,m`$y'=\frac{2x}{x^2+1}$`,m`真数全体を $u$ と置き、$\log u$ を微分します。`,m`真数 $x^2+1$ は常に正です。真数の逆数に真数の微分を掛けて、$y'=\frac{1}{x^2+1}\cdot2x=\frac{2x}{x^2+1}$。`)),
 withResult(q(m`$y=\sin(1-x^2)$ を微分しなさい。`,m`$y'=-2x\cos(1-x^2)$。`,m`正弦を微分した後、角の変化率を掛けます。`,m`内側 $1-x^2$ の微分は $-2x$。したがって $y'=\cos(1-x^2)\cdot(-2x)=-2x\cos(1-x^2)$ です。`)),
 withResult(q(m`$y=2^{3x}$ を微分しなさい。`,m`$y'=3\cdot2^{3x}\log2$`,m`底 $2$ の因子と内側の微分の両方が必要です。`,m`底 $2$ から $\log 2$、指数の微分から $3$ が掛かります。$y'=2^{3x}\log2\cdot3=3\cdot2^{3x}\log2$。`)),
 withResult(q(m`$y=\log(x^2)$ を微分しなさい。`,m`$y'=\frac{2}{x}$（$x\ne0$）。`,m`真数条件は $x^2>0$ です。`,m`真数条件 $x^2>0$ より $x\ne0$。$2\log x$ とすると負の $x$ が抜けるので、真数をそのまま使います。$y'=\frac{2x}{x^2}=\frac{2}{x}$。`)),
 withResult(q(m`$y=e^{\sin x}$ を微分しなさい。`,m`$y'=e^{\sin x}\cos x$`,m`指数の式全体が内側です。`,m`指数 $\sin x$ の微分を掛けます。$y'=e^{\sin x}\cdot(\sin x)'=e^{\sin x}\cos x$。`))
],[
 withResult(q(m`$y=\sin(3x)$ を微分しなさい。`,m`$y'=3\cos(3x)$`,m`内側の倍率を掛けます。`,m`角の変化率は $3$。$y'=\cos(3x)\cdot3=3\cos(3x)$。`)),
 withResult(q(m`$y=e^{-2x}$ を微分しなさい。`,m`$y'=-2e^{-2x}$`,m`指数の微分は $-2$ です。`,m`指数の変化率は $-2$。$y'=e^{-2x}\cdot(-2)=-2e^{-2x}$。`)),
 withResult(q(m`$y=\log(x^2+2)$ を微分しなさい。`,m`$y'=\frac{2x}{x^2+2}$`,m`真数の微分を真数で割ります。`,m`真数 $x^2+2$ は常に正です。真数の微分は $2x$ なので、$y'=\frac{1}{x^2+2}\cdot2x=\frac{2x}{x^2+2}$。`)),
 withResult(q(m`$y=\sin^3x$ を微分しなさい。`,m`$y'=3\sin^2x\cos x$`,m`外側は三乗です。`,m`$\sin^3x=(\sin x)^3$ です。三乗の微分に正弦の微分を掛けて、$y'=3(\sin x)^2\cdot\cos x=3\sin^2x\cos x$。`))
],"m3-chain-rule",chainRuleFunctionsCheck);

add("parametric-derivative","媒介変数と傾き","横方向の変化率が $0$ でないとき、縦の変化率をそれで割ると傾きが出ます。",[
 m`$x=x(t),\ y=y(t)$ と表された曲線では、二つの座標が同じ $t$ によって決まります。$\frac{dy}{dt}$ は $t$ に対する縦座標の変化率であり、接線の傾き $\frac{dy}{dx}$ とは違います。`,
 m`$x(t),y(t)$ が微分可能で、注目する点の近くで $x'(t)$ が連続、かつその点で $\frac{dx}{dt}\ne0$ なら、近くで $x$ から $t$ を一意に定められます。このとき $\dfrac{dy}{dx}=\dfrac{\frac{dy}{dt}}{\frac{dx}{dt}}$。横座標の変化率で縦座標の変化率を割ります。`,
 m`$\frac{dx}{dt}=0$ の点ではこの公式の割り算はできません。そこで曲線の傾きが有限かどうかは、別の式や極限から調べます。`
],m`まず $x$ と $y$ をそれぞれ $t$ で微分する。縦の変化率を横の変化率で割り、分母の条件を確かめる。`,[
 ex("左上へ動くときの傾き",m`$x=1-t^2,\ y=t^3$（$t>0$）の $\dfrac{dy}{dx}$ を求めなさい。`,
  m`$t$ が増えると $x$ は減り、$y$ は増えます。左上に進むので、傾きは負のはずです。`,
  {text:m`$-2t\ne0$ なので割れます。`,tex:m`\dfrac{dy}{dx}=\dfrac{3t^2}{-2t}`,transfer:{"source": "\\dfrac{dy}{dt}=\\textcolor{#176c82}{3t^2}", "target": "\\dfrac{dy}{dx}=\\dfrac{\\textcolor{#176c82}{3t^2}}{\\textcolor{#936114}{-2t}}", "parts": [{"tex": "3t^2", "color": "#176c82", "targetEdge": "right"}, {"tex": "-2t", "color": "#936114", "targetEdge": "right"}], "template": "\\dfrac{dy}{dx}=\\dfrac{\\textcolor{#176c82}{\\dfrac{dy}{dt}}}{\\textcolor{#936114}{\\dfrac{dx}{dt}}}", "sourceBelow": "\\dfrac{dx}{dt}=\\textcolor{#936114}{-2t}"}},
  {text:m`$t>0$ なので $t$ を約分できます。予想どおり負です。`,tex:m`\dfrac{dy}{dx}=\dfrac{3t^2}{-2t}=-\dfrac{3t}{2}\quad(t>0)`}),
 ex("単位円の接線",m`$x=\cos t,\ y=\sin t$ で、$t=\dfrac{\pi}{4}$ での点と接線の傾きを求めなさい。`,
  m`座標は元の式に $t=\dfrac\pi4$ を入れます。$\cos\dfrac\pi4=\sin\dfrac\pi4$ なので、点は $P\left(\dfrac1{\sqrt2},\dfrac1{\sqrt2}\right)$ です。`,
  {text:m`$P$ では $x'=-\sin t=-\dfrac1{\sqrt2}$、$y'=\cos t=\dfrac1{\sqrt2}$ です。左と上に同じ長さだけ進む向きが接線の向きです。`,tex:m`x'=-\dfrac1{\sqrt2},\quad y'=\dfrac1{\sqrt2}`,drawing:{"kind": "tangent-change", "task": {"mode": "circle"}, "workingTex": ""}},
  {text:m`点 $P$ で $x'\ne0$ なので、縦の変化率を横の変化率で割ります。`,tex:m`\dfrac{dy}{dx}=\dfrac{y'}{x'}=\dfrac{\frac1{\sqrt2}}{-\frac1{\sqrt2}}=-1`})
],[
 q(m`$x=t^2+1$ の $\frac{dx}{dt}$ は？`,m`$2t$`,m`変数を $t$ として微分します。`,m`$(t^2+1)'=2t$。`),
 q(m`$\frac{dx}{dt}=2,\frac{dy}{dt}=6$ の点で $\frac{dy}{dx}$ は？`,m`$3$`,m`縦の変化率を横の変化率で割ります。`,m`$\frac{\frac{dy}{dt}}{\frac{dx}{dt}}=\frac{6}{2}=3$。`)
],[
 q(m`$x=t^2,\ y=2t^3$（$t>0$）の $\frac{dy}{dx}$ は？`,m`$3t$`,m`二つの導関数を別々に求めます。`,m`$\frac{dx}{dt}=2t$、$\frac{dy}{dt}=6t^2$ より $\frac{dy}{dx}=3t$。`),
 q(m`$x=\cos t,\ y=\sin t$ の $t=\frac{\pi}{2}$ での傾きは？`,m`$0$`,m`横の変化率は $-1$ であり割れます。`,m`$\frac{dy}{dx}=\frac{\cos t}{-\sin t}$ に代入すると $\frac{0}{-1}=0$。`)
],[
 q(m`$x=2t+1,\ y=t^2$ の $\frac{dy}{dx}$ は？`,m`$t$`,m`接線の傾きは $\frac{dy}{dt}\div\frac{dx}{dt}$ なので、二つの導関数を求めて比を取ります。`,m`$\frac{dy}{dx}=\frac{2t}{2}=t$。`),
 withResult(q(m`$x=t^2,\ y=t$（$t>0$）の $\frac{dy}{dx}$ は？`,m`$\frac{1}{2t}$`,m`$t$ に対する $y$ の変化率を、$x$ の変化率で割ります。`,m`$\frac{dy}{dt}=1$、$\frac{dx}{dt}=2t$。$t>0$ なので $2t$ で割ることができ、$\frac{dy}{dx}=\frac{dy}{dt}\div\frac{dx}{dt}=\frac1{2t}$ です。`)),
 q(m`$x=e^t,\ y=t$ の $\frac{dy}{dx}$ は？`,m`$e^{-t}$`,m`横の変化率は $e^t>0$ です。`,m`$\frac{dy}{dx}=\frac{1}{e^t}=e^{-t}$。`),
 q(m`$x=t,\ y=\sin t$ の $t=0$ での傾きは？`,m`$1$`,m`横の変化率は $1$ です。`,m`$\frac{dy}{dx}=\frac{\cos t}{1}$ より $t=0$ で $1$。`),
 q(m`$x=\cos t,\ y=\sin t$ の $t=0$ で、比の公式から有限な傾きを求められますか。`,m`求められません。この点の接線は鉛直です。`,m`$\frac{dx}{dt}=-\sin 0$ を確認します。`,m`横の変化率は $0$、縦は $1$。点 $(1,0)$ の接線は $x=1$ です。`),
 q(m`$x=t^2,\ y=t^3$（$t>0$）の $t=2$ での点と傾きは？`,m`点 $(4,8)$、傾き $3$。`,m`座標と傾きは別々の式に代入します。`,m`$x=4,y=8$。$\frac{dy}{dx}=\frac{3t}{2}$ より傾きは $3$。`)
],[
 q(m`$x=3t,\ y=t^2+1$ の $\frac{dy}{dx}$ は？`,m`$\frac{2t}{3}$`,m`傾きの公式の分子に $\frac{dy}{dt}=2t$、分母に $\frac{dx}{dt}=3$ を対応させます。`,m`$\frac{dy}{dx}=\frac{2t}{3}$。`),
 q(m`$x=\cos t,\ y=\sin t$ の $t=\frac{3\pi}{4}$ での傾きは？`,m`$1$`,m`$-\frac{\cos t}{\sin t}$ に両方の符号を入れます。`,m`$-\frac{-\frac{1}{\sqrt{2}}}{\frac{1}{\sqrt{2}}}=1$。`)
],"m3-inverse-derivative",
 ex("時間の変化率から傾きへ",m`$x=t^2,\ y=t^3$（$t>0$）の $\frac{dy}{dx}$ を求めなさい。`,m`横の変化率 $\frac{dx}{dt}$ と縦の変化率 $\frac{dy}{dt}$ を作ります。`,m`$\frac{dx}{dt}=2t\ne0$、$\frac{dy}{dt}=3t^2$。公式の分子に縦の変化率、分母に横の変化率を入れると $\frac{dy}{dx}=\frac{\frac{dy}{dt}}{\frac{dx}{dt}}=\frac{3t^2}{2t}$。`,m`$\frac{dy}{dx}=\frac{3t}{2}$（$t>0$）。`));

add("second-derivative","第二次導関数","傾きの増え方を見るには、導関数をもう一度微分します。",[
 m`導関数 $f'$ をさらに微分したものが第二次導関数 $f''$ です。$(f')^2$ のような二乗ではありません。$y''$ や $\frac{d^2y}{dx^2}$ とも書きます。`,
 m`例えば $f(x)=x^3$ なら $f'(x)=3x^2$、$f''(x)=6x$。二回目は、直前に求めた導関数を新しい関数として微分します。`,
 m`$f''$ は $f'$ の変化率です。元の関数の増減と、傾きの増減は区別します。例えば $f(x)=x^3$ は $x<0$ で $f'(x)>0$、$f''(x)<0$。関数は増えていても、接線の傾きは小さくなります。`
],m`$f''(x)$ は接線の傾き $f'(x)$ の変化率です。$f'(x)$ をもう一度微分して求めます。`,[
 ex("水平な接線の傾きはどう変わるか",m`$f(x)=\dfrac{x^3}3-x$ の $x=-1,1$ で、$f'$ と $f''$ を比べなさい。`,
  {text:m`$f'(x)=x^2-1$。どちらの点でも $f'(x)=0$ なので、接線は水平です。`,tex:m`f'(-1)=f'(1)=0`,drawing:{"kind": "tangent-change", "task": {"mode": "level"}, "workingTex": ""}},
  {text:m`傾きの変化率は $f'$ を微分して調べます。$f''(x)=2x$ なので、符号が逆になります。`,tex:m`f''(-1)=-2,\quad f''(1)=2`},
  {text:m`$x$ をどちらも $\dfrac12$ 増やします。左では傾きが減り、右では増えます。`,tex:m`f'\left(-\dfrac12\right)=-\dfrac34,\quad f'\left(\dfrac32\right)=\dfrac54`,drawing:{"kind": "tangent-change", "task": {"mode": "turn"}, "workingTex": ""}}),
 ex("二回目も積の微分",m`$y=xe^x$ の第二次導関数を求めなさい。`,
  m`積の微分で $y'=e^x+xe^x=e^x(1+x)$ です。`,
  {text:m`$y'$ も $u=e^x$ と $v=1+x$ の積です。$u'=e^x$、$v'=1$ を使います。`,tex:m`y''=e^x(1+x)+e^x\cdot1`,transfer:{"source": "u'v=\\textcolor{#176c82}{e^x(1+x)},\\quad uv'=\\textcolor{#936114}{e^x\\cdot1}", "target": "y''=\\textcolor{#176c82}{e^x(1+x)}+\\textcolor{#936114}{e^x\\cdot1}", "parts": [{"tex": "e^x(1+x)", "color": "#176c82"}, {"tex": "e^x\\cdot1", "color": "#936114"}], "template": "y''=\\textcolor{#176c82}{u'v}+\\textcolor{#936114}{uv'}"}},
  m`共通の $e^x$ をくくると、$y''=e^x(x+2)$ です。`)
],[
 q(m`$f'(x)=2x+1$ の $f''(x)$ は？`,m`$2$`,m`与えられた導関数を微分します。`,m`$(2x+1)'=2$。`),
 q(m`$f''(x)$ は $f'(x)$ の二乗ですか。`,m`違います。$f'$ を微分した関数です。`,m`二乗の記法と比較します。`,m`二乗なら $(f'(x))^2$。第二次導関数は $(f')'$ です。`)
],[
 q(m`$y=x^3+x^2$ の第二次導関数を求めなさい。`,m`$y''=6x+2$`,m`第二次導関数は、一回目に求めた導関数をもう一度微分したものです。`,m`$y'=3x^2+2x$ より $y''=6x+2$。`),
 withResult(q(m`$y=(x+1)e^x$ の第二次導関数を求めなさい。`,m`$y''=e^x(x+3)$`,m`一度微分した式を $e^x$ でくくります。`,m`$y'$ も積なので、もう一度積の微分を使います。$y''=e^x(x+2)+e^x=e^x(x+3)$。`),{title:"",text:m`一度目は積の微分で、$y'=e^x+(x+1)e^x=e^x(x+2)$。`})
],[
 q(m`$y=\sin x$ の第二次導関数を求めなさい。`,m`$y''=-\sin x$`,m`一回目は余弦です。`,m`$y'=\cos x$、$y''=-\sin x$。`),
 q(m`$y=e^x$ の第二次導関数を求めなさい。`,m`$y''=e^x$`,m`何回微分しても同じ形です。`,m`$y'=e^x$、$y''=e^x$。`),
 q(m`$y=\log x$ の第二次導関数を求めなさい。`,m`$y''=-\frac{1}{x^2}$（$x>0$）。`,m`一回目を $x^{-1}$ と見ます。`,m`$y'=\frac{1}{x}$、$y''=-x^{-2}$。元の対数の条件を保ちます。`),
 q(m`$y=\frac{1}{x}$ の第二次導関数を求めなさい。`,m`$y''=\frac{2}{x^3}$（$x\ne0$）。`,m`二回目は $-x^{-2}$ の微分です。`,m`$y'=-x^{-2}$ より $y''=2x^{-3}$。`),
 q(m`$y=\sin(2x)$ の第二次導関数を求めなさい。`,m`$y''=-4\sin(2x)$`,m`内側の微分 $2$ は二回目にも必要です。`,m`$y'=2\cos(2x)$、$y''=2[-\sin(2x)]\cdot2$。`),
 q(m`$f(x)=x^3$ の $f''(2)$ は？`,m`$12$`,m`二回微分した式に代入します。`,m`$f'=3x^2$、$f''=6x$ より $f''(2)=12$。`)
],[
 q(m`$y=\cos x$ の第二次導関数を求めなさい。`,m`$y''=-\cos x$`,m`一回目の負号を残します。`,m`$y'=-\sin x$ より $y''=-\cos x$。`),
 q(m`$y=e^{2x}$ の第二次導関数を求めなさい。`,m`$y''=4e^{2x}$`,m`二回とも内側の微分を掛けます。`,m`$y'=2e^{2x}$、$y''=2\cdot2e^{2x}$。`)
],"m3-parametric-derivative",
 ex("順番に微分する",m`$y=x^3-2x$ の第二次導関数を求めなさい。`,m`第二次導関数は $y'$ の導関数なので、まず $y'$ の式を求めます。`,m`$y'=3x^2-2$。この式を微分して $y''=6x-0$。`,m`$y''=6x$。`));

add("choose-derivative","式の構造と微分法","式全体の最後の操作を見ると、最初に使う微分法を選べます。",[
 m`$x\sin(x^2)$ の最後の操作は掛け算です。まず積の公式で二つの項を作り、その中の $\sin(x^2)$ を合成関数として微分します。`,
 m`$\log(x^2+1)$ は、分数や積ではなく、最後に対数を取る合成関数です。式全体の形から始め、部分の微分へ進みます。`,
 m`展開や約分で手数を減らせるかも見ます。どの方法でも、必要な因子や負号を落としていないか、元の条件を保っているか確かめて終えます。`
],m`式全体が積なら積の微分、関数の中に式が入っていれば連鎖律を使います。積の各因子に連鎖律が必要なこともあります。`,[
 ex("積の中に合成関数",m`$y=x^2\sin(3x)$ を微分しなさい。`,
  m`最後の操作は $u=x^2$ と $v=\sin(3x)$ の積です。$u'=2x$ で、$v'$ には連鎖律を使います。`,
  {text:m`$v'=\cos(3x)\cdot3$ です。内側の微分 $3$ は、$v$ を微分する項だけに掛けます。`,tex:m`y'=2xv+u\cdot 3\cos(3x)`,transfer:{"source": "u'=\\textcolor{#176c82}{2x},\\quad v'=\\textcolor{#936114}{3\\cos(3x)}", "target": "y'=\\textcolor{#176c82}{2x}v+u\\cdot \\textcolor{#936114}{3\\cos(3x)}", "parts": [{"tex": "2x", "color": "#176c82"}, {"tex": "3\\cos(3x)", "color": "#936114"}], "template": "y'=\\textcolor{#176c82}{u'}v+u\\cdot \\textcolor{#936114}{v'}"}},
  {text:m`$u=x^2$ と $v=\sin(3x)$ を戻します。`,tex:m`y'=2x\sin(3x)+3x^2\cos(3x)`}),
 ex("商の中に合成関数",m`$y=\dfrac{e^{2x}}{x}$ を微分しなさい。`,
  m`$x\ne0$ です。全体は $u=e^{2x}$ と $v=x$ の商です。分子を微分するときに連鎖律が要ります。`,
  {text:m`内側の微分 $2$ は $u'$ だけに入ります。$v'=1$ です。`,tex:m`y'=\dfrac{2e^{2x}v-u\cdot 1}{v^2}`,transfer:{"source": "u'=\\textcolor{#176c82}{2e^{2x}},\\quad v'=\\textcolor{#936114}{1}", "target": "y'=\\dfrac{\\textcolor{#176c82}{2e^{2x}}v-u\\cdot \\textcolor{#936114}{1}}{v^2}", "parts": [{"tex": "2e^{2x}", "color": "#176c82"}, {"tex": "1", "color": "#936114"}], "template": "y'=\\dfrac{\\textcolor{#176c82}{u'}v-u\\cdot \\textcolor{#936114}{v'}}{v^2}"}},
  {text:m`$u$ と $v$ を戻し、分子の $e^{2x}$ をくくります。`,tex:m`y'=\dfrac{2e^{2x}x-e^{2x}}{x^2}=\dfrac{e^{2x}(2x-1)}{x^2}\quad(x\ne0)`})
],[
 q(m`$x\log(x+1)$ の全体に最初に使う公式は？`,m`積の微分。`,m`最後に二つの値を掛けています。`,m`$x$ と $\log(x+1)$ の積であり、対数の中だけを見る前に二つの項を作ります。`),
 withResult(q(m`$(\sin x)^2$ の外側は？`,m`二乗。`,m`最後に行う計算を見ます。`,m`$u=\sin x$ とおくと、式は $u^2$。最後に行う二乗が外側の操作です。`))
],[
 q(m`$y=x\cos(x^2)$ を微分しなさい。`,m`$y'=\cos(x^2)-2x^2\sin(x^2)$`,m`積で二つの項を作ってから余弦を微分します。`,m`$y'=\cos(x^2)+x[-\sin(x^2)\cdot2x]$。`),
 q(m`$y=\frac{e^{3x}}{x}$ を微分しなさい。`,m`$y'=\frac{e^{3x}(3x-1)}{x^2}$（$x\ne0$）。`,m`商の公式に $u=e^{3x},v=x$ を対応させます。分子 $u$ の微分には連鎖律を使います。`,m`指数 $3x$ の微分は $3$ なので、$(e^{3x})'=3e^{3x}$。商の公式で $y'=\dfrac{3e^{3x}x-e^{3x}}{x^2}$ です。`)
],[
 q(m`$y=x\log(x+1)$ を微分しなさい。`,m`$y'=\log (x+1)+\frac{x}{x+1}$（$x>-1$）。`,m`積の第二項で対数を微分します。`,m`$y'=1\cdot\log (x+1)+x[\frac{1}{x+1}]$。`),
 withResult(q(m`$y=(x+1)e^{-x}$ を微分しなさい。`,m`$y'=-xe^{-x}$`,m`指数関数の微分に負号が付きます。`,m`$(e^{-x})'=-e^{-x}$ に注意して、積の微分を使います。$y'=e^{-x}+(x+1)(-e^{-x})=-xe^{-x}$。`)),
 q(m`$y=\sin^2(2x)$ を微分しなさい。`,m`$y'=4\sin(2x)\cos(2x)$`,m`外から二乗、正弦、一次式の順です。`,m`$y'=2\sin(2x)\cdot\cos(2x)\cdot2$。`),
 q(m`$y=\log (\frac{1}{x})$ を微分しなさい。`,m`$y'=-\frac{1}{x}$（$x>0$）。`,m`元の真数条件を確かめ、対数の性質を使えます。`,m`$\frac{1}{x}>0$ より $x>0$。$y=-\log x$ なので $y'=-\frac{1}{x}$。`),
 q(m`$y=\frac{x}{\sqrt{x^2+1}}$ を微分しなさい。`,m`$y'=\frac{1}{(x^2+1)^{\frac{3}{2}}}$`,m`$x(x^2+1)^{-\frac{1}{2}}$ としても解けます。`,m`$y'=(x^2+1)^{-\frac{1}{2}}-x^2(x^2+1)^{-\frac{3}{2}}=\frac{[x^2+1-x^2]}{(x^2+1)^{\frac{3}{2}}}$。`),
 q(m`$y=e^x\sin x$ を微分しなさい。`,m`$y'=e^x(\sin x+\cos x)$`,m`指数と正弦の積です。`,m`$y'=e^x\sin x+e^x\cos x$。`),
 q(m`$y=\log(\sin x)$（$0<x<\pi$）を微分しなさい。`,m`$y'=\frac{\cos x}{\sin x}$`,m`外側は対数、内側は正弦です。`,m`$y'=(\frac{1}{\sin x})\cos x$。指定範囲で真数は正です。`),
 withResult(q(m`$y=\frac{(x^2+1)^2}{x}$ を微分しなさい。`,m`$y'=3x^2+2-\frac{1}{x^2}$（$x\ne0$）。`,
  m`分母は $x$ だけです。分子を展開すると、各項を $x$ で割れます。`,
  m`$(x^{-1})'=-x^{-2}$ なので、$y'=3x^2+2-\dfrac{1}{x^2}$（$x\ne0$）です。`),
  {title:"各項を割る",text:m`$x\ne0$ で、分子の各項を $x$ で割ると、累乗の和になります。`,tex:m`y=\dfrac{x^4+2x^2+1}{x}=x^3+2x+x^{-1}`}),
 q(m`$y=e^{\cos x}$ を微分しなさい。`,m`$y'=-e^{\cos x}\sin x$`,m`最後に指数関数を計算するので、外側 $e^u$ と内側 $u=\cos x$ に連鎖律を使います。`,m`$y'=e^{\cos x}(-\sin x)$。`),
 q(m`$y=(\log x)^2$ を微分しなさい。`,m`$y'=\frac{2\log x}{x}$（$x>0$）。`,m`最後は二乗です。`,m`$y'=\frac{2\log x\cdot1}{x}$。`)
],[
 q(m`$y=x\sin(2x)$ を微分しなさい。`,m`$y'=\sin(2x)+2x\cos(2x)$`,m`積の第二項で内側の微分を掛けます。`,m`$y'=1\cdot\sin(2x)+x[\cos(2x)\cdot2]$。`),
 q(m`$y=\frac{e^{-x}}{x}$ を微分しなさい。`,m`$y'=-\frac{e^{-x}(x+1)}{x^2}$（$x\ne0$）。`,m`商の分子を微分するとき、指数 $-x$ の微分を掛けます。`,m`指数の微分は $-1$ なので、$(e^{-x})'=-e^{-x}$。商の公式で $y'=\dfrac{-e^{-x}x-e^{-x}}{x^2}$ です。`),
 q(m`$y=\log(x+2)$ を微分しなさい。`,m`$y'=\frac{1}{x+2}$（$x>-2$）。`,m`真数の逆数に内側の微分を掛けます。`,m`$y'=(\frac{1}{x+2})\cdot1$、$x+2>0$。`),
 q(m`$y=\cos^2(2x)$ を微分しなさい。`,m`$y'=-4\cos(2x)\sin(2x)$`,m`二乗・余弦・一次式の三段階です。`,m`$y'=2\cos(2x)[-\sin(2x)]\cdot2$。`)
],"m3-second-derivative",
 ex("積の中に合成関数",m`$y=x\sin(x^2)$ を微分しなさい。`,m`最後の操作は $x$ と $\sin(x^2)$ の掛け算なので、積の公式で二つの項を作ります。`,m`$y'=1\cdot\sin(x^2)+x[\cos(x^2)\cdot2x]$。`,m`$y'=\sin(x^2)+2x^2\cos(x^2)$。`));

add("simplify-before-derivative","微分前の式整理","同じ関数をより短い式で表せるときは、元の定義域を残してから微分します。",[
 m`分数を見てすぐ商の公式を使う必要はありません。$\frac{x^2+1}{x}=x+\frac{1}{x}$ のように項ごとに割ると、基本公式だけで微分できます。`,
 m`指数法則、因数分解、三角関数の恒等式、対数の性質も使えます。ただし、変形前の定義域を保ちます。元の分母がゼロになる値は、約分後も除きます。`,
 m`$\log(x^2)=2\log|x|$ は $x\ne0$ で成り立ちますが、$2\log x$ と書けるのは $x>0$ の部分だけです。無理に整理せず合成関数の公式を使う方が簡単な場合もあります。`
],m`項ごとの割り算や約分で、微分する式が短くなります。元の分母が $0$ になる点は除きます。`,[
 ex("分母の係数も残す",m`$y=\frac{x^2+4}{2x}$ を微分しなさい。`,m`分母は一つの項です。$x\ne0$ で分子の各項を $2x$ で割ると、$y=\frac{x}{2}+\frac2x$ です。`,m`$\frac{x}{2}$ の傾きは $\frac12$。$2x^{-1}$ の導関数は $-2x^{-2}$ です。`,m`$y'=\frac12-\frac2{x^2}$（$x\ne0$）。`),
 ex("約分で消えた点",m`$f(x)=\frac{x^2-1}{x+1}$ とします。約分すると $x-1$ なので、$f'(-1)=1$ といえますか。`,m`元の分母は $x=-1$ で $0$。$x^2-1=(x-1)(x+1)$ の $x+1$ を約分できるのは $x\ne-1$ のときです。`,m`$x\ne-1$ では $f(x)=x-1$ なので、$f'(x)=1$ です。`,m`ところが $f(-1)$ は定義されていません。差商を作れないため、$f'(-1)$ も存在しません。`)
],[
 q(m`$\frac{x^3+x}{x}$ を整理し、条件も答えなさい。`,m`$x^2+1$（$x\ne0$）。`,m`分子の各項を $x$ で割ります。`,m`$\frac{x^3}{x}+\frac{x}{x}=x^2+1$。`),
 withResult(q(m`$\sin^2x+\cos^2x$ は？`,m`$1$`,m`単位円上の点 $(\cos x,\sin x)$ と原点の距離を考えます。`,m`点 $(\cos x,\sin x)$ は半径 $1$ の単位円上にあります。原点からの距離の二乗は $\sin^2x+\cos^2x=1$ です。`))
],[
 q(m`$y=\frac{x^3+1}{x}$ を微分しなさい。`,m`$y'=2x-\frac{1}{x^2}$（$x\ne0$）。`,m`$x^2+x^{-1}$ に直します。`,m`$y'=2x-x^{-2}$。`),
 q(m`$y=\frac{x^2-4}{x-2}$ を微分しなさい。`,m`$y'=1$（$x\ne2$）。`,m`$x^2-4=(x-2)(x+2)$ です。`,m`$y=x+2$（$x\ne2$）より $y'=1$。`)
],[
 q(m`$y=\frac{2x^2-3}{x}$ を微分しなさい。`,m`$y'=2+\frac{3}{x^2}$（$x\ne0$）。`,m`先に $2x-3x^{-1}$ とします。`,m`$y'=2-3(-1)x^{-2}$。`),
 q(m`$y=\frac{x^2}{\sqrt{x}}$ を微分しなさい。`,m`$y'=\frac32\sqrt{x}$（$x>0$）。`,m`指数の差を取ります。`,m`$y=x^{2-\frac{1}{2}}=x^{\frac{3}{2}}$。元の分母により $x>0$。`),
 q(m`$y=\sin^2x+\cos^2x$ を微分しなさい。`,m`$y'=0$`,m`先に恒等式で定数にできます。`,m`$y=1$ なので $y'=0$。`),
 q(m`$y=\log(3x)$ を微分しなさい。`,m`$y'=\frac{1}{x}$（$x>0$）。`,m`$\log3+\log x$ と分けられます。`,m`$\log3$ は定数なので $y'=0+\frac{1}{x}$。`),
 withResult(q(m`$y=e^{x+1}$ を微分しなさい。`,m`$y'=e^{x+1}$`,m`$e^{x+1}=e\cdot e^x$ と見られます。`,m`$e^{x+1}=e\cdot e^x$ と分けると、$e$ は定数です。$y'=e\cdot e^x=e^{x+1}$。`)),
 q(m`$y=(x-1)(x+1)$ を微分しなさい。`,m`$y'=2x$`,m`展開すると項が少なくなります。`,m`$y=x^2-1$ より $y'=2x$。`)
],[
 q(m`$y=\frac{3x^2+2}{x}$ を微分しなさい。`,m`$y'=3-\frac{2}{x^2}$（$x\ne0$）。`,m`$3x+2x^{-1}$ に直します。`,m`$y'=3+2(-1)x^{-2}$。`),
 q(m`$y=\frac{x^2-9}{x-3}$ を微分しなさい。`,m`$y'=1$（$x\ne3$）。`,m`約分前の条件を残します。`,m`$y=x+3$（$x\ne3$）を微分します。`)
],"m3-chain-rule-functions",
 ex("項ごとに割る",m`$y=\frac{x^2+1}{x}$ を微分しなさい。`,m`分母が一つの項なので、分子の各項を割ります。`,m`$y=x+x^{-1}$（$x\ne0$）より $y'=1-x^{-2}$。`,m`$y'=1-\frac{1}{x^2}$（$x\ne0$）。`));

add("logarithmic-differentiation","対数を使う微分","底と指数がともに変わるとき、対数を取ると指数を積の因子に移せます。",[
 m`$x^x$ は、$x^n$ のように指数が定数でも、$a^x$ のように底が定数でもありません。まず $x>0$ で $y=x^x$ とおき、両辺の自然対数を取ります。`,
 m`$\log y=x\log x$ となります。$y$ も $x$ の関数なので、左辺を $x$ で微分すると $\frac{y'}{y}$。右辺は積の微分です。`,
 m`対数を取ってから微分する方法を対数微分法といいます。$\frac{y'}{y}$ が求まったら元の $y$ を掛け、最後に元の式を戻します。ここでは正の関数を扱います。`
],m`正の関数 $y$ では $(\log y)'=\dfrac{y'}{y}$。元の $y$ を掛けると $y'$ が求まります。`,[
 ex("底にも係数があるとき",m`$y=(2x)^x$（$x>0$）を微分しなさい。`,m`$x>0$ で $y>0$ です。対数を取ると $\log y=x\log(2x)$。右辺は積として微分します。`,m`$(\log(2x))'=\frac{2}{2x}=\frac1x$ より、$\frac{y'}{y}=\log(2x)+x\cdot\frac1x=\log(2x)+1$。`,m`元の $y$ を掛けて、$y'=(2x)^x\{\log(2x)+1\}$（$x>0$）。`),
 ex("指数の符号を残す",m`$y=x^{-x}$（$x>0$）を微分しなさい。`,
  m`底と指数の両方が変わります。$y>0$ なので対数を取ると、$\log y=-(x\log x)$ です。`,
  {text:m`左辺には連鎖律、括弧の中には積の微分を使います。`,tex:m`\dfrac{y'}y=-\left(\log x+x\cdot\dfrac1x\right)`},
  {text:m`両辺に $y=x^{-x}$ を掛けます。`,tex:m`y'=-x^{-x}(\log x+1)\quad(x>0)`})
],[
 q(m`$x>0$ で $\log(x^x)$ を変形しなさい。`,m`$x\log x$`,m`対数では指数を係数に出せます。`,m`$\log(a^b)=b\log a$ を使います。`),
 q(m`正で微分可能な関数 $y=y(x)$ に対し $(\log y)'$ は？`,m`$\frac{y'}{y}$`,m`合成関数として内側の微分を掛けます。`,m`$(\frac{1}{y})\cdot y'=\frac{y'}{y}$。`)
],[
 q(m`$y=x^{2x}$（$x>0$）を微分しなさい。`,m`$y'=2x^{2x}(\log x+1)$`,m`$\log y=2x\log x$ にします。`,m`$\frac{y'}{y}=2\log x+2$ より元の $y$ を掛けます。`),
 q(m`$y=x^{1-x}$（$x>0$）を微分しなさい。`,m`$y'=x^{1-x}(-\log x+\frac{1}{x}-1)$`,m`$(1-x)\log x$ を積の微分で扱います。`,m`$\frac{y'}{y}=-\log x+\frac{1-x}{x}=-\log x+\frac{1}{x}-1$。`)
],[
 q(m`$y=(x+1)^x$（$x>-1$）を微分しなさい。`,m`$y'=(x+1)^x[\log (x+1)+\frac{x}{x+1}]$`,m`$\log y=x\log(x+1)$ です。`,m`$\frac{y'}{y}=\log (x+1)+\frac{x}{x+1}$ に元の $y$ を掛けます。`),
 q(m`$y=x^{x+1}$（$x>0$）を微分しなさい。`,m`$y'=x^{x+1}(\log x+1+\frac{1}{x})$`,m`$(x+1)\log x$ を微分します。`,m`$\frac{y'}{y}=\log x+\frac{x+1}{x}$。`),
 q(m`$y=x^{x^2}$（$x>0$）を微分しなさい。`,m`$y'=x^{x^2}(2x\log x+x)$`,m`対数の右辺は $x^2\log x$ です。`,m`$\frac{y'}{y}=2x\log x+\frac{x^2}{x}=2x\log x+x$。`),
 q(m`$y=x^{\frac{1}{x}}$（$x>0$）を微分しなさい。`,m`$y'=\frac{x^{\frac{1}{x}}(1-\log x)}{x^2}$`,m`$\log y=\frac{\log x}{x}$ は商です。`,m`$\frac{y'}{y}=\frac{[(\frac{1}{x})x-\log x]}{x^2}=\frac{1-\log x}{x^2}$。`),
 q(m`$f(x)=x^x$（$x>0$）の $f'(1)$ は？`,m`$1$`,m`$f'(x)$ を求めてから代入します。`,m`$f'(1)=1^1(\log1+1)=1$。`),
 q(m`$y=x^x$ の微分を $xx^{x-1}$ としてよいですか。`,m`できません。正しくは $x^x(\log x+1)$（$x>0$）。`,m`累乗の公式の指数は定数か確認します。`,m`指数も変化します。$\log y=x\log x$ を微分すると追加の $\log x$ が現れます。`)
],[
 q(m`$y=(x+2)^x$（$x>-2$）を微分しなさい。`,m`$y'=(x+2)^x[\log (x+2)+\frac{x}{x+2}]$`,m`対数を取って積にします。`,m`$\frac{y'}{y}=(x\log (x+2))'=\log (x+2)+\frac{x}{x+2}$。`),
 q(m`$y=x^{-2x}$（$x>0$）を微分しなさい。`,m`$y'=-2x^{-2x}(\log x+1)$`,m`$\log y=-2x\log x$ とします。`,m`$\frac{y'}{y}=-2(\log x+1)$ に $y=x^{-2x}$ を掛けます。`)
],"m3-simplify-before-derivative",
 ex("底と指数がともに変わる",m`$y=x^x$（$x>0$）を微分しなさい。`,m`対数を取ると指数の $x$ が前に出て、積 $x\log x$ を微分できます。`,m`$\log y=x\log x$ より $\frac{y'}{y}=\log x+1$。両辺に $y$ を掛けます。`,m`$y'=x^x(\log x+1)$（$x>0$）。`));

add("implicit-derivative","方程式から求める微分","関係式を $x$ で微分すると、$y$ を含む項には $y$ の変化率が現れます。",[
 m`$x^2+y^2=1$ のような関係式でも、注目する点の近くで $y$ が $x$ の微分可能な関数として定まる部分なら、両辺を $x$ で微分できます。`,
 m`$y$ は定数ではありません。$(y^2)'=2yy'$、$(xy)'=y+xy'$ です。合成関数や積の公式を用い、現れた $y'$ について解きます。`,
 m`$y'$ の係数で割る場合、その係数がゼロでないことが必要です。式で割れない点はそのまま傾きを求めたことにはなりません。元の曲線の様子を別に考えます。`
],m`$y$ も $x$ の関数なので、$y^2$ を微分すると $2yy'$。$y'$ の係数で割れるのは、その係数が $0$ でないときです。`,[
 ex("直線は円に接するか",m`直線 $3x+4y=5$ は、単位円 $x^2+y^2=1$ に点 $\left(\frac35,\frac45\right)$ で接しますか。微分を使いなさい。`,m`この点は円と直線の両方の式を満たします。さらに、円の接線と直線の傾きが等しいかを調べます。`,m`この点では $y\ne0$ です。円の式を微分すると $2x+2yy'=0$。よって $y'=-\frac xy=-\frac34$。`,m`直線も $y=-\frac34x+\frac54$ で傾きは $-\frac34$。同じ点を通り傾きも一致するので、接線です。`),
 ex("積の中の変数",m`$xy=1$ から $\dfrac{dy}{dx}$ を求めなさい。`,
  m`$xy=1$ から $x\ne0$ です。$y$ を $x$ の関数と見て、$x$ と $y$ の積を微分します。`,
  {text:m`右辺は定数です。左辺では、$x$ と $y$ を一方ずつ微分します。`,tex:m`1\cdot y+x\cdot y'=0`},
  {text:m`$xy'$ を残して $x$ で割り、$y=\dfrac1x$ を使います。`,tex:m`y'=-\dfrac yx=-\dfrac1{x^2}\quad(x\ne0)`})
],[
 q(m`$y=y(x)$ のとき $(y^2)'$ は？`,m`$2yy'$`,m`外側の二乗と内側の $y$ を分けます。`,m`$2y\cdot(\frac{dy}{dx})=2yy'$。`),
 q(m`$(\frac{3}{5},\frac{4}{5})$ は $x^2+y^2=1$ 上にありますか。`,m`あります。`,m`両座標を代入します。`,m`$\frac{9}{25}+\frac{16}{25}=1$。`)
],[
 q(m`$x^2+y^2=1$ の点 $(\frac{3}{5},-\frac{4}{5})$ で $\frac{dy}{dx}$ は？`,m`$\frac{3}{4}$`,m`$y'=-\frac{x}{y}$ に符号も含めて代入します。`,m`$y'=-\frac{\frac{3}{5}}{-\frac{4}{5}}=\frac{3}{4}$。`),
 q(m`$xy=2$ の点 $(1,2)$ で $\frac{dy}{dx}$ は？`,m`$-2$`,m`$y+xy'=0$ を使います。`,m`$y'=-\frac{y}{x}=-\frac{2}{1}=-2$。`)
],[
 q(m`$x^2+y^2=4$ で、$y\ne0$ の部分の $\frac{dy}{dx}$ を求めなさい。`,m`$y'=-\frac{x}{y}$`,m`右辺の定数の微分はゼロです。`,m`$2x+2yy'=0$ を $y'$ について解きます。`),
 q(m`$x^2+y^2=4$ の点 $(0,2)$ での傾きは？`,m`$0$`,m`$y'=-\frac{x}{y}$ を使います。`,m`$y'=-\frac{0}{2}=0$。`),
 q(m`円 $x^2+y^2=1$ 上の点 $(1,0)$ で、$y'=-\frac{x}{y}$ から有限な傾きを求められますか。`,m`得られません。この点の接線は鉛直です。`,m`傾きの式で、割る数はこの点でいくつですか。`,m`この点では $y=0$ なので、式の分母が $0$ になります。半径は水平なので、それに垂直な接線は $x=1$ です。`),
 q(m`$xy+y=1$ の $\frac{dy}{dx}$ を求めなさい。`,m`$y'=-\frac{y}{x+1}$（$x\ne-1$）。`,m`積を微分した後で $y'$ を集めます。`,m`$y+xy'+y'=0$ より $(x+1)y'=-y$。元の関係で $x=-1$ は不可能です。`),
 q(m`$x^2+xy=2$ の点 $(1,1)$ での傾きは？`,m`$-3$`,m`$xy$ の微分は $y+xy'$ です。`,m`$2x+y+xy'=0$ に代入すると $2+1+y'=0$。`),
 q(m`$x+y^2=3$ の点 $(2,1)$ での傾きは？`,m`$-\frac{1}{2}$`,m`外側の二乗を微分した $2y$ に、内側の導関数 $y'$ を掛けます。`,m`$1+2yy'=0$ より $y'=-\frac{1}{2y}=-\frac{1}{2}$。`)
],[
 q(m`$x^2+y^2=25$ の点 $(3,4)$ での傾きは？`,m`$-\frac{3}{4}$`,m`両辺を微分してから点を入れます。`,m`$2x+2yy'=0$ より $y'=-\frac{3}{4}$。`),
 q(m`$xy+y=2$ の点 $(1,1)$ での傾きは？`,m`$-\frac{1}{2}$`,m`$y'$ の係数は $x+1$ です。`,m`$y+(x+1)y'=0$ より $y'=-\frac{1}{2}$。`)
],"m3-logarithmic-differentiation",
 ex("円の傾き",m`$x^2+y^2=1$ の点 $(\frac{3}{5},\frac{4}{5})$ で $\frac{dy}{dx}$ を求めなさい。`,m`点は円上にあり、$y\ne0$ なので近くで上側の曲線を関数と見られます。`,m`$2x+2yy'=0$ より $y'=-\frac{x}{y}$（$y\ne0$）。`,m`$y'=-\frac{\frac{3}{5}}{\frac{4}{5}}=-\frac{3}{4}$。`));

add("inverse-derivative","逆関数の微分","入力と出力を交換すると、同じ二点の縦と横の変化も入れ替わります。",[
 m`関数 $y=f(x)$ と逆関数 $x=g(y)$ は、入力と出力を交換します。$f(a)=b$ なら $g(b)=a$。微分を対応させるときも、元の点 $a$ と逆関数の点 $b$ を混同しません。`,
 m`一対一の関数の逆関数があり、注目する点の近くで元の関数が連続微分可能で $f'(a)\ne0$ なら、逆関数は $b=f(a)$ で微分可能で $g'(b)=\frac{1}{f'(a)}$ です。`,
 m`$f(g(y))=y$ を微分すると $f'(g(y))g'(y)=1$ となるので、対応する傾きは逆数になります。元の傾きがゼロの点では、この公式で割ることはできません。`
],m`先に $f(a)=b$ の対応を作り、それから $g'(b)=\frac{1}{f'(a)}$。同じ数を両方の関数に入れる公式ではありません。`,[
 ex("どの点の傾きを逆数にするか",m`$f(x)=x^2$（$x>0$）の逆関数を $g$ とします。$g'(4)=\frac1{f'(4)}$ としてよいですか。`,m`$g$ の入力 $4$ は、$f$ の出力です。$f(2)=4$ なので、元の関数では $x=2$ に注目します。`,m`$f'(2)=4\ne0$ なので、$g'(4)=\frac1{f'(2)}=\frac14$。`,m`$f'(4)=8$ の逆数は $\frac18$。同じ入力で傾きを比べると、対応する点を取り違えます。`),
 ex("どの入力で微分するか",m`$f(x)=e^x$ の逆関数を $g$ とします。$g'(e)$ を求めなさい。`,
  m`逆関数の入力 $e$ は元の関数の出力です。$f(1)=e$ なので、$f$ の傾きは $x=1$ で調べます。`,
  {text:m`$f'(1)=e\ne0$ です。対応する点で傾きの逆数を取ります。`,tex:m`g'(e)=\dfrac1{f'(1)}=\dfrac1e`},
  m`逆関数を直接微分しても、$g(x)=\log x$（$x>0$）より $g'(x)=\dfrac1x$。$x=e$ で一致します。`)
],[
 withResult(q(m`$f(2)=5$ で逆関数が $g$ のとき $g(5)$ は？`,m`$2$`,m`入力と出力を入れ替えます。`,m`$f$ は $2$ を $5$ に移します。逆向きにたどると $g(5)=2$ です。`)),
 withResult(q(m`$g$ は $f$ の逆関数で、$x=2$ に対応する点で逆関数の微分公式が使えます。$f'(2)=3$ のとき $g'(f(2))$ は？`,m`$\frac{1}{3}$`,m`逆関数では、横と縦の変化量がどう入れ替わりますか。`,m`$f(2)$ から $2$ に戻る点の傾きなので、$g'(f(2))=\frac1{f'(2)}=\frac13$ です。`))
],[
 withResult(q(m`$f(x)=x^2$（$x>0$）の逆関数を $g$ とする。$g'(9)$ は？`,m`$\frac{1}{6}$`,m`元の関数で $9$ を出すのは、どの入力ですか。`,m`$x>0$ で $x^2=9$ となるのは $x=3$。$f'(3)=2\cdot3=6$ なので、$g'(9)=\frac1{f'(3)}=\frac16$ です。`)),
 withResult(q(m`$f(x)=e^x$ の逆関数を $g$ とする。$g'(1)$ は？`,m`$1$`,m`$e$ を何乗すると $1$ になりますか。`,m`$e^0=1$ なので $g(1)=0$。$f'(0)=e^0=1$ より、$g'(1)=\frac1{f'(0)}=1$ です。`))
],[
 withResult(q(m`$f(x)=3x+1$ の逆関数を $g$ とする。$g'(7)$ は？`,m`$\frac{1}{3}$`,m`$f(x)=7$ となる $x$ を先に求めます。`,m`$3x+1=7$ より $x=2$。$f'(2)=3$ なので、$g'(7)=\frac1{f'(2)}=\frac13$ です。`)),
 withResult(q(m`$f(x)=x^3$ の逆関数を $g$ とする。$g'(8)$ は？`,m`$\frac{1}{12}$`,m`元の曲線で、どこに接線を引けばよいですか。`,m`$2^3=8$ なので $g(8)=2$。$f'(2)=3\cdot2^2=12$ より、$g'(8)=\frac1{f'(2)}=\frac1{12}$ です。`)),
 withResult(q(m`$f(x)=\log x$ の逆関数を $g$ とする。$g'(0)$ は？`,m`$1$`,m`$\log x=0$ となる $x$ を探します。`,m`$\log1=0$ なので $g(0)=1$。$f'(1)=\frac11=1$ より、$g'(0)=\frac1{f'(1)}=1$ です。`)),
 withResult(q(m`$f(x)=x^2$ の定義域を実数全体とします。$f(x)=16$ となる $x$ をすべて求め、逆関数が存在するか説明しなさい。`,m`$x=\pm 4$。同じ出力に二つの入力が対応するので、逆関数は存在しません。`,m`出力 $16$ から元の入力を一つに決められますか。`,m`$x^2=16$ より、$x=\pm 4$。出力 $16$ から元の入力を一つに決められないので、逆関数は存在しません。`)),
 withResult(q(m`$f(x)=x^3$ の逆関数 $g$ の $g'(0)$ を、逆数の公式で有限値として求められますか。`,m`求められません。$f'(0)=0$ です。`,m`元の傾きの逆数を取れるか調べます。`,m`$g(y)=\sqrt[3]y$  では $g(0)=0$。差商 $\frac{g(h)}{h}=\frac{1}{|h|^{\frac{2}{3}}}$ は $h\to0$ で発散し、有限の微分係数はありません。`),
  {title:"公式の条件",text:m`$f(0)=0$ ですが、$f'(0)=0$ で逆数が取れません。この点で公式は使えません。`}),
 withResult(q(m`$f$ は $x=1$ の近くで連続微分可能で、$f(1)=2,\ f'(1)=4$ です。この範囲で $f$ の逆関数を $g$ とすると、$g'(2)$ は？`,m`$\frac{1}{4}$`,m`$g$ の入力 $2$ は、$f$ のどの入力に対応しますか。`,m`$f(1)=2$ なので $g(2)=1$。$f'(1)\ne0$ より $g'(2)=\frac{1}{f'(1)}=\frac{1}{4}$。`))
],[
 withResult(q(m`$f(x)=x^2$（$x>0$）の逆関数を $g$ とする。$g'(16)$ は？`,m`$\frac{1}{8}$`,m`$f(a)=16$ を満たす $a$ を定義域から選びます。`,m`$x>0$ で $x^2=16$ となるのは $x=4$。$f'(4)=2\cdot4=8$ なので、$g'(16)=\frac1{f'(4)}=\frac18$ です。`)),
 withResult(q(m`$f$ は $x=2$ の近くで連続微分可能で、$f(2)=3,\ f'(2)=-2$ です。この範囲で $f$ の逆関数を $g$ とすると、$g'(3)$ は？`,m`$-\frac{1}{2}$`,m`$f$ と $g$ で入力と出力が入れ替わる点を探します。`,m`$f(2)=3$ なので $g(3)=2$。$f'(2)\ne0$ より $g'(3)=\frac{1}{f'(2)}=-\frac{1}{2}$。`))
],"m3-chain-rule",
 ex("平方と平方根",m`$f(x)=x^2$（$x>0$）の逆関数を $g$ とする。$g'(4)$ は？`,m`$f(2)=4$ なので、元の関数の $x=2$ の傾きを使います。`,m`$g'(4)=\frac1{f'(2)}$。$f'(2)=2\cdot2=4\ne0$ を当てはめると $g'(4)=\frac14$。`,m`$\frac{1}{4}$。$g(y)=\sqrt y$ の導関数でも $\frac{1}{2\sqrt{4}}=\frac{1}{4}$ です。`));

math3Chapter4Lessons.sort((a,b)=>math3DerivativeOrder.indexOf(a.slug)-math3DerivativeOrder.indexOf(b.slug));

// Split only where a different mathematical decision is required.
function classify(slug:string,family:string,keys:string[],repair="method"){
 for(const key of keys){
  const item=math3Chapter4Exercises.find(e=>e.id===slug+"-"+key+"-v1");
  if(!item)throw new Error("Unknown derivative exercise: "+slug+"-"+key);
  item.family=slug+"-"+family;item.repair=repair;
 }
}
function moreReview(slug:string,family:string,repair:string,key:string,item:Question){
 math3Chapter4Exercises.push({id:slug+"-review-"+key+"-v1",lesson:slug,stage:"review",family:slug+"-"+family,repair,kind:"paper",answerInSteps:true,...problemContent(item,"途中式")});
}
function supplement(slug:string,id:string,title:string,text:string,tex:string,check:Question){
 const lesson=math3Chapter4Lessons.find(l=>l.slug===slug)!;
 lesson.supplements.push({id,title,text,tex,check:check.prompt,answer:solutionSteps(check).map(step=>step.text).join("\n")});
}
classify("m3-derivative-meaning","average",["ready-2","guided-1","practice-1","practice-2","practice-4","review-1"]);
classify("m3-derivative-meaning","value-slope",["ready-1","guided-2","practice-3","practice-5","practice-6","review-2"]);

supplement("m3-derivative-definition","reciprocal","逆数の差商を通分する",
 m`分数の差は、分母をそろえてから分子を引きます。$x\ne0$ を固定し、$h\ne0$、$x+h\ne0$ の間で約分してから極限を取ります。`,
 m`\frac{\frac1{x+h}-\frac1x}{h}=\frac{-h}{x(x+h)h}=-\frac1{x(x+h)}\longrightarrow-\frac1{x^2}`,
 q(m`定義から $f(x)=\frac{2}{x}$ の導関数を求めなさい。`,m`$f'(x)=-\frac{2}{x^2}$（$x\ne0$）。`,"",
 m`$\frac{[\frac{2}{x+h}-\frac{2}{x}]}{h}=-\frac{2}{[x(x+h)]}\to-\frac{2}{x^2}$。十分小さい $h$ では $x+h\ne0$ です。`));
supplement("m3-derivative-definition","radical","根号の差商を有理化する",
 m`$x>0$ を固定し、$0<|h|<\frac{x}{2}$ の範囲で考えます。このとき $x+h>0$ で、差商の分子・分母に掛ける $\sqrt{x+h}+\sqrt{x}$ も正です。根号の差に対応する和を掛けると分子が $h$ になり、$h\ne0$ の間で約分できます。`,
 m`\frac{\sqrt{x+h}-\sqrt{x}}h=\frac1{\sqrt{x+h}+\sqrt{x}}\longrightarrow\frac1{2\sqrt{x}}`,
 q(m`定義から $f(x)=\sqrt{x}$ を $x>0$ で微分しなさい。`,m`$f'(x)=\frac{1}{2\sqrt{x}}$`,"",
 m`分子・分母に $\sqrt{x+h}+\sqrt{x}$ を掛けると、分子は $h$。約分後の分母は $2\sqrt{x}$ へ近づきます。`));
classify("m3-derivative-definition","reciprocal",["guided-2","review-2"],"reciprocal");
classify("m3-derivative-definition","radical",["practice-6"],"radical");
moreReview("m3-derivative-definition","reciprocal","reciprocal","reciprocal",
 q(m`定義から $f(x)=\frac{4}{x}$ を微分しなさい。`,m`$f'(x)=-\frac{4}{x^2}$（$x\ne0$）。`,m`差商の分子 $\frac4{x+h}-\frac4x$ を通分すると、共通因子 $h$ が現れます。`,m`$\frac{[\frac{4}{x+h}-\frac{4}{x}]}{h}=-\frac{4}{[x(x+h)]}\to-\frac{4}{x^2}$。$h\ne0$ で約分します。`));
moreReview("m3-derivative-definition","radical","radical","radical",
 q(m`定義から $f(x)=2\sqrt{x}$ を $x>0$ で微分しなさい。`,m`$f'(x)=\frac{1}{\sqrt{x}}$`,m`差商の分子・分母に $\sqrt{x+h}+\sqrt{x}$ を掛けます。`,m`$\dfrac{2(\sqrt{x+h}-\sqrt{x})}{h}=\dfrac{2}{\sqrt{x+h}+\sqrt{x}}\to\frac{1}{\sqrt{x}}$。`));

supplement("m3-differentiability","endpoint","端点で有限な右の傾きがあるか",
 m`定義域の左端では、右側にある点からの差商を調べます。連続であっても、差商が無限に大きくなるなら有限な右の微分係数はありません。`,
 m`\frac{\sqrt h-\sqrt0}h=\frac1{\sqrt h}\longrightarrow+\infty\quad(h\to0+)`,
 q(m`$f(x)=\sqrt{x}$ の $0$ で有限な右側の微分係数はありますか。`,m`ありません。`,"",
 m`$h>0$ の差商 $\frac1{\sqrt h}$ は $+\infty$ に発散するため、有限な右の微分係数はありません。`));
classify("m3-differentiability","endpoint",["practice-5"],"endpoint");
moreReview("m3-differentiability","endpoint","endpoint","endpoint",
 q(m`$f(x)=\sqrt{x-1}$ は端点 $1$ で有限な右側の微分係数をもちますか。`,m`もちません。`,m`$x=1+h$、$h>0$ の差商を作ります。`,m`$\frac{[f(1+h)-f(1)]}{h}=\frac{\sqrt{h}}{h}=\frac{1}{\sqrt{h}}\to+\infty$。`));

supplement("m3-chain-rule","root-domain","根号の合成と定義域の端",
 m`$\sqrt{g(x)}$ は $g(x)\ge0$ で値をもちます。$g$ が微分可能で $g(x)>0$ なら合成関数の公式を使えます。$g(x)=0$ では差商で確かめます。`,
 m`(\sqrt{5x+2})'=\frac{5}{2\sqrt{5x+2}}\quad(x>-\frac25)`,
 q(m`$y=\sqrt{5x+2}$ の定義域と、微分できる範囲は？`,m`定義域は $x\ge-\frac25$、微分できる範囲は $x>-\frac25$ です。`,"",
 m`$5x+2\ge0$ が必要です。端点 $a=-\frac25$ で $h\to+0$ とすると、右差商は $\frac{\sqrt{5h}}h=\frac{\sqrt5}{\sqrt h}\to+\infty$。有限な右の傾きはありません。`));
for(const key of ["practice-3","practice-6","review-3"]){
 math3Chapter4Exercises.find(e=>e.id==="m3-chain-rule-"+key+"-v1")!.repair="root-domain";
}
supplement("m3-chain-rule-functions","log-domain","対数の内側と真数条件",
 m`$g$ が微分可能で $g(x)>0$ なら、$\log g(x)$ の導関数は内側の導関数を内側の式で割ったものです。`,
 m`(\log g(x))'=\frac{g'(x)}{g(x)}`,
 q(m`$y=\log((x-4)^2)$ の導関数とその範囲は？`,m`$y'=\frac{2}{x-4}$（$x\ne4$）です。`,"",
 m`$(x-4)^2>0$ なら $x<4$ でも定義されます。合成関数の微分で $\frac{2(x-4)}{(x-4)^2}$。`));
for(const key of ["ready-1","practice-5","practice-6","practice-9","review-3"]){
 math3Chapter4Exercises.find(e=>e.id==="m3-chain-rule-functions-"+key+"-v1")!.repair="log-domain";
}
supplement("m3-second-derivative","repeat-rules","二回目も積・合成の公式を使う",
 m`一回目の導関数を新しい関数として見ます。$y=xe^x$ なら $y'=e^x(1+x)$。もう一度積を微分すると $y''=e^x(1+x)+e^x=e^x(x+2)$ です。`,
 m`(\sin(5x))'=5\cos(5x),\qquad(\sin(5x))''=-25\sin(5x)`,
 q(m`$y=e^{5x}$ の第二次導関数は？`,m`$y''=25e^{5x}$ です。`,"",
 m`一回目は $y'=5e^{5x}$。二回目も内側 $5x$ の微分を掛けて $y''=5e^{5x}\cdot5$。`));
for(const key of ["guided-2","practice-5","review-2"]){
 math3Chapter4Exercises.find(e=>e.id==="m3-second-derivative-"+key+"-v1")!.repair="repeat-rules";
}

classify("m3-inverse-derivative","applicability",["practice-4","practice-5"]);
moreReview("m3-inverse-derivative","applicability","method","one-to-one",
 withResult(q(m`$f(x)=x^2+1$ の定義域を実数全体とします。$f(x)=10$ となる $x$ をすべて求め、逆関数が存在するか説明しなさい。`,m`$x=\pm 3$。同じ出力に二つの入力が対応するので、逆関数は存在しません。`,m`出力 $10$ から元の入力を一つに決められますか。`,m`$x^2+1=10$ より $x^2=9$ なので、$x=\pm 3$。出力 $10$ から元の入力を一つに決められないので、逆関数は存在しません。`)));
moreReview("m3-inverse-derivative","applicability","method","zero-slope",
 withResult(q(m`$f(x)=2x^3$ の逆関数について、元の点 $x=0$ に対応する傾きを逆数の公式で求められますか。`,m`求められません。$f'(0)=0$ です。`,m`逆数を取る前に元の導関数を確かめます。`,m`$f'(x)=6x^2$ なので $f'(0)=0$。$\frac{1}{f'(0)}$ は定義されず、公式の適用条件を満たしません。`)));
classify("m3-implicit-derivative","applicability",["practice-3"]);
moreReview("m3-implicit-derivative","applicability","method","zero-denominator",
 q(m`$x^2+y^2=4$ の点 $(2,0)$ で、$y'=-\frac{x}{y}$ から有限な傾きを求められますか。`,m`求められません。接線は鉛直です。`,m`割ろうとする $y$ の値を見ます。`,m`$y=0$ なので割れません。円の右端 $(2,0)$ の接線は $x=2$ です。`));
classify("m3-parametric-derivative","applicability",["practice-5"]);
moreReview("m3-parametric-derivative","applicability","method","zero-horizontal",
 q(m`$x=\cos t,\ y=\sin t$ の $t=\pi$ で、比の公式から有限な $\frac{dy}{dx}$ を求められますか。`,m`求められません。接線は鉛直です。`,m`$\frac{dx}{dt}=-\sin t$ に指定値を入れます。`,m`$\frac{dx}{dt}=0$、$\frac{dy}{dt}=-1$ なので割れません。点 $(-1,0)$ の接線は $x=-1$ です。`));

// Repair panels retain the rule needed for this task; derivations remain in the introduction.
const derivativeRepairSummaries: Record<string, string> = {
 "m3-derivative-meaning": m`平均変化率は $\frac{f(a+h)-f(a)}h$（$h\ne0$）。$h\to0$ の極限が有限なら、それが微分係数 $f'(a)$ です。導関数 $f'(x)$ は各点の傾きを与え、関数値 $f(a)$ はその点の高さを与えます。`,
 "m3-derivative-definition": m`定義 $f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h$ に、元の関数の二つの値を当てはめます。$x$ を固定し、元の関数が定義される範囲で $h\ne0$ の間に約分してから極限を取ります。`,
 "m3-differentiability": m`微分可能であるには、左右の差商の極限が有限の同じ値になる必要があります。微分可能なら連続ですが、連続でも左右の傾きが異なる点では微分できません。`,
 "m3-power-derivatives": m`累乗の公式 $(x^r)'=rx^{r-1}$ を使うため、分数や根号を指数の形に直します。負の整数指数は $x\ne0$、分数指数はここでは $x>0$ で扱います。和・差は項ごとに微分し、定数倍は残し、定数項は $0$ になります。`,
 "m3-trigonometric-derivatives": m`弧度法で $(\sin x)'=\cos x$、$(\cos x)'=-\sin x$、$(\tan x)'=\frac1{\cos^2x}$。正接では $\cos x\ne0$ が条件です。定数倍は残し、微分係数は導関数へ指定の値を代入して求めます。`,
 "m3-exponential-log-derivatives": m`自然対数を使い、$(e^x)'=e^x$、$(\log x)'=\frac1x$（$x>0$）。一般の底では $(a^x)'=a^x\log a$（$a>0$）、$(\log_a x)'=\frac1{x\log a}$（$a>0,a\ne1,x>0$）です。底が変数の $x^a$ には累乗の公式を使います。`,
 "m3-product-derivative": m`微分可能な二つの因子 $u,v$ に対し $(uv)'=u' v+uv'$。$u$ を微分して $v$ を残す項と、$v$ を微分して $u$ を残す項を足します。`,
 "m3-quotient-derivative": m`微分可能な $u,v$ に対し $\left(\frac uv\right)'=\frac{u' v-uv'}{v^2}$（$v\ne0$）。分子の二項には順序があり、分母は元の分母の二乗です。約分しても元の分母の条件は残ります。`,
 "m3-chain-rule": m`$y=f(u),u=g(x)$ が対応する点で微分可能なら、$\frac{dy}{dx}=\frac{dy}{du}\frac{du}{dx}$。外側と内側の導関数を二つの因子に当てはめ、$u=g(x)$ を戻します。`,
 "m3-chain-rule-functions": m`連鎖律で外側の導関数に内側の導関数を掛けます。$(e^{g(x)})'=e^{g(x)}g'(x)$、$(\log g(x))'=\frac{g'(x)}{g(x)}$（$g(x)>0$）。内側は微分可能とします。$\sin^2x$ の外側は二乗、$\sin(x^2)$ の外側は正弦です。`,
 "m3-simplify-before-derivative": m`分子の各項を割る、因数分解する、恒等式を使うなどで、基本公式を使える形に整理します。約分後も元の分母がゼロになる点は除きます。$\log(x^2)=2\log|x|$（$x\ne0$）であり、$2\log x$ と書けるのは $x>0$ です。`,
 "m3-logarithmic-differentiation": m`正の関数の対数を取ると、指数を係数に出せます。$y$ も $x$ の関数なので $(\log y)'=\frac{y'}{y}$。微分後は両辺に元の $y$ を掛けて、$y'$ を求めます。`,
 "m3-implicit-derivative": m`曲線を注目する点の近くで微分可能な $y=y(x)$ とみなせる部分では、両辺を $x$ で微分します。$(y^2)'=2yy'$、$(xy)'=y+xy'$ として $y'$ を集め、その係数が$0$ でない場合に割ります。`,
 "m3-inverse-derivative": m`一対一の関数 $f$ が対応する点の近くで連続微分可能で、$f(a)=b,f'(a)\ne0$ なら、逆関数 $g$ に対し $g'(b)=\frac1{f'(a)}$。先に入力と出力 $a,b$ の対応を求めます。`,
 "m3-parametric-derivative": m`$x(t),y(t)$ が微分可能で、近くで $x'(t)$ が連続、注目点で $\frac{dx}{dt}\ne0$ なら、$\frac{dy}{dx}=\frac{\frac{dy}{dt}}{\frac{dx}{dt}}$。分子は縦、分母は横の変化率です。横の変化率が $0$ の点では、この比の公式で判断できません。`,
 "m3-second-derivative": m`第二次導関数 $f''$ は、導関数 $f'$ をもう一度微分したものです。一回目の結果を新しい関数として見て、その形に応じて積や合成関数の公式を使います。`,
 "m3-choose-derivative": m`最後の操作が掛け算なら積、割り算なら商、一つの関数へ別の式を入れる形なら合成関数の公式を使います。まず全体の公式に各部分を対応させ、部分の導関数を求めます。元の定義域と各公式の条件を保ちます。`,
};
for (const lesson of math3Chapter4Lessons) {
 const summary = derivativeRepairSummaries[lesson.slug];
 if (summary) lesson.supplements.find(item => item.id === "method")!.text = summary;
}

// The chapter check revisits learned fundamentals. Each review stays with its original skill.
const checkSlug="m3-derivatives-check";
const checkLesson:Lesson={
 slug:checkSlug,title:"微分法の総合確認",chapter:"微分法",subject:"数学III",
 description:"何を何で微分するかを定め、式のいちばん外側からたどります。",
 basicsTitle:"関数の形と、使える範囲",
 introduction:[
  m`微分係数は一点での傾き、導関数はその傾きを与える関数です。計算を始める前に、どちらを求めるのか確かめます。`,
  m`和・積・商・合成の形を見分けます。元の分母、対数の真数、微分公式で割る量の条件も確認しましょう。`
 ],
 rule:m`全体の形 → 各部分の導関数 → 整理 → 条件と指定された点の確認。`,
 examples:[
  ex("接線が水平になる点",m`$f(x)=x\log x$（$x>0$、自然対数）の接線が水平になる $x$ を求めなさい。`,m`水平な接線の傾きは $0$ です。積の微分で $f'(x)$ を求めます。`,m`$f'(x)=\log x+x\cdot\frac1x=\log x+1$。$f'(x)=0$ より $\log x=-1$ です。`,m`$x=e^{-1}=\frac1e$ です。グラフの高さが $0$ になる $x=1$ では、傾きは $1$ です。`),
  ex("二回出てくる内側の微分",m`$y=\cos(2x)$ の第二次導関数を求めなさい。`,
  {text:m`余弦を微分し、内側の $2x$ を微分した $2$ を掛けます。`,tex:m`y'=-\sin(2x)\cdot2=-2\sin(2x)`},
  {text:m`係数 $-2$ は残します。正弦の中も $2x$ なので、もう一度 $2$ を掛けます。`,tex:m`y''=-2\cos(2x)\cdot2`},
  m`係数は $(-2)\cdot2=-4$ なので、$y''=-4\cos(2x)$ です。`)
 ],
 guidedAfterExamples:true,
 supplements:math3Chapter4Lessons.flatMap(l=>l.supplements.map(s=>({...s,id:s.id==="method"?l.slug:l.slug+"-"+s.id,title:l.title+"："+s.title}))),
};
math3Chapter4Lessons.push(checkLesson);
// The practice variant changes what must be noticed. Its review and skill
// still belong to the source selected below, including older progress records.
const chapterPractice:Partial<Record<string,Question>>={
 "m3-differentiability":q(
  m`$f(x)=|x-1|$ は $x=-1$ で微分可能ですか。可能なら $f'(-1)$ を求めなさい。`,
  m`微分可能で、$f'(-1)=-1$ です。`,
  m`絶対値の中が $0$ になる点と、傾きを求める点を比べます。`,
  m`$-1$ の近くでは $x-1<0$ なので、左右とも $f(x)=1-x$。傾きはどちらも $-1$ です。`),
 "m3-trigonometric-derivatives":q(
  m`$y=\cos x-2\sin x$ を微分しなさい。`,
  m`$y'=-\sin x-2\cos x$`,
  m`余弦を微分したときの符号と、第 $2$ 項の係数を別々に確かめます。`,
  m`$(\cos x)'=-\sin x$、$(-2\sin x)'=-2\cos x$ です。`),
 "m3-exponential-log-derivatives":q(
  m`$y=3^x+x^3$ を微分しなさい。`,
  m`$y'=3^x\log 3+3x^2$`,
  m`変数 $x$ が指数にある項と、底にある項を分けます。`,
  m`底が一定の $3^x$ には $\log 3$ を掛けます。指数が一定の $x^3$ の導関数は $3x^2$ です。`),
 "m3-product-derivative":q(
  m`$y=x^3\cos x$ を微分しなさい。`,
  m`$y'=3x^2\cos x-x^3\sin x$`,
  m`どちらの因子も変化します。一方だけを微分した項を二つ作ります。`,
  m`$(x^3)'=3x^2$、$(\cos x)'=-\sin x$。積の微分で $3x^2\cos x+x^3(-\sin x)$ です。`),
 "m3-quotient-derivative":q(
  m`$y=\frac{x+1}{x-2}$ を微分し、導関数の定義域も答えなさい。`,
  m`$y'=-\dfrac{3}{(x-2)^2}$（$x\ne2$）。`,
  m`商の微分では、分子のどちらの積を引くかに注意します。`,
  m`$x\ne2$ のとき、$y'=\dfrac{1\cdot(x-2)-(x+1)\cdot1}{(x-2)^2}$。分子は $x-2-x-1=-3$ です。`),
 "m3-chain-rule":q(
  m`$y=(x^2+1)^4$ を微分しなさい。`,
  m`$y'=8x(x^2+1)^3$`,
  m`括弧を $u$ と置き、$u$ 自身の変化率も求めます。`,
  m`$u=x^2+1$ とすると $\frac{dy}{du}=4u^3$、$\frac{du}{dx}=2x$。二つを掛けて $4u^3\cdot2x$ です。`),
 "m3-simplify-before-derivative":q(
  m`$y=\frac{x^2-x}{x}$ を微分し、$x=0$ での微分係数があるか答えなさい。`,
  m`$y'=1$（$x\ne0$）。$x=0$ での微分係数はありません。`,
  m`元の分母から分かる条件を、約分した後も残します。`,
  m`$x\ne0$ では $y=\frac{x(x-1)}{x}=x-1$。$x=0$ では元の関数値がないため、微分もできません。`),
 "m3-logarithmic-differentiation":q(
  m`$y=x^{x-1}$（$x>0$）を微分しなさい。`,
  m`$y'=x^{x-1}\left(\log x+\dfrac{x-1}{x}\right)$`,
  m`底と指数の両方が変わるので、両辺の自然対数を取ります。`,
  m`$y>0$ より $\log y=(x-1)\log x$。積の微分で $\frac{y'}{y}=\log x+\frac{x-1}{x}$。両辺に $y$ を掛けます。`),
 "m3-implicit-derivative":q(
  m`$x^2+xy+y^2=3$ の点 $(1,1)$ での傾きは？ この点の近くで $y$ は $x$ の微分可能な関数とします。`,
  m`傾きは $-1$ です。`,
  m`$xy$ では、$x$ と一緒に $y$ も変化します。`,
  m`両辺を微分すると $2x+y+xy'+2yy'=0$。$(1,1)$ を代入すると $3+3y'=0$ です。`),
 "m3-inverse-derivative":q(
  m`$f(x)=x^2$（$x<0$）の逆関数を $g$ とします。$g'(9)$ は？`,
  m`$g'(9)=-\dfrac{1}{6}$`,
  m`$f(a)=9$ の解のうち、定義域にあるのはどちらですか。`,
  m`$a^2=9$ の解 $\pm3$ のうち、$a<0$ に合うのは $-3$。$f'(-3)=-6$ なので、$g'(9)=\frac{1}{f'(-3)}$ です。`),
 "m3-parametric-derivative":q(
  m`$x=1-2t,\ y=t^2+t$ のとき、$\frac{dy}{dx}$ は？`,
  m`$\dfrac{dy}{dx}=-\dfrac{2t+1}{2}$`,
  m`$t$ が増えたとき、横座標はどちらに動きますか。`,
  m`$\frac{dx}{dt}=-2$、$\frac{dy}{dt}=2t+1$。縦の変化率を横の変化率で割ると $\frac{2t+1}{-2}$ です。`),
 "m3-second-derivative":q(
  m`$y=\sin x+\cos x$ の第二次導関数を求めなさい。`,
  m`$y''=-\sin x-\cos x$`,
  m`一度微分した式にある二つの項を、もう一度微分します。`,
  m`$y'=\cos x-\sin x$。$\cos x$ の微分は $-\sin x$、$-\sin x$ の微分は $-\cos x$ です。`),
 "m3-choose-derivative":q(
  m`$y=x\log(2x-1)$ を微分し、導関数の定義域も答えなさい。`,
  m`$y'=\log(2x-1)+\dfrac{2x}{2x-1}$（$x>\frac12$）。`,
  m`全体の積と、自然対数の中の合成を分けます。`,
  m`真数が正なので $x>\frac12$。$(\log(2x-1))'=\frac{2}{2x-1}$ を積の微分に使うと、$\log(2x-1)+x\cdot\frac{2}{2x-1}$ です。`),
};
function checkCopy(source:Exercise,stage:Exercise["stage"],key:string){
 const variant=stage==="practice"?chapterPractice[key]:undefined;
 const item={...source,id:checkSlug+"-"+stage+"-"+key+"-v1",lesson:checkSlug,stage,repair:source.repair==="method"?source.lesson:source.lesson+"-"+source.repair};
 if(variant){
  math3Chapter4Exercises.push({...item,...problemContent(variant)});
 }else math3Chapter4Exercises.push(item);
}
for(const slug of math3DerivativeOrder){
 const questions=math3Chapter4Exercises.filter(e=>e.lesson===slug);
 const selection:Record<string,[number,number]>={
  "m3-derivative-meaning":[4,1],"m3-power-derivatives":[6,3],"m3-chain-rule-functions":[6,2]
 };
 const [practiceNumber,reviewNumber]=selection[slug]??[1,1];
 checkCopy(questions.find(e=>e.id===slug+"-practice-"+practiceNumber+"-v1")!,"practice",slug);
 checkCopy(questions.find(e=>e.id===slug+"-review-"+reviewNumber+"-v1")!,"review",slug);
}
checkCopy(math3Chapter4Exercises.find(e=>e.id==="m3-derivative-meaning-ready-2-v1")!,"ready","value");
checkCopy(math3Chapter4Exercises.find(e=>e.lesson==="m3-chain-rule"&&e.stage==="ready")!,"ready","structure");
const guidedCheck:Question[]=[
 q(m`$f(x)=x\log x$ の $f'(e)$ は？`,m`$2$`,m`まず積を微分し、$\log e=1$ を使います。`,m`$f'(x)=\log x+1$ より $f'(e)=2$。`),
 q(m`$y=\sin(3x)$ の第二次導関数を求めなさい。`,m`$y''=-9\sin(3x)$`,m`二回とも内側の微分 $3$ が必要です。`,m`$y'=3\cos(3x)$、$y''=3[-\sin(3x)]\cdot3$。`)
];
guidedCheck.forEach((item,i)=>math3Chapter4Exercises.push({
 id:checkSlug+"-guided-"+(i+1)+"-v1",lesson:checkSlug,stage:"guided",
 family:i===0?"product-derivative":"second-derivative",kind:"paper",answerInSteps:true,
 ...problemContent(item,"途中式"),
 repair:i===0?"m3-product-derivative":"m3-second-derivative-repeat-rules"
}));
