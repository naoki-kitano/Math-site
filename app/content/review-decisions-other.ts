// Group together only questions that can check the same decision. See review-decisions.ts.
export const reviewGroups: readonly Record<string,string[]>[] = [
  // 数と計算の基礎の章末確認 / jr-order-powers-power
  {
    "二乗する範囲を変える": [
      "jr-numbers-check-jr-order-powers-power-2-v1", "jr-numbers-check-jr-order-powers-power-6-v1",
    ],
    "負号が二乗に含まれるか読む": [
      "jr-numbers-check-jr-order-powers-power-3-v1", "jr-numbers-check-jr-order-powers-power-4-v1",
      "jr-numbers-check-jr-order-powers-power-5-v1", "jr-numbers-check-jr-order-powers-power-7-v1",
    ],
  },
  // 数と計算の基礎の章末確認 / jr-ratio-percent-percent
  {
    "割引後から元の値段を逆算する": [
      "jr-numbers-check-jr-ratio-percent-percent-2-v1", "jr-numbers-check-jr-ratio-percent-percent-6-v1",
    ],
    "元の値段から支払額を求める": [
      "jr-numbers-check-jr-ratio-percent-percent-3-v1", "jr-numbers-check-jr-ratio-percent-percent-4-v1",
      "jr-numbers-check-jr-ratio-percent-percent-5-v1", "jr-numbers-check-jr-ratio-percent-percent-7-v1",
    ],
  },
  // 文字と式の基礎の章末確認 / jr-like-terms-distribute
  {
    "分配した式の正誤を説明する": [
      "jr-algebra-check-jr-like-terms-distribute-2-v1", "jr-algebra-check-jr-like-terms-distribute-6-v1",
    ],
    "各項に掛けて展開する": [
      "jr-algebra-check-jr-like-terms-distribute-3-v1", "jr-algebra-check-jr-like-terms-distribute-4-v1",
      "jr-algebra-check-jr-like-terms-distribute-5-v1", "jr-algebra-check-jr-like-terms-distribute-7-v1",
    ],
  },
  // 文字と式の基礎の章末確認 / jr-factorization-common
  {
    "因数を示して倍数だと説明する": [
      "jr-algebra-check-jr-factorization-common-2-v1", "jr-algebra-check-jr-factorization-common-6-v1",
    ],
    "共通因数でくくる": [
      "jr-algebra-check-jr-factorization-common-3-v1", "jr-algebra-check-jr-factorization-common-4-v1",
      "jr-algebra-check-jr-factorization-common-5-v1", "jr-algebra-check-jr-factorization-common-7-v1",
    ],
  },
  // 平方根と根号 / both
  {
    "正の数の平方根を挙げる": [
      "jr-square-roots-both-2-v1", "jr-square-roots-both-3-v1",
      "jr-square-roots-both-5-v1", "jr-square-roots-both-1-v1",
      "jr-square-roots-both-7-v1",
    ],
    "0の平方根が一つだけの理由を示す": [
      "jr-square-roots-both-4-v1", "jr-square-roots-both-6-v1",
    ],
  },
  // 方程式と平方根の基礎の章末確認 / jr-linear-equation-linear
  {
    "等式の変形を検証する": [
      "jr-equations-check-jr-linear-equation-linear-2-v1", "jr-equations-check-jr-linear-equation-linear-6-v1",
    ],
    "一次方程式を解く": [
      "jr-equations-check-jr-linear-equation-linear-3-v1", "jr-equations-check-jr-linear-equation-linear-4-v1",
      "jr-equations-check-jr-linear-equation-linear-5-v1", "jr-equations-check-jr-linear-equation-linear-7-v1",
      "jr-equations-check-guided-1-v1", "jr-equations-check-ready-1-v1",
    ],
  },
  // 方程式と平方根の基礎の章末確認 / jr-quadratic-equation-zero-product
  {
    "文字で割ると失う解を見抜く": [
      "jr-equations-check-jr-quadratic-equation-zero-product-2-v1", "jr-equations-check-jr-quadratic-equation-zero-product-6-v1",
    ],
    "積が0になる条件を使う": [
      "jr-equations-check-jr-quadratic-equation-zero-product-3-v1", "jr-equations-check-jr-quadratic-equation-zero-product-4-v1",
      "jr-equations-check-jr-quadratic-equation-zero-product-5-v1", "jr-equations-check-jr-quadratic-equation-zero-product-7-v1",
    ],
  },
  // 方程式と平方根の基礎の章末確認 / jr-square-roots-both
  {
    "正の数の平方根を挙げる": [
      "jr-equations-check-jr-square-roots-both-2-v1", "jr-equations-check-jr-square-roots-both-3-v1",
      "jr-equations-check-jr-square-roots-both-5-v1", "jr-equations-check-jr-square-roots-both-7-v1",
    ],
    "0の平方根が一つだけの理由を示す": [
      "jr-equations-check-jr-square-roots-both-4-v1", "jr-equations-check-jr-square-roots-both-6-v1",
    ],
  },
  // 比例と反比例 / direct
  {
    "比例と分かっているときに式を作る": [
      "jr-proportion-direct-1-v1", "jr-proportion-direct-2-v1",
      "jr-proportion-direct-3-v1", "jr-proportion-direct-5-v1",
      "jr-proportion-direct-7-v1",
    ],
    "比例か反比例かを先に判定する": [
      "jr-proportion-direct-4-v1", "jr-proportion-direct-6-v1",
    ],
  },
  // 比例と反比例 / inverse
  {
    "反比例と分かっているときに式を作る": [
      "jr-proportion-inverse-2-v1", "jr-proportion-inverse-3-v1",
      "jr-proportion-inverse-5-v1", "jr-proportion-inverse-1-v1",
      "jr-proportion-inverse-7-v1",
    ],
    "比例か反比例かを先に判定する": [
      "jr-proportion-inverse-4-v1", "jr-proportion-inverse-6-v1",
    ],
  },
  // 座標と関数の基礎の章末確認 / jr-proportion-direct
  {
    "増加量を比較する": [
      "jr-functions-check-jr-proportion-direct-2-v1", "jr-functions-check-jr-proportion-direct-6-v1",
    ],
    "比例と分かっているときに式を作る": [
      "jr-functions-check-jr-proportion-direct-3-v1", "jr-functions-check-jr-proportion-direct-5-v1",
      "jr-functions-check-jr-proportion-direct-7-v1",
    ],
    "比例か反比例かを先に判定する": ["jr-functions-check-jr-proportion-direct-4-v1"],
  },
  // 座標と関数の基礎の章末確認 / jr-quadratic-function-rate
  {
    "左右対称な点で変化の割合を説明する": [
      "jr-functions-check-jr-quadratic-function-rate-2-v1", "jr-functions-check-jr-quadratic-function-rate-6-v1",
    ],
    "変化の割合を計算する": [
      "jr-functions-check-jr-quadratic-function-rate-3-v1", "jr-functions-check-jr-quadratic-function-rate-4-v1",
      "jr-functions-check-jr-quadratic-function-rate-5-v1", "jr-functions-check-jr-quadratic-function-rate-7-v1",
    ],
  },
  // 座標と関数の基礎の章末確認 / jr-proportion-inverse
  {
    "反比例と分かっているときに式を作る": [
      "jr-functions-check-jr-proportion-inverse-2-v1", "jr-functions-check-jr-proportion-inverse-3-v1",
      "jr-functions-check-jr-proportion-inverse-5-v1", "jr-functions-check-jr-proportion-inverse-7-v1",
    ],
    "比例か反比例かを先に判定する": [
      "jr-functions-check-jr-proportion-inverse-4-v1", "jr-functions-check-jr-proportion-inverse-6-v1",
    ],
  },
  // 角と平行線の基本 / straight
  {
    "平角から引く": [
      "jr-angles-straight-1-v1", "jr-angles-straight-2-v1",
      "jr-angles-straight-3-v1", "jr-angles-straight-5-v1",
      "jr-angles-straight-7-v1",
    ],
    "平行線の同位角を見分ける": [
      "jr-angles-straight-4-v1", "jr-angles-straight-6-v1",
    ],
  },
  // 相似と長さ・面積の比 / area
  {
    "長さの比から大きい方の面積を求める": [
      "jr-similarity-area-2-v1", "jr-similarity-area-3-v1",
      "jr-similarity-area-5-v1", "jr-similarity-area-1-v1",
      "jr-similarity-area-7-v1",
    ],
    "大きい方の面積から逆算する": [
      "jr-similarity-area-4-v1", "jr-similarity-area-6-v1",
    ],
  },
  // 円周角と中心角 / inscribed
  {
    "中心角から円周角を求める": [
      "jr-circle-angles-inscribed-1-v1", "jr-circle-angles-inscribed-2-v1",
      "jr-circle-angles-inscribed-3-v1", "jr-circle-angles-inscribed-5-v1",
      "jr-circle-angles-inscribed-7-v1",
    ],
    "同じ弧を見る角を特定する": [
      "jr-circle-angles-inscribed-4-v1", "jr-circle-angles-inscribed-6-v1",
    ],
  },
  // 三平方の定理 / area-proof
  {
    "並べ替えで保たれる面積を使って証明する": [
      "jr-pythagoras-area-proof-1-v1", "jr-pythagoras-area-proof-4-v1",
    ],
    "外枠から三角形の面積を引く": [
      "jr-pythagoras-area-proof-2-v1", "jr-pythagoras-area-proof-3-v1",
    ],
  },
  // 面積・体積と高さ / area
  {
    "底辺と高さから面積を求める": [
      "jr-area-volume-area-1-v1", "jr-area-volume-area-2-v1",
      "jr-area-volume-area-3-v1", "jr-area-volume-area-5-v1",
      "jr-area-volume-area-7-v1",
    ],
    "図で高さを特定して面積を求める": [
      "jr-area-volume-area-4-v1", "jr-area-volume-area-6-v1",
    ],
  },
  // 図形の基礎の章末確認 / jr-angles-triangle
  {
    "合同の対応を使って角を求める": [
      "jr-geometry-check-jr-angles-triangle-2-v1", "jr-geometry-check-jr-angles-triangle-6-v1",
      "jr-geometry-check-guided-2-v1",
    ],
    "内角の和から残りの角を求める": [
      "jr-geometry-check-jr-angles-triangle-3-v1", "jr-geometry-check-jr-angles-triangle-4-v1",
      "jr-geometry-check-jr-angles-triangle-5-v1", "jr-geometry-check-jr-angles-triangle-7-v1",
      "jr-geometry-check-ready-2-v1",
    ],
  },
  // 図形の基礎の章末確認 / jr-area-volume-volume
  {
    "同じ体積にする高さを逆算する": [
      "jr-geometry-check-jr-area-volume-volume-2-v1", "jr-geometry-check-jr-area-volume-volume-6-v1",
    ],
    "角錐の体積を計算する": [
      "jr-geometry-check-jr-area-volume-volume-3-v1", "jr-geometry-check-jr-area-volume-volume-4-v1",
      "jr-geometry-check-jr-area-volume-volume-5-v1", "jr-geometry-check-jr-area-volume-volume-7-v1",
    ],
  },
  // 図形の基礎の章末確認 / jr-angles-straight
  {
    "平角から引く": [
      "jr-geometry-check-jr-angles-straight-2-v1", "jr-geometry-check-jr-angles-straight-3-v1",
      "jr-geometry-check-jr-angles-straight-5-v1", "jr-geometry-check-jr-angles-straight-7-v1",
      "jr-geometry-check-guided-1-v1", "jr-geometry-check-ready-1-v1",
    ],
    "平行線の同位角を見分ける": [
      "jr-geometry-check-jr-angles-straight-4-v1", "jr-geometry-check-jr-angles-straight-6-v1",
    ],
  },
  // 図形の基礎の章末確認 / jr-similarity-area
  {
    "長さの比から大きい方の面積を求める": [
      "jr-geometry-check-jr-similarity-area-2-v1", "jr-geometry-check-jr-similarity-area-3-v1",
      "jr-geometry-check-jr-similarity-area-5-v1", "jr-geometry-check-jr-similarity-area-7-v1",
    ],
    "大きい方の面積から逆算する": [
      "jr-geometry-check-jr-similarity-area-4-v1", "jr-geometry-check-jr-similarity-area-6-v1",
    ],
  },
  // 図形の基礎の章末確認 / jr-circle-angles-inscribed
  {
    "中心角から円周角を求める": [
      "jr-geometry-check-jr-circle-angles-inscribed-2-v1", "jr-geometry-check-jr-circle-angles-inscribed-3-v1",
      "jr-geometry-check-jr-circle-angles-inscribed-5-v1", "jr-geometry-check-jr-circle-angles-inscribed-7-v1",
    ],
    "同じ弧を見る角を特定する": [
      "jr-geometry-check-jr-circle-angles-inscribed-4-v1", "jr-geometry-check-jr-circle-angles-inscribed-6-v1",
    ],
  },
  // 図形の基礎の章末確認 / jr-pythagoras-area-proof
  {
    "外枠から三角形の面積を引く": [
      "jr-geometry-check-jr-pythagoras-area-proof-2-v1", "jr-geometry-check-jr-pythagoras-area-proof-3-v1",
    ],
    "並べ替えで保たれる面積を使って証明する": ["jr-geometry-check-jr-pythagoras-area-proof-4-v1"],
  },
  // 図形の基礎の章末確認 / jr-area-volume-area
  {
    "底辺と高さから面積を求める": [
      "jr-geometry-check-jr-area-volume-area-2-v1", "jr-geometry-check-jr-area-volume-area-3-v1",
      "jr-geometry-check-jr-area-volume-area-5-v1", "jr-geometry-check-jr-area-volume-area-7-v1",
    ],
    "図で高さを特定して面積を求める": [
      "jr-geometry-check-jr-area-volume-area-4-v1", "jr-geometry-check-jr-area-volume-area-6-v1",
    ],
  },
  // 平均値と中央値 / median
  {
    "中央値を計算する": [
      "jr-averages-median-2-v1", "jr-averages-median-3-v1",
      "jr-averages-median-5-v1", "jr-averages-median-1-v1",
      "jr-averages-median-7-v1",
    ],
    "一つの値の変更が平均と中央値に及ぼす影響を比べる": [
      "jr-averages-median-4-v1", "jr-averages-median-6-v1",
    ],
  },
  // 度数と四分位数 / relative
  {
    "一つの階級の相対度数を求める": [
      "jr-frequency-quartiles-relative-1-v1", "jr-frequency-quartiles-relative-2-v1",
      "jr-frequency-quartiles-relative-3-v1", "jr-frequency-quartiles-relative-5-v1",
      "jr-frequency-quartiles-relative-7-v1",
    ],
    "人数の異なる集団を相対度数で比べる": [
      "jr-frequency-quartiles-relative-4-v1", "jr-frequency-quartiles-relative-6-v1",
    ],
  },
  // 確率と同様に確からしい結果 / count
  {
    "玉の個数から確率を求める": [
      "jr-probability-count-1-v1", "jr-probability-count-2-v1",
      "jr-probability-count-3-v1", "jr-probability-count-5-v1",
      "jr-probability-count-7-v1",
    ],
    "何が同様に確からしいかを説明する": [
      "jr-probability-count-4-v1", "jr-probability-count-6-v1",
    ],
  },
  // データと確率の基礎の章末確認 / jr-frequency-quartiles-relative
  {
    "度数と相対度数で大小が逆転する二組を比べる": ["jr-data-check-jr-frequency-quartiles-relative-2-v1", "jr-data-check-jr-frequency-quartiles-relative-6-v1"],
    "度数が等しく総数が違う二組を比べる": ["jr-data-check-jr-frequency-quartiles-relative-4-v1"],
    "一つの階級の相対度数を求める": [
      "jr-data-check-jr-frequency-quartiles-relative-3-v1", "jr-data-check-jr-frequency-quartiles-relative-5-v1",
      "jr-data-check-jr-frequency-quartiles-relative-7-v1",
    ],
  },
  // データと確率の基礎の章末確認 / jr-probability-count
  {
    "二つの袋の確率を比べる": [
      "jr-data-check-jr-probability-count-2-v1", "jr-data-check-jr-probability-count-6-v1",
    ],
    "玉の個数から確率を求める": [
      "jr-data-check-jr-probability-count-3-v1", "jr-data-check-jr-probability-count-5-v1",
      "jr-data-check-jr-probability-count-7-v1",
    ],
    "何が同様に確からしいかを説明する": ["jr-data-check-jr-probability-count-4-v1"],
  },
  // なす角と垂直 / endpoint-angle
  {
    "内積の符号だけで鋭角・鈍角といえるか判定する": [
      "mc-vector-angle-endpoint-angle-2-v1", "mc-vector-angle-endpoint-angle-3-v1",
    ],
    "平行なベクトルのなす角を求める": [
      "mc-vector-angle-endpoint-angle-1-v1", "mc-vector-angle-endpoint-angle-4-v1",
      "mc-vector-angle-endpoint-angle-5-v1",
    ],
  },
  // 交点と線分上の条件 / intersection
  {
    "直線の交点を求める": [
      "mc-vector-intersection-intersection-1-v1", "mc-vector-intersection-intersection-4-v1",
      "mc-vector-intersection-intersection-5-v1", "mc-vector-intersection-intersection-7-v1",
    ],
    "交点が両線分に含まれるかも調べる": [
      "mc-vector-intersection-intersection-2-v1", "mc-vector-intersection-intersection-3-v1",
      "mc-vector-intersection-intersection-6-v1",
    ],
  },
  // 平面ベクトルの章末確認 / mc-vector-components-reverse
  {
    "始点と終点から向きを比べる": [
      "mc-vectors-check-mc-vector-components-reverse-2-v1", "mc-vectors-check-mc-vector-components-reverse-6-v1",
    ],
    "逆向きのベクトルの成分を求める": [
      "mc-vectors-check-mc-vector-components-reverse-7-v1", "mc-vectors-check-mc-vector-components-reverse-3-v1",
      "mc-vectors-check-mc-vector-components-reverse-4-v1", "mc-vectors-check-mc-vector-components-reverse-5-v1",
      "mc-vectors-check-ready-2-v1",
    ],
    "平行と垂直を区別する": ["mc-vectors-check-guided-2-v1"],
  },
  // 平面ベクトルの章末確認 / mc-vector-dot-components
  {
    "垂直条件から成分を逆算する": [
      "mc-vectors-check-mc-vector-dot-components-2-v1", "mc-vectors-check-mc-vector-dot-components-6-v1",
    ],
    "成分から内積を計算する": [
      "mc-vectors-check-mc-vector-dot-components-3-v1", "mc-vectors-check-mc-vector-dot-components-7-v1",
      "mc-vectors-check-mc-vector-dot-components-4-v1", "mc-vectors-check-mc-vector-dot-components-5-v1",
    ],
  },
  // 平面ベクトルの章末確認 / mc-vector-division-internal
  {
    "座標から内分比を求める": [
      "mc-vectors-check-mc-vector-division-internal-2-v1", "mc-vectors-check-mc-vector-division-internal-6-v1",
    ],
    "内分比から座標を求める": [
      "mc-vectors-check-mc-vector-division-internal-3-v1", "mc-vectors-check-mc-vector-division-internal-7-v1",
      "mc-vectors-check-mc-vector-division-internal-4-v1", "mc-vectors-check-mc-vector-division-internal-5-v1",
    ],
  },
  // 平面ベクトルの章末確認 / mc-vector-intersection-intersection
  {
    "交点が両線分に含まれるかも調べる": [
      "mc-vectors-check-mc-vector-intersection-intersection-2-v1", "mc-vectors-check-mc-vector-intersection-intersection-3-v1",
      "mc-vectors-check-mc-vector-intersection-intersection-6-v1",
    ],
    "直線の交点を求める": [
      "mc-vectors-check-mc-vector-intersection-intersection-4-v1", "mc-vectors-check-mc-vector-intersection-intersection-7-v1",
      "mc-vectors-check-mc-vector-intersection-intersection-5-v1",
    ],
  },
  // 平面ベクトルの章末確認 / mc-vector-angle-endpoint-angle
  {
    "内積の符号だけで鋭角・鈍角といえるか判定する": [
      "mc-vectors-check-mc-vector-angle-endpoint-angle-2-v1", "mc-vectors-check-mc-vector-angle-endpoint-angle-3-v1",
    ],
    "平行なベクトルのなす角を求める": [
      "mc-vectors-check-mc-vector-angle-endpoint-angle-4-v1", "mc-vectors-check-mc-vector-angle-endpoint-angle-5-v1",
    ],
  },
  // 空間ベクトルの章末確認 / mc-space-coordinates-projection
  {
    "垂線の足と距離から平面の両側に点を復元する": ["mc-space-check-mc-space-coordinates-projection-2-v1"],
    "平面の指定された側に点を復元する": ["mc-space-check-mc-space-coordinates-projection-6-v1"],
    "点から垂線の足と距離を求める": [
      "mc-space-check-mc-space-coordinates-projection-7-v1", "mc-space-check-mc-space-coordinates-projection-3-v1",
      "mc-space-check-mc-space-coordinates-projection-4-v1", "mc-space-check-mc-space-coordinates-projection-5-v1",
      "mc-space-check-guided-1-v1", "mc-space-check-ready-1-v1",
    ],
  },
  // 複素数の極形式 / argument-condition
  {
    "範囲の指定がない偏角の同値性を調べる": [
      "mc-complex-polar-argument-condition-2-v1", "mc-complex-polar-argument-condition-1-v1",
      "mc-complex-polar-argument-condition-4-v1",
    ],
    "指定範囲に偏角を収める": [
      "mc-complex-polar-argument-condition-3-v1", "mc-complex-polar-argument-condition-5-v1",
    ],
  },
  // 複素数平面の章末確認 / mc-complex-point-point
  {
    "絶対値と象限から成分を決める": [
      "mc-complex-check-mc-complex-point-point-2-v1", "mc-complex-check-mc-complex-point-point-6-v1",
    ],
    "複素数から座標と絶対値を求める": [
      "mc-complex-check-mc-complex-point-point-7-v1", "mc-complex-check-mc-complex-point-point-3-v1",
      "mc-complex-check-mc-complex-point-point-4-v1", "mc-complex-check-mc-complex-point-point-5-v1",
      "mc-complex-check-guided-1-v1", "mc-complex-check-ready-1-v1",
    ],
  },
  // 複素数平面の章末確認 / mc-complex-polar-quadrant
  {
    "象限に合う偏角かを検証する": [
      "mc-complex-check-mc-complex-polar-quadrant-2-v1", "mc-complex-check-mc-complex-polar-quadrant-6-v1",
    ],
    "極形式に直す": [
      "mc-complex-check-mc-complex-polar-quadrant-7-v1", "mc-complex-check-mc-complex-polar-quadrant-3-v1",
      "mc-complex-check-mc-complex-polar-quadrant-4-v1", "mc-complex-check-mc-complex-polar-quadrant-5-v1",
    ],
  },
  // 複素数平面の章末確認 / mc-complex-polar-argument-condition
  {
    "範囲の指定がない偏角の同値性を調べる": [
      "mc-complex-check-mc-complex-polar-argument-condition-2-v1", "mc-complex-check-mc-complex-polar-argument-condition-4-v1",
    ],
    "指定範囲に偏角を収める": [
      "mc-complex-check-mc-complex-polar-argument-condition-5-v1", "mc-complex-check-mc-complex-polar-argument-condition-3-v1",
    ],
  },
  // 二次曲線の章末確認 / mc-parabola-horizontal
  {
    "焦点と準線から放物線の式を作る": [
      "mc-conics-check-mc-parabola-horizontal-2-v1", "mc-conics-check-mc-parabola-horizontal-6-v1",
    ],
    "放物線の式から焦点と準線を読む": [
      "mc-conics-check-mc-parabola-horizontal-7-v1", "mc-conics-check-mc-parabola-horizontal-3-v1",
      "mc-conics-check-mc-parabola-horizontal-4-v1", "mc-conics-check-mc-parabola-horizontal-5-v1",
      "mc-conics-check-guided-1-v1", "mc-conics-check-ready-1-v1",
    ],
  },
  // 二次曲線の章末確認 / mc-conic-shift-parabola
  {
    "移動後の式と焦点を求める": [
      "mc-conics-check-mc-conic-shift-parabola-2-v1", "mc-conics-check-mc-conic-shift-parabola-6-v1",
    ],
    "式から頂点・焦点・準線を読む": [
      "mc-conics-check-mc-conic-shift-parabola-3-v1", "mc-conics-check-mc-conic-shift-parabola-7-v1",
      "mc-conics-check-mc-conic-shift-parabola-4-v1", "mc-conics-check-mc-conic-shift-parabola-5-v1",
    ],
  },
  // 媒介変数の消去と範囲 / line
  {
    "一次式から消去し直線全体を得る": [
      "mc-parametric-elimination-line-1-v1", "mc-parametric-elimination-line-2-v1",
      "mc-parametric-elimination-line-3-v1", "mc-parametric-elimination-line-6-v1",
      "mc-parametric-elimination-line-7-v1",
    ],
    "示された範囲が必要十分か確かめる": [
      "mc-parametric-elimination-line-4-v1", "mc-parametric-elimination-line-5-v1",
    ],
  },
  // 媒介変数の消去と範囲 / range
  {
    "片側の条件を消去後も残す": [
      "mc-parametric-elimination-range-1-v1", "mc-parametric-elimination-range-2-v1",
      "mc-parametric-elimination-range-3-v1", "mc-parametric-elimination-range-6-v1",
      "mc-parametric-elimination-range-7-v1",
    ],
    "減少する座標に合わせて不等号を反転する": [
      "mc-parametric-elimination-range-4-v1", "mc-parametric-elimination-range-5-v1",
    ],
  },
  // 媒介変数と極座標の章末確認 / mc-parametric-elimination-line
  {
    "一次式から消去し直線全体を得る": [
      "mc-curves-check-mc-parametric-elimination-line-2-v1", "mc-curves-check-mc-parametric-elimination-line-3-v1",
      "mc-curves-check-mc-parametric-elimination-line-6-v1", "mc-curves-check-mc-parametric-elimination-line-7-v1",
      "mc-curves-check-ready-1-v1", "mc-curves-check-guided-1-v1",
    ],
    "示された範囲が必要十分か確かめる": [
      "mc-curves-check-mc-parametric-elimination-line-4-v1", "mc-curves-check-mc-parametric-elimination-line-5-v1",
    ],
  },
  // 媒介変数と極座標の章末確認 / mc-parametric-elimination-range
  {
    "片側の条件を消去後も残す": [
      "mc-curves-check-mc-parametric-elimination-range-3-v1", "mc-curves-check-mc-parametric-elimination-range-7-v1",
      "mc-curves-check-ready-2-v1", "mc-curves-check-guided-2-v1",
    ],
    "減少する座標に合わせて不等号を反転する": [
      "mc-curves-check-mc-parametric-elimination-range-4-v1", "mc-curves-check-mc-parametric-elimination-range-5-v1",
    ],
    "有限区間から両端の点とその開閉を求める": [
      "mc-curves-check-mc-parametric-elimination-range-2-v1", "mc-curves-check-mc-parametric-elimination-range-6-v1",
    ],
  },
  // 数学的な表現の工夫の章末確認 / mc-data-representation-pareto
  {
    "累積比率が指定の値に達する項目を探す": [
      "mc-representation-check-mc-data-representation-pareto-2-v1", "mc-representation-check-mc-data-representation-pareto-6-v1",
    ],
    "指定された項目までの累積比率を求める": [
      "mc-representation-check-mc-data-representation-pareto-7-v1", "mc-representation-check-mc-data-representation-pareto-3-v1",
      "mc-representation-check-mc-data-representation-pareto-4-v1", "mc-representation-check-mc-data-representation-pareto-5-v1",
      "mc-representation-check-guided-1-v1", "mc-representation-check-ready-1-v1",
    ],
  },
  // 数学的な表現の工夫の章末確認 / mc-matrix-table-read
  {
    "同じ品目の販売数を店舗間で比べる": [
      "mc-representation-check-mc-matrix-table-read-2-v1", "mc-representation-check-mc-matrix-table-read-6-v1",
    ],
    "行列の成分を読んで店舗の合計を求める": [
      "mc-representation-check-mc-matrix-table-read-3-v1", "mc-representation-check-mc-matrix-table-read-7-v1",
      "mc-representation-check-mc-matrix-table-read-4-v1", "mc-representation-check-mc-matrix-table-read-5-v1",
    ],
  },
  // 項と添字 / next
  {
    "添字に従って項を求める": [
      "mb-sequence-terms-next-2-v1", "mb-sequence-terms-next-4-v1",
      "mb-sequence-terms-next-5-v1", "mb-sequence-terms-next-1-v1",
      "mb-sequence-terms-next-7-v1",
    ],
    "番号を増やすことと値に足すことを区別する": [
      "mb-sequence-terms-next-3-v1", "mb-sequence-terms-next-6-v1",
    ],
  },
  // 数列と和の章末確認 / mb-sequence-terms-term
  {
    "番号から求めた項と値から探した項を区別する": ["mb-sequences-check-mb-sequence-terms-term-2-v1"],
    "番号と値の一致を確かめる": ["mb-sequences-check-mb-sequence-terms-term-6-v1"],
    "添字に従って項を求める": [
      "mb-sequences-check-mb-sequence-terms-term-3-v1", "mb-sequences-check-mb-sequence-terms-term-7-v1",
      "mb-sequences-check-guided-1-v1", "mb-sequences-check-ready-1-v1",
    ],
  },
  // 漸化式と数学的帰納法の章末確認 / mb-recurrence-add
  {
    "途中の項から初項に戻る": [
      "mb-recurrence-check-mb-recurrence-add-2-v1", "mb-recurrence-check-mb-recurrence-add-6-v1",
    ],
    "初項から順に項を作る": [
      "mb-recurrence-check-mb-recurrence-add-3-v1", "mb-recurrence-check-mb-recurrence-add-7-v1",
      "mb-recurrence-check-guided-1-v1", "mb-recurrence-check-ready-1-v1",
    ],
  },
  // 二項分布 / exact
  {
    "全試行で表が出る確率を求める": ["mb-binomial-distribution-exact-1-v1"],
    "並び方を数えて確率を求める": [
      "mb-binomial-distribution-exact-2-v1", "mb-binomial-distribution-exact-3-v1",
      "mb-binomial-distribution-exact-4-v1", "mb-binomial-distribution-exact-5-v1",
      "mb-binomial-distribution-exact-6-v1", "mb-binomial-distribution-exact-7-v1",
    ],
  },
  // 分布を選ぶ条件 / normal
  {
    "二項分布に正規近似が使えるか調べる": [
      "mb-distribution-conditions-normal-2-v1", "mb-distribution-conditions-normal-3-v1",
      "mb-distribution-conditions-normal-4-v1", "mb-distribution-conditions-normal-1-v1",
    ],
    "標本平均が正規分布に従う条件を見分ける": [
      "mb-distribution-conditions-normal-5-v1", "mb-distribution-conditions-normal-6-v1",
      "mb-distribution-conditions-normal-7-v1",
    ],
  },
  // 確率分布の章末確認 / mb-random-variable-point
  {
    "同じ値になる結果の確率を集める": [
      "mb-distributions-check-mb-random-variable-point-2-v1", "mb-distributions-check-mb-random-variable-point-6-v1",
    ],
    "確率分布から確率を読む": [
      "mb-distributions-check-mb-random-variable-point-3-v1", "mb-distributions-check-mb-random-variable-point-7-v1",
      "mb-distributions-check-guided-1-v1", "mb-distributions-check-ready-1-v1",
    ],
  },
  // 確率分布の章末確認 / mb-expectation-mean
  {
    "代金を含めて損益の期待値を求める": [
      "mb-distributions-check-mb-expectation-mean-2-v1", "mb-distributions-check-mb-expectation-mean-6-v1",
    ],
    "分布から期待値を求める": [
      "mb-distributions-check-mb-expectation-mean-3-v1", "mb-distributions-check-mb-expectation-mean-7-v1",
    ],
  },
  // 確率分布の章末確認 / mb-distribution-conditions-normal
  {
    "二項分布に正規近似が使えるか調べる": [
      "mb-distributions-check-mb-distribution-conditions-normal-1-v1", "mb-distributions-check-mb-distribution-conditions-normal-2-v1",
      "mb-distributions-check-mb-distribution-conditions-normal-3-v1", "mb-distributions-check-mb-distribution-conditions-normal-4-v1",
    ],
    "標本平均が正規分布に従う条件を見分ける": [
      "mb-distributions-check-mb-distribution-conditions-normal-5-v1", "mb-distributions-check-mb-distribution-conditions-normal-6-v1",
      "mb-distributions-check-mb-distribution-conditions-normal-7-v1",
    ],
  },
  // 推定・検定の結論の読み方 / interval-target
  {
    "母数の区間と個人の値を区別する": [
      "mb-inference-meaning-interval-1-v1", "mb-inference-meaning-interval-target-new-2-v1",
      "mb-inference-meaning-interval-target-new-3-v1",
    ],
    "区間から一点に確定できるか考える": [
      "mb-inference-meaning-interval-6-v1", "mb-inference-meaning-interval-target-new-1-v1",
    ],
  },
  // 統計的な推測の章末確認 / mb-sampling-bias
  {
    "単純無作為抽出か判定する": [
      "mb-inference-check-mb-sampling-bias-2-v1", "mb-inference-check-mb-sampling-bias-3-v1",
      "mb-inference-check-mb-sampling-bias-6-v1",
    ],
    "全体を調べる方法としての妥当性を考える": [
      "mb-inference-check-mb-sampling-bias-7-v1", "mb-inference-check-guided-2-v1",
      "mb-inference-check-ready-2-v1",
    ],
  },
  // 統計的な推測の章末確認 / mb-mean-interval-known
  {
    "母分散を標準偏差に直して区間を作る": [
      "mb-inference-check-mb-mean-interval-known-2-v1", "mb-inference-check-mb-mean-interval-known-6-v1",
    ],
    "既知の母標準偏差から区間を作る": [
      "mb-inference-check-mb-mean-interval-known-3-v1", "mb-inference-check-mb-mean-interval-known-7-v1",
    ],
  },
  // 統計的な推測の章末確認 / mb-inference-meaning-interval-target
  {
    "母数の区間と個人の値を区別する": [
      "mb-inference-check-mb-inference-meaning-interval-1-v1", "mb-inference-check-mb-inference-meaning-interval-target-new-2-v1",
      "mb-inference-check-mb-inference-meaning-interval-target-new-3-v1",
    ],
    "区間から一点に確定できるか考える": [
      "mb-inference-check-mb-inference-meaning-interval-6-v1", "mb-inference-check-mb-inference-meaning-interval-target-new-1-v1",
    ],
  },
  // データを一次関数で近似する / slope
  {
    "座標から傾きを求める": [
      "mb-data-function-slope-1-v1", "mb-data-function-slope-2-v1",
      "mb-data-function-slope-3-v1", "mb-data-function-slope-4-v1",
      "mb-data-function-slope-7-v1",
    ],
    "二時点の水量から変化率を読み取る": [
      "mb-data-function-slope-5-v1", "mb-data-function-slope-6-v1",
    ],
  },
  // データを一次関数で近似する / predict
  {
    "座標から一次関数を作って予測する": [
      "mb-data-function-predict-2-v1", "mb-data-function-predict-3-v1",
      "mb-data-function-predict-4-v1", "mb-data-function-predict-1-v1",
      "mb-data-function-predict-7-v1",
    ],
    "時間と水量の関係を式にして予測する": [
      "mb-data-function-predict-5-v1", "mb-data-function-predict-6-v1",
    ],
  },
  // 残差と予測の限界 / limits
  {
    "観測範囲内の予測にも誤差を見込む": ["mb-residuals-limits-2-v1"],
    "直線が点の並びに合うか調べる": ["mb-residuals-limits-3-v1"],
    "外れ値の取捨を判断する": ["mb-residuals-limits-4-v1"],
    "単位を変換して予測式を書き直す": ["mb-residuals-limits-5-v1"],
    "相関と因果を区別する": ["mb-residuals-limits-1-v1"],
    "未使用のデータで予測を確かめる": ["mb-residuals-limits-6-v1"],
    "二つのモデルを同じ条件で比べる": ["mb-residuals-limits-7-v1"],
  },
  // 調査とシミュレーション / design
  {
    "独立な試行を設計する": ["mb-survey-simulation-design-2-v1"],
    "誘導的な質問を見抜く": ["mb-survey-simulation-design-3-v1"],
    "実験を再現できる記録を残す": ["mb-survey-simulation-design-4-v1"],
    "必要な個人情報の範囲を考える": ["mb-survey-simulation-design-5-v1"],
    "条件の異なる回答を分ける": ["mb-survey-simulation-design-1-v1"],
    "シミュレーションと現実を区別する": ["mb-survey-simulation-design-6-v1"],
    "結果を伝えるための調査条件を示す": ["mb-survey-simulation-design-7-v1"],
  },
  // 数学と社会生活の章末確認 / mb-compound-growth-simple
  {
    "単利の一年分と累計を区別する": [
      "mb-society-check-mb-compound-growth-simple-2-v1", "mb-society-check-mb-compound-growth-simple-6-v1",
    ],
    "単利で年末の残高を求める": [
      "mb-society-check-mb-compound-growth-simple-3-v1", "mb-society-check-mb-compound-growth-simple-7-v1",
      "mb-society-check-guided-1-v1", "mb-society-check-ready-1-v1",
    ],
  },
  // 数学と社会生活の章末確認 / mb-data-function-slope
  {
    "時間と距離から変化率を読み取る": [
      "mb-society-check-mb-data-function-slope-2-v1", "mb-society-check-mb-data-function-slope-6-v1",
    ],
    "座標から傾きを求める": [
      "mb-society-check-mb-data-function-slope-3-v1", "mb-society-check-mb-data-function-slope-7-v1",
    ],
  },
  // 数学と社会生活の章末確認 / mb-data-function-predict
  {
    "座標から一次関数を作って予測する": [
      "mb-society-check-mb-data-function-predict-2-v1", "mb-society-check-mb-data-function-predict-3-v1",
      "mb-society-check-mb-data-function-predict-7-v1",
    ],
    "時間と水量の関係を式にして予測する": ["mb-society-check-mb-data-function-predict-6-v1"],
  },
  // 数学と社会生活の章末確認 / mb-residuals-limits
  {
    "観測範囲内の予測にも誤差を見込む": ["mb-society-check-mb-residuals-limits-2-v1"],
    "直線が点の並びに合うか調べる": ["mb-society-check-mb-residuals-limits-3-v1"],
    "未使用のデータで予測を確かめる": ["mb-society-check-mb-residuals-limits-6-v1"],
    "二つのモデルを同じ条件で比べる": ["mb-society-check-mb-residuals-limits-7-v1"],
  },
  // 数学と社会生活の章末確認 / mb-survey-simulation-design
  {
    "独立な試行を設計する": ["mb-society-check-mb-survey-simulation-design-2-v1"],
    "誘導的な質問を見抜く": ["mb-society-check-mb-survey-simulation-design-3-v1"],
    "調べる事象に合わせて試行を区切る": ["mb-society-check-mb-survey-simulation-design-6-v1"],
    "結果を伝えるための調査条件を示す": ["mb-society-check-mb-survey-simulation-design-7-v1"],
  },
  // 場合の数の章末確認 / ma-circular-permutation-circle
  {
    "回転や反転の数え方を検証する": [
      "ma-counting-check-ma-circular-permutation-circle-1-v1", "ma-counting-check-ma-circular-permutation-circle-4-v1",
    ],
    "回転で一致する分を除いて数える": [
      "ma-counting-check-ma-circular-permutation-circle-2-v1", "ma-counting-check-ma-circular-permutation-circle-3-v1",
    ],
  },
  // 場合の数の章末確認 / ma-order-or-selection-arrange-method
  {
    "選び方と並べ方の換算を検証する": [
      "ma-counting-check-ma-order-or-selection-arrange-method-1-v1", "ma-counting-check-ma-order-or-selection-arrange-method-4-v1",
    ],
    "順序を区別して並べる": [
      "ma-counting-check-ma-order-or-selection-arrange-method-2-v1", "ma-counting-check-ma-order-or-selection-arrange-method-3-v1",
    ],
  },
  // 反復試行 / binomial-probability
  {
    "成功する位置を選んで確率を求める": [
      "ma-repeated-trials-binomial-probability-1-v1", "ma-repeated-trials-binomial-probability-2-v1",
      "ma-repeated-trials-binomial-probability-3-v1", "ma-repeated-trials-binomial-probability-6-v1",
    ],
    "成功する位置が一通りの場合を計算する": [
      "ma-repeated-trials-binomial-probability-4-v1", "ma-repeated-trials-binomial-probability-5-v1",
      "ma-repeated-trials-binomial-probability-7-v1", "ma-repeated-trials-binomial-probability-8-v1",
    ],
  },
  // 確率の章末確認 / ma-repeated-trials-binomial-probability
  {
    "成功する位置を選んで確率を求める": [
      "ma-probability-check-ma-repeated-trials-binomial-probability-2-v1", "ma-probability-check-ma-repeated-trials-binomial-probability-6-v1",
    ],
    "成功する位置が一通りの場合を計算する": [
      "ma-probability-check-ma-repeated-trials-binomial-probability-4-v1", "ma-probability-check-ma-repeated-trials-binomial-probability-5-v1",
      "ma-probability-check-ma-repeated-trials-binomial-probability-7-v1", "ma-probability-check-ma-repeated-trials-binomial-probability-8-v1",
    ],
  },
  // 確率の章末確認 / ma-expected-profit-net-profit
  {
    "利益の期待値を計算する": [
      "ma-probability-check-ma-expected-profit-net-profit-1-v1", "ma-probability-check-ma-expected-profit-net-profit-7-v1",
    ],
    "期待値と実際の損益を区別する": [
      "ma-probability-check-ma-expected-profit-net-profit-3-v1", "ma-probability-check-ma-expected-profit-net-profit-4-v1",
      "ma-probability-check-ma-expected-profit-net-profit-8-v1",
    ],
  },
  // ma-repeated-trials-binomial-condition
  {
    "一つの袋で最初の色の影響を調べる": [
      "ma-repeated-trials-binomial-condition-1-v1", "ma-repeated-trials-binomial-condition-3-v1",
      "ma-repeated-trials-binomial-condition-6-v1", "ma-repeated-trials-binomial-condition-8-v1",
    ],
    "独立な二つの袋の成功確率を比べる": [
      "ma-repeated-trials-binomial-condition-2-v1", "ma-repeated-trials-binomial-condition-4-v1",
      "ma-repeated-trials-binomial-condition-5-v1", "ma-repeated-trials-binomial-condition-7-v1",
    ],
  },
  // ma-probability-check-ma-repeated-trials-binomial-condition
  {
    "一つの袋で最初の色の影響を調べる": [
      "ma-probability-check-ma-repeated-trials-binomial-condition-3-v1", "ma-probability-check-ma-repeated-trials-binomial-condition-8-v1",
    ],
    "独立な二つの袋の成功確率を比べる": [
      "ma-probability-check-ma-repeated-trials-binomial-condition-2-v1", "ma-probability-check-ma-repeated-trials-binomial-condition-7-v1",
    ],
  },
  // ma-figure-angles-crossing-angles
  {
    "対頂角と隣の角の大きさを求める": [
      "ma-figure-angles-crossing-angles-1-v1", "ma-figure-angles-crossing-angles-4-v1",
      "ma-figure-angles-crossing-angles-6-v1", "ma-figure-angles-crossing-angles-7-v1",
      "ma-figure-angles-crossing-angles-8-v1",
    ],
    "二角の大きさから位置が決まるか調べる": [
      "ma-figure-angles-crossing-angles-2-v1", "ma-figure-angles-crossing-angles-3-v1",
      "ma-figure-angles-crossing-angles-5-v1",
    ],
  },
  // Chapter warm-up 2 needs another calculation at #7. Old records
  // for #8 used an exact copy and cannot be counted as fresh evidence.
  {
    "対頂角と隣の角の大きさを求める": [
      "ma-plane-geometry-check-ma-figure-angles-crossing-angles-7-v1", "ma-plane-geometry-check-ma-figure-angles-crossing-angles-8-v1",
      "ma-plane-geometry-check-ready-2-v1", "ma-plane-geometry-check-guided-2-v1",
    ],
    "二角の大きさから位置が決まるか調べる": [
      "ma-plane-geometry-check-ma-figure-angles-crossing-angles-2-v1", "ma-plane-geometry-check-ma-figure-angles-crossing-angles-3-v1",
    ],
  },
  // ma-figure-angles-parallel-condition
  {
    "平行から同位角を求める": [
      "ma-figure-angles-parallel-condition-3-v1", "ma-figure-angles-parallel-condition-4-v1",
      "ma-figure-angles-parallel-condition-6-v1", "ma-figure-angles-parallel-condition-8-v1",
    ],
    "異なる同位角の例で判断する": [
      "ma-figure-angles-parallel-condition-1-v1", "ma-figure-angles-parallel-condition-2-v1",
      "ma-figure-angles-parallel-condition-5-v1", "ma-figure-angles-parallel-condition-7-v1",
    ],
  },
  // ma-plane-geometry-check-ma-figure-angles-parallel-condition
  {
    "平行から同位角を求める": [
      "ma-plane-geometry-check-ma-figure-angles-parallel-condition-3-v1", "ma-plane-geometry-check-ma-figure-angles-parallel-condition-8-v1",
    ],
    "異なる同位角の例で判断する": [
      "ma-plane-geometry-check-ma-figure-angles-parallel-condition-2-v1", "ma-plane-geometry-check-ma-figure-angles-parallel-condition-7-v1",
    ],
  },
  // ma-parallel-ratios-part-whole
  {
    "平行から部分と全体の比を求める": [
      "ma-parallel-ratios-part-whole-1-v1", "ma-parallel-ratios-part-whole-3-v1",
      "ma-parallel-ratios-part-whole-4-v1", "ma-parallel-ratios-part-whole-6-v1",
      "ma-parallel-ratios-part-whole-7-v1",
    ],
    "点を動かして同じ比になるか比べる": [
      "ma-parallel-ratios-part-whole-2-v1", "ma-parallel-ratios-part-whole-5-v1",
      "ma-parallel-ratios-part-whole-8-v1",
    ],
  },
  // ma-plane-geometry-check-ma-parallel-ratios-part-whole
  {
    "平行から部分と全体の比を求める": [
      "ma-plane-geometry-check-ma-parallel-ratios-part-whole-3-v1", "ma-plane-geometry-check-ma-parallel-ratios-part-whole-7-v1",
    ],
    "点を動かして同じ比になるか比べる": [
      "ma-plane-geometry-check-ma-parallel-ratios-part-whole-2-v1", "ma-plane-geometry-check-ma-parallel-ratios-part-whole-8-v1",
    ],
  },
  // ma-cyclic-quadrilateral-cyclic-judgment
  {
    "対角の和から内接を判定する": [
      "ma-cyclic-quadrilateral-cyclic-judgment-1-v1", "ma-cyclic-quadrilateral-cyclic-judgment-2-v1",
      "ma-cyclic-quadrilateral-cyclic-judgment-4-v1", "ma-cyclic-quadrilateral-cyclic-judgment-5-v1",
      "ma-cyclic-quadrilateral-cyclic-judgment-6-v1", "ma-cyclic-quadrilateral-cyclic-judgment-8-v1",
    ],
    "隣り合う角の和だけで内接を結論できるか考える": [
      "ma-cyclic-quadrilateral-cyclic-judgment-3-v1", "ma-cyclic-quadrilateral-cyclic-judgment-7-v1",
    ],
  },
  // ma-plane-geometry-check-ma-cyclic-quadrilateral-cyclic-judgment
  {
    "対角の和から内接を判定する": [
      "ma-plane-geometry-check-ma-cyclic-quadrilateral-cyclic-judgment-2-v1", "ma-plane-geometry-check-ma-cyclic-quadrilateral-cyclic-judgment-8-v1",
    ],
    "隣り合う角の和だけで内接を結論できるか考える": [
      "ma-plane-geometry-check-ma-cyclic-quadrilateral-cyclic-judgment-3-v1", "ma-plane-geometry-check-ma-cyclic-quadrilateral-cyclic-judgment-7-v1",
    ],
  },
  // ma-circle-tangent-equal-tangents
  {
    "一方の接線の長さから他方を求める": [
      "ma-circle-tangent-equal-tangents-1-v1", "ma-circle-tangent-equal-tangents-4-v1",
    ],
    "二接線の和から一本の長さを求める": [
      "ma-circle-tangent-equal-tangents-2-v1", "ma-circle-tangent-equal-tangents-6-v1",
      "ma-circle-tangent-equal-tangents-7-v1",
    ],
    "異なる外点からの接線を比べる": [
      "ma-circle-tangent-equal-tangents-3-v1", "ma-circle-tangent-equal-tangents-5-v1",
      "ma-circle-tangent-equal-tangents-8-v1",
    ],
  },
  // ma-plane-geometry-check-ma-circle-tangent-equal-tangents
  {
    "二接線の和から一本の長さを求める": [
      "ma-plane-geometry-check-ma-circle-tangent-equal-tangents-2-v1", "ma-plane-geometry-check-ma-circle-tangent-equal-tangents-7-v1",
    ],
    "異なる外点からの接線を比べる": [
      "ma-plane-geometry-check-ma-circle-tangent-equal-tangents-3-v1", "ma-plane-geometry-check-ma-circle-tangent-equal-tangents-8-v1",
    ],
  },
  // ma-congruence-similarity-congruence-condition
  {
    "二辺とその間の角で合同がいえるか調べる": [
      "ma-congruence-similarity-congruence-condition-1-v1", "ma-congruence-similarity-congruence-condition-5-v1",
    ],
    "二辺に共通する頂点から間の角を特定する": [
      "ma-congruence-similarity-congruence-condition-2-v1", "ma-congruence-similarity-congruence-condition-3-v1",
      "ma-congruence-similarity-congruence-condition-4-v1", "ma-congruence-similarity-congruence-condition-6-v1",
      "ma-congruence-similarity-congruence-condition-7-v1", "ma-congruence-similarity-congruence-condition-8-v1",
    ],
  },
  // 平面図形の性質の章末確認 / ma-area-ratios-squared-ratio
  {
    "面積の和を比で分ける": [
      "ma-plane-geometry-check-ma-area-ratios-squared-ratio-2-v1", "ma-plane-geometry-check-ma-area-ratios-squared-ratio-7-v1",
    ],
    "相似比から面積比を求める": [
      "ma-plane-geometry-check-ma-area-ratios-squared-ratio-3-v1", "ma-plane-geometry-check-ma-area-ratios-squared-ratio-8-v1",
    ],
  },
  // 平面図形の性質の章末確認 / ma-common-tangents-external-common
  {
    "外共通接線と内共通接線の接点間を比べる": [
      "ma-plane-geometry-check-ma-common-tangents-external-common-2-v1", "ma-plane-geometry-check-ma-common-tangents-external-common-7-v1",
    ],
    "外共通接線の接点間の長さを求める": [
      "ma-plane-geometry-check-ma-common-tangents-external-common-3-v1", "ma-plane-geometry-check-ma-common-tangents-external-common-8-v1",
    ],
  },
  // 作図と空間図形の章末確認 / ma-construction-division-construct-ratio
  {
    "内分点を作る手順の妥当性を判定する": [
      "ma-space-construction-check-ma-construction-division-construct-ratio-2-v1", "ma-space-construction-check-ma-construction-division-construct-ratio-7-v1",
    ],
    "内分点を作図する": [
      "ma-space-construction-check-ma-construction-division-construct-ratio-3-v1", "ma-space-construction-check-ma-construction-division-construct-ratio-8-v1",
    ],
  },
  // 直線と平面の位置関係 / line-plane
  {
    "交わる二直線との垂直から面との垂直を示す": [
      "ma-space-lines-planes-line-plane-1-v1", "ma-space-lines-planes-line-plane-2-v1",
      "ma-space-lines-planes-line-plane-7-v1",
    ],
    "面と共有点をもたない直線を判定する": [
      "ma-space-lines-planes-line-plane-3-v1", "ma-space-lines-planes-line-plane-4-v1",
    ],
    "直線全体が面に含まれることを示す": [
      "ma-space-lines-planes-line-plane-5-v1", "ma-space-lines-planes-line-plane-8-v1",
    ],
    "一点で交わり、垂直ではないことを示す": ["ma-space-lines-planes-line-plane-6-v1"],
  },
  // 作図と空間図形の章末確認 / ma-space-lines-planes-line-plane
  {
    "交わる二直線との垂直から面との垂直を示す": [
      "ma-space-construction-check-ma-space-lines-planes-line-plane-1-v1",
      "ma-space-construction-check-ma-space-lines-planes-line-plane-7-v1",
    ],
    "面と共有点をもたない直線を判定する": ["ma-space-construction-check-ma-space-lines-planes-line-plane-3-v1"],
    "直線全体が面に含まれることを示す": [
      "ma-space-construction-check-ma-space-lines-planes-line-plane-5-v1",
      "ma-space-construction-check-ma-space-lines-planes-line-plane-8-v1",
    ],
    "一点で交わり、垂直ではないことを示す": ["ma-space-construction-check-ma-space-lines-planes-line-plane-6-v1"],
  },
  // 作図と空間図形の章末確認 / ma-solid-sections-corner-section
  {
    "切り口の周の長さを求める": [
      "ma-space-construction-check-ma-solid-sections-corner-section-2-v1", "ma-space-construction-check-ma-solid-sections-corner-section-7-v1",
    ],
    "切り口を描いて形と辺の長さを説明する": [
      "ma-space-construction-check-ma-solid-sections-corner-section-3-v1", "ma-space-construction-check-ma-solid-sections-corner-section-8-v1",
    ],
  },
  // ma-remainder-classification-all-square-remainders
  {
    "平方の余りをすべて挙げる": [
      "ma-remainder-classification-all-square-remainders-1-v1",
      "ma-remainder-classification-all-square-remainders-2-v1",
      "ma-remainder-classification-all-square-remainders-5-v1",
    ],
    "二つの平方の和の余りを判定する": [
      "ma-remainder-classification-all-square-remainders-3-v1",
      "ma-remainder-classification-all-square-remainders-4-v1",
    ],
  },
  // ma-integers-check-ma-remainder-classification-all-square-remainders
  {
    "平方の余りをすべて挙げる": [
      "ma-integers-check-ma-remainder-classification-all-square-remainders-1-v1",
      "ma-integers-check-ma-remainder-classification-all-square-remainders-2-v1",
      "ma-integers-check-ma-remainder-classification-all-square-remainders-5-v1",
    ],
    "二つの平方の和の余りを判定する": [
      "ma-integers-check-ma-remainder-classification-all-square-remainders-3-v1",
      "ma-integers-check-ma-remainder-classification-all-square-remainders-4-v1",
    ],
  },
  // 整数と数学の活用の章末確認 / ma-prime-factorization-divisor-count
  {
    "2の指数を1以上にして偶数の約数を数える": ["ma-integers-check-ma-prime-factorization-divisor-count-2-v1"],
    "2の指数を0に固定して奇数の約数を数える": ["ma-integers-check-ma-prime-factorization-divisor-count-7-v1"],
    "正の約数の総数を数える": [
      "ma-integers-check-ma-prime-factorization-divisor-count-3-v1", "ma-integers-check-ma-prime-factorization-divisor-count-8-v1",
    ],
  },
  // 整数と数学の活用の章末確認 / ma-mathematics-activities-stone-strategy
  {
    "初手を指定した後の勝敗を判断する": [
      "ma-integers-check-ma-mathematics-activities-stone-strategy-1-v1", "ma-integers-check-ma-mathematics-activities-stone-strategy-7-v1",
    ],
    "勝てる初手があるか探す": [
      "ma-integers-check-ma-mathematics-activities-stone-strategy-2-v1", "ma-integers-check-ma-mathematics-activities-stone-strategy-3-v1",
      "ma-integers-check-ma-mathematics-activities-stone-strategy-4-v1", "ma-integers-check-ma-mathematics-activities-stone-strategy-8-v1",
    ],
  },
  // 数の分類と小数表示 / classification
  {
    "整数を分数で表す": ["m1-real-numbers-r-integer-v1"],
    "数の集合を分類する": [
      "m1-real-numbers-g-classify-v1", "m1-real-numbers-p-classify-v1",
      "m1-real-numbers-p-root-v1", "m1-real-numbers-v-classify-v1",
    ],
  },
  // 項・係数・次数 / terms
  {
    "符号を含めて項に分ける": ["m1-terms-degree-r-terms-v1"],
    "項の係数を読み取る": [
      "m1-terms-degree-g-terms-v1", "m1-terms-degree-p-terms-v1",
      "m1-terms-degree-p-unit-v1", "m1-terms-degree-p-fraction-v1",
      "m1-terms-degree-v-terms-v1", "m1-terms-degree-v-fraction-v1",
    ],
  },
  // 項・係数・次数 / degree
  {
    "文字の最高次数を読む": [
      "m1-terms-degree-r-degree-v1", "m1-terms-degree-p-degree-v1",
      "m1-terms-degree-v-degree-v1",
    ],
    "0でない定数の次数を答える": [
      "m1-terms-degree-p-constant-v1", "m1-terms-degree-v-constant-v1",
    ],
  },
  // 数と式の章末確認 / m1-terms-degree-degree
  {
    "文字の最高次数を読む": [
      "m1-number-expression-check-practice-m1-terms-degree-degree-v1", "m1-number-expression-check-review-m1-terms-degree-degree-v1",
    ],
    "0でない定数の次数を答える": ["m1-number-expression-check-practice-m1-terms-degree-degree-form-2-v1"],
  },
  // 平方根と根号の意味 / real-domain
  {
    "根号の中が0のときの値を求める": ["m1-square-roots-real-domain-1-v1"],
    "負の数の平方根が実数にない理由を示す": ["m1-square-roots-real-domain-2-v1"],
    "正の数の非負の平方根を求める": ["m1-square-roots-real-domain-3-v1"],
  },
  // 数と式の章末確認 / m1-square-roots-real-domain
  {
    "負の数の平方根が実数にない理由を示す": ["m1-number-expression-check-practice-m1-square-roots-real-domain-v1"],
    "正の数の非負の平方根を求める": ["m1-number-expression-check-review-m1-square-roots-real-domain-v1"],
  },
  // 数と式の章末確認 / m1-square-roots-principal
  {
    "負の数の二乗の平方根を符号に注意して表す": ["m1-number-expression-check-practice-m1-square-roots-principal-v1"],
    "正の数を二乗した値の正の平方根を求める": ["m1-number-expression-check-review-m1-square-roots-principal-v1"],
  },
  // 文字による説明と証明 / expand-square
  {
    "積を二乗する": ["m1-direct-proof-expand-square-1-v1"],
    "和や差を二乗して展開する": [
      "m1-direct-proof-expand-square-2-v1", "m1-direct-proof-expand-square-3-v1",
    ],
  },
  // 文字による説明と証明 / consecutive
  {
    "連続する数の平方の差を調べる": [
      "m1-direct-proof-consecutive-2-v1", "m1-direct-proof-consecutive-5-v1",
    ],
    "等間隔の奇数の和から倍数を示す": ["m1-direct-proof-consecutive-3-v1"],
    "中央の整数を使って等式を証明する": [
      "m1-direct-proof-consecutive-4-v1", "m1-direct-proof-consecutive-6-v1",
    ],
  },
  // 対偶による証明 / compound-contra
  {
    "対偶で二つの不等式を足す": [
      "m1-proof-contrapositive-compound-contra-3-v1", "m1-proof-contrapositive-compound-contra-4-v1",
    ],
    "対偶で二つの値を代入する": ["m1-proof-contrapositive-compound-contra-6-v1"],
  },
  // 背理法による証明 / root-plan
  {
    "既約分数を仮定して矛盾を示す": [
      "m1-proof-contradiction-irrational-root-1-v1", "m1-proof-contradiction-root-plan-new-1-v1",
    ],
    "倍数の式を代入して矛盾を導く": ["m1-proof-contradiction-root-plan-new-2-v1"],
  },
  // 背理法による証明 / contradiction
  {
    "積が0でない条件から矛盾を示す": ["m1-proof-contradiction-contradiction-4-v1"],
    "両方が上限以下と仮定して矛盾を示す": ["m1-proof-contradiction-contradiction-6-v1"],
  },
  // 集合と命題の章末確認 / m1-condition-negation-quantifier
  {
    "否定を満たす例も挙げる": ["m1-sets-logic-check-m1-condition-negation-quantifier-1-v1"],
    "全称命題の否定を書く": [
      "m1-sets-logic-check-m1-condition-negation-quantifier-2-v1", "m1-sets-logic-check-m1-condition-negation-quantifier-3-v1",
    ],
  },
  // 集合と命題の章末確認 / m1-direct-proof-choose-consecutive
  {
    "連続する数の平方の差を調べる": ["m1-sets-logic-check-m1-direct-proof-choose-consecutive-1-v1"],
    "中央の整数を使って等式を証明する": ["m1-sets-logic-check-m1-direct-proof-choose-consecutive-2-v1"],
    "等間隔の奇数の和から倍数を示す": ["m1-sets-logic-check-m1-direct-proof-choose-consecutive-3-v1"],
  },
  // 集合と命題の章末確認 / m1-proof-contrapositive-choose-compound-contra
  {
    "対偶で二つの不等式を足す": ["m1-sets-logic-check-m1-proof-contrapositive-choose-compound-contra-1-v1"],
    "対偶で二つの値を代入する": ["m1-sets-logic-check-m1-proof-contrapositive-choose-compound-contra-2-v1"],
  },
  // 集合と命題の章末確認 / m1-proof-contradiction-root-plan
  {
    "既約分数を仮定して矛盾を示す": ["m1-sets-logic-check-m1-proof-contradiction-root-plan-1-v1"],
    "倍数の式を代入して矛盾を導く": ["m1-sets-logic-check-m1-proof-contradiction-root-plan-2-v1"],
  },
  // 集合と命題の章末確認 / m1-proof-contradiction-choose-contradiction
  {
    "積が0でない条件を使って証明する": ["m1-sets-logic-check-m1-proof-contradiction-choose-contradiction-1-v1"],
    "和の条件から少なくとも一方について示す": ["m1-sets-logic-check-m1-proof-contradiction-choose-contradiction-2-v1"],
  },
  // 特別な角の三角比 / derive-special
  {
    "与えられた辺の長さから比をとる": [
      "m1-special-angles-derive-special-1-v1", "m1-special-angles-derive-special-4-v1",
    ],
    "正三角形の高さから導く": [
      "m1-special-angles-derive-special-2-v1", "m1-special-angles-derive-special-5-v1",
    ],
    "正方形の対角線から導く": [
      "m1-special-angles-derive-special-3-v1", "m1-special-angles-derive-special-6-v1",
    ],
  },
  // 三角比から辺・角へ / trig-approximation
  {
    "正接を使って向かいの辺を求める": ["m1-trig-sides-angles-trig-approximation-extra-1-v1"],
    "正弦から斜辺を逆算する": ["m1-trig-sides-angles-trig-approximation-extra-2-v1"],
  },
  // 座標で広げる三角比 / endpoint-ratios
  {
    "軸上の角の三角比を求める": [
      "m1-trig-coordinates-endpoint-ratios-1-v1", "m1-trig-coordinates-endpoint-ratios-3-v1",
      "m1-trig-coordinates-endpoint-ratios-5-v1", "m1-trig-coordinates-endpoint-ratios-6-v1",
      "m1-trig-coordinates-endpoint-ratios-7-v1",
    ],
    "単位円上の点を明示して三角比を読む": ["m1-trig-coordinates-endpoint-ratios-2-v1"],
  },
  // 定理の選択と三角形の決定 / choose-triangle-method
  {
    "条件に合う方法で辺を求める": [
      "m1-triangle-choice-choose-triangle-method-1-v1", "m1-triangle-choice-choose-triangle-method-2-v1",
      "m1-triangle-choice-choose-triangle-method-3-v1", "m1-triangle-choice-choose-triangle-method-5-v1",
      "m1-triangle-choice-choose-triangle-method-7-v1", "m1-triangle-choice-choose-triangle-method-8-v1",
    ],
    "三辺から角を調べる": [
      "m1-triangle-choice-choose-triangle-method-4-v1", "m1-triangle-choice-choose-triangle-method-6-v1",
    ],
  },
  // 図形と計量の章末確認 / m1-special-angles-derive-special
  {
    "正三角形の高さから導く": ["m1-trigonometry-check-m1-special-angles-derive-special-1-v1"],
    "正方形の対角線から導く": ["m1-trigonometry-check-m1-special-angles-derive-special-2-v1"],
  },
  // 図形と計量の章末確認 / m1-trig-sides-angles-trig-approximation
  {
    "正接を使って向かいの辺を求める": ["m1-trigonometry-check-m1-trig-sides-angles-trig-approximation-1-v1"],
    "正弦から斜辺を逆算する": ["m1-trigonometry-check-m1-trig-sides-angles-trig-approximation-2-v1"],
  },
  // 図形と計量の章末確認 / m1-trig-coordinates-endpoint-ratios
  {
    "軸上の角の三角比を求める": [
      "m1-trigonometry-check-m1-trig-coordinates-endpoint-ratios-1-v1", "m1-trigonometry-check-m1-trig-coordinates-endpoint-ratios-3-v1",
      "m1-trigonometry-check-m1-trig-coordinates-endpoint-ratios-4-v1", "m1-trigonometry-check-m1-trig-coordinates-endpoint-ratios-5-v1",
      "m1-trigonometry-check-m1-trig-coordinates-endpoint-ratios-6-v1",
    ],
    "単位円上の点を明示して三角比を読む": ["m1-trigonometry-check-m1-trig-coordinates-endpoint-ratios-2-v1"],
  },
  // 図形と計量の章末確認 / m1-triangle-choice-choose-triangle-method
  {
    "条件に合う方法で辺を求める": [
      "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-1-v1", "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-2-v1",
      "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-4-v1", "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-6-v1",
      "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-7-v1", "m1-trigonometry-check-guided-1-v1",
    ],
    "三辺から角を調べる": [
      "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-3-v1", "m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-5-v1",
    ],
  },
  // 標準偏差 / zero-spread
  {
    "散らばりが0の条件から元の値を考える": [
      "m1-standard-deviation-zero-spread-1-v1", "m1-standard-deviation-zero-spread-3-v1",
      "m1-standard-deviation-zero-spread-5-v1",
    ],
    "等しい値の分散や標準偏差を求める": [
      "m1-standard-deviation-zero-spread-2-v1", "m1-standard-deviation-zero-spread-4-v1",
      "m1-standard-deviation-zero-spread-6-v1",
    ],
  },
  // 相関係数 / correlation-calculation
  {
    "相関係数を求める": [
      "m1-correlation-coefficient-correlation-calculation-1-v1", "m1-correlation-coefficient-correlation-calculation-2-v1",
      "m1-correlation-coefficient-correlation-calculation-4-v1", "m1-correlation-coefficient-correlation-calculation-5-v1",
      "m1-correlation-coefficient-correlation-calculation-6-v1",
    ],
    "データ変更後の偏差の積を調べる": ["m1-correlation-coefficient-correlation-calculation-3-v1"],
  },
  // データの分析の章末確認 / m1-standard-deviation-zero-spread
  {
    "等しい値の分散や標準偏差を求める": ["m1-data-analysis-check-m1-standard-deviation-zero-spread-1-v1"],
    "散らばりが0の条件から元の値を考える": [
      "m1-data-analysis-check-m1-standard-deviation-zero-spread-2-v1", "m1-data-analysis-check-m1-standard-deviation-zero-spread-3-v1",
    ],
  },
  // データの分析の章末確認 / m1-correlation-coefficient-correlation-calculation
  {
    "相関係数を求める": [
      "m1-data-analysis-check-m1-correlation-coefficient-correlation-calculation-1-v1", "m1-data-analysis-check-m1-correlation-coefficient-correlation-calculation-3-v1",
      "m1-data-analysis-check-m1-correlation-coefficient-correlation-calculation-4-v1", "m1-data-analysis-check-guided-2-v1",
    ],
    "データ変更後の偏差の積を調べる": ["m1-data-analysis-check-m1-correlation-coefficient-correlation-calculation-2-v1"],
  },
  // データの分析の章末確認 / m1-correlation-coefficient-correlation-domain
  {
    "元の記録から相関係数が定義できるか判定する": ["m1-data-analysis-check-m1-correlation-coefficient-correlation-domain-1-v1"],
    "標準偏差から相関係数の定義を確かめる": [
      "m1-data-analysis-check-m1-correlation-coefficient-correlation-domain-2-v1", "m1-data-analysis-check-m1-correlation-coefficient-correlation-domain-3-v1",
      "m1-data-analysis-check-m1-correlation-coefficient-correlation-domain-4-v1",
    ],
  },
  {
    "二つの不等式を解いて共通の端点を求める": ["m1-number-expression-check-practice-m1-simultaneous-inequalities-singleton-v1"],
    "与えられた範囲の共通の端点を選ぶ": ["m1-number-expression-check-review-m1-simultaneous-inequalities-singleton-v1"],
  },
  {
    "命題の真偽を判断し反例を選ぶ": ["m1-sets-logic-check-m1-statements-counterexamples-counterexample-1-v1"],
    "偽と分かっている命題の反例を挙げる": [
      "m1-sets-logic-check-m1-statements-counterexamples-counterexample-2-v1",
      "m1-sets-logic-check-m1-statements-counterexamples-counterexample-3-v1",
      "m1-sets-logic-check-m1-statements-counterexamples-counterexample-4-v1",
    ],
  },
  {
    "平方を作るときに増えた定数を引く理由を示す": ["m1-quadratics-check-m1-completing-square-integer-completion-1-v1"],
    "一次の係数を半分にして平方完成する": [
      "m1-quadratics-check-m1-completing-square-integer-completion-2-v1",
      "m1-quadratics-check-m1-completing-square-integer-completion-3-v1",
      "m1-quadratics-check-guided-1-v1",
    ],
  },
  {
    "戻さないときの確率の変化を調べる": [
      "ma-probability-check-ma-independent-trials-dependence-2-v1",
      "ma-probability-check-ma-independent-trials-dependence-3-v1",
    ],
    "戻すときの独立性を調べる": [
      "ma-probability-check-ma-independent-trials-dependence-7-v1",
      "ma-probability-check-ma-independent-trials-dependence-8-v1",
    ],
  },
  {
    "交わらず平行でない辺を見抜く": [
      "ma-space-construction-check-ma-space-lines-edge-position-1-v1",
      "ma-space-construction-check-ma-space-lines-edge-position-3-v1",
    ],
    "交わる辺を見抜く": ["ma-space-construction-check-ma-space-lines-edge-position-2-v1"],
    "平行な辺を見抜く": [
      "ma-space-construction-check-ma-space-lines-edge-position-4-v1",
      "ma-space-construction-check-ma-space-lines-edge-position-7-v1",
      "ma-space-construction-check-ma-space-lines-edge-position-8-v1",
    ],
  },
  {
    "より大きな集団から調査対象を特定する": ["mb-inference-check-mb-sampling-target-2-v1"],
    "各集団から選ぶ人数を合わせて標本を特定する": ["mb-inference-check-mb-sampling-target-6-v1"],
    "母集団と標本を区別する": [
      "mb-inference-check-mb-sampling-target-3-v1",
      "mb-inference-check-mb-sampling-target-7-v1",
      "mb-inference-check-ready-1-v1",
      "mb-inference-check-guided-1-v1",
    ],
  },
];
