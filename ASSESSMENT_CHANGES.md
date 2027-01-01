# 改訂前の正答で、どこまで分かるか

以前の正答だけで、改訂後の問いで必要な判断が分かるかを調べた。比較元は `085750e`。`f72a55b` で読んだ183問をもとに、`caaf8d8` で[復習の選び方](DESIGN_REVIEW.md)を更新した。`b835207` で設問と答えを再照合した。文面や解答が変わった6問も、問う判断の分類は変わらなかった。

以前の問題を直接、自力で解けた生徒を想定する。例えば、面積の問題で「符号を調べて必要なら区間を分ける」という指示を外すと、同じ式でも、自分で分ける必要に気づくかを初めて確かめられる。一方、以前の問題にいくつか解き方があった場合は、その生徒がどれを選んだかで答えが変わる。

| 比較する問い | 新しい判断 | 同じ判断の範囲 | 判断が分かれる |
| --- | ---: | ---: | ---: |
| 42章の章末で最初に出す組の全147問 | 55 | 54 | 38 |
| 現在のウォームアップで、旧版の同じIDと問題文・表示式・選択肢が異なる36問 | 2 | 33 | 1 |

- **新しい判断**　前は指示された操作を自分で選ぶ、条件を組み合わせる、理由を説明する、逆向きに求めるなど。以前の正答で分からない判断を「今日の復習」で一度確かめる。
- **同じ判断の範囲**　以前の判断をそのまま使える。新しい問題のほうが確認範囲が狭い場合も含む。旧版の正答を尊重する。
- **判断が分かれる**　以前の数値や解き方によって、今回のつまずきが表れていないかもしれない。旧版の正答を保ち、一律には出し直さない。

この183問は全設問の無作為標本ではない。問数から生徒の人数や学力は推定できない。入口の問題には同じ出題順を保ったものも含む。以前に別問を解いた記録の読込みや、別問を元問への正答とみなせるかの判定は [別に検証した](MATHCANVAS_QA.md)。

## 以前の正答があるとき

以前の正答と日時は残す。例えば、平方完成の計算ができた生徒には、平方を作るときに増えた分をなぜ引くかを問う。表示するのは今の問題文で、過去の評価には「改訂前に自力で正解」と添える。

- [57件の指定](app/content/assessment-revisions.ts) のうち、以前に該当の問いに自力で正解し、追加した判断をまだ確かめていないものが対象。「同じ判断の範囲」87問と「判断が分かれる」39問に特別な確認は加えない。未回答の生徒には通常の学習順を保つ。
- 面積を求める前に自分で区間を分けるなど、通常練習と章末で同じ判断を扱う場合、片方で確認すればよい。別の問いで自力で判断できたかは、実際に解いた問題とその版で照合する。ほかの設問の正答回数は増えない。
- 途中でヒントを見た場合は、その問いを復習する。改訂前に正解し、今回も初めて自力で正解した場合は、翌日の復習対象になる。旧問と新問を合わせて「日を空けて確認」とはしない。

今回、改訂前後を区別する設問では新しい解答に `edition: 2` を保存する。印がない記録は、公開前の試作で新版を解いた場合も含めて旧版として扱う。日時だけではどの問題文を読んだか分からないため。今後もう一度改訂するときは、印なしと第2版の両方を読み込めること、各版で確かめた内容を保てることをテストしてから新しい番号を使う。

`tests/learning-repair-editions.test.mjs` で、この表の対象と実装を照合する。`scripts/check-revised-reviews.mjs` で改訂前のテスト記録を実際の画面から読み込み、中断、自己評価、出題の重複、書き出し後の再読込みを確かめる。

判定には二つの比較がある。硬貨を2回投げる問いの旧問は「ちょうど1回」、新問は「少なくとも1回」。旧問の正解だけでは表表を含める判断を確認できない。一方、単元の余事象では「裏裏だけが外れる」とすでに説明している。授業内ではその考え方を再確認する問題になる。

## 他の教材で使う手順

1. 同じ教材・同じ設問IDの旧問と新問を並べる。実際に提示される問題文、数式、選択肢、図、解答の指定を確認する。
2. ヒントを見ずに両方を解く。与えられる条件、選ぶ手順、結果を正当化する理由を分ける。
3. 旧問に正解できても新問で止まる具体的な場面を探す。数値や答えが違うだけで追加の習得を求めない。反対に、式が同じでも指示を外したことによる違いを見落とさない。
4. 同じ変更を含む通常の教材や章末があるか照合する。すでに新版を解いた生徒には同じ確認を重ねない。判断の違いが明確でないときは出し直しを保留する。

章末の対象は `node scripts/audit-learning-paths.mjs` の `paths.json` から `group` が `core` の教材の `route.practice` を全件採った。ウォームアップは `route.warmup` を起点に、各版の `exercises` を設問IDで引き、`prompt`、`tex`、`options` のいずれかが変わったものを採った。章末とウォームアップを分け、実際に必要な判断は問題ごとに読み取った。本文に付いた解説だけの変更はウォームアップ36問の抽出条件に入らない。

## 章末の最初の組

### 数学Ⅲ　章末の最初の組

