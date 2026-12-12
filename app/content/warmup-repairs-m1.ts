import type { WarmupRepair } from "./warmup-repairs";
import { card, coordinates, monomialSquare, signedSquare, zeroProduct } from "./warmup-arithmetic";

const m = String.raw;
const expand = card(
  "かっこの両方の項に掛ける",
  m`$2x(x-3)$ では $2x$ を $x$ にも $-3$ にも掛けます。`,
  "$5x(x-2)$ を展開しなさい。",
  m`$5x\cdot x+5x\cdot(-2)=5x^2-10x$ です。`,
  m`2x(x-3)=2x^2-6x`,
);
const endpoints = card(
  "端の値を代入する",
  m`$x<4$ に $4$ を入れると $4<4$ となり、成り立ちません。$x\le4$ なら等しい場合も含みます。`,
  "$x>5$ の範囲に $5$ は入りますか。",
  "$5>5$ は成り立たないので、入りません。",
);
const atMost = card(
  "同じ値も含むか",
  m`「$5$ 以下」とは $5$ より小さいか、$5$ に等しいことです。`,
  "$6$ は $6$ 以下ですか。$6$ 未満ですか。",
  "$6$ に等しいので、$6$ 以下です。$6$ より小さくないので、$6$ 未満ではありません。",
);
const membership = card(
  "要素があるかを記号で表す",
  m`$B=\{1,3\}$ に $1$ はあるので $1\in B$、$2$ はないので $2\notin B$ と書きます。`,
  m`$C=\{2,5,8\}$ のとき、$5$ と $C$ の関係を記号で書きなさい。`,
  m`$5$ は $C$ の中にあるので $5\in C$ です。`,
);
const substituteLinear = card(
  "文字を数に置き換える",
  "$2x-1$ の $x$ に $-3$ を入れます。負の数はかっこで囲みます。",
  "$x=-4$ のとき、$3x+2$ は？",
  m`$3\times(-4)+2=-12+2=-10$ です。`,
  m`2\times(-3)-1=-6-1=-7`,
);
const interval = card(
  "左右の条件を両方確かめる",
  m`$1\le x<4$ に $1$ を入れると、$1\le1$ と $1<4$ がどちらも成り立ちます。`,
  m`$-2\le x<3$ に $-2$ と $3$ のどちらが入りますか。`,
  m`$-2$ だけです。右側の $x<3$ は、$3$ に等しい場合を含みません。`,
);
const vertex = card(
  "二乗する部分を 0 にする",
  "$y=(x+3)^2-1$ では、$x=-3$ のときだけ二乗が $0$ になり、$y=-1$ が最小です。軸は頂点を通る縦の直線です。",
  "$y=(x-2)^2+4$ の頂点と軸は？",
  "$x-2=0$ で $x=2$。頂点は $(2,4)$、軸は $x=2$ です。",
);
const angleSum = card(
  "三つの角の和から引く",
  m`三角形の内角の和は $180^\circ$。分かっている二つの角を引きます。`,
  m`三角形の内角が二つ、$35^\circ$ と $80^\circ$ です。残りの角は？`,
  m`$180^\circ-35^\circ-80^\circ=65^\circ$ です。`,
);
const length = card(
  "二つの解から長さを選ぶ",
  "$x^2=9$ の解は $3,-3$。辺の長さは正なので、$3$ を選びます。",
  "辺の長さ $a$ が $a^2=16$ を満たすとき、$a$ は？",
  "$4$ と $-4$ はどちらも二乗すると $16$。正の方を選んで $a=4$ です。",
);
const reduce = card(
  "上下を同じ数で割る",
  m`$\frac{6}{15}$ では、分子も分母も $3$ で割れるので $\frac{2}{5}$ になります。`,
  m`$\frac{15}{24}$ を約分しなさい。`,
  m`$15$ と $24$ を $3$ で割って $\frac{5}{8}$ です。`,
);
const solveRatio = card(
  "求める文字の分母を払う",
  m`$\frac{x}{12}=\frac{2}{3}$ の両辺に $12$ を掛けると、左辺は $x$ だけになります。`,
  m`$\frac{x}{15}=\frac{3}{5}$ を解きなさい。`,
  m`両辺に $15$ を掛けて $x=15\times\frac{3}{5}=9$ です。`,
  m`x=12\times\frac{2}{3}=8`,
);
const count = card(
  "同じ値も一つずつ数える",
  "$2,2,5$ は、$2$ が二つ、$5$ が一つなので、全部で $3$ 個です。",
  "$1,1,3,3,3,4$ のデータは何個ですか。",
  "$1$ が $2$ 個、$3$ が $3$ 個、$4$ が $1$ 個。合わせて $6$ 個です。",
);
const order = card(
  "並べ替えても個数は同じ",
  "$3,1,3,2$ を小さい順にすると $1,2,3,3$。同じ値も残して $4$ 個です。",
  "$5,2,1,2,5,3$ を小さい順に並べ、個数を答えなさい。",
  "$2$ と $5$ が二つずつあるので、$1,2,2,3,5,5$ の $6$ 個です。",
);

