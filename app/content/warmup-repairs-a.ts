import type { WarmupRepair } from "./warmup-repairs";

const m = String.raw;

const addition = {
  title: "足す数だけ進む",
  text: "$3+2$ は、$3$ から $4,5$ と二つ進んだ数です。",
  tex: "",
  check: "$4+3$ はいくつですか。",
  answer: "$4$ から $5,6,7$ と進むので、$7$ です。",
};

const multiplication = {
  title: "同じ数を何回足すか",
  text: m`$2\times3$ は、$2$ を $3$ 回足した数です。`,
  tex: m`2\times3=2+2+2=6`,
  check: m`$3\times4$ はいくつですか。`,
  answer: "$3+3+3+3=12$ です。",
};

const reduction = {
  title: "分子と分母を同じ数で割る",
  text: "分子と分母を共通の約数で割っても、分数の値は変わりません。",
  tex: m`\frac{6}{9}=\frac{6\div3}{9\div3}=\frac{2}{3}`,
  check: m`$\frac{10}{14}$ を約分しなさい。`,
  answer: m`分子と分母を $2$ で割ると $\frac{5}{7}$ です。`,
};

const partition = {
  title: "比の和で全体を割る",
  text: m`$12$ を $1:3$ に分けるなら、まず $1+3=4$ 等分します。一つ分は $12\div4=3$ です。`,
  tex: "",
  check: "$8$ を $1:3$ に分けなさい。",
  answer: m`一つ分は $8\div4=2$。$2$ と $2\times3=6$ です。`,
};

const division = {
  title: "何組できて、いくつ余るか",
  text: m`$17$ 個を $5$ 個ずつに分けると、$3$ 組できて $2$ 個余ります。余りは $0$ 以上、割る数未満です。`,
  tex: m`17=5\times3+2`,
  check: m`$14$ を $3$ で割った商と余りを求めなさい。`,
  answer: m`$14=3\times4+2$ なので、商は $4$、余りは $2$ です。`,
};