| 設問ID | 比較 | どこで違いが出るか |
| --- | --- | --- |
| `m3-functions-check-6-v1` | 同じ判断の範囲 | 同じ二次関数と閉区間で、頂点と端点での値から値域を選ぶ。 |
| `m3-functions-check-10-v1` | 同じ判断の範囲 | 分母の平方根の中が正であるという条件を同じ式で使う。 |
| `m3-functions-check-11-v1` | 同じ判断の範囲 | 同じ一次関数について、元の値域を逆関数の定義域にする。 |
| `m3-functions-check-12-v1` | 同じ判断の範囲 | 同じ無理方程式で平方したあと、元の等式を満たさない候補を除く。 |
| `m3-sequences-check-6-v1` | 同じ判断の範囲 | 同じ数列で、符号が交互に変わる項の大きさが0に近づくことを使う。 |
| `m3-sequences-check-9-v1` | 同じ判断の範囲 | 同じ負の公比の絶対値が1より小さいことを使って、残る定数を読む。 |
| `m3-sequences-check-12-v1` | 同じ判断の範囲 | 同じ級数で収束条件を確かめて和を求める。今回は無限等比級数であることを明示した。 |
| `m3-sequences-check-13-v1` | 同じ判断の範囲 | 同じ級数で部分分数に分け、部分和で消える項を見てから極限を取る。 |
| `m3-sequences-check-14-v1` | 同じ判断の範囲 | 同じ漸化式で、一般項と極限の両方を求める。 |
| `m3-function-limits-check-6-v1` | 同じ判断の範囲 | 同じ絶対値の式を左右に分け、片側極限から極限の有無を判定する。 |
| `m3-function-limits-check-8-v1` | 同じ判断の範囲 | 同じ関数と近づける値で、因数分解と約分を使う。 |
| `m3-function-limits-check-11-v1` | 同じ判断の範囲 | 同じ角と分母で、基本極限に合わせた係数を取り出す。 |
| `m3-function-limits-check-14-v1` | 同じ判断の範囲 | 穴の位置と式は同じ。連続になる値を関数値として明記した。 |
| `m3-function-limits-check-15-v1` | 判断が分かれる | 旧問は整数の解を一つ示せば済むが、中間値の定理を使うこともできた。正答の記録だけでは連続性と両端の符号を調べたか分からない。 |
| `m3-derivatives-check-practice-m3-differentiability-v1` | 新しい判断 | 折れ曲がる点での判定から、折れ曲がらない点の近くで使う式を決め、微分係数を計算する問いに変わった。 |
| `m3-derivatives-check-practice-m3-product-derivative-v1` | 同じ判断の範囲 | 多項式と三角関数の積を微分する。それぞれの導関数を計算し、積の微分に当てはめる。 |
| `m3-derivatives-check-practice-m3-chain-rule-v1` | 判断が分かれる | 合成関数の微分は共通。今回は内側の微分も文字を含み、符号を替えるだけでは終わらない。 |
| `m3-derivatives-check-practice-m3-implicit-derivative-v1` | 新しい判断 | 陰関数の式の中に二変数の積が現れる。積を微分してから指定された点での傾きを出す。 |
| `m3-derivatives-check-practice-m3-choose-derivative-v1` | 新しい判断 | 真数の微分が1でなくなり、元の真数条件から導関数を使える範囲を答えることも求められた。 |
| `m3-applications-check-practice-2-v1` | 同じ判断の範囲 | 接線が水平な点で、法線が鉛直になる。放物線の頂点が移った。 |
| `m3-applications-check-practice-7-v1` | 新しい判断 | 以前最大値を取った点が開区間の端になり、今度はその点を使えない。極限値と実際に取る値を区別する。 |
| `m3-applications-check-practice-9-v1` | 判断が分かれる | 調べる項目は同じ。関数全体の負号で、増減・凹凸・両端の極限がどう入れ替わるかを見る。 |
| `m3-applications-check-practice-13-v1` | 判断が分かれる | 一変数に直せば同じ方針。以前は和が一定で二数が等しい場合を考えればよかったが、係数が変わりそのままでは使えない。 |
| `m3-indefinite-integrals-check-practice-4-v1` | 同じ判断の範囲 | 係数を外し、0を含まない区間で絶対値を用いた対数を微分して確かめる。今回は負の区間を明示した。 |
| `m3-indefinite-integrals-check-practice-10-v1` | 新しい判断 | 候補に変数を含む分母がある。分母の変化も微分に含め、余分な項が残るか確かめる。 |
| `m3-indefinite-integrals-check-practice-20-v1` | 同じ判断の範囲 | 平方根を絶対値として読み、指定された象限で中の量が負であることを使う。 |
| `m3-indefinite-integrals-check-practice-23-v1` | 新しい判断 | 対数の中の式も微分する。変数が負でも真数は正になり、正の変数に限った対数の展開をそのまま使えない。 |
| `m3-definite-integrals-check-practice-4-v1` | 判断が分かれる | 閉区間で連続かを確認する原理は共通。今回は端点も含めて分母が0にならない根拠を述べる。 |
| `m3-definite-integrals-check-practice-11-v1` | 判断が分かれる | 置換後の両端が逆順になる点は共通。変数の係数が変わり、向きをそろえた後にも2分の1が残る。以前は見えにくかった係数の扱いを確かめる。 |
| `m3-definite-integrals-check-practice-15-v1` | 判断が分かれる | 対称区間で奇関数の公式を使う条件は共通。0での欠落が消え、今回は連続性と奇関数であることをともに確認する。 |
| `m3-definite-integrals-check-practice-19-v1` | 新しい判断 | 動く下端に加えて上端も動く。それぞれの端の変化率を掛けてから差を取る。 |
| `m3-definite-integrals-check-practice-20-v1` | 判断が分かれる | 小区間の幅は同じ。左端を使うときに、最初と最後の添字をずらせるかを見る。 |
| `m3-integral-applications-check-practice-5-v1` | 同じ判断の範囲 | 曲線の上下が区間の途中で替わるか調べる。今回は交点が区間外になるため分割を省ける。 |
| `m3-integral-applications-check-practice-13-v1` | 判断が分かれる | 回転軸が領域の上から下へ移り、どちらの境界が遠いかが逆転する。軸からの距離で半径を決める原理は共通。 |
| `m3-integral-applications-check-practice-20-v1` | 新しい判断 | 同じ線分を往復する。点が進む長さと、図形として一度だけ測る長さを区別する。 |
| `m3-integral-applications-check-practice-21-v1` | 同じ判断の範囲 | 媒介変数が増えると横座標は減る。横方向に積分する場合の向きの扱いは変わらない。 |
| `m3-integral-applications-check-practice-24-v1` | 同じ判断の範囲 | 速度が0になる時刻で区切り、速さで道のりを求める。終わりの時刻と単位の記載が変わった。 |

