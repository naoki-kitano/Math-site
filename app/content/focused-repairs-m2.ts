import type { FocusedRepair } from "./local-repair";
import {variationRepairs} from "./variation-chapter";
const m = String.raw;

export const focusedRepairsM2: FocusedRepair[] = [
  ...variationRepairs,
  {
    ids: [
      "cubic-expansion-2-v1", "cubic-expansion-8-v1",
    ],
    title: "狙った次数を作る",
    text: m`$(x+a)^3$ は同じ括弧三つの積です。例えば $x^2$ を作るには $x$ を二つ、$a$ を一つ選びます。$a$ を選ぶ位置は三通りなので、まとめた項は $3ax^2$ です。`,
  },
  {
    ids: ["cubic-expansion-3-v1"],
    title: "最も高い次数を作る",
    text: m`$(ax+b)^3$ では、一つでも $b$ を選ぶと $x$ は二つ以下です。三次の項はすべて $ax$ を選ぶ一通りだけで、$(ax)^3=a^3x^3$ です。`,
  },
  {
    ids: [
      "cubic-factorization-8-v1", "cubic-factorization-9-v1",
      "cubic-factorization-11-v1",
    ],
    title: "両端から三乗の候補を作る",
    text: m`$x^3-12x^2+48x-64$ は両端が $x^3$ と $(-4)^3$。$(x-4)^3$ の中の二項は $3x^2(-4)$ と $3x(-4)^2$ で、元の式と一致します。`,
  },
  {
    ids: [
      "binomial-meaning-2-v1", "binomial-coefficient-2-v1",
    ],
    title: "必要な文字から数える",
    text: m`$(x+a)^n$ では、各括弧から $x$ か $a$ を一つ選びます。$x^k$ を作るには $k$ 個から $x$ を選ぶので、残る $n-k$ 個から $a$ を選びます。`,
  },
  {
    ids: [
      "binomial-meaning-3-v1", "binomial-meaning-8-v1",
    ],
    title: "一通りの積を作る",
    text: m`$(a+b)^4$ で一番目だけ $b$ を選ぶと、積は $baaa=a^3b$。どの位置を選ぶかがすでに決まっている間は、選び方の数を掛けません。`,
  },
  {
    ids: [
      "binomial-meaning-4-v1", "binomial-meaning-5-v1",
      "binomial-meaning-6-v1", "binomial-meaning-7-v1",
      "binomial-meaning-10-v1", "binomial-meaning-11-v1",
      "binomial-coefficient-4-v1", "binomial-coefficient-5-v1",
      "binomial-coefficient-6-v1", "binomial-coefficient-7-v1",
      "binomial-coefficient-10-v1", "chapter-one-check-8-v1", "chapter-one-check-14-v1",
    ],
    title: "同じ項になる選び方を数える",
    text: m`$(x+3)^3$ で $x$ の項を作るには、一つの括弧から $x$、残りから $3$ を選びます。一通りの積は $9x$。$x$ を選ぶ場所は $ {}_3 C_1=3$ 通りなので、$x$ の係数は $9\times3=27$ です。`,
  },
  {
    ids: [
      "binomial-meaning-9-v1", "binomial-coefficient-9-v1",
    ],
    title: "文字を一つも選ばない",
    text: m`定数項には $x$ がありません。例えば $(2x-1)^3$ なら、三つの括弧すべてから $-1$ を選んだ積 $(-1)^3$ が定数項です。`,
  },
  {
    ids: ["binomial-coefficient-3-v1"],
    title: "負号が残るかを数える",
    text: m`$-1$ をいくつも掛けるとき、$(-1)(-1)=1$ なので、負号が偶数個なら対になって消えます。奇数個なら一つ残り、積は $-1$ になります。`,
  },
  {
    ids: ["polynomial-division-2-v1"],
    title: "先頭の項を消す商を選ぶ",
    text: m`例えば $4x^3$ で始まる式を $2x+1$ で割ります。$2x$ に何を掛ければ $4x^3$ になるかを考えると、商の先頭は $4x^3\div2x=2x^2$ です。`,
  },
  {
    ids: ["polynomial-division-3-v1"],
    title: "どこまで割れるかを見る",
    text: m`割る式と同じ次数以上の項が残れば、さらに商を立てられます。最後の余りは $0$ か、割る式より次数の低い式です。`,
  },
  {
    ids: ["polynomial-division-9-v1"],
    title: "積を引いた残りを読む",
    text: m`割られる式を $A$、割る式を $B$、商を $Q$ とすると、余りは $A-BQ$。例えば $A=BQ-5$ なら、残るのは符号も含めて $-5$ です。`,
  },
  {
    ids: ["rational-product-3-v1"],
    title: "分数の積を一つにする",
    text: m`積では分子どうし、分母どうしを掛けます。例えば $b,c\ne0$ のとき $\dfrac ab\cdot\dfrac bc=\dfrac{ab}{bc}$ です。共通の因数 $b$ を上下から除けます。`,
  },
  {
    ids: [
      "rational-product-4-v1", "rational-product-5-v1",
      "rational-product-10-v1",
    ],
    title: "分子どうし、分母どうしを掛ける",
    text: m`$\dfrac{x+4}{x-5}\cdot\dfrac{x-5}{x+6}$ では、元の分母から $x\ne5,-6$。積の分子と分母にある $x-5$ を約分すると $\dfrac{x+4}{x+6}$。除いた値はそのままです。`,
  },
  {
    ids: [
      "identities-2-v1", "identities-3-v1",
      "identities-4-v1", "identities-5-v1",
    ],
    title: "同じ次数どうしを比べる",
    text: m`多項式がどの $x$ でも等しくなるには、展開して同じ次数の係数がすべて等しくなる必要があります。例えば $ax+b=1+6x$ なら $a=6,\ b=1$ です。`,
  },
  {
    ids: ["identities-8-v1"],
    title: "一つの値での一致と恒等式",
    text: m`例えば $x+3$ と $2x$ は $x=3$ では同じですが、$x=2$ では $5$ と $4$ です。恒等式なら、どの値を入れても一致します。`,
  },
  {
    ids: ["equalities-2-v1"],
    title: "一次の項を探す",
    text: m`$(x+a)^2=(x+a)(x+a)$ では、$x$ を一つだけ選ぶ積が $ax$ と $xa$ の二つです。これを合わせた $2ax$ が一次の項です。`,
  },
  {
    ids: ["equalities-3-v1"],
    title: "与えられた和や差を作る",
    text: m`和が分かっていれば $(a+b)^2$、差が分かっていれば $(a-b)^2$ を展開します。目的の $a^2+b^2$ と比べ、余分な $2ab$ や $-2ab$ を打ち消します。`,
  },
  {
    ids: [
      "equalities-7-v1", "equalities-11-v1",
    ],
    title: "与えられた和を二乗する",
    text: m`$a+b=3$ のとき、$(a+b)^2=9$。左辺を展開して $a^2+2ab+b^2=9$ なので、$a^2+b^2=9-2ab$ です。`,
  },
  {
    ids: ["equalities-8-v1"],
    title: "分母の条件を確認してそろえる",
    text: m`$a,b\ne0$ なら分母を $ab$ にそろえられます。$\dfrac1a-\dfrac1b=\dfrac{b-a}{ab}$。$a$ が複数の項からなる場合は、全体に負号が掛かります。`,
  },
  {
    ids: ["equalities-9-v1"],
    title: "差をとって等しさを示す",
    text: m`例えば $U-V=0$ なら、両辺に $V$ を足して $U=V$ です。二つの式を別々に変形する代わりに、差をとって打ち消すこともできます。`,
  },
  {
    ids: ["inequalities-2-v1"],
    title: "どちらから引くか決める",
    text: m`$A\ge B$ を示したいとき、両辺から $B$ を引けば $A-B\ge0$。大きいと示したい側からもう一方を引けば、差が $0$ 以上かを調べられます。`,
  },
  {
    ids: ["amgm-2-v1"],
    title: "消せる因数を見つける",
    text: m`$u\ne0$ なら $u\cdot\dfrac au=\dfrac{ua}u$ です。分子と分母を同じ $u$ で割れるので、残るのは $a$ です。`,
  },
  {
    ids: [
      "amgm-4-v1", "amgm-5-v1",
      "amgm-6-v1", "amgm-10-v1",
    ],
    title: "積を一定にする",
    text: m`正の二数 $a,b$ では $a+b\ge2\sqrt{ab}$ で、等号は $a=b$ のときです。$x>0$ なら $x$ と $\dfrac{25}{x}$ の積は常に $25$。和は $10$ 以上で、$x=\dfrac{25}{x}$、つまり $x=5$ のとき最小です。`,
  },
  {
    ids: [
      "amgm-7-v1", "amgm-11-v1",
    ],
    title: "和から積の上限を出す",
    text: m`正の二数 $a,b$ では $2\sqrt{ab}\le a+b$ で、等号は $a=b$ のときです。和が $6$ なら $\sqrt{ab}\le3$ なので $ab\le9$。$a=b=3$ のとき等号が成り立ち、最大値は $9$ です。`,
  },
  {
    ids: ["amgm-9-v1"],
    title: "その値を実際にとるか",
    text: m`例えば $x>0$ で $x^2\ge0$ ですが、$x^2=0$ となる $x$ は許されません。最小値を決めるには、下回らないことと、その値をとることの両方が必要です。`,
  },
  {
    ids: ["chapter-one-check-2-v1"],
    title: "二つの項の指数をそろえる",
    text: m`例えば $x^3-27$ は $x^3-3^3$ です。三乗の差 $a^3-b^3$ と見れば、$a-b$ を因数として取り出せます。`,
  },
  {
    ids: ["chapter-one-check-3-v1"],
    title: "共通の分母を作る",
    text: m`分母が $a,b$ でどちらも $0$ でないなら、$ab$ が共通の分母になります。$\dfrac1a$ には上下に $b$ を、$\dfrac1b$ には上下に $a$ を掛けてから引きます。`,
  },
  {
    ids: [
      "complex-numbers-2-v1", "complex-numbers-4-v1",
      "complex-numbers-5-v1", "complex-numbers-10-v1",
    ],
    title: "実数の部分と虚数単位の係数",
    text: m`実数 $a,b$ に対し、$a+bi$ の実部は $a$、虚部は $b$ です。たとえば $3i=0+3i$ の実部は $0$、虚部は $3$ です。`,
  },
  {
    ids: [
      "complex-numbers-3-v1", "complex-numbers-8-v1",
    ],
    title: "実部どうし、虚部どうしで比べる",
    text: m`$a,b,c,d$ が実数のとき、$a+bi=c+di$ は $a=c$ かつ $b=d$ ということです。例えば $-2i$ の虚部は $-2$ で、負号も含めます。`,
  },
  {
    ids: ["complex-numbers-6-v1"],
    title: "純虚数の条件を分ける",
    text: m`$a+bi$（$a,b$ は実数）が純虚数になるには、実部 $a$ が $0$ で、虚部 $b$ が $0$ でないことが必要です。両方が $0$ なら実数の $0$ です。`,
  },
  {
    ids: [
      "complex-numbers-9-v1", "complex-numbers-11-v1",
    ],
    title: "実部どうし、虚部どうしを比べる",
    text: m`二つの複素数が等しいのは、実部どうし、虚部どうしがそれぞれ等しいときに限ります。$u,v$ が実数で $(u+2)+(v-1)i=1+5i$ なら、$u+2=1$ と $v-1=5$ から $u=-1,v=6$ です。`,
  },
  {
    ids: ["complex-arithmetic-1-v1"],
    title: "虚部の符号だけを変える",
    text: m`共役な二数は、実部が同じで虚部の符号が反対です。例えば $-3+2i$ の共役は $-3-2i$ で、足すと虚部が打ち消されます。`,
  },
  {
    ids: ["complex-arithmetic-3-v1"],
    title: "共役な二数の積を取る",
    text: m`和と差の積を使えば、$(a+bi)(a-bi)=a^2-(bi)^2$ です。$i^2=-1$ なので、最後は $a^2+b^2$ になります。`,
  },
  {
    ids: [
      "complex-arithmetic-4-v1", "complex-arithmetic-5-v1",
    ],
    title: "実部と虚部を別々に計算する",
    text: m`$(4+2i)-(1+5i)$ では、実部は $4-1$、虚部は $2-5$ です。引く符号を両方に付けるので、答えは $3-3i$ です。`,
  },
  {
    ids: [
      "complex-arithmetic-8-v1", "complex-arithmetic-9-v1",
      "complex-arithmetic-11-v1",
    ],
    title: "共役を掛けて分母を実数にする",
    text: m`$a,b$ が同時に $0$ でない実数なら、$(a+bi)(a-bi)=a^2+b^2>0$。$\dfrac{1}{3+i}$ の分子と分母に $3-i$ を掛けると、$\dfrac{3-i}{3^2+1^2}=\dfrac{3-i}{10}$ です。`,
  },
  {
    ids: ["quadratic-equations-2-v1"],
    title: "一次の係数の符号を変える",
    text: m`$ax^2+bx+c=0$ の解の公式には $-b$ が入ります。例えば一次の項が $-5x$ なら、係数は $b=-5$、その符号を変えた $-b$ は $5$ です。`,
  },
  {
    ids: ["discriminant-2-v1"],
    title: "判別式に係数を入れる",
    text: m`$ax^2+bx+c=0$ の判別式は $b^2-4ac$。例えば $2x^2-x+2=0$ なら、一次の係数は $-1$ です。$(-1)^2-4\cdot2\cdot2=-15$ と計算します。`,
  },
  {
    ids: [
      "discriminant-3-v1", "discriminant-4-v1",
      "discriminant-5-v1", "discriminant-6-v1",
      "discriminant-7-v1", "discriminant-8-v1",
      "discriminant-9-v1", "discriminant-10-v1",
      "discriminant-11-v1",
    ],
    title: "解の公式の根号を見る",
    text: m`実数係数の $ax^2+bx+c=0$（$a\ne0$）で、$D=b^2-4ac$ とおくと $x=\dfrac{-b\pm\sqrt D}{2a}$。$D>0$ なら異なる二つの実数解、$D=0$ なら重解、$D<0$ なら異なる二つの虚数解です。`,
  },
  {
    ids: [
      "root-relations-2-v1", "root-relations-3-v1",
      "root-relations-4-v1", "root-relations-5-v1",
    ],
    title: "二つの解と係数を結ぶ",
    text: m`$ax^2+bx+c=0$（$a\ne0$）の二解を $\alpha,\beta$ とします。$a(x-\alpha)(x-\beta)$ を展開すると、一次の係数は $-a(\alpha+\beta)$、定数項は $a\alpha\beta$。したがって和は $-\dfrac ba$、積は $\dfrac ca$ です。`,
  },
  {
    ids: ["root-relations-9-v1"],
    title: "同じ因数も二つ分ある",
    text: m`$(x-u)(x-v)=0$ の二つの解の和は $u+v$ です。$u=v$ のときも二つの因数があるので、和は $u+u=2u$ です。`,
  },
  {
    ids: [
      "equation-from-roots-3-v1", "chapter-two-check-8-v1",
    ],
    title: "一次の係数と解の和",
    text: m`二次の係数を $a\ne0$、解を $\alpha,\beta$ として、$a(x-\alpha)(x-\beta)$ を展開します。一次の係数は $b=-a(\alpha+\beta)$ なので、解の和は $-\dfrac ba$ です。`,
  },
  {
    ids: ["remainder-theorem-2-v1"],
    title: "文字の場所に同じ値を入れる",
    text: m`例えば $P(x)=x^2+x$ なら、$P(-3)$ はすべての $x$ を $-3$ に替えた値です。括弧を使って $(-3)^2+(-3)=6$ です。`,
  },
  {
    ids: ["remainder-theorem-9-v1"],
    title: "余りを使って係数を決める",
    text: m`$x-a$ で割った余りが $r$ なら $P(a)=r$ です。例えば $P(x)=x^2+c$ なら $a^2+c=r$。係数を一つだけ含む式にできます。`,
  },
  {
    ids: ["factor-theorem-2-v1"],
    title: "商の次数を一つ下げる",
    text: m`$P(a)=0$ なら $x-a$ で割り切れ、$P(x)=(x-a)Q(x)$ となります。三次式なら商は二次式です。因数分解を完了するには、この商もさらに分解できるか調べます。`,
  },
  {
    ids: ["factor-theorem-3-v1"],
    title: "条件を係数の方程式にする",
    text: m`$P(t)=0$ なら $P(x)$ のすべての $x$ に $t$ を入れます。例えば $P(x)=x^2+kx+3$、$P(1)=0$ なら $1+k+3=0$。残る文字は $k$ だけです。`,
  },
  {
    ids: ["factor-theorem-6-v1"],
    title: "共通因数の次に和と積を見る",
    text: m`まず全項に共通する因数をくくります。残った式が $x^2+px+q$ なら、和が $p$、積が $q$ となる二数を探して、さらに二つの一次式に分けます。`,
  },
  {
    ids: ["higher-equations-2-v1"],
    title: "積が0になる場合を残す",
    text: m`$AB=0$ なら $A=0$ または $B=0$ です。$A$ が $0$ かもしれないのに両辺を $A$ で割ると、$A=0$ のときの解を落とします。`,
  },
  {
    ids: ["higher-equations-3-v1"],
    title: "判別式の符号を見る",
    text: m`実数係数の二次方程式では、解の公式の根号の中が $D=b^2-4ac$ です。正なら異なる二つの実数解、$0$ なら重解、負なら異なる二つの虚数解です。`,
  },
  {
    ids: [
      "higher-equations-4-v1", "higher-equations-5-v1",
      "higher-equations-10-v1",
    ],
    title: "先に共通の文字でくくる",
    text: m`$x^3-16x=0$ を $x$ で割ると、$x=0$ が抜けます。$x(x-4)(x+4)=0$ とくくれば、どれかの因数が $0$ なので、解は $0,4,-4$ です。`,
  },
  {
    ids: ["higher-equations-6-v1"],
    title: "同じ括弧ができるようにくくる",
    text: m`例えば $x^3+x^2-9x-9$ は $x^2(x+1)-9(x+1)$ です。$(x+1)(x^2-9)$ と書けるので、値が $0$ になるのはどちらかの因数が $0$ のときです。`,
  },
  {
    ids: [
      "higher-equations-7-v1", "higher-equations-11-v1",
    ],
    title: "二次方程式にしてから戻す",
    text: m`$x^4-34x^2+225=0$ は、$t=x^2$ とおくと $(t-9)(t-25)=0$。$x^2=9$ または $x^2=25$ に戻すと、解は $x=\pm3,\pm5$ です。`,
  },
  {
    ids: ["higher-equations-8-v1"],
    title: "四乗を二乗の二乗と見る",
    text: m`$x^4-a^2=(x^2-a)(x^2+a)$ です。$a>0$ なら $x^2=a$ から実数解が二つ、$x^2=-a$ から $i^2=-1$ を使って虚数解が二つ出ます。`,
  },
  {
    ids: ["higher-equations-9-v1"],
    title: "三乗の和を二つの因数に分ける",
    text: m`$x^3+a^3=(x+a)(x^2-ax+a^2)$ です。積が $0$ なら、一次式も二次式もそれぞれ $0$ とおいて調べます。二次式では平方完成や解の公式を使えます。`,
  },
  {
    ids: ["chapter-two-check-2-v1"],
    title: "割る式の値を0にする",
    text: m`$P(x)=(x-a)Q(x)+r$ と表すと、$x=a$ で商を掛けた部分が消えます。だから $x-a$ で割った余りは $P(a)$ です。`,
  },
  {
    ids: [
      "chapter-two-check-3-v1", "chapter-two-check-11-v1",
    ],
    title: "割り切れるかを代入で調べる",
    text: m`$x-a$ で割った余りは $P(a)$ です。$P(a)=0$ なら割り切れるので、$x-a$ が因数です。$P(a)\ne0$ なら因数ではありません。`,
  },
  {
    ids: ["chapter-two-check-5-v1"],
    title: "実部と虚部の両方を引く",
    text: m`$(a+bi)-(c+di)$ は $(a-c)+(b-d)i$ です。引く側の虚部が負なら、例えば $4-(-1)=5$ のように足し算に変わります。`,
  },
  {
    ids: ["chapter-two-check-14-v1"],
    title: "積を展開して実数に戻す",
    text: m`二つの括弧を展開し、$i$ が二つ掛かった項は $i^2=-1$ で実数に直します。例えば $3i\cdot2i=6i^2=-6$ です。最後に実部と虚部を分けてまとめます。`,
  },
  {
    ids: ["chapter-two-check-17-v1"],
    title: "解を求めずに二乗の和を作る",
    text: m`二次方程式 $ax^2+bx+c=0$（$a\ne0$）の二つの解の和は $s=-\dfrac ba$、積は $p=\dfrac ca$。和を二乗すると積が二回入るので、二乗の和は $s^2-2p$ です。`,
  },
  {
    ids: ["chapter-two-check-20-v1"],
    title: "同じ因数を二組から作る",
    text: m`前半と後半で別々にくくり、$x^2(x+a)-b^2(x+a)$ にできれば、共通の $x+a$ を取り出せます。残る $x^2-b^2$ も平方の差です。`,
  },
  {
    ids: ["p-guide-1-v1","p-practice-1-v1","p-practice-2-v1","p-review-membership-v1"],
    title: "横を式に入れ、縦と比べる",
    text: m`点 $(3,6)$ は $y=2x+2$ 上にあるでしょうか。$x=3$ での高さは $2\cdot3+2=8$。点の高さ $6$ とは違うので、点は直線上にありません。`,
  },
  {
    ids: ["p-guide-2-v1","p-practice-3-v1","p-review-coordinate-v1"],
    title: "縦の座標が決まる式",
    text: m`点 $(-3,b)$ が $y=2x+2$ 上にあるなら、最初の数を $x$ に、次の文字を $y$ に入れます。$b=2\cdot(-3)+2$ なので $b=-4$ です。`,
  },
  {
    ids: ["p-practice-6-v1"],
    title: "傾きはそのままで切片を求める",
    text: m`直線 $y=2x+c$ が点 $(3,8)$ を通るなら、$8=2\cdot3+c$ です。両辺から $6$ を引くと $c=2$。この分だけ直線 $y=2x$ を上げると、点に重なります。`,
  },
  {
    ids: [
      "coordinate-conditions-guided-coordinate-conditions-1-v1", "coordinate-conditions-practice-coordinate-conditions-1-v1",
      "coordinate-conditions-practice-coordinate-conditions-3-v1", "coordinate-conditions-practice-coordinate-conditions-5-v1",
      "coordinate-conditions-review-coordinate-conditions-1-v1",
    ],
    title: "横の座標を式に入れる",
    text: m`$y=f(x)$ 上の点で $x=t$ とおくと、縦の座標は $f(t)$。例えば $y=3x-1$、$1\le x\le4$ なら、点は $(t,3t-1)$ で $1\le t\le4$ です。`,
  },
  {
    ids: ["coordinate-conditions-practice-coordinate-conditions-4-v1"],
    title: "決めた座標を代入する",
    text: m`例えば直線 $2x+y=6$ で $y=t$ とおくと、$2x+t=6$ より $x=\dfrac{6-t}2$ です。どの実数 $t$ でも $x$ が決まり、その点は直線上にあります。`,
  },
  {
    ids: [
      "section-points-ready-external-section-1-v1", "section-points-guided-external-section-1-v1",
    ],
    title: "外分では距離の差を見る",
    text: m`外分点は、近い方の端の外にあります。$AP:PB=4:1$ なら $B$ の先で、$AB=AP-PB$ が比の $3$ 個分です。$B$ から先へ、横も縦も $A$ から $B$ への変化の $\dfrac13$ だけ進みます。`,
  },
  {
    ids: ["line-equations-practice-line-through-points-3-v1"],
    title: "通る点からの変化を使う",
    text: m`点 $(a,b)$ から $(x,y)$ までの横の変化は $x-a$、縦の変化は $y-b$ です。傾きが $m$ なら、縦の変化は横の変化の $m$ 倍なので $y-b=m(x-a)$ です。`,
  },
  {
    ids: ["parallel-perpendicular-ready-parallel-line-1-v1"],
    title: "平行な二直線の変化を比べる",
    text: m`傾きのある平行な二直線では、横に $1$ 進んだときの縦の変化が同じです。切片が違っても、傾きは変わりません。`,
  },
  {
    ids: [
      "parallel-perpendicular-guided-parallel-line-1-v1", "parallel-perpendicular-practice-parallel-line-1-v1",
      "parallel-perpendicular-practice-parallel-line-2-v1", "parallel-perpendicular-practice-parallel-line-3-v1",
      "parallel-perpendicular-review-parallel-line-1-v1",
    ],
    title: "平行な直線の傾きをそろえる",
    text: m`$y=3x+1$ に平行なら傾きは $3$。点 $(2,4)$ を通るなら、$y=3x+b$ に代入して $4=6+b$。したがって $y=3x-2$ です。`,
  },
  {
    ids: ["parallel-perpendicular-practice-perpendicular-line-2-v1"],
    title: "縦と横の直線が交わる角",
    text: m`$x=-5$ は縦の直線です。これに垂直な直線は横向きなので、点 $(3,-1)$ を通るなら $y=-1$。逆に、横の直線に垂直でこの点を通る直線は $x=3$ です。`,
  },
  {
    ids: ["circle-completing-square-ready-circle-completing-square-2-v1"],
    title: "括弧の中がともに0になる点",
    text: m`円 $(x-3)^2+(y+4)^2=25$ の中心では二つの括弧の中がともに $0$。中心は $(3,-4)$ で、半径は右辺の正の平方根 $5$ です。`,
  },
  {
    ids: ["circle-completing-square-review-circle-completing-square-2-v1"],
    title: "円の式から距離を読む",
    text: m`$x^2+y^2$ は原点からの距離の二乗です。例えば $x^2+y^2=9$ は原点から距離 $3$ の点の集まりなので、中心は $(0,0)$、半径は $3$ です。`,
  },
  {
    ids: ["circle-line-position-ready-circle-line-position-2-v1"],
    title: "垂線の足がどこにあるか",
    text: m`中心から直線への距離 $d$ は、直線上で中心に最も近い点までの距離です。半径 $r$ に対し $d>r$ なら共有点はなく、$d=r$ なら接して $1$ 個、$d<r$ なら $2$ 個です。`,
  },
  {
    ids: [
      "circle-tangents-ready-tangent-at-point-1-v1", "circle-tangents-practice-tangent-at-point-1-v1",
      "circle-tangents-practice-tangent-at-point-2-v1",
    ],
    title: "半径と直交する向き",
    text: m`円の接線は接点を通り、その点への半径に垂直です。中心が原点で接点が $(0,-4)$ なら、半径は縦向き。接線は横向きで、縦の座標は一定なので $y=-4$ です。`,
  },
  {
    ids: ["circle-tangents-ready-tangents-from-point-1-v1"],
    title: "接するときの距離を書く",
    text: m`$(a,0)$ を通り傾きが $m$ の直線は $y=m(x-a)$ です。$mx-y-ma=0$ に直すと、原点からの距離は $\dfrac{\lvert ma\rvert}{\sqrt{m^2+1}}$。接するときは半径に等しくなります。`,
  },
  {
    ids: ["circle-tangents-guided-tangent-at-point-1-v1"],
    title: "接点から垂直な直線を引く",
    text: m`円の接線と接点への半径は垂直です。半径の傾きが $m\ne0$ なら接線の傾きは $-\dfrac1m$。接点を $(a,b)$ とすれば $y-b=-\dfrac1m(x-a)$ です。`,
  },
  {
    ids: ["two-circle-position-ready-two-circle-position-2-v1"],
    title: "二つの半径を足すか引くか",
    text: m`外側で接するなら中心間距離は半径の和、内側で接するなら半径の差の絶対値です。どちらの接し方でも、中心が異なる二円の共有点は $1$ 個だけです。`,
  },
  {
    ids: ["circle-common-chord-ready-circle-common-chord-2-v1"],
    title: "共通点の座標をそろえる",
    text: m`共通点は両方の円の式を同時に満たします。式を $F=0,\ G=0$ と書いておけば、その点で両方とも $0$ です。定数倍や和、差を作るときも、同じ座標を代入します。`,
  },
  {
    ids: ["locus-equations-guided-distance-ratio-locus-1-v1"],
    title: "距離の比を座標で表す",
    text: m`異なる二点 $A,B$ に対し $PA=kPB$（$k>0,\ k\ne1$）なら、二乗して $PA^2=k^2PB^2$。距離の二乗を座標の差の二乗和で表し、展開して平方完成します。逆をたどるときは、両辺が負でないことを使います。`,
  },
  {
    ids: ["inequality-regions-ready-half-plane-region-1-v1"],
    title: "境界上の点も含むか",
    text: m`左右が等しくなる点が境界です。不等号を等号に替えて境界線の式を作ります。元の不等号が $\le,\ge$ なら境界を含み、$<,>$ なら含みません。`,
  },
  {
    ids: [
      "trig-radians-practice-to-degree-v1", "trig-radians-review-negative-v1",
    ],
    title: "ラジアンから度へ",
    text: m`半回転は $\pi$ ラジアンで $180^\circ$。例えば $\dfrac\pi5$ ラジアンは $180^\circ\div5=36^\circ$ です。負の角でも同じ換算をし、同じ向きの角なら $360^\circ$ の整数倍だけずらせます。`,
  },
  {
    ids: [
      "trig-radians-practice-negative-v1", "trig-radians-practice-overturn-v1",
    ],
    title: "一周ずつ戻す",
    text: m`角に $2\pi$ の整数倍を足しても向きは変わりません。例えば $-\dfrac{\pi}{4}$ に一周を足すと $-\dfrac{\pi}{4}+\dfrac{8\pi}{4}=\dfrac{7\pi}{4}$。これは $0$ 以上 $2\pi$ 未満です。`,
  },
  {
    ids: ["trig-radians-review-sector-v1"],
    title: "弧の長さを半径で割る",
    text: m`半径 $r>0$、弧の長さ $l$ なら、中心角は $\theta=\dfrac lr$ ラジアンです。面積は円全体の $\dfrac{\theta}{2\pi}$ 倍なので、$\dfrac12r^2\theta$ で求められます。`,
  },
  {
    ids: [
      "trig-unit-circle-ready-top-v1", "trig-unit-circle-practice-bottom-v1",
      "trig-unit-circle-practice-left-v1",
    ],
    title: "単位円の点を読む",
    text: m`単位円の右端から、正の角なら反時計回りに進みます。点が $(x,y)$ なら $\cos\theta=x$、$\sin\theta=y$。$\tan\theta=\dfrac yx$ は $x=0$ では定義できません。`,
  },
  {
    ids: [
      "trig-unit-circle-guided-ratio-v1", "trig-unit-circle-practice-quadrant-v1",
    ],
    title: "座標の比から正接を読む",
    text: m`単位円上の点を $(x,y)$ とすると、$\cos\theta=x$、$\sin\theta=y$。$x\ne0$ のとき $\tan\theta=\dfrac yx$ です。二つの座標がともに正かともに負なら商は正、異符号なら負です。`,
  },
  {
    ids: [
      "trig-unit-circle-guided-triangle-v1", "trig-unit-circle-practice-quarter-v1",
      "trig-unit-circle-practice-third-v1",
    ],
    title: "特別な角を直角三角形で作る",
    text: m`$\dfrac\pi6,\dfrac\pi3$ は正三角形を半分にし、$\dfrac\pi4$ は正方形を対角線で分けます。三平方の定理で三辺をそろえたら、角の向かいの辺を $a$、隣の辺を $b$、斜辺を $c$ として、正弦は $\dfrac ac$、余弦は $\dfrac bc$、正接は $\dfrac ab$ です。`,
  },
  {
    ids: ["trig-unit-circle-review-axis-v1"],
    title: "正接の分母が0になるとき",
    text: m`正接の分母は単位円上の点の横の座標です。円の真上と真下では横が $0$、縦が $\pm1$。横の座標で割れないので、そこに対応する角で正接は定義されません。`,
  },
  {
    ids: ["trig-angle-change-practice-tangent-v1", "trig-angle-change-review-negative-cosine-v1"],
    title: "座標から商を作る",
    text: m`基準角の横と縦の長さに、象限に合う符号を付けます。単位円上の点が $(x,y)$ なら余弦は $x$。$x\ne0$ のとき、正接は $\dfrac yx$ です。`,
  },
  {
    ids: ["trig-angle-change-practice-turn-v1"],
    title: "一周分を引く",
    text: m`一周すると単位円上の点は同じ位置に戻ります。角から $2\pi$ を引いても、横の座標である余弦の値は変わりません。`,
  },
  {
    ids: ["trig-angle-change-practice-complement-cosine-v1"],
    title: "直角だけ回す",
    text: m`反時計回りに直角だけ回すと、上向きが左向きになります。$(x,y)$ は $(-y,x)$ に移るので、新しい横の座標は元の縦の座標の符号を変えた値です。`,
  },
  {
    ids: ["trig-synthesis-check-check-angle-change-v1","trig-synthesis-check-check-review-angle-change-v1"],
    title: "一周の差と反転",
    text: m`$2\pi-\alpha$ と $-\alpha$ は一周の差で、終辺が同じです。$\alpha$ の点 $(x,y)$ を横軸に関して反転した点 $(x,-y)$ から、縦の正弦と横の余弦を読みます。`,
  },
  {
    ids: ["trig-angle-change-guided-negative-v1"],
    title: "正負の角の点を見比べる",
    text: m`$\theta$ と $-\theta$ に対応する点は、単位円上で $x$ 軸について対称です。$(x,y)$ が $(x,-y)$ に移るので、余弦は同じで正弦の符号だけが反転します。`,
  },
  {
    ids: [
      "trig-identities-ready-square-v1", "trig-identities-ready-rewrite-v1",
    ],
    title: "二乗の和から片方を取り出す",
    text: m`単位円の式 $x^2+y^2=1$ に、$x=\cos\theta,\ y=\sin\theta$ を入れます。求めるのが二乗なら、片方の二乗を移項するだけで、角の位置から符号を選ぶ必要はありません。`,
  },
  {
    ids: ["trig-identities-practice-tangent-given-v1","trig-identities-practice-tangent-negative-v1"],
    title: "傾きから横の座標を求める",
    text: m`正接が定義されるとき、横の座標は $0$ ではありません。単位円の式を $\cos^2\theta$ で割ると $1+\tan^2\theta=\frac1{\cos^2\theta}$。余弦の二乗を求め、象限で符号を選びます。正弦は正接と余弦の積です。`,
  },
  {
    ids: ["trig-identities-practice-product-identity-v1"],
    title: "和と差の積",
    text: m`$(1-u)(1+u)=1-u^2$ です。$u$ が正弦なら残るのは余弦の二乗、$u$ が余弦なら正弦の二乗です。`,
  },
  {
    ids: ["trig-identities-review-identity-v1"],
    title: "分母を見て因数分解する",
    text: m`単位円の式で分子を $1-u^2$ に直すと、$(1-u)(1+u)$ と書けます。分母がこの一方なら、その因数が $0$ にならない範囲で約分できます。`,
  },
  {
    ids: ["trig-synthesis-check-check-identity-v1","trig-synthesis-check-check-review-identity-v1"],
    title: "積から分母の二乗を作る",
    text: m`和と差の積を $1-u^2$ と書くと、正弦と余弦の二乗の和が $1$ という関係が使えます。分子を分母の二乗に直し、分母が $0$ でないことを確かめて約分します。`,
  },
  {
    ids: ["trig-identities-practice-ratio-identity-v1"],
    title: "正弦と余弦で書き直す",
    text: m`$\cos\theta\ne0$ なら $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$。二乗して分母を $\cos^2\theta$ にそろえると、二乗の和が $1$ になる関係を使えます。`,
  },
  {
    ids: ["trig-graphs-ready-tangent-period-v1"],
    title: "半回転すると比が戻る",
    text: m`半回転すると、単位円上の点は $(x,y)$ から $(-x,-y)$ に移ります。$x\ne0$ なら $\dfrac{-y}{-x}=\dfrac yx$。同じ傾きになる次の点は正反対なので、正接の周期は $\pi$ です。`,
  },
  {
    ids: ["trig-graphs-guided-period-v1"],
    title: "中の角が一周する変化量",
    text: m`$y=\sin(ax)$（$a>0$）で $x$ が $T$ 増えると、中の角は $aT$ 増えます。角が一周すれば繰り返すので、$aT=2\pi$ を $T$ について解きます。`,
  },
  {
    ids: ["trig-graphs-guided-asymptote-v1"],
    title: "単位円の位置から漸近線へ",
    text: m`単位円の真上と真下に近づくと、余弦は $0$、正弦は $\pm1$ に近づくので、正接の絶対値は限りなく大きくなります。グラフの $x$ はその角なので、漸近線は $x=\dfrac\pi2+k\pi$（$k$ は整数）です。`,
  },
  {
    ids: [
      "trig-graphs-practice-amplitude-v1", "trig-graphs-review-wave-v1",
    ],
    title: "横は周期、縦は値の範囲",
    text: m`$y=4\cos(3x)+2$ なら、中の角 $3x$ が $2\pi$ 増えると一周するので、周期は $\dfrac{2\pi}3$。$-1\le\cos(3x)\le1$ の各辺を $4$ 倍して $2$ を足すと、$-2\le y\le6$ です。`,
  },
  {
    ids: ["trig-graphs-practice-negative-v1"],
    title: "縦の座標の符号を変える",
    text: m`$y=f(x)$ を $y=-f(x)$ にすると、どの点も横の座標を保って、縦の符号だけが変わります。例えば、$(1,2)$ は $(1,-2)$ に移ります。`,
  },
  {
    ids: ["trig-graphs-practice-shift-v1"],
    title: "同じ高さの点を追う",
    text: m`$y=\sin(x-a)$ で元の角 $u$ と同じ角を作るには、$x-a=u$ より $x=u+a$ です。どの点も横に $a$ だけ動き、点どうしの間隔や周期は変わりません。$x=0$ では中の角は $-a$ です。`,
  },
  {
    ids: ["trig-graphs-practice-tangent-branch-v1"],
    title: "正接の枝を三点でかく",
    text: m`中央の $x$ が $\pi$ の整数倍なら正接は $0$。そこから左と右へ $\dfrac\pi4$ ずつ動くと値は $-1,1$ です。左右へ $\dfrac\pi2$ 離れた直線を漸近線にして、三点を通る増加曲線をかきます。`,
  },
  {
    ids: ["trig-equations-practice-general-v1"],
    title: "全実数の解に広げる",
    text: m`単位円で正弦が $0$ なら左右の端、余弦が $0$ なら上下の端です。いずれも一つ目の角を $u$ とすれば、半回転ずつ進み、戻る角をすべて含めて $u+k\pi$（$k$ は整数）と書けます。`,
  },
  {
    ids: ["trig-inequalities-ready-sine-sign-v1"],
    title: "符号で半円を選ぶ",
    text: m`正弦は単位円の点の縦の座標、余弦は横の座標です。符号から上下か左右の半円を選び、等号がなければ座標が $0$ の端は除きます。`,
  },
  {
    ids: ["trig-inequalities-practice-value-range-v1"],
    title: "半径と座標の限界",
    text: m`半径 $1$ の円では、どの点も原点から横にも縦にも $1$ より遠くへは行けません。端にちょうど届く場合を含むかは、不等号で決まります。`,
  },
  {
    ids: ["trig-inequalities-ready-tangent-sign-v1", "trig-inequalities-practice-tangent-nonnegative-v1"],
    title: "傾きの符号",
    text: m`正接は原点から単位円の点への傾きです。右上がりなら正、右下がりなら負、水平なら $0$。垂直なときは定義されません。半回転ごとに同じ傾きになります。`,
  },
  {
    ids: ["trig-addition-ready-tan-denominator-v1"],
    title: "正接の和の公式を使える条件",
    text: m`二つの正接が定義されているか、$1-\tan\alpha\tan\beta$ が $0$ でないかを順に確かめます。分母が $0$ なら、和の角の半径は垂直です。`,
  },
  {
    ids: ["trig-addition-guided-tan-sum-v1"],
    title: "和の正接と分母の有理化",
    text: m`$\tan(\alpha+\beta)=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}$ は両方の正接が定義され、分母が $0$ でないときに使えます。分母が $\sqrt{a}-1$ なら、分母と分子に $\sqrt{a}+1$ を掛けます。`,
  },
  {
    ids: [
      "trig-addition-practice-sine-difference-v1", "trig-addition-practice-degree-v1",
      "trig-synthesis-check-check-review-addition-v1",
    ],
    title: "正弦と余弦を一つずつ掛ける",
    text: m`正弦の加法定理は $\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta$。角が和なら足し、差なら引きます。組み合わせる角を探すときは、分母や角の単位をそろえます。`,
  },
  {
    ids: ["trig-addition-practice-given-values-v1"],
    title: "和の公式に必要な四つの値",
    text: m`$\sin(\alpha+\beta)$ は $\sin\alpha\cos\beta+\cos\alpha\sin\beta$ です。不足する正弦や余弦は二乗の和が $1$ になることから求めます。二つの角が鋭角なら、いずれも正の値を選びます。`,
  },
  {
    ids: ["trig-double-half-ready-double-form-v1"],
    title: "正弦だけの式に直す",
    text: m`$\cos2\theta=\cos^2\theta-\sin^2\theta$ で $\cos^2\theta=1-\sin^2\theta$ と置くと、$1-2\sin^2\theta$ になります。余弦の符号を決める必要はありません。`,
  },
  {
    ids: ["trig-double-half-guided-double-cosine-v1"],
    title: "与えられた余弦だけで計算する",
    text: m`$\cos2\theta=\cos^2\theta-\sin^2\theta$ の右辺で $\sin^2\theta=1-\cos^2\theta$ とします。すると $2\cos^2\theta-1$ になり、正弦の符号を決める必要がありません。`,
  },
  {
    ids: ["trig-double-half-practice-double-tangent-v1"],
    title: "分母を確かめてから二倍角を使う",
    text: m`$t=\tan\theta$ が定義され、$1-t^2\ne0$ なら、正接の和の公式に同じ角を入れて $\tan2\theta=\dfrac{2t}{1-t^2}$ です。$1-t^2$ の符号も残します。`,
  },
  {
    ids: ["trig-double-half-practice-double-undefined-v1"],
    title: "倍にした角の余弦を見る",
    text: m`正接は正弦を余弦で割った値です。$\tan 2\theta$ の有無は $\cos2\theta$ で決まります。もとの $\tan\theta$ が定義されるかだけでは判定できません。`,
  },
  {
    ids: ["trig-synthesis-check-practice-synthesis-extrema-v1"],
    title: "一周で山と谷を一度ずつ通る",
    text: m`$u=\theta+\varphi$ とおくと、$0\le\theta<2\pi$ は $\varphi\le u<\varphi+2\pi$ に移ります。$\sin u$ が $1$ と $-1$ になる角をこの中で一つずつ選び、$\varphi$ を引いて元の角に戻します。`,
  },
  {
    ids: ["trig-synthesis-check-practice-synthesis-equation-zero-v1"],
    title: "高さが0の点を選ぶ",
    text: m`$R>0$ なら、$R\sin u=0$ は $\sin u=0$ と同じです。円が横軸と交わる角は $\pi$ の整数倍です。ずらした区間に入るものを選び、角を元に戻します。`,
  },
  {
    ids: ["trig-synthesis-check-guided-maximum-v1"],
    title: "係数の組から振幅を決める",
    text: m`$a\sin\theta+b\cos\theta$ を $R\sin(\theta+\phi)$ とします。$R=\sqrt{a^2+b^2}>0$ のとき、$\cos\phi=\dfrac aR,\ \sin\phi=\dfrac bR$ とすれば展開後の係数が一致します。角が実数全体を動くなら正弦は $\pm1$ をとり、最大値は $R$、最小値は $-R$ です。`,
  },
  {
    ids: ["trig-synthesis-check-check-guided-half-v1"],
    title: "半角の範囲が符号を決める",
    text: m`$\cos\theta=2\cos^2\dfrac\theta2-1$ より、$\cos^2\dfrac\theta2=\dfrac{1+\cos\theta}{2}$。ここで得るのは二乗です。元の角の範囲を半分にし、横の座標の符号を決めます。`,
  },
  {
    ids: ["exponent-extension-practice-root-rational-power-4-v1"],
    title: "奇数乗の根を取る",
    text: m`三乗すると、正の数は正、負の数は負です。例えば $\sqrt[3]{-8}$ は、$(-2)^3=-8$ になるので $-2$ です。実数の範囲で三乗根は一つに決まります。`,
  },
  {
    ids: ["exponent-laws-guided-base-rewrite-2-v1"],
    title: "底が合う形に書き換える",
    text: m`例えば $16^{\frac12}$ は $(2^4)^{\frac12}=2^2$ です。累乗の累乗では指数を掛けます。これで同じ底の累乗との積なら、指数を足せます。`,
  },
  {
    ids: ["exponent-laws-practice-base-rewrite-5-v1"],
    title: "積と和を見分ける",
    text: m`$a>0$ のとき、$a^m\cdot a^n=a^{m+n}$ です。整数の正の指数なら、同じ数を掛ける個数を合わせているからです。例えば $2+2^2=6$ は、$2\cdot2^2=8$ と違います。和では指数を足せません。`,
  },
  {
    ids: ["exponential-graph-ready-exp-points-monotonicity-1-v1"],
    title: "指数を横の座標に置く",
    text: m`$y=a^x$（$a>0,\ a\ne1$）で $x=0$ なら、底によらず $a^0=1$ です。ほかの点も、指定された $x$ を指数に入れて、$(x,a^x)$ の順に書きます。`,
  },
  {
    ids: ["exponential-graph-ready-exp-range-shift-1-v1"],
    title: "指数と累乗の範囲を分ける",
    text: m`$a>0,\ a\ne1$ なら、$a^x$ はどの実数 $x$ でも定義され、正の値をすべてとります。底が $0$ と $1$ の間では減少しますが、グラフが横軸に触れることはありません。`,
  },
  {
    ids: [
      "exponential-graph-practice-exp-points-monotonicity-5-v1", "exponential-graph-review-exp-points-monotonicity-6-v1",
    ],
    title: "底を見て増減を決める",
    text: m`$y=a^x$ は $a>1$ で増加し、$0<a<1$ で減少します。例えば $1<3$ なので、$4^1<4^3$ ですが、$\left(\dfrac14\right)^1>\left(\dfrac14\right)^3$ です。`,
  },
  {
    ids: ["exponential-graph-practice-exp-range-shift-5-v1"],
    title: "指数が同じになる場所を探す",
    text: m`$y=2^{x-a}$ で指数が $u$ なら $x=u+a$。元の点 $(u,2^u)$ は高さを保ったまま横に $a$ だけ動きます。横方向の移動では水平な漸近線 $y=0$ は変わりません。`,
  },
  {
    ids: ["logarithm-meaning-practice-log-domain-5-v1"],
    title: "真数から指数を一つに決める",
    text: m`実数の対数では底は正で $1$ 以外です。底が $1$ なら累乗は常に $1$。底が $0$ なら負の指数を、負の底なら例えば指数 $\dfrac12$ を、実数の範囲で扱えません。`,
  },
  {
    ids: [
      "logarithm-laws-practice-log-power-expand-3-v1", "chapter-five-check-log-power-expand-basic-v1",
    ],
    title: "係数を指数に、差を商にする",
    text: m`底 $a>0,\ a\ne1$、真数 $M,N>0$ とします。$2\log_a M$ を $\log_a(M^2)$ に直せば、そこから $\log_a N$ を引いた式は $\log_a\dfrac{M^2}{N}$ と一つにまとまります。`,
  },
  {
    ids: ["logarithm-base-change-practice-base-change-product-5-v1"],
    title: "分母と分子から元の対数を読む",
    text: m`$a,c$ は正で $1$ 以外、$b>0$ とします。底の変換を逆に読むと $\dfrac{\log_c b}{\log_c a}=\log_a b$。分母で測った $a$ が新しい底、分子の $b$ が真数です。`,
  },
  {
    ids: ["logarithmic-graph-ready-log-points-monotonicity-1-v1"],
    title: "累乗で対応する点を見つける",
    text: m`$y=\log_a x$ では $a^y=x$（$a>0,\ a\ne1,\ x>0$）。例えば $a=5$ なら、$5^2=25$ に対応する点は $(25,2)$ です。`,
  },
  {
    ids: ["logarithmic-graph-ready-log-range-shift-1-v1"],
    title: "指数関数の入力と出力を入れ替える",
    text: m`$y=\log_a x$ は $x=a^y$ と同じ関係です。底が正で $1$ 以外なら、指数 $y$ はすべての実数、累乗の値 $x$ はすべての正の数をとります。`,
  },
  {
    ids: ["logarithmic-graph-practice-log-range-shift-4-v1"],
    title: "外側の加算は縦の移動",
    text: m`$y=\log_2 x-3$ では、縦の座標だけを $3$ 減らします。$(1,0)$ は $(1,-3)$ へ移ります。真数は $x$ のままなので定義域は $x>0$、漸近線は $x=0$。値域は実数全体のままです。`,
  },
  {
    ids: [
      "logarithmic-graph-practice-log-points-monotonicity-5-v1", "logarithmic-graph-review-log-points-monotonicity-6-v1",
    ],
    title: "底を見て不等号の向きを決める",
    text: m`真数は正です。$y=\log_a x$ は $a>1$ で増加し、$0<a<1$ で減少します。$2<7$ なので $\log_4 2<\log_4 7$ ですが、$\log_{\frac14}2>\log_{\frac14}7$ です。`,
  },
  {
    ids: ["chapter-five-check-guided-rational-power-v1"],
    title: "正の数の何乗かで表す",
    text: m`$a>0$、$n$ が正の整数なら、$(a^n)^{\frac1n}=a^{n\cdot\frac1n}=a$ です。例えば $32=2^5$ なので、$32^{\frac15}=2$ です。`,
  },
  {
    ids: ["chapter-five-check-log-power-expand-retry-v1"],
    title: "積を分けてから指数を出す",
    text: m`$a>0,\ a\ne1$、$c,x>0$ なら、$\log_a(cx^n)$ を $\log_a c+\log_a(x^n)$ に分けられます。後ろの項は $n\log_a x$ です。`,
  },
  {
    ids: ["polynomial-differentiation-practice-polynomial-rules-5-v1"],
    title: "展開してから一項ずつ微分する",
    text: m`$(x+a)^2=x^2+2ax+a^2$ です。$a$ が定数なら、$x^2$ の導関数は $2x$、$2ax$ の導関数は $2a$、定数項 $a^2$ の導関数は $0$ です。`,
  },
  {
    ids: [
      "antiderivatives-ready-indefinite-1-v1", "antiderivatives-practice-indefinite-2-v1",
      "antiderivatives-practice-indefinite-3-v1",
    ],
    title: "傾きが一定の直線を考える",
    text: m`実数全体で傾きが常に $a$ なら、グラフは直線で、切片 $C$ は自由です。例えば $(5x+C)'=5$ なので $\int5\,dx=5x+C$。$C$ は任意の定数です。`,
  },
  {
    ids: [
      "antiderivatives-guided-indefinite-1-v1", "polynomial-integrals-guided-indefinite-1-v1",
      "antiderivatives-practice-indefinite-1-v1", "antiderivatives-review-indefinite-1-v1",
    ],
    title: "微分したときの係数を先に割る",
    text: m`例えば $8x^3$ の次数を一つ上げると $4$ です。微分で係数に $4$ が掛かるので、先に $8$ を $4$ で割り、$2x^4+C$ とします。定数 $C$ は微分すると消えます。`,
  },
  {
    ids: [
      "definite-properties-guided-split-interval-1-v1", "definite-properties-practice-split-interval-2-v1",
      "chapter-seven-check-practice-split-interval-1-v1",
    ],
    title: "全体の積分から一方を引く",
    text: m`$a<b<c$ のとき、区間を $b$ で区切ると、前半と後半の定積分の和が全体の定積分です。例えば全体が $6$、前半が $-1$ なら、後半は $6-(-1)=7$ です。`,
  },
  {
    ids: [
      "definite-properties-practice-reverse-bounds-2-v1", "chapter-seven-check-review-reverse-bounds-1-v1",
    ],
    title: "両端が同じ積分",
    text: m`原始関数を $F$ として、定積分を $F(b)-F(a)$ と書きます。$a=b$ なら同じ値を引くので $F(a)-F(a)=0$ です。`,
  },
  {
    ids: [
      "chapter-seven-check-guided-initial-value-1-v1", "chapter-seven-check-practice-initial-value-1-v1",
      "chapter-seven-check-review-initial-value-1-v1",
    ],
    title: "積分定数を決める",
    text: m`まず積分して $F(x)=G(x)+C$ とします。$F(a)=b$ を使うと $G(a)+C=b$ なので、定数は $C=b-G(a)$ と決まります。`,
  },
  {
    ids: [
      "antiderivatives-ready-recognize-antiderivative-1-v1", "antiderivatives-guided-recognize-antiderivative-1-v1",
      "antiderivatives-practice-recognize-antiderivative-1-v1", "antiderivatives-practice-recognize-antiderivative-2-v1",
      "antiderivatives-practice-recognize-antiderivative-3-v1", "antiderivatives-review-recognize-antiderivative-1-v1",
      "chapter-seven-check-practice-recognize-antiderivative-1-v1", "chapter-seven-check-review-recognize-antiderivative-1-v1",
    ],
    title: "微分した式が一致するか",
    text: m`例えば $F(x)=4x^2+1$ なら $F'(x)=8x$。どの $x$ でも成り立つので、$F$ は実数全体で $8x$ の原始関数です。$8x+1$ の原始関数にはなりません。`,
  },
  {
    ids: ["chapter-seven-check-practice-polynomial-antiderivative-1-v1","chapter-seven-check-review-polynomial-antiderivative-1-v1"],
    title: "和に直して項ごとに積分する",
    text: m`例えば $x(x+4)=x^2+4x$。次数を一つ上げ、その次数で割ると $\frac{x^3}{3}+2x^2+C$ です。$C$ は任意の定数で、微分すると元の $x^2+4x$ に戻ります。`,
  },
  {
    ids: ["chapter-seven-check-practice-linear-integral-1-v1","chapter-seven-check-review-linear-integral-1-v1"],
    title: "同じ区間で係数と符号を保つ",
    text: m`連続な $f$ と $g$ の同じ区間での積分がそれぞれ $-3$ と $4$ なら、$3f-g$ の積分は $3\cdot(-3)-4=-13$ です。定数の係数と引き算はそのまま使えます。`,
  },
  {
    ids: ["chapter-seven-check-practice-evaluate-definite-1-v1","chapter-seven-check-review-evaluate-definite-1-v1"],
    title: "原始関数の値の差",
    text: m`$2x+3$ の原始関数の一つは $F(x)=x^2+3x$。$-1$ から $1$ までの定積分は、上端での値から下端での値を引くので $F(1)-F(-1)=4-(-2)=6$ です。`,
  },
  {
    ids: ["chapter-seven-check-review-split-interval-1-v1"],
    title: "つながる区間を足す",
    text: m`$f$ の原始関数を $F$ とします。$a<b<c$ で、前半と後半は $F(b)-F(a)$ と $F(c)-F(b)$。足すと途中の $F(b)$ が消えて $F(c)-F(a)$ です。積分の値が負のときも符号を残して足します。`,
  },
];