export const warmupRepairsM1 = {
  "m1-real-numbers-r-decimal-v1": card(
    "小数第一位は何分の一か",
    m`$0.1$ は $\frac{1}{10}$。$0.4$ はその $4$ 個分なので $\frac{4}{10}$ です。`,
    "$0.6$ を約分した分数で表しなさい。",
    m`$\frac{6}{10}$ の分子と分母を $2$ で割って $\frac{3}{5}$ です。`,
  ),
  "m1-substitution-r-power-v1": card(
    "負号も二乗するか",
    "$-2^2$ は $2$ だけを二乗してから負号を付けます。$(-2)^2$ は $-2$ を二つ掛けます。",
    "$-4^2$ と $(-4)^2$ を計算しなさい。",
    m`$-4^2=-(4\times4)=-16$、$(-4)^2=(-4)\times(-4)=16$ です。`,
  ),
  "m1-substitution-r-fraction-v1": card(
    "分母をそろえてから計算する",
    m`$\frac{1}{3}$ は $\frac{1}{6}$ が二つ。同じ大きさにそろえると、分子だけを足したり引いたりできます。`,
    m`$\frac{1}{2}+\frac{1}{4}$ は？`,
    m`$\frac{1}{2}=\frac{2}{4}$ なので $\frac{2}{4}+\frac{1}{4}=\frac{3}{4}$ です。`,
  ),
  "m1-like-terms-r-signed-v1": card(
    "まず 0 まで進む",
    "$-3+5$ は、$-3$ から右に $3$ 進むと $0$、残り $2$ 進むと $2$ です。",
    "$-5+9$ は？",
    "$9$ を $5$ と $4$ に分けると $(-5+5)+4=4$ です。",
  ),
  "m1-distributive-expansion-r-multiply-v1": card(
    "係数どうし、文字どうしを掛ける",
    m`$(3x)(-2x)$ では $3\times(-2)=-6$、$x\cdot x=x^2$ です。`,
    "$(-4x)(2x)$ を計算しなさい。",
    m`$(-4)\times2=-8$ なので $-8x^2$ です。`,
  ),
  "m1-distributive-expansion-r-collect-v1": card(
    "文字と指数のそろう項を探す",
    m`$x^2$ と $x$ は別の種類です。$x^2+2x+4x$ は $x$ の項だけをまとめて $x^2+6x$ になります。`,
    "$3x^2+2x+5x^2$ を簡単にしなさい。",
    "$x^2$ の係数を足して $8x^2+2x$ です。",
  ),
  "m1-product-identities-r-multiply-v1": monomialSquare,
  "m1-product-identities-r-distribute-v1": card(
    "それぞれの項に掛ける",
    "$(x+2)(x+3)$ の $x$ と $2$ を、それぞれ後ろのかっこに掛けます。",
    "$(x+1)(x+4)$ を展開しなさい。",
    "$x^2+4x+x+4=x^2+5x+4$ です。",
    "x(x+3)+2(x+3)=x^2+5x+6",
  ),
  "m1-common-factors-expand-1-v1": expand,
  "m1-quadratic-factorization-expand-1-v1": expand,
  "m1-square-roots-number-square-1-v1": signedSquare,
  "m1-linear-inequalities-endpoints-1-v1": endpoints,
  "m1-simultaneous-inequalities-endpoints-1-v1": endpoints,
  "m1-inequality-modeling-words-1-v1": card(
    "未満は境目を含まない",
    "「$8$ 未満」は $8$ より小さいことです。$8$ ちょうどは入りません。",
    m`$x\ge0$ で、$x$ は $5$ 未満です。範囲を一つにまとめなさい。`,
    m`$0$ は含み、$5$ は含まないので $0\le x<5$ です。`,
  ),
  "m1-sets-elements-compare-1-v1": atMost,
  "m1-sets-elements-integer-recognition-1-v1": card(
    "整数は 1 ずつ並ぶ",
    m`整数は $\ldots,-2,-1,0,1,2,\ldots$ と並ぶ数です。`,
    m`$-2$ と $-1.5$ のうち、整数はどちらですか。`,
    "$-2$ です。$-1.5$ は隣り合う整数 $-2$ と $-1$ の間にあります。",
  ),
  "m1-set-operations-member-ready-1-v1": membership,
  "m1-statements-counterexamples-compare-1-v1": atMost,
  "m1-statements-counterexamples-substitute-1-v1": signedSquare,
  "m1-condition-inclusion-member-ready-1-v1": membership,
  "m1-condition-inclusion-compare-1-v1": atMost,
  "m1-condition-negation-compare-1-v1": atMost,
  "m1-proof-contrapositive-integer-form-1-v1": card(
    "商は別々の文字で表す",
    "二つの整数の商は同じとは限りません。$r,s$ を整数とすると、$3$ の倍数は $3r,3s$。奇数は $2$ で割った余りが $1$ です。",
    "奇数 $5$ と $9$ を表すとき、$r,s$ はそれぞれいくつですか。",
    m`$5=2\times2+1$、$9=2\times4+1$ なので $r=2,s=4$ です。`,
    "2r+1,\\quad 2s+1",
  ),
  "m1-proof-contrapositive-expand-square-1-v1": monomialSquare,
  "m1-function-values-signed-square-1-v1": signedSquare,
  "m1-function-values-linear-substitution-1-v1": substituteLinear,
  "m1-graph-points-coordinate-order-1-v1": coordinates,
  "m1-graph-points-linear-substitution-1-v1": substituteLinear,
  "m1-domain-range-interval-membership-1-v1": interval,
  "m1-basic-parabola-signed-square-1-v1": signedSquare,
  "m1-parabola-translation-coordinate-order-1-v1": coordinates,
  "m1-completing-square-expand-square-1-v1": card(
    "一次の項が二つ出る",
    "$(x+2)^2$ は $(x+2)(x+2)$。$2x$ が二つでき、最後に $2^2$ が残ります。",
    "$(x+4)^2$ を展開しなさい。",
    "$x^2+4x+4x+16=x^2+8x+16$ です。",
    "(x+2)^2=x^2+4x+4",
  ),
  "m1-completing-square-coefficient-factor-leading-1-v1": card(
    "各項を同じ数で割る",
    "$2x^2+6x$ から $2$ をくくると、かっこの中は各項を $2$ で割った式です。",
    "$4x^2+12x$ から $4$ をくくりなさい。",
    m`$12x\div4=3x$ なので $4(x^2+3x)$ です。`,
    "2x^2+6x=2(x^2+3x)",
  ),
  "m1-quadratic-graph-vertex-form-reading-1-v1": vertex,
  "m1-determine-quadratic-vertex-form-reading-1-v1": vertex,
  "m1-parabola-extrema-vertex-form-reading-1-v1": vertex,
  "m1-interval-extrema-vertex-form-reading-1-v1": vertex,
  "m1-interval-extrema-interval-membership-1-v1": interval,
  "m1-quadratic-factor-equation-signed-square-1-v1": signedSquare,
  "m1-quadratic-formula-signed-square-1-v1": signedSquare,
  "m1-equation-graph-zero-product-1-v1": zeroProduct,
  "m1-quadratic-inequality-interval-membership-1-v1": interval,
  "m1-quadratic-inequality-graph-sign-1-v1": card(
    "縦座標の符号を見る",
    "$y$ が正なら点は $x$ 軸より上、負なら下、$0$ なら軸上にあります。",
    "$y=x^2-4$ で $x=1$ の点はどこですか。",
    "$y=1-4=-3$ は負なので、$x$ 軸より下です。",
  ),
  "m1-right-triangle-angle-sum-1-v1": angleSum,
  "m1-right-triangle-positive-length-1-v1": length,
  "m1-trig-meaning-reduce-ratio-1-v1": reduce,
  "m1-special-angles-positive-length-1-v1": length,
  "m1-special-angles-reduce-ratio-1-v1": reduce,
  "m1-trig-sides-angles-solve-ratio-1-v1": solveRatio,
  "m1-trig-coordinates-reduce-ratio-1-v1": reduce,
  "m1-trig-relations-reduce-ratio-1-v1": reduce,
  "m1-sine-law-angle-sum-1-v1": angleSum,
  "m1-sine-law-solve-ratio-1-v1": solveRatio,
  "m1-sine-circumcircle-solve-ratio-1-v1": solveRatio,
  "m1-cosine-law-side-positive-length-1-v1": length,
  "m1-triangle-choice-angle-sum-1-v1": angleSum,
  "m1-triangle-choice-solve-ratio-1-v1": solveRatio,
  "m1-measurement-solve-ratio-1-v1": solveRatio,
  "m1-measurement-angle-sum-1-v1": angleSum,
  "m1-space-triangles-positive-length-1-v1": length,
  "m1-trigonometry-check-ready-1-v1": angleSum,
  "m1-trigonometry-check-ready-2-v1": length,
  "m1-data-reading-data-count-1-v1": count,
  "m1-histogram-data-count-1-v1": count,
  "m1-representative-values-data-order-1-v1": order,
  "m1-boxplot-data-order-1-v1": order,
  "m1-data-variance-data-count-1-v1": count,
} satisfies Record<string, WarmupRepair>;