### 数学Ⅱ　章末の最初の組

| 設問ID | 比較 | どこで違いが出るか |
| --- | --- | --- |
| `chapter-one-check-18-v1` | 同じ判断の範囲 | 元の分母と割る式の値が0にならない条件を残して逆数を掛ける。約分で消える部分が変わった。 |
| `chapter-one-check-8-v1` | 判断が分かれる | 同じ次数の係数を求めるが、定数項の累乗が係数に現れる。今回は全展開も可能なので、選んだ方法までは推定できない。 |
| `chapter-one-check-9-v1` | 同じ判断の範囲 | 式も求める定数も同じで、恒等式の係数比較と検算を引き続き問う。 |
| `chapter-one-check-20-v1` | 同じ判断の範囲 | 正の二項の積に注目し、最小値と等号が成り立つときの正の値を求める。 |
| `chapter-two-check-5-v1` | 新しい判断 | 加法から減法へ変わった。後ろの複素数全体を引くので、虚部の符号の扱いが加わる。 |
| `chapter-two-check-7-v1` | 判断が分かれる | 解の種類を分ける点は共通。旧問は実数で因数分解できたので、判別式が負の場合まで判定できるかは分からない。 |
| `chapter-two-check-8-v1` | 判断が分かれる | 二解の和を求める点は共通。二次の係数が1の場合には目に見えなかった、係数で割る操作が必要になる。 |
| `chapter-two-check-10-v1` | 判断が分かれる | 割る式を0にする数を選ぶ点は共通。今度は定数項が正なので、負の数を選べるかを見る。 |
| `chapter-two-check-12-v1` | 新しい判断 | 前は実数解だけで解き終えられた。今度は共通因数を取り出したあと、虚数解も求める。 |
| `chapter-three-check-practice-external-section-v1` | 同じ判断の範囲 | 外分比に合わせた係数と分母の差を用いる。点の位置と比の数値が変わった。 |
| `chapter-three-check-practice-perpendicular-line-v1` | 同じ判断の範囲 | どちらも0でない有限の傾きが与えられる。負の逆数と通る点から直線を決める。 |
| `chapter-three-check-practice-circle-line-position-v1` | 同じ判断の範囲 | 円と直線の位置関係の言い換え。直線と中心との距離や交点の計算に使う条件も同じ。 |
| `chapter-three-check-practice-tangents-from-point-v1` | 同じ判断の範囲 | 円の外にある点から接線をすべて求める。点は中心と同じ高さにあり、両問とも鉛直な接線は生じない。 |
| `chapter-three-check-practice-distance-ratio-locus-v1` | 同じ判断の範囲 | 距離の比から軌跡を求め、逆向きも確かめる。基準の二点が並ぶ方向が変わった。 |
| `trig-synthesis-check-check-sector-v1` | 同じ判断の範囲 | 「弧長」を「弧の長さ」とした。半径、中心角、求める量は同じ。 |
| `trig-synthesis-check-check-recover-v1` | 同じ判断の範囲 | 数式の空白と読点を整えた。象限で符号を決め、正弦と正接を求める点は同じ。 |
| `trig-synthesis-check-check-double-equation-v1` | 同じ判断の範囲 | 2倍した角の範囲に合わせ、指定された範囲の解をすべて取る。同じ式と範囲を使う。 |
| `trig-synthesis-check-check-half-angle-v1` | 同じ判断の範囲 | 半角の三つの値を求める。角度の範囲と、そこから決める符号も同じ。 |
| `chapter-five-check-rational-power-basic-v1` | 新しい判断 | 分数指数の計算に、指数が負のとき逆数を取る操作が加わった。 |
| `chapter-five-check-exp-decreasing-inequality-basic-v1` | 判断が分かれる | 1より小さい底で不等号の向きを変える判断は共通。負の指数への変換と境界を含む扱いが加わる。 |
| `chapter-five-check-base-change-value-basic-v1` | 判断が分かれる | 指数に直す手順は共通。1より小さい底で、真数が1を超えるときの負の指数を扱えるかを見る。 |
| `chapter-five-check-log-sum-equation-basic-v1` | 同じ判断の範囲 | 真数条件を先に確認し、対数の和を積の対数に直して、条件に合わない解を除く。 |
| `chapter-five-check-growth-count-basic-v1` | 判断が分かれる | 回数を常用対数で挟む方針は共通。最初の量が1でなくなり、初期値で割って倍率の条件に直す。 |
| `chapter-six-check-practice-derivative-at-point-1-v1` | 同じ判断の範囲 | 同じ関数と点から、定義に従って差商の極限を求める。 |
| `chapter-six-check-practice-tangent-line-1-v1` | 同じ判断の範囲 | 同じ曲線と接点で、接点の座標と傾きから接線を求める。 |
| `chapter-six-check-practice-closed-interval-extrema-1-v1` | 同じ判断の範囲 | 関数も閉区間も同じ。端点と内部の候補を比べ、同じ最大値を取る点をすべて挙げる。 |
| `chapter-six-check-practice-equation-root-count-1-v1` | 同じ判断の範囲 | 増減で区切り、極値で軸に触れた解を一度だけ数える。接する位置が極小点から極大点に替わった。 |
| `chapter-seven-check-practice-initial-value-1-v1` | 同じ判断の範囲 | 同じ導関数から原始関数を求め、指定された関数値から積分定数を決める。 |
| `chapter-seven-check-practice-reverse-bounds-1-v1` | 同じ判断の範囲 | 同じ定積分で、上下の端を入れ替えたときの符号を問う。 |
| `chapter-seven-check-practice-axis-split-1-v1` | 新しい判断 | 直線も区間も同じ。符号と区間分けの指示がなくなり、面積を求める前に自分で分ける場所を探す。 |
| `chapter-seven-check-practice-between-split-1-v1` | 新しい判断 | 交点と上下を調べる指示がなくなった。自分で二曲線の上下が入れ替わることに気づく必要がある。 |

