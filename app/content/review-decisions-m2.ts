import {logIntervalGroups} from "./log-interval-review";
import {powerGroups} from "./power-review";
import {algebraReview} from "./algebra-review";
// Group together only questions that can check the same decision. See review-decisions.ts.
import {variationGroups} from "./variation-chapter";
export const reviewGroupsM2: readonly Record<string,string[]>[] = [
  ...variationGroups,
  ...powerGroups,
  ...logIntervalGroups,
  ...algebraReview.groups,
  // Direct links and old records can pair two originals even when the
  // current queue offers each one its own dedicated practice question.
  {
    "三乗の展開で二次の係数を数える": ["cubic-expansion-2-v1"],
    "三次の係数を最高次の項から求める": ["cubic-expansion-3-v1"],
  },
  {
    "同じ分母の分数を足す": ["rational-sum-0-v1"],
    "分母をそろえるために分子も変える": ["rational-sum-2-v1"],
  },
  {
    "恒等式の一次の係数を比べる": ["identities-2-v1"],
    "展開して定数項を比べる": ["identities-3-v1"],
  },
  {
    "共通因数を約分して積を求める": ["amgm-2-v1"],
    "等号が成り立つ正の値を求める": ["amgm-3-v1"],
  },
  {
    "虚数単位の二乗を置き換える": ["complex-arithmetic-2-v1"],
    "共役な複素数の積を求める": ["complex-arithmetic-3-v1"],
  },
  {
    "積が 0 になる場合を分ける": ["higher-equations-2-v1"],
    "残った二次方程式の解を分類する": ["higher-equations-3-v1"],
  },
  // 三次式を因数分解する / core
  {
    "立方の和や差を分解する": [
      "cubic-factorization-4-v1", "cubic-factorization-5-v1",
      "cubic-factorization-6-v1", "cubic-factorization-10-v1",
    ],
    "先に共通因数を取り出す": ["cubic-factorization-7-v1"],
    "三乗の展開を逆にたどる": [
      "cubic-factorization-8-v1", "cubic-factorization-9-v1",
      "cubic-factorization-11-v1",
    ],
  },
  // 二項定理の意味 / core
  {
    "何個選ぶか決める": ["binomial-meaning-2-v1"],
    "選んだ数の積を求める": ["binomial-meaning-3-v1"],
    "組合せも含めて係数を求める": [
      "binomial-meaning-4-v1", "binomial-meaning-5-v1",
      "binomial-meaning-6-v1", "binomial-meaning-7-v1",
      "binomial-meaning-10-v1", "binomial-meaning-11-v1",
    ],
    "定数項を取り出す": ["binomial-meaning-9-v1"],
  },
  // 必要な項・係数を取り出す / core
  {
    "何個選ぶか決める": ["binomial-coefficient-2-v1"],
    "選んだ数の積を求める": ["binomial-coefficient-3-v1"],
    "組合せも含めて係数を求める": [
      "binomial-coefficient-4-v1", "binomial-coefficient-5-v1",
      "binomial-coefficient-6-v1", "binomial-coefficient-7-v1",
      "binomial-coefficient-10-v1",
    ],
    "定数項を取り出す": ["binomial-coefficient-9-v1"],
  },
  // 多項式の割り算 / core
  {
    "最高次から商を決める": ["polynomial-division-2-v1"],
    "余りの次数を調べる": ["polynomial-division-3-v1"],
    "等式から余りを読む": ["polynomial-division-9-v1"],
  },
  // 分数式を約分する / cancel
  {
    "与えられた積から共通因数を消す": ["r-practice-1-v1"],
    "因数分解してから約分する": [
      "r-practice-2-v1", "r-practice-3-v1",
      "r-review-cancel-v1",
    ],
  },
  // 分数式の掛け算・割り算 / core
  {
    "割る式が0にならない条件を調べる": [
      "rational-product-2-v1", "rational-product-8-v1",
    ],
    "約分する因数を探す": ["rational-product-3-v1"],
  },
  // 分数式の掛け算・割り算 / core
  {
    "分数式を掛けて整理する": [
      "rational-product-4-v1", "rational-product-5-v1",
      "rational-product-10-v1",
    ],
    "割る式の逆数を使って整理する": [
      "rational-product-6-v1", "rational-product-7-v1",
      "rational-product-9-v1", "rational-product-11-v1",
    ],
  },
  // 分数式の足し算・引き算 / core
  {
    "通分して分子を整理する": [
      "rational-sum-4-v1", "rational-sum-5-v1",
      "rational-sum-6-v1", "rational-sum-7-v1",
      "rational-sum-8-v1", "rational-sum-10-v1",
      "rational-sum-11-v1",
    ],
    "同じ分母で分子を整理する": ["rational-sum-9-v1"],
  },
  // 恒等式と方程式 / core
  {
    "すべての値で成り立つ式を選ぶ": ["identities-4-v1"],
    "一つの値の代入で証明できるか考える": ["identities-8-v1"],
  },
  // 恒等式と方程式 / core
  {
    "係数を直接比べる": ["identities-5-v1"],
    "分配してから係数を比べる": [
      "identities-6-v1", "identities-9-v1",
      "identities-10-v1",
    ],
    "二つの括弧を掛けてから係数を比べる": [
      "identities-7-v1", "identities-11-v1",
    ],
  },
  // 等式を証明する / core
  {
    "使ってよい前提を区別する": ["equalities-1-v1"],
    "前提を代入しやすくする": ["equalities-3-v1"],
    "差が0から等式を結論する": ["equalities-9-v1"],
  },
  // 等式を証明する / core
  {
    "多項式を展開して示す": [
      "equalities-4-v1", "equalities-5-v1",
      "equalities-6-v1", "equalities-10-v1",
    ],
    "和の条件を使って示す": [
      "equalities-7-v1", "equalities-11-v1",
    ],
    "分母の条件に注意して通分する": ["equalities-8-v1"],
  },
  // 不等式を証明する / core
  {
    "不等号に合わせて引く順を決める": ["inequalities-2-v1"],
    "差が0になるか調べる": ["inequalities-9-v1"],
  },
  // 相加平均・相乗平均 / core
  {
    "相加相乗平均の適用条件を確認する": ["amgm-8-v1"],
    "下限をとる値があるか確認する": ["amgm-9-v1"],
  },
  // 相加平均・相乗平均 / core
  {
    "積が一定のときに和の最小値を求める": [
      "amgm-4-v1", "amgm-5-v1",
      "amgm-6-v1", "amgm-10-v1",
    ],
    "和が一定のときに積の最大値を求める": [
      "amgm-7-v1", "amgm-11-v1",
    ],
  },
  // 複素数とは何か / core
  {
    "純虚数を見分ける": ["complex-numbers-6-v1"],
    "実数と複素数の関係を使う": ["complex-numbers-7-v1"],
  },
  // 複素数とは何か / core
  {
    "実部と虚部を読み取る": ["complex-numbers-8-v1"],
    "実部と虚部の方程式を解く": [
      "complex-numbers-9-v1", "complex-numbers-11-v1",
    ],
  },
  // 判別式で解を分類する / core
  {
    "判別式の符号から分類する": [
      "discriminant-3-v1", "discriminant-9-v1",
    ],
    "式から判別式を計算して分類する": [
      "discriminant-4-v1", "discriminant-5-v1",
      "discriminant-6-v1", "discriminant-7-v1",
      "discriminant-8-v1", "discriminant-10-v1",
      "discriminant-11-v1",
    ],
  },
  // 解と係数の関係 / core
  {
    "一次の係数から解の和を求める": ["root-relations-2-v1", "root-relations-4-v1"],
    "定数項から解の積を求める": ["root-relations-3-v1", "root-relations-5-v1"],
    "二乗の和を解の和と積で表す": [
      "root-relations-6-v1", "root-relations-7-v1",
      "root-relations-10-v1",
    ],
  },
  // 剰余の定理 / core
  {
    "指定された値を代入する": ["remainder-theorem-2-v1"],
    "余りから代入する値を決める": [
      "remainder-theorem-4-v1", "remainder-theorem-5-v1",
      "remainder-theorem-6-v1", "remainder-theorem-7-v1",
      "remainder-theorem-8-v1", "remainder-theorem-10-v1",
      "remainder-theorem-11-v1",
    ],
    "余りを使って係数を逆算する": ["remainder-theorem-9-v1"],
  },
  // 因数定理 / core
  {
    "代入する値を指定した式で定数を求める": ["factor-theorem-3-v1"],
    "因数から代入する値を決めて定数を求める": [
      "factor-theorem-8-v1", "factor-theorem-11-v1",
    ],
  },
  // 因数定理 / core
  {
    "代入結果から因数を読む": ["factor-theorem-1-v1"],
    "因数を見つけた後の一手を選ぶ": ["factor-theorem-2-v1"],
    "因数になるか調べる": [
      "factor-theorem-4-v1", "factor-theorem-5-v1",
    ],
  },
  // 第2章のまとめ / factor-theorem
  {
    "代入結果から因数を読む": ["chapter-two-check-3-v1"],
    "因数になるか調べる": ["chapter-two-check-11-v1"],
  },
  // 第2章のまとめ / complex-arithmetic
  {
    "実部と虚部に分けて引く": ["chapter-two-check-5-v1"],
    "積を展開する": ["chapter-two-check-14-v1"],
  },
  // 第2章のまとめ / root-relations
  {
    "解の和を読む": ["chapter-two-check-8-v1"],
    "二乗の和を解の和と積で表す": ["chapter-two-check-17-v1"],
  },
  // 座標とグラフ上の点 / coordinate
  {
    "横の座標から縦の座標を求める": [
      "p-practice-3-v1", "p-review-coordinate-v1",
    ],
    "指定点を通る条件から定数を求める": ["p-practice-6-v1"],
  },
  // 条件から点の座標を表す / coordinate-conditions
  {
    "片方が一定の点を表す": [
      "coordinate-conditions-ready-coordinate-conditions-1-v1", "coordinate-conditions-ready-coordinate-conditions-2-v1",
      "coordinate-conditions-guided-coordinate-conditions-2-v1", "coordinate-conditions-practice-coordinate-conditions-2-v1",
      "coordinate-conditions-practice-coordinate-conditions-6-v1", "coordinate-conditions-review-coordinate-conditions-2-v1",
    ],
    "横の座標を使って点を表す": [
      "coordinate-conditions-guided-coordinate-conditions-1-v1", "coordinate-conditions-practice-coordinate-conditions-1-v1",
      "coordinate-conditions-practice-coordinate-conditions-3-v1", "coordinate-conditions-practice-coordinate-conditions-5-v1",
      "coordinate-conditions-review-coordinate-conditions-1-v1",
    ],
    "縦の座標を使って式を解き直す": ["coordinate-conditions-practice-coordinate-conditions-4-v1"],
  },
  // 二点間距離 / point-distance
  {
    "指定された方針で距離を計算する": [
      "point-distance-guided-point-distance-1-v1", "point-distance-guided-point-distance-2-v1",
    ],
    "二点の位置関係から距離を求める": [
      "point-distance-practice-point-distance-1-v1", "point-distance-practice-point-distance-2-v1",
      "point-distance-practice-point-distance-3-v1", "point-distance-practice-point-distance-4-v1",
      "point-distance-practice-point-distance-5-v1", "point-distance-review-point-distance-1-v1",
    ],
    "一方の座標が同じとき、変化の絶対値を取る": [
      "point-distance-practice-point-distance-6-v1", "point-distance-review-point-distance-2-v1",
    ],
  },
  // 内分点と外分点 / internal-section
  {
    "数直線で内分する": ["section-points-ready-internal-section-1-v1"],
    "指定された方針で平面上の内分点を求める": ["section-points-guided-internal-section-1-v1"],
    "平面上の内分点と中点を自力で求める": [
      "section-points-practice-internal-section-1-v1", "section-points-practice-internal-section-2-v1",
      "section-points-practice-internal-section-3-v1", "section-points-review-internal-section-1-v1",
    ],
  },
  // 内分点と外分点 / external-section
  {
    "数直線で外分する": ["section-points-ready-external-section-1-v1"],
    "指定された方針で平面上の外分点を求める": ["section-points-guided-external-section-1-v1"],
    "平面上の外分点を自力で求める": [
      "section-points-practice-external-section-1-v1", "section-points-practice-external-section-2-v1",
      "section-points-practice-external-section-3-v1", "section-points-review-external-section-1-v1",
    ],
  },
  // 直線の式 / line-through-points
  {
    "二点を通る直線の式を作る": [
      "line-equations-guided-line-through-points-1-v1", "line-equations-practice-line-through-points-1-v1",
      "line-equations-practice-line-through-points-2-v1", "line-equations-review-line-through-points-1-v1",
    ],
    "一点と傾きから直線の式を作る": ["line-equations-practice-line-through-points-3-v1"],
  },
  // 直線の式 / axis-parallel-line
  {
    "二点の一定の座標を式にする": ["line-equations-ready-axis-parallel-line-1-v1"],
    "一点を通る縦と横の直線を書く": [
      "line-equations-guided-axis-parallel-line-1-v1", "line-equations-practice-axis-parallel-line-1-v1",
      "line-equations-practice-axis-parallel-line-2-v1", "line-equations-practice-axis-parallel-line-3-v1",
      "line-equations-review-axis-parallel-line-1-v1",
    ],
  },
  // 平行と垂直 / parallel-line
  {
    "平行な直線の傾きを読む": ["parallel-perpendicular-ready-parallel-line-1-v1"],
    "指定点を通る平行線を求める": [
      "parallel-perpendicular-guided-parallel-line-1-v1", "parallel-perpendicular-practice-parallel-line-1-v1",
      "parallel-perpendicular-practice-parallel-line-2-v1", "parallel-perpendicular-practice-parallel-line-3-v1",
      "parallel-perpendicular-review-parallel-line-1-v1",
    ],
  },
  // 平行と垂直 / perpendicular-line
  {
    "垂直な直線の傾きを求める": ["parallel-perpendicular-ready-perpendicular-line-1-v1"],
    "軸に平行な直線の垂線を求める": ["parallel-perpendicular-practice-perpendicular-line-2-v1"],
    "傾きの積から指定点を通る垂線を求める": [
      "parallel-perpendicular-guided-perpendicular-line-1-v1", "parallel-perpendicular-practice-perpendicular-line-1-v1",
      "parallel-perpendicular-practice-perpendicular-line-3-v1",
      "parallel-perpendicular-review-perpendicular-line-1-v1",
    ],
  },
  // 点と直線の距離 / point-line-distance
  {
    "一般形の直線までの距離を求める": [
      "point-line-distance-ready-point-line-distance-2-v1",
      "point-line-distance-practice-point-line-distance-1-v1",
      "point-line-distance-practice-point-line-distance-2-v1",
      "point-line-distance-practice-point-line-distance-4-v1",
      "point-line-distance-review-point-line-distance-1-v1",
    ],
    "直線を一般形に直して距離を求める": [
      "point-line-distance-practice-point-line-distance-3-v1",
    ],
    "縦線へ垂線を下ろす": [
      "point-line-distance-practice-point-line-distance-5-v1",
    ],
    "直線上にある点の距離": [
      "point-line-distance-practice-point-line-distance-6-v1",
      "point-line-distance-review-point-line-distance-2-v1",
    ],
    "指定された方針で距離を計算する": [
      "point-line-distance-guided-point-line-distance-1-v1", "point-line-distance-guided-point-line-distance-2-v1",
    ],
  },
  // 円の式を作る / circle-center-radius
  {
    "与えられた標準形の定数を読む": ["circle-equation-ready-circle-center-radius-1-v1"],
    "中心と半径から円の式を作る": [
      "circle-equation-guided-circle-center-radius-1-v1", "circle-equation-practice-circle-center-radius-1-v1",
      "circle-equation-practice-circle-center-radius-3-v1", "circle-equation-review-circle-center-radius-1-v1",
    ],
    "中心と通過点から半径も求める": ["circle-equation-practice-circle-center-radius-2-v1"],
  },
  // 円の式を読む / circle-completing-square
  {
    "括弧内の符号から中心を読み、半径を求める": ["circle-completing-square-ready-circle-completing-square-2-v1"],
    "原点が中心の円の半径を求める": ["circle-completing-square-review-circle-completing-square-2-v1"],
    "途中式を示して平方完成する": [
      "circle-completing-square-guided-circle-completing-square-1-v1",
      "circle-completing-square-guided-circle-completing-square-2-v1",
    ],
    "標準形に直して中心と半径を読む": [
      "circle-completing-square-practice-circle-completing-square-1-v1",
      "circle-completing-square-practice-circle-completing-square-2-v1",
      "circle-completing-square-practice-circle-completing-square-3-v1",
      "circle-completing-square-review-circle-completing-square-1-v1",
    ],
    "平方完成して右辺の符号から図形を判定する": [
      "circle-completing-square-practice-circle-completing-square-4-v1",
      "circle-completing-square-practice-circle-completing-square-5-v1",
      "circle-completing-square-practice-circle-completing-square-6-v1",
    ],
  },
  // 図形の交点 / line-intersection
  {
    "二つの高さをそろえる": [
      "figure-intersections-ready-line-intersection-1-v1",
      "figure-intersections-guided-line-intersection-1-v1",
      "figure-intersections-practice-line-intersection-1-v1",
      "figure-intersections-review-line-intersection-1-v1",
    ],
    "符号が反対の項を足して消す": [
      "figure-intersections-practice-line-intersection-2-v1",
    ],
    "高さの差が一定の二直線を調べる": [
      "figure-intersections-practice-line-intersection-3-v1",
    ],
  },
  {
    "固定した座標を代入して二点を求める": [
      "figure-intersections-ready-circle-line-intersection-1-v1",
      "figure-intersections-guided-circle-line-intersection-1-v1",
      "figure-intersections-practice-circle-line-intersection-1-v1",
      "figure-intersections-practice-circle-line-intersection-2-v1",
      "figure-intersections-review-circle-line-intersection-1-v1",
    ],
    "直線の一次式全体を二乗して解く": [
      "figure-intersections-practice-circle-line-intersection-3-v1",
    ],
  },
  // 円と直線の位置関係 / circle-line-position
  {
    "与えられた距離と半径を比べる": ["circle-line-position-ready-circle-line-position-2-v1"],
    "自分で位置関係を調べる": [
      "circle-line-position-guided-circle-line-position-1-v1", "circle-line-position-guided-circle-line-position-2-v1",
      "circle-line-position-practice-circle-line-position-1-v1", "circle-line-position-practice-circle-line-position-2-v1",
      "circle-line-position-practice-circle-line-position-4-v1", "circle-line-position-practice-circle-line-position-5-v1",
      "circle-line-position-review-circle-line-position-1-v1", "circle-line-position-review-circle-line-position-2-v1",
    ],
    "距離を使う指定で判定する": [
      "circle-line-position-practice-circle-line-position-3-v1", "circle-line-position-practice-circle-line-position-6-v1",
    ],
  },
  // 円の接線 / tangent-at-point
  {
    "水平・垂直な半径から接線を求める": [
      "circle-tangents-ready-tangent-at-point-1-v1", "circle-tangents-practice-tangent-at-point-1-v1",
      "circle-tangents-practice-tangent-at-point-2-v1",
    ],
    "斜めの半径から接線を求める": [
      "circle-tangents-practice-tangent-at-point-3-v1",
      "circle-tangents-review-tangent-at-point-1-v1",
    ],
    "指定された方針で接線を求める": ["circle-tangents-guided-tangent-at-point-1-v1"],
  },
  // 円の接線 / tangents-from-point
  {
    "接する条件の式を作る": ["circle-tangents-ready-tangents-from-point-1-v1"],
    "外部の点から引ける接線をすべて求める": [
      "circle-tangents-guided-tangents-from-point-1-v1", "circle-tangents-practice-tangents-from-point-1-v1",
      "circle-tangents-practice-tangents-from-point-3-v1",
    ],
    "縦の接線も解に含める": [
      "circle-tangents-practice-tangents-from-point-2-v1",
      "circle-tangents-review-tangents-from-point-1-v1",
    ],
  },
  // 二円の位置関係 / two-circle-position
  {
    "中心が同じときに半径を比べる": ["two-circle-position-practice-two-circle-position-5-v1"],
    "与えられた中心間距離で判定する": ["two-circle-position-ready-two-circle-position-2-v1"],
    "二つの円の式から位置関係を調べる": [
      "two-circle-position-guided-two-circle-position-1-v1", "two-circle-position-guided-two-circle-position-2-v1",
      "two-circle-position-practice-two-circle-position-1-v1", "two-circle-position-practice-two-circle-position-2-v1",
      "two-circle-position-practice-two-circle-position-3-v1", "two-circle-position-practice-two-circle-position-4-v1",
      "two-circle-position-practice-two-circle-position-6-v1",
      "two-circle-position-review-two-circle-position-1-v1", "two-circle-position-review-two-circle-position-2-v1",
    ],
  },
  // 二円の共通点を通る直線 / circle-common-chord
  {
    "二つの式の差をとる": ["circle-common-chord-ready-circle-common-chord-1-v1"],
    "共通点で差が0になる理由を示す": ["circle-common-chord-ready-circle-common-chord-2-v1"],
    "等しい半径から二つの共通点を求める": [
      "circle-common-chord-guided-circle-common-chord-1-v1", "circle-common-chord-guided-circle-common-chord-2-v1",
      "circle-common-chord-practice-circle-common-chord-1-v1", "circle-common-chord-review-circle-common-chord-1-v1",
    ],
    "共通弦が存在するか確かめる": ["circle-common-chord-practice-circle-common-chord-2-v1"],
    "斜めの直線に絞って代入する": [
      "circle-common-chord-practice-circle-common-chord-3-v1","circle-common-chord-practice-circle-common-chord-6-v1",
    ],
    "半径が違うときの定数項も引く": [
      "circle-common-chord-practice-circle-common-chord-4-v1","circle-common-chord-review-circle-common-chord-2-v1",
    ],
    "二乗の係数をそろえて共通弦を求める": ["circle-common-chord-practice-circle-common-chord-5-v1"],
  },
  // 軌跡 / midpoint-range-locus
  {
    "両端を含む範囲と逆を示す": [
      "locus-equations-guided-midpoint-range-locus-1-v1", "locus-equations-practice-midpoint-range-locus-1-v1",
    ],
    "片方の端を除く範囲と逆を示す": [
      "locus-equations-practice-midpoint-range-locus-2-v1", "locus-equations-review-midpoint-range-locus-1-v1",
    ],
  },
  // 軌跡 / distance-ratio-locus
  {
    "指定された方針で距離の比を式にする": ["locus-equations-guided-distance-ratio-locus-1-v1"],
    "軌跡を求めて逆も確認する": [
      "locus-equations-practice-distance-ratio-locus-1-v1", "locus-equations-practice-distance-ratio-locus-2-v1",
    ],
  },
  // 不等式の領域 / half-plane-region
  {
    "境界線とその扱いを答える": ["inequality-regions-ready-half-plane-region-1-v1"],
    "領域全体を図示する": [
      "inequality-regions-guided-half-plane-region-1-v1", "inequality-regions-practice-half-plane-region-1-v1",
      "inequality-regions-practice-half-plane-region-2-v1", "inequality-regions-practice-half-plane-region-3-v1",
      "inequality-regions-review-half-plane-region-1-v1",
    ],
  },
  // 不等式の領域 / intersection-region
  {
    "指定された点が共通部分に入るか調べる": ["inequality-regions-ready-intersection-region-1-v1"],
    "円周を含まない半円の両端を確かめる": [
      "inequality-regions-guided-intersection-region-1-v1","inequality-regions-review-intersection-region-1-v1",
    ],
    "両方の等号を許す半円を図示する": [
      "inequality-regions-practice-intersection-region-1-v1","inequality-regions-practice-intersection-region-3-v1",
    ],
    "円外と半平面の共通部分を図示する": ["inequality-regions-practice-intersection-region-2-v1"],
  },
  // 章末確認：図形と方程式 / coordinate-conditions
  {
    "直線上の点を指定範囲で表す": ["chapter-three-check-practice-coordinate-conditions-v1"],
    "片方の座標が一定の点を表す": ["chapter-three-check-review-coordinate-conditions-v1"],
  },
  // 章末確認：図形と方程式 / perpendicular-line
  {
    "指定された手順で垂線を求める": ["chapter-three-check-guided-perpendicular-v1"],
    "自分で垂線の式を作る": [
      "chapter-three-check-practice-perpendicular-line-v1", "chapter-three-check-review-perpendicular-line-v1",
    ],
  },
  // 章末確認：図形と方程式 / circle-line-intersection
  {
    "代入と符号の指示に沿って交点を求める": ["chapter-three-check-guided-intersection-v1"],
    "自分で交点を漏れなく求める": [
      "chapter-three-check-practice-circle-line-intersection-v1", "chapter-three-check-review-circle-line-intersection-v1",
    ],
  },
  // 一般角と弧度法 / conversion
  {
    "度から弧度へ直す": [
      "trig-radians-ready-half-turn-v1", "trig-radians-guided-degree-v1",
      "trig-radians-practice-to-radian-v1",
    ],
    "弧度から度へ直す": ["trig-radians-practice-to-degree-v1"],
    "同じ向きの角を指定された範囲に移す": [
      "trig-radians-practice-negative-v1", "trig-radians-practice-overturn-v1",
    ],
    "角の単位と範囲を両方変える": ["trig-radians-review-negative-v1"],
  },
  // 一般角と弧度法 / sector
  {
    "中心角が 1 ラジアンの弧の長さを求める": ["trig-radians-ready-arc-v1"],
    "円周率を含む角から弧の長さを求める": ["trig-radians-practice-arc-v1"],
    "扇形の面積を求める": [
      "trig-radians-guided-area-v1", "trig-radians-practice-area-v1",
    ],
    "弧の長さから中心角を逆算する": ["trig-radians-review-sector-v1"],
  },
  // 単位円と三角関数 / coordinate
  {
    "単位円の座標から余弦を読む": ["trig-unit-circle-ready-horizontal-v1"],
    "座標の商から正接を求める": ["trig-unit-circle-guided-ratio-v1"],
    "座標から三つの三角関数を求める": [
      "trig-unit-circle-practice-coordinates-v1", "trig-unit-circle-review-coordinate-v1",
    ],
    "象限から符号を決める": ["trig-unit-circle-practice-quadrant-v1"],
  },
  // 単位円と三角関数 / special
  {
    "縦軸上では分母が0になり正接は定義されない": [
      "trig-unit-circle-ready-top-v1", "trig-unit-circle-practice-bottom-v1",
    ],
    "横軸上では縦座標が0になり正接は0": ["trig-unit-circle-practice-left-v1"],
    "直角三角形の斜辺を1にして三角関数を求める": [
      "trig-unit-circle-guided-triangle-v1", "trig-unit-circle-practice-quarter-v1",
      "trig-unit-circle-practice-third-v1",
    ],
    "正接が定義されない角をすべて求める": ["trig-unit-circle-review-axis-v1"],
  },
  // 角を変えた三角関数の値 / reflection
  {
    "横軸に関する反転を使う": ["trig-angle-change-guided-negative-v1"],
    "基準角と象限から符号を決める": [
      "trig-angle-change-practice-sine-v1", "trig-angle-change-practice-cosine-v1",
    ],
    "座標を使って正接まで求める": [
      "trig-angle-change-practice-tangent-v1", "trig-angle-change-review-negative-cosine-v1",
    ],
    "一周を取り除いて座標を読む": ["trig-angle-change-practice-turn-v1"],
  },
  {
    "余角で座標を交換する": [
      "trig-angle-change-guided-swap-v1", "trig-angle-change-practice-complement-sine-v1",
      "trig-angle-change-review-complement-v1",
    ],
    "直角だけ回して元の縦座標の符号を反転する": ["trig-angle-change-practice-complement-cosine-v1"],
  },
  // 三角関数の相互関係 / recover
  {
    "二乗の和から残る二乗を求める": ["trig-identities-ready-square-v1"],
    "横から縦を求めて符号を説明する": ["trig-identities-guided-sign-v1"],
    "象限から値を選び正接まで求める": [
      "trig-identities-practice-sine-given-v1",
      "trig-identities-practice-cosine-given-v1", "trig-identities-review-recover-v1",
    ],
    "正接から正弦と余弦を求める": [
      "trig-identities-practice-tangent-given-v1", "trig-identities-practice-tangent-negative-v1",
    ],
  },
  // 三角関数の相互関係 / identity
  {
    "二乗の和の公式を使う": ["trig-identities-ready-rewrite-v1"],
    "分子を分母の二乗にする": ["trig-identities-guided-cancel-v1"],
    "和と差の積を平方の差にする": ["trig-identities-practice-product-identity-v1"],
    "和と差の積を作って条件付きで割る": ["trig-identities-review-identity-v1"],
    "恒等式を証明する": ["trig-identities-practice-ratio-identity-v1"],
  },
  // 三角関数のグラフと周期 / wave
  {
    "中の角の変化から周期を求める": ["trig-graphs-guided-period-v1"],
    "高さだけを変えて周期と値域を読む": ["trig-graphs-practice-amplitude-v1"],
    "角と高さの両方を変えて周期と値域を読む": ["trig-graphs-review-wave-v1"],
    "高さを反転して描く": ["trig-graphs-practice-negative-v1"],
    "中の角を変えて基準点を描く": ["trig-graphs-practice-frequency-v1"],
    "平行移動として読む": ["trig-graphs-practice-shift-v1"],
  },
  // 三角関数のグラフと周期 / tangent-graph
  {
    "周期を読む": ["trig-graphs-ready-tangent-period-v1"],
    "漸近線を求める": ["trig-graphs-guided-asymptote-v1"],
    "角の倍率を踏まえて周期と漸近線を求める": [
      "trig-graphs-practice-tangent-scale-v1", "trig-graphs-review-tangent-v1",
    ],
    "基準点と漸近線を描く": ["trig-graphs-practice-tangent-branch-v1"],
  },
  // 三角方程式 / basic-equation
  {
    "座標が 0 の端を探す": ["trig-equations-ready-sine-zero-v1"],
    "係数で割ってから二点を探す": ["trig-equations-guided-cosine-v1"],
    "指定された座標をもつ二点を探す": [
      "trig-equations-practice-sine-negative-v1", "trig-equations-practice-cosine-negative-v1",
    ],
    "同じ傾きの二点を探す": [
      "trig-equations-practice-tangent-v1", "trig-equations-review-basic-v1",
    ],
    "周期を使って実数解をすべて表す": ["trig-equations-practice-general-v1"],
  },
  // 三角方程式 / transformed-equation
  {
    "指示どおり置換して角の範囲を変える": ["trig-equations-guided-double-v1"],
    "角の倍率と範囲を自分で扱う": [
      "trig-equations-practice-double-v1", "trig-equations-review-double-v2",
    ],
  },
  // 三角不等式 / sine-cosine-region
  {
    "座標の符号から半円を選ぶ": ["trig-inequalities-ready-sine-sign-v1"],
    "二つの境界に挟まれた弧を選ぶ": [
      "trig-inequalities-guided-cosine-v1", "trig-inequalities-practice-sine-negative-v1",
    ],
    "右端をまたぐ弧を二つの区間で表す": [
      "trig-inequalities-practice-cosine-positive-v1", "trig-inequalities-practice-sine-low-v1",
      "trig-inequalities-review-cosine-v1",
    ],
    "座標の限界から解の有無を調べる": ["trig-inequalities-practice-value-range-v1"],
  },
  // 三角不等式 / tangent-region
  {
    "半周分で正接の符号を調べる": ["trig-inequalities-ready-tangent-sign-v1"],
    "半周分で境界と漸近線を調べる": ["trig-inequalities-guided-tangent-v1"],
    "一周分で正接の符号を調べる": ["trig-inequalities-practice-tangent-nonnegative-v1"],
    "一周分で境界と漸近線を調べる": [
      "trig-inequalities-practice-tangent-negative-v1", "trig-inequalities-review-tangent-v1",
    ],
  },
  // 加法定理 / sin-cos-addition
  {
    "指定された角で余弦の加法定理を使う": ["trig-addition-guided-cosine-difference-v1"],
    "角を分けて正弦を求める": [
      "trig-addition-practice-sine-difference-v1", "trig-addition-practice-degree-v1",
    ],
    "角を分けて余弦を求める": [
      "trig-addition-practice-cosine-sum-v1", "trig-addition-review-cosine-degree-v1",
    ],
    "与えられた比から和の正弦を求める": ["trig-addition-practice-given-values-v1"],
  },
  // 加法定理 / tan-addition
  {
    "正接の公式が使えるか調べる": ["trig-addition-ready-tan-denominator-v1"],
    "二つの角の正接を読み取り有理化する": ["trig-addition-guided-tan-sum-v1"],
    "与えられた正接から和の正接を求める": [
      "trig-addition-practice-tan-known-v1", "trig-addition-review-tan-known-v1",
    ],
    "与えられた正接から差の正接を求める": ["trig-addition-practice-tan-difference-v1"],
  },
  // 二倍角と半角 / double-angle
  {
    "正弦だけから余弦の式を選ぶ": ["trig-double-half-ready-double-form-v1"],
    "指定された余弦だけの式を使う": ["trig-double-half-guided-double-cosine-v1"],
    "符号を決めて倍角の正弦と余弦を求める": [
      "trig-double-half-practice-double-sine-v1", "trig-double-half-review-double-v1",
    ],
    "倍角の正接を計算する": ["trig-double-half-practice-double-tangent-v1"],
    "倍角の正接が定義されるか調べる": ["trig-double-half-practice-double-undefined-v1"],
  },
  // 二倍角と半角 / half-angle
  {
    "半角の正弦を求める": [
      "trig-double-half-guided-half-positive-v1", "trig-double-half-practice-half-sine-v1",
    ],
    "半角の余弦の符号を決める": ["trig-double-half-practice-half-negative-v1"],
    "半角の正接まで求める": [
      "trig-double-half-practice-half-both-v1", "trig-double-half-review-half-v1",
    ],
  },
  // 三角関数の合成
  {
    "先に振幅を出す指示で合成する": ["trig-synthesis-check-guided-synthesis-v1"],
    "第1・4象限の位相を求める": ["trig-synthesis-check-practice-synthesis-plus-v1","trig-synthesis-check-practice-synthesis-minus-v1"],
    "正弦の係数が負のときに位相を決める": ["trig-synthesis-check-review-synthesis-expression-v1"],
  },
  {
    "合成の指示で全体の値域を求める": ["trig-synthesis-check-guided-maximum-v1"],
    "一周の中で最大・最小をとる角も求める": ["trig-synthesis-check-practice-synthesis-extrema-v1"],
    "狭い範囲で両端と山・谷を調べる": [
      "trig-synthesis-check-practice-synthesis-restricted-v1","trig-synthesis-check-review-synthesis-range-v1",
    ],
  },
  {
    "正弦が0になる角を戻す": ["trig-synthesis-check-practice-synthesis-equation-zero-v1"],
    "正の高さをとる二つの角を戻す": ["trig-synthesis-check-practice-synthesis-equation-value-v1","trig-synthesis-check-review-synthesis-equation-v1"],
  },
  // 第4章のまとめ / basic-equation
  {
    "方針に沿って方程式を解く": ["trig-synthesis-check-check-guided-boundary-v1"],
    "自分で変形して必要な角を求める": [
      "trig-synthesis-check-check-equation-v1", "trig-synthesis-check-check-review-equation-v1",
    ],
  },
  // 第4章のまとめ / sin-cos-addition
  {
    "角を分けて余弦を求める": ["trig-synthesis-check-check-addition-v1"],
    "角を分けて正弦を求める": ["trig-synthesis-check-check-review-addition-v1"],
  },
  // 第4章のまとめ / tan-addition
  {
    "二つの正接から和を計算する": ["trig-synthesis-check-check-tan-addition-v1"],
    "二つの正接から差を計算する": ["trig-synthesis-check-check-review-tan-addition-v1"],
  },
  // 第4章のまとめ / half-angle
  {
    "半角の範囲の指示に沿って余弦を求める": ["trig-synthesis-check-check-guided-half-v1"],
    "符号を決めて正接まで求める": [
      "trig-synthesis-check-check-half-angle-v1", "trig-synthesis-check-check-review-half-angle-v1",
    ],
  },
  // 指数を広げる / zero-negative-power
  {
    "0乗を扱う": ["exponent-extension-ready-zero-negative-power-1-v1"],
    "負の指数から逆数に直す": [
      "exponent-extension-guided-zero-negative-power-2-v1", "exponent-extension-practice-zero-negative-power-3-v1",
      "exponent-extension-practice-zero-negative-power-4-v1", "exponent-extension-review-zero-negative-power-6-v1",
    ],
    "0乗と負の指数を組み合わせる": ["exponent-extension-practice-zero-negative-power-5-v1"],
  },
  // 指数を広げる / root-rational-power
  {
    "分数の指数を根号に直す": [
      "exponent-extension-guided-root-rational-power-2-v1", "exponent-extension-practice-root-rational-power-3-v1",
      "exponent-extension-review-root-rational-power-6-v1",
    ],
    "負の数の奇数乗根を求める": ["exponent-extension-practice-root-rational-power-4-v1"],
    "正の平方根と方程式の解を区別する": ["exponent-extension-practice-root-rational-power-5-v1"],
  },
  // 指数法則を整理する / power-operations
  {
    "積や商で指数法則を使う": [
      "exponent-laws-ready-power-operations-1-v1", "exponent-laws-guided-power-operations-2-v1",
      "exponent-laws-practice-power-operations-3-v1", "exponent-laws-practice-power-operations-4-v1",
      "exponent-laws-practice-power-operations-5-v1", "exponent-laws-review-power-operations-6-v1",
    ],
    "和には指数法則を適用できないと判断する": ["exponent-laws-practice-base-rewrite-5-v1"],
  },
  // 指数法則を整理する / base-rewrite
  {
    "底をそろえる指示で計算する": ["exponent-laws-guided-base-rewrite-2-v1"],
    "底をそろえ、負の指数を逆数に直す": ["exponent-laws-practice-base-rewrite-3-v1"],
    "同じ底に直して指数を引く": [
      "exponent-laws-practice-base-rewrite-4-v1", "exponent-laws-review-base-rewrite-6-v1",
    ],
  },
  // 指数関数のグラフ / exp-points-monotonicity
  {
    "指定された入力から点を求める": ["exponential-graph-ready-exp-points-monotonicity-1-v1"],
    "点を取り増減も調べる": [
      "exponential-graph-guided-exp-points-monotonicity-2-v1", "exponential-graph-practice-exp-points-monotonicity-3-v1",
      "exponential-graph-practice-exp-points-monotonicity-4-v1",
    ],
    "指数関数の増減で大小を比べる": [
      "exponential-graph-practice-exp-points-monotonicity-5-v1", "exponential-graph-review-exp-points-monotonicity-6-v1",
    ],
  },
  // 指数関数のグラフ / exp-range-shift
  {
    "基本形の定義域と値域を読む": ["exponential-graph-ready-exp-range-shift-1-v1"],
    "縦に移したグラフの値域と漸近線を読む": ["exponential-graph-guided-exp-range-shift-2-v1"],
    "縦の移動で変わらない定義域と移る値域・漸近線を区別する": ["exponential-graph-practice-exp-range-shift-3-v1"],
    "移動後の概形を描いて値域と漸近線を示す": [
      "exponential-graph-practice-exp-range-shift-4-v1", "exponential-graph-review-exp-range-shift-6-v1",
    ],
    "横の移動をグラフに反映する": ["exponential-graph-practice-exp-range-shift-5-v1"],
  },
  // 対数の意味 / log-definition-conditions
  {
    "真数が0のときの定義を考える": ["logarithm-meaning-ready-log-domain-1-v1"],
    "真数条件から変数の範囲を求める": [
      "logarithm-meaning-guided-log-domain-2-v1", "logarithm-meaning-practice-log-domain-3-v1",
      "logarithm-meaning-practice-log-domain-4-v1", "logarithm-meaning-review-log-domain-6-v1",
    ],
    "底の条件を確かめる": ["logarithm-meaning-practice-log-domain-5-v1"],
  },
  // 対数の性質 / log-power-expand
  {
    "係数を指数に移して対数の値を求める": ["logarithm-laws-ready-log-power-expand-1-v1"],
    "係数を指数に、差を商に変えて値を求める": ["logarithm-laws-practice-log-power-expand-3-v1"],
    "文字の対数を展開する": [
      "logarithm-laws-guided-log-power-expand-2-v1", "logarithm-laws-practice-log-power-expand-4-v1",
      "logarithm-laws-review-log-power-expand-6-v1",
    ],
  },
  // 底の変換 / base-change-value
  {
    "指定された底に変換する": [
      "logarithm-base-change-ready-base-change-value-1-v1", "logarithm-base-change-guided-base-change-value-2-v1",
    ],
    "計算しやすい底を自分で選ぶ": [
      "logarithm-base-change-practice-base-change-value-3-v1", "logarithm-base-change-practice-base-change-value-4-v1",
      "logarithm-base-change-practice-base-change-value-5-v1", "logarithm-base-change-review-base-change-value-6-v1",
    ],
  },
  // 底の変換 / base-change-product
  {
    "底をそろえて積を整理する": [
      "logarithm-base-change-ready-base-change-product-1-v1", "logarithm-base-change-guided-base-change-product-2-v1",
      "logarithm-base-change-practice-base-change-product-3-v1", "logarithm-base-change-practice-base-change-product-4-v1",
      "logarithm-base-change-review-base-change-product-6-v1",
    ],
    "同じ底の対数の商を読み替える": ["logarithm-base-change-practice-base-change-product-5-v1"],
  },
  // 対数関数のグラフ / log-points-monotonicity
  {
    "指定された入力から点を求める": ["logarithmic-graph-ready-log-points-monotonicity-1-v1"],
    "点を取り増減も調べる": [
      "logarithmic-graph-guided-log-points-monotonicity-2-v1", "logarithmic-graph-practice-log-points-monotonicity-3-v1",
      "logarithmic-graph-practice-log-points-monotonicity-4-v1",
    ],
    "対数関数の増減で大小を比べる": [
      "logarithmic-graph-practice-log-points-monotonicity-5-v1", "logarithmic-graph-review-log-points-monotonicity-6-v1",
    ],
  },
  // 対数関数のグラフ / log-range-shift
  {
    "基本形の定義域と値域を読む": ["logarithmic-graph-ready-log-range-shift-1-v1"],
    "移動後の定義域と漸近線を求める": [
      "logarithmic-graph-guided-log-range-shift-2-v1", "logarithmic-graph-practice-log-range-shift-5-v1",
    ],
    "真数内の移動を点と漸近線に反映する": [
      "logarithmic-graph-practice-log-range-shift-3-v1", "logarithmic-graph-review-log-range-shift-6-v1",
    ],
    "縦移動で漸近線が変わらない理由を考える": ["logarithmic-graph-practice-log-range-shift-4-v1"],
  },
  // 章末確認：指数関数・対数関数 / rational-power
  {
    "与えられた底を使って指数を整理する": ["chapter-five-check-guided-rational-power-v1"],
    "負の分数指数を逆数に直す": ["chapter-five-check-rational-power-basic-v1"],
    "正の分数指数を累乗根で計算する": ["chapter-five-check-rational-power-retry-v1"],
  },
  // 指数関数・対数関数の章末確認 / base-rewrite
  {
    "底をそろえ、負の指数を逆数に直す": ["chapter-five-check-base-rewrite-basic-v1"],
    "同じ底に直して指数を引く": ["chapter-five-check-base-rewrite-retry-v1"],
  },
  // 指数関数・対数関数の章末確認 / exp-shift
  {
    "縦に移した関数の定義域・値域・漸近線を答える": ["chapter-five-check-exp-shift-basic-v1"],
    "増減と通る点を調べて概形を描く": ["chapter-five-check-exp-shift-retry-v1"],
  },
  // 章末確認：指数関数・対数関数 / log-power-expand
  {
    "対数をまとめて計算する": ["chapter-five-check-log-power-expand-basic-v1"],
    "文字の対数を展開する": ["chapter-five-check-log-power-expand-retry-v1"],
  },
  // 多項式微分 / polynomial-rules
  {
    "多項式を微分する": [
      "polynomial-differentiation-ready-polynomial-rules-1-v1", "polynomial-differentiation-ready-polynomial-rules-2-v1",
      "polynomial-differentiation-guided-polynomial-rules-1-v1", "polynomial-differentiation-guided-polynomial-rules-2-v1",
      "polynomial-differentiation-practice-polynomial-rules-1-v1", "polynomial-differentiation-practice-polynomial-rules-2-v1",
      "polynomial-differentiation-practice-polynomial-rules-3-v1", "polynomial-differentiation-practice-polynomial-rules-4-v1",
      "polynomial-differentiation-review-polynomial-rules-1-v1",
    ],
    "括弧を展開してから微分する": ["polynomial-differentiation-practice-polynomial-rules-5-v1"],
    "微分して指定した点の値まで求める": [
      "polynomial-differentiation-practice-polynomial-rules-6-v1", "polynomial-differentiation-review-polynomial-rules-2-v1",
    ],
  },
  // 閉区間の最大・最小 / closed-interval-extrema
  {
    "内部の候補がないときに両端を比べる": [
      "closed-interval-extrema-ready-closed-interval-extrema-1-v1",
      "closed-interval-extrema-ready-closed-interval-extrema-2-v1",
      "closed-interval-extrema-guided-closed-interval-extrema-1-v1",
      "closed-interval-extrema-guided-closed-interval-extrema-2-v1",
      "closed-interval-extrema-practice-closed-interval-extrema-6-v1",
    ],
    "内部の候補と両端を比べる": [
      "closed-interval-extrema-practice-closed-interval-extrema-1-v1",
      "closed-interval-extrema-practice-closed-interval-extrema-2-v1",
      "closed-interval-extrema-review-closed-interval-extrema-1-v1",
    ],
    "最大値・最小値が同じ点をすべて拾う": [
      "closed-interval-extrema-practice-closed-interval-extrema-3-v1",
      "closed-interval-extrema-practice-closed-interval-extrema-4-v1",
      "closed-interval-extrema-practice-closed-interval-extrema-5-v1",
      "closed-interval-extrema-review-closed-interval-extrema-2-v1",
    ],
  },
  // 方程式とグラフの交点 / equation-root-count
  {
    "極値の符号から交点を数える": [
      "derivative-applications-ready-equation-root-count-1-v1",
      "derivative-applications-practice-equation-root-count-1-v1",
      "derivative-applications-practice-equation-root-count-2-v1",
    ],
    "極値が0なら接点を一度だけ数える": [
      "derivative-applications-guided-equation-root-count-1-v1",
      "derivative-applications-review-equation-root-count-1-v1",
    ],
  },
  // 章末確認：微分の考え / closed-interval-extrema
  {
    "内部の候補と両端を比べる": ["chapter-six-check-guided-closed-interval-extrema-1-v1"],
    "最大値・最小値が同じ点をすべて拾う": [
      "chapter-six-check-practice-closed-interval-extrema-1-v1",
      "chapter-six-check-review-closed-interval-extrema-1-v1",
    ],
  },
  // 章末確認：微分の考え / equation-root-count
  {
    "極値が0なら接点を一度だけ数える": ["chapter-six-check-practice-equation-root-count-1-v1"],
    "極値の符号から交点を数える": ["chapter-six-check-review-equation-root-count-1-v1"],
  },
  // 原始関数と不定積分 / indefinite
  {
    "原始関数を求めて確かめる": [
      "antiderivatives-ready-indefinite-1-v1", "antiderivatives-practice-indefinite-1-v1",
      "antiderivatives-practice-indefinite-2-v1", "antiderivatives-practice-indefinite-3-v1",
      "antiderivatives-review-indefinite-1-v1",
    ],
    "示された手順で原始関数を求める": ["antiderivatives-guided-indefinite-1-v1"],
  },
  // 多項式の積分 / indefinite
  {
    "多項式を積分して確かめる": [
      "polynomial-integrals-ready-indefinite-1-v1", "polynomial-integrals-ready-indefinite-2-v1",
      "polynomial-integrals-practice-indefinite-1-v1", "polynomial-integrals-practice-indefinite-2-v1",
      "polynomial-integrals-practice-indefinite-3-v1", "polynomial-integrals-review-indefinite-1-v1",
    ],
    "示された手順で多項式を積分する": ["polynomial-integrals-guided-indefinite-1-v1"],
  },
  // 条件から積分定数を決める / initial-value
  {
    "点の条件で積分定数を定める": [
      "integral-constant-ready-initial-value-1-v1", "integral-constant-ready-initial-value-2-v1",
      "integral-constant-practice-initial-value-1-v1", "integral-constant-practice-initial-value-2-v1",
      "integral-constant-practice-initial-value-3-v1", "integral-constant-practice-initial-value-4-v1",
      "integral-constant-practice-initial-value-5-v1", "integral-constant-practice-initial-value-6-v1",
      "integral-constant-review-initial-value-1-v1", "integral-constant-review-initial-value-2-v1",
    ],
    "指示に沿って点の条件を使う": [
      "integral-constant-guided-initial-value-1-v1", "integral-constant-guided-initial-value-2-v1",
    ],
  },
  // 定積分の意味と計算 / evaluate-definite
  {
    "定積分を自力で求める": [
      "definite-integrals-ready-evaluate-definite-1-v1", "definite-integrals-ready-evaluate-definite-2-v1",
      "definite-integrals-practice-evaluate-definite-1-v1", "definite-integrals-practice-evaluate-definite-2-v1",
      "definite-integrals-practice-evaluate-definite-3-v1", "definite-integrals-review-evaluate-definite-1-v1",
    ],
    "上下端での引き算の指示に沿って計算する": ["definite-integrals-guided-evaluate-definite-1-v1"],
  },
  // 定積分の性質 / reverse-bounds
  {
    "上下端を入れ替える": [
      "definite-properties-ready-reverse-bounds-1-v1", "definite-properties-practice-reverse-bounds-1-v1",
      "definite-properties-review-reverse-bounds-1-v1",
    ],
    "上下端が等しい場合を説明する": ["definite-properties-practice-reverse-bounds-2-v1"],
  },
  // 定積分の性質 / split-interval
  {
    "区間をつないで和を求める": [
      "definite-properties-ready-split-interval-1-v1", "definite-properties-practice-split-interval-1-v1",
      "definite-properties-review-split-interval-1-v1",
    ],
    "指示に沿って部分の積分を求める": ["definite-properties-guided-split-interval-1-v1"],
    "全体から一部分を引いて逆算する": ["definite-properties-practice-split-interval-2-v1"],
  },
  // 定積分の性質 / linear-integral
  {
    "項ごとに分ける指示に沿って計算する": ["definite-properties-guided-linear-integral-1-v1"],
    "自分で線形性を使って計算する": [
      "definite-properties-practice-linear-integral-1-v1", "definite-properties-practice-linear-integral-2-v1",
    ],
  },
  // グラフと軸の間の面積 / axis-one-sign
  {
    "軸より上にある長方形の高さを読む": ["area-with-axis-ready-axis-one-sign-1-v1"],
    "軸より下にある長方形の高さを読む": ["area-with-axis-ready-axis-one-sign-2-v1"],
    "指定区間で縦の長さを積分する": [
      "area-with-axis-guided-axis-one-sign-1-v1", "area-with-axis-practice-axis-one-sign-1-v1",
    ],
    "指定区間で軸から下の曲線を引いて積分する": [
      "area-with-axis-practice-axis-one-sign-2-v1", "area-with-axis-practice-axis-one-sign-4-v1",
    ],
    "交点を求めて軸より上の部分を積分する": ["area-with-axis-practice-axis-one-sign-3-v1"],
    "交点を求めて軸より下の部分の高さを積分する": ["area-with-axis-review-axis-one-sign-1-v1"],
  },
  // 章末確認：積分の考え / axis-one-sign
  {
    "交点を求めて軸より下の部分の高さを積分する": ["chapter-seven-check-practice-axis-one-sign-1-v1"],
    "交点を求めて軸より上の部分を積分する": ["chapter-seven-check-review-axis-one-sign-1-v1"],
  },
  // 章末確認：積分の考え / initial-value
  {
    "指示に沿って点の条件を使う": ["chapter-seven-check-guided-initial-value-1-v1"],
    "点の条件で積分定数を定める": [
      "chapter-seven-check-practice-initial-value-1-v1", "chapter-seven-check-review-initial-value-1-v1",
    ],
  },
  // 章末確認：積分の考え / reverse-bounds
  {
    "上下端を入れ替える": ["chapter-seven-check-practice-reverse-bounds-1-v1"],
    "上下端が等しい場合を説明する": ["chapter-seven-check-review-reverse-bounds-1-v1"],
  },
  // 章末確認：積分の考え / split-interval
  {
    "全体から一部分を引いて逆算する": ["chapter-seven-check-practice-split-interval-1-v1"],
    "区間をつないで和を求める": ["chapter-seven-check-review-split-interval-1-v1"],
  },
];
