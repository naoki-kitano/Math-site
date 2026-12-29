import { intermediateReview } from "./intermediate-review";
// Group together only questions that can check the same decision. See review-decisions.ts.
export const reviewGroupsM3: readonly Record<string,string[]>[] = [
  ...intermediateReview.groups,
  // 関数に数や式を代入する / value
  {
    "与えられた値を代入する": [
      "m3-function-input-1-v1", "m3-function-input-3-v1",
      "m3-function-input-5-v1", "m3-function-input-13-v1",
    ],
    "指定された点がグラフ上にあるか判定する": [
      "m3-function-input-7-v1", "m3-function-input-9-v1",
      "m3-function-input-15-v1",
    ],
    "代入できるか先に確かめる": ["m3-function-input-11-v1"],
  },
  // 関数に数や式を代入する / expression
  {
    "入力を式に置き換えて展開する": [
      "m3-function-input-4-v1", "m3-function-input-6-v1",
      "m3-function-input-10-v1", "m3-function-input-14-v1",
    ],
    "入力への加算と出力への加算を区別する": ["m3-function-input-8-v1"],
    "入力の変化に伴う出力の差を求める": [
      "m3-function-input-12-v1", "m3-function-input-16-v1",
    ],
  },
  // 定義域と値域を区別する / domain
  {
    "分母から除外する値を決める": ["m3-domain-range-3-v1"],
    "根号の中が0以上になる範囲を求める": [
      "m3-domain-range-5-v1", "m3-domain-range-13-v1",
    ],
    "分母の根号の中を正にする": [
      "m3-domain-range-7-v1", "m3-domain-range-15-v1",
    ],
    "対数の真数を正にする": ["m3-domain-range-9-v1"],
    "根号と分母の条件を合わせる": ["m3-domain-range-11-v1"],
  },
  // 定義域と値域を区別する / range
  {
    "一次関数の範囲を求める": ["m3-domain-range-2-v1"],
    "頂点と両端を比べる": ["m3-domain-range-4-v1"],
    "二次関数の頂点を使う": [
      "m3-domain-range-8-v1", "m3-domain-range-10-v1",
      "m3-domain-range-14-v1",
    ],
    "平方根の最小値から値域を求める": ["m3-domain-range-6-v1"],
    "入力の範囲と端の開閉を平方根の値域に移す": ["m3-domain-range-16-v1"],
    "逆数で出せない値を調べる": ["m3-domain-range-12-v1"],
  },
  // 分数関数のグラフを読む / condition
  {
    "定義域と値域を求める": [
      "m3-rational-functions-4-v1", "m3-rational-functions-14-v1",
    ],
    "漸近線に対する位置を決める": [
      "m3-rational-functions-6-v1", "m3-rational-functions-12-v1",
    ],
    "約分後も除かれる点を求める": [
      "m3-rational-functions-8-v1", "m3-rational-functions-16-v1",
    ],
    "横軸との交点を求める": ["m3-rational-functions-10-v1"],
  },
  // 分数関数のグラフを読む / shape
  {
    "標準形から移動と漸近線を読む": ["m3-rational-functions-3-v1"],
    "基本形に変形する": ["m3-rational-functions-5-v1"],
    "座標軸との共通点の有無を説明する": ["m3-rational-functions-7-v1"],
    "分子と分母を見て漸近線を求める": [
      "m3-rational-functions-9-v1", "m3-rational-functions-13-v1",
    ],
    "指定した入力に対応する点を求める": ["m3-rational-functions-11-v1"],
    "基本形から縦軸との交点を求める": ["m3-rational-functions-15-v1"],
  },
  // 無理関数のグラフを読む / condition
  {
    "根号の条件から定義域と値域を求める": [
      "m3-radical-functions-4-v1", "m3-radical-functions-6-v1",
      "m3-radical-functions-14-v1",
    ],
    "二乗の平方根を絶対値で表す": ["m3-radical-functions-8-v1"],
    "入力範囲に応じた値域を求める": ["m3-radical-functions-10-v1"],
    "指定された点を通るか判定する": [
      "m3-radical-functions-12-v1", "m3-radical-functions-16-v1",
    ],
  },
  // 無理関数のグラフを読む / shape
  {
    "指定された入力に対応する点を求める": ["m3-radical-functions-2-v1"],
    "根号内の値から点を求める": ["m3-radical-functions-3-v1"],
    "平行移動と端の位置を特定する": ["m3-radical-functions-5-v1"],
    "横軸との交点を求める": [
      "m3-radical-functions-7-v1", "m3-radical-functions-13-v1",
    ],
    "出力から入力を逆算する": [
      "m3-radical-functions-9-v1", "m3-radical-functions-15-v1",
    ],
    "反転を読み取る": ["m3-radical-functions-11-v1"],
  },
  // 合成関数の計算順を読む / order
  {
    "内側から順に値を求める": [
      "m3-composition-3-v1", "m3-composition-5-v1",
      "m3-composition-11-v1", "m3-composition-13-v1",
    ],
    "合成の順序を変えた式を比べる": [
      "m3-composition-7-v1", "m3-composition-9-v1",
      "m3-composition-15-v1",
    ],
  },
  // 合成関数の計算順を読む / structure
  {
    "合成の式を作る": ["m3-composition-4-v1"],
    "合成と積を比べる": [
      "m3-composition-6-v1", "m3-composition-16-v1",
    ],
    "内側と外側の操作に分ける": [
      "m3-composition-8-v1", "m3-composition-10-v1",
      "m3-composition-12-v1", "m3-composition-14-v1",
    ],
  },
  // 合成関数の定義域を調べる / condition
  {
    "合成して定義域を求める": ["m3-composition-domain-3-v1"],
    "根号内が0以上となる範囲を求める": ["m3-composition-domain-5-v1"],
    "分母の根号に注意する": [
      "m3-composition-domain-7-v1", "m3-composition-domain-13-v1",
    ],
    "対数の真数条件を使う": ["m3-composition-domain-9-v1"],
    "根号の中の分数の符号を調べる": ["m3-composition-domain-11-v1"],
    "根号と分母の条件を両方残す": ["m3-composition-domain-15-v1"],
  },
  // 合成関数の定義域を調べる / retained
  {
    "根号を二乗しても元の制限を残す": [
      "m3-composition-domain-4-v1", "m3-composition-domain-12-v1",
    ],
    "逆数を整理しても元の制限を残す": [
      "m3-composition-domain-6-v1", "m3-composition-domain-14-v1",
    ],
    "二乗の平方根を扱う": ["m3-composition-domain-8-v1"],
    "外側に指定された範囲を反映する": [
      "m3-composition-domain-10-v1", "m3-composition-domain-16-v1",
    ],
  },
  // 逆関数を入力と出力から考える / linear
  {
    "一次関数の逆関数を作る": [
      "m3-inverse-functions-3-v1", "m3-inverse-functions-5-v1",
      "m3-inverse-functions-13-v1",
    ],
    "指定された区間を逆関数の条件に移す": [
      "m3-inverse-functions-7-v1", "m3-inverse-functions-15-v1",
    ],
    "逆関数と逆数を区別する": ["m3-inverse-functions-9-v1"],
    "対応する点の座標を入れ替える": ["m3-inverse-functions-11-v1"],
  },
  // 逆関数を入力と出力から考える / branch
  {
    "二次関数の範囲から符号を決める": [
      "m3-inverse-functions-4-v1", "m3-inverse-functions-8-v1",
      "m3-inverse-functions-12-v1", "m3-inverse-functions-14-v1",
    ],
    "逆関数が作れない理由を示す": ["m3-inverse-functions-6-v1"],
    "平方根の逆関数に条件を付ける": [
      "m3-inverse-functions-10-v1", "m3-inverse-functions-16-v1",
    ],
  },
  // グラフから方程式と不等式を読む / root
  {
    "平方根が定数となる条件を解く": ["m3-graph-equations-3-v1"],
    "平方根を含む不等式を解く": [
      "m3-graph-equations-5-v1", "m3-graph-equations-7-v1",
      "m3-graph-equations-11-v1",
    ],
    "二乗後の解を元の条件で確かめる": [
      "m3-graph-equations-9-v1", "m3-graph-equations-13-v1",
      "m3-graph-equations-15-v1",
    ],
  },
  // グラフから方程式と不等式を読む / fraction
  {
    "分母の条件を保って方程式を解く": ["m3-graph-equations-4-v1"],
    "分数式と定数の大小を比べる": [
      "m3-graph-equations-6-v1", "m3-graph-equations-10-v1",
      "m3-graph-equations-14-v1", "m3-graph-equations-16-v1",
    ],
    "分数式の符号を調べる": [
      "m3-graph-equations-8-v1", "m3-graph-equations-12-v1",
    ],
  },
  // 第1章を振り返る / inverse
  {
    "逆関数の値を求める": ["m3-functions-check-4-v1"],
    "逆関数とその定義域を求める": [
      "m3-functions-check-11-v1", "m3-functions-check-19-v1",
    ],
  },
  // 一般項と部分和を区別する / term
  {
    "指定された番号の項を求める": [
      "m3-sequence-basics-1-v1", "m3-sequence-basics-5-v1",
      "m3-sequence-basics-11-v1",
    ],
    "等比数列の一般項を作る": ["m3-sequence-basics-3-v1"],
    "公比を使って指定された項を求める": [
      "m3-sequence-basics-7-v1", "m3-sequence-basics-9-v1",
    ],
  },
  // 一般項と部分和を区別する / sum
  {
    "項から部分和を作る": [
      "m3-sequence-basics-2-v1", "m3-sequence-basics-6-v1",
      "m3-sequence-basics-10-v1",
    ],
    "部分和から一般項を復元する": [
      "m3-sequence-basics-4-v1", "m3-sequence-basics-8-v1",
      "m3-sequence-basics-12-v1",
    ],
  },
  // 収束と発散を読み分ける / limit
  {
    "定数列の極限を読む": ["m3-sequence-convergence-1-v1"],
    "小さくなる項を見分ける": [
      "m3-sequence-convergence-3-v1", "m3-sequence-convergence-5-v1",
      "m3-sequence-convergence-7-v1", "m3-sequence-convergence-11-v1",
    ],
    "項が0でないことと極限が0になることを区別する": ["m3-sequence-convergence-9-v1"],
  },
  // 収束と発散を読み分ける / behavior
  {
    "一定方向への発散を判定する": [
      "m3-sequence-convergence-2-v1", "m3-sequence-convergence-6-v1",
    ],
    "振動の幅と収束を考える": [
      "m3-sequence-convergence-4-v1", "m3-sequence-convergence-8-v1",
      "m3-sequence-convergence-10-v1", "m3-sequence-convergence-12-v1",
    ],
  },
  // 根号の差を有理化する / scale
  {
    "根号内と外の次数をそろえる": [
      "m3-sequence-radical-limit-4-v1", "m3-sequence-radical-limit-6-v1",
      "m3-sequence-radical-limit-8-v1", "m3-sequence-radical-limit-12-v1",
    ],
    "根号から取り出す式を検証する": ["m3-sequence-radical-limit-10-v1"],
  },
  // 等比数列の大きさと符号を見る / other
  {
    "初項が0でない数列の公比から振る舞いを調べる": [
      "m3-geometric-sequence-limit-2-v1", "m3-geometric-sequence-limit-4-v1",
      "m3-geometric-sequence-limit-6-v1", "m3-geometric-sequence-limit-8-v1",
    ],
    "初項が0のまま変わらないことを確かめる": ["m3-geometric-sequence-limit-10-v1"],
    "収束する公比の範囲を示す": ["m3-geometric-sequence-limit-12-v1"],
  },
  // 値の範囲ではさむ / shift
  {
    "上下から同じ値に近づくことを確かめて極限を求める": [
      "m3-sequence-squeeze-4-v1", "m3-sequence-squeeze-10-v1", "m3-sequence-squeeze-12-v1",
    ],
    "一定の範囲にあるだけでは収束しない例を挙げる": ["m3-sequence-squeeze-8-v1"],
    "上下界を自分で作る": ["m3-sequence-squeeze-6-v1"],
  },
  // 無限級数を部分和で考える / partial
  {
    "与えられた部分和から級数の和を求める": [
      "m3-infinite-series-meaning-3-v1", "m3-infinite-series-meaning-5-v1",
      "m3-infinite-series-meaning-9-v1", "m3-infinite-series-meaning-11-v1",
    ],
    "部分和を作って収束を判定する": ["m3-infinite-series-meaning-7-v1"],
  },
  // 無限級数を部分和で考える / necessary
  {
    "項の極限から発散を示す": [
      "m3-infinite-series-meaning-4-v1", "m3-infinite-series-meaning-12-v1",
    ],
    "項が0に近づく条件の限界を説明する": ["m3-infinite-series-meaning-6-v1"],
    "収束に必要な条件を導く": ["m3-infinite-series-meaning-8-v1"],
    "項をまとめて和の下限を示す": ["m3-infinite-series-meaning-10-v1"],
  },
  // 無限等比級数の条件を確かめる / condition
  {
    "公比から級数の収束を判定する": [
      "m3-geometric-series-2-v1", "m3-geometric-series-4-v1",
      "m3-geometric-series-6-v1", "m3-geometric-series-12-v1",
    ],
    "初項が0の級数で部分和を確かめる": ["m3-geometric-series-8-v1"],
    "収束する公比の範囲を求める": ["m3-geometric-series-10-v1"],
  },
  // 部分和で消える項を見つける / split
  {
    "二つの分数の差に直す": [
      "m3-telescoping-series-3-v1", "m3-telescoping-series-5-v1",
      "m3-telescoping-series-9-v1", "m3-telescoping-series-11-v1",
    ],
    "分解に必要な係数を検証する": ["m3-telescoping-series-7-v1"],
  },
  // 部分和で消える項を見つける / ends
  {
    "二つ離れた項の相殺を追う": [
      "m3-telescoping-series-4-v1", "m3-telescoping-series-12-v1",
    ],
    "隣り合う項の相殺を追う": [
      "m3-telescoping-series-6-v1", "m3-telescoping-series-8-v1",
    ],
    "最後に残る負の項を読む": ["m3-telescoping-series-10-v1"],
  },
  // 漸化式から収束を確かめる / verify
  {
    "初項に戻る周期を見つける": ["m3-recurrence-limit-4-v1"],
    "初項が漸化式の固定点か調べる": [
      "m3-recurrence-limit-6-v1", "m3-recurrence-limit-12-v1",
    ],
    "固定点からの差が拡大する向きを見る": ["m3-recurrence-limit-8-v1"],
    "極限の候補と収束の証明を区別する": ["m3-recurrence-limit-10-v1"],
  },
  // 数列と級数を自分で確かめる / term
  {
    "項とその和を求める": ["m3-sequences-check-5-v1"],
    "部分和から一般項を求める": ["m3-sequences-check-15-v1"],
  },
  // 数列と級数を自分で確かめる / squeeze
  {
    "上下界を作る": ["m3-sequences-check-10-v1"],
    "与えられた誤差の上限から極限を読む": ["m3-sequences-check-20-v1"],
  },
  // 数列と級数を自分で確かめる / meaning
  {
    "部分和の極限から級数の和を求める": ["m3-sequences-check-11-v1"],
    "項の極限から発散を示す": ["m3-sequences-check-21-v1"],
  },
  // 関数値と極限値 / near
  {
    "約分して極限を求める": [
      "m3-limit-and-value-3-v1", "m3-limit-and-value-5-v1",
      "m3-limit-and-value-7-v1", "m3-limit-and-value-11-v1",
    ],
    "約分した式が使える範囲を説明する": ["m3-limit-and-value-9-v1"],
  },
  // 関数値と極限値 / point
  {
    "関数値と極限を別々に求める": [
      "m3-limit-and-value-4-v1", "m3-limit-and-value-10-v1",
      "m3-limit-and-value-12-v1",
    ],
    "関数値のない点でも極限があるか調べる": ["m3-limit-and-value-6-v1"],
    "一点の値から極限が決まるか考える": ["m3-limit-and-value-8-v1"],
  },
  // 左右から近づく極限 / absolute
  {
    "片側で絶対値を外す": [
      "m3-one-sided-limits-3-v1", "m3-one-sided-limits-7-v1",
    ],
    "左右を比べて極限を調べる": [
      "m3-one-sided-limits-5-v1", "m3-one-sided-limits-9-v1",
      "m3-one-sided-limits-11-v1",
    ],
  },
  // 左右から近づく極限 / sides
  {
    "近づく側から符号を決める": ["m3-one-sided-limits-2-v1"],
    "逆数の左右の発散を比べる": [
      "m3-one-sided-limits-4-v1", "m3-one-sided-limits-6-v1",
      "m3-one-sided-limits-12-v1",
    ],
    "二乗の逆数の発散を調べる": ["m3-one-sided-limits-8-v1"],
    "定義が切り替わる点で左右を比べる": ["m3-one-sided-limits-10-v1"],
  },
  // 代入で求まる極限 / condition
  {
    "代入で極限を求める": [
      "m3-direct-substitution-2-v1", "m3-direct-substitution-4-v1",
      "m3-direct-substitution-6-v1", "m3-direct-substitution-8-v1",
      "m3-direct-substitution-12-v1",
    ],
    "そのまま代入できない理由を説明する": ["m3-direct-substitution-10-v1"],
  },
  // 因数分解と不定形 / compare
  {
    "式を整理して極限を調べる": [
      "m3-factorization-limits-4-v1", "m3-factorization-limits-6-v1",
      "m3-factorization-limits-8-v1", "m3-factorization-limits-12-v1",
    ],
    "不定形と極限の有無を区別する": ["m3-factorization-limits-10-v1"],
  },
  // 無限遠と式の主要項 / ratio
  {
    "逆数が0に近づくことを使う": ["m3-limits-at-infinity-1-v1"],
    "最高次数で割る": [
      "m3-limits-at-infinity-3-v1", "m3-limits-at-infinity-5-v1",
      "m3-limits-at-infinity-7-v1", "m3-limits-at-infinity-9-v1",
      "m3-limits-at-infinity-11-v1",
    ],
  },
  // 無限遠と式の主要項 / root
  {
    "正の無限大で根号の差を有理化する": [
      "m3-limits-at-infinity-4-v1", "m3-limits-at-infinity-10-v1",
    ],
    "負の無限大で絶対値の符号を決めて有理化する": ["m3-limits-at-infinity-8-v1"],
    "負の方向で根号を外すときの符号に注意する": [
      "m3-limits-at-infinity-6-v1", "m3-limits-at-infinity-12-v1",
    ],
  },
  // 三角関数の基本極限 / match
  {
    "基本極限の値を確認する": ["m3-trigonometric-limits-1-v1"],
    "角と分母をそろえる": [
      "m3-trigonometric-limits-3-v1", "m3-trigonometric-limits-5-v1",
      "m3-trigonometric-limits-7-v1", "m3-trigonometric-limits-9-v1",
      "m3-trigonometric-limits-11-v1",
    ],
  },
  // 三角関数の基本極限 / transform
  {
    "正接を正弦と余弦で表す": [
      "m3-trigonometric-limits-4-v1", "m3-trigonometric-limits-12-v1",
    ],
    "余弦との差を変形する": [
      "m3-trigonometric-limits-6-v1", "m3-trigonometric-limits-10-v1",
    ],
    "正弦の基本極限の累乗を求める": ["m3-trigonometric-limits-8-v1"],
  },
  // 自然対数への入口 / constant
  {
    "自然対数の底を定める極限を使う": [
      "m3-e-and-natural-log-3-v1", "m3-e-and-natural-log-5-v1",
      "m3-e-and-natural-log-7-v1", "m3-e-and-natural-log-11-v1",
    ],
    "有限個の観察と収束の証明を区別する": ["m3-e-and-natural-log-9-v1"],
  },
  // 自然対数への入口 / log
  {
    "自然対数の値を読む": [
      "m3-e-and-natural-log-2-v1", "m3-e-and-natural-log-4-v1",
      "m3-e-and-natural-log-6-v1",
    ],
    "対数方程式を解く": ["m3-e-and-natural-log-8-v1"],
    "自然対数の定義条件を確認する": ["m3-e-and-natural-log-10-v1"],
    "指数と対数が逆の操作であることを使う": ["m3-e-and-natural-log-12-v1"],
  },
  // 指数・対数の基本極限 / end
  {
    "無限遠での指数関数の極限を求める": [
      "m3-exponential-log-limits-3-v1", "m3-exponential-log-limits-11-v1",
    ],
    "真数の行き先から対数の極限を求める": [
      "m3-exponential-log-limits-5-v1", "m3-exponential-log-limits-7-v1",
    ],
    "連続性で指数・対数の極限を求める": ["m3-exponential-log-limits-9-v1"],
  },
  // 指数・対数の基本極限 / basic
  {
    "対数の基本極限を読む": ["m3-exponential-log-limits-2-v1"],
    "対数の基本極限に形を合わせる": [
      "m3-exponential-log-limits-4-v1", "m3-exponential-log-limits-8-v1",
    ],
    "指数の基本極限に形を合わせる": [
      "m3-exponential-log-limits-6-v1", "m3-exponential-log-limits-12-v1",
    ],
    "底を自然対数の底に直す": ["m3-exponential-log-limits-10-v1"],
  },
  // 連続性と点のつながり / fill
  {
    "約分して連続になる値を求める": [
      "m3-continuity-3-v1", "m3-continuity-11-v1",
    ],
    "有理化して連続になる値を求める": ["m3-continuity-5-v1"],
    "正弦の基本極限を使う": ["m3-continuity-7-v1"],
    "関数値の修正箇所を探す": ["m3-continuity-9-v1"],
  },
  // 連続性と点のつながり / check
  {
    "左右の極限と関数値を比べる": [
      "m3-continuity-4-v1", "m3-continuity-8-v1",
      "m3-continuity-12-v1",
    ],
    "一点の値で直せる不連続か調べる": ["m3-continuity-6-v1"],
    "定義域の端で片側から調べる": ["m3-continuity-10-v1"],
  },
  // 関数の極限・章末確認 / side
  {
    "絶対値を外して左右を比較する": ["m3-function-limits-check-6-v1"],
    "逆数がどちらに発散するか調べる": ["m3-function-limits-check-17-v1"],
  },
  // 関数の極限・章末確認 / exp
  {
    "指数関数の基本極限を読む": ["m3-function-limits-check-4-v1"],
    "対数の基本極限に合わせる": ["m3-function-limits-check-13-v1"],
    "指数の係数に合わせて分母を調整する": ["m3-function-limits-check-24-v1"],
  },
  // 関数の極限・章末確認 / value
  {
    "約分前の定義と近くの値を区別する": ["m3-function-limits-check-5-v1"],
    "別に定めた関数値と極限を区別する": ["m3-function-limits-check-16-v1"],
  },
  // 関数の極限・章末確認 / rationalize
  {
    "根号の差を有理化する": ["m3-function-limits-check-9-v1"],
    "分数の差を通分する": ["m3-function-limits-check-20-v1"],
  },
  // 関数の極限・章末確認 / infinity
  {
    "負の無限大で根号の符号を扱う": ["m3-function-limits-check-10-v1"],
    "分数式の最高次数をそろえる": ["m3-function-limits-check-21-v1"],
  },
  // 関数の極限・章末確認 / natural
  {
    "指数と対数の対応で値を求める": ["m3-function-limits-check-12-v1"],
    "自然対数の底を定める極限を使う": ["m3-function-limits-check-23-v1"],
  },
  // 関数の極限・章末確認 / continuous
  {
    "除かれた点で連続になる値を決める": ["m3-function-limits-check-14-v1"],
    "定義の境目で連続か確かめる": ["m3-function-limits-check-25-v1"],
  },
  // 微分係数と導関数 / m3-derivative-meaning-value-slope
  {
    "点の座標と接線の傾きを求める": [
      "m3-derivative-meaning-guided-2-v1", "m3-derivative-meaning-practice-5-v1",
      "m3-derivative-meaning-review-2-v1",
    ],
    "導関数に代入する": ["m3-derivative-meaning-practice-3-v1"],
    "関数値と微分係数を区別する": ["m3-derivative-meaning-practice-6-v1"],
  },
  // 微分係数と導関数 / m3-derivative-meaning-average
  {
    "平均変化率から極限をとる": [
      "m3-derivative-meaning-guided-1-v1", "m3-derivative-meaning-practice-4-v1",
      "m3-derivative-meaning-review-1-v1",
    ],
    "指定区間の平均変化率を求める": [
      "m3-derivative-meaning-practice-1-v1", "m3-derivative-meaning-practice-2-v1",
    ],
  },
  // 差商から導く微分 / derivative-definition
  {
    "定義から導関数を求める": [
      "m3-derivative-definition-guided-1-v1", "m3-derivative-definition-practice-1-v1",
      "m3-derivative-definition-practice-2-v1", "m3-derivative-definition-practice-3-v1",
      "m3-derivative-definition-practice-5-v1", "m3-derivative-definition-review-1-v1",
    ],
    "定義から一点の微分係数を求める": ["m3-derivative-definition-practice-4-v1"],
  },
  // 連続性と微分可能性 / differentiability
  {
    "左右の差商を比べる": [
      "m3-differentiability-guided-1-v1", "m3-differentiability-guided-2-v1",
      "m3-differentiability-practice-1-v1", "m3-differentiability-review-1-v1",
      "m3-differentiability-review-2-v1",
    ],
    "折れ目でない点の微分係数を求める": [
      "m3-differentiability-practice-2-v1", "m3-differentiability-practice-3-v1",
    ],
    "不連続であることから判断する": ["m3-differentiability-practice-4-v1"],
    "絶対値の二乗を先に整理する": ["m3-differentiability-practice-6-v1"],
  },
  // 累乗の微分 / power-derivatives
  {
    "多項式を項別に微分する": ["m3-power-derivatives-practice-1-v1"],
    "分母の累乗を負の整数乗に直して微分する": [
      "m3-power-derivatives-guided-1-v1", "m3-power-derivatives-practice-2-v1",
      "m3-power-derivatives-practice-3-v1", "m3-power-derivatives-practice-8-v1",
      "m3-power-derivatives-review-1-v1",
    ],
    "正の分数指数を使って微分する": [
      "m3-power-derivatives-practice-4-v1", "m3-power-derivatives-practice-5-v1",
      "m3-power-derivatives-practice-7-v1", "m3-power-derivatives-review-2-v1",
    ],
    "分母の根号を負の分数乗に直す": [
      "m3-power-derivatives-guided-2-v1", "m3-power-derivatives-practice-6-v1",
      "m3-power-derivatives-review-3-v1",
    ],
    "微分係数を求める": [
      "m3-power-derivatives-practice-9-v1", "m3-power-derivatives-review-4-v1",
    ],
    "関数と導関数の定義域を区別する": ["m3-power-derivatives-practice-10-v1"],
  },
  // 三角関数の微分 / trigonometric-derivatives
  {
    "正弦と余弦を微分する": [
      "m3-trigonometric-derivatives-guided-1-v1", "m3-trigonometric-derivatives-practice-1-v1",
      "m3-trigonometric-derivatives-practice-2-v1", "m3-trigonometric-derivatives-practice-3-v1",
      "m3-trigonometric-derivatives-practice-4-v1", "m3-trigonometric-derivatives-review-1-v1",
    ],
    "余弦の導関数の符号を直す": ["m3-trigonometric-derivatives-practice-10-v1"],
    "正接を微分する": [
      "m3-trigonometric-derivatives-practice-5-v1", "m3-trigonometric-derivatives-review-3-v1",
    ],
    "正接を含む式の微分係数を求める": ["m3-trigonometric-derivatives-guided-2-v1"],
    "正弦や余弦の微分係数を求める": [
      "m3-trigonometric-derivatives-practice-6-v1", "m3-trigonometric-derivatives-practice-7-v1",
      "m3-trigonometric-derivatives-practice-8-v1", "m3-trigonometric-derivatives-review-2-v1",
      "m3-trigonometric-derivatives-review-4-v1",
    ],
    "正接が定義されるか先に調べる": ["m3-trigonometric-derivatives-practice-9-v1"],
  },
  // 指数・対数関数の微分 / exponential-log-derivatives
  {
    "自然指数関数の微分を使う": [
      "m3-exponential-log-derivatives-practice-1-v1", "m3-exponential-log-derivatives-practice-2-v1",
    ],
    "指数関数を微分して底の対数を掛ける": [
      "m3-exponential-log-derivatives-guided-1-v1", "m3-exponential-log-derivatives-practice-3-v1",
      "m3-exponential-log-derivatives-practice-4-v1", "m3-exponential-log-derivatives-review-1-v1",
    ],
    "自然対数と一次式を項別に微分する": ["m3-exponential-log-derivatives-practice-5-v1"],
    "自然対数に直してから微分する": [
      "m3-exponential-log-derivatives-guided-2-v1", "m3-exponential-log-derivatives-practice-6-v1",
      "m3-exponential-log-derivatives-review-3-v1",
    ],
    "指数と対数が混じる式を微分する": [
      "m3-exponential-log-derivatives-practice-10-v1", "m3-exponential-log-derivatives-review-2-v1",
    ],
    "指数関数の微分係数を求める": ["m3-exponential-log-derivatives-practice-7-v1"],
    "対数関数の微分係数を求める": [
      "m3-exponential-log-derivatives-practice-8-v1", "m3-exponential-log-derivatives-review-4-v1",
    ],
    "対数の定義域と照らす": ["m3-exponential-log-derivatives-practice-9-v1"],
  },
  // 積の微分 / product-derivative
  {
    "二つの因子を一つずつ微分する": [
      "m3-product-derivative-guided-1-v1", "m3-product-derivative-practice-1-v1",
      "m3-product-derivative-practice-2-v1", "m3-product-derivative-practice-3-v1",
      "m3-product-derivative-practice-4-v1", "m3-product-derivative-practice-7-v1",
      "m3-product-derivative-practice-10-v1", "m3-product-derivative-review-1-v1",
      "m3-product-derivative-review-2-v1",
    ],
    "真数条件を確かめて積を微分する": [
      "m3-product-derivative-guided-2-v1", "m3-product-derivative-practice-5-v1",
      "m3-product-derivative-practice-6-v1", "m3-product-derivative-review-3-v1",
    ],
    "積の微分で抜けた項を補う": ["m3-product-derivative-practice-9-v1"],
    "積の微分係数を求める": [
      "m3-product-derivative-practice-8-v1", "m3-product-derivative-review-4-v1",
    ],
  },
  // 商の微分 / quotient-derivative
  {
    "分母の一次式が0になる点を除いて商を微分する": [
      "m3-quotient-derivative-guided-1-v1", "m3-quotient-derivative-practice-1-v1",
      "m3-quotient-derivative-practice-2-v1", "m3-quotient-derivative-practice-3-v1",
      "m3-quotient-derivative-practice-4-v1", "m3-quotient-derivative-practice-5-v1",
      "m3-quotient-derivative-review-1-v1", "m3-quotient-derivative-review-2-v1",
    ],
    "分母の三角関数が0になる点を除く": ["m3-quotient-derivative-guided-2-v1"],
    "真数条件を確かめて商を微分する": [
      "m3-quotient-derivative-practice-6-v1", "m3-quotient-derivative-review-3-v1",
    ],
    "分母が常に正であることを確かめて商を微分する": ["m3-quotient-derivative-practice-7-v1"],
    "約分前の定義域を残して微分する": [
      "m3-quotient-derivative-practice-8-v1", "m3-quotient-derivative-review-4-v1",
    ],
    "商の微分係数を求める": ["m3-quotient-derivative-practice-9-v1"],
    "商の公式の正誤を確かめる": ["m3-quotient-derivative-practice-10-v1"],
  },
  // 合成関数の微分 / chain-rule
  {
    "内側を残し、正の整数乗を微分する": [
      "m3-chain-rule-guided-1-v1", "m3-chain-rule-guided-2-v1",
      "m3-chain-rule-practice-1-v1", "m3-chain-rule-practice-2-v1",
      "m3-chain-rule-practice-5-v1", "m3-chain-rule-review-1-v1",
      "m3-chain-rule-review-2-v1",
    ],
    "平方根の定義域と微分できる範囲を区別する": [
      "m3-chain-rule-practice-3-v1", "m3-chain-rule-review-3-v1",
    ],
    "分母を0にする点を除いて負の整数乗を微分する": [
      "m3-chain-rule-practice-4-v1", "m3-chain-rule-practice-10-v1",
    ],
    "根号内が常に正であることを確かめて微分する": ["m3-chain-rule-practice-6-v1"],
    "常に正の式の逆数を微分する": [
      "m3-chain-rule-practice-7-v1", "m3-chain-rule-review-4-v1",
    ],
    "連鎖律で一点の微分係数を求める": ["m3-chain-rule-practice-8-v1"],
    "内側の微分を代入した誤りを直す": ["m3-chain-rule-practice-9-v1"],
  },
  // 三角・指数・対数の合成 / chain-rule-functions
  {
    "自然指数関数に一次式の変化率を掛ける": [
      "m3-chain-rule-functions-guided-1-v1", "m3-chain-rule-functions-practice-4-v1",
      "m3-chain-rule-functions-review-2-v1",
    ],
    "三角関数の値を累乗した式を微分する": [
      "m3-chain-rule-functions-guided-2-v1", "m3-chain-rule-functions-review-4-v1",
    ],
    "正弦・余弦の角の微分を掛ける": [
      "m3-chain-rule-functions-practice-1-v1", "m3-chain-rule-functions-practice-2-v1",
      "m3-chain-rule-functions-practice-7-v1", "m3-chain-rule-functions-review-1-v1",
    ],
    "正接の定義域を確かめて角の微分を掛ける": ["m3-chain-rule-functions-practice-3-v1"],
    "一次式の真数条件を解いて微分する": ["m3-chain-rule-functions-practice-5-v1"],
    "常に正の真数を確かめて微分する": [
      "m3-chain-rule-functions-practice-6-v1", "m3-chain-rule-functions-review-3-v1",
    ],
    "底の対数と指数の微分を両方掛ける": ["m3-chain-rule-functions-practice-8-v1"],
    "二乗された真数で負の入力を失わない": ["m3-chain-rule-functions-practice-9-v1"],
    "三角関数を指数とする自然指数関数を微分する": ["m3-chain-rule-functions-practice-10-v1"],
  },
  // 微分前の式整理 / simplify-before-derivative
  {
    "分数式を項に分けて微分する": [
      "m3-simplify-before-derivative-guided-1-v1", "m3-simplify-before-derivative-practice-1-v1",
      "m3-simplify-before-derivative-review-1-v1",
    ],
    "根号の分母を分数指数に直して整理する": ["m3-simplify-before-derivative-practice-2-v1"],
    "約分と除外点を扱う": [
      "m3-simplify-before-derivative-guided-2-v1", "m3-simplify-before-derivative-review-2-v1",
    ],
    "三角関数の恒等式を先に使う": ["m3-simplify-before-derivative-practice-3-v1"],
    "対数の積を扱う": ["m3-simplify-before-derivative-practice-4-v1"],
    "指数の和を扱う": ["m3-simplify-before-derivative-practice-5-v1"],
    "展開してから微分する": ["m3-simplify-before-derivative-practice-6-v1"],
  },
  // 対数を使う微分 / logarithmic-differentiation
  {
    "底と指数がともに変わる式を微分する": [
      "m3-logarithmic-differentiation-guided-1-v1", "m3-logarithmic-differentiation-guided-2-v1",
      "m3-logarithmic-differentiation-practice-1-v1", "m3-logarithmic-differentiation-practice-2-v1",
      "m3-logarithmic-differentiation-practice-3-v1", "m3-logarithmic-differentiation-practice-4-v1",
      "m3-logarithmic-differentiation-review-1-v1", "m3-logarithmic-differentiation-review-2-v1",
    ],
    "対数微分で一点の微分係数を求める": ["m3-logarithmic-differentiation-practice-5-v1"],
    "指数を定数扱いしてよいか検証する": ["m3-logarithmic-differentiation-practice-6-v1"],
  },
  // 方程式から求める微分 / implicit-derivative
  {
    "従属変数の累乗を微分する": ["m3-implicit-derivative-ready-1-v1"],
    "暗黙の式を微分して点での傾きを出す": [
      "m3-implicit-derivative-guided-1-v1", "m3-implicit-derivative-practice-2-v1",
      "m3-implicit-derivative-practice-6-v1", "m3-implicit-derivative-review-1-v1",
    ],
    "二乗を含む式で導関数を文字のまま表す": ["m3-implicit-derivative-practice-1-v1"],
    "積の微分も使って点での傾きを出す": [
      "m3-implicit-derivative-guided-2-v1", "m3-implicit-derivative-practice-5-v1",
      "m3-implicit-derivative-review-2-v1",
    ],
    "積を含む式で導関数を文字のまま表す": ["m3-implicit-derivative-practice-4-v1"],
  },
  // 逆関数の微分 / inverse-derivative
  {
    "与えられた傾きの逆数を取る": [
      "m3-inverse-derivative-ready-2-v1", "m3-inverse-derivative-practice-6-v1",
      "m3-inverse-derivative-review-2-v1",
    ],
    "対応する入力と元の傾きから求める": [
      "m3-inverse-derivative-guided-1-v1", "m3-inverse-derivative-guided-2-v1",
      "m3-inverse-derivative-practice-1-v1", "m3-inverse-derivative-practice-2-v1",
      "m3-inverse-derivative-practice-3-v1", "m3-inverse-derivative-review-1-v1",
    ],
  },
  // 逆関数の微分 / m3-inverse-derivative-applicability
  {
    "逆関数が存在するか考える": [
      "m3-inverse-derivative-practice-4-v1", "m3-inverse-derivative-review-one-to-one-v1",
    ],
    "対応する点で微分公式が使えるか考える": [
      "m3-inverse-derivative-practice-5-v1", "m3-inverse-derivative-review-zero-slope-v1",
    ],
  },
  // 媒介変数と傾き / parametric-derivative
  {
    "与えられた変化率の比を取る": ["m3-parametric-derivative-ready-2-v1"],
    "媒介変数で微分して比を取る": [
      "m3-parametric-derivative-guided-1-v1", "m3-parametric-derivative-practice-1-v1",
      "m3-parametric-derivative-practice-2-v1", "m3-parametric-derivative-practice-3-v1",
      "m3-parametric-derivative-review-1-v1",
    ],
    "指定した点での傾きを求める": [
      "m3-parametric-derivative-guided-2-v1", "m3-parametric-derivative-practice-4-v1",
      "m3-parametric-derivative-review-2-v1",
    ],
    "座標と傾きの両方を求める": ["m3-parametric-derivative-practice-6-v1"],
  },
  // 第二次導関数 / second-derivative
  {
    "導関数をもう一度微分する": ["m3-second-derivative-ready-1-v1"],
    "二階微分と二乗を区別する": ["m3-second-derivative-ready-2-v1"],
    "基本関数の導関数をもう一度微分する": [
      "m3-second-derivative-guided-1-v1", "m3-second-derivative-practice-1-v1",
      "m3-second-derivative-practice-2-v1", "m3-second-derivative-review-1-v1",
    ],
    "二度とも積の微分を使う": ["m3-second-derivative-guided-2-v1"],
    "真数条件を確認して自然対数を二階微分する": ["m3-second-derivative-practice-3-v1"],
    "分母の0を除いて逆数を二階微分する": ["m3-second-derivative-practice-4-v1"],
    "一次式の変化率を二度掛ける": [
      "m3-second-derivative-practice-5-v1", "m3-second-derivative-review-2-v1",
    ],
    "二階微分して指定点での値を求める": ["m3-second-derivative-practice-6-v1"],
  },
  // 式の構造と微分法 / choose-derivative
  {
    "全体に使う最初の公式を選ぶ": ["m3-choose-derivative-ready-1-v1"],
    "積と合成を組み合わせる": [
      "m3-choose-derivative-guided-1-v1", "m3-choose-derivative-practice-2-v1",
      "m3-choose-derivative-review-1-v1",
    ],
    "真数の条件を保って積と合成を使う": ["m3-choose-derivative-practice-1-v1"],
    "分子の指数関数に連鎖律を使って商を微分する": [
      "m3-choose-derivative-guided-2-v1", "m3-choose-derivative-review-2-v1",
    ],
    "多項式を単項式で割って項別に微分する": ["m3-choose-derivative-practice-8-v1"],
    "分母の根号が正であることを確かめて微分する": ["m3-choose-derivative-practice-5-v1"],
    "三角関数の二乗の内側まで微分する": [
      "m3-choose-derivative-practice-3-v1", "m3-choose-derivative-review-4-v1",
    ],
    "逆数の真数条件を保って微分する": ["m3-choose-derivative-practice-4-v1"],
    "三角関数を真数とする対数を微分する": ["m3-choose-derivative-practice-7-v1"],
    "三角関数を指数とする自然指数関数を微分する": ["m3-choose-derivative-practice-9-v1"],
    "対数を底とする累乗を微分する": ["m3-choose-derivative-practice-10-v1"],
    "真数が正になる範囲を求めて一次式の対数を微分する": ["m3-choose-derivative-review-3-v1"],
    "基本関数の積を微分する": ["m3-choose-derivative-practice-6-v1"],
  },
  // 微分法の総合確認 / differentiability
  {
    "折れ目でない点の微分係数を求める": ["m3-derivatives-check-practice-m3-differentiability-v1"],
    "折れ目で左右の差商を比べる": ["m3-derivatives-check-review-m3-differentiability-v1"],
  },
  // 微分法の総合確認 / product-derivative
  {
    "積を微分する": [
      "m3-derivatives-check-practice-m3-product-derivative-v1", "m3-derivatives-check-review-m3-product-derivative-v1",
    ],
    "積の微分係数を求める": ["m3-derivatives-check-guided-1-v1"],
  },
  // 微分法の総合確認 / chain-rule-functions
  {
    "常に正の真数を確かめて微分する": ["m3-derivatives-check-practice-m3-chain-rule-functions-v1"],
    "指数が一次式の自然指数関数を微分する": ["m3-derivatives-check-review-m3-chain-rule-functions-v1"],
  },
  // 微分法の総合確認 / simplify-before-derivative
  {
    "約分で除外点を失わず微分可能性を調べる": ["m3-derivatives-check-practice-m3-simplify-before-derivative-v1"],
    "項ごとに分けて微分する": ["m3-derivatives-check-review-m3-simplify-before-derivative-v1"],
  },
  // 微分法の総合確認 / implicit-derivative
  {
    "積を含む式で傾きを求める": ["m3-derivatives-check-practice-m3-implicit-derivative-v1"],
    "円上の点で傾きを求める": ["m3-derivatives-check-review-m3-implicit-derivative-v1"],
  },
  // 微分法の総合確認 / second-derivative
  {
    "基本の三角関数を二階微分する": [
      "m3-derivatives-check-practice-m3-second-derivative-v1", "m3-derivatives-check-review-m3-second-derivative-v1",
    ],
    "内側の微分に注意して二階微分する": ["m3-derivatives-check-guided-2-v1"],
  },
  // 微分法の総合確認 / choose-derivative
  {
    "積を微分し対数の定義域を残す": ["m3-derivatives-check-practice-m3-choose-derivative-v1"],
    "積と合成を使って微分する": ["m3-derivatives-check-review-m3-choose-derivative-v1"],
  },
  // 接点と接線 / tangent
  {
    "接点と傾きも求めて接線を作る": [
      "m3-tangent-at-point-ready-2-v1", "m3-tangent-at-point-guided-1-v1",
      "m3-tangent-at-point-guided-2-v1", "m3-tangent-at-point-practice-1-v1",
      "m3-tangent-at-point-practice-2-v1", "m3-tangent-at-point-practice-3-v1",
      "m3-tangent-at-point-practice-4-v1", "m3-tangent-at-point-review-2-v1",
    ],
    "与えられた値で接線を作る": ["m3-tangent-at-point-practice-6-v1"],
  },
  // 接線に垂直な法線 / normal
  {
    "与えられた傾きから法線を作る": [
      "m3-normal-line-ready-1-v1", "m3-normal-line-practice-6-v1",
    ],
    "接線の傾きも求めて法線を作る": [
      "m3-normal-line-guided-1-v1", "m3-normal-line-practice-1-v1",
      "m3-normal-line-practice-2-v1", "m3-normal-line-practice-3-v1",
      "m3-normal-line-review-1-v1",
    ],
  },
  // 接線に垂直な法線 / vertical-normal
  {
    "水平な接線に対して法線を作る": ["m3-normal-line-ready-2-v1"],
    "接線が水平かも自分で調べる": [
      "m3-normal-line-guided-2-v1", "m3-normal-line-practice-4-v1",
      "m3-normal-line-practice-5-v1", "m3-normal-line-review-2-v1",
    ],
  },
  // 接点が未知の接線 / through-point
  {
    "指定された接点の置き方で条件を作る": ["m3-unknown-contact-ready-1-v1"],
    "接点から自分で設定して接線を探す": [
      "m3-unknown-contact-guided-1-v1", "m3-unknown-contact-practice-1-v1",
      "m3-unknown-contact-practice-2-v1", "m3-unknown-contact-practice-3-v1",
      "m3-unknown-contact-review-1-v1",
    ],
  },
  // 接点が未知の接線 / parallel
  {
    "指定された傾きから接点を決める": [
      "m3-unknown-contact-ready-2-v1", "m3-unknown-contact-guided-2-v1",
      "m3-unknown-contact-practice-5-v1", "m3-unknown-contact-practice-6-v1",
    ],
    "同じ傾きの接線をすべて求める": [
      "m3-unknown-contact-practice-4-v1", "m3-unknown-contact-review-2-v1",
    ],
  },
  // 接線による一次近似 / approx
  {
    "与えられた関数値と傾きで近似する": [
      "m3-linear-approximation-ready-1-v1", "m3-linear-approximation-practice-6-v1",
    ],
    "基準点と傾きも決めて近似する": [
      "m3-linear-approximation-guided-1-v1", "m3-linear-approximation-guided-2-v1",
      "m3-linear-approximation-practice-1-v1", "m3-linear-approximation-practice-2-v1",
      "m3-linear-approximation-practice-3-v1", "m3-linear-approximation-practice-4-v1",
      "m3-linear-approximation-review-1-v1",
    ],
  },
  // 接線による一次近似 / approx-limit
  {
    "近似値と厳密値を区別する": [
      "m3-linear-approximation-ready-2-v1", "m3-linear-approximation-review-2-v1",
    ],
    "誤差が保証されるか考える": ["m3-linear-approximation-practice-5-v1"],
  },
  // 平均値の定理 / mvt-point
  {
    "開区間にある解を選ぶ": [
      "m3-mean-value-theorem-ready-1-v1", "m3-mean-value-theorem-guided-1-v1",
      "m3-mean-value-theorem-practice-1-v1", "m3-mean-value-theorem-practice-2-v1",
      "m3-mean-value-theorem-practice-3-v1", "m3-mean-value-theorem-review-1-v1",
    ],
    "定理を満たす点が複数ある場合にすべて求める": ["m3-mean-value-theorem-practice-6-v1"],
  },
  // 平均値の定理 / mvt-hypotheses
  {
    "平均値の定理の仮定を確認する": [
      "m3-mean-value-theorem-ready-2-v1", "m3-mean-value-theorem-guided-2-v1",
      "m3-mean-value-theorem-practice-4-v1", "m3-mean-value-theorem-review-2-v1",
    ],
    "定理が使えない場合にいえることを見極める": ["m3-mean-value-theorem-practice-5-v1"],
  },
  // 導関数の符号と極値 / sign-extrema
  {
    "与えられた導関数の符号を調べる": ["m3-monotonicity-extrema-ready-1-v1"],
    "導関数を作って増減と極値を調べる": [
      "m3-monotonicity-extrema-guided-1-v1", "m3-monotonicity-extrema-practice-1-v1",
      "m3-monotonicity-extrema-practice-2-v1", "m3-monotonicity-extrema-practice-3-v1",
      "m3-monotonicity-extrema-practice-4-v1", "m3-monotonicity-extrema-review-1-v1",
    ],
  },
  // 導関数の符号と極値 / stationary
  {
    "微分係数が0だけで判断できるか考える": ["m3-monotonicity-extrema-ready-2-v1"],
    "自分で微分して極値を調べる": [
      "m3-monotonicity-extrema-guided-2-v1", "m3-monotonicity-extrema-practice-5-v1",
      "m3-monotonicity-extrema-review-2-v1",
    ],
    "与えられた導関数から極値を調べる": ["m3-monotonicity-extrema-practice-6-v1"],
  },
  // 凹凸と変曲点 / inflection-test
  {
    "二階微分が0だけで判断できるか考える": ["m3-concavity-inflection-ready-2-v1"],
    "凹凸が切り替わるか調べる": [
      "m3-concavity-inflection-guided-2-v1", "m3-concavity-inflection-practice-6-v1",
    ],
    "点が定義域に入るかも調べる": [
      "m3-concavity-inflection-practice-5-v1", "m3-concavity-inflection-review-2-v1",
    ],
  },
  // 極限・増減・凹凸とグラフ / smooth-sketch
  {
    "増減・凹凸と横軸との関係を調べる": ["m3-curve-sketch-ready-1-v1"],
    "極値・変曲点と極限を調べる": [
      "m3-curve-sketch-guided-1-v1", "m3-curve-sketch-practice-1-v1",
      "m3-curve-sketch-practice-2-v1", "m3-curve-sketch-review-1-v1",
    ],
    "極値・変曲点の有無を調べる": [
      "m3-curve-sketch-practice-3-v1", "m3-curve-sketch-practice-6-v1",
    ],
  },
  // 極限・増減・凹凸とグラフ / split-sketch
  {
    "漸近線と各区間の様子を調べる": [
      "m3-curve-sketch-guided-2-v1", "m3-curve-sketch-practice-4-v1",
      "m3-curve-sketch-review-2-v1",
    ],
    "別々の区間をまとめて増減をいえるか判定する": ["m3-curve-sketch-practice-5-v1"],
  },
  // 解の存在と個数 / one-root
  {
    "単調性から解の個数に上限を付ける": ["m3-roots-existence-count-ready-1-v1"],
    "存在と個数の両方を確かめる": [
      "m3-roots-existence-count-guided-1-v1", "m3-roots-existence-count-practice-1-v1",
      "m3-roots-existence-count-practice-2-v1", "m3-roots-existence-count-practice-3-v1",
      "m3-roots-existence-count-review-1-v1",
    ],
  },
  // 差の最小値と不等式 / difference-proof
  {
    "不等式の差を作って最小値を求める": ["m3-derivative-inequalities-ready-1-v1"],
    "与えられた差の最小値を求める": ["m3-derivative-inequalities-ready-2-v1"],
    "不等式と等号条件を証明する": [
      "m3-derivative-inequalities-guided-1-v1", "m3-derivative-inequalities-guided-2-v1",
      "m3-derivative-inequalities-practice-1-v1", "m3-derivative-inequalities-practice-2-v1",
      "m3-derivative-inequalities-practice-3-v1", "m3-derivative-inequalities-practice-4-v1",
      "m3-derivative-inequalities-practice-5-v1", "m3-derivative-inequalities-practice-6-v1",
      "m3-derivative-inequalities-review-1-v1", "m3-derivative-inequalities-review-2-v1",
    ],
  },
  // 位置・速度・加速度 / kinematic-values
  {
    "位置から速度・加速度を求める": ["m3-velocity-acceleration-ready-1-v1"],
    "指定時刻で速度と速さを区別する": [
      "m3-velocity-acceleration-guided-1-v1", "m3-velocity-acceleration-practice-1-v1",
      "m3-velocity-acceleration-practice-2-v1", "m3-velocity-acceleration-review-1-v1",
    ],
  },
  // 位置・速度・加速度 / motion-direction
  {
    "速度の符号が変わる時刻を求める": [
      "m3-velocity-acceleration-ready-2-v1", "m3-velocity-acceleration-review-2-v1",
    ],
    "速度が0でも向きが変わらない場合を見分ける": ["m3-velocity-acceleration-practice-4-v1"],
    "位置から速度を求め向きを調べる": [
      "m3-velocity-acceleration-guided-2-v1", "m3-velocity-acceleration-practice-3-v1",
    ],
    "通過と静止の条件を区別する": ["m3-velocity-acceleration-practice-6-v1"],
  },
  // 条件から作る最大・最小 / rectangle
  {
    "面積と範囲を作り最大値を求める": [
      "m3-optimization-model-ready-1-v1", "m3-optimization-model-guided-1-v1",
      "m3-optimization-model-practice-1-v1", "m3-optimization-model-review-1-v1",
    ],
    "最大になる長さを使って計算する": ["m3-optimization-model-practice-6-v1"],
  },
  // 条件から作る最大・最小 / constrained-area
  {
    "周の条件と指定範囲から最大面積を求める": ["m3-optimization-model-practice-3-v1"],
    "柵を使う辺を数えて最大面積を求める": [
      "m3-optimization-model-practice-4-v1", "m3-optimization-model-review-endpoint-v1",
    ],
  },
  // 微分の応用を確かめる / m3-linear-approximation-approx
  {
    "指定された基準点で近似する": ["m3-applications-check-practice-4-v1"],
    "基準点を自分で選んで近似する": ["m3-applications-check-review-4-v1"],
  },
  // 微分の応用を確かめる / m3-mean-value-theorem-mvt-point
  {
    "定理の適用理由を述べて点を求める": ["m3-applications-check-practice-5-v1"],
    "平均値の定理の点を計算する": ["m3-applications-check-review-5-v1"],
  },
  // 微分の応用を確かめる / m3-velocity-acceleration-motion-direction
  {
    "位置から速度を作って向きを調べる": ["m3-applications-check-practice-12-v1"],
    "速度の符号から向きを調べる": ["m3-applications-check-review-12-v1"],
  },
  // 微分の応用を確かめる / m3-optimization-model-rectangle
  {
    "与えられた等式で変数を一つにする": ["m3-applications-check-practice-13-v1"],
    "周の条件から自分で式を作る": ["m3-applications-check-review-13-v1"],
  },
  // 原始関数と積分定数 / constant
  {
    "不定積分を求め微分で確かめる": [
      "m3-antiderivative-constant-guided-1-v1", "m3-antiderivative-constant-practice-1-v1",
      "m3-antiderivative-constant-practice-2-v1", "m3-antiderivative-constant-practice-3-v1",
      "m3-antiderivative-constant-review-1-v1",
    ],
    "積分定数の不足を説明する": ["m3-antiderivative-constant-practice-5-v1"],
  },
  // 原始関数と積分定数 / initial-value
  {
    "与えられた原始関数の積分定数を決める": ["m3-antiderivative-constant-ready-2-v1"],
    "原始関数を自分で作って条件を使う": [
      "m3-antiderivative-constant-guided-2-v1", "m3-antiderivative-constant-practice-4-v1",
      "m3-antiderivative-constant-practice-6-v1", "m3-antiderivative-constant-review-2-v1",
    ],
  },
  // 指数関数の積分 / exponential
  {
    "自然対数の底の指数関数を積分する": [
      "m3-exponential-integrals-ready-1-v1", "m3-exponential-integrals-guided-1-v1",
      "m3-exponential-integrals-practice-1-v1",
    ],
    "一般の底の指数関数を積分する": [
      "m3-exponential-integrals-ready-2-v1", "m3-exponential-integrals-guided-2-v1",
      "m3-exponential-integrals-practice-2-v1", "m3-exponential-integrals-practice-3-v1",
      "m3-exponential-integrals-practice-5-v1", "m3-exponential-integrals-review-2-v1",
    ],
    "異なる底の指数関数を項別に積分する": [
      "m3-exponential-integrals-practice-4-v1", "m3-exponential-integrals-review-1-v1",
    ],
    "底が1のとき定数として扱う": ["m3-exponential-integrals-practice-6-v1"],
  },
  // 内側の微分を見付ける / applicability
  {
    "商の微分で候補を確かめる": ["m3-reverse-chain-integrals-ready-2-v1"],
    "合成関数の微分で候補を確かめる": [
      "m3-reverse-chain-integrals-practice-5-v1", "m3-reverse-chain-integrals-review-2-v1",
    ],
  },
  // 分母の微分と対数 / log-form
  {
    "分母とその導関数の関係から積分する": [
      "m3-log-derivative-integrals-ready-1-v1", "m3-log-derivative-integrals-ready-2-v1",
      "m3-log-derivative-integrals-guided-1-v1", "m3-log-derivative-integrals-guided-2-v1",
      "m3-log-derivative-integrals-practice-1-v1", "m3-log-derivative-integrals-practice-2-v1",
      "m3-log-derivative-integrals-practice-4-v1", "m3-log-derivative-integrals-practice-5-v1",
      "m3-log-derivative-integrals-practice-6-v1", "m3-log-derivative-integrals-review-1-v1",
      "m3-log-derivative-integrals-review-2-v1",
    ],
    "正接を商に直して積分する": ["m3-log-derivative-integrals-practice-3-v1"],
  },
  // 積分の前の式変形 / divide
  {
    "分数式を項に分けて積分する": [
      "m3-algebra-before-integrals-ready-2-v1", "m3-algebra-before-integrals-guided-2-v1",
      "m3-algebra-before-integrals-practice-2-v1", "m3-algebra-before-integrals-practice-4-v1",
      "m3-algebra-before-integrals-review-2-v1",
    ],
    "共通因数を約分して除外点を残す": ["m3-algebra-before-integrals-practice-6-v1"],
  },
  // 三角関数を積分できる形へ / product-sum
  {
    "同じ角の正弦と余弦の積を変形する": [
      "m3-trig-transform-integrals-ready-2-v1", "m3-trig-transform-integrals-practice-5-v1",
    ],
    "異なる角の積を和に直す": [
      "m3-trig-transform-integrals-guided-2-v1", "m3-trig-transform-integrals-practice-3-v1",
      "m3-trig-transform-integrals-review-2-v1",
    ],
  },
  // 根号を外す置換 / radical-sub
  {
    "根号を置換してから割り算で分ける": [
      "m3-radical-substitution-ready-2-v1", "m3-radical-substitution-guided-1-v1",
      "m3-radical-substitution-practice-1-v1", "m3-radical-substitution-practice-2-v1",
      "m3-radical-substitution-review-1-v1",
    ],
    "置換後に基本積分へ直す": [
      "m3-radical-substitution-guided-2-v1", "m3-radical-substitution-practice-3-v1",
      "m3-radical-substitution-practice-4-v1", "m3-radical-substitution-practice-6-v1",
      "m3-radical-substitution-review-2-v1",
    ],
    "分母に合わせて分子を分け直す": ["m3-radical-substitution-practice-5-v1"],
  },
  // 三角置換と角の範囲 / angle-sign
  {
    "二乗の平方根の符号を決める": [
      "m3-trig-substitution-practice-5-v1", "m3-trig-substitution-review-2-v1",
    ],
    "三角関数を代入して根号を外す": ["m3-trig-substitution-practice-6-v1"],
  },
  // 三角置換と角の範囲 / trig-sub
  {
    "根号の置換後に三角関数の二乗を積分する": [
      "m3-trig-substitution-guided-1-v1", "m3-trig-substitution-practice-1-v1",
      "m3-trig-substitution-practice-3-v1", "m3-trig-substitution-review-1-v1",
    ],
    "分母の根号と微分を消し合わせる": [
      "m3-trig-substitution-guided-2-v1", "m3-trig-substitution-practice-2-v1",
    ],
    "分子の変数を使って積分する": ["m3-trig-substitution-practice-4-v1"],
  },
  // 積の微分から部分積分へ / parts-exp
  {
    "一度の部分積分で進める": [
      "m3-parts-introduction-ready-1-v1", "m3-parts-introduction-ready-2-v1",
      "m3-parts-introduction-guided-1-v1", "m3-parts-introduction-guided-2-v1",
      "m3-parts-introduction-practice-1-v1", "m3-parts-introduction-practice-3-v1",
      "m3-parts-introduction-practice-4-v1", "m3-parts-introduction-practice-5-v1",
      "m3-parts-introduction-practice-6-v1", "m3-parts-introduction-review-1-v1",
      "m3-parts-introduction-review-2-v1",
    ],
    "部分積分を繰り返す": ["m3-parts-introduction-practice-2-v1"],
  },
  // 三角関数・対数の部分積分 / parts-log
  {
    "対数と1の積に着目する": [
      "m3-parts-log-trig-ready-2-v1", "m3-parts-log-trig-practice-3-v1",
      "m3-parts-log-trig-practice-6-v1", "m3-parts-log-trig-review-2-v1",
    ],
    "対数とべき乗の積を部分積分する": [
      "m3-parts-log-trig-guided-2-v1", "m3-parts-log-trig-practice-4-v1",
    ],
  },
  // 不定積分を確かめる / m3-parts-log-trig-parts-log
  {
    "対数と1の積に着目する": [
      "m3-indefinite-integrals-check-guided-2-v1", "m3-indefinite-integrals-check-review-23-v1",
    ],
    "べき乗と合成された対数の積を扱う": ["m3-indefinite-integrals-check-practice-23-v1"],
  },
  // 不定積分を確かめる / m3-antiderivative-constant-constant
  {
    "二つの原始関数の差を確かめる": ["m3-indefinite-integrals-check-practice-1-v1"],
    "不定積分を求める": ["m3-indefinite-integrals-check-review-1-v1"],
  },
  // 不定積分を確かめる / m3-reverse-chain-integrals-applicability
  {
    "商を微分して原始関数かを検証する": ["m3-indefinite-integrals-check-practice-10-v1"],
    "合成関数を微分して候補を検証する": ["m3-indefinite-integrals-check-review-10-v1"],
  },
  // 不定積分を確かめる / m3-radical-substitution-radical-sub
  {
    "置換後に分子を分け直す": ["m3-indefinite-integrals-check-practice-18-v1"],
    "置換後に基本積分へ直す": ["m3-indefinite-integrals-check-review-18-v1"],
  },
  // 不定積分と定積分 / meaning
  {
    "不定積分と定積分を計算して区別する": [
      "m3-definite-meaning-guided-1-v1", "m3-definite-meaning-practice-5-v1",
      "m3-definite-meaning-review-1-v1",
    ],
    "定積分に積分定数が要るか判断する": ["m3-definite-meaning-practice-1-v1"],
    "定積分と面積を区別する": ["m3-definite-meaning-practice-3-v1"],
  },
  // 不定積分と定積分 / value
  {
    "与えられた原始関数に上下端を代入する": [
      "m3-definite-meaning-guided-2-v1", "m3-definite-meaning-practice-4-v1",
      "m3-definite-meaning-review-2-v1",
    ],
    "原始関数も自分で求めて計算する": [
      "m3-definite-meaning-practice-2-v1", "m3-definite-meaning-practice-6-v1",
    ],
  },
  // 原始関数と両端の値 / domain
  {
    "区間全体の連続性から公式の適用を判定する": [
      "m3-endpoint-evaluation-guided-2-v1", "m3-endpoint-evaluation-practice-4-v1",
    ],
    "適用の判定に続いて値も求める": [
      "m3-endpoint-evaluation-practice-2-v1", "m3-endpoint-evaluation-practice-6-v1",
      "m3-endpoint-evaluation-review-2-v1",
    ],
  },
  // 積分区間と基本性質 / linearity
  {
    "定数を積分の外に出す": ["m3-integral-properties-ready-1-v1"],
    "二つの関数の積分を組み合わせる": ["m3-integral-properties-guided-1-v1"],
    "定数項を区間の長さで積分する": [
      "m3-integral-properties-practice-1-v1", "m3-integral-properties-review-1-v1",
    ],
  },
  // 積分区間と基本性質 / orientation
  {
    "上下端が等しい積分を読む": ["m3-integral-properties-ready-2-v1"],
    "与えられた積分の上下端を逆にする": ["m3-integral-properties-guided-2-v1"],
    "上下端の順序に注意して計算する": [
      "m3-integral-properties-practice-3-v1", "m3-integral-properties-practice-4-v1",
      "m3-integral-properties-review-2-v1",
    ],
  },
  // 積分区間と基本性質 / split
  {
    "全体から一部分を逆算する": [
      "m3-integral-properties-guided-3-v1", "m3-integral-properties-practice-6-v1",
      "m3-integral-properties-review-3-v1",
    ],
    "隣り合う区間の積分を足す": ["m3-integral-properties-practice-5-v1"],
  },
  // 積分変数と定数 / dummy
  {
    "積分変数を特定する": ["m3-dummy-variable-ready-1-v1"],
    "積分変数を書き換えて計算する": ["m3-dummy-variable-guided-1-v1"],
    "積分変数だけを書き換える": ["m3-dummy-variable-practice-1-v1"],
    "計算後に残る文字を考える": ["m3-dummy-variable-practice-3-v1"],
    "上端の変数と積分変数を区別する": [
      "m3-dummy-variable-practice-5-v1", "m3-dummy-variable-review-1-v1",
    ],
  },
  // 置換と積分範囲 / sub-bounds
  {
    "置換後の上下端を求める": ["m3-definite-substitution-ready-1-v1"],
    "上下端と微分の両方を置換する": [
      "m3-definite-substitution-guided-2-v1", "m3-definite-substitution-practice-2-v1",
      "m3-definite-substitution-practice-4-v1", "m3-definite-substitution-practice-6-v1",
      "m3-definite-substitution-review-2-v1",
    ],
  },
  // 部分積分と境界の項 / parts
  {
    "積を部分積分して上下端を代入する": [
      "m3-definite-parts-guided-1-v1", "m3-definite-parts-practice-3-v1",
      "m3-definite-parts-practice-5-v1", "m3-definite-parts-review-1-v1",
    ],
    "対数と1の積とみて部分積分する": ["m3-definite-parts-practice-1-v1"],
  },
  // 偶奇性と対称区間 / sym-condition
  {
    "奇関数の公式に必要な仮定を調べる": [
      "m3-integral-symmetry-guided-2-v1", "m3-integral-symmetry-practice-2-v1",
      "m3-integral-symmetry-practice-4-v1", "m3-integral-symmetry-review-2-v1",
    ],
    "対称な区間で打ち消し合う理由を示す": ["m3-integral-symmetry-practice-6-v1"],
  },
  // 偶奇性と対称区間 / sym-value
  {
    "奇関数と判定し積分が 0 になる理由を示す": ["m3-integral-symmetry-ready-2-v1"],
    "偶関数と判定し片側の積分を二倍する": ["m3-integral-symmetry-practice-1-v1"],
    "奇関数の部分を取り除いて積分する": [
      "m3-integral-symmetry-guided-1-v1", "m3-integral-symmetry-practice-3-v1",
      "m3-integral-symmetry-practice-5-v1", "m3-integral-symmetry-review-1-v1",
    ],
  },
  // 積分で定義された関数 / ftc
  {
    "上下端が重なるときの値を読む": ["m3-integral-function-ready-2-v1"],
    "上端を変数とする積分を微分する": [
      "m3-integral-function-guided-2-v1", "m3-integral-function-practice-2-v1",
    ],
    "短い区間の平均から微分係数を説明する": [
      "m3-integral-function-practice-4-v1", "m3-integral-function-practice-6-v1",
      "m3-integral-function-review-2-v1",
    ],
  },
  // 動く上下端と合成関数 / two-ends
  {
    "下端だけが動く積分を微分する": [
      "m3-moving-endpoints-guided-2-v1", "m3-moving-endpoints-practice-4-v1",
    ],
    "上下端がともに動く積分を微分する": [
      "m3-moving-endpoints-practice-2-v1", "m3-moving-endpoints-practice-6-v1",
      "m3-moving-endpoints-review-2-v1",
    ],
  },
  // 小長方形の和と定積分 / sum-setup
  {
    "幅と高さから和を作る": [
      "m3-riemann-sums-guided-1-v1", "m3-riemann-sums-practice-1-v1",
      "m3-riemann-sums-practice-3-v1", "m3-riemann-sums-review-1-v1",
    ],
    "和の式から幅と右端を読み取る": ["m3-riemann-sums-practice-5-v1"],
  },
  // 関数の大小と積分の評価 / bounds
  {
    "与えられた上下界を積分する": [
      "m3-integral-bounds-guided-1-v1", "m3-integral-bounds-practice-1-v1",
      "m3-integral-bounds-review-1-v1",
    ],
    "指定された上下界の理由を示す": ["m3-integral-bounds-practice-3-v1"],
    "上下界を自分で選ぶ": ["m3-integral-bounds-practice-5-v1"],
  },
  // 関数の大小と積分の評価 / compare
  {
    "関数の大小から積分の大小を示す": [
      "m3-integral-bounds-guided-2-v1", "m3-integral-bounds-review-2-v1",
    ],
    "与えられた大小関係を積分に移す": ["m3-integral-bounds-practice-6-v1"],
  },
  // 定積分の総確認 / integral-bounds-bounds
  {
    "指定された上下界の理由を示す": ["m3-definite-integrals-check-practice-22-v1"],
    "与えられた上下界を積分する": ["m3-definite-integrals-check-review-22-v1"],
  },
  // 定積分の総確認 / moving-endpoints-two-ends
  {
    "下端だけが動く積分を微分する": ["m3-definite-integrals-check-guided-2-v1"],
    "両端それぞれの変化率を掛けて差をとる": ["m3-definite-integrals-check-practice-19-v1"],
    "変化率がともに1の両端で関数値の差をとる": ["m3-definite-integrals-check-review-19-v1"],
  },
  // 定積分の総確認 / definite-meaning-meaning
  {
    "定積分に積分定数が要るか判断する": ["m3-definite-integrals-check-practice-1-v1"],
    "不定積分と定積分を区別する": ["m3-definite-integrals-check-review-1-v1"],
  },
  // 定積分の総確認 / endpoint-evaluation-domain
  {
    "連続性の仮定を調べる": ["m3-definite-integrals-check-practice-4-v1"],
    "適用できるときは値も求める": ["m3-definite-integrals-check-review-4-v1"],
  },
  // 定積分の総確認 / definite-substitution-sub-bounds
  {
    "置換の後で積分の向きを変える": ["m3-definite-integrals-check-practice-11-v1"],
    "置換した式を書く": ["m3-definite-integrals-check-review-11-v1"],
  },
  // 定積分の総確認 / definite-parts-parts
  {
    "対数と1の積として部分積分する": ["m3-definite-integrals-check-practice-12-v1"],
    "多項式と指数関数の積を部分積分する": ["m3-definite-integrals-check-review-12-v1"],
  },
  // 定積分の総確認 / integral-symmetry-sym-value
  {
    "指定された対称性を使う": ["m3-definite-integrals-check-practice-14-v1"],
    "同じ区間で奇関数の部分を自分で見つける": ["m3-definite-integrals-check-review-14-v1"],
  },
  // 定積分の総確認 / integral-bounds-reverse-compare
  {
    "負号と向きによる二度の反転を考える": ["m3-definite-integrals-check-practice-23-v1"],
    "向きを逆にしたときの大小を考える": ["m3-definite-integrals-check-review-23-v1"],
  },
  // 定積分の総確認 / integral-bounds-compare
  {
    "与えられた大小関係を積分に移す": ["m3-definite-integrals-check-practice-24-v1"],
    "関数の大小から積分の大小を示す": ["m3-definite-integrals-check-review-24-v1"],
  },
  // 定積分と面積 / area-value
  {
    "符号が変わる区間で定積分と面積を区別する": [
      "m3-signed-area-guided-2-v1", "m3-signed-area-practice-4-v1",
      "m3-signed-area-review-2-v1",
    ],
    "軸の片側の領域の面積を求める": [
      "m3-signed-area-practice-2-v1", "m3-signed-area-practice-6-v1",
    ],
  },
  // 二曲線の間の面積 / between-setup
  {
    "交点から積分区間を決めて面積を立式する": [
      "m3-between-curves-guided-1-v1", "m3-between-curves-practice-1-v1",
      "m3-between-curves-practice-3-v1", "m3-between-curves-review-1-v1",
    ],
    "指定された区間で面積を立式する": ["m3-between-curves-practice-5-v1"],
  },
  // 二曲線の間の面積 / between-value
  {
    "交点から積分区間を決めて面積を求める": [
      "m3-between-curves-guided-2-v1", "m3-between-curves-practice-2-v1",
      "m3-between-curves-practice-4-v1", "m3-between-curves-review-2-v1",
    ],
    "指定された区間で面積を求める": ["m3-between-curves-practice-6-v1"],
  },
  // 横に切る面積 / horizontal-setup
  {
    "横の帯の長さを求める": ["m3-horizontal-area-ready-1-v1"],
    "交点から範囲を決めて横の帯で立式する": [
      "m3-horizontal-area-guided-1-v1", "m3-horizontal-area-practice-1-v1",
      "m3-horizontal-area-practice-3-v1", "m3-horizontal-area-review-1-v1",
    ],
    "指定された範囲で横の帯を使って立式する": ["m3-horizontal-area-practice-5-v1"],
  },
  // 横に切る面積 / horizontal-value
  {
    "交点から範囲を決めて横の帯で面積を求める": [
      "m3-horizontal-area-guided-2-v1", "m3-horizontal-area-practice-2-v1",
      "m3-horizontal-area-practice-4-v1", "m3-horizontal-area-review-2-v1",
    ],
    "指定された範囲で横の帯を使って面積を求める": ["m3-horizontal-area-practice-6-v1"],
  },
  // 断面積から体積へ / section-setup
  {
    "長方形や正方形の断面から体積を立式する": [
      "m3-cross-section-volume-guided-1-v1", "m3-cross-section-volume-practice-3-v1",
      "m3-cross-section-volume-review-1-v1",
    ],
    "三角形の断面から体積を立式する": ["m3-cross-section-volume-practice-1-v1"],
    "断面積と厚さから体積の単位を説明する": ["m3-cross-section-volume-practice-5-v1"],
  },
  // 断面積から体積へ / section-value
  {
    "正方形の一辺から断面積を作って積分する": [
      "m3-cross-section-volume-guided-2-v1", "m3-cross-section-volume-practice-6-v1",
      "m3-cross-section-volume-review-2-v1",
    ],
    "与えられた断面積を積分する": [
      "m3-cross-section-volume-practice-2-v1", "m3-cross-section-volume-practice-4-v1",
    ],
  },
  // 円環の断面と回転体 / washer-setup
  {
    "与えられた半径で円環の面積を出す": ["m3-washer-volume-ready-1-v1"],
    "回転軸からの距離を求めて体積を立式する": [
      "m3-washer-volume-guided-1-v1", "m3-washer-volume-practice-1-v1",
      "m3-washer-volume-practice-3-v1", "m3-washer-volume-review-1-v1",
    ],
  },
  // 回転軸と積分方向 / rotation-setup
  {
    "横の長さが与えられた円板で立式する": [
      "m3-rotation-direction-guided-1-v1", "m3-rotation-direction-practice-1-v1",
      "m3-rotation-direction-review-1-v1",
    ],
    "領域を横に読み替えて立式する": ["m3-rotation-direction-practice-5-v1"],
  },
  // 曲線の長さと小線分 / length-value
  {
    "傾きが一定の線分の長さを求める": [
      "m3-graph-length-guided-2-v1", "m3-graph-length-practice-2-v1",
      "m3-graph-length-practice-6-v1",
    ],
    "弧長の式を置換積分する": ["m3-graph-length-practice-4-v1"],
    "円弧の長さを求める": ["m3-graph-length-review-2-v1"],
  },
  // 媒介変数と面積の向き / param-area-value
  {
    "多項式で表された経路で積分の向きを扱う": [
      "m3-parametric-area-guided-2-v1", "m3-parametric-area-practice-2-v1",
      "m3-parametric-area-practice-4-v1", "m3-parametric-area-review-2-v1",
    ],
    "三角関数で表された円弧と座標軸で囲む面積を求める": ["m3-parametric-area-practice-6-v1"],
  },
  // 変位と道のり / displacement
  {
    "位置の差で変位を求める": ["m3-displacement-distance-ready-1-v1"],
    "速度を積分して変位を求める": [
      "m3-displacement-distance-guided-1-v1", "m3-displacement-distance-practice-1-v1",
      "m3-displacement-distance-practice-3-v1", "m3-displacement-distance-practice-5-v1",
      "m3-displacement-distance-review-1-v1",
    ],
  },
  // 積分の応用の総確認 / cross-section-volume-section-setup
  {
    "三角形の断面から体積を立式する": ["m3-integral-applications-check-practice-9-v1"],
    "正方形の断面から体積を立式する": ["m3-integral-applications-check-review-9-v1"],
  },
  // 積分の応用の総確認 / cross-section-volume-section-value
  {
    "与えられた断面積を積分する": ["m3-integral-applications-check-practice-10-v1"],
    "正方形の一辺から断面積を作って積分する": ["m3-integral-applications-check-review-10-v1"],
  },
  // 積分の応用の総確認 / rotation-direction-rotation-setup
  {
    "領域を横に読み替えて立式する": ["m3-integral-applications-check-practice-15-v1"],
    "横の長さが与えられた円板で立式する": ["m3-integral-applications-check-review-15-v1"],
  },
  // 積分の応用の総確認 / graph-length-length-value
  {
    "弧長の式を置換積分する": ["m3-integral-applications-check-practice-18-v1"],
    "円弧の長さを求める": ["m3-integral-applications-check-review-18-v1"],
  },
  // 積分の応用の総確認 / parametric-length-param-length
  {
    "軌跡の長さと往復した道のりを区別する": ["m3-integral-applications-check-practice-20-v1"],
    "媒介変数で表された円弧の長さを求める": ["m3-integral-applications-check-review-20-v1"],
  },
  // 積分の応用の総確認 / parametric-area-param-area-value
  {
    "三角関数で表された円弧と座標軸で囲む面積を求める": ["m3-integral-applications-check-practice-22-v1"],
    "多項式で表された経路で積分の向きを扱う": ["m3-integral-applications-check-review-22-v1"],
  },
];