### 数学Ⅰ　章末の最初の組

| 設問ID | 比較 | どこで違いが出るか |
| --- | --- | --- |
| `m1-number-expression-check-practice-m1-real-numbers-classification-v1` | 判断が分かれる | 整数が有理数でもあるという分類は共通。分数で書かれた数を見た目だけで分類しないかを見る。 |
| `m1-number-expression-check-practice-m1-quadratic-factorization-nonmonic-v1` | 判断が分かれる | 因数分解は共通。今回は候補も示され、一次の係数まで合うかを検算すれば可否を答えられる。誤りの理由の記述までは求めていない。 |
| `m1-number-expression-check-practice-m1-square-roots-principal-v1` | 判断が分かれる | 平方根が負にならない点は共通。負の数を入れたとき、答えを符号付きの文字で説明できるかを見る。 |
| `m1-number-expression-check-practice-m1-simultaneous-inequalities-singleton-v1` | 新しい判断 | 共通範囲を取る前に、二つの不等式をそれぞれ解いて端点を決める。 |
| `m1-sets-logic-check-m1-set-operations-intersection-1-v1` | 判断が分かれる | 共通部分を取る操作は共通。0を要素に持つ集合と、要素を持たない集合を区別できるかを見る。 |
| `m1-sets-logic-check-m1-statements-counterexamples-counterexample-1-v1` | 新しい判断 | 以前は偽と分かっていた。今回は命題の真偽から調べ、仮定を満たして結論を満たさない数を選ぶ。 |
| `m1-sets-logic-check-m1-condition-negation-quantifier-1-v1` | 新しい判断 | 「すべて」を否定して不等号も変え、その文が成り立つ具体的な整数を選ぶ。 |
| `m1-sets-logic-check-m1-proof-contrapositive-choose-parity-contra-1-v1` | 同じ判断の範囲 | 結論の偶奇を手がかりに証明方法を選び、その選択を説明する。扱う式と偶奇が変わった。 |
| `m1-quadratics-check-m1-function-values-function-uniqueness-1-v1` | 新しい判断 | 対応を追加した後にも同じ入力に出力が一つかを判断する。別の入力が同じ出力を持つ場合と区別する。 |
| `m1-quadratics-check-m1-completing-square-integer-completion-1-v1` | 新しい判断 | 平方完成の計算に加え、なぜ定数を調整するのかを説明する。候補の可否を答えるだけでは終わらない。 |
| `m1-quadratics-check-m1-interval-extrema-axis-outside-1-v1` | 同じ判断の範囲 | 軸が区間外にある放物線の両端を調べる。開く向きと軸の位置が変わっても比べる対象は同じ。 |
| `m1-quadratics-check-m1-quadratic-factor-equation-unsafe-division-1-v1` | 同じ判断の範囲 | 文字で割ると0を解から落とす危険に気づき、0も含む解を求める。 |
| `m1-quadratics-check-m1-quadratic-model-rectangle-model-1-v1` | 同じ判断の範囲 | 周からもう一辺を表して面積を作り、両辺の長さが正になる範囲を取る。 |
| `m1-trigonometry-check-m1-trig-sides-angles-side-from-angle-4-v1` | 判断が分かれる | 斜辺と既知の辺から比を選ぶ点は共通。注目する角を替えると、対辺から隣辺へ読み替える必要がある。 |
| `m1-trigonometry-check-m1-triangle-choice-choose-triangle-method-1-v1` | 判断が分かれる | 以前は直角だったので三平方の定理でも解けた。旧問で余弦定理を選んでいたなら、二辺と挟む角を使う判断は共通。 |
| `m1-trigonometry-check-m1-triangle-area-triangle-area-1-v1` | 判断が分かれる | 二辺と挟む角で面積を求める点は共通。鈍角の正弦に読み替えられるかを見る。 |
| `m1-data-analysis-check-m1-histogram-class-frequency-1-v1` | 判断が分かれる | 階級の端の扱いは共通。以前の記録はすべて異なり、同じ5分の二人を別々に数える必要に気づけるかは分からない。 |
| `m1-data-analysis-check-m1-representative-values-pooled-mean-1-v1` | 同じ判断の範囲 | 人数に応じて合計に戻してから平均を取る。二つの平均の単純な平均が正しいかも、計算結果から分かる。 |
| `m1-data-analysis-check-m1-correlation-coefficient-correlation-domain-1-v1` | 新しい判断 | 与えられた標準偏差の確認から、データの一方が定数だと見抜き、相関係数が0の場合と定義できない場合の区別に進む。 |
| `m1-data-analysis-check-m1-hypothesis-thinking-simulation-decision-1-v1` | 判断が分かれる | あらかじめ示された判定規則を使う点は共通。今回はちょうど境界に当たり、「以下」の等号が結論を決める。 |