export const warmupRepairsA = {
  "ma-sum-product-prep-add-1-v1": addition,
  "ma-sum-product-prep-multiply-1-v1": multiplication,
  "ma-changing-options-prep-add-1-v1": addition,
  "ma-set-count-prep-add-1-v1": addition,
  "ma-permutation-prep-multiply-1-v1": multiplication,
  "ma-repeated-choice-prep-multiply-1-v1": multiplication,
  "ma-restricted-permutation-prep-multiply-1-v1": multiplication,
  "ma-counting-check-sum-ready-v1": {
    title: "どちらか一つを選ぶ",
    text: "一つだけ選び、両方に入るものがなければ、二つの種類数を足します。",
    tex: "",
    check: "ペン $2$ 種類とノート $3$ 種類から一つだけ選びます。何通りですか。",
    answer: "ペンを選ぶ場合とノートを選ぶ場合は重ならないので、$2+3=5$ 通りです。",
  },
  "ma-counting-check-product-ready-v1": {
    title: "それぞれ一つずつ選ぶ",
    text: "どの一つ目にも同じ数の選び方が続くときは、二つの種類数を掛けます。",
    tex: "",
    check: "シャツ $2$ 種類と帽子 $3$ 種類を自由に組み合わせます。一つずつ選ぶと何通りですか。",
    answer: m`どちらのシャツにも帽子が $3$ 通りずつあるので、$2\times3=6$ 通りです。`,
  },
  "ma-equally-likely-fraction-1-v1": reduction,
  "ma-probability-count-fraction-1-v1": reduction,
  "ma-probability-complement-fraction-complement-1-v1": {
    title: "1を同じ分母の分数にする",
    text: m`分母をそろえると、分子どうしを引けます。例えば $1=\frac{4}{4}$ です。`,
    tex: "",
    check: m`$1-\frac{1}{4}$ を計算しなさい。`,
    answer: m`$\frac{4}{4}-\frac{1}{4}=\frac{3}{4}$ です。`,
  },
  "ma-probability-union-fraction-1-v1": reduction,
  "ma-probability-tree-fraction-1-v1": reduction,
  "ma-replacement-fraction-1-v1": reduction,
  "ma-independent-trials-fraction-1-v1": reduction,
  "ma-repeated-trials-fraction-1-v1": reduction,
  "ma-conditional-probability-fraction-1-v1": reduction,
  "ma-probability-multiplication-fraction-1-v1": reduction,
  "ma-independent-exclusive-fraction-1-v1": reduction,
  "ma-posterior-probability-fraction-1-v1": reduction,
  "ma-expected-value-fraction-1-v1": reduction,
  "ma-expected-profit-fraction-1-v1": reduction,
  "ma-probability-check-ready-1-v1": {
    title: "未満の境目",
    text: "「未満」は境目の数を含みません。",
    tex: "",
    check: "さいころの目で、$4$ 未満の目をすべて挙げなさい。",
    answer: "$4$ は含まないので、$1,2,3$ です。",
  },
  "ma-probability-check-ready-2-v1": {
    title: "「少なくとも」と「ちょうど」",
    text: "硬貨を $2$ 回投げます。裏裏、裏表、表裏、表表の順に、表の回数は $0,1,1,2$ 回です。「少なくとも」はその回数以上を含みます。",
    tex: "",
    check: "硬貨を $1$ 回投げます。表が「ちょうど $0$ 回」から「少なくとも $0$ 回」に変わると、どの結果が加わりますか。",
    answer: "表が加わります。ちょうど $0$ 回なら裏だけですが、$0$ 回以上なら $1$ 回の表も含みます。",
  },
  "ma-parallel-ratios-ratio-prep-1-v1": partition,
  "ma-angle-bisector-ratio-prep-1-v1": partition,
  "ma-centroid-ratio-prep-1-v1": partition,
  "ma-plane-geometry-check-ready-1-v1": {
    title: "三角形の内角の和",
    text: m`三つの内角の和は $180^\circ$。分かっている二つの角を引くと、残りの角が求まります。`,
    tex: "",
    check: m`三角形の二つの内角が $60^\circ,70^\circ$ のとき、残りの内角は何度ですか。`,
    answer: m`$180^\circ-60^\circ-70^\circ=50^\circ$ です。`,
  },
  "ma-plane-geometry-check-ready-2-v1": {
    title: "向かい合う角と隣の角",
    text: m`二直線の交点で向かい合う角は等しく、隣り合う角の和は $180^\circ$ です。`,
    tex: "",
    check: m`二直線が交わり、一つの角が $70^\circ$ です。向かいの角と隣の角はそれぞれ何度ですか。`,
    answer: m`対頂角は等しいので向かいは $70^\circ$。隣は $180^\circ-70^\circ=110^\circ$ です。`,
  },
  "ma-construction-division-ratio-prep-1-v1": partition,
  "ma-space-construction-check-ready-1-v1": {
    title: "両端から等距離の二点を作る",
    text: m`線分 $AB$ の両端を中心に、$AB$ の半分より大きい同じ半径で円を描きます。二つの交点はどちらも $A,B$ から等距離です。`,
    tex: "",
    check: "この二つの交点を結ぶと、線分 $AB$ の何ができますか。",
    answer: "$A,B$ から等距離の二点を通るので、$AB$ の垂直二等分線です。",
  },
  "ma-space-construction-check-ready-2-v1": {
    title: "角を二等分する根拠",
    text: m`鋭角 $\angle AOB$ の両辺に $OP=OQ$ となる点 $P,Q$ を取ります。$P,Q$ を中心に半径 $OP$ の弧を描き、$O$ 以外の交点を $R$ とします。`,
    tex: "",
    check: m`どの三角形の合同から、$OR$ が角を二等分すると言えますか。`,
    answer: m`$OP=OQ$、$PR=QR$、$OR$ は共通なので、$\triangle OPR\equiv\triangle OQR$。よって $\angle POR=\angle ROQ$ です。`,
  },
  "ma-divisors-primes-division-prep-1-v1": division,
  "ma-prime-factorization-multiply-prep-1-v1": multiplication,
  "ma-gcd-lcm-division-prep-1-v1": division,
  "ma-quotient-remainder-division-prep-1-v1": division,
  "ma-remainder-classification-division-prep-1-v1": division,
  "ma-divisibility-digits-division-prep-1-v1": division,
  "ma-euclidean-algorithm-division-prep-1-v1": division,
  "ma-terminating-recurring-division-prep-1-v1": {
    title: "余りになる整数を並べる",
    text: "余りは $0$ 以上、割る数未満です。割り切れる場合の $0$ も数えます。",
    tex: "",
    check: "整数を $3$ で割った余りは何種類ですか。",
    answer: "$0,1,2$ の $3$ 種類です。$3$ なら、もう一度 $3$ を引けます。",
  },
  "ma-binary-notation-division-prep-1-v1": division,
  "ma-mathematics-activities-division-prep-1-v1": division,
  "ma-integers-check-ready-1-v1": {
    title: "掛けて元の数になる組を探す",
    text: "小さい方の数を $1$ から順に試し、割り切れたら商も約数に入れます。二数の大小が逆になったら、すでに調べた組です。",
    tex: "",
    check: "$12$ の正の約数をすべて挙げなさい。",
    answer: m`$1\times12=2\times6=3\times4=12$ なので、$1,2,3,4,6,12$ です。`,
  },
  "ma-integers-check-ready-2-v1": {
    title: "正の約数が二つだけか",
    text: "正の約数が $1$ と自分自身の二つだけの正の整数が素数です。",
    tex: "",
    check: "$7$ は素数ですか。理由も答えなさい。",
    answer: m`素数です。$2$ では割り切れず、$3\times3>7$ なので、積が $7$ になる正の整数の組は $1$ と $7$ だけです。`,
  },
} satisfies Record<string, WarmupRepair>;
