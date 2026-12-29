// Each entry is a decision, not a topic. See ASSESSMENT_CHANGES.md for
// the old and new demands. Use the stable exercise IDs, never the current
// position in a practice queue or a hash of the wording.
export type AssessmentRevision = {
  target:string;                 // audited chapter opener or warm-up
  alsoChanged?:string[];         // tests this decision in the new edition
  alreadyAsked?:string[];        // tested it even before this revision
  formerlyAsked?:string[];       // the old version alone tested it
};

export const assessmentRevisions:readonly AssessmentRevision[]=[
  // 折れ曲がる点での判定から、折れ曲がらない点の近くで使う式を決め、微分係数を計算する問いに変わった。
  {target:"m3-derivatives-check-practice-m3-differentiability-v1",
    alreadyAsked:[
      "m3-differentiability-practice-2-v1",
      "m3-differentiability-practice-3-v1",
    ],
  },
  // 陰関数の式の中に二変数の積が現れる。積を微分してから指定された点での傾きを出す。
  {target:"m3-derivatives-check-practice-m3-implicit-derivative-v1",
    alreadyAsked:[
      "m3-implicit-derivative-guided-2-v1",
      "m3-implicit-derivative-practice-5-v1",
      "m3-implicit-derivative-review-2-v1",
    ],
  },
  // 真数の微分が1でなくなり、元の真数条件から導関数を使える範囲を答えることも求められた。
  {target:"m3-derivatives-check-practice-m3-choose-derivative-v1"},
  // 以前最大値を取った点が開区間の端になり、今度はその点を使えない。極限値と実際に取る値を区別する。
  {target:"m3-applications-check-practice-7-v1",
    alreadyAsked:[
      "m3-applications-check-review-7-v1",
      "m3-global-extrema-guided-1-v1",
      "m3-global-extrema-review-2-v1",
    ],
  },
  // 候補に変数を含む分母がある。分母の変化も微分に含め、余分な項が残るか確かめる。
  {target:"m3-indefinite-integrals-check-practice-10-v1",
    alreadyAsked:[
      "m3-reverse-chain-integrals-ready-2-v1",
      "review-m3-reverse-chain-integrals-ready-2-v1",
    ],
  },
  // 対数の中の式も微分する。変数が負でも真数は正になり、正の変数に限った対数の展開をそのまま使えない。
  {target:"m3-indefinite-integrals-check-practice-23-v1"},
  // 動く下端に加えて上端も動く。それぞれの端の変化率を掛けてから差を取る。
  {target:"m3-definite-integrals-check-practice-19-v1",
    alreadyAsked:["m3-moving-endpoints-practice-6-v1"],
  },
  // 同じ線分を往復する。点が進む長さと、図形として一度だけ測る長さを区別する。
  {target:"m3-integral-applications-check-practice-20-v1"},
  // 加法から減法へ変わった。後ろの複素数全体を引くので、虚部の符号の扱いが加わる。
  {target:"chapter-two-check-5-v1",
    alreadyAsked:["complex-arithmetic-5-v1","review-complex-arithmetic-5-v1"],
  },
  // 前は実数解だけで解き終えられた。今度は共通因数を取り出したあと、虚数解も求める。
  {target:"chapter-two-check-12-v1",
    alreadyAsked:["higher-equations-5-v1","review-higher-equations-5-v1"],
  },
  // 分数指数の計算に、指数が負のとき逆数を取る操作が加わった。
  {target:"chapter-five-check-rational-power-basic-v1"},
  // 直線も区間も同じ。符号と区間分けの指示がなくなり、面積を求める前に自分で分ける場所を探す。
  {target:"chapter-seven-check-practice-axis-split-1-v1",
    alsoChanged:[
      "area-with-axis-guided-axis-split-1-v1",
      "area-with-axis-practice-axis-split-1-v1",
      "area-with-axis-practice-axis-split-2-v1",
      "area-with-axis-review-axis-split-1-v1",
      "chapter-seven-check-guided-axis-split-1-v1",
      "chapter-seven-check-review-axis-split-1-v1",
    ],
  },
  // 交点と上下を調べる指示がなくなった。自分で二曲線の上下が入れ替わることに気づく必要がある。
  {target:"chapter-seven-check-practice-between-split-1-v1",
    alsoChanged:[
      "area-between-curves-guided-between-split-1-v1",
      "area-between-curves-practice-between-split-1-v1",
      "area-between-curves-practice-between-split-2-v1",
      "area-between-curves-review-between-split-1-v1",
      "chapter-seven-check-review-between-split-1-v1",
    ],
  },
  // 共通範囲を取る前に、二つの不等式をそれぞれ解いて端点を決める。
  {target:"m1-number-expression-check-practice-m1-simultaneous-inequalities-singleton-v1"},
  // 以前は偽と分かっていた。今回は命題の真偽から調べ、仮定を満たして結論を満たさない数を選ぶ。
  {target:"m1-sets-logic-check-m1-statements-counterexamples-counterexample-1-v1",
    alreadyAsked:[
      "m1-sets-logic-check-m1-statements-counterexamples-truth-choice-1-v1",
      "m1-sets-logic-check-m1-statements-counterexamples-truth-choice-2-v1",
      "m1-statements-counterexamples-truth-choice-new-1-v1",
      "m1-statements-counterexamples-truth-choice-new-3-v1",
    ],
  },
  // 「すべて」を否定して不等号も変え、その文が成り立つ具体的な整数を選ぶ。
  {target:"m1-sets-logic-check-m1-condition-negation-quantifier-1-v1"},
  // 対応を追加した後にも同じ入力に出力が一つかを判断する。別の入力が同じ出力を持つ場合と区別する。
  {target:"m1-quadratics-check-m1-function-values-function-uniqueness-1-v1",
    alreadyAsked:[
      "m1-function-values-function-uniqueness-extra-2-v1",
      "m1-quadratics-check-m1-function-values-function-uniqueness-2-v1",
    ],
  },
  // 平方完成の計算に加え、なぜ定数を調整するのかを説明する。候補の可否を答えるだけでは終わらない。
  {target:"m1-quadratics-check-m1-completing-square-integer-completion-1-v1"},
  // 与えられた標準偏差の確認から、データの一方が定数だと見抜き、相関係数が0の場合と定義できない場合の区別に進む。
  {target:"m1-data-analysis-check-m1-correlation-coefficient-correlation-domain-1-v1"},
  // 「ちょうど」から「少なくとも」へ変わった。表が2回の結果も条件を満たすかを判断する。
  {target:"ma-probability-check-ma-events-coin-event-2-v1",
    alreadyAsked:[
      "ma-events-coin-event-5-v1",
      "ma-events-coin-event-6-v1",
      "ma-events-coin-event-7-v1",
    ],
    formerlyAsked:["ma-probability-check-ma-events-coin-event-7-v1"],
  },
  // 戻さずに引くので、最初の情報で2回目に残る偶数札と全体の枚数が変わる。
  {target:"ma-probability-check-ma-independent-trials-dependence-2-v1",
    alreadyAsked:[
      "ma-independent-trials-dependence-1-v1",
      "ma-independent-trials-dependence-3-v1",
      "ma-independent-trials-dependence-5-v1",
      "ma-independent-trials-dependence-7-v1",
      "ma-probability-check-ma-independent-trials-dependence-3-v1",
    ],
    formerlyAsked:["ma-probability-check-ma-independent-trials-dependence-7-v1"],
  },
  // 面積比を作ったあと、与えられた面積の和をその比に配分する。
  {target:"ma-plane-geometry-check-ma-area-ratios-squared-ratio-2-v1",
    alsoChanged:["ma-plane-geometry-check-ma-area-ratios-squared-ratio-7-v1"],
  },
  // 三つの比の積を使う計算から、延長の向きだけで長さの大小を判断する問いに変わった。
  {target:"ma-plane-geometry-check-ma-menelaus-outer-ratio-2-v1",
    alsoChanged:[
      "ma-menelaus-outer-ratio-1-v1",
      "ma-menelaus-outer-ratio-2-v1",
      "ma-menelaus-outer-ratio-3-v1",
      "ma-menelaus-outer-ratio-4-v1",
      "ma-menelaus-outer-ratio-5-v1",
      "ma-menelaus-outer-ratio-6-v1",
      "ma-menelaus-outer-ratio-7-v1",
      "ma-menelaus-outer-ratio-8-v1",
      "ma-plane-geometry-check-ma-menelaus-outer-ratio-3-v1",
      "ma-plane-geometry-check-ma-menelaus-outer-ratio-7-v1",
      "ma-plane-geometry-check-ma-menelaus-outer-ratio-8-v1",
    ],
  },
  // 接点間の長さを出す前に、半径の和と差のどちらを使う配置で長くなるか比べる。
  {target:"ma-plane-geometry-check-ma-common-tangents-external-common-2-v1",
    alsoChanged:["ma-plane-geometry-check-ma-common-tangents-external-common-7-v1"],
  },
  // 同一平面内の平行な辺から、交わらず向きも異なる辺へ変わった。端点の有無だけで判定できない。
  {target:"ma-space-construction-check-ma-space-lines-edge-position-1-v1",
    alreadyAsked:[
      "ma-space-construction-check-ma-space-lines-edge-position-3-v1",
      "ma-space-lines-edge-position-3-v1",
      "ma-space-lines-edge-position-6-v1",
      "ma-space-lines-edge-position-7-v1",
    ],
    formerlyAsked:["ma-space-construction-check-ma-space-lines-edge-position-7-v1"],
  },
  // 全約数から偶数だけに絞るため、素因数2の指数として0を除く。
  {target:"ma-integers-check-ma-prime-factorization-divisor-count-2-v1"},
  // 勝てる初手を選ぶことから、指定された初手の後にどちらが相手に3の倍数を残せるか考える問いに変わった。
  {target:"ma-integers-check-ma-mathematics-activities-stone-strategy-1-v1",
    alsoChanged:["ma-integers-check-ma-mathematics-activities-stone-strategy-7-v1"],
  },
  // 第何項かを指定する向きと、項の値から番号を求める向きを区別する。
  {target:"mb-sequences-check-mb-sequence-terms-term-2-v1"},
  // 初項が与えられない。第2項から一度さかのぼって初項を求める。
  {target:"mb-recurrence-check-mb-recurrence-add-2-v1",
    alsoChanged:["mb-recurrence-check-mb-recurrence-add-6-v1"],
    alreadyAsked:[
      "mb-arithmetic-recover-1-v1",
      "mb-arithmetic-recover-2-v1",
      "mb-arithmetic-recover-3-v1",
      "mb-arithmetic-recover-4-v1",
      "mb-arithmetic-recover-5-v1",
      "mb-arithmetic-recover-6-v1",
      "mb-arithmetic-recover-7-v1",
      "mb-sequences-check-mb-arithmetic-recover-2-v1",
      "mb-sequences-check-mb-arithmetic-recover-3-v1",
      "mb-sequences-check-mb-arithmetic-recover-6-v1",
      "mb-sequences-check-mb-arithmetic-recover-7-v1",
    ],
  },
  // 与えられた分布を読むことから、同じ絶対値を取るカードを集めて確率を作ることに変わった。
  {target:"mb-distributions-check-mb-random-variable-point-2-v1",
    alsoChanged:["mb-distributions-check-mb-random-variable-point-6-v1"],
  },
  // 確率変数の値がそのまま与えられていた。賞金から代金を差し引いて損益を作る必要がある。
  {target:"mb-distributions-check-mb-expectation-mean-2-v1",
    alsoChanged:["mb-distributions-check-mb-expectation-mean-6-v1"],
  },
  // 全校の人数と調べたい集団の人数が異なる。調査の目的から母集団を絞る。
  {target:"mb-inference-check-mb-sampling-target-2-v1"},
  // 信頼区間に使う標準偏差が直接与えられず、母分散から正の平方根を取る。
  {target:"mb-inference-check-mb-mean-interval-known-2-v1",
    alsoChanged:["mb-inference-check-mb-mean-interval-known-6-v1"],
    alreadyAsked:[
      "mb-inference-check-mb-sample-mean-error-2-v1",
      "mb-inference-check-mb-sample-mean-error-3-v1",
      "mb-inference-check-mb-sample-mean-error-6-v1",
      "mb-inference-check-mb-sample-mean-error-7-v1",
      "mb-sample-mean-error-1-v1",
      "mb-sample-mean-error-2-v1",
      "mb-sample-mean-error-3-v1",
      "mb-sample-mean-error-4-v1",
      "mb-sample-mean-error-5-v1",
      "mb-sample-mean-error-6-v1",
      "mb-sample-mean-error-7-v1",
    ],
  },
  // 点が座標で与えられなくなった。時刻の単位を時間にそろえ、傾きを区間の平均の速さと読む。
  {target:"mb-society-check-mb-data-function-slope-2-v1",
    alsoChanged:["mb-society-check-mb-data-function-slope-6-v1"],
  },
  // 成分の差からベクトルを求めたあと、正の実数倍かどうかで同じ向きを判定する。
  {target:"mc-vectors-check-mc-vector-components-reverse-2-v1",
    alsoChanged:["mc-vectors-check-mc-vector-components-reverse-6-v1"],
  },
  // 内積を求める力に、垂直だから内積を0と置くという条件の選択が加わった。
  {target:"mc-vectors-check-mc-vector-dot-components-2-v1",
    alsoChanged:["mc-vectors-check-mc-vector-dot-components-6-v1"],
  },
  // 比から内分点を求める問題が、与えられた点から二つの距離の比を決める問題に変わった。
  {target:"mc-vectors-check-mc-vector-division-internal-2-v1",
    alsoChanged:["mc-vectors-check-mc-vector-division-internal-6-v1"],
  },
  // 平面からの距離は符号を持たない。距離から元の点を戻すとき、平面の両側を調べる。
  {target:"mc-space-check-mc-space-coordinates-projection-2-v1"},
  // 絶対値から虚部の候補を二つ求め、第4象限という条件で符号を決める。
  {target:"mc-complex-check-mc-complex-point-point-2-v1",
    alsoChanged:["mc-complex-check-mc-complex-point-point-6-v1"],
  },
  // 式から焦点と準線を読む向きが逆になり、焦点の位置と準線から式と開く向きを決める。
  {target:"mc-conics-check-mc-parabola-horizontal-2-v1",
    alsoChanged:["mc-conics-check-mc-parabola-horizontal-6-v1"],
  },
  // 移動した式を読むことから、指定された頂点に合わせて自分で移動後の式を作ることに変わった。
  {target:"mc-conics-check-mc-conic-shift-parabola-2-v1",
    alsoChanged:["mc-conics-check-mc-conic-shift-parabola-6-v1"],
    alreadyAsked:[
      "mc-conic-shift-ellipse-1-v1",
      "mc-conic-shift-ellipse-2-v1",
      "mc-conic-shift-ellipse-3-v1",
      "mc-conic-shift-ellipse-4-v1",
      "mc-conic-shift-ellipse-5-v1",
      "mc-conic-shift-ellipse-6-v1",
      "mc-conic-shift-ellipse-7-v1",
      "mc-conics-check-mc-conic-shift-ellipse-2-v1",
      "mc-conics-check-mc-conic-shift-ellipse-3-v1",
      "mc-conics-check-mc-conic-shift-ellipse-4-v1",
      "mc-conics-check-mc-conic-shift-ellipse-5-v1",
      "mc-conics-check-mc-conic-shift-ellipse-6-v1",
      "mc-conics-check-mc-conic-shift-ellipse-7-v1",
    ],
  },
  // 累積比率を計算する段階が指定されていた。今は基準を初めて超えるか、ちょうど満たす位置を選ぶ。
  {target:"mc-representation-check-mc-data-representation-pareto-2-v1",
    alsoChanged:["mc-representation-check-mc-data-representation-pareto-6-v1"],
  },
  // 行と列を読むことに加え、同じ商品の列を固定して店どうしの差を求める。店の合計とは参照する方向が違う。
  {target:"mc-representation-check-mc-matrix-table-read-2-v1",
    alsoChanged:["mc-representation-check-mc-matrix-table-read-6-v1"],
  },
  // 二つの値を計算する問いから、負号を底に含める括弧を自分で置き、二乗が正になる理由まで説明する問いに変わった。
  {target:"jr-numbers-check-jr-order-powers-power-2-v1",
    alsoChanged:["jr-numbers-check-jr-order-powers-power-6-v1"],
  },
  // 値引き後は定価の8割。定価から支払額を出す向きが逆になり、掛けるか割るかを選ぶ。
  {target:"jr-numbers-check-jr-ratio-percent-percent-2-v1",
    alsoChanged:["jr-numbers-check-jr-ratio-percent-percent-6-v1"],
  },
  // 正の係数の展開から、負数を引く項に掛けたときの符号の誤りを説明する問いに変わった。
  {target:"jr-algebra-check-jr-like-terms-distribute-2-v1",
    alsoChanged:["jr-algebra-check-jr-like-terms-distribute-6-v1"],
  },
  // 共通因数でくくる操作に、括弧の中が整数なので倍数といえるという根拠が加わった。
  {target:"jr-algebra-check-jr-factorization-common-2-v1",
    alsoChanged:["jr-algebra-check-jr-factorization-common-6-v1"],
    alreadyAsked:[
      "m1-direct-proof-consecutive-3-v1",
      "m1-direct-proof-parity-algebra-6-v1",
      "m1-sets-logic-check-m1-direct-proof-choose-consecutive-3-v1",
      "m1-sets-logic-check-m1-direct-proof-choose-parity-algebra-2-v1",
      "review-m1-direct-proof-consecutive-3-v1",
      "review-m1-sets-logic-check-m1-direct-proof-choose-consecutive-3-v1",
    ],
  },
  // 解を求めるだけでは、両辺を割るときに左辺のすべての項を割る必要を説明できるか分からない。
  {target:"jr-equations-check-jr-linear-equation-linear-2-v1",
    alsoChanged:["jr-equations-check-jr-linear-equation-linear-6-v1"],
  },
  // 積の形が与えられなくなった。両辺を文字で割ると解の0を失うことにも気づく必要がある。
  {target:"jr-equations-check-jr-quadratic-equation-zero-product-2-v1",
    alsoChanged:["jr-equations-check-jr-quadratic-equation-zero-product-6-v1"],
  },
  // 比例の式を作ったあと、入力の増加量が出力の増加量と同じになるか、比例定数から判断する。
  {target:"jr-functions-check-jr-proportion-direct-2-v1",
    alsoChanged:["jr-functions-check-jr-proportion-direct-6-v1"],
  },
  // 両端の高さが等しいことと、区間全体での変化の割合が0になることを結びつける。
  {target:"jr-functions-check-jr-quadratic-function-rate-2-v1",
    alsoChanged:["jr-functions-check-jr-quadratic-function-rate-6-v1"],
  },
  // 内角の和に加え、合同式の文字の順から対応する頂点と辺を読む。
  {target:"jr-geometry-check-jr-angles-triangle-2-v1",
    alsoChanged:[
      "jr-geometry-check-guided-2-v1",
      "jr-geometry-check-jr-angles-triangle-6-v1",
    ],
  },
  // 角錐と角柱の体積を等しくするために、体積の係数から高さの比を逆に求める。
  {target:"jr-geometry-check-jr-area-volume-volume-2-v1",
    alsoChanged:["jr-geometry-check-jr-area-volume-volume-6-v1"],
  },
  // 人数と割合の大小が逆になる。母数の違う二組をどの割合で比べるかを説明する。
  {target:"jr-data-check-jr-frequency-quartiles-relative-2-v1",
    alsoChanged:["jr-data-check-jr-frequency-quartiles-relative-6-v1"],
  },
  // 赤玉の個数と、赤玉を引く確率の大小が逆になる。全体の個数と合わせて袋を選ぶ。
  {target:"jr-data-check-jr-probability-count-2-v1",
    alsoChanged:["jr-data-check-jr-probability-count-6-v1"],
  },
  // 「未満」を不等号で表すことに加え、与えられた長さの下限と同時に満たす範囲を答える。
  {target:"m1-inequality-modeling-words-1-v1",
    alsoChanged:["m1-inequality-modeling-words-extra-2-v1"],
  },
  // 一つの割り算で余りを計算することから、可能な余りを範囲の両端に注意して列挙することに変わった。
  {target:"ma-terminating-recurring-division-prep-1-v1",
    alsoChanged:[
      "ma-terminating-recurring-division-prep-2-v1",
      "ma-terminating-recurring-division-prep-3-v1",
    ],
  },
];