### 数学A　章末の最初の組

| 設問ID | 比較 | どこで違いが出るか |
| --- | --- | --- |
| `ma-counting-check-ma-changing-options-unequal-options-1-v1` | 同じ判断の範囲 | パンが異なれば同じ飲み物でも別のセットとして数える。前から答えに必要だった和の法則の根拠を具体化した。 |
| `ma-counting-check-ma-circular-permutation-circle-1-v1` | 判断が分かれる | 回転だけを同一視する点は共通。旧問では裏返しを別扱いすると明示しており、今回は自分でその意味を読む。 |
| `ma-counting-check-ma-order-or-selection-arrange-method-1-v1` | 同じ判断の範囲 | 棚の並びでは順序を区別する理由も以前から問うている。2で割るという提案が加わっても判断は同じ。 |
| `ma-probability-check-ma-events-coin-event-2-v1` | 新しい判断 | 「ちょうど」から「少なくとも」へ変わった。表が2回の結果も条件を満たすかを判断する。 |
| `ma-probability-check-ma-probability-union-union-2-v1` | 同じ判断の範囲 | 同じ番号札から二つの倍数の和集合を求める。6と12の重なりは旧問でも一度だけ数える必要がある。 |
| `ma-probability-check-ma-independent-trials-dependence-2-v1` | 新しい判断 | 戻さずに引くので、最初の情報で2回目に残る偶数札と全体の枚数が変わる。 |
| `ma-probability-check-ma-expected-profit-net-profit-1-v1` | 同じ判断の範囲 | 参加費を引いた利益の期待値は以前にも問われた。損をする確率や1回の受取額との違いは今回の対象外。 |
| `ma-plane-geometry-check-ma-area-ratios-squared-ratio-2-v1` | 新しい判断 | 面積比を作ったあと、与えられた面積の和をその比に配分する。 |
| `ma-plane-geometry-check-ma-menelaus-outer-ratio-2-v1` | 新しい判断 | 三つの比の積を使う計算から、延長の向きだけで長さの大小を判断する問いに変わった。 |
| `ma-plane-geometry-check-ma-common-tangents-external-common-2-v1` | 新しい判断 | 接点間の長さを出す前に、半径の和と差のどちらを使う配置で長くなるか比べる。 |
| `ma-plane-geometry-check-ma-geometry-converses-converse-ceva-1-v1` | 同じ判断の範囲 | 両版とも三点は各辺の内点で、比の積が1になるので三直線は一点で交わる。改修版は使う定理の逆を指定している。 |
| `ma-space-construction-check-ma-construction-division-construct-ratio-2-v1` | 判断が分かれる | 等分数を内分比の和から決める原理は共通。与えられた作図手順の誤りを指摘する形に変わった。 |
| `ma-space-construction-check-ma-space-lines-edge-position-1-v1` | 新しい判断 | 同一平面内の平行な辺から、交わらず向きも異なる辺へ変わった。端点の有無だけで判定できない。 |
| `ma-space-construction-check-ma-solid-sections-corner-section-2-v1` | 同じ判断の範囲 | 三辺の中点を結ぶ正三角形を見つけて辺の長さを出せば、周の長さはその合計。作図は求めない。 |
| `ma-integers-check-ma-prime-factorization-divisor-count-2-v1` | 新しい判断 | 全約数から偶数だけに絞るため、素因数2の指数として0を除く。 |
| `ma-integers-check-ma-integer-count-conditions-positive-solutions-2-v1` | 判断が分かれる | 正の整数に0を含めないことは共通。以前は注意書きにあった条件を自分で説明できるかを見る。 |
| `ma-integers-check-ma-terminating-recurring-finite-criterion-2-v1` | 判断が分かれる | 約分後の分母で判断する点は共通。約分が必要という指示がなくなり、同じ分母でも結果が分かれる二例が並ぶ。 |
| `ma-integers-check-ma-mathematics-activities-stone-strategy-1-v1` | 新しい判断 | 勝てる初手を選ぶことから、指定された初手の後にどちらが相手に3の倍数を残せるか考える問いに変わった。 |

