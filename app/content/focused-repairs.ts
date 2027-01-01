import type { FocusedRepair } from "./local-repair";
const m = String.raw;

export const focusedRepairs: FocusedRepair[] = [
  {
    ids: [
      "jr-numbers-check-jr-ratio-percent-percent-2-v1", "jr-numbers-check-jr-ratio-percent-percent-6-v1",
    ],
    title: "支払額から元の値段へ",
    text: m`$20\%$ 引きで残るのは元の $80\%$。元の値段を $a$ 円とすると、支払額は $0.8a$ 円です。たとえば支払額が $560$ 円なら、$a=560\div0.8=700$ です。`,
  },
  {
    ids: [
      "jr-algebra-check-jr-factorization-common-2-v1", "jr-algebra-check-jr-factorization-common-6-v1",
    ],
    title: "整数の何倍かを示す",
    text: m`$n$ が整数のとき、$6n+15=3(2n+5)$。括弧の中の $2n+5$ も整数なので、いつでも $3$ の倍数です。`,
  },
  {
    ids: [
      "jr-square-roots-both-4-v1", "jr-square-roots-both-6-v1",
      "jr-equations-check-jr-square-roots-both-4-v1", "jr-equations-check-jr-square-roots-both-6-v1",
    ],
    title: "二乗したときの符号",
    text: m`$0$ でない実数を二乗すると、正の数になります。数直線では $+0$ と $-0$ は同じ原点です。平方根の個数は異なる値を数えます。`,
  },
  {
    ids: [
      "jr-equations-check-jr-linear-equation-linear-2-v1", "jr-equations-check-jr-linear-equation-linear-6-v1",
    ],
    title: "両辺を丸ごと割る",
    text: m`$3x+12=21$ の両辺を $3$ で割ると、左辺は $\dfrac{3x+12}{3}=x+4$。定数の項も割るので、$x+4=7$ です。`,
  },
  {
    ids: [
      "jr-equations-check-jr-quadratic-equation-zero-product-2-v1", "jr-equations-check-jr-quadratic-equation-zero-product-6-v1",
    ],
    title: "割る前に0の可能性を調べる",
    text: m`$x^2=8x$ の両辺を $x$ で割れるのは $x\ne0$ のときだけ。$x(x-8)=0$ とすれば、両方の解 $0,8$ が残ります。`,
  },
  {
    ids: [
      "jr-proportion-direct-4-v1", "jr-proportion-inverse-4-v1",
      "jr-proportion-direct-6-v1", "jr-proportion-inverse-6-v1",
      "jr-functions-check-jr-proportion-inverse-4-v1", "jr-functions-check-jr-proportion-inverse-6-v1",
    ],
    title: "比と積のどちらが一定か",
    text: m`比例か反比例と分かっていれば、$x\ne0$ の二組の値で比 $\dfrac yx$ と積 $xy$ を比べます。たとえば $(1,10),(5,2)$ では比は異なり、積はどちらも $10$。反比例なので $y=\dfrac{10}{x}$ です。`,
  },
  {
    ids: [
      "jr-functions-check-jr-proportion-direct-2-v1", "jr-functions-check-jr-proportion-direct-6-v1",
    ],
    title: "増加量を比べる",
    text: m`$y=ax$ で $x$ が $h$ 増えると、$y$ は $a(x+h)-ax=ah$ だけ変わります。たとえば $y=5x$ で $x$ が $2$ 増えれば、$y$ は $10$ 増えます。`,
  },
  {
    ids: [
      "jr-functions-check-jr-quadratic-function-rate-2-v1", "jr-functions-check-jr-quadratic-function-rate-6-v1",
    ],
    title: "両端の点の高さを比べる",
    text: m`$y=x^2$ では、$x=-1$ と $x=1$ の点の高さはどちらも $1$。二点を結ぶ直線は水平です。変化の割合は、この直線の傾きです。`,
  },
  {
    ids: ["jr-functions-check-jr-proportion-direct-4-v1"],
    title: "変わらない量を探す",
    text: m`比例なら $y=ax$ なので、$x\ne0$ のとき比 $\dfrac yx$ が一定です。反比例なら $y=\dfrac ax$ なので積 $xy$ が一定です。二組の値で、どちらが同じになるか比べます。`,
  },
  {
    ids: [
      "jr-angles-straight-4-v1", "jr-angles-straight-6-v1",
      "jr-geometry-check-jr-angles-straight-4-v1", "jr-geometry-check-jr-angles-straight-6-v1",
    ],
    title: "同じ位置の角を探す",
    text: m`平行な二直線を一本の直線が横切るとき、二つの交点の同じ位置にある角が同位角です。たとえば、一方の交点の右上の角と他方の右上の角は等しくなります。`,
  },
  {
    ids: [
      "jr-similarity-area-4-v1", "jr-similarity-area-6-v1",
      "jr-geometry-check-jr-similarity-area-4-v1", "jr-geometry-check-jr-similarity-area-6-v1",
    ],
    title: "面積の倍率を戻す",
    text: m`小さい方からの長さの比が $1:4$ なら、相似な図形の面積の比は $1:16$。大きい方が $80\,\mathrm{cm}^2$ なら、小さい方は $80\div16=5$ より $5\,\mathrm{cm}^2$ です。`,
  },
  {
    ids: [
      "jr-circle-angles-inscribed-4-v1", "jr-circle-angles-inscribed-6-v1",
      "jr-geometry-check-jr-circle-angles-inscribed-4-v1", "jr-geometry-check-jr-circle-angles-inscribed-6-v1",
    ],
    title: "弧の両端をそろえる",
    text: m`円周角が見込むのは、両辺が円周と交わる二点を結ぶ弧のうち、角の頂点を含まない方です。中心角が見込む弧と一致すれば、円周角はその半分です。`,
  },
  {
    ids: [
      "jr-pythagoras-area-proof-2-v1", "jr-pythagoras-area-proof-3-v1",
      "jr-geometry-check-jr-pythagoras-area-proof-2-v1", "jr-geometry-check-jr-pythagoras-area-proof-3-v1",
    ],
    title: "外枠から4枚分を引く",
    text: m`一辺 $8$ の正方形に、直角を挟む辺が $3,5$ の直角三角形を4枚、重ならないように置きます。余白の面積は $8^2-4\cdot\dfrac{3\cdot5}{2}=34$。余白が正方形なら、この面積がその一辺の長さの二乗です。`,
  },
  {
    ids: [
      "jr-area-volume-area-4-v1", "jr-area-volume-area-6-v1",
      "jr-geometry-check-jr-area-volume-area-4-v1", "jr-geometry-check-jr-area-volume-area-6-v1",
    ],
    title: "底辺に対応する高さ",
    text: m`底辺を決めたら、向かいの頂点から底辺を含む直線に垂線を下ろします。その長さが高さです。三角形の面積は、底辺の長さと高さの積の半分です。`,
  },
  {
    ids: [
      "jr-geometry-check-jr-area-volume-volume-2-v1", "jr-geometry-check-jr-area-volume-volume-6-v1",
    ],
    title: "体積をそろえる高さ",
    text: m`底面積と高さが同じなら、角錐の体積は角柱の $\dfrac13$。底面積を変えずに体積を $3$ 倍にするには、高さを $3$ 倍にします。`,
  },
  {
    ids: [
      "jr-geometry-check-jr-angles-triangle-3-v1", "jr-geometry-check-jr-angles-triangle-4-v1",
      "jr-geometry-check-jr-angles-triangle-5-v1", "jr-geometry-check-jr-angles-triangle-7-v1",
      "jr-geometry-check-ready-2-v1",
    ],
    title: "三角形の内角の和",
    text: m`三つの内角を足すと $180^\circ$。二つの角が $48^\circ,72^\circ$ なら、残りは $180^\circ-(48^\circ+72^\circ)=60^\circ$ です。`,
  },
  {
    ids: [
      "jr-averages-median-4-v1", "jr-averages-median-6-v1",
      "jr-data-check-jr-averages-median-4-v1", "jr-data-check-jr-averages-median-6-v1",
    ],
    title: "合計と中央の値を比べる",
    text: m`$1,2,3$ の最大値だけを $9$ に替えると、合計は $6$ 増えます。平均値は $6\div3=2$ 増えますが、中央の値は $2$ のままです。`,
  },
  {
    ids: [
      "jr-frequency-quartiles-relative-4-v1", "jr-frequency-quartiles-relative-6-v1",
      "jr-data-check-jr-frequency-quartiles-relative-2-v1", "jr-data-check-jr-frequency-quartiles-relative-4-v1",
      "jr-data-check-jr-frequency-quartiles-relative-6-v1",
    ],
    title: "組ごとの割合を比べる",
    text: m`全体の人数が違うときは、その階級の人数を各組の人数で割ります。$15$ 人中 $9$ 人は $0.6$、$24$ 人中 $12$ 人は $0.5$。この例では $9$ 人の方が全体に占める割合は大きくなります。`,
  },
  {
    ids: [
      "jr-probability-count-4-v1", "jr-probability-count-6-v1",
      "jr-data-check-jr-probability-count-4-v1",
    ],
    title: "同じ確率で選ばれるもの",
    text: m`どの玉も同じ確率で選ぶとき、赤玉 $2$ 個、白玉 $1$ 個なら、赤の確率は $\dfrac23$ です。二色の確率が等しくなるには、それぞれの色の玉が同じ数だけ必要です。`,
  },
  {
    ids: [
      "jr-data-check-jr-probability-count-2-v1", "jr-data-check-jr-probability-count-6-v1",
    ],
    title: "袋ごとに分母を決める",
    text: m`各袋でどの玉も同じ確率で引くなら、赤玉の個数をその袋の玉の総数で割ります。赤が $4$ 個中 $2$ 個と、$9$ 個中 $3$ 個なら、$\dfrac24>\dfrac39$。赤玉が少ない方でも赤が出やすいことがあります。`,
  },
  {
    ids: [
      "mc-vectors-check-mc-vector-components-reverse-2-v1", "mc-vectors-check-mc-vector-components-reverse-6-v1",
    ],
    title: "同じ向きか、反対向きか",
    text: m`終点の座標から始点の座標を引きます。たとえば $(2,-3)$ に対して $(6,-9)$ は $3$ 倍なので同じ向き、$(-2,3)$ は $-1$ 倍なので反対向きです。両方の成分に同じ数が掛かるかを見ます。`,
  },
  {
    ids: [
      "mc-vectors-check-mc-vector-dot-components-2-v1", "mc-vectors-check-mc-vector-dot-components-6-v1",
    ],
    title: "垂直になる成分を決める",
    text: m`どちらも $\vec 0$ でないとき、二つのベクトルが垂直であることと、内積が $0$ であることは同値です。たとえば $(1,2)$ と $(t,-2)$ なら、内積は $t-4$。垂直になるのは $t=4$ のときです。`,
  },
  {
    ids: [
      "mc-vectors-check-mc-vector-division-internal-2-v1", "mc-vectors-check-mc-vector-division-internal-6-v1",
    ],
    title: "二つの距離を比べる",
    text: m`数直線上で $A(-1),P(3),B(9)$ なら、$AP=3-(-1)=4$、$PB=9-3=6$ です。内分比は $AP:PB=4:6=2:3$ です。`,
  },
  {
    ids: [
      "mc-vectors-check-mc-vector-components-reverse-7-v1", "mc-vectors-check-mc-vector-components-reverse-3-v1",
      "mc-vectors-check-mc-vector-components-reverse-4-v1", "mc-vectors-check-mc-vector-components-reverse-5-v1",
      "mc-vectors-check-ready-2-v1",
    ],
    title: "終点から始点を引く",
    text: m`$\overrightarrow{BA}$ では出発点が $B$ です。たとえば $A(4,1),B(2,5)$ なら、$\overrightarrow{BA}=(4-2,1-5)=(2,-4)$ です。`,
  },
  {
    ids: ["mc-vectors-check-guided-2-v1"],
    title: "向きと内積を見る",
    text: m`矢印の終点から始点の座標を引くと、各方向への変化が分かります。二つの $0$ でないベクトルが互いに実数倍なら平行、対応する成分の積の和が $0$ なら垂直です。`,
  },
  {
    ids: [
      "mc-space-check-mc-space-coordinates-projection-2-v1", "mc-space-check-mc-space-coordinates-projection-6-v1",
    ],
    title: "平面の上と下を考える",
    text: m`$xy$ 平面に垂線を下ろしても $x,y$ は変わりません。足が $(1,3,0)$ で距離が $6$ なら、$|z|=6$。上側なら $z=6$、下側なら $z=-6$ です。`,
  },
  {
    ids: [
      "mc-complex-check-mc-complex-point-point-2-v1", "mc-complex-check-mc-complex-point-point-6-v1",
    ],
    title: "象限で符号を選ぶ",
    text: m`$z=4+bi$ で $b$ は実数、$|z|=5$ なら $4^2+b^2=25$ から $b=\pm3$。第 $1$ 象限なら虚部は正なので、点は $(4,3)$ です。`,
  },
  {
    ids: [
      "mc-complex-check-mc-complex-polar-quadrant-2-v1", "mc-complex-check-mc-complex-polar-quadrant-6-v1",
    ],
    title: "実部と虚部の符号を合わせる",
    text: m`$z=r(\cos\theta+i\sin\theta)$ で $r>0$。実部と虚部の符号は、順に余弦と正弦の符号です。たとえば $z=-1+i$ は第 $2$ 象限にあり、$0\le\theta<2\pi$ なら $\theta=\dfrac{3\pi}{4}$ です。`,
  },
  {
    ids: [
      "mc-conics-check-mc-parabola-horizontal-2-v1", "mc-conics-check-mc-parabola-horizontal-6-v1",
    ],
    title: "焦点と準線までの距離を等しくする",
    text: m`焦点 $(1,0)$、準線 $x=-1$ なら、$\sqrt{(x-1)^2+y^2}=|x+1|$。両辺は非負なので二乗でき、整理すると $y^2=4x$ です。$x\ge0$ なので右に開きます。`,
  },
  {
    ids: [
      "mc-conics-check-mc-conic-shift-parabola-2-v1", "mc-conics-check-mc-conic-shift-parabola-6-v1",
    ],
    title: "式では移動を戻し、焦点は一緒に動かす",
    text: m`$y^2=8x$ を右に $3$、下に $1$ 動かします。移動後の点 $(x,y)$ を元に戻すと $(x-3,y+1)$。式は $(y+1)^2=8(x-3)$ で、焦点は $(2,0)$ から $(5,-1)$ に移ります。`,
  },
  {
    ids: [
      "mc-parametric-elimination-line-4-v1", "mc-parametric-elimination-line-5-v1",
      "mc-curves-check-mc-parametric-elimination-line-4-v1", "mc-curves-check-mc-parametric-elimination-line-5-v1",
    ],
    title: "候補の点に戻れるか",
    text: m`例えば $x=t+1,\ y=t-1$ で $t$ が実数全体を動くとします。直線 $x=y+2$ 上のどの点でも $t=y+1$ とすれば、二つの式が同時に成り立ちます。`,
  },
  {
    ids: [
      "mc-parametric-elimination-range-4-v1", "mc-parametric-elimination-range-5-v1",
      "mc-curves-check-mc-parametric-elimination-range-4-v1", "mc-curves-check-mc-parametric-elimination-range-5-v1",
    ],
    title: "減る座標の上限を求める",
    text: m`$y=3-t$、$t>1$ なら、$t$ が増えるほど $y$ は減ります。$t=3-y>1$ より $-y>-2$。負の数で割るので $y<2$ です。`,
  },
  {
    ids: [
      "mc-curves-check-mc-parametric-elimination-range-2-v1", "mc-curves-check-mc-parametric-elimination-range-6-v1",
    ],
    title: "端の点に対応する値を確かめる",
    text: m`$x=t^2,\ y=t+1$ で $0<t\leqq1$ なら $t=y-1$。$(0,1)$ には $t=0$ が必要なので通りません。$(1,2)$ は $t=1$ で通ります。`,
  },
  {
    ids: [
      "mc-representation-check-mc-data-representation-pareto-2-v1", "mc-representation-check-mc-data-representation-pareto-6-v1",
    ],
    title: "初めて目標に届くところ",
    text: m`件数が $6,3,1$ なら、多い順に足すと $6,9,10$ です。全 $10$ 件の $80\%$ 以上にするには $8$ 件以上必要なので、二つ目まで選びます。`,
  },
  {
    ids: [
      "mc-representation-check-mc-matrix-table-read-2-v1", "mc-representation-check-mc-matrix-table-read-6-v1",
    ],
    title: "同じ品目の列を比べる",
    text: m`行が店、列が品目なら、列を固定して上下を比べます。$\begin{pmatrix}3&8\\7&5\end{pmatrix}$ の第 $2$ 列では、上の店の方が $8-5=3$ 個多く売っています。`,
  },
  {
    ids: [
      "mb-sequence-terms-next-3-v1", "mb-sequence-terms-next-6-v1",
      "mb-sequences-check-mb-sequence-terms-next-2-v1", "mb-sequences-check-mb-sequence-terms-next-3-v1",
      "mb-sequences-check-mb-sequence-terms-next-6-v1", "mb-sequences-check-mb-sequence-terms-next-7-v1",
      "mb-sequences-check-guided-2-v1", "mb-sequences-check-ready-2-v1",
    ],
    title: "番号に足すか、値に足すか",
    text: m`$a_{n+1}$ は次の番号の項、$a_n+1$ は今の値に $1$ を足した数です。$a_n=3n$ なら $a_{2+1}=9$ ですが、$a_2+1=7$ です。隣の項との差が $1$ なら二つは一致します。`,
  },
  {
    ids: [
      "mb-sequences-check-mb-sequence-terms-term-2-v1", "mb-sequences-check-mb-sequence-terms-term-6-v1",
    ],
    title: "項の値から番号を探す",
    text: m`$a_n=2n+1$ で、第 $5$ 項は $a_5=11$。値が $5$ の項を探すなら、$2n+1=5$ を解きます。$n=2$ は正の整数なので第 $2$ 項です。`,
  },
  {
    ids: [
      "mb-recurrence-check-mb-recurrence-add-2-v1", "mb-recurrence-check-mb-recurrence-add-6-v1",
    ],
    title: "前の項へ戻る",
    text: m`$a_{n+1}=a_n+4$ なら、一つ戻る式は $a_n=a_{n+1}-4$。$a_3=11$ からは $a_2=7$、$a_1=3$ と戻ります。先へ進むときは $4$ を足します。`,
  },
  {
    ids: ["mb-binomial-distribution-exact-1-v1"],
    title: "指定された並びを数える",
    text: m`例えば独立に $4$ 回投げてすべて表なら、並びは一つです。その一通りの確率は、各回に表が出る確率を $4$ 回掛けたものです。`,
  },
  {
    ids: [
      "mb-distribution-conditions-normal-5-v1", "mb-distribution-conditions-normal-6-v1",
      "mb-distribution-conditions-normal-7-v1", "mb-distributions-check-mb-distribution-conditions-normal-5-v1",
      "mb-distributions-check-mb-distribution-conditions-normal-6-v1", "mb-distributions-check-mb-distribution-conditions-normal-7-v1",
    ],
    title: "標本平均が正規分布に従う条件",
    text: m`同じ正規分布から独立に抽出した値は、和も平均も正規分布に従います。母集団の形が不明なら、少数の標本では保証できません。独立に同じ分布から抽出し、分散が正で有限なら、標本数が十分多いとき中心極限定理で正規近似できます。`,
  },
  {
    ids: [
      "mb-distributions-check-mb-random-variable-point-2-v1", "mb-distributions-check-mb-random-variable-point-6-v1",
    ],
    title: "同じ値になるカードを集める",
    text: m`$-3,0,3,4$ のカードから等確率で $1$ 枚引き、絶対値を $X$ とします。$X=3$ になるのは $-3,3$ の $2$ 枚なので、$P(X=3)=\dfrac24=\dfrac12$ です。`,
  },
  {
    ids: [
      "mb-distributions-check-mb-expectation-mean-2-v1", "mb-distributions-check-mb-expectation-mean-6-v1",
    ],
    title: "賞金から代金を引く",
    text: m`毎回払う代金は、外れたときにも引きます。$1$ 回 $80$ 円で、賞金 $0$ 円と $200$ 円が同じ確率なら、損益は $-80$ 円と $120$ 円。期待値は $\dfrac{-80+120}{2}=20$ 円です。`,
  },
  {
    ids: [
      "mb-inference-meaning-interval-6-v1", "mb-inference-meaning-interval-target-new-1-v1",
      "mb-inference-check-mb-inference-meaning-interval-6-v1", "mb-inference-check-mb-inference-meaning-interval-target-new-1-v1",
    ],
    title: "一点に決められるか",
    text: m`母平均の信頼区間が $[28,32]$ なら、$29$ も $30$ も区間に入ります。どちらか一方が母平均だとはいえません。`,
  },
  {
    ids: [
      "mb-residuals-limits-2-v1", "mb-society-check-mb-residuals-limits-2-v1",
    ],
    title: "範囲内にもずれがある",
    text: m`例えば気温が同じ日でも売上は日ごとに違います。直線は同じ気温に予測値を一つだけ返すので、観測した範囲の内側にも実測値とのずれが残ります。`,
  },
  {
    ids: [
      "mb-residuals-limits-3-v1", "mb-society-check-mb-residuals-limits-3-v1",
    ],
    title: "直線が表せる変化を見る",
    text: m`直線なら、横に同じだけ進むと縦の変化はどこでも同じです。点の並びで変化の大きさや向きが途中から変わるなら、直線からのずれに偏りが出ます。`,
  },
  {
    ids: ["mb-residuals-limits-4-v1"],
    title: "外れた理由を調べる",
    text: m`記録ミスなら原資料で確かめて直します。実際の観測なら、大きく外れたこと自体が手掛かりです。相関の強さだけで判断せず、除くときは理由と影響を示します。`,
  },
  {
    ids: ["mb-residuals-limits-5-v1"],
    title: "出力だけの単位を変える",
    text: m`例えば $y=3x+2$ を $z=2y+5$ に換算すると、$z=2(3x+2)+5=6x+9$。式全体を $2$ 倍し、最後の $5$ は切片だけに加わります。`,
  },
  {
    ids: ["mb-residuals-limits-1-v1"],
    title: "ほかの原因を考える",
    text: m`暑い日に冷たい飲み物の売上とプールの利用者数がともに増えても、一方が他方を増やしたとは限りません。両方に気温が影響し得るからです。`,
  },
  {
    ids: [
      "mb-residuals-limits-6-v1", "mb-society-check-mb-residuals-limits-6-v1",
    ],
    title: "作成に使っていないデータで試す",
    text: m`式を作ったときのデータには、その時だけの偶然も含まれます。後の予測に使えるかは、式作りに使っていない期間のデータで予測と実測の差を調べます。`,
  },
  {
    ids: [
      "mb-residuals-limits-7-v1", "mb-society-check-mb-residuals-limits-7-v1",
    ],
    title: "予測の難しさをそろえる",
    text: m`予測しやすい日の誤差と難しい日の誤差は、そのまま比べられません。どちらの作成にも使っていない同じデータを与え、同じ指標で誤差を比べます。`,
  },
  {
    ids: [
      "mb-survey-simulation-design-2-v1", "mb-society-check-mb-survey-simulation-design-2-v1",
    ],
    title: "各回を独立に作る",
    text: m`独立なら、前の結果を知っても次の確率は変わりません。各回で決めた確率を保ち、新しく独立な乱数を使います。同じ乱数の使い回しでは、出ない並びが生じます。`,
  },
  {
    ids: [
      "mb-survey-simulation-design-3-v1", "mb-society-check-mb-survey-simulation-design-3-v1",
    ],
    title: "答えを誘導する言葉を外す",
    text: m`「安全な道路拡張に賛成ですか」では「安全な」が評価を先に伝えます。内容を事実で示し、「この道路拡張に賛成ですか、反対ですか」と中立に尋ねます。`,
  },
  {
    ids: ["mb-survey-simulation-design-4-v1"],
    title: "同じ実験を再現できる記録",
    text: m`条件や確率、乱数から結果を作る手順、試行回数と集計方法を残します。同じ乱数列まで再現したいときは、使った乱数の生成方法と初期値も記録します。`,
  },
  {
    ids: ["mb-survey-simulation-design-5-v1"],
    title: "集計に必要な情報を絞る",
    text: m`例えば年齢層別の傾向を調べるには、年代だけで集計できる場合があります。目的を満たす範囲で質問を絞れば、回答者を特定できる情報を減らせます。`,
  },
  {
    ids: ["mb-survey-simulation-design-1-v1"],
    title: "条件を分けて記録する",
    text: m`例えば朝と夕方で混雑を比べるなら、各観測に時間帯を添えます。記録を一つにまとめてしまうと、違いが出たか判定できません。`,
  },
  {
    ids: ["mb-survey-simulation-design-6-v1"],
    title: "結果が成り立つ条件を探す",
    text: m`計算機の中では、設定した条件のもとで結果が出ます。現実でも同じ結果を期待できるかは、条件が実態に近いかを調べ、実測値とも比べて判断します。`,
  },
  {
    ids: [
      "mb-survey-simulation-design-7-v1", "mb-society-check-mb-survey-simulation-design-7-v1",
    ],
    title: "結果を読める条件を添える",
    text: m`誰をいつ、どのように選び、何人から回答を得たかで、結果を当てはめられる範囲が変わります。調べた項目の定義や単位も明示します。`,
  },
  {
    ids: [
      "mb-society-check-mb-compound-growth-simple-2-v1", "mb-society-check-mb-compound-growth-simple-6-v1",
    ],
    title: "単利の基準は最初の元金",
    text: m`元金 $6000$ 円、年率 $4\%$ の単利なら、毎年の利息は $6000\times0.04=240$ 円です。入出金や税、手数料がなければ、$3$ 年間の利息は $240\times3=720$ 円です。`,
  },
  {
    ids: ["mb-society-check-mb-data-function-predict-6-v1"],
    title: "二点から直線を決める",
    text: m`まず縦の変化を横の変化で割り、傾き $a$ を求めます。例えば $(2,7)$ を通るなら $7=2a+b$。これで切片 $b$ が決まり、$y=ax+b$ に予測したい $x$ を代入できます。`,
  },
  {
    ids: [
      "ma-counting-check-ma-circular-permutation-circle-1-v1", "ma-counting-check-ma-circular-permutation-circle-4-v1",
    ],
    title: "一人を基準にする",
    text: m`回転だけを同じとする円卓では、一人を固定すると並びを一度ずつ数えられます。異なる $6$ 人なら、残りの $5$ 人の並べ方は $5!=120$ 通り。左右を反転した並びは別です。`,
  },
  {
    ids: [
      "ma-probability-check-ma-events-coin-event-2-v1", "ma-probability-check-ma-events-coin-event-7-v1",
    ],
    title: "表の出る場所を選ぶ",
    text: m`硬貨を $3$ 回投げて表がちょうど $1$ 回なら、表は初め、真ん中、最後のどこかです。結果は「表裏裏、裏表裏、裏裏表」の $3$ 通り。「少なくとも $1$ 回」なら表が $2$ 回や $3$ 回の結果も含みます。`,
  },
  {
    ids: [
      "ma-plane-geometry-check-ma-area-ratios-squared-ratio-2-v1", "ma-plane-geometry-check-ma-area-ratios-squared-ratio-7-v1",
    ],
    title: "面積の和を分ける",
    text: m`相似な二つの三角形の長さの比が $1:2$ なら、面積の比は $1^2:2^2=1:4$。小さい方は面積の和の $\dfrac{1}{1+4}$ です。`,
  },
  {
    ids: [
      "ma-plane-geometry-check-ma-common-tangents-external-common-2-v1", "ma-plane-geometry-check-ma-common-tangents-external-common-7-v1",
    ],
    title: "半径の差か、和か",
    text: m`接点に引いた半径は接線に垂直です。半径が $4,2$、中心間距離が $10$ なら、接線に垂直な方向のずれは、中心が同じ側なら $4-2=2$、反対側なら $4+2=6$。接点間の長さの二乗は、順に $10^2-2^2=96$、$10^2-6^2=64$ です。`,
  },
  {
    ids: [
      "ma-space-lines-planes-line-plane-1-v1", "ma-space-lines-planes-line-plane-2-v1",
      "ma-space-lines-planes-line-plane-7-v1", "ma-space-construction-check-ma-space-lines-planes-line-plane-1-v1",
      "ma-space-construction-check-ma-space-lines-planes-line-plane-7-v1",
    ],
    title: "面に垂直かを調べる",
    text: m`交点を通り、面内で交わる二直線を選びます。例えば縦の辺 $AE$ は底面の $AB$ と $AD$ の両方に垂直なので、底面に垂直です。`,
  },
  {
    ids: [
      "ma-space-lines-planes-line-plane-3-v1", "ma-space-lines-planes-line-plane-4-v1",
      "ma-space-construction-check-ma-space-lines-planes-line-plane-3-v1",
    ],
    title: "直線を含む面を探す",
    text: m`直方体の上面と底面は平行です。上面にある直線を延長しても底面には届かないので、その直線と底面は平行です。`,
  },
  {
    ids: [
      "ma-space-lines-planes-line-plane-6-v1", "ma-space-construction-check-ma-space-lines-planes-line-plane-6-v1",
    ],
    title: "交点を通る直線と角を比べる",
    text: m`面に垂直な直線なら、交点を通る面内のどの直線とも直角に交わります。直角でない組が一つでも見つかれば、面に垂直とはいえません。`,
  },
  {
    ids: [
      "ma-space-lines-planes-line-plane-5-v1", "ma-space-lines-planes-line-plane-8-v1",
      "ma-space-construction-check-ma-space-lines-planes-line-plane-5-v1", "ma-space-construction-check-ma-space-lines-planes-line-plane-8-v1",
    ],
    title: "面にある二点を探す",
    text: m`平面上の異なる二点を通る直線は、その平面に含まれます。例えば直方体の面 $EFGH$ には $E,F$ があるので、直線 $EF$ は平面 $EFGH$ に含まれます。`,
  },
  {
    ids: [
      "ma-integers-check-ma-prime-factorization-divisor-count-2-v1", "ma-integers-check-ma-prime-factorization-divisor-count-7-v1",
    ],
    title: "偶奇で選べる指数を絞る",
    text: m`$20=2^2\times5$ の正の約数は $2^a\times5^b$ の形です。$b$ は $0,1$。奇数なら $a=0$ なので $2$ 個、偶数なら $a=1,2$ なので $2\times2=4$ 個です。`,
  },
  {
    ids: ["m1-square-roots-real-domain-1-v1"],
    title: "0も非負に含める",
    text: m`$\sqrt a$ を実数として考える条件は $a\ge0$ です。正の数だけでなく、境界の $0$ も含みます。`,
  },
  {
    ids: [
      "m1-square-roots-real-domain-2-v1", "m1-number-expression-check-practice-m1-square-roots-real-domain-v1",
    ],
    title: "二乗して作れる数か",
    text: m`正の数どうしの積も、負の数どうしの積も正です。$0$ の二乗は $0$ なので、実数の二乗はいつも $0$ 以上です。`,
  },
  {
    ids: [
      "m1-square-roots-real-domain-3-v1", "m1-number-expression-check-review-m1-square-roots-real-domain-v1",
    ],
    title: "根号が表す方を選ぶ",
    text: m`$36$ の平方根は $6$ と $-6$。$\sqrt{36}$ はそのうち非負の方を表すので、$6$ です。`,
  },
  {
    ids: ["m1-number-expression-check-practice-m1-terms-degree-degree-form-2-v1"],
    title: "文字がない項の次数",
    text: m`次数は、その項に含まれる文字の指数の和です。例えば $4$ には文字が一つも掛かっていません。このような $0$ でない定数の次数を $0$ とします。`,
  },
  {
    ids: ["m1-direct-proof-expand-square-1-v1"],
    title: "括弧全体を掛ける",
    text: m`例えば $(3x)^2=(3x)(3x)$ です。数と文字をそれぞれまとめると、$3^2x^2=9x^2$ になります。`,
  },
  {
    ids: [
      "m1-direct-proof-consecutive-3-v1", "m1-sets-logic-check-m1-direct-proof-choose-consecutive-3-v1",
    ],
    title: "奇数の間隔を式にする",
    text: m`奇数は $2n+1$（$n$ は整数）と書けます。そこから $2$ ずつ進めば連続する奇数を、$6$ 進めば差が $6$ の奇数を、同じ $n$ で表せます。和を求めたら、示したい倍数の形にくくります。`,
  },
  {
    ids: [
      "m1-direct-proof-consecutive-4-v1", "m1-direct-proof-consecutive-6-v1",
    ],
    title: "中央からの差で表す",
    text: m`連続する整数の中央を $n$ とすると、両側に同じだけ離れた数は $n-k,n+k$ です。和をとると $-k$ と $+k$ が打ち消し合います。`,
  },
  {
    ids: [
      "m1-proof-contrapositive-compound-contra-6-v1", "m1-sets-logic-check-m1-proof-contrapositive-choose-compound-contra-2-v1",
    ],
    title: "対偶で値を決める",
    text: m`「少なくとも一方が $0$ でない」の否定は「両方とも $0$」です。この二つの値を代入すると、例えば $3x^2+4y^2$ は $0$ になります。これが元の仮定の否定になるか確かめます。`,
  },
  {
    ids: [
      "m1-proof-contradiction-irrational-root-1-v1", "m1-proof-contradiction-root-plan-new-1-v1",
    ],
    title: "既約分数にする理由",
    text: m`例えば $\sqrt5$ が有理数なら、互いに素な整数 $a,b$（$b>0$）で $\sqrt5=\dfrac ab$ と書けます。二乗すると $a^2=5b^2$。素数 $5$ が $a^2$ を割るので $a$ は $5$ の倍数。$a=5k$ とおくと $b^2=5k^2$ で $b$ も $5$ の倍数です。互いに素という条件に矛盾します。`,
  },
  {
    ids: [
      "m1-proof-contradiction-contradiction-4-v1", "m1-sets-logic-check-m1-proof-contradiction-choose-contradiction-1-v1",
    ],
    title: "結論を否定して積を調べる",
    text: m`「両方とも条件を満たす」を否定すると「少なくとも一方は満たさない」です。積では、一方に $0$ を代入すれば積も $0$ です。最初の仮定と比べます。`,
  },
  {
    ids: [
      "m1-proof-contradiction-root-plan-new-2-v1", "m1-sets-logic-check-m1-proof-contradiction-root-plan-2-v1",
    ],
    title: "倍数を代入して両辺を割る",
    text: m`整数 $p>1$ とし、$a^2=pb^2$ に $a=pk$（$k$ は整数）を入れます。$p^2k^2=pb^2$ より $b^2=pk^2$。$b$ も $p$ の倍数なら、公約数 $p$ があるので互いに素に反します。`,
  },
  {
    ids: ["m1-sets-logic-check-m1-direct-proof-choose-consecutive-1-v1"],
    title: "差を奇数の形に直す",
    text: m`隣り合う整数は $n$ と $n+1$ で表せます。平方の差なら二乗の項が消えます。例えば $2n-3$ も $2(n-2)+1$ と書き直せば、奇数だと分かります。`,
  },
  {
    ids: ["m1-sets-logic-check-m1-direct-proof-choose-consecutive-2-v1"],
    title: "中央からのずれを見る",
    text: m`中央を $n$ とすると、同じだけ離れた二つの数は $n-k$ と $n+k$ です。足すと $2n$ になり、中央からのずれ $-k$ と $+k$ が消えます。`,
  },
  {
    ids: ["m1-sets-logic-check-m1-proof-contrapositive-choose-compound-contra-1-v1"],
    title: "対偶で上限を足す",
    text: m`例えば「$u>1$ または $v>4$」の否定は「$u\le1$ かつ $v\le4$」です。二つの不等式を足せば和の上限が分かり、元の仮定の否定と比べられます。`,
  },
  {
    ids: [
      "m1-special-angles-derive-special-1-v1", "m1-special-angles-derive-special-4-v1",
    ],
    title: "角を基準に二辺を選ぶ",
    text: m`斜辺が $13$、鋭角 $\theta$ の向かいの辺が $5$、斜辺以外で角に接する辺が $12$ の直角三角形なら、$\sin\theta=\dfrac5{13}$、$\cos\theta=\dfrac{12}{13}$ です。`,
  },
  {
    ids: [
      "m1-special-angles-derive-special-2-v1", "m1-special-angles-derive-special-5-v1",
    ],
    title: "正三角形を半分にする",
    text: m`一辺 $2$ の正三角形で、頂点から底辺に下ろした垂線は底辺も頂角も二等分します。高さ $h$ は $h^2=2^2-1^2=3$ より $\sqrt3$。この高さは $60^\circ$ の向かいの辺で、$30^\circ$ の隣の辺です。`,
  },
  {
    ids: [
      "m1-special-angles-derive-special-3-v1", "m1-special-angles-derive-special-6-v1",
    ],
    title: "正方形を対角線で分ける",
    text: m`一辺 $1$ の正方形を対角線で分けると、鋭角がどちらも $45^\circ$ の直角二等辺三角形ができます。斜辺は $\sqrt{1^2+1^2}=\sqrt2$。角の向かいの辺と隣の辺は、ともに $1$ です。`,
  },
  {
    ids: [
      "m1-trig-sides-angles-trig-approximation-extra-1-v1", "m1-trigonometry-check-m1-trig-sides-angles-trig-approximation-1-v1",
    ],
    title: "正接から向かいの辺へ",
    text: m`直角三角形の鋭角 $\theta$ について、隣の辺（斜辺を除く）を $a$、向かいの辺を $b$ とすると、$\tan\theta=\dfrac ba$。両辺に $a$ を掛けると $b=a\tan\theta$ です。丸めるのは最後です。`,
  },
  {
    ids: [
      "m1-trig-sides-angles-trig-approximation-extra-2-v1", "m1-trigonometry-check-m1-trig-sides-angles-trig-approximation-2-v1",
    ],
    title: "正弦から斜辺へ",
    text: m`直角三角形の鋭角 $\theta$ について、向かいの辺を $b$、斜辺を $c$ とすると、$\sin\theta=\dfrac bc$。両辺に $c$ を掛けてから正弦で割ると $c=\dfrac b{\sin\theta}$ です。丸めるのは最後です。`,
  },
  {
    ids: [
      "m1-triangle-choice-choose-triangle-method-1-v1", "m1-triangle-choice-choose-triangle-method-2-v1",
      "m1-triangle-choice-choose-triangle-method-3-v1", "m1-triangle-choice-choose-triangle-method-5-v1",
      "m1-triangle-choice-choose-triangle-method-7-v1", "m1-triangle-choice-choose-triangle-method-8-v1",
      "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-1-v1", "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-2-v1",
      "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-4-v1", "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-6-v1",
      "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-7-v1", "m1-trigonometry-check-guided-1-v1",
    ],
    title: "辺と対角か、二辺とその間の角か",
    text: m`三角形 $ABC$ で辺 $a,b,c$ は順に角 $A,B,C$ の向かいです。$a=1,A=30^\circ,B=90^\circ$ なら、辺と対角の組に正弦定理を使い、 $\dfrac{b}{\sin B}=\dfrac{1}{\sin A}$ より $b=2$。$b=c=3,A=60^\circ$ なら、二辺とその間の角に余弦定理を使い、 $a^2=3^2+3^2-2\cdot3^2\cos A=9$ より $a=3$ です。`,
  },
  {
    ids: [
      "m1-triangle-choice-choose-triangle-method-4-v1", "m1-triangle-choice-choose-triangle-method-6-v1",
      "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-3-v1", "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-5-v1",
    ],
    title: "三辺から角を調べる",
    text: m`三角形 $ABC$ で辺 $a,b,c$ は順に角 $A,B,C$ の向かいです。三辺が分かれば余弦定理で $\cos A=\dfrac{b^2+c^2-a^2}{2bc}$。$a=5,b=3,c=4$ なら分子は $0$ なので $A=90^\circ$。余弦が正なら鋭角、負なら鈍角です。`,
  },
  {
    ids: ["m1-trigonometry-check-m1-special-angles-derive-special-1-v1"],
    title: "正三角形を半分にする",
    text: m`頂点から底辺に垂線を下ろすと、頂角と底辺が半分になります。一辺 $a$ のとき高さ $h$ は $h^2=a^2-\left(\dfrac a2\right)^2$ で求まり、頂点の $30^\circ$ には高さが隣り合います。`,
  },
  {
    ids: ["m1-trigonometry-check-m1-special-angles-derive-special-2-v1"],
    title: "対角線で直角三角形を作る",
    text: m`一辺 $a$ の正方形を対角線 $d$ で分けると、$45^\circ$ の角をもつ直角二等辺三角形になります。$d^2=a^2+a^2$ で斜辺を求め、向かいの辺と比べます。`,
  },
  {
    ids: [
      "m1-correlation-coefficient-correlation-calculation-3-v1", "m1-data-analysis-check-m1-correlation-coefficient-correlation-calculation-2-v1",
    ],
    title: "直線の向きと偏差の符号",
    text: m`両変数に散らばりがあり、全点が一直線上なら、二つの偏差は比例します。右上がりなら完全な正の相関で $r=1$、右下がりなら $r=-1$ です。値を変更したら平均を求め直します。二つの偏差が同符号なら積は正、異符号なら負、どちらかが $0$ なら積は $0$ です。`,
  },
];
