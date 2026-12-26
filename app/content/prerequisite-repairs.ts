import type {Lesson} from "./lessons";
const m=String.raw;
// Explicit repairs for the operation actually checked. No "first example" substitution.
export function refinePrerequisiteRepairs(lessons:Lesson[]){
 const get=(slug:string,id:string)=>lessons.find(l=>l.slug===slug)!.supplements.find(s=>s.id===id)!;
 const extend=(slug:string,id:string,title:string,prose:string,check?:string,answer?:string)=>{
  const source=get(slug,id),old=source.text;
  source.title=title;source.text=prose+"\n"+old;
  if(check)source.check=check;if(answer)source.answer=answer;
  for(const l of lessons)for(const s of l.supplements)if(s.id===slug+"-"+id&&s.text===old){
   s.text=source.text;s.check=source.check;s.answer=source.answer;
  }
 };
 const add=(slug:string,id:string,title:string,text:string,check:string,answer:string)=>{
  lessons.find(l=>l.slug===slug)!.supplements.push({id,title,text,tex:"",check,answer});
 };
 add("m1-product-identities","factor-difference","二乗の差は和と差の積",
  m`$(a+b)(a-b)$ を展開すると、$-ab$ と $ab$ が消えて $a^2-b^2$ です。逆に、$x^2-36$ は $x^2-6^2$ なので $(x+6)(x-6)$ と書けます。`,
  m`$x^2-64$ を因数分解しなさい。`,
  m`$64=8^2$ なので $x^2-64=(x+8)(x-8)$ です。`);
 add("m1-domain-range","root-input","実数の平方根がある範囲",
  m`実数の二乗は $0$ 以上です。$\sqrt{x-11}$ なら $x-11\ge0$、つまり $x\ge11$ で定義されます。$x=11$ では $\sqrt0=0$ です。`,
  m`$\sqrt{9-x}$ が実数として定義される $x$ の範囲を求めなさい。`,
  m`$9-x\ge0$ の両辺に $x$ を足すと $9\ge x$。よって $x\le9$ です。`);
 add("polynomial-differentiation","value-and-slope","高さと傾きの違い",
  m`$f(x)=3x^2+2$ のグラフで、$x=3$ のときの高さは $f(3)=29$。傾きは、先に微分して $f'(x)=6x$ に $3$ を代入した $f'(3)=18$ です。`,
  m`$f(x)=3x^2+2$ で、$x=-1$ での高さと接線の傾きを求めなさい。`,
  m`高さは $f(-1)=3(-1)^2+2=5$、接線の傾きは $f'(-1)=6(-1)=-6$ です。`);
 add("jr-coordinates","delta","前後の座標の差",
  m`$A(1,6)$ から $B(4,2)$ へ動くとき、横の変化は $4-1=3$、縦の変化は $2-6=-4$ です。後の座標から、対応する前の座標を引きます。`,
  m`$A(-2,4)$ から $B(1,-1)$ への横と縦の変化をそれぞれ求めなさい。`,
  m`横は $1-(-2)=3$、縦は $-1-4=-5$ です。`);
 add("m1-equal-sines","same-height","左右の点の高さ",
  m`半径 $1$ の上半円で正弦は点の高さです。左右対称な点は同じ高さなので、例えば $40^\circ$ と $140^\circ$ の正弦は同じです。頂点の高さ $1$ になるのは $90^\circ$ のみです。`,
  m`$0^\circ\le\theta\le180^\circ$ で $\sin\theta=\sin20^\circ$ を満たす角をすべて求めなさい。`,
  m`$20^\circ$ と、これと左右対称な点に対応する $180^\circ-20^\circ=160^\circ$ です。`);
 add("ma-equally-likely","remaining","残っている玉だけを数える",
  m`赤玉 $2$ 個、青玉 $5$ 個から青玉を $1$ 個取り除くと、赤玉は $2$ 個のまま、全体は $6$ 個です。残りの各玉が等確率なら、赤玉の確率は $\frac26$ です。`,
  m`赤玉 $4$ 個、青玉 $5$ 個から赤玉を $1$ 個取り除きます。残りの各玉を同じ確率で一つ選ぶとき、青玉の確率は？`,
  m`青玉は $5$ 個、全体は $9-1=8$ 個なので $\frac58$ です。`);
 add("mb-sequence-terms","count-indices","添字の差と項数",
  m`$a_2,a_3,a_4$ と並ぶと、添字の差は $4-2=2$ ですが、項は三つです。最初も数えるので、両端を含む項数は添字の差に $1$ を足します。`,
  m`第 $6$ 項から第 $12$ 項まで、両端を含めると何項ですか。`,
  m`添字は $6$ から $12$ まで一つずつ進みます。最初の項も数えるので $12-6+1=7$ 項です。`);
 extend("jr-signed-product","multiply","正負の数の積",
  m`正の数 $a,b$ に対して、$(-a)\{b+(-b)\}=0$ を分配すると $-ab+(-a)(-b)=0$。したがって $(-a)(-b)=ab>0$ なので、負の数どうしの積は正です。例えば $(-2)(-4)=8$ です。`,
  m`$(-7)(-2)$ と $(-7)\cdot2$ を計算しなさい。`,m`順に $14,-14$。大きさはどちらも $7\cdot2=14$、同符号の積は正、異符号の積は負です。`);
 extend("jr-like-terms","distribute","符号も含めて括弧を外す",
  m`$-3(x-4)=(-3)x+(-3)(-4)=-3x+12$。括弧内のすべての項に掛けます。負の数どうしの積は正なので、定数の符号にも注意します。`);
 extend("jr-like-terms","collect","同類項をまとめる",
  m`$5x$ と $-2x$ は文字の部分が同じなので、$5x-2x=(5-2)x=3x$ とまとめます。$5x$ と定数 $-2$ は同類項ではありません。`);
 extend("jr-averages","median","中央値",
  m`個数が奇数なら、並べたときの中央の一つです。$2,9,4$ を $2,4,9$ と並べると、中央値は $4$。個数が偶数なら中央二つの平均です。`);
 extend("rational-sum","common","分数式の通分と引き算",
  m`$x\ne0,-4$ のとき、$\frac1x$ の分子と分母に $x+4$ を、$\frac1{x+4}$ の分子と分母に $x$ を掛けます。$\frac1x-\frac1{x+4}=\frac{(x+4)-x}{x(x+4)}=\frac4{x(x+4)}$。`,
  m`$\frac1{x-1}-\frac1{x+2}$ を通分しなさい。ただし $x\ne1,-2$。`,
  m`分母を $(x-1)(x+2)$ にそろえると、分子は $(x+2)-(x-1)=3$。答えは $\frac3{(x-1)(x+2)}$（$x\ne1,-2$）。`);
 add("trig-double-half","power-reduction","二乗を二倍角の余弦で表す",
  m`$\cos2x=1-2\sin^2x$ で、二乗の項を左辺に、余弦を右辺に移すと $2\sin^2x=1-\cos2x$。したがって $\sin^2x=\frac{1-\cos2x}{2}$。`,
  m`$\cos2x=2\cos^2x-1$ から $\cos^2x$ を表しなさい。`,
  m`両辺に $1$ を足して $2$ で割ると、$\cos^2x=\frac{1+\cos2x}{2}$。`);
 add("cubic-factorization","cubic-signs","中間の項を打ち消す",
  m`$a^3-b^3=\left(a-b\right)\left(a^2+ab+b^2\right)$。右辺を展開すると、$a^2b$ と $ab^2$ がそれぞれ正負で打ち消し合います。$b$ を $-b$ に替えると、$a^3+b^3=\left(a+b\right)\left(a^2-ab+b^2\right)$ です。`,
  m`$x^3+64$ を因数分解しなさい。`,
  m`$64=4^3$ なので、$x^3+64=(x+4)(x^2-4x+16)$。掛け戻すと二次と一次の項が消えます。`);
 add("m1-proof-contradiction","square-mod-three","平方が3の倍数なら元の整数も3の倍数",
  m`整数 $n$ を $3$ で割った余りは $0,1,2$ のいずれかです。平方の余りは順に $0,1,1$。$n=3k+r$ とすると、$n^2=3(3k^2+2kr)+r^2$ なので、$r^2$ の余りを見れば分かります。`,
  m`整数 $n$ の平方が $3$ の倍数です。$n$ を $3$ で割った余りは？ 理由も答えなさい。`,
  m`余りが $1$ でも $2$ でも、平方を $3$ で割ると $1$ 余ります。平方が $3$ の倍数になるのは、元の余りが $0$ のときだけです。`);
 add("jr-fractions","equivalent","同じ数を分子と分母に掛ける",
  m`分母を $5$ から $15$ にするには、分母を $3$ 倍します。分子も $3$ 倍すれば、分数全体には $\frac33=1$ を掛けたことになり、値は変わりません。`,
  m`$\frac25$ と同じ値で、分母が $20$ の分数を求めなさい。`,
  m`分母を $4$ 倍するので、分子も $4$ 倍します。$\frac25=\frac{2\cdot4}{5\cdot4}=\frac8{20}$。一般に、分子と分母に同じ $0$ でない数を掛けても値は変わりません。`);
 add("jr-ratio-percent","ratio-difference","長さの差から一つ分を求める",
  m`長さの比が $7:4$ のひもで、片方の端をそろえます。長い方は $7-4=3$ 区間分はみ出します。差が $15$ cm なら、$1$ 区間は $15\div3=5$ cm です。`,
  m`長さの比が $6:1$ のひもが $2$ 本あり、長さの差は $30$ cm です。比の $1$ にあたる長さは？`,
  m`差の $30$ cm が $6-1=5$ 区間分なので、$30\div5=6$ cm です。`);
 add("jr-ratio-percent","part-whole","全体に対する割合",
  m`一部分が全体の何倍かを求めるには、一部分を全体で割ります。全体 $20$ 個のうち赤が $5$ 個なら $\frac5{20}=\frac14$。赤以外の個数を分母にするのではありません。`,
  m`全体 $30$ 人のうち、徒歩で通う人が $12$ 人です。徒歩の人の割合は？`,
  m`全体の $30$ 人を基準にして、$\frac{12}{30}=\frac25$。百分率では $40\%$ です。`);
 add("ma-divisors-primes","multiple-factor","整数の何倍かを示す",
  m`$d$ の倍数なら、$d$ と整数の積に書けます。たとえば整数 $n$ について、$8n-12=4(2n-3)$。$2n-3$ が整数なので、これは $4$ の倍数です。`,
  m`整数 $n$ について、$9n+6$ が $3$ の倍数になる理由は？`,
  m`$9n+6=3(3n+2)$ と書け、$3n+2$ は整数だからです。`);
 add("jr-order-powers","natural-power","底と指数",
  m`正の整数 $n$ に対して、$a^n$ は $a$ を $n$ 個並べた積です。たとえば $4^3=4\times4\times4=64$。`,
  m`$5^3$ を掛け算で表し、値を求めなさい。`,
  m`$5$ を $3$ 個掛けて $5\times5\times5=125$ です。`);
 add("jr-area-volume","disk-area","半径から円の面積を求める",
  m`半径 $r$ の円の面積は $\pi r^2$。半径を $2$ 倍にすると、面積は $2^2=4$ 倍になります。`,
  m`直径 $6$ の円の面積は？`,
  m`直径の半分が半径なので、$r=3$。面積は $\pi\cdot3^2=9\pi$ です。`);
 add("jr-area-volume","rectangle","長方形の面積",
  m`長方形の面積は、隣り合う垂直な二辺の長さを掛けて求めます。横 $3$、縦 $2$ なら $3\cdot2=6$。グラフ上の長方形でも「区間の幅」と「高さ」を掛けます。`,
  m`横が $\frac12$、縦が $3$ の長方形の面積は？`,
  m`$\frac12\cdot3=\frac32$。三角形や錐と違い、さらに半分や三分の一にはしません。`);
 add("jr-square-roots","squared","根号と二乗",
  m`非負の数 $a$ に対して、$\sqrt a$ は二乗すると $a$ になる非負の数です。したがって $(\sqrt a)^2=a$。例えば $(\sqrt5)^2=5$ です。`,
  m`$(\sqrt7)^2$ と $\sqrt{7^2}$ をそれぞれ求めなさい。`,
  m`どちらも $7$。ただし、一般の実数 $x$ については $\sqrt{x^2}=|x|$ なので、負の $x$ でそのまま $x$ とはできません。`);
 add("m1-absolute-distance","two-points","数直線上の二点間の距離",
  m`二点の座標の差は、引く順序によって符号が変わります。距離にするときは絶対値を取り、$2$ と $-1$ の間なら $|2-(-1)|=3$。逆順でも $|-1-2|=3$ です。`,
  m`数直線上の二点 $-4,2$ の間の距離は？`,
  m`$|2-(-4)|=|6|=6$。`);
 add("cubic-expansion","binomial-cube","括弧全体の三乗を展開する",
  m`$(x+h)^3=(x+h)^2(x+h)$。まず二乗を展開して $\left(x^2+2xh+h^2\right)(x+h)$ とします。掛けて同類項をまとめると $x^3+3x^2h+3xh^2+h^3$ です。`,
  m`$(x+5)^3$ を展開しなさい。`,
  m`$h=5$ として $x^3+3x^2\cdot5+3x\cdot5^2+5^3=x^3+15x^2+75x+125$。`);
}