### 数学B　章末の最初の組

| 設問ID | 比較 | どこで違いが出るか |
| --- | --- | --- |
| `mb-sequences-check-mb-sequence-terms-term-2-v1` | 新しい判断 | 第何項かを指定する向きと、項の値から番号を求める向きを区別する。 |
| `mb-sequences-check-mb-sigma-expand-2-v1` | 判断が分かれる | 添字の範囲から全項を出す作業は共通。0から始まるときに上端の数字と項数を区別できるかを見る。 |
| `mb-sequences-check-mb-differences-odd-2-v1` | 同じ判断の範囲 | 初項に、求める項の一つ前までの差を順に加える。初項と足す回数が変わった。 |
| `mb-recurrence-check-mb-recurrence-add-2-v1` | 新しい判断 | 初項が与えられない。第2項から一度さかのぼって初項を求める。 |
| `mb-recurrence-check-mb-sum-to-term-joins-2-v1` | 同じ判断の範囲 | 和の差から一般項を求め、差を使えない初項を別に調べる。旧問の正しい解決にも必要な点を明記した。 |
| `mb-recurrence-check-mb-induction-identities-sum-2-v1` | 同じ判断の範囲 | 次の項を加えて帰納法の仮定を使う。加える項を示すことは旧問の証明にも含まれる。 |
| `mb-distributions-check-mb-random-variable-point-2-v1` | 新しい判断 | 与えられた分布を読むことから、同じ絶対値を取るカードを集めて確率を作ることに変わった。 |
| `mb-distributions-check-mb-expectation-mean-2-v1` | 新しい判断 | 確率変数の値がそのまま与えられていた。賞金から代金を差し引いて損益を作る必要がある。 |
| `mb-distributions-check-mb-binomial-distribution-exact-2-v1` | 判断が分かれる | 成功の回数を固定する点は共通。成功と失敗が同確率の硬貨では、各並びの重みの違いを考えずに済む。 |
| `mb-inference-check-mb-sampling-target-2-v1` | 新しい判断 | 全校の人数と調べたい集団の人数が異なる。調査の目的から母集団を絞る。 |
| `mb-inference-check-mb-mean-interval-known-2-v1` | 新しい判断 | 信頼区間に使う標準偏差が直接与えられず、母分散から正の平方根を取る。 |
| `mb-inference-check-mb-two-sided-test-mean-2-v1` | 同じ判断の範囲 | 既知の母標準偏差を使い、標準化した値を両側の境界と比較する。検定の結論が変わっても手順は同じ。 |
| `mb-society-check-mb-compound-growth-simple-2-v1` | 判断が分かれる | 単利では元金が一定という根拠は共通。公式で総額を出せた生徒が、2年目の計算に誤りを見つけられるかを見る。 |
| `mb-society-check-mb-data-function-slope-2-v1` | 新しい判断 | 点が座標で与えられなくなった。時刻の単位を時間にそろえ、傾きを区間の平均の速さと読む。 |
| `mb-society-check-mb-survey-simulation-design-2-v1` | 判断が分かれる | 再現方法を考える点は共通。結果を使い回すと独立にならない理由を、旧問でどこまで説明したかによる。 |

### 数学C　章末の最初の組

| 設問ID | 比較 | どこで違いが出るか |
| --- | --- | --- |
| `mc-vectors-check-mc-vector-components-reverse-2-v1` | 新しい判断 | 成分の差からベクトルを求めたあと、正の実数倍かどうかで同じ向きを判定する。 |
| `mc-vectors-check-mc-vector-dot-components-2-v1` | 新しい判断 | 内積を求める力に、垂直だから内積を0と置くという条件の選択が加わった。 |
| `mc-vectors-check-mc-vector-division-internal-2-v1` | 新しい判断 | 比から内分点を求める問題が、与えられた点から二つの距離の比を決める問題に変わった。 |
| `mc-space-check-mc-space-coordinates-projection-2-v1` | 新しい判断 | 平面からの距離は符号を持たない。距離から元の点を戻すとき、平面の両側を調べる。 |
| `mc-space-check-mc-space-division-division-2-v1` | 判断が分かれる | 内分点を計算し、提示された点の座標と比べればよい。一つの座標が合わないだけで否定できると説明できるかを見る。 |
| `mc-complex-check-mc-complex-point-point-2-v1` | 新しい判断 | 絶対値から虚部の候補を二つ求め、第4象限という条件で符号を決める。 |
| `mc-complex-check-mc-complex-polar-quadrant-2-v1` | 判断が分かれる | 偏角を求める操作は共通。基準角だけでは第3象限の角を決められず、以前の第1象限の正答だけでは区別しにくい。 |
| `mc-complex-check-mc-complex-rotation-left-2-v1` | 判断が分かれる | 中心を引いて回し、中心を足す計算は共通。正しい点と比較すれば判定でき、誤った計算の原因までは求めていない。 |
| `mc-conics-check-mc-parabola-horizontal-2-v1` | 新しい判断 | 式から焦点と準線を読む向きが逆になり、焦点の位置と準線から式と開く向きを決める。 |
| `mc-conics-check-mc-conic-shift-parabola-2-v1` | 新しい判断 | 移動した式を読むことから、指定された頂点に合わせて自分で移動後の式を作ることに変わった。 |
| `mc-curves-check-mc-parametric-elimination-range-2-v1` | 判断が分かれる | 文字を消去して範囲を残す方針は共通。負の値も含む区間で両端の開閉を別々に判定できるかを見る。 |
| `mc-curves-check-mc-polar-coordinates-cartesian-2-v1` | 判断が分かれる | 直交座標に直す手順は同じ。第4象限で縦座標の符号が変わることを使って、同じ点か比べる。 |
| `mc-representation-check-mc-data-representation-pareto-2-v1` | 新しい判断 | 累積比率を計算する段階が指定されていた。今は基準を初めて超えるか、ちょうど満たす位置を選ぶ。 |
| `mc-representation-check-mc-matrix-table-read-2-v1` | 新しい判断 | 行と列を読むことに加え、同じ商品の列を固定して店どうしの差を求める。店の合計とは参照する方向が違う。 |

