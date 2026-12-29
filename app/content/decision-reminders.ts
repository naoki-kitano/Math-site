import type {FocusedRepair} from "./local-repair";
const m=String.raw;

// Use other values here, even when the next attempt is a dedicated review.
export const decisionReminders:FocusedRepair[]=[
  {
    ids:["m3-indefinite-integrals-check-practice-23-v1"],
    title:"真数をひとまとまりにして微分する",
    text:m`自然対数では $x\ne0$ なら $x^2>0$。$(\log(x^2))'=\dfrac{2x}{x^2}=\dfrac2x$ は負の $x$ でも使えます。部分積分では対数の方を微分すると、残りの積分から対数が消えます。`,
  },
  {
    ids:["m3-definite-integrals-check-practice-19-v1"],
    title:"両端の動く速さを掛ける",
    text:m`被積分関数が連続で両端が微分可能なら、上端と下端でそれぞれ関数値に端の変化率を掛けます。$\int_{3x}^{2x+1}t^2\,dt$ の微分は、上端の分から下端の分を引いて $2(2x+1)^2-3(3x)^2$ です。`,
  },
  {
    ids:["m3-definite-integrals-check-review-19-v1"],
    title:"二つの端が同じ速さで動くとき",
    text:m`$\int_{x-2}^{x+1}\sin t\,dt$ の両端はともに変化率 $1$。固定点から上端までの積分と下端までの積分の差なので、微分すると $\sin(x+1)-\sin(x-2)$ です。`,
  },
  {
    ids:["m1-number-expression-check-practice-m1-simultaneous-inequalities-singleton-v1"],
    title:"二つの範囲が重なるところ",
    text:m`$2x\ge8$ を解くと $x\ge4$、$x+3\le7$ を解くと $x\le4$。どちらも境目の $4$ を含むので、同時に満たすのは $x=4$ だけです。`,
  },
  {
    ids:["m1-sets-logic-check-m1-statements-counterexamples-counterexample-1-v1"],
    title:"仮定を満たして結論を外す",
    text:m`「実数 $x$ について、$x^2\le1$ ならば $x>0$」を考えます。$x=0$ は仮定 $0^2\le1$ を満たしますが、結論 $0>0$ は偽です。反例が一つあるので命題は偽です。`,
  },
  {
    ids:["m1-sets-logic-check-m1-condition-negation-quantifier-1-v1"],
    title:"否定した文が成り立つ例",
    text:m`「すべての整数 $n$ で $n^2<20$」の否定は「ある整数 $n$ で $n^2\ge20$」。例えば $n=5$ なら $25\ge20$ となり、否定した文が成り立ちます。`,
  },
  {
    ids:["m1-quadratics-check-m1-completing-square-integer-completion-1-v1"],
    title:"平方を作った分だけ引く",
    text:m`$(x+4)^2$ を展開すると $x^2+8x+16$。$x^2+8x$ をこの平方で置き換えると $16$ 増えます。同じ $16$ を引くので、$x^2+8x+3=(x+4)^2-16+3$ です。`,
  },
  {
    ids:["ma-space-construction-check-ma-space-lines-edge-position-1-v1", "ma-space-construction-check-ma-space-lines-edge-position-3-v1"],
    title:"交わるか、平行か",
    text:m`直方体の底面を $ABCD$、$A$ の真上を $E$ とします。直線 $AE$ が底面を通るのは $A$ だけなので $BC$ と交わりません。$AE$ は底面に垂直で $BC$ と平行でもないので、二直線はねじれの位置です。`,
  },
  {
    ids:["ma-space-construction-check-ma-space-lines-edge-position-2-v1"],
    title:"共通の頂点を探す",
    text:m`直方体の底面を $ABCD$ とすると、辺 $AB$ と $AD$ の両方に頂点 $A$ があります。二直線は $A$ で交わり、長方形の隣り合う辺なので垂直です。`,
  },
  {
    ids:["ma-space-construction-check-ma-construction-division-construct-ratio-2-v1",
      "ma-space-construction-check-ma-construction-division-construct-ratio-7-v1"],
    title:"全体と残りの区間数",
    text:m`$AP:PB=1:3$ を目指します。点 $A$ から半直線に同じ長さを $3$ 回取り、最後の印と $B$ を結びます。最初の印からその線に平行な直線を引くと、相似より $AP:AB=1:3$。残りは $3-1=2$ 区間なので、$AP:PB=1:2$ です。残りを $3$ 区間にするには、全体で $1+3=4$ 区間が必要です。`,
  },
  {
    ids:["ma-integers-check-ma-mathematics-activities-stone-strategy-1-v1", "ma-integers-check-ma-mathematics-activities-stone-strategy-7-v1"],
    title:"初手の後で手番を調べる",
    text:m`最後に石を取れば勝ちで、各回に $1$ 個か $2$ 個を取れます。先手が $10$ 個から $2$ 個を取ると残り $8$ 個。後手は $2$ 個取って $6$ 個を渡せます。その後も先手と合わせて毎回 $3$ 個ずつ取れば後手が勝ちます。`,
  },
  {
    ids:["mb-inference-check-mb-sampling-target-2-v1"],
    title:"誰について知りたいか",
    text:m`全校 $400$ 人のうち、自転車で通う $90$ 人の通学時間を調べるため、そこから $15$ 人を選びます。知りたい対象は自転車通学者なので、母集団はその $90$ 人。標本は選んだ $15$ 人です。`,
  },
  {
    ids:["mb-inference-check-mb-sampling-target-6-v1"],
    title:"調べた人を合わせる",
    text:m`学年の全員について知るため、$4$ クラスから $8$ 人ずつ選びます。母集団はその学年の全員。標本は各クラスで選んだ人を合わせた $8\times4=32$ 人です。`,
  },
  {
    ids:["mb-inference-check-mb-mean-interval-known-2-v1", "mb-inference-check-mb-mean-interval-known-6-v1"],
    title:"母分散から標準誤差へ",
    text:m`母分散が $25$ なら、母標準偏差は正の平方根 $\sqrt{25}=5$。独立に抽出した $100$ 個の標本平均の標準誤差は $\dfrac{5}{\sqrt{100}}=0.5$ です。正規母集団の母平均の $95\%$ 信頼区間は、標本平均から上下に $1.96\times0.5$ ずつ取ります。`,
  },
  {
    ids:["mb-society-check-mb-data-function-slope-2-v1", "mb-society-check-mb-data-function-slope-6-v1"],
    title:"時間の単位をそろえる",
    text:m`横軸の単位が分なら $15$ 秒は $\frac{15}{60}$ 分です。その間に残りの道のりが $90$ m から $60$ m に減ると、傾きは $(60-90)\div\frac{15}{60}=-120$。平均して毎分 $120$ m ずつ減ることを表します。`,
  },
];
