# 全教材の着眼点

生徒が新しい問題を見たときに、自分で何を判断できればよいかを教材ごとに一文で記します。右の欄は、その判断に使う定義、条件や図の見方です。手がかりを隠しても、少し条件の違う練習で同じ判断ができるかを確かめます。

平方完成では二つの帯を組み替えたときに増える面積を、連鎖律では二つの変化率を掛ける理由を示します。底の変換では底と真数の行き先を分けて追います。

`node scripts/audit-learning-paths.mjs` で、この表と教材の順序、冒頭の設問、復習先、例題と章末の最初の組を照合できます。画面での検証方法は [制作・点検指示書](EDITORIAL_PRINCIPLES.md) を参照してください。

## 数学III

| 教材 | 生徒が身につける判断 | 解き方を選ぶ手がかり |
| --- | --- | --- |
| [関数に数や式を代入する](https://naoki-kitano.github.io/Math-site/learn/m3-function-input.html) | 関数の入力全体を括弧で置き換える。 | 式を代入するときは、入力全体を一組の括弧で囲みます。 |
| [定義域と値域を区別する](https://naoki-kitano.github.io/Math-site/learn/m3-domain-range.html) | 許される入力と、実際に取れる出力を分ける。 | 使える入力を先に定め、その入力から届く高さを調べます。 |
| [分数関数のグラフを読む](https://naoki-kitano.github.io/Math-site/learn/m3-rational-functions.html) | 分数を基本形に直して漸近線と枝の位置を決める。 | 分子を分母の倍数と余りに分けると、グラフをどこへ移したかが見えます。 |
| [無理関数のグラフを読む](https://naoki-kitano.github.io/Math-site/learn/m3-radical-functions.html) | 根号の条件から端点とグラフの向きを決める。 | 根号の中が $0$ になる位置から、実数の入力が続く向きを読みます。 |
| [合成関数の計算順を読む](https://naoki-kitano.github.io/Math-site/learn/m3-composition.html) | 最後の操作を手掛かりに合成の順を決める。 | 内側の出力が、そのまま外側の入力になります。 |
| [合成関数の定義域を調べる](https://naoki-kitano.github.io/Math-site/learn/m3-composition-domain.html) | 内側の定義域と外側に渡せる出力を重ねる。 | 内側を計算でき、その出力を外側に入れられる範囲を探します。 |
| [逆関数を入力と出力から考える](https://naoki-kitano.github.io/Math-site/learn/m3-inverse-functions.html) | 入力を一意に戻せる範囲と平方根の符号を選ぶ。 | 出力から入力が一つに決まる範囲で、二つの役割を入れ替えます。 |
| [グラフから方程式と不等式を読む](https://naoki-kitano.github.io/Math-site/learn/m3-graph-equations.html) | 定義域を決め、交点と上下関係から解を読む。 | 同じ横座標で高さを比べると、等号は交点、不等号は上下関係として読めます。 |
| [第1章を振り返る](https://naoki-kitano.github.io/Math-site/learn/m3-functions-check.html) | 式の変形や逆対応で元の制限が残るか確認する。 | 式を簡単にしたあとも、元の式に入れられる値を確かめます。 |
| [一般項と部分和を区別する](https://naoki-kitano.github.io/Math-site/learn/m3-sequence-basics.html) | 添字が示す一項と、初項からの和を区別する。 | $a_n$ は一つの項、$S_n$ は初項からその項までの合計です。 |
| [収束と発散を読み分ける](https://naoki-kitano.github.io/Math-site/learn/m3-sequence-convergence.html) | 項が一定値に収まるか、増大・振動するか判断する。 | 先の項が一つの値にどこまでも近づくかを調べます。 |
| [分数の数列を読みやすく直す](https://naoki-kitano.github.io/Math-site/learn/m3-sequence-rational-limit.html) | 分母の次数に合わせ、極限で残る量を読む。 | 分子と分母を分母の最高次の項で割ると、極限で残る項が見えます。 |
| [根号の差を有理化する](https://naoki-kitano.github.io/Math-site/learn/m3-sequence-radical-limit.html) | 根号の差を和との積にして残る次数を見抜く。 | 根号の和を掛けると、二乗の差になり、共通の項が消えます。 |
| [等比数列の大きさと符号を見る](https://naoki-kitano.github.io/Math-site/learn/m3-geometric-sequence-limit.html) | 公比の絶対値と符号から収束の有無を決める。 | 項の大きさは公比の絶対値倍になります。公比が負なら、$0$ でない項の符号は交互に変わります。 |
| [値の範囲ではさむ](https://naoki-kitano.github.io/Math-site/learn/m3-sequence-squeeze.html) | 振動する部分を上下から抑え、同じ極限を見つける。 | 上下の境界が同じ値に近づけば、その間にある項もそこへ近づきます。 |
| [無限級数を部分和で考える](https://naoki-kitano.github.io/Math-site/learn/m3-infinite-series-meaning.html) | 無限和の収束を部分和の極限で判定する。 | 無限に足す前に、最初の $n$ 項を足した値の行き先を見ます。 |
| [無限等比級数の条件を確かめる](https://naoki-kitano.github.io/Math-site/learn/m3-geometric-series.html) | 初項と公比を調べ、無限和の公式を使えるか決める。 | 部分和を公比倍して一項ずらすと、引き算で両端だけが残ります。 |
| [部分和で消える項を見つける](https://naoki-kitano.github.io/Math-site/learn/m3-telescoping-series.html) | 差の形を探し、有限和の両端に残る項を決める。 | 各項を差に分け、隣り合う項のどの部分が消えるかを追います。 |
| [漸化式から収束を確かめる](https://naoki-kitano.github.io/Math-site/learn/m3-recurrence-limit.html) | 極限の候補を求めた後、差が $0$ に収束するかを確かめる。 | 極限の候補との差が $0$ に近づけば、元の数列はその候補に収束します。 |
| [数列と級数を自分で確かめる](https://naoki-kitano.github.io/Math-site/learn/m3-sequences-check.html) | 項・部分和・根号の差から扱う対象と手法を選ぶ。 | 極限を取るのが一つの項か、部分和かを最初に見分けます。 |
| [関数値と極限値](https://naoki-kitano.github.io/Math-site/learn/m3-limit-and-value.html) | 関数値と近づく高さを別々に求める。 | 点そのものの高さと、その近くでグラフが向かう高さを見分けます。 |
| [左右から近づく極限](https://naoki-kitano.github.io/Math-site/learn/m3-one-sided-limits.html) | 左右から異なる式を使い、極限が一致するか比べる。 | 点の右からと左からで、グラフが同じ高さに近づくかを見ます。 |
| [代入で求まる極限](https://naoki-kitano.github.io/Math-site/learn/m3-direct-substitution.html) | 商・根号の条件を調べ、代入で決まるか選ぶ。 | 連続な式では、その点で式が定義されていれば代入で極限が求まります。 |
| [因数分解と不定形](https://naoki-kitano.github.io/Math-site/learn/m3-factorization-limits.html) | 極限を変えずに消せる共通因子を決める。 | 近づく点以外で共通因子を消し、その近くの値を読みます。 |
| [有理化と通分](https://naoki-kitano.github.io/Math-site/learn/m3-rationalizing-limits.html) | 共役な和を掛けるか通分するかを式から選ぶ。 | 根号の和を掛けたり通分したりして、分母と一緒に消える因子を探します。 |
| [無限遠と式の主要項](https://naoki-kitano.github.io/Math-site/learn/m3-limits-at-infinity.html) | 無限遠の向きで根号から出す符号を選ぶ。 | 最高次の項でくくると、残る倍率が見えます。根号から取り出す量は絶対値です。 |
| [三角関数の基本極限](https://naoki-kitano.github.io/Math-site/learn/m3-trigonometric-limits.html) | 角と分母をそろえて外に残る係数を決める。 | 正弦の角と分母をそろえると、基本極限の外に残る倍率が見えます。 |
| [自然対数への入口](https://naoki-kitano.github.io/Math-site/learn/m3-e-and-natural-log.html) | 自然対数と指数の逆対応から値と真数条件を決める。 | 自然対数は、底 $e$ を何乗すればその数になるかを表します。 |
| [指数・対数の基本極限](https://naoki-kitano.github.io/Math-site/learn/m3-exponential-log-limits.html) | 指数や対数の中身を基本極限と同じ変数でそろえる。 | 中身と分母を同じ変数にそろえ、どの倍率が残るかを見ます。 |
| [連続性と点のつながり](https://naoki-kitano.github.io/Math-site/learn/m3-continuity.html) | 左右の極限と点での値から連続性を決める。 | 近づく高さと点の値が一致すると、その点で連続です。 |
| [中間値の定理と解の存在](https://naoki-kitano.github.io/Math-site/learn/m3-intermediate-value.html) | 区間の連続性と端の符号から解の存在を判断する。 | 連続な関数の値が負から正に変われば、途中で必ず $0$ を通ります。 |
| [関数の極限・章末確認](https://naoki-kitano.github.io/Math-site/learn/m3-function-limits-check.html) | 式の形と区間条件から極限の計算・存在証明の手段を選ぶ。 | 式の近くの値、点の値、区間の両端の値を、問いに応じて読み分けます。 |
| [微分係数と導関数](https://naoki-kitano.github.io/Math-site/learn/m3-derivative-meaning.html) | 二点の平均変化率から一点の微分係数と導関数を区別する。 | 二点を結ぶ直線の傾きが、二点を近づけるとどう変わるかを見ます。 |
| [差商から導く微分](https://naoki-kitano.github.io/Math-site/learn/m3-derivative-definition.html) | 差商の分子の増分を取り出せる変形を選ぶ。 | 差商の分子から入力の増分をくくり出すと、極限を取れる形になります。 |
| [連続性と微分可能性](https://naoki-kitano.github.io/Math-site/learn/m3-differentiability.html) | 左右の差商が同じ有限値に近づくか見分ける。 | グラフがつながっていても、左右の傾きが違う点では微分できません。 |
| [累乗の微分](https://naoki-kitano.github.io/Math-site/learn/m3-power-derivatives.html) | 根号・逆数を累乗に直し、微分できる範囲を決める。 | 根号や逆数を累乗に直すと、微分前の指数が係数に現れます。 |
| [三角関数の微分](https://naoki-kitano.github.io/Math-site/learn/m3-trigonometric-derivatives.html) | 弧度法の導関数の符号と正接の定義範囲を確認する。 | 弧度法で余弦を微分すると、正弦に負号が付きます。 |
| [指数・対数関数の微分](https://naoki-kitano.github.io/Math-site/learn/m3-exponential-log-derivatives.html) | 変数の位置と対数の底から微分する式を選ぶ。 | 変数が指数にあるか、対数の真数にあるかを読み分けます。 |
| [積の微分](https://naoki-kitano.github.io/Math-site/learn/m3-product-derivative.html) | 積の変化を二つの因子の変化に分ける。 | 二つの因子がそれぞれ変わるため、積の導関数には二つの項が現れます。 |
| [商の微分](https://naoki-kitano.github.io/Math-site/learn/m3-quotient-derivative.html) | 商を積の等式に戻し、分子の引き算の順を決める。 | 商と分母の積が分子に等しいことから、商の微分の引き算が決まります。 |
| [合成関数の微分](https://naoki-kitano.github.io/Math-site/learn/m3-chain-rule.html) | 連鎖律の二つの因子に内側と外側の導関数を対応させる。 | 入力の変化を内側、外側の順に伝えるので、二つの変化率を掛けます。 |
| [三角・指数・対数の合成](https://naoki-kitano.github.io/Math-site/learn/m3-chain-rule-functions.html) | 最後に作用する関数を見つけ、その導関数に内側の変化率を掛ける。 | 内側の式に名前を付けると、どの関数を何で微分するかが見えます。 |
| [微分前の式整理](https://naoki-kitano.github.io/Math-site/learn/m3-simplify-before-derivative.html) | 元の定義域を保ったまま微分しやすい式に直す。 | 同じ関数をより短い式で表せるときは、元の定義域を残してから微分します。 |
| [対数を使う微分](https://naoki-kitano.github.io/Math-site/learn/m3-logarithmic-differentiation.html) | 底と指数がともに変数なら対数で積に直す。 | 底と指数がともに変わるとき、対数を取ると指数を積の因子に移せます。 |
| [方程式から求める微分](https://naoki-kitano.github.io/Math-site/learn/m3-implicit-derivative.html) | 関係式を微分して未知の変化率を取り出す。 | 関係式を $x$ で微分すると、$y$ を含む項には $y$ の変化率が現れます。 |
| [逆関数の微分](https://naoki-kitano.github.io/Math-site/learn/m3-inverse-derivative.html) | 元の点と逆関数の点を特定し、傾きの逆数を取れるか判断する。 | 入力と出力を交換すると、同じ二点の縦と横の変化も入れ替わります。 |
| [媒介変数と傾き](https://naoki-kitano.github.io/Math-site/learn/m3-parametric-derivative.html) | 媒介変数に対する二つの変化率から接線の傾きを求める。 | 横方向の変化率が $0$ でないとき、縦の変化率をそれで割ると傾きが出ます。 |
| [第二次導関数](https://naoki-kitano.github.io/Math-site/learn/m3-second-derivative.html) | 元の関数と傾きを表す関数を区別して再び微分する。 | 傾きの増え方を見るには、導関数をもう一度微分します。 |
| [式の構造と微分法](https://naoki-kitano.github.io/Math-site/learn/m3-choose-derivative.html) | 最も外側の演算から、積・商・合成の適用順を決める。 | 式全体の最後の操作を見ると、最初に使う微分法を選べます。 |
| [微分法の総合確認](https://naoki-kitano.github.io/Math-site/learn/m3-derivatives-check.html) | 式の構造に応じて微分法を組み合わせる。 | 何を何で微分するかを定め、式のいちばん外側からたどります。 |
| [接点と接線](https://naoki-kitano.github.io/Math-site/learn/m3-tangent-at-point.html) | 接線に必要な接点と傾きを別々に求める。 | 接点の高さは元の関数で、そこでの傾きは導関数で求めます。 |
| [接線に垂直な法線](https://naoki-kitano.github.io/Math-site/learn/m3-normal-line.html) | 接線の向きから法線を決め、接線が水平なら垂直な直線を選ぶ。 | 接点で接線を直角に回すと、法線の向きが決まります。 |
| [接点が未知の接線](https://naoki-kitano.github.io/Math-site/learn/m3-unknown-contact.html) | 指定点と接点を区別し、未知の接点を条件から求める。 | 接点を文字で置き、そこに引いた接線が指定の点を通る条件を作ります。 |
| [接線による一次近似](https://naoki-kitano.github.io/Math-site/learn/m3-linear-approximation.html) | 計算しやすい近くの点を選び、接線の高さで近似する。 | 基準点の高さに、そこからの横の変化と接線の傾きの積を加えます。 |
| [平均値の定理](https://naoki-kitano.github.io/Math-site/learn/m3-mean-value-theorem.html) | 定理の仮定を調べ、弦に平行な接線の位置を決める。 | 両端を結ぶ直線と平行な接線を、区間の途中で探します。 |
| [導関数の符号と極値](https://naoki-kitano.github.io/Math-site/learn/m3-monotonicity-extrema.html) | 導関数の符号の切り替わりから極値を判断する。 | 導関数の符号を左右で比べると、増加と減少の切り替わりが見えます。 |
| [最大値・最小値と定義域](https://naoki-kitano.github.io/Math-site/learn/m3-global-extrema.html) | 定義域に含まれる端と内部の候補を比較する。 | 定義域に含まれる端点も候補に加え、元の関数の値を比べます。 |
| [凹凸と変曲点](https://naoki-kitano.github.io/Math-site/learn/m3-concavity-inflection.html) | 傾きの増減が切り替わるところを変曲点と判定する。 | 接線の傾きが増える側と減る側の境で、曲線の曲がり方が変わります。 |
| [極限・増減・凹凸とグラフ](https://naoki-kitano.github.io/Math-site/learn/m3-curve-sketch.html) | 定義域・増減・凹凸・極限の情報を合わせて概形を決める。 | 定義域の切れ目で区切り、増減・凹凸・端の振る舞いをつなぎます。 |
| [解の存在と個数](https://naoki-kitano.github.io/Math-site/learn/m3-roots-existence-count.html) | 解の存在と一意性を別々の条件から示す。 | 単調な区間ごとに横軸との交点を数え、境目の解を一度だけ数えます。 |
| [差の最小値と不等式](https://naoki-kitano.github.io/Math-site/learn/m3-derivative-inequalities.html) | 差の最小値から不等式と等号条件を証明する。 | 両辺の差を一つの関数にすると、その最小値から大小を判断できます。 |
| [位置・速度・加速度](https://naoki-kitano.github.io/Math-site/learn/m3-velocity-acceleration.html) | 速度の符号・大きさ・変化率から運動の向きと速さを判断する。 | 速度の符号は動く向き、速度の絶対値は速さを表します。 |
| [条件から作る最大・最小](https://naoki-kitano.github.io/Math-site/learn/m3-optimization-model.html) | 実現できる辺の範囲で面積を最大にする。 | 条件から長さを一つの変数で表し、実際に作れる範囲で面積を比べます。 |
| [微分の応用を確かめる](https://naoki-kitano.github.io/Math-site/learn/m3-applications-check.html) | 求めるのが極値か解の個数かで調べる情報を決める。 | 傾き、関数値、解の個数のどれを知りたいかで、使う情報が決まります。 |
| [原始関数と積分定数](https://naoki-kitano.github.io/Math-site/learn/m3-antiderivative-constant.html) | 傾きが同じ曲線の中から指定の点を通るものを決める。 | 曲線を上下にずらしても同じ位置での傾きは変わりません。 |
| [べきと逆数の積分](https://naoki-kitano.github.io/Math-site/learn/m3-power-integrals.html) | 指数が $-1$ のときだけ対数に切り替え、定義域を考える。 | 微分で元のべきに戻すには、指数を一つ増やしてその指数で割ります。ただし指数がマイナス1のときは、対数を使います。 |
| [三角関数の基本積分](https://naoki-kitano.github.io/Math-site/learn/m3-trig-basic-integrals.html) | 微分した結果から正弦・余弦の原始関数の符号を選べる。 | 答えを微分したときに元の正弦・余弦に戻るよう、符号を選びます。 |
| [指数関数の積分](https://naoki-kitano.github.io/Math-site/learn/m3-exponential-integrals.html) | 底ごとに微分で生じる倍率を調べて原始関数を選ぶ。 | 指数関数を微分すると現れる定数で割ると、積分で元に戻せます。 |
| [一次式の中身と係数調整](https://naoki-kitano.github.io/Math-site/learn/m3-linear-inner-integrals.html) | 内側の変化率の逆数を掛け、原始関数の係数を調整する。 | 内側の一次式を微分すると一定の倍率が付きます。積分ではその倍率で割ります。 |
| [内側の微分を見付ける](https://naoki-kitano.github.io/Math-site/learn/m3-reverse-chain-integrals.html) | 内側の微分と外の因子を照らし、足りない係数を補える。 | 内側の式の微分が外にあれば、合成関数の微分を逆にたどれます。 |
| [分母の微分と対数](https://naoki-kitano.github.io/Math-site/learn/m3-log-derivative-integrals.html) | 分母の変化率が分子に現れるとき、対数を使うと判断できる。 | 分母の微分が分子にあるとき、分母の絶対値の対数が原始関数になります。 |
| [積分の前の式変形](https://naoki-kitano.github.io/Math-site/learn/m3-algebra-before-integrals.html) | 積を展開するか分数を簡単にするかを式から選べる。 | 分子の次数や項の並びを見て、積分できる形の和に直します。 |
| [部分分数分解と積分](https://naoki-kitano.github.io/Math-site/learn/m3-partial-fractions.html) | 分母の因子の差から部分分数に掛ける定数を決める。 | 分母の因子ごとに短い分数へ分けると、それぞれを積分できます。 |
| [三角関数を積分できる形へ](https://naoki-kitano.github.io/Math-site/learn/m3-trig-transform-integrals.html) | 二乗や積をどの三角恒等式で和に直すか選べる。 | 二乗や積を、積分できる正弦・余弦の和に変えます。 |
| [置換積分と変数の統一](https://naoki-kitano.github.io/Math-site/learn/m3-substitution-integrals.html) | 中身と微小量を一組として同じ変数で積分できる。 | 中身とその微分を一緒に置き換えると、変数が一つにそろいます。 |
| [根号を外す置換](https://naoki-kitano.github.io/Math-site/learn/m3-radical-substitution.html) | 根号を一文字に置いたときの元の変数と微小量を決める。 | 根号を新しい変数にすると、元の変数と微小量もその変数で書けます。 |
| [三角置換と角の範囲](https://naoki-kitano.github.io/Math-site/learn/m3-trig-substitution.html) | 置換後の根号の符号から角の範囲を選べる。 | 三角関数の恒等式が根号に合う置換を選び、角の範囲で符号を決めます。 |
| [積の微分から部分積分へ](https://naoki-kitano.github.io/Math-site/learn/m3-parts-introduction.html) | 積のどちらを微分すれば残りの積分が簡単になるか選べる。 | 積の微分を逆に読み、微分すると簡単になる側を選びます。 |
| [三角関数・対数の部分積分](https://naoki-kitano.github.io/Math-site/learn/m3-parts-log-trig.html) | 対数単独も $1$ との積と捉え、微分する側を選べる。 | 対数だけの式も1との積と見ると、対数を微分する側に選べます。 |
| [式の構造と積分法](https://naoki-kitano.github.io/Math-site/learn/m3-choose-integral.html) | 内側の微分の有無や積の形から最初の積分法を選ぶ。 | 中身の微分があるか、積の片方を微分すると簡単になるかを見ます。 |
| [不定積分を確かめる](https://naoki-kitano.github.io/Math-site/learn/m3-indefinite-integrals-check.html) | 係数と符号を、求めた関数を微分し直して検証する。 | 求めた原始関数を微分すると、係数と符号を元の式に照らせます。 |
| [不定積分と定積分](https://naoki-kitano.github.io/Math-site/learn/m3-definite-meaning.html) | 定積分の値を求めるとき積分定数が不要な理由を説明できる。 | 定積分は両端での原始関数の差なので、積分定数が消えて一つの数になります。 |
| [原始関数と両端の値](https://naoki-kitano.github.io/Math-site/learn/m3-endpoint-evaluation.html) | 区間内の連続性を調べ、下端での値全体を引ける。 | 原始関数に下端を入れた値は、括弧でまとめて引きます。 |
| [積分区間と基本性質](https://naoki-kitano.github.io/Math-site/learn/m3-integral-properties.html) | 区間の和と向き、被積分関数の和を区別して使える。 | 隣り合う区間をつなぐと積分は和になり、両端を逆にすると符号が変わります。 |
| [積分変数と定数](https://naoki-kitano.github.io/Math-site/learn/m3-dummy-variable.html) | 積分記号の中の変数と動かない係数を見分ける。 | どの文字が積分の中で動き、どの文字を固定するかを見ます。 |
| [置換と積分範囲](https://naoki-kitano.github.io/Math-site/learn/m3-definite-substitution.html) | 置換で微小量と上下端を同じ変数に直し、向きも処理する。 | 変数を置き換えたら、両端も新しい変数での値に移します。 |
| [部分積分と境界の項](https://naoki-kitano.github.io/Math-site/learn/m3-definite-parts.html) | 部分積分した積の項だけを境界で評価し、残る積分を決める。 | 積の項は両端の差を取り、残る項は同じ区間で積分します。 |
| [偶奇性と対称区間](https://naoki-kitano.github.io/Math-site/learn/m3-integral-symmetry.html) | 積分できる条件と区間の対称性を確かめ、左右の値を足すか打ち消すか決める。 | 対称な区間では、左右の同じ幅の帯が足し合うか打ち消し合うかを見ます。 |
| [積分で定義された関数](https://naoki-kitano.github.io/Math-site/learn/m3-integral-function.html) | 上端が動く積分の変化率を、増えた帯の平均の高さで説明する。 | 上端を少し動かすと、増えた面積は細い帯になります。 |
| [動く上下端と合成関数](https://naoki-kitano.github.io/Math-site/learn/m3-moving-endpoints.html) | 動く両端の速さと高さから積分の変化率を決める。 | 上端が動いて加わる量から、下端が動いて取り除かれる量を引きます。 |
| [小長方形の和と定積分](https://naoki-kitano.github.io/Math-site/learn/m3-riemann-sums.html) | 和の一項を幅と高さに分け、極限でどの定積分になるか選ぶ。 | 一つの項を長方形の幅と高さに分け、足す区間を読み取ります。 |
| [関数の大小と積分の評価](https://naoki-kitano.github.io/Math-site/learn/m3-integral-bounds.html) | 区間全体の関数の大小から積分値の上下の範囲を決める。 | 区間全体で関数を上下からはさむと、その積分値もはさめます。 |
| [定積分の総確認](https://naoki-kitano.github.io/Math-site/learn/m3-definite-integrals-check.html) | 定積分の区間と変数を読み、置換や上端の微分を使い分ける。 | 動く変数、両端、グラフの対称性から、積分の計算方法を選びます。 |
| [定積分と面積](https://naoki-kitano.github.io/Math-site/learn/m3-signed-area.html) | 軸の下側も正の面積として数えるために分ける点を決める。 | 軸の下でも帯の長さは正です。折り返した高さを足すと面積になります。 |
| [二曲線の間の面積](https://naoki-kitano.github.io/Math-site/learn/m3-between-curves.html) | 同じ横座標で二つの高さを比べ、上下が入れ替われば区間を分ける。 | 同じ横座標で上の曲線から下の曲線を引くと、縦の帯の高さが出ます。 |
| [上下が変わる面積](https://naoki-kitano.github.io/Math-site/learn/m3-area-splitting.html) | 交点で上下が入れ替わるかを調べ、引き算の順を変える。 | 上下が入れ替わる交点で、帯の高さを表す引き算の順が変わります。 |
| [横に切る面積](https://naoki-kitano.github.io/Math-site/learn/m3-horizontal-area.html) | 高さを固定して左右の端を読み、横の帯の長さで面積を求める。 | 横の帯の長さは、同じ高さでの右端と左端の座標の差です。 |
| [断面積から体積へ](https://naoki-kitano.github.io/Math-site/learn/m3-cross-section-volume.html) | 位置によって変わる断面の面積をどの方向に足すか判断する。 | 薄い一片の体積は、断面積と厚さの積で近似できます。 |
| [回転体と円板の断面](https://naoki-kitano.github.io/Math-site/learn/m3-disk-volume.html) | 回転する線分の長さから円板の面積を求める。 | 軸から曲線までの線分を一周させると、断面の円板ができます。 |
| [円環の断面と回転体](https://naoki-kitano.github.io/Math-site/learn/m3-washer-volume.html) | 回転軸からの遠近で二つの半径を決め、円の面積の差を使う。 | 回転しても埋まらない穴は、外の円板から内の円板を引いて除きます。 |
| [回転軸と積分方向](https://naoki-kitano.github.io/Math-site/learn/m3-rotation-direction.html) | 円板を取る向きから半径の変数と厚さを決める。 | 軸に垂直な断面を取ると、厚さの向きと半径を表す変数が決まります。 |
| [曲線の長さと小線分](https://naoki-kitano.github.io/Math-site/learn/m3-graph-length.html) | 曲線を折れ線で近似し、傾きから小線分の長さを決める。 | 曲線の短い区間を線分と見て、縦横の変化から長さを求めます。 |
| [媒介変数と曲線の長さ](https://naoki-kitano.github.io/Math-site/learn/m3-parametric-length.html) | 二方向の変化率から速さを作り、曲線の長さを求める。 | 同じ時刻での横と縦の変化率から速さを作り、時間について積分します。 |
| [媒介変数と面積の向き](https://naoki-kitano.github.io/Math-site/learn/m3-parametric-area.html) | 動きの向きから横幅を表す微分の符号を判断する。 | 横の幅を媒介変数で表し、進む向きに合わせて積分の符号を決めます。 |
| [変位と道のり](https://naoki-kitano.github.io/Math-site/learn/m3-displacement-distance.html) | 折り返しの前後で速度を足すか速さを足すか選ぶ。 | 折り返すと変位では行きと帰りが打ち消し合い、道のりでは両方を足します。 |
| [積分の応用の総確認](https://naoki-kitano.github.io/Math-site/learn/m3-integral-applications-check.html) | 図形や運動から足す量を高さ、断面積、速さの中から選ぶ。 | 何を足すかを先に決めると、帯の高さ・断面積・速さを選べます。 |

## 数学II

| 教材 | 生徒が身につける判断 | 解き方を選ぶ手がかり |
| --- | --- | --- |
| [三次式を展開する](https://naoki-kitano.github.io/Math-site/learn/cubic-expansion.html) | 三乗するまとまりを見つけ、展開後の符号と係数を決める。 | 括弧の中の項をひとまとまりにすると、三乗する部分が見えてきます。 |
| [三次式を因数分解する](https://naoki-kitano.github.io/Math-site/learn/cubic-factorization.html) | 立方の和・差か、二項の三乗かを見分けて積に戻す。 | 立方の和・差を見つけ、二つの因数に戻します。 |
| [二項定理の意味](https://naoki-kitano.github.io/Math-site/learn/binomial-meaning.html) | 同じ積を作る選び方を数え、二項展開の係数を説明する。 | 同じ項を作る選び方が何通りあるかで、係数が決まります。 |
| [必要な項・係数を取り出す](https://naoki-kitano.github.io/Math-site/learn/binomial-coefficient.html) | 目標の次数から選ぶ回数を逆算し、項と係数を区別する。 | 欲しい次数から、それぞれの項を何回選ぶか逆算します。 |
| [多項式の割り算](https://naoki-kitano.github.io/Math-site/learn/polynomial-division.html) | 最高次の項が消えるように商を決め、余りの次数から終了を判断する。 | 割られる式の最高次の項を消すように、商の項を決めます。 |
| [分数式を約分する](https://naoki-kitano.github.io/Math-site/learn/rational.html) | 各項と全体の因数を区別し、約分後も使えない値を残す。 | 約分できるのは、分子と分母に共通する因数です。 |
| [分数式の掛け算・割り算](https://naoki-kitano.github.io/Math-site/learn/rational-product.html) | 割り算に移る前に、元の分母と割る式の両方で禁止される値を判断する。 | 割る分数式を逆数にすると、共通する因数が見つけやすくなります。 |
| [分数式の足し算・引き算](https://naoki-kitano.github.io/Math-site/learn/rational-sum.html) | 通分する因数と、引き算の負号がかかる範囲を決める。 | 引き算では、通分した右の分子全体に負号が付きます。 |
| [恒等式と方程式](https://naoki-kitano.github.io/Math-site/learn/identities.html) | 特定の値でだけ成り立つ等式と、全ての値で成り立つ恒等式を区別する。 | どんな値でも等しい多項式は、同じ次数の係数が一致します。 |
| [等式を証明する](https://naoki-kitano.github.io/Math-site/learn/equalities.html) | 与えられた条件と証明する等式を区別し、展開か差を取るかを選ぶ。 | 複雑な側を相手と同じ形に近づけると、等しさを示せます。 |
| [不等式を証明する](https://naoki-kitano.github.io/Math-site/learn/inequalities.html) | 両辺の差を平方に直し、等号が成立するかを判定する。 | 左辺から右辺を引き、その差の符号で大小を判定します。 |
| [相加平均・相乗平均](https://naoki-kitano.github.io/Math-site/learn/amgm.html) | 正の二数の和・積のどちらが一定かを見て、等号が実現するかを調べる。 | 正の二数の積が一定なら、和は二数が等しいときに最小です。 |
| [第1章のまとめ](https://naoki-kitano.github.io/Math-site/learn/chapter-one-check.html) | 式の目的に応じて展開・因数分解・通分・差の評価を選ぶ。 | 項を取り出す、等しさを示す、大小を比べる。目的に合う式の形を選びます。 |
| [複素数とは何か](https://naoki-kitano.github.io/Math-site/learn/complex-numbers.html) | 実部と虚部を符号ごと読み、複素数の分類と相等に使う。 | 二乗して $-1$ になる数 $i$ を使うと、負の数の平方根を表せます。 |
| [複素数の四則](https://naoki-kitano.github.io/Math-site/learn/complex-arithmetic.html) | 実部と虚部をまとめ、割り算では分母を実数にする因数を選ぶ。 | 実部どうし、虚部どうしをまとめ、$i^2$ は $-1$ に戻します。 |
| [二次方程式を解く](https://naoki-kitano.github.io/Math-site/learn/quadratic-equations.html) | 因数分解と解の公式を使い分け、複素数の範囲で全解を求める。 | 因数の積が $0$ なら、少なくとも一方が $0$ です。 |
| [判別式で解を分類する](https://naoki-kitano.github.io/Math-site/learn/discriminant.html) | 判別式の符号から実数解の個数と複素数としての解の種類を決める。 | 解の公式の根号の中を見ると、実数解の個数が分かります。 |
| [解と係数の関係](https://naoki-kitano.github.io/Math-site/learn/root-relations.html) | 解を直接求めず、係数から和・積や二乗和を組み立てる。 | 解をもつ二つの因数を掛けると、解の和と積が係数に現れます。 |
| [解から方程式を作る](https://naoki-kitano.github.io/Math-site/learn/equation-from-roots.html) | 指定された二解から消える因数を選び、二次の係数を $1$ にそろえる。 | $x=r$ を解にするには、$x-r$ を因数にします。 |
| [剰余の定理](https://naoki-kitano.github.io/Math-site/learn/remainder-theorem.html) | 割る一次式が $0$ になる入力を見つけ、商を消して余りを得る。 | 割る式が $0$ になる値を代入すると、余りだけが残ります。 |
| [因数定理](https://naoki-kitano.github.io/Math-site/learn/factor-theorem.html) | 余りが $0$ になる入力から因数を決め、残る商をどこまで分けるか判断する。 | $x=a$ で多項式が $0$ になれば、$x-a$ で割り切れます。 |
| [高次方程式を解く](https://naoki-kitano.github.io/Math-site/learn/higher-equations.html) | 共通因数や二乗のまとまりで次数を下げ、置換前の全解を回収する。 | 解を一つ見つけて対応する因数を取り出すと、次数を下げられます。 |
| [第2章のまとめ](https://naoki-kitano.github.io/Math-site/learn/chapter-two-check.html) | 解の種類だけを問う場合と全解・余り・因数を求める場合で方針を選ぶ。 | 解が必要か、解の個数・和・積だけで足りるかを見分けます。 |
| [座標とグラフ上の点](https://naoki-kitano.github.io/Math-site/learn/points.html) | ある点がグラフ上にあるかを、入力から定まる高さで判定する。 | 点の座標を代入して等式が成り立てば、その点はグラフ上にあります。 |
| [条件から点の座標を表す](https://naoki-kitano.github.io/Math-site/learn/coordinate-conditions.html) | 動かす座標を一つ選び、固定される値と変数の範囲を式にする。 | 一方の座標を決めたとき、もう一方がどう決まるかを式にします。 |
| [二点間距離](https://naoki-kitano.github.io/Math-site/learn/point-distance.html) | 二点の横と縦の差から斜辺の長さを求める。 | 横と縦の長さを直角三角形の二辺にすると、斜辺が二点間の距離です。 |
| [内分点と外分点](https://naoki-kitano.github.io/Math-site/learn/section-points.html) | 内分・外分を判別し、始点からの進む向きと割合を決める。 | どの点から、線分のどの向きへ、どれだけ進むかで座標を求めます。 |
| [直線の式](https://naoki-kitano.github.io/Math-site/learn/line-equations.html) | 二点の横の差を確かめ、傾きを使う式と縦線の式を選ぶ。 | 通る点からの横の変化と縦の変化を結ぶのが、直線の傾きです。 |
| [平行と垂直](https://naoki-kitano.github.io/Math-site/learn/parallel-perpendicular.html) | 平行・垂直の方向を求め、指定点を通る直線にする。 | 直線の向きが同じか、直角に交わるかを傾きで判定します。 |
| [点と直線の距離](https://naoki-kitano.github.io/Math-site/learn/point-line-distance.html) | 最短距離が垂線の長さになる理由を説明し、式の係数と点を使い分ける。 | 点から直線までの最短距離は、その点から下ろした垂線の長さです。 |
| [円の式を作る](https://naoki-kitano.github.io/Math-site/learn/circle-equation.html) | 与えられた情報に応じて中心・半径または一般形の係数を決める。 | 円周上を動くとき、中心からの距離は半径のままです。 |
| [円の式を読む](https://naoki-kitano.github.io/Math-site/learn/circle-completing-square.html) | 二つの文字を別々に平方完成し、右辺の符号で円・一点・空集合を判別する。 | 横と縦を別々に平方完成すると、中心の座標と半径が読めます。 |
| [図形の交点](https://naoki-kitano.github.io/Math-site/learn/figure-intersections.html) | 二式を同時に満たす実数の座標を全て求める。 | 交点の座標は、どちらの図形の式も満たします。 |
| [円と直線の位置関係](https://naoki-kitano.github.io/Math-site/learn/circle-line-position.html) | 中心と直線の距離を半径と比べ、交点の数を決める。 | 中心から直線までの距離を半径と比べると、交点の個数が分かります。 |
| [円の接線](https://naoki-kitano.github.io/Math-site/learn/circle-tangents.html) | 円上の接点と外部の通過点のどちらを与えられたかで接線の求め方を選ぶ。 | 接点では、半径と接線が直角に交わります。 |
| [二円の位置関係](https://naoki-kitano.github.io/Math-site/learn/two-circle-position.html) | 中心間距離を半径の和と差の絶対値に照らして二円の位置を決める。 | 二円が外接するとき、中心間距離は半径の和。内接するときは半径の差の絶対値です。 |
| [二円の共通点を通る直線](https://naoki-kitano.github.io/Math-site/learn/circle-common-chord.html) | 二円の共通点を通る一次式を作り、実際に二つの共通点があるか確かめる。 | 共通点では二つの円の式が同時に成り立つので、引いて二乗の項を消せます。 |
| [軌跡](https://naoki-kitano.github.io/Math-site/learn/locus-equations.html) | 条件から軌跡の候補を出し、逆向きと端点の検証で範囲を確定する。 | 式が成り立つ点が、元の条件を本当に満たすかまで調べます。 |
| [不等式の領域](https://naoki-kitano.github.io/Math-site/learn/inequality-regions.html) | 境界と調べる側を選び、重なった領域に端点を含むか判定する。 | 境界で分かれた領域ごとに一点を選び、不等式を満たすか調べます。 |
| [章末確認：図形と方程式](https://naoki-kitano.github.io/Math-site/learn/chapter-three-check.html) | 図形の条件を座標の式へ移し、共有点の個数や動ける範囲を検証する。 | 距離、交点、動ける範囲を、それぞれ座標の条件に置き換えます。 |
| [一般角と弧度法](https://naoki-kitano.github.io/Math-site/learn/trig-radians.html) | 弧長と半径の比から角を読み、扇形の長さと面積に使う。 | 弧の長さを半径で割り、回転の向きで角の符号を決めます。 |
| [単位円と三角関数](https://naoki-kitano.github.io/Math-site/learn/trig-unit-circle.html) | 単位円の横・縦座標から三角関数の値と正接の定義可否を判断する。 | 単位円上の点の横座標は余弦、縦座標は正弦です。 |
| [角を変えた三角関数の値](https://naoki-kitano.github.io/Math-site/learn/trig-angle-change.html) | 回転や反転でどちらの座標と符号が変わるかを決める。 | 角を変えたとき、単位円上のどちらの座標の符号が変わるかを追います。 |
| [三角関数の相互関係](https://naoki-kitano.github.io/Math-site/learn/trig-identities.html) | 平方和で大きさを求め、象限で符号を選び、割る量が $0$ でないか確かめる。 | 一つの値から別の値の二乗を求め、角の象限で符号を選びます。 |
| [三角関数のグラフと周期](https://naoki-kitano.github.io/Math-site/learn/trig-graphs.html) | 角の変化と横の幅を区別して周期と漸近線を求める。 | 同じ波形が繰り返す最小の幅が、グラフの周期です。 |
| [三角方程式](https://naoki-kitano.github.io/Math-site/learn/trig-equations.html) | 同じ三角関数の値を取る全ての角を指定された範囲で見つける。 | 値を座標に読み替えると、単位円との交点から角を求められます。 |
| [三角不等式](https://naoki-kitano.github.io/Math-site/learn/trig-inequalities.html) | 境界となる角を求め、弧や区間を選び、端点と未定義点を処理する。 | 境界の点を見つけ、座標が条件を満たす側の弧を読みます。 |
| [加法定理](https://naoki-kitano.github.io/Math-site/learn/trig-addition.html) | 既知の二角に分け、加法定理の積の順と符号を選ぶ。 | 角を既知の二つの角の和や差に分けると、正弦や余弦を計算できます。 |
| [二倍角と半角](https://naoki-kitano.github.io/Math-site/learn/trig-double-half.html) | 二倍角の形を選び、半角の値は半分にした後の象限で符号を決める。 | 二倍の角から半分の角に戻すときは、角の範囲から符号を決めます。 |
| [三角関数の合成](https://naoki-kitano.github.io/Math-site/learn/trig-synthesis.html) | 係数を成分として合成し、角の移動とともに調べる範囲を変える。 | 加法定理を逆に使うと、正弦と余弦の和を一つの波にできます。 |
| [第4章のまとめ](https://naoki-kitano.github.io/Math-site/learn/chapter-four-check.html) | 求める対象が値・角・区間のどれかを見分け、範囲と端点を確かめる。 | 値なら座標、角なら交点、範囲なら弧を単位円で読みます。 |
| [指数を広げる](https://naoki-kitano.github.io/Math-site/learn/exponent-extension.html) | 整数指数の規則を逆向きに使い、負や分数の指数を読み替える。 | 指数を一つ下げるたびに底で割ると、負の指数の意味が見えます。 |
| [指数法則を整理する](https://naoki-kitano.github.io/Math-site/learn/exponent-laws.html) | 積・商・累乗のどれかを見て指数の計算を選ぶ。 | 底が何個並ぶかを数えると、積では指数を足し、累乗では掛ける理由が分かります。 |
| [指数関数のグラフ](https://naoki-kitano.github.io/Math-site/learn/exponential-graph.html) | 底を $1$ と比べて増減を決め、平行移動後の値域と漸近線を読む。 | 横座標が $1$ 増えると、縦座標は底を掛けた値になります。 |
| [指数方程式と不等式](https://naoki-kitano.github.io/Math-site/learn/exponential-equations.html) | 底の増減から不等号の向きを判断し、置換した正の量を元の指数へ戻す。 | 同じ底にそろえると、指数の大小から元の数の大小を判断できます。 |
| [対数の意味](https://naoki-kitano.github.io/Math-site/learn/logarithm-meaning.html) | 底と真数から指数を求め、実数として対数を定義できる条件を確認する。 | 底を何乗すれば真数になるか、その指数を対数で表します。 |
| [対数の性質](https://naoki-kitano.github.io/Math-site/learn/logarithm-laws.html) | 真数が積・商・累乗のどれかを判断し、対応する指数法則を使う。 | 真数どうしの掛け算は、同じ底で表した指数の足し算になります。 |
| [底の変換](https://naoki-kitano.github.io/Math-site/learn/logarithm-base-change.html) | 底をそろえ、元の真数と底の対数をそれぞれ分子と分母に置く理由を説明する。 | $\log_c b=(\log_a b)(\log_c a)$ から、$0$ でない $\log_c a$ で割ります。 |
| [対数関数のグラフ](https://naoki-kitano.github.io/Math-site/learn/logarithmic-graph.html) | 真数が正になる場所と真数が $1$ になる場所から、移動後の曲線と漸近線を決める。 | 真数が同じになる点を追うと、曲線がどちらに移るか分かります。 |
| [対数方程式と不等式](https://naoki-kitano.github.io/Math-site/learn/logarithmic-equations.html) | 各真数の正の条件を残し、底の増減で得た解と重ねる。 | 真数が正になる範囲を求め、その中で方程式や不等式を解きます。 |
| [常用対数と数量](https://naoki-kitano.github.io/Math-site/learn/common-logarithm.html) | 常用対数を整数の間にはさんで、桁・小数の位・初回の到達時点を決める。 | どの二つの $10$ の累乗に挟まれるかで、桁数や最初の位が分かります。 |
| [章末確認：指数関数・対数関数](https://naoki-kitano.github.io/Math-site/learn/chapter-five-check.html) | 指数と対数の関係を双方向に読み、底の条件と真数条件で候補を絞る。 | 指数を求めるのか、真数を比べるのかを見分けて、底をそろえます。 |
| [平均変化率](https://naoki-kitano.github.io/Math-site/learn/average-rate.html) | 横と縦の変化量を同じ向きで引き、割線の傾きを求める。 | 二点を結ぶ直線の傾きが、その間の平均変化率です。 |
| [微分係数](https://naoki-kitano.github.io/Math-site/learn/derivative-at-point.html) | 差商で約分できる因数を見つけ、幅を左右から $0$ に近づけた極限を比べる。 | 一方の点を近づけると、二点を結ぶ直線の傾きが接線の傾きに近づきます。 |
| [導関数](https://naoki-kitano.github.io/Math-site/learn/derivative-function.html) | 点を文字のまま固定して差商を作り、関数値と導関数の値を区別する。 | 傾きを求める点の座標を文字のまま残すと、導関数になります。 |
| [多項式微分](https://naoki-kitano.github.io/Math-site/learn/polynomial-differentiation.html) | 項の種類を見分け、係数と次数を対応させて微分する。 | 各項の係数に指数を掛けて次数を一つ下げ、定数項は $0$ にします。 |
| [接線](https://naoki-kitano.github.io/Math-site/learn/tangent-line.html) | 接点には元の関数、傾きには導関数を使い、直線の式を立てる。 | 元の関数が接点の高さを、導関数がそこでの傾きを決めます。 |
| [導関数の符号と増減](https://naoki-kitano.github.io/Math-site/learn/derivative-sign.html) | 導関数の正負で増減を判断し、導関数が $0$ となる点での変化を見極める。 | 導関数の符号を見ると、グラフが右に向かって上がるか下がるか分かります。 |
| [極大・極小](https://naoki-kitano.github.io/Math-site/learn/local-extrema.html) | 導関数の符号の切り替わりで極値の有無を判断し、高さを求める。 | 導関数が $0$ になる点の前後で、増加と減少が入れ替わるかを調べます。 |
| [グラフの概形](https://naoki-kitano.github.io/Math-site/learn/graph-sketch.html) | 増減表の境目と高さを座標に移し、最高次の項から両端の向きを決める。 | 傾きの符号が同じ区間をつなぎ、曲線が上がる場所と下がる場所を描きます。 |
| [最大・最小](https://naoki-kitano.github.io/Math-site/learn/closed-interval-extrema.html) | 閉区間の両端と内部の停留点を比較し、最大・最小をとる点をすべて挙げる。 | 両端と区間内部で傾きが $0$ の点を選び、元の関数の値を比べます。 |
| [方程式・不等式への利用](https://naoki-kitano.github.io/Math-site/learn/derivative-applications.html) | 解の個数・解の範囲・不等式の証明のどれかを読み、交点・単調性・最小値から選ぶ。 | 関数の山と谷に注目すると、交点の個数や関数の値の範囲が分かります。 |
| [章末確認](https://naoki-kitano.github.io/Math-site/learn/chapter-six-check.html) | 求める量に応じ、差の比・一点の傾き・増減・端点比較を使い分ける。 | 傾きを知りたいときは導関数、高さを比べるときは元の関数を使います。 |
| [原始関数と不定積分](https://naoki-kitano.github.io/Math-site/learn/antiderivatives.html) | 微分して確かめ、原始関数の一例と任意定数を含む一般形を区別する。 | 微分すると同じ式に戻る関数は、定数の分だけ高さが違います。 |
| [多項式の積分](https://naoki-kitano.github.io/Math-site/learn/polynomial-integrals.html) | 微分で生じる係数を見越して項別に積分し、積の形なら先に展開する。 | 微分で元の項に戻るように、次数を一つ上げて新しい次数で割ります。 |
| [条件から積分定数を決める](https://naoki-kitano.github.io/Math-site/learn/integral-constant.html) | 積分で残る定数を、通る点の情報から一つに絞る。 | 傾きだけでは決まらないグラフの高さが、一点を通る条件で決まります。 |
| [定積分の意味と計算](https://naoki-kitano.github.io/Math-site/learn/definite-integrals.html) | 両端での原始関数の差を計算し、符号付きの値と面積を区別する。 | 定積分は、原始関数の値が始点から終点までにどれだけ変わったかを表します。 |
| [定積分の性質](https://naoki-kitano.github.io/Math-site/learn/definite-properties.html) | 上下限と式の共通部分を見て、向きの反転・区間の分割・線形性を選ぶ。 | 区間をつなぐと積分を足せます。向きを逆にすると符号が変わります。 |
| [グラフと軸の間の面積](https://naoki-kitano.github.io/Math-site/learn/area-with-axis.html) | 軸との交点の前後で符号を確かめ、高さを非負にして面積を足す。 | 縦の長さは、軸より上では関数の値、下ではその符号を逆にした値です。 |
| [二つのグラフの間の面積](https://naoki-kitano.github.io/Math-site/learn/area-between-curves.html) | 交点と差の符号を調べ、上下が替わる区間だけ引く順序を変える。 | 同じ横座標で上の高さから下の高さを引くと、縦の長さが分かります。 |
| [章末確認：積分の考え](https://naoki-kitano.github.io/Math-site/learn/chapter-seven-check.html) | 求める量が関数・変化量・面積のどれかを判断し、定数と符号の扱いを決める。 | 原始関数、値の変化、図形の面積のどれを求めるかで、立てる式が決まります。 |

## 数学I

| 教材 | 生徒が身につける判断 | 解き方を選ぶ手がかり |
| --- | --- | --- |
| [数の分類と小数表示](https://naoki-kitano.github.io/Math-site/learn/m1-real-numbers.html) | 表記に惑わされず、表す値から数の種類を判断できる。 | 根号や小数を、その数が表す値で分類しよう。 |
| [代入と計算の順序](https://naoki-kitano.github.io/Math-site/learn/m1-substitution.html) | 負の数を代入する際、二乗される範囲を決められる。 | 負の数を代入するとき、どこまでを二乗するか見よう。 |
| [項・係数・次数](https://naoki-kitano.github.io/Math-site/learn/m1-terms-degree.html) | どの文字に着目するかで係数と次数を決められる。 | 一つの文字に着目すると、どこまでが係数だろう？ |
| [同類項と括弧の計算](https://naoki-kitano.github.io/Math-site/learn/m1-like-terms.html) | 符号を含めて項を捉え、同類項を選べる。 | 文字とその指数が同じ項を集めよう。 |
| [分配法則と展開](https://naoki-kitano.github.io/Math-site/learn/m1-distributive-expansion.html) | 掛ける項の全ての組を選び、同類項をまとめられる。 | 一つの項は、もう一方の括弧のどの項と掛け合うだろう？ |
| [乗法公式と式の形](https://naoki-kitano.github.io/Math-site/learn/m1-product-identities.html) | 平方と和・差の積を区別し、交差項が残るか判断できる。 | 二つの括弧で、同じ部分と符号が変わる部分を探そう。 |
| [共通因数と因数分解](https://naoki-kitano.github.io/Math-site/learn/m1-common-factors.html) | 全項に共通する因数を取り出し、さらに分解できるか調べられる。 | どの項にも掛かっている因数を探そう。 |
| [二次式の因数分解](https://naoki-kitano.github.io/Math-site/learn/m1-quadratic-factorization.html) | 二次式の定数項と一次の係数の両方に合う因数を選べる。 | 括弧を展開し直すと、どの積が一次の項を作るだろう？ |
| [まとまりに注目する式変形](https://naoki-kitano.github.io/Math-site/learn/m1-grouping.html) | 括弧全体を一つの因数と見て、くくる順序を選べる。 | 同じ形の括弧を、一つの文字のように見よう。 |
| [平方根と根号の意味](https://naoki-kitano.github.io/Math-site/learn/m1-square-roots.html) | 平方根を全て挙げる問いと根号の値を求める問いを区別できる。 | 二乗して同じ数になる値は、いくつあるだろう？ |
| [根号の整理と四則計算](https://naoki-kitano.github.io/Math-site/learn/m1-radical-calculation.html) | 平方因子を取り出し、根号をまとめられる項を見分けられる。 | 根号の中から平方数を取り出して、同じ根号を探そう。 |
| [分母の有理化](https://naoki-kitano.github.io/Math-site/learn/m1-rationalizing.html) | 分母の形から、根号を消すために掛ける因数を選べる。 | 分母の根号を消すには、分子と分母に何を掛ければよいだろう？ |
| [絶対値と数直線上の距離](https://naoki-kitano.github.io/Math-site/learn/m1-absolute-distance.html) | 絶対値の中心と距離を読み、境界を含むか判断できる。 | 絶対値の式を、数直線上の二点の距離として読もう。 |
| [一次不等式と不等号](https://naoki-kitano.github.io/Math-site/learn/m1-linear-inequalities.html) | 不等号の向きが変わる操作を判断できる。 | 負の数を掛けると、数直線の左右はどう変わるだろう？ |
| [連立不等式と共通範囲](https://naoki-kitano.github.io/Math-site/learn/m1-simultaneous-inequalities.html) | 全ての不等式を同時に満たす範囲を選べる。 | 二つの条件を数直線に置き、重なった範囲を読もう。 |
| [数量の条件と不等式](https://naoki-kitano.github.io/Math-site/learn/m1-inequality-modeling.html) | 数量の範囲と単位を決め、許される整数の端を選べる。 | 使える金額や必要な個数を、不等号の向きに結び付けよう。 |
| [数と式の章末確認](https://naoki-kitano.github.io/Math-site/learn/m1-number-expression-check.html) | 式の形と数量の制約を手がかりに既習の操作を選び直せる。 | 式のどこに着目すれば、計算しやすいだろう？ |
| [集合と要素](https://naoki-kitano.github.io/Math-site/learn/m1-sets-elements.html) | 指定された数の範囲と端点を見て、要素を書き出せる。 | 一つの要素と、それを包む集合を見分けよう。 |
| [共通部分・和集合・補集合](https://naoki-kitano.github.io/Math-site/learn/m1-set-operations.html) | 各要素の所属から共通部分・和集合・補集合を選べる。 | 二つの集まりから、条件に合う要素を取り出そう。 |
| [命題の真偽と反例](https://naoki-kitano.github.io/Math-site/learn/m1-statements-counterexamples.html) | 仮定を満たして結論を満たさない反例を選べる。 | 仮定を満たすのに、結論を満たさない例はあるだろうか？ |
| [条件と集合の包含](https://naoki-kitano.github.io/Math-site/learn/m1-condition-inclusion.html) | 一方の条件から他方が必ず言える向きを判断できる。 | 二つの条件を満たす範囲を、それぞれ集合として比べよう。 |
| [必要条件・十分条件](https://naoki-kitano.github.io/Math-site/learn/m1-necessary-sufficient.html) | 両方向の含意を吟味し、必要条件と十分条件を区別できる。 | どちらの条件から、もう一方を言い切れるだろう？ |
| [条件の否定](https://naoki-kitano.github.io/Math-site/learn/m1-condition-negation.html) | 否定する範囲を決め、境界・接続語・量化を正しく変えられる。 | ある条件を満たさないのは、どんな場合だろう？ |
| [逆・裏・対偶](https://naoki-kitano.github.io/Math-site/learn/m1-converse-contrapositive.html) | 条件の交換と否定を使い分け、対偶が元の命題と必ず同じ真偽をもつ理由を言える。 | 仮定と結論の順序と、それぞれの否定を追おう。 |
| [文字による説明と証明](https://naoki-kitano.github.io/Math-site/learn/m1-direct-proof.html) | 数を適切な文字で表し、結論の定義に戻って証明できる。 | 計算した式を、示したい数の定義の形に直そう。 |
| [対偶による証明](https://naoki-kitano.github.io/Math-site/learn/m1-proof-contrapositive.html) | 結論全体を否定し、元の仮定の否定を導く道筋を選べる。 | 結論を否定すると、どんな仮定から出発できるだろう？ |
| [背理法による証明](https://naoki-kitano.github.io/Math-site/learn/m1-proof-contradiction.html) | 仮定を保って結論を否定し、どの条件と矛盾するか明示できる。 | 結論の反対を仮定すると、どの条件と矛盾するだろう？ |
| [集合と命題の章末確認](https://naoki-kitano.github.io/Math-site/learn/m1-sets-logic-check.html) | 反例・直接証明・背理法から、示す内容に合う方法を選べる。 | 条件の向きから、証明に使える仮定を読み取ろう。 |
| [関数値と代入](https://naoki-kitano.github.io/Math-site/learn/m1-function-values.html) | 入力ごとに出力を定め、複数の関数値の和を計算できる。 | 一つの入力が、どの出力に対応するか追おう。 |
| [座標とグラフ上の点](https://naoki-kitano.github.io/Math-site/learn/m1-graph-points.html) | 点の座標と関数の定める高さが一致するか判断できる。 | 点の横座標を式に入れると、その点の高さになるだろうか？ |
| [定義域と値域](https://naoki-kitano.github.io/Math-site/learn/m1-domain-range.html) | 入力が区間のとき、両端を含むかも含めて出力の範囲を決められる。 | 使える入力から、実際に届く出力の範囲を読もう。 |
| [放物線の基本形](https://naoki-kitano.github.io/Math-site/learn/m1-basic-parabola.html) | 放物線の軸と対称な二点から、向きや開き方を判断できる。 | 軸から同じだけ離れた二点の高さを比べよう。 |
| [平行移動と対応する点](https://naoki-kitano.github.io/Math-site/learn/m1-parabola-translation.html) | 点の移動量から移動後の式で引く量を決められる。 | 点の移動を逆にたどって、移動後の式を作ろう。 |
| [平方完成の基本](https://naoki-kitano.github.io/Math-site/learn/m1-completing-square.html) | 一次の係数を半分にする理由を説明し、平方を作って増えた分を引く。 | 一次の係数を半分にすると、なぜ平方が作れるのだろう？ |
| [係数をくくる平方完成](https://naoki-kitano.github.io/Math-site/learn/m1-completing-square-coefficient.html) | 平方を作った補正項に、外側の係数をどう掛けるか判断できる。 | 括弧の中で増えた数は、式全体ではいくつ分だろう？ |
| [二次関数のグラフ](https://naoki-kitano.github.io/Math-site/learn/m1-quadratic-graph.html) | 頂点と軸から対称な二点を選び、放物線をかける。 | 平方が $0$ になる位置から、放物線を描こう。 |
| [条件から求める二次関数](https://naoki-kitano.github.io/Math-site/learn/m1-determine-quadratic.html) | 頂点・軸・通る点のうち、どの情報でどの係数が決まるか判断できる。 | 頂点・軸・通る点のうち、分かっている条件から式を選ぼう。 |
| [放物線の最大値・最小値](https://naoki-kitano.github.io/Math-site/learn/m1-parabola-extrema.html) | 平方の符号から最大・最小の有無とそれをとる入力を判定できる。 | 平方が $0$ になるとき、放物線の高さはどうなるだろう？ |
| [区間内の最大値・最小値](https://naoki-kitano.github.io/Math-site/learn/m1-interval-extrema.html) | 頂点が区間に含まれるか調べ、許された入力で最大値・最小値の候補を比べられる。 | 頂点は区間に入るだろうか？　両端の高さとも比べよう。 |
| [因数分解・平方根と二次方程式](https://naoki-kitano.github.io/Math-site/learn/m1-quadratic-factor-equation.html) | 積が $0$ になる条件や平方根を使い、実数解を漏れなく選べる。 | 積が $0$ になる条件と、二乗して同じ値になる数を調べよう。 |
| [解の公式と実数解の個数](https://naoki-kitano.github.io/Math-site/learn/m1-quadratic-formula.html) | 係数を符号ごと取り出し、判別式の符号で異なる実数解の個数を判断できる。 | 平方根の中を見ると、実数解がいくつあるか分かるだろうか？ |
| [二次方程式とグラフ](https://naoki-kitano.github.io/Math-site/learn/m1-equation-graph.html) | 方程式の解を横座標に、 $0$ を縦座標にして共有点を答えられる。 | 解を、グラフと $x$ 軸が交わる点の横座標として読もう。 |
| [二次不等式とグラフの符号](https://naoki-kitano.github.io/Math-site/learn/m1-quadratic-inequality.html) | 求める符号に対応する曲線の部分を選び、横軸上の範囲に直せる。 | 曲線が $x$ 軸より上・下にある区間を読もう。 |
| [接する・交わらない場合の不等式](https://naoki-kitano.github.io/Math-site/learn/m1-quadratic-inequality-boundaries.html) | 軸に接する場合や交わらない場合に、等号を含めて解集合を選べる。 | 軸に接するとき、接点の前後で符号は変わるだろうか？ |
| [二つのグラフの共有点](https://naoki-kitano.github.io/Math-site/learn/m1-graph-intersections.html) | 二式を等置して得た入力から、共有点の両座標を決められる。 | 同じ横座標で、二つのグラフの高さが等しい場所を探そう。 |
| [数量を表す二次関数](https://naoki-kitano.github.io/Math-site/learn/m1-quadratic-model.html) | 数量の制約から定義域を決め、最大値を元の単位で解釈できる。 | 一つの長さを決めると、もう一方の長さはどう決まるだろう？ |
| [二次関数の章末確認](https://naoki-kitano.github.io/Math-site/learn/m1-quadratics-check.html) | 問題の目的に応じて平方の形と定義域を使い分けられる。 | 放物線のどの点や範囲が、問いの答えになるだろう？ |
| [直角三角形と辺の対応](https://naoki-kitano.github.io/Math-site/learn/m1-right-triangle.html) | 直角と基準の角から斜辺・向かい・隣を見分けられる。 | 直角と着目する角を手掛かりに、辺の役割を決めよう。 |
| [三角比の意味](https://naoki-kitano.github.io/Math-site/learn/m1-trig-meaning.html) | 着目する角と必要な辺の比から、使う三角比を判断できる。 | 三角形の大きさを変えても、同じ角ならどの比が保たれるだろう？ |
| [特別な角の三角比](https://naoki-kitano.github.io/Math-site/learn/m1-special-angles.html) | 正三角形と直角二等辺三角形から、特別な角の三角比を作り直せる。 | 正三角形や正方形を半分にして、辺の比を作ろう。 |
| [三角比から辺・角へ](https://naoki-kitano.github.io/Math-site/learn/m1-trig-sides-angles.html) | 既知の辺と未知の辺を含む三角比を選び、辺や角を求められる。 | 知っている辺と求めたい辺を、同じ比に入れよう。 |
| [座標で広げる三角比](https://naoki-kitano.github.io/Math-site/learn/m1-trig-coordinates.html) | 上半円の点から、三角比の符号と正接が定義できるか判断できる。 | 円上の点の座標から、鈍角の三角比も読み取ろう。 |
| [三角比の相互関係](https://naoki-kitano.github.io/Math-site/learn/m1-trig-relations.html) | 三角比の大きさを二乗の関係から、符号を角の範囲から決められる。 | 円の式を使って、一つの三角比から別の比を求めよう。 |
| [同じ正弦をもつ角](https://naoki-kitano.github.io/Math-site/learn/m1-equal-sines.html) | 上半円との交点から、指定の三角比をもつ角を重複なく選べる。 | 半円で同じ高さにある二点は、どんな角に対応するだろう？ |
| [正弦定理と辺・角の対応](https://naoki-kitano.github.io/Math-site/learn/m1-sine-law.html) | 既知の辺と対角の組から、正弦定理の必要な二比を選べる。 | 辺と向かいの角を一組にして、別の一組と結ぼう。 |
| [正弦定理と外接円](https://naoki-kitano.github.io/Math-site/learn/m1-sine-circumcircle.html) | 正弦定理の共通比を直径に対応させ、半径を求められる。 | 同じ弦を見込む角から、外接円の直径に結び付けよう。 |
| [余弦定理で辺を求める](https://naoki-kitano.github.io/Math-site/learn/m1-cosine-law-side.html) | 二辺とその間の角を見分け、対辺の二乗を長さに戻せる。 | 二辺のなす角が変わると、向かいの辺はどう変わるだろう？ |
| [三辺から角を調べる](https://naoki-kitano.github.io/Math-site/learn/m1-cosine-law-angle.html) | 求める角の対辺を特定し、余弦の符号から角の種類を判断できる。 | 角の向かいの辺を見つけて、三辺から角を調べよう。 |
| [定理の選択と三角形の決定](https://naoki-kitano.github.io/Math-site/learn/m1-triangle-choice.html) | 辺と角の配置から定理を選び、三角形が何通り成立するか判断できる。 | 条件だけで三角形は一つに決まるだろうか？ |
| [三角形の面積](https://naoki-kitano.github.io/Math-site/learn/m1-triangle-area.html) | 二辺にはさまれる角から垂直な高さを選び、三角形の面積を求められる。 | 底辺に垂直な高さを、もう一辺とその間の角で表そう。 |
| [測量と図形の分割](https://naoki-kitano.github.io/Math-site/learn/m1-measurement.html) | 現実の距離と高さを三角形の辺に対応させ、測定値を元の量に戻せる。 | 必要な長さが辺になる三角形を、測量の図から取り出そう。 |
| [空間図形の中の三角形](https://naoki-kitano.github.io/Math-site/learn/m1-space-triangles.html) | 立体から必要な直角三角形を取り出し、対角線や面となす角を決められる。 | 立体を二つの平面に分け、共通の辺を手掛かりにしよう。 |
| [図形と計量の章末確認](https://naoki-kitano.github.io/Math-site/learn/m1-trigonometry-check.html) | 図に既知の辺と角を対応付け、定理や断面を選べる。 | 辺と角のどの組が分かれば、求めたい量に届くだろう？ |
| [データの対象と読み方](https://naoki-kitano.github.io/Math-site/learn/m1-data-reading.html) | 一つの数値が誰の何を表すかを読み、調査結果をどこまで広げてよいか判断できる。 | 誰の何を測った記録か、単位と合わせて読もう。 |
| [度数分布とヒストグラム](https://naoki-kitano.github.io/Math-site/learn/m1-histogram.html) | 境界値の属する階級を決め、柱の高さを人数や割合に結び付けられる。 | 境目の値が入る階級を決めて、一つの記録を一回だけ数えよう。 |
| [平均値・中央値・最頻値](https://naoki-kitano.github.io/Math-site/learn/m1-representative-values.html) | 目的に合った代表値を選び、人数の異なる集団の平均を求められる。 | 「真ん中」を、順番・合計・出現回数のどれで捉えるだろう？ |
| [四分位数と箱ひげ図](https://naoki-kitano.github.io/Math-site/learn/m1-boxplot.html) | 並べた値から四分位数を取り、箱の端とひげの端を決められる。 | 並べた記録の中央と、上下それぞれの中央を探そう。 |
| [分布の比較と外れ値](https://naoki-kitano.github.io/Math-site/learn/m1-distribution-comparison.html) | 箱ひげ図の比較で言えることと元の値が必要なことを区別できる。 | 中心と広がりを分けて、二つの分布を比べよう。 |
| [偏差と分散](https://naoki-kitano.github.io/Math-site/learn/m1-data-variance.html) | 偏差が打ち消し合う理由を説明し、二乗の平均で散らばりを比べられる。 | 正負のずれが打ち消し合わないように、平均からの距離をどう集めよう？ |
| [標準偏差](https://naoki-kitano.github.io/Math-site/learn/m1-standard-deviation.html) | 分散から元の単位での散らばりを計算し、比較の条件を選べる。 | 分散から、元のデータと同じ単位で散らばりを表そう。 |
| [分散の計算方法](https://naoki-kitano.github.io/Math-site/learn/m1-variance-calculation.html) | 二乗の平均と平均の二乗を区別し、計算しやすい分散の求め方を選べる。 | 一つずつ二乗した平均と、平均を二乗した値を比べよう。 |
| [データの変換](https://naoki-kitano.github.io/Math-site/learn/m1-data-transformation.html) | 一次変換で中心と散らばりのどちらが変わるかを判断できる。 | すべての値を同じだけずらすと、平均との差はどうなるだろう？ |
| [散布図と相関](https://naoki-kitano.github.io/Math-site/learn/m1-scatterplot.html) | 対応する二つの記録を一点に結び、点の並びから相関の向きを読める。 | 一人分の二つの記録を一点にして、点の並びを読もう。 |
| [相関係数](https://naoki-kitano.github.io/Math-site/learn/m1-correlation-coefficient.html) | 平均からのずれの積で相関を判断し、相関係数が定義できるか確かめられる。 | 平均からの二つのずれは、同じ向きに出やすいだろうか？ |
| [相関と因果関係](https://naoki-kitano.github.io/Math-site/learn/m1-correlation-causality.html) | 相関しか分からないとき、別の要因や因果を調べる方法を挙げられる。 | 二つの量が一緒に変わるとき、両方に関わる別の要因はあるだろうか？ |
| [仮説検定の考え方](https://naoki-kitano.github.io/Math-site/learn/m1-hypothesis-thinking.html) | 仮定と偏りの向きから数える範囲を決め、判断できることと断定できないことを分ける。 | 実験前に調べたい向きを決め、観測した回数と同じ場合も数えます。 |
| [データに基づく判断](https://naoki-kitano.github.io/Math-site/learn/m1-data-judgment.html) | 調査範囲や比較の条件を点検し、データが支える範囲で結論を述べられる。 | 誰について、どこまで言えるかをデータから判断しよう。 |
| [データの分析の章末確認](https://naoki-kitano.github.io/Math-site/learn/m1-data-analysis-check.html) | 知りたい変化がどの統計量に現れるか判断し、結論の根拠を示せる。 | 知りたいことに合う指標を選び、データから言える範囲を考えよう。 |

## 数学A

| 教材 | 生徒が身につける判断 | 解き方を選ぶ手がかり |
| --- | --- | --- |
| [書き出し・表・樹形図](https://naoki-kitano.github.io/Math-site/learn/ma-listing.html) | 抜けや重複を防ぐために最初の選択を固定できる。 | 最初の選択を行に固定すると、行と列の交点が一通りの選び方になる。 |
| [和の法則・積の法則](https://naoki-kitano.github.io/Math-site/learn/ma-sum-product.html) | 重ならない場合を足すか、枝ごとの選択肢を掛けるか判断できる。 | 重ならない選択肢から一つ選ぶときは足し、各選択に同数の候補が続くときは掛ける。 |
| [条件で変わる選び方](https://naoki-kitano.github.io/Math-site/learn/ma-changing-options.html) | 選択肢の数がそろわないときに、先に固定する条件を選べる。 | 先頭の0が禁じられると、一の位に何を使ったかで次の候補数が変わる。 |
| [集合の要素の個数](https://naoki-kitano.github.io/Math-site/learn/ma-set-count.html) | 共通部分を何回数えたかを調べ、和集合やその外の人数を求められる。 | 二つの集団に共通する人は和に二度現れるので、一回分を戻す。 |
| [順列と階乗](https://naoki-kitano.github.io/Math-site/learn/ma-permutation.html) | 全員を並べるときと一部に役割を決めるときで、どこまで掛けるか選べる。 | 順序をつける各場所に誰が残っているかを考えると、候補が一つずつ減る。 |
| [繰り返し使う並べ方](https://naoki-kitano.github.io/Math-site/learn/ma-repeated-choice.html) | 数字を再使用できるとき、先頭の $0$ を許すかで桁ごとの候補数を決められる。 | 数字を使い直せるかと、0から始められるかを分けて判断する。 |
| [条件のある順列](https://naoki-kitano.github.io/Math-site/learn/ma-restricted-permutation.html) | 隣り合う条件と端の指定を区別し、まとめる対象と内部の順序を決められる。 | 隣り合う二人をまとめ、その位置と内部の順序を別々に決める。 |
| [円順列](https://naoki-kitano.github.io/Math-site/learn/ma-circular-permutation.html) | 回転して同じ配置を一つとみなせるか、席の区別から判断できる。 | 回して同じなら一人を固定できる。席に番号があれば固定した人の席も数える。 |
| [組合せ](https://naoki-kitano.github.io/Math-site/learn/ma-combination.html) | 選ぶ順序による重複の回数を決め、組数を求められる。 | 一人目別の並びを同じ二人組の枠へ移すと、12を2で割る理由が見える。 |
| [順列と組合せの使い分け](https://naoki-kitano.github.io/Math-site/learn/ma-order-or-selection.html) | 入れ替えて同じ結果になるかを確かめ、順列と組合せを選ぶ。 | 同じ二人でも、代表と副代表を入れ替えると別の結果です。二人組を作るだけなら同じです。 |
| [同じものを含む順列](https://naoki-kitano.github.io/Math-site/learn/ma-identical-permutation.html) | 区別できない文字を仮に区別し、余分に数えた回数を求められる。 | 仮番号を外したとき区別が消える並びの数が、割るべき重複である。 |
| [組分け](https://naoki-kitano.github.io/Math-site/learn/ma-grouping.html) | 組名と人数を手がかりに、組の交換を重複として除くか決められる。 | 二組を交換して答えが同じかどうかは、組に別々の役割があるかで決まる。 |
| [全体から引く数え方](https://naoki-kitano.github.io/Math-site/learn/ma-count-complement.html) | 「少なくとも」「隣り合わない」の反対を定め、全体から引ける。 | 女子が少なくとも一人という条件から外れる組は、女子が0人の組に尽きる。 |
| [場合の数の章末確認](https://naoki-kitano.github.io/Math-site/learn/ma-counting-check.html) | 足す・掛ける・重複分を割る操作を、数える対象に応じて選べる。 | 入れ替えて同じか、各結果を何度数えたかを調べ、割る理由を説明する。 |
| [試行と事象](https://naoki-kitano.github.io/Math-site/learn/ma-events.html) | 試行の一つの結果を決め、事象に含まれる結果を列挙できる。 | 硬貨を投げた順番も一つの結果の一部で、事象は該当する結果の集まりである。 |
| [同様に確からしい結果](https://naoki-kitano.github.io/Math-site/learn/ma-equally-likely.html) | 同じ確率で起こる単位を、選び方から特定できる。 | 同じ色の各玉を区別し、数えている結果が本当に等確率かを確かめる。 |
| [場合の数と確率](https://naoki-kitano.github.io/Math-site/learn/ma-probability-count.html) | 全体と条件を満たす結果を同じ単位で数え、確率を求められる。 | 二個の玉の選び方では、分子と分母の両方で順序を同じように扱う。 |
| [確率の基本性質と余事象](https://naoki-kitano.github.io/Math-site/learn/ma-probability-complement.html) | 余事象を言葉に直し、全体の確率 $1$ から引ける。 | 表が少なくとも一回の反対は全部裏の一列である。 |
| [「または」の確率](https://naoki-kitano.github.io/Math-site/learn/ma-probability-union.html) | 重なる事象と排反な事象を見分け、重複分を引ける。 | 「または」で重なるカードを二度数えるので一回引く。 |
| [樹形図と確率](https://naoki-kitano.github.io/Math-site/learn/ma-probability-tree.html) | 一経路の積と、互いに重ならない経路の和を使い分けられる。 | 一つの経路では次の条件付き確率を掛け、重ならない経路は足す。 |
| [戻して引く・戻さずに引く](https://naoki-kitano.github.io/Math-site/learn/ma-replacement.html) | 玉を戻すかどうかから、次の袋の全体と赤玉の数を更新できる。 | 何を戻したかで次の全体と当たりの個数が両方決まる。 |
| [独立な試行](https://naoki-kitano.github.io/Math-site/learn/ma-independent-trials.html) | 一方の結果を知ったとき他方の確率が変わるかで独立を判断できる。 | 一回目を固定しても二回目の結果の割合が変わらなければ確率を掛けられる。 |
| [反復試行](https://naoki-kitano.github.io/Math-site/learn/ma-repeated-trials.html) | 独立性と成功確率が一定かを確かめ、成功位置の組数と一列の確率を掛けられる。 | 表が二回出る並びを一列ずつ数え、一列の確率が等しくなる根拠を独立性に置く。 |
| [条件付き確率](https://naoki-kitano.github.io/Math-site/learn/ma-conditional-probability.html) | 条件を満たすものに全体を絞り、確率を定義できるか判断できる。 | 条件に合うカードだけを残し、それを全体として偶数の割合を測り直す。 |
| [確率の乗法定理](https://naoki-kitano.github.io/Math-site/learn/ma-probability-multiplication.html) | 二つ目の確率の条件を読み、積で共通部分の確率を求められる。 | 全体の中のAの割合と、Aの中のBの割合を掛けると共通部分の割合になる。 |
| [独立と排反](https://naoki-kitano.github.io/Math-site/learn/ma-independent-exclusive.html) | 共通部分の有無と確率の積の一致を別々に判定できる。 | 排反では共通部分を、独立では一方を知ったときの確率の変化を調べる。 |
| [結果からさかのぼる確率](https://naoki-kitano.github.io/Math-site/learn/ma-posterior-probability.html) | 観測結果に合う経路だけを分母に残して、原因の確率を求められる。 | 箱を選ぶ確率込みで15個分に分け、赤の7個分を集めてからAの3個分を数える。 |
| [期待値](https://naoki-kitano.github.io/Math-site/learn/ma-expected-value.html) | 各結果の値と確率を対応づけ、単位を付けて期待値を求められる。 | 異なる得点の数ではなく、各得点を生む等確率な結果の個数を重みにする。 |
| [期待値と利益の比較](https://naoki-kitano.github.io/Math-site/learn/ma-expected-profit.html) | 費用を引いた期待利益と一度の損失の確率を区別できる。 | 外れにも参加費が掛かるので、全ての受取額から同じ費用を引く。 |
| [確率の章末確認](https://naoki-kitano.github.io/Math-site/learn/ma-probability-check.html) | 等確率な結果と条件に合わせた分母を選び、章内の確率問題を解き分けられる。 | 何を全体とする確率かを先に決めると、条件付き確率の分母を選べる。 |
| [図の条件と角](https://naoki-kitano.github.io/Math-site/learn/ma-figure-angles.html) | 平行・交点・三角形の条件に応じて使える角の性質を選べる。 | 平行線で二つの角を同じ頂点へ移すと三つの内角が一直線に並ぶ。 |
| [合同・相似と辺の対応](https://naoki-kitano.github.io/Math-site/learn/ma-congruence-similarity.html) | 頂点の順から辺を対応させ、相似比と合同条件を使い分けられる。 | 相似の順に頂点を対応させ、辺の両端から対応する辺を決める。 |
| [平行線と線分の比](https://naoki-kitano.github.io/Math-site/learn/ma-parallel-ratios.html) | 平行線から相似を見つけ、部分同士と部分対全体を区別できる。 | 平行線でできる相似では、頂点からの部分を元の辺全体に対応させる。 |
| [線分の比と面積比](https://naoki-kitano.github.io/Math-site/learn/ma-area-ratios.html) | 高さが共通か、底辺とともに変わるかで面積比を判断できる。 | 同じ直線を底辺にして頂点を固定すると高さが共通になり、面積比は底辺比になる。 |
| [三角形の成立と辺・角の大小](https://naoki-kitano.github.io/Math-site/learn/ma-triangle-sides-angles.html) | 三辺で三角形が作れるかを調べてから、最長辺に向かう角を選べる。 | 二辺をつないだ長さが最長辺を超えたとき初めて三角形が閉じる。 |
| [角の二等分線と辺の比](https://naoki-kitano.github.io/Math-site/learn/ma-angle-bisector.html) | 角の二等分線が対辺を内分・外分する配置から、比の和か差を選べる。 | 元の辺が内分なら和、外分なら差になることを点の順で決める。 |
| [三角形の重心](https://naoki-kitano.github.io/Math-site/learn/ma-centroid.html) | 中線のどの部分の長さが与えられたかで、比の一つ分を決められる。 | 中線を頂点側からたどると、重心までが二目盛り、中点までがもう一目盛りある。 |
| [三角形の内心と外心](https://naoki-kitano.github.io/Math-site/learn/ma-incenter-circumcenter.html) | 距離を測る相手が辺か頂点かで、内心・外心と半径を選べる。 | 辺への距離なら垂線を、頂点への距離なら中心から頂点への線分を測る。 |
| [チェバの定理](https://naoki-kitano.github.io/Math-site/learn/ma-ceva.html) | 三線が一点で交わる配置で、辺を巡る向きをそろえて残る比を求められる。 | 三辺を一周する向きを決め、分点の手前と先を同じ順で比にする。 |
| [メネラウスの定理](https://naoki-kitano.github.io/Math-site/learn/ma-menelaus.html) | 三点が一直線となる配置を見て、外点までの比を正しい向きに取れる。 | 分点が延長上なら線分は重なるので、元の辺は全体と部分の差になる。 |
| [辺の比による図形の証明](https://naoki-kitano.github.io/Math-site/learn/ma-geometry-converses.html) | 比の積と点の配置から、共点か共線かを結論できる。 | 比の積だけでなく、三つの分点の内外を見て使える逆を選ぶ。 |
| [円周角と弧](https://naoki-kitano.github.io/Math-site/learn/ma-inscribed-angle.html) | 頂点を含まない弧を選び、同じ弧のときと反対側のときで関係を選べる。 | 円周角の頂点を含まない弧を選び、その同じ弧の中心角と比べる。 |
| [円に内接する四角形](https://naoki-kitano.github.io/Math-site/learn/ma-cyclic-quadrilateral.html) | 内接から角を求める向きと、対角の和から内接を判定する向きを区別できる。 | 円に内接する凸四角形の向かい合う二角は、合わせて円全体の弧に対応する。 |
| [円の接線と半径](https://naoki-kitano.github.io/Math-site/learn/ma-circle-tangent.html) | 接点に半径を引き、直角三角形の計算か合同かを選べる。 | 接点に半径を引けば直角ができ、外点からの二本の接線は合同な三角形の対応辺になる。 |
| [接弦定理](https://naoki-kitano.github.io/Math-site/learn/ma-tangent-chord.html) | 弦をはさんで円周角の頂点と反対側の接線の向きを選べる。 | 同じ弦のどちら側に円周角の頂点があるかで、接線の半直線を選ぶ。 |
| [方べきの定理](https://naoki-kitano.github.io/Math-site/learn/ma-power-of-point.html) | 交点から測った二つの距離を特定し、割線と接線の積を使える。 | 積の因子はともに同じ点Pから交点までの長さで、円外では遠い交点まで弦を含む。 |
| [二つの円の位置関係](https://naoki-kitano.github.io/Math-site/learn/ma-two-circles.html) | 中心間距離を半径の和と差に比べ、接する場合と一致する場合を判別できる。 | 中心間距離を半径の和・差に照らし、同心同半径の一致も分けて考える。 |
| [二円の共通接線](https://naoki-kitano.github.io/Math-site/learn/ma-common-tangents.html) | 二中心が接線のどちら側にあるかで半径の和と差を選べる。 | 二中心が共通接線の同じ側か反対側かで、直角三角形の一辺が半径の差か和か決まる。 |
| [平面図形の性質の章末確認](https://naoki-kitano.github.io/Math-site/learn/ma-plane-geometry-check.html) | 図から平行・角・点の配置を読み、定理とその逆を使い分けられる。 | 線・点の配置が共線か共点かを見極め、比を使う方向を決める。 |
| [垂直二等分線と角の二等分線](https://naoki-kitano.github.io/Math-site/learn/ma-construction-bisectors.html) | 等距離を作る二つの円弧と合同を使い、二等分された理由を示せる。 | 同じ半径の円弧の二交点は両端から等距離なので、作る直線の向きと位置が決まる。 |
| [垂線と平行線の作図](https://naoki-kitano.github.io/Math-site/learn/ma-construction-perpendicular.html) | 垂直二等分線の性質から、直線外の点を通る垂線や平行線を作れる。 | 外点を中心に円を描いて直線上に等距離の二点を作ると、その垂直二等分線が外点を通る。 |
| [線分の等分と内分の作図](https://naoki-kitano.github.io/Math-site/learn/ma-construction-division.html) | 比の和から必要な等分数を決め、平行線と相似で線分上に移せる。 | 補助半直線に等間隔を作り、平行線で比を元の線分に移す。 |
| [円の接線の作図](https://naoki-kitano.github.io/Math-site/learn/ma-construction-tangents.html) | 接点が既知かどうかで、半径への垂線と直径を使う補助円を選べる。 | 中心と外点を直径の両端にすると、補助円との交点で接線に必要な直角ができる。 |
| [空間の二直線](https://naoki-kitano.github.io/Math-site/learn/ma-space-lines.html) | 直線の交点と平行性を調べ、見かけの交差とねじれの位置を区別できる。 | 空間では交わらないだけで平行とはいえず、同一平面と方向を調べる。 |
| [直線と平面・二平面](https://naoki-kitano.github.io/Math-site/learn/ma-space-lines-planes.html) | 平面への垂直と平面どうしの角を、どの二直線で調べるか選べる。 | 面との垂直は、その面内で交わる二本の直線との垂直から判定する。 |
| [空間の角と距離](https://naoki-kitano.github.io/Math-site/learn/ma-space-angle-distance.html) | 垂線の足を特定し、平面までの距離や射影と斜めの線の角を求められる。 | 底面に残るAを固定してGを真下のCへ移すと、AGと底面の角がAGとACの角になる。 |
| [立体の切り口](https://naoki-kitano.github.io/Math-site/learn/ma-solid-sections.html) | 同じ面にある切り口の点を選び、結んだ辺の長さから形を説明できる。 | 同じ面の二点ずつを順につなぐと、立体を切る平面の輪郭が閉じる。 |
| [多面体の頂点・辺・面](https://naoki-kitano.github.io/Math-site/learn/ma-polyhedron-counts.html) | 立体を組み立てながら頂点・辺・面の数を決め、関係式の適用条件を判断できる。 | 立体の頂点・辺・面を底面と上下をつなぐ部分に分け、重なりなく数える。 |
| [作図と空間図形の章末確認](https://naoki-kitano.github.io/Math-site/learn/ma-space-construction-check.html) | 作図では等距離、空間では交点と平行性など、図の見え方によらない根拠を選べる。 | 見取図の線が交差しても、空間での交点を主張するには同一平面上にあることが要る。 |
| [約数・倍数・素数](https://naoki-kitano.github.io/Math-site/learn/ma-divisors-primes.html) | 因数の組をどこまで調べれば漏れなく約数や素数を判定できるか決められる。 | 割る数と商を対にして約数を集め、素数判定は平方根までの素因数に絞る。 |
| [素因数分解と約数・平方数](https://naoki-kitano.github.io/Math-site/learn/ma-prime-factorization.html) | 約数を数えるときと平方数を作るときで、指数の選び方を変えられる。 | 約数の各素数の指数を独立に選ぶと、一組の指数に一つの約数が対応する。 |
| [最大公約数と最小公倍数](https://naoki-kitano.github.io/Math-site/learn/ma-gcd-lcm.html) | 二数をともに割る場合と同じ周期に戻る場合で、使う素因数の指数を選べる。 | 両方を割る指数は小さい方、両方の倍数に必要な指数は大きい方である。 |
| [整数の商と余り](https://naoki-kitano.github.io/Math-site/learn/ma-quotient-remainder.html) | 負の数でも余りの範囲を満たす側の倍数を選べる。 | 負の数も下側の倍数からの差を測れば、余りの範囲を満たす。 |
| [偶数・奇数の式による説明](https://naoki-kitano.github.io/Math-site/learn/ma-parity-proofs.html) | 偶奇の結論から目指す式の形を決め、括弧内が整数になることを示せる。 | 二つの整数の倍数部分に別々の文字を使い、和や積を2倍の整数と余りに分ける。 |
| [余りによる整数の分類](https://naoki-kitano.github.io/Math-site/learn/ma-remainder-classification.html) | 全ての整数を余りで分け、平方に現れる余りを漏れなく求められる。 | 元の整数を余りの全ての場合に分け、その平方の余りとして残るものを集める。 |
| [桁を使った倍数の判定](https://naoki-kitano.github.io/Math-site/learn/ma-divisibility-digits.html) | 割る数に応じて、桁の和と下二桁のどちらを見るべきか説明できる。 | 10と100から3の倍数を引くと1が残り、三桁の数は桁の和と同じ余りになる。 |
| [ユークリッドの互除法](https://naoki-kitano.github.io/Math-site/learn/ma-euclidean-algorithm.html) | 公約数を変えずに二数を小さくし、互除法で最大公約数を求められる。 | 割られる数と余りは、割る数の倍数を足し引きして移り合うので、公約数が一致する。 |
| [一次不定方程式の整数解](https://naoki-kitano.github.io/Math-site/learn/ma-linear-diophantine.html) | 一つの整数解から全解が動く幅を決め、解のない場合も判別できる。 | 一組の解の式を引いて右辺を0にし、互いに素な係数から差の全てを整数で表す。 |
| [整数解と個数の条件](https://naoki-kitano.github.io/Math-site/learn/ma-integer-count-conditions.html) | 個数に $0$ を許すかで候補の範囲を決め、整数解だけを残せる。 | $x\ge 1$ は下限の条件です。$x=1$ が整数解を与えるかは式に戻して確かめます。 |
| [有限小数と循環小数](https://naoki-kitano.github.io/Math-site/learn/ma-terminating-recurring.html) | 既約分母の素因数で有限小数を判定し、循環部分をそろえて分数に戻せる。 | 約分してから分母を調べると、10の累乗になるために足りない素因数を判定できる。 |
| [位取りと二進法](https://naoki-kitano.github.io/Math-site/learn/ma-binary-notation.html) | 二進数の位の重みを使い、読み書きの向きと繰り上がりを判断できる。 | 2で割った余りは一の位であり、商に残る上位の桁も同じ操作で取り出せる。 |
| [平面・空間の座標](https://naoki-kitano.github.io/Math-site/learn/ma-coordinates-space.html) | 動かない方向から、点が属する座標平面と座標軸を全て挙げられる。 | 座標が0ならその方向に移動しないため、原点からの移動が面または軸に限定される。 |
| [等分とゲームに使う整数](https://naoki-kitano.github.io/Math-site/learn/ma-mathematics-activities.html) | 等分では共通の長さを、石取りでは相手に渡す残数の規則を選べる。 | 相手と自分の取る数を合わせて毎回3個にすれば、相手へ3の倍数の石を渡し続けられる。 |
| [整数と数学の活用の章末確認](https://naoki-kitano.github.io/Math-site/learn/ma-integers-check.html) | 積の組、余り、整数の条件のどれを使えば候補を尽くせるか判断できる。 | 整数を二数の積や商と余りで表し、同じ約数や余りが保たれる操作を選ぶ。 |

## 数学B

| 教材 | 生徒が身につける判断 | 解き方を選ぶ手がかり |
| --- | --- | --- |
| [項と添字](https://naoki-kitano.github.io/Math-site/learn/mb-sequence-terms.html) | 添字に $1$ を足す操作と、項の値に $1$ を足す操作を区別する。 | 添字を項の番号として読み、番号を進める操作と項の値への加算を見分ける。 |
| [等差数列](https://naoki-kitano.github.io/Math-site/learn/mb-arithmetic.html) | 二つの項番号の差から、公差を何回足すか判断する。 | 二項の番号の差はその間の区間数なので、公差を掛ける。 |
| [等差数列の和](https://naoki-kitano.github.io/Math-site/learn/mb-arithmetic-sum.html) | 逆順に重ねた和が二組分になる理由を使い、途中からの項数も数える。 | 逆順の組を重ねると両端の和が一定になり、二列分から一列分を戻せる。 |
| [等比数列](https://naoki-kitano.github.io/Math-site/learn/mb-geometric.html) | 公比の符号と掛ける回数から、項の符号と大きさを判断する。 | 繰り返し掛けた回数が指数に入るので、初項の次を一回目と数える。 |
| [等比数列の和](https://naoki-kitano.github.io/Math-site/learn/mb-geometric-sum.html) | 公比倍した和との差を取り、公比 $1$ のときだけ方法を変える。 | 公比倍した和は同じべきが一列ずれるので、両端を残して引ける。 |
| [和の記号と添字](https://naoki-kitano.github.io/Math-site/learn/mb-sigma.html) | 添字の両端を含めて項数を求め、定数にも同じ項数を適用する。 | 下端と上端を含む整数を列挙し、番号ごとに指定した式を加える。 |
| [平方・立方の和](https://naoki-kitano.github.io/Math-site/learn/mb-power-sums.html) | 平方和と立方和で、差を取る前の式を選び、混ざった和を分ける。 | 立方体を広げる面・辺・角の増分を足し、隣接する立方体の体積の差から平方和を取り出す。 |
| [階差数列](https://naoki-kitano.github.io/Math-site/learn/mb-differences.html) | 初項から第 $n$ 項までに足す階差が $n-1$ 個になる理由を説明する。 | 一つの差を項と項の隙間に対応させ、目的の項の一つ前で差の和を止める。 |
| [部分分数分解](https://naoki-kitano.github.io/Math-site/learn/mb-partial-fractions.html) | 部分分数を通分した分子が元の分子に合うよう係数を決める。 | 逆数の差を通分した分子が分母二つの間隔になるので、その間隔から係数を決める。 |
| [差に直して求める和](https://naoki-kitano.github.io/Math-site/learn/mb-telescoping.html) | 差のずれに応じて、打ち消されずに残る両端の項を選ぶ。 | 同じ添字で符号の逆の項を合わせ、相手のない端だけ足す。 |
| [等差数列と等比数列の積の和](https://naoki-kitano.github.io/Math-site/learn/mb-weighted-geometric.html) | 公比倍して同じ指数をそろえ、末尾の項をどちらの符号で残すか判断する。 | 公比倍してべきの位置を合わせれば、中央の係数は隣同士の差になる。 |
| [数列と和の章末確認](https://naoki-kitano.github.io/Math-site/learn/mb-sequences-check.html) | 数列の規則を確かめ、一般項と和で使う方法を選ぶ。 | 公差・公比・項のずれを手掛かりに、逆順で重ねるか指数をそろえるかを選ぶ。 |
| [漸化式と初項](https://naoki-kitano.github.io/Math-site/learn/mb-recurrence.html) | 初項を出発点として、求めた項を次の入力に使う。 | 初項を最初の入力とし、出力を次の入力として規則を繰り返す。 |
| [差を足して解く漸化式](https://naoki-kitano.github.io/Math-site/learn/mb-recurrence-difference.html) | 一定なのが項と項の差か、差の作り方かを見分けて和を使う。 | 一回の増分だけが指定されているので、初項から目的の項までの増分を足す。 |
| [定数を引いて解く漸化式](https://naoki-kitano.github.io/Math-site/learn/mb-affine-recurrence.html) | 更新しても動かない値を見つけ、そこからの符号付きの差を等比数列として扱う。 | 固定点から測れば定数項が消え、符号付きの距離の倍率が一定になる。 |
| [和から一般項へ](https://naoki-kitano.github.io/Math-site/learn/mb-sum-to-term.html) | 差を使える添字の範囲を確認し、初項をまとめてよいか判定する。 | 初項からの和を二段にそろえると、重ならない最後の一項が和の差になる。 |
| [数学的帰納法による等式の証明](https://naoki-kitano.github.io/Math-site/learn/mb-induction-identities.html) | 和を仮定した部分と新しい一項に分け、帰納法の仮定を使う位置を決める。 | 次の和の最後の項を分ければ、仮定で置き換えられる和がそのまま残る。 |
| [整数・不等式の帰納法](https://naoki-kitano.github.io/Math-site/learn/mb-induction-properties.html) | 倍数では整数倍の形、不等式では仮定から目標までの差を利用して次を示す。 | 次の式に仮定の倍数・不等式の形を作り、整数性や掛ける数の符号を確かめる。 |
| [漸化式と数学的帰納法の章末確認](https://naoki-kitano.github.io/Math-site/learn/mb-recurrence-check.html) | 漸化式を進める操作と、次の場合の成立を示す帰納法を区別する。 | 差・倍率・固定点を読み分け、帰納法では次の式のどこに仮定を使えるかを見る。 |
| [確率変数と確率分布](https://naoki-kitano.github.io/Math-site/learn/mb-random-variable.html) | 同じ値を取る結果をまとめ、指定範囲に入る値の確率を足す。 | 同じ値を与える結果を一列に集め、重ならない結果の確率を合わせる。 |
| [確率変数の期待値](https://naoki-kitano.github.io/Math-site/learn/mb-expectation.html) | 同じ値が出る重みを数え、二乗を平均の前後どちらで行うか判断する。 | 同じ値のカードをまとめると、その値が平均に何回分寄与するかが確率になる。 |
| [確率変数の分散と標準偏差](https://naoki-kitano.github.io/Math-site/learn/mb-variance.html) | ずれの正負を消して散らばりを測り、元の単位へ戻すときは平方根を取る。 | 平均の両側のずれが相殺するため、二乗して確率を重みに平均する。 |
| [確率変数の一次変換](https://naoki-kitano.github.io/Math-site/learn/mb-random-transform.html) | 一次変換で平均・分散・標準偏差のどれに平行移動や符号が効くか決める。 | 平均と各点を一緒に動かすと、平均からの符号付きのずれに倍率だけが残る。 |
| [確率変数の和と独立性](https://naoki-kitano.github.io/Math-site/learn/mb-independent-sum.html) | 二つの変数の関係を読み、和や差の分散を足せるか判断する。 | 和のずれを二乗した交差項は独立なら期待値が0になり、差でも分散は足せる。 |
| [二項分布](https://naoki-kitano.github.io/Math-site/learn/mb-binomial-distribution.html) | 成功位置を数えるか、余事象を使うか、各回を足して平均や分散を得るか選ぶ。 | 同じ成功回数を作る並びを集め、その通り数に一列の確率を掛ける。 |
| [連続分布と確率密度](https://naoki-kitano.github.io/Math-site/learn/mb-continuous-distribution.html) | 密度の高さと確率を区別し、区間の幅が変わったときの面積を求める。 | 密度の高さを保ったまま区間を一点に縮めると面積が消えるので、一点の確率は0になる。 |
| [正規分布と標準化](https://naoki-kitano.github.io/Math-site/learn/mb-normal-distribution.html) | 標準化した境界の位置から、中央・片側・同じ側の面積の求め方を選ぶ。 | 平均と標準偏差で目盛りを付け替え、同じ領域を標準正規分布で読む。 |
| [分布を選ぶ条件](https://naoki-kitano.github.io/Math-site/learn/mb-distribution-conditions.html) | 回数の固定・独立性・確率の一定性と、正規近似の可否を見分ける。 | 試行回数・独立性・成功確率を確認し、正規近似では成功と失敗の期待回数を両方見る。 |
| [確率分布の章末確認](https://naoki-kitano.github.io/Math-site/learn/mb-distributions-check.html) | 離散か連続かを判別し、一点の確率と区間の確率を使い分ける。 | 個別の値に割り当てる確率か、区間の面積で与える確率かで集め方を決める。 |
| [母集団と標本調査](https://naoki-kitano.github.io/Math-site/learn/mb-sampling.html) | 知りたい全体と抽出された一部を区別し、選ばれない人がいるか調べる。 | 調べたい集団の誰が選ばれ、誰が実際に回答するかから偏りを判断する。 |
| [標本平均の分布](https://naoki-kitano.github.io/Math-site/learn/mb-sample-mean.html) | 個別の値と平均のばらつきを区別し、分散と標準誤差の分母を選ぶ。 | 一組の標本が一つの平均に変わるので、標本平均の散らばりを組ごとに数える。 |
| [二項分布の正規近似](https://naoki-kitano.github.io/Math-site/learn/mb-binomial-normal.html) | 近似の条件と補正の指定を読み、整数の棒をどこまで含めるか決める。 | 整数値の棒に幅1を割り当てれば、端の値とその棒の境界との半目盛りの差が分かる。 |
| [母平均の区間推定](https://naoki-kitano.github.io/Math-site/learn/mb-mean-interval.html) | 母標準偏差が既知か推定値かを読み、標準誤差で区間の半幅を決める。 | 点推定の両側に標準誤差の倍数を取り、標本平均のぶれを区間の幅にする。 |
| [母比率の区間推定](https://naoki-kitano.github.io/Math-site/learn/mb-proportion-interval.html) | 標本の人数から比率を作り、正規近似の条件と区間幅への影響を判断する。 | 比率用の標準誤差を標本比率から見積もり、成功・失敗の件数を見て正規近似を使う。 |
| [両側検定](https://naoki-kitano.github.io/Math-site/learn/mb-two-sided-test.html) | 対立仮説が両方向を含むか読み、帰無仮説の値で作った標準誤差を使う。 | 「異なる」という対立仮説に合わせ、左右両方の端の領域を先に定める。 |
| [片側検定](https://naoki-kitano.github.io/Math-site/learn/mb-one-sided-test.html) | 検定の向きを先に決め、反対側への大きなずれを棄却理由にしない。 | 対立仮説が指定する向きの端だけを用い、観測値がその側の境界を越えるかを見る。 |
| [推定・検定の結論の読み方](https://naoki-kitano.github.io/Math-site/learn/mb-inference-meaning.html) | 区間が対象とする母数と手順の信頼性を区別し、非棄却から言える範囲を判断する。 | 抽出ごとに動く区間と固定した母数を分け、被覆率を同じ手順を繰り返す性質として読む。 |
| [統計的な推測の章末確認](https://naoki-kitano.github.io/Math-site/learn/mb-inference-check.html) | 抽出、推定、検定のうち、どの条件と基準値を確かめるべきか選ぶ。 | 推定の中心は標本の値、検定でずれを測る基準は帰無仮説の値と見分ける。 |
| [増加率と複利](https://naoki-kitano.github.io/Math-site/learn/mb-compound-growth.html) | 利息を毎年同じ元金に掛けるか、その時点の残高に掛けるか選ぶ。 | 利息を付ける基準が元金か直前の残高かで、一定額と一定倍率を選ぶ。 |
| [積立・返済と漸化式](https://naoki-kitano.github.io/Math-site/learn/mb-balance-recurrence.html) | 利息と入出金の順を読み、更新式の符号と利息が付く回数を決める。 | 入金ごとに何回利息が付くかを数え、一期間の入金と利息の順を式にする。 |
| [データを一次関数で近似する](https://naoki-kitano.github.io/Math-site/learn/mb-data-function.html) | 二点の変化量から単位当たりの変化を求め、モデル上の値と観測値を区別する。 | 代表点を結んだ横・縦の変化量を比べ、一単位当たりの変化を予測に使う。 |
| [残差と予測の限界](https://naoki-kitano.github.io/Math-site/learn/mb-residuals.html) | 観測値から予測値を引いてずれの向きを読み、予測の適用範囲を判断する。 | 同じ横座標で予測値を引くと予測が0にそろい、観測点の高さが残差として読める。 |
| [調査とシミュレーション](https://naoki-kitano.github.io/Math-site/learn/mb-survey-simulation.html) | 計算機実験の前提と観測された割合を区別し、実態を知るための調査を設計する。 | 一回の実験から一つの結果が生まれるので、試行回数と実験回数を分けて相対度数を読む。 |
| [数学と社会生活の章末確認](https://naoki-kitano.github.io/Math-site/learn/mb-society-check.html) | 求めたい量に合わせ、残高の更新、予測と実測の比較、調査を使い分ける。 | 残高を変える時点、予測を比べる条件、データを得た過程に合わせてモデルを選ぶ。 |

## 数学C

| 教材 | 生徒が身につける判断 | 解き方を選ぶ手がかり |
| --- | --- | --- |
| [ベクトルの向きと成分](https://naoki-kitano.github.io/Math-site/learn/mc-vector-components.html) | 始点と終点の順から成分の引き算を決める。 | 始点に移動量を足すと終点になります。したがって移動量は「終点の座標−始点の座標」です。 |
| [ベクトルの和と差](https://naoki-kitano.github.io/Math-site/learn/mc-vector-sum.html) | 和では二つの移動をつなぎ、差ではどちらの終点からどちらへ進むか決める。 | 始点をそろえると、$\vec b+ \square=\vec a$ の移動は $\vec b$ の終点から $\vec a$ の終点へ向かいます。 |
| [実数倍と平行](https://naoki-kitano.github.io/Math-site/learn/mc-vector-scalar.html) | 全成分が同一の倍率で結ばれるかを調べ、平行を判定する。 | 倍率はすべての成分で共通です。一つの成分から求めた倍率を、残りの成分にも掛けます。 |
| [大きさと単位ベクトル](https://naoki-kitano.github.io/Math-site/learn/mc-vector-length.html) | 長さが $0$ かを確かめてから同じ向きの単位ベクトルを作る。 | 長さを $1$ にするには、各成分を元の長さで割ります。$\vec0$ は長さが $0$ なので割れません。 |
| [内積の意味と計算](https://naoki-kitano.github.io/Math-site/learn/mc-vector-dot.html) | 成分と角度のどちらが与えられたかで内積の計算法を選ぶ。 | 成分が分かれば同じ方向の成分どうしを掛けて足します。長さとなす角が分かれば $\|\vec a\|\|\vec b\|\cos\theta$ を使います。 |
| [なす角と垂直](https://naoki-kitano.github.io/Math-site/learn/mc-vector-angle.html) | なす角が定義できるかを確かめ、内積の符号から角の範囲を絞る。 | 長さは正なので、二本とも $\vec0$ でなければ内積の符号は $\cos\theta$ の符号です。垂直の判定には内積が $0$ かを調べます。 |
| [内分点と外分点](https://naoki-kitano.github.io/Math-site/learn/mc-vector-division.html) | 比の大小から内分点や外分点がどちら側に来るかを予測する。 | 内分では $A$ から $\overrightarrow{AB}$ の $\frac{m}{m+n}$ だけ進みます。外分点は線分の延長上にあります。 |
| [位置ベクトルと重心](https://naoki-kitano.github.io/Math-site/learn/mc-vector-centroid.html) | 中点と重心の違いを重みの比で説明する。 | 三頂点の重みは同じです。重心から各頂点への三本のベクトルを足すと $\vec0$ になります。 |
| [二つのベクトルによる表示](https://naoki-kitano.github.io/Math-site/learn/mc-vector-basis.html) | 二つの方向が平行かを調べ、係数を一意に決められるか判断する。 | 平行でない二方向なら表し方は一通りです。同じベクトルを二通りに書いたとき、それぞれの方向の係数が一致します。 |
| [交点と線分上の条件](https://naoki-kitano.github.io/Math-site/learn/mc-vector-intersection.html) | 交点を求めた後、両直線のパラメータが線分の範囲に入るかを判定する。 | 連立で求まるのは直線の交点です。線分どうしの交点なら、両方の媒介変数がそれぞれ $0$ から $1$ に入ります。 |
| [直線と線分のベクトル表示](https://naoki-kitano.github.io/Math-site/learn/mc-vector-line.html) | 同じベクトル式でも直線と線分で実数の範囲を変える。 | $\vec a+t(\vec b-\vec a)$ は $t=0$ で $A$、$t=1$ で $B$。その間に限ると線分になり、実数全体を使うと直線になります。 |
| [ベクトルによる図形の証明](https://naoki-kitano.github.io/Math-site/learn/mc-vector-proof.html) | 平行には実数倍、垂直には内積を使って図形の関係を証明する。 | 点の関係を示すには、まず同じ始点から測ります。二本の向きは実数倍、直角は内積で判定できます。 |
| [平面ベクトルの章末確認](https://naoki-kitano.github.io/Math-site/learn/mc-vectors-check.html) | 位置・移動・角度・位置関係から使うベクトルの式を選ぶ。 | 位置は基準点から、移動は始点から測ります。長さが $0$ でない二本なら、平行は実数倍、垂直は内積で確かめます。 |
| [空間座標と距離](https://naoki-kitano.github.io/Math-site/learn/mc-space-coordinates.html) | 空間の距離を床面の移動と高さに分け、垂線の足を特定する。 | 空間の対角線は、床面内の移動と高さを二辺とする直角三角形の斜辺です。 |
| [空間ベクトルの演算と内積](https://naoki-kitano.github.io/Math-site/learn/mc-space-dot.html) | 三方向の演算で、成分ごとに残す量と一つの数へ足す量を区別する。 | 空間の内積でも、同じ軸の成分どうしを掛けます。三方向の積を足すと一つの数になります。 |
| [空間の分点と重心](https://naoki-kitano.github.io/Math-site/learn/mc-space-division.html) | 空間でも三つの座標を共通の比で分け、分点と重心を求める。 | 内分点まで進む割合は三方向とも同じです。例えば中点なら、各座標で差の半分だけ進みます。 |
| [空間の直線と平面](https://naoki-kitano.github.io/Math-site/learn/mc-space-line-plane.html) | 基準点から動ける方向を数え、直線・平面の式や点の所属を決める。 | 一点から一方向へ動くと直線、平行でない二方向へ独立に動くと平面を表せます。 |
| [平面の法線と球面](https://naoki-kitano.github.io/Math-site/learn/mc-space-normal-sphere.html) | 法線との内積と中心からの距離を使い分け、平面と球面の方程式を立てる。 | 法線に垂直な移動を集めると平面、中心から一定の距離にある点を集めると球面になります。 |
| [空間ベクトルの章末確認](https://naoki-kitano.github.io/Math-site/learn/mc-space-check.html) | 空間の条件を、方向の数や固定された距離で読み分ける。 | 直線では一方向、平面では平行でない二方向に動けます。球面では中心からの距離が一定です。 |
| [複素数を点で表す](https://naoki-kitano.github.io/Math-site/learn/mc-complex-point.html) | 実部と虚部を読み、絶対値と共役を平面上の操作で説明する。 | 実部は横、虚部は縦の座標です。絶対値は、この点と原点を結ぶ線分の長さです。 |
| [複素数の和・差と距離](https://naoki-kitano.github.io/Math-site/learn/mc-complex-distance.html) | 二点の差を向きのある移動、差の絶対値を距離として使い分ける。 | $\beta-\alpha$ は $\alpha$ から $\beta$ への移動です。絶対値 $\|\beta-\alpha\|$ を取ると二点間の距離になります。 |
| [複素数の極形式](https://naoki-kitano.github.io/Math-site/learn/mc-complex-polar.html) | 軸上・象限・原点を見分け、指定範囲で偏角を選ぶ。 | 原点以外では、偏角の余弦と正弦の符号が実部と虚部の符号に一致します。軸上では一方が $0$ です。 |
| [積・商と回転](https://naoki-kitano.github.io/Math-site/learn/mc-complex-product.html) | 積と商で長さと偏角をどう変えるかを決める。 | 積では絶対値を掛け、偏角を足します。$i$ の絶対値は $1$、偏角は $\frac\pi2$ なので、長さを保って直角だけ回ります。 |
| [ド・モアブルの定理](https://naoki-kitano.github.io/Math-site/learn/mc-complex-powers.html) | 累乗で長さに指数を、偏角に倍率を適用する。 | 累乗では同じ複素数を繰り返し掛けるので、絶対値は累乗、偏角は指数倍になります。 |
| [複素数の累乗根](https://naoki-kitano.github.io/Math-site/learn/mc-complex-roots.html) | 偏角に一周分を足してから割る理由を説明し、累乗根をすべて挙げる。 | $n$ 乗して同じ向きに戻る根は、原点中心の円上に $\frac{2\pi}{n}$ 間隔で並びます（右辺は $0$ 以外）。 |
| [原点以外を中心とする回転](https://naoki-kitano.github.io/Math-site/learn/mc-complex-rotation.html) | 指定された中心を原点へ移し、回転の向きに合う複素数を掛けて戻す。 | 回転の中心 $\alpha$ を原点に移してから回し、最後に元の位置へ戻します。$w=\alpha+(z-\alpha)(\cos\theta+i\sin\theta)$。 |
| [複素数で表す円と直線](https://naoki-kitano.github.io/Math-site/learn/mc-complex-locus.html) | 差の絶対値を距離と読み、一定距離と等距離から軌跡を選ぶ。 | $\|z-\alpha\|$ は二点間の距離です。式を距離の条件として読み、図形上のどの点も元の式を満たすか確かめます。 |
| [複素数の商と図形の角度](https://naoki-kitano.github.io/Math-site/learn/mc-complex-angle.html) | 同じ頂点からの二方向の商で、回転角や一直線上かどうかを判断する。 | $\beta-\alpha$ と $\gamma-\alpha$ は頂点をそろえた二方向です。どちらも $0$ でなければ、商の偏角がその間の回転角になります。 |
| [複素数平面の章末確認](https://naoki-kitano.github.io/Math-site/learn/mc-complex-check.html) | 複素数の差・積・商から、図形を調べるための操作を選び直す。 | 差は移動、積は拡大と回転を表します。原点以外を中心に回すときは、先に中心を引きます。 |
| [放物線の焦点と準線](https://naoki-kitano.github.io/Math-site/learn/mc-parabola.html) | 二乗されていない文字と係数の符号から焦点と準線を決める。 | 準線までの距離は垂線の長さです。頂点は、焦点とそこから準線に下ろした垂線の足との中点です。 |
| [楕円の軸と焦点](https://naoki-kitano.github.io/Math-site/learn/mc-ellipse.html) | 長軸を見分け、短軸の端でできる直角三角形から焦点を求める。 | 長軸の両端では二距離の和が長軸の長さ $2a$ になります。短軸の端では両方の距離が $a$ なので $c^2=a^2-b^2$ です。 |
| [双曲線の頂点と漸近線](https://naoki-kitano.github.io/Math-site/learn/mc-hyperbola.html) | 正の項で双曲線の開く向きを決め、漸近線の傾きを選ぶ。 | $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$ の頂点は $(\pm a,0)$、焦点は $(\pm\sqrt{a^2+b^2},0)$。漸近線は $y=\pm\frac ba x$ です。 |
| [二次曲線の平行移動](https://naoki-kitano.github.io/Math-site/learn/mc-conic-shift.html) | 平行移動した点から移動量を引き、元の曲線の式に戻す。 | 移動後の点 $(x,y)$ から移動量 $(h,k)$ を引くと元の点です。元の式に $(x-h,y-k)$ を入れます。 |
| [曲線と直線の共有点](https://naoki-kitano.github.io/Math-site/learn/mc-conic-intersection.html) | 両方の式を満たす実数解を探し、共有点の個数と座標を決める。 | 一方の式をもう一方に代入すると、二つを同時に満たす座標だけが残ります。各解に対応するもう一方の座標も求めます。 |
| [二次曲線の接線](https://naoki-kitano.github.io/Math-site/learn/mc-conic-tangent.html) | 接点の重解条件を使い、垂直な接線も含めて式を求める。 | 直線を代入すると、接点では二つの交点が一つに重なります。傾きで表せない垂直な接線もあります。 |
| [二次曲線の章末確認](https://naoki-kitano.github.io/Math-site/learn/mc-conics-check.html) | 焦点・準線と距離の和や差を手掛かりに二次曲線の種類を選ぶ。 | 放物線では焦点と準線への距離が等しく、楕円では二焦点への距離の和、双曲線では差の絶対値が一定です。 |
| [媒介変数の消去と範囲](https://naoki-kitano.github.io/Math-site/learn/mc-parametric-elimination.html) | 媒介変数を消去した式に、実際に点が通る範囲を加える。 | 媒介変数を消すと、動ける範囲の情報が失われることがあります。残った曲線上の点に、元の範囲の $t$ が対応するか確かめます。 |
| [円・楕円の媒介変数表示](https://naoki-kitano.github.io/Math-site/learn/mc-parametric-ellipse.html) | 正弦の符号と始点から、楕円のどこをどちら向きに進むか決める。 | $t$ を増やすと点は $(a,0)$ から $(0,b)$ へ進みます。$0\leqq t\leqq\pi$ なら $\sin t\geqq0$ なので上半分だけです。 |
| [極座標と直交座標](https://naoki-kitano.github.io/Math-site/learn/mc-polar-coordinates.html) | 距離と角度の指定範囲を使って極座標と直交座標を変換する。 | 原点以外では、横と縦の符号から角度の候補を絞ります。原点では $r=0$ なので、どの角度でも同じ点です。 |
| [極方程式で表す直線と円](https://naoki-kitano.github.io/Math-site/learn/mc-polar-equation.html) | 極方程式を直交座標に直し、原点も元の式で確認する。 | $r$ で割る操作は $r=0$ を除きます。原点が元の条件を満たすかは、元の極方程式で確かめます。 |
| [媒介変数と極座標の章末確認](https://naoki-kitano.github.io/Math-site/learn/mc-curves-check.html) | 文字を消した後、得た図形の各点が元の条件を満たすかを調べる。 | 媒介変数を消したら、その範囲で実際に通る点を確認します。極方程式では原点が含まれるかも調べます。 |
| [目的に合うグラフの表現](https://naoki-kitano.github.io/Math-site/learn/mc-data-representation.html) | 何を比べるかから、棒の長さ・円の面積・点の位置など適切な表現を選ぶ。 | 項目の大小は同じ基準からの長さ、時間変化は横軸の順序、二つの量の関係は点の位置で読み取れます。 |
| [行列で数量を表す](https://naoki-kitano.github.io/Math-site/learn/mc-matrix-table.html) | 行と列が表す対象を特定し、同じ数量だけを足す。 | 成分は「どの行の、どの列か」で決まります。表を足すときは、対応する成分の対象と単位をそろえます。 |
| [行列の積と合計](https://naoki-kitano.github.io/Math-site/learn/mc-matrix-product.html) | 行と列を同じ商品の順に結び、積が定義できるかと結果の大きさを判断する。 | 同じ商品の個数と単価を掛けると、その商品の金額です。一つの行と一つの列を対応させ、商品ごとの金額を合計します。 |
| [離散グラフと経路](https://naoki-kitano.github.io/Math-site/learn/mc-discrete-graph.html) | 経路の移動時間を足し、向きと辺の本数に合う経路だけを数える。 | 所要時間は通る辺の時間の和です。二本の辺を通る方法は、出発点・中継点・到着点の組で数えます。 |
| [数学的な表現の工夫の章末確認](https://naoki-kitano.github.io/Math-site/learn/mc-representation-check.html) | 表・図・行列で同じ量や中継点がどこに対応するかを判断する。 | 行列の積では、左の列と右の行が表す対象をそろえます。経路を数える場合は中継点がその対応を決めます。 |

## 中学数学

| 教材 | 生徒が身につける判断 | 解き方を選ぶ手がかり |
| --- | --- | --- |
| [正負の数の足し算と引き算](https://naoki-kitano.github.io/Math-site/learn/jr-signed-add.html) | 負号の役割から、数直線を進む向きを決める。 | 引く数を反対の数に直すと、数直線を進む向きが決まります。 |
| [正負の数の掛け算と割り算](https://naoki-kitano.github.io/Math-site/learn/jr-signed-product.html) | 二つの数の符号から積・商の符号を決める。 | 二つの数の符号で答えの符号を決め、絶対値で大きさを求めます。 |
| [計算の順序と累乗](https://naoki-kitano.github.io/Math-site/learn/jr-order-powers.html) | 括弧と指数を見て、先に計算する範囲を決める。 | 指数の左を見て、どこまでが二乗の対象かを決めます。 |
| [分数の計算](https://naoki-kitano.github.io/Math-site/learn/jr-fractions.html) | 分数の加法では一切れの大きさをそろえ、除法では割る数を $1$ にする。 | 足すときは一切れの大きさをそろえ、割るときは割る数を $1$ にします。 |
| [比と割合](https://naoki-kitano.github.io/Math-site/learn/jr-ratio-percent.html) | 比で分けるときの一つ分と、値引き後に残る割合を求める。 | 割合の分母は基準の量です。値引きなら元の価格を基準にします。 |
| [約数と素因数分解](https://naoki-kitano.github.io/Math-site/learn/jr-prime-factors.html) | 素因数の個数を比較して最大公約数を選ぶ。 | 素因数を並べると、二つの数に共通する因数が見えます。 |
| [数と計算の基礎の章末確認](https://naoki-kitano.github.io/Math-site/learn/jr-numbers-check.html) | 符号・指数・分数記号を手がかりに、計算の順序を選ぶ。 | 括弧と指数から、最初に計算するまとまりを決めます。 |
| [文字の意味と代入](https://naoki-kitano.github.io/Math-site/learn/jr-substitution.html) | 負数をひとまとめに代入し、係数と指数を読み分ける。 | 負の数を入れるときは、符号ごと括弧に入れます。 |
| [同類項と分配法則](https://naoki-kitano.github.io/Math-site/learn/jr-like-terms.html) | 係数をまとめる項と、括弧の中へ分配する積を区別する。 | 同じ文字の積を一まとまりと見れば、足すのはその係数です。 |
| [文字式の掛け算と割り算](https://naoki-kitano.github.io/Math-site/learn/jr-monomials.html) | 積の因数の個数と、約分前に除外する値を判断する。 | 同じ文字がいくつ掛かっているかを数えると、積の指数が決まります。 |
| [括弧の積と展開](https://naoki-kitano.github.io/Math-site/learn/jr-expansion.html) | 二つの括弧からどの項どうしを掛けるか決める。 | 左の括弧の各項を、右の括弧の各項に一度ずつ掛けます。 |
| [因数分解の基本](https://naoki-kitano.github.io/Math-site/learn/jr-factorization.html) | 全項に共通する因数か、和と積が合う二数かを選ぶ。 | まず全項に共通する因数を探し、くくり出します。 |
| [文字と式の基礎の章末確認](https://naoki-kitano.github.io/Math-site/learn/jr-algebra-check.html) | 式の目的から代入・展開・因数分解を選び、逆の操作で確かめる。 | 同類項は係数を足し、展開では括弧の中の各項に掛けます。 |
| [等式の変形と一次方程式](https://naoki-kitano.github.io/Math-site/learn/jr-linear-equation.html) | 求める文字の項を残すため、左右に同じ操作を選ぶ。 | 左右に同じ操作をすると、等しさを保ったまま文字だけを残せます。 |
| [連立方程式](https://naoki-kitano.github.io/Math-site/learn/jr-simultaneous.html) | 係数が打ち消し合うときは加減法、片方の文字が表されていれば代入法を選ぶ。 | 一方の文字を消すと、もう一方の文字だけの方程式になります。 |
| [式の変形と数量の関係](https://naoki-kitano.github.io/Math-site/learn/jr-formula-quantities.html) | 何が一つ分で何が固定の量かを見て、等式の変形を決める。 | 求める文字を一つ選び、その文字に掛かる数や足された量を取り除きます。 |
| [平方根と根号](https://naoki-kitano.github.io/Math-site/learn/jr-square-roots.html) | 平方根をすべて求める問いと、根号の値を求める問いを区別する。 | 二乗して同じ正の数になる数は二つ。根号が表すのはそのうち正の方です。 |
| [平方根の計算と有理化](https://naoki-kitano.github.io/Math-site/learn/jr-root-calculation.html) | 根号を簡単にするには平方数の因数を探し、有理化では値を保つ積を選ぶ。 | 根号の中を平方数と残りの積に分けると、平方数を根号の外へ出せます。 |
| [二次方程式と積が0になる条件](https://naoki-kitano.github.io/Math-site/learn/jr-quadratic-equation.html) | 積が $0$ になる条件、平方の符号、平方の形への変形から解法を選ぶ。 | 積が $0$ なら、少なくとも一方の因数が $0$。各因数から解を拾います。 |
| [方程式と平方根の基礎の章末確認](https://naoki-kitano.github.io/Math-site/learn/jr-equations-check.html) | 等式を保つ変形を選び、解を落とす割り算や実数解の有無に注意する。 | 両辺に同じ操作をして、求める文字を一方に残します。 |
| [座標とグラフ上の点](https://naoki-kitano.github.io/Math-site/learn/jr-coordinates.html) | 横座標を代入した結果と縦座標を比べ、点がグラフ上にあるか決める。 | 横の座標を式に入れ、出てきた値を点の縦の座標と比べます。 |
| [比例と反比例](https://naoki-kitano.github.io/Math-site/learn/jr-proportion.html) | 比例では比、反比例では積のどちらが一定かを見抜く。 | 比例なら対応する値の比が、反比例なら積が一定です。 |
| [一次関数の傾きと切片](https://naoki-kitano.github.io/Math-site/learn/jr-linear-function.html) | 一次関数の傾きと切片を読み、二点からは増加量の比を求める。 | 横に $1$ 進んだときの高さの変化が傾きです。 |
| [二乗に比例する関数](https://naoki-kitano.github.io/Math-site/learn/jr-quadratic-function.html) | 二乗で同じ高さになる入力を選び、区間ごとの変化の割合を求める。 | 二乗に比例すると、横の値を $2$ 倍にしたとき縦の値は $4$ 倍になります。 |
| [座標と関数の基礎の章末確認](https://naoki-kitano.github.io/Math-site/learn/jr-functions-check.html) | 点の座標を使って、グラフの所属・比例定数・傾き・変化の割合を区別する。 | 横の値を式に入れ、対応する縦の値を求めます。 |
| [角と平行線の基本](https://naoki-kitano.github.io/Math-site/learn/jr-angles.html) | 平行線で等しい角と、和が $180^\circ$ になる角を見分ける。 | 一直線に並ぶ角、平行線にできる角、三角形の内角を見分けます。 |
| [合同と証明の読み方](https://naoki-kitano.github.io/Math-site/learn/jr-congruence.html) | 合同の対応順を読み、等しい角が二辺の間にあるか判断する。 | 対応する頂点をそろえ、どの辺と角が等しいかを確かめます。 |
| [相似と長さ・面積の比](https://naoki-kitano.github.io/Math-site/learn/jr-similarity.html) | 相似比を読み、長さには倍率を、面積には倍率の二乗を使う。 | 相似な図形では、対応する辺の倍率はどの組でも同じです。 |
| [円周角と中心角](https://naoki-kitano.github.io/Math-site/learn/jr-circle-angles.html) | 二つの角が同じ弧を見込むか確かめ、 $2$ 倍か半分かを決める。 | 角の両辺を円周までたどり、どの弧を見込むかを確かめます。 |
| [三平方の定理](https://naoki-kitano.github.io/Math-site/learn/jr-pythagoras.html) | 外枠と取り除く面積が等しい理由で三平方の定理を説明し、求める辺から加減を選ぶ。 | 同じ正方形から合同な直角三角形を $4$ 枚ずつ除くと、残りの面積を二通りに表せます。 |
| [面積・体積と高さ](https://naoki-kitano.github.io/Math-site/learn/jr-area-volume.html) | 底辺や底面に垂直な高さを選び、図形に応じて面積や体積を求める。 | 底辺や底面を決めると、高さを測る向きはそれに垂直です。 |
| [図形の基礎の章末確認](https://naoki-kitano.github.io/Math-site/learn/jr-geometry-check.html) | 向きが違う図形で対応を特定し、必要な辺や角の性質を選ぶ。 | 合同や相似を使うときは、対応する頂点を同じ順に並べます。 |
| [平均値と中央値](https://naoki-kitano.github.io/Math-site/learn/jr-averages.html) | 代表値の決め方を区別し、極端な値の影響を判断する。 | 平均値は値の合計で、中央値は小さい順に並べたときの位置で決まります。 |
| [度数と四分位数](https://naoki-kitano.github.io/Math-site/learn/jr-frequency-quartiles.html) | 相対度数の分母を選び、データの個数から四分位数の位置を決める。 | 相対度数は全体に占める割合、四分位数は並べた値を区切る位置から求めます。 |
| [確率と同様に確からしい結果](https://naoki-kitano.github.io/Math-site/learn/jr-probability.html) | 同様に確からしい結果を選び、該当数の比か余事象を使う。 | 確率を個数の比で求めるには、各結果の起こりやすさが同じかを確かめます。 |
| [標本調査と推定](https://naoki-kitano.github.io/Math-site/learn/jr-sampling.html) | 標本の取り方を確かめ、比率から全体を見積もれるか判断する。 | 標本の割合を全体に当てはめる前に、初めから選ばれない人や物がないかを見ます。 |
| [データと確率の基礎の章末確認](https://naoki-kitano.github.io/Math-site/learn/jr-data-check.html) | 合計・中央の位置・全体の個数のどれを使うか決め、比や代表値を解釈する。 | 割合を求めるときは、どこまでが全体かを決めます。 |