### 中学数学　章末の最初の組

| 設問ID | 比較 | どこで違いが出るか |
| --- | --- | --- |
| `jr-numbers-check-jr-order-powers-power-2-v1` | 新しい判断 | 二つの値を計算する問いから、負号を底に含める括弧を自分で置き、二乗が正になる理由まで説明する問いに変わった。 |
| `jr-numbers-check-jr-ratio-percent-percent-2-v1` | 新しい判断 | 値引き後は定価の8割。定価から支払額を出す向きが逆になり、掛けるか割るかを選ぶ。 |
| `jr-algebra-check-jr-like-terms-distribute-2-v1` | 新しい判断 | 正の係数の展開から、負数を引く項に掛けたときの符号の誤りを説明する問いに変わった。 |
| `jr-algebra-check-jr-factorization-common-2-v1` | 新しい判断 | 共通因数でくくる操作に、括弧の中が整数なので倍数といえるという根拠が加わった。 |
| `jr-equations-check-jr-linear-equation-linear-2-v1` | 新しい判断 | 解を求めるだけでは、両辺を割るときに左辺のすべての項を割る必要を説明できるか分からない。 |
| `jr-equations-check-jr-quadratic-equation-zero-product-2-v1` | 新しい判断 | 積の形が与えられなくなった。両辺を文字で割ると解の0を失うことにも気づく必要がある。 |
| `jr-functions-check-jr-proportion-direct-2-v1` | 新しい判断 | 比例の式を作ったあと、入力の増加量が出力の増加量と同じになるか、比例定数から判断する。 |
| `jr-functions-check-jr-quadratic-function-rate-2-v1` | 新しい判断 | 両端の高さが等しいことと、区間全体での変化の割合が0になることを結びつける。 |
| `jr-geometry-check-jr-angles-triangle-2-v1` | 新しい判断 | 内角の和に加え、合同式の文字の順から対応する頂点と辺を読む。 |
| `jr-geometry-check-jr-area-volume-volume-2-v1` | 新しい判断 | 角錐と角柱の体積を等しくするために、体積の係数から高さの比を逆に求める。 |
| `jr-data-check-jr-frequency-quartiles-relative-2-v1` | 新しい判断 | 人数と割合の大小が逆になる。母数の違う二組をどの割合で比べるかを説明する。 |
| `jr-data-check-jr-probability-count-2-v1` | 新しい判断 | 赤玉の個数と、赤玉を引く確率の大小が逆になる。全体の個数と合わせて袋を選ぶ。 |

## ウォームアップ

### 数学Ⅲ　ウォームアップ

| 設問ID | 比較 | どこで違いが出るか |
| --- | --- | --- |
| `m3-sequence-rational-limit-1-v1` | 同じ判断の範囲 | 分母が大きくなる二数列の極限を問う。変数をどう近づけるかを明示した。 |
| `m3-sequence-rational-limit-2-v1` | 同じ判断の範囲 | 数列の振る舞いを問う。添字を限りなく大きくすると指定した。 |
| `m3-geometric-series-1-v1` | 同じ判断の範囲 | 等比数列として列挙し、和の計算と区別した。初項と公比を読む点は同じ。 |
| `m3-limit-and-value-1-v1` | 同じ判断の範囲 | 0の表記と求める文字を明確にした。同じ分母を0にする値を求める。 |
| `m3-exponential-log-limits-1-v1` | 同じ判断の範囲 | 対数の底を自然対数と明記した。その底自身の対数を求める点は同じ。 |
| `m3-power-derivatives-ready-2-v1` | 同じ判断の範囲 | 以前から必要だった平方根の指数への読み替えを明記した。指数から引く値も同じ。 |
| `m3-exponential-log-derivatives-ready-2-v1` | 同じ判断の範囲 | 真数条件を明示した。指定された底の対数を自然対数で表す手順は変わらない。 |
| `m3-integral-symmetry-ready-1-v1` | 同じ判断の範囲 | 関数の値の比較は以前から必要。偶奇性の名称は説明後に扱うので、ここでは判定名を求めない。 |
| `m3-signed-area-ready-1-v1` | 同じ判断の範囲 | 同じ一次式と区間を使い、0になる位置を求める。 |
| `m3-parametric-area-ready-2-v1` | 同じ判断の範囲 | 同じ区間で二次の単項式を積分する。定数倍だけが変わった。 |

### 数学Ⅱ　ウォームアップ

| 設問ID | 比較 | どこで違いが出るか |
| --- | --- | --- |
| `rational-product-1-v1` | 同じ判断の範囲 | 同じ分数式が0になる条件を問う。0の表記を整えた。 |
| `inequalities-1-v1` | 同じ判断の範囲 | 同じ平方について常に非負といえるかを選ぶ。すべての実数が対象と明記した。 |
| `quadratic-equations-0-v1` | 同じ判断の範囲 | 積が0になる条件を選ぶ。「少なくとも一方」として条件の意味を明確にした。 |
| `remainder-theorem-1-v1` | 同じ判断の範囲 | 余りの次数が割る式の次数より小さいことを使う。割られるものが多項式だと明示した。 |
| `higher-equations-0-v1` | 同じ判断の範囲 | 文字で割ると解を失うことを選ぶ。どの解を失うかを選択肢から省いた。 |
| `line-equations-ready-line-through-points-1-v1` | 同じ判断の範囲 | 点に名前を付けた。傾きを求める二点の座標も計算も同じ。 |
| `circle-completing-square-ready-circle-completing-square-1-v1` | 同じ判断の範囲 | 一次の係数を半分にして平方を作り、増えた定数を引く。変数と係数の符号が変わった。 |
| `locus-equations-ready-distance-ratio-locus-1-v1` | 同じ判断の範囲 | 距離の等式を二乗し、両辺が非負なので戻れると説明する。操作を明記した。 |
| `trig-angle-change-ready-quadrant-v1` | 同じ判断の範囲 | 同じ角の象限を判定し、その象限で余弦の符号を読む。 |
| `trig-angle-change-ready-complement-v1` | 同じ判断の範囲 | 余角の意味を明記した。直角との差をラジアンで出す点は同じ。 |
| `trig-graphs-ready-wave-v1` | 同じ判断の範囲 | 同じ三つの角に対して正弦の値を順に求める。 |
| `trig-addition-ready-angle-split-v1` | 同じ判断の範囲 | 式の見た目を整えた。同じ二つの角を足す。 |
| `trig-double-half-ready-half-range-v1` | 同じ判断の範囲 | 同じ範囲を半分にして、余弦の符号を決める。 |
| `trig-synthesis-check-ready-coefficients-v1` | 同じ判断の範囲 | 定数を明記した。同じ加法定理を使い、正弦と余弦の係数を読み取る。 |
| `trig-synthesis-check-ready-range-shift-v1` | 同じ判断の範囲 | 同じ閉区間の両端に同じ数を加えて範囲を移す。 |
| `trig-synthesis-check-check-ready-square-v1` | 同じ判断の範囲 | 同じ余弦の値から正弦の二乗を求める。分数の表記を整えた。 |

### 数学Ⅰ　ウォームアップ

| 設問ID | 比較 | どこで違いが出るか |
| --- | --- | --- |
| `m1-inequality-modeling-words-1-v1` | 新しい判断 | 「未満」を不等号で表すことに加え、与えられた長さの下限と同時に満たす範囲を答える。 |
| `m1-condition-negation-compare-1-v1` | 判断が分かれる | 同じ「以下」でも、以前の数の大小では等号を含める意味を分かっていなくても正答できた。 |
| `m1-domain-range-interval-membership-1-v1` | 同じ判断の範囲 | 下端の0を含むかが判断の対象。上端が変わっても0の扱いは変わらない。 |
| `m1-representative-values-data-order-1-v1` | 同じ判断の範囲 | 同じ値も一つずつ残して並べれば、個数もそのまま読める。重複した値を省かないことを確かめやすくした。 |

### 数学A　ウォームアップ

| 設問ID | 比較 | どこで違いが出るか |
| --- | --- | --- |
| `ma-counting-check-sum-ready-v1` | 同じ判断の範囲 | 一品だけ選ぶので二つの種類数を足す。個数を変えたため、掛けても同じ答えになる偶然はなくなった。 |
| `ma-counting-check-product-ready-v1` | 同じ判断の範囲 | 一つずつ選ぶので二つの種類数を掛ける。個数を変えたため、足しても同じ答えになる偶然はなくなった。 |
| `ma-plane-geometry-check-ready-2-v1` | 同じ判断の範囲 | 対頂角は等しく、隣り合う二角の和は180度になる。与えられた角度だけが変わった。 |
| `ma-space-construction-check-ready-1-v1` | 同じ判断の範囲 | 線分の両端から等距離の点を作り、垂直二等分線を引く。文の区切りを整えた。 |
| `ma-space-construction-check-ready-2-v1` | 同じ判断の範囲 | 角の両辺に対応する作図と根拠は共通。角の記号と語順を整えた。 |
| `ma-terminating-recurring-division-prep-1-v1` | 新しい判断 | 一つの割り算で余りを計算することから、可能な余りを範囲の両端に注意して列挙することに変わった。 |
