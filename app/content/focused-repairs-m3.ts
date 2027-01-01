import { intermediateReview } from "./intermediate-review";
import type { FocusedRepair } from "./local-repair";
const m = String.raw;

export const focusedRepairsM3: FocusedRepair[] = [
  ...intermediateReview.reminders,
  {
    ids: [
      "m3-antiderivative-constant-practice-1-v1", "m3-antiderivative-constant-practice-2-v1",
    ],
    title: "傾きが一定の直線を考える",
    text: m`実数全体で傾きが常に $a$ なら、グラフは直線で、切片 $C$ は自由です。例えば $(5x+C)'=5$ なので $\int5\,dx=5x+C$。$C$ は任意の定数です。`,
  },
  {
    ids: ["m3-domain-range-6-v1"],
    title: "平方根の最小値を見る",
    text: m`$y=\sqrt{x}+b$ では $x=0$ のとき $y=b$。$\sqrt{x}$ は $0$ 以上の値をすべてとるので、値域の下端は $b$ です。`,
  },
  {
    ids: ["m3-domain-range-16-v1"],
    title: "入力の端を含むか確かめる",
    text: m`例えば $1\le x<4$ なら、平方根は増加するので $1\le\sqrt{x}<2$。$x=4$ を使えないため、$\sqrt{x}=2$ にはなりません。`,
  },
  {
    ids: ["m3-geometric-sequence-limit-10-v1"],
    title: "倍率より先に初項を見る",
    text: m`次の項が前の項の $k$ 倍なら、$a_2=ka_1$、$a_3=k^2a_1$。$|k|>1$ でも、絶対値が増えるのは初項が $0$ でないときです。`,
  },
  {
    ids: ["m3-recurrence-limit-4-v1"],
    title: "繰り返しを式で確かめる",
    text: m`$a_{n+1}=b-a_n$ なら $a_{n+2}=b-(b-a_n)=a_n$。最初の二つの値が同じかどうかで、定数列か交互に繰り返すかが決まります。`,
  },
  {
    ids: [
      "m3-recurrence-limit-6-v1", "m3-recurrence-limit-12-v1",
    ],
    title: "初項がそのまま次の項になるか",
    text: m`$a_{n+1}=3a_n-8$ なら、$4$ を入れると $3\cdot4-8=4$ に戻ります。初項がこの値なら、同じ計算を繰り返しても値は変わりません。`,
  },
  {
    ids: ["m3-recurrence-limit-8-v1"],
    title: "固定点からの差を追う",
    text: m`$a_{n+1}=3a_n-2$ なら $1$ を入れると $1$ に戻ります。両辺から $1$ を引くと $a_{n+1}-1=3(a_n-1)$。差の符号と、何倍になるかを見ます。`,
  },
  {
    ids: ["m3-limit-and-value-6-v1"],
    title: "点の左右の値で極限を調べる",
    text: m`$f(a)$ がなくても、$a$ の左右での値は調べられます。両側から同じ実数に近づけば、その数が極限です。`,
  },
  {
    ids: [
      "m3-unknown-contact-practice-4-v1", "m3-unknown-contact-review-2-v1",
    ],
    title: "同じ傾きの接点をすべて探す",
    text: m`傾き $m$ なら $f'(a)=m$ を解きます。解が複数あれば、それぞれの $a$ で $y-f(a)=m(x-a)$ を作り、同じ直線は一度だけ数えます。`,
  },
  {
    ids: ["m3-mean-value-theorem-practice-6-v1"],
    title: "条件を満たす点をすべて探す",
    text: m`平均値の定理が保証するのは、条件を満たす点が少なくとも一つあることです。割線と同じ傾きになる解のうち、開区間に入るものをすべて残します。`,
  },
  {
    ids: ["m3-velocity-acceleration-practice-4-v1"],
    title: "静止と方向転換を区別する",
    text: m`$v=0$ ならその瞬間は静止します。進む向きは速度の符号で決まるので、前後の符号まで比べます。例えば $v=t-3$ なら、$t=3$ の前は負、後は正です。`,
  },
  {
    ids: ["m3-function-input-8-v1"],
    title: "関数に入れる前と後",
    text: m`例えば $g(x)=x^2$。先に $3$ を足すと $g(x+3)=(x+3)^2$、後から足すと $g(x)+3=x^2+3$ です。`,
  },
  {
    ids: ["m3-function-input-11-v1"],
    title: "代入後の分母を確かめる",
    text: m`$g(t)=\dfrac2{t-4}$ なら $g(6)=\dfrac2{6-4}=1$。$t=4$ では分母が $0$ なので値はありません。`,
  },
  {
    ids: ["m3-domain-range-2-v1"],
    title: "増える直線の端に注目する",
    text: m`$x\ge1$ で $y=2x+1$ は、左端で $3$。右へ進むほど大きくなり、$3$ 以上の値をすべてとります。`,
  },
  {
    ids: ["m3-domain-range-4-v1"],
    title: "区間にある頂点と両端を比べる",
    text: m`$y=x^2$ は $x=0$ まで減り、その後増えます。$-4\le x\le2$ では、両端で $16,4$、頂点で $0$ なので $0\le y\le16$ です。`,
  },
  {
    ids: ["m3-domain-range-9-v1"],
    title: "対数の中は正",
    text: m`正の底の累乗は必ず正です。例えば $\log_5(x+1)$ では $x+1>0$ より $x>-1$。端の $-1$ は含みません。`,
  },
  {
    ids: [
      "m3-domain-range-11-v1", "m3-composition-domain-15-v1",
    ],
    title: "根号の条件と分母の条件を重ねる",
    text: m`$\dfrac{\sqrt{x+2}}{x-3}$ なら $x+2\ge0$ と $x-3\ne0$。分子が $0$ の $-2$ は使えますが、分母が $0$ の $3$ は除きます。`,
  },
  {
    ids: ["m3-domain-range-12-v1"],
    title: "出力を先に決める",
    text: m`$y=\dfrac{3}{x-4}$ は分子が $0$ でないので $y=0$ にはなりません。$y\ne0$ なら $x=4+\dfrac3y$ とすれば、その値になります。`,
  },
  {
    ids: ["m3-rational-functions-3-v1"],
    title: "元の二本の漸近線を動かす",
    text: m`$y=\dfrac1{x+3}+1$ は $y=\dfrac1x$ を左へ $3$、上へ $1$ 動かしたものです。分母が $0$ になる $x=-3$ と、遠くで近づく $y=1$ が漸近線です。`,
  },
  {
    ids: [
      "m3-rational-functions-6-v1", "m3-rational-functions-12-v1",
    ],
    title: "水平な漸近線からの差",
    text: m`$y$ から漸近線の高さを引きます。$y=3-\frac2{x+1}$ で $x<-1$ なら、$y-3=-\frac2{x+1}>0$。差が正なので直線 $y=3$ より上です。`,
  },
  {
    ids: ["m3-rational-functions-7-v1"],
    title: "軸ごとに条件を分ける",
    text: m`横軸上では $y=0$、縦軸上では $x=0$ です。例えば $y=\dfrac1{x-2}$ は分子が $0$ にならず、横軸とは交わりません。$x=0$ は使えるので縦軸と交わります。`,
  },
  {
    ids: [
      "m3-rational-functions-8-v1", "m3-rational-functions-16-v1",
    ],
    title: "約分で消えた分母の条件",
    text: m`約分しても、元の分母が $0$ になる値は除きます。$\frac{x^2-9}{x-3}=x+3$ は $x\ne3$ で成立します。直線 $y=x+3$ から点 $(3,6)$ を除きます。`,
  },
  {
    ids: ["m3-rational-functions-10-v1"],
    title: "高さが0になる入力を探す",
    text: m`$y=\dfrac1{x-2}-1$ と横軸の交点なら $x\ne2$ で $y=0$ とおきます。$\dfrac1{x-2}=1$ より $x=3$、交点は $(3,0)$ です。`,
  },
  {
    ids: ["m3-rational-functions-11-v1"],
    title: "指定された入力で縦の座標を求める",
    text: m`例えば $y=-\dfrac4{x-1}$ なら、$x=-1$ で分母は $-2$。$y=2$ なので、点の座標は $(-1,2)$ です。`,
  },
  {
    ids: ["m3-rational-functions-15-v1"],
    title: "分母の倍数を作り、縦軸上では0を入れる",
    text: m`$\dfrac{x+3}{x+1}=1+\dfrac2{x+1}$（$x\ne-1$）。分子を $(x+1)+2$ に分けました。縦軸上では $x=0$ なので交点は $(0,3)$ です。`,
  },
  {
    ids: ["m3-radical-functions-4-v1","m3-radical-functions-6-v1","m3-radical-functions-14-v1"],
    title: "根号の中と外を分ける",
    text: m`$y=1-\sqrt{x-5}$ では $x-5\ge0$ より $x\ge5$。$\sqrt{x-5}$ は $0$ からいくらでも大きくなるので、$y$ は $1$ から下がります。実際、$t\ge0$ に対して $x=5+t^2$ とすれば $y=1-t$。値域は $y\le1$ です。`,
  },
  {
    ids: ["m3-radical-functions-2-v1"],
    title: "横の座標を入れ、縦の座標を求める",
    text: m`$y=\sqrt{x}$ に $x=16$ を入れると $y=\sqrt{16}=4$。対応する点は $(16,4)$ です。`,
  },
  {
    ids: [
      "m3-radical-functions-7-v1", "m3-radical-functions-13-v1",
    ],
    title: "横軸上では出力が0",
    text: m`横軸との交点では $y=0$ です。$y=\sqrt{x-4}-2$ なら $\sqrt{x-4}=2$。両辺を二乗すると $x-4=4$ なので、交点は $(8,0)$ です。`,
  },
  {
    ids: [
      "m3-radical-functions-9-v1", "m3-radical-functions-15-v1",
    ],
    title: "根号の中を逆算する",
    text: m`$y=\sqrt{2x+4}$ の端では $2x+4=0$ なので $(-2,0)$。出力が $4$ なら $2x+4=4^2$ を解いて $(6,4)$ です。`,
  },
  {
    ids: ["m3-radical-functions-10-v1"],
    title: "端の値を含むか確かめる",
    text: m`$y=\sqrt{x}$ は増加します。$4\le x<9$ では $4$ を含み $9$ は含まないので、値域は $2\le y<3$ です。`,
  },
  {
    ids: ["m3-radical-functions-11-v1"],
    title: "向かい合う二点を比べる",
    text: m`$y=f(-x)$ は $x=-a$ で $f(a)$ をとります。$(a,f(a))$ と $(-a,f(a))$ は同じ高さで、縦軸からの距離も同じです。`,
  },
  {
    ids: ["m3-composition-domain-3-v1"],
    title: "内側の式を分母に入れる",
    text: m`$f(u)=\dfrac3u$ に $g(x)=2x-1$ を入れると $f(g(x))=\dfrac3{2x-1}$。分母が $0$ になる $x=\dfrac12$ を除きます。`,
  },
  {
    ids: ["m3-composition-domain-5-v1"],
    title: "二乗の上限から区間を決める",
    text: m`$\sqrt{16-x^2}$ では $16-x^2\ge0$。$x^2\le16$ は $0$ からの距離が $4$ 以下なので、$-4\le x\le4$ です。`,
  },
  {
    ids: ["m3-composition-domain-8-v1"],
    title: "根号と絶対値",
    text: m`実数 $u$ について $\sqrt{u^2}$ は常に $0$ 以上です。$u\ge0$ なら $u$、$u<0$ なら $-u$ なので、$\sqrt{u^2}=\lvert u\rvert$ です。`,
  },
  {
    ids: ["m3-composition-domain-9-v1"],
    title: "真数が正になる二つの範囲",
    text: m`$\log_2(x^2-4)$ では $x^2>4$。$0$ からの距離が $2$ より大きいので、$x<-2$ または $x>2$ です。`,
  },
  {
    ids: ["m3-composition-domain-11-v1"],
    title: "根号の中の分数の符号",
    text: m`$\sqrt{\dfrac{3}{x-4}}$ では分子が正なので、分数が $0$ になることはありません。分母も正なら使えます。よって $x>4$ です。`,
  },
  {
    ids: ["m3-inverse-functions-6-v1"],
    title: "元の入力が一つに決まるか",
    text: m`例えば $g(x)=\lvert x\rvert$ は $-2$ と $2$ をどちらも $2$ に移します。出力から入力を一つに戻せないので、実数全体では逆関数を作れません。`,
  },
  {
    ids: ["m3-inverse-functions-9-v1"],
    title: "逆関数と値の逆数",
    text: m`$f(x)=x+1$ の逆関数は $1$ を引いて元に戻す $f^{-1}(x)=x-1$。逆数は、値が $0$ でない $x\ne-1$ で $\dfrac1{f(x)}=\dfrac1{x+1}$ です。`,
  },
  {
    ids: [
      "m3-inverse-functions-10-v1", "m3-inverse-functions-16-v1",
    ],
    title: "元の出力の条件を残す",
    text: m`$y=\sqrt{x-5}$ では $y\ge0$ です。二乗して $x=y^2+5$。文字を入れ替えると逆関数は $y=x^2+5$、定義域は $x\ge0$、値域は $y\ge5$ です。`,
  },
  {
    ids: ["m3-inverse-functions-11-v1"],
    title: "逆関数では座標の役割が反対になる",
    text: m`逆関数をもつ $f$ で $f(1)=3$ なら $f^{-1}(3)=1$。$(1,3)$ に対応する逆関数のグラフ上の点は $(3,1)$ です。`,
  },
  {
    ids: ["m3-graph-equations-4-v1"],
    title: "0でない分母を両辺に掛ける",
    text: m`$\dfrac1{x-3}=4$ なら $x\ne3$。この条件で両辺に $x-3$ を掛けると $1=4(x-3)$。解 $x=\dfrac{13}4$ は条件を満たします。`,
  },
  {
    ids: [
      "m3-graph-equations-8-v1", "m3-graph-equations-12-v1",
    ],
    title: "分母の符号で分ける",
    text: m`分子が正なら、分数は分母と同符号で $0$ にはなりません。$\frac2{x-4}\ge0$ なら $x-4>0$ なので、$x>4$ です。分母が $0$ になる $4$ は含めません。`,
  },
  {
    ids: ["m3-functions-check-4-v1"],
    title: "元の入力を逆にたどる",
    text: m`$g(x)=x^2$（$x\ge0$）で $g^{-1}(25)$ を求めるには、$x^2=25$ を解きます。元の入力は負にならないので、$x=5$ を選びます。`,
  },
  {
    ids: ["m3-sequence-convergence-1-v1"],
    title: "番号が変わっても値が同じなら",
    text: m`すべての項が $2$ の数列なら、どの項も $2$ からの距離は $0$。極限も $2$ です。`,
  },
  {
    ids: ["m3-sequence-convergence-2-v1"],
    title: "正の無限大に発散する条件",
    text: m`どんな実数を決めても、ある項から先のすべての項がそれを超えるとき、正の無限大に発散します。例えば $a_n=2n+1$ は毎回 $2$ ずつ増え、どんな実数もやがて超えます。`,
  },
  {
    ids: ["m3-sequence-convergence-6-v1"],
    title: "一定の向きに進み続ける数列",
    text: m`$a_n=1-3n$ は一項ごとに $3$ ずつ減り、どんな負の数よりもやがて小さくなります。このとき負の無限大に発散するといいます。`,
  },
  {
    ids: ["m3-sequence-convergence-9-v1"],
    title: "等しくならなくても近づける",
    text: m`$a_n=2+\dfrac1n$ はどの項も $2$ より大きいままです。それでも $2$ との距離 $\dfrac1n$ はいくらでも小さくなるので、極限は $2$ です。`,
  },
  {
    ids: ["m3-sequence-radical-limit-10-v1"],
    title: "根号の中で割るなら何乗か",
    text: m`正の整数 $n$ なら $n=\sqrt{n^2}$。例えば $\dfrac{\sqrt{4n^2+n}}n=\sqrt{\dfrac{4n^2+n}{n^2}}=\sqrt{4+\dfrac1n}$ です。`,
  },
  {
    ids: ["m3-geometric-sequence-limit-12-v1"],
    title: "公比の大きさと端を調べる",
    text: m`$\lvert r\rvert<1$ なら $r^n$ は $0$ に近づき、$\lvert r\rvert>1$ なら絶対値が限りなく大きくなります。$r=1$ と $r=-1$ では、符号が変わるかを比べます。`,
  },
  {
    ids: ["m3-sequence-squeeze-6-v1"],
    title: "振れ幅を分母で抑える",
    text: m`正弦も余弦も絶対値は $1$ 以下です。例えば $\left\lvert\dfrac{2\sin n}{n}\right\rvert\le\dfrac2n\to0$ なので、定数にこの項を足しても極限は変わりません。`,
  },
  {
    ids: ["m3-sequence-squeeze-8-v1"],
    title: "同じ範囲にある二つの数列",
    text: m`どの項も $0$ 以上 $1$ 以下でも、$0,0,0,\ldots$ は収束し、$0,1,0,1,\ldots$ は収束しません。「必ず収束する」を否定するには、条件を満たして収束しない例が一つあれば十分です。`,
  },
  {
    ids: ["m3-infinite-series-meaning-6-v1"],
    title: "項と部分和は別の数列",
    text: m`例えば $4,0,0,\ldots$ は項の極限が $0$ でも、部分和は $4,4,4,\ldots$。級数の和は、足した結果である部分和の極限です。`,
  },
  {
    ids: ["m3-infinite-series-meaning-7-v1"],
    title: "奇数個と偶数個の和を比べる",
    text: m`$3-3+3-3+\cdots$ は二項ずつで $0$。部分和は $S_{2m}=0$、$S_{2m+1}=3$ と二つの値を行き来するため、一つの値に近づきません。`,
  },
  {
    ids: ["m3-infinite-series-meaning-8-v1"],
    title: "最後に足した項を取り出す",
    text: m`$n\ge2$ では $S_n=S_{n-1}+a_n$ です。部分和 $S_n$ がある実数に収束すると、一つ手前の $S_{n-1}$ も同じ値に近づきます。`,
  },
  {
    ids: ["m3-infinite-series-meaning-10-v1"],
    title: "各項の代わりに共通の下限を使う",
    text: m`例えば $\dfrac12+\dfrac13$ なら、両方の項が $\dfrac13$ 以上です。よって、和は少なくとも $2\cdot\dfrac13=\dfrac23$ です。`,
  },
  {
    ids: ["m3-geometric-series-8-v1"],
    title: "初項が0なら部分和を見る",
    text: m`公比を調べる前に、初項を見ます。例えば $0\cdot(-3)^{n-1}$ は、何項足しても部分和が $0$ です。級数の和はその部分和の極限です。`,
  },
  {
    ids: ["m3-geometric-series-10-v1"],
    title: "初項が0でない等比級数の条件",
    text: m`級数の収束には項が $0$ に近づくことが必要です。初項が $0$ でないなら、公比の絶対値が $1$ 未満のときだけ項が $0$ に近づき、そのときは等比数列の和の式から部分和も収束します。`,
  },
  {
    ids: ["m3-recurrence-limit-10-v1"],
    title: "極限の候補を初項から確かめる",
    text: m`$a_{n+1}=2a_n$ で収束を仮定すると $L=2L$ より $L=0$。でも $a_1=1$ なら $a_n=2^{n-1}\to+\infty$ で、収束しません。`,
  },
  {
    ids: ["m3-sequences-check-5-v1"],
    title: "その項だけか、そこまでの和か",
    text: m`$a_n=n+2$ なら項は $3,4,5,\ldots$。第 $2$ 項は $a_2=4$、初項から第 $2$ 項までの和は $S_2=3+4=7$ です。`,
  },
  {
    ids: ["m3-sequences-check-20-v1"],
    title: "絶対値を距離と読む",
    text: m`$\lvert a_n-2\rvert\le\dfrac3n$ なら、$a_n$ と $2$ の距離は $0$ に近づきます。したがって $a_n\to2$ です。`,
  },
  {
    ids: ["m3-sequences-check-21-v1"],
    title: "隣り合う部分和の差を見る",
    text: m`級数が収束すれば、部分和 $S_n$ と $S_{n-1}$ は同じ値に近づきます。差 $a_n=S_n-S_{n-1}$ が $0$ に近づかなければ、その級数は発散します。`,
  },
  {
    ids: ["m3-limit-and-value-8-v1"],
    title: "一点の値が同じでも",
    text: m`$x=1$ でどちらの値も $2$ とし、それ以外では一方を常に $3$、他方を常に $4$ とします。$1$ に近づく途中の値が違うので極限も異なります。`,
  },
  {
    ids: ["m3-limit-and-value-9-v1"],
    title: "約分しても元の分母の条件は残る",
    text: m`例えば $\dfrac{(x+3)(x-1)}{x+3}=x-1$ は、$x+3$ で割れる $x\ne-3$ で成り立ちます。$-3$ では元の分数は未定義です。`,
  },
  {
    ids: ["m3-one-sided-limits-2-v1"],
    title: "近づいている途中ではどちら側か",
    text: m`$x\to3+0$ なら $x>3$ で $x-3>0$、$x\to3-0$ なら $x<3$ で $x-3<0$。差が $0$ になる前の符号を見ます。`,
  },
  {
    ids: ["m3-one-sided-limits-8-v1"],
    title: "二乗してから逆数を考える",
    text: m`例えば $x\to2$ では、$(x-2)^2$ は両側から正のまま $0$ に近づきます。その逆数は両側とも正のまま限りなく大きくなります。`,
  },
  {
    ids: [
      "m3-one-sided-limits-10-v1", "m3-function-limits-check-25-v1",
    ],
    title: "境目の左と右で別々の式を使う",
    text: m`$x<2$ では $x+2$、$x\ge2$ では $2x$ なら、左極限も右極限も $4$。両側の極限は $4$ で、$x=2$ での値とも一致します。`,
  },
  {
    ids: ["m3-direct-substitution-10-v1"],
    title: "分子が0に近づいても、分母まで見る",
    text: m`$x\to1$ で $\dfrac{2(x-1)}{x-1}$ は分母も $0$ に近づきます。$x\ne1$ では約分でき、値は常に $2$ なので極限も $2$ です。`,
  },
  {
    ids: ["m3-factorization-limits-10-v1"],
    title: "代入した形だけでは決まらない",
    text: m`$x\to0$ で $\dfrac{x^2}x$ と $\dfrac{\lvert x\rvert}x$ はともに $\dfrac00$ 型。前者は $x\ne0$ で $x$ なので極限は $0$。後者は左で $-1$、右で $1$ となり、極限がありません。`,
  },
  {
    ids: ["m3-limits-at-infinity-1-v1"],
    title: "逆数の大きさを見る",
    text: m`$x$ が負のまま $\lvert x\rvert$ が大きくなると、$\dfrac2x$ は負のまま絶対値 $\dfrac2{\lvert x\rvert}$ が小さくなり、$0$ に近づきます。`,
  },
  {
    ids: [
      "m3-limits-at-infinity-4-v1", "m3-limits-at-infinity-10-v1",
    ],
    title: "根号を含む差を有理化する",
    text: m`$x\to+\infty$ で $\sqrt{x^2+2x}-x$ を考えます。$x>0$ で分母と分子に $\sqrt{x^2+2x}+x$ を掛けると $\frac{2x}{\sqrt{x^2+2x}+x}$。上下を $x$ で割ると $\frac{2}{\sqrt{1+\frac2x}+1}$ で、極限は $1$ です。`,
  },
  {
    ids: ["m3-limits-at-infinity-8-v1"],
    title: "正の変数で差に直す",
    text: m`$x\to-\infty$ では $t=-x$ と置くと $t\to+\infty$ です。例えば $\sqrt{x^2-2x}+x$ は $\sqrt{t^2+2t}-t$。$t>0$ で有理化すると $\frac{2t}{\sqrt{t^2+2t}+t}$ で、分母と分子を $t$ で割ると $1$ に近づきます。`,
  },
  {
    ids: ["m3-trigonometric-limits-8-v1"],
    title: "基本極限を使えるまとまりを作る",
    text: m`弧度法で $\dfrac{\sin u}{u}\to1$（$u\to0$）。例えば $\dfrac{\sin^4 u}{u^4}=\left(\dfrac{\sin u}{u}\right)^4$ なので、極限も $1$ の $4$ 乗です。`,
  },
  {
    ids: ["m3-e-and-natural-log-9-v1"],
    title: "見ていない項も含めて考える",
    text: m`第 $10$ 項まで同じでも、その後ずっと $0$ の数列と、ずっと $1$ の数列では極限が異なります。収束を調べるときは、その先の項がどう変わるかを見ます。`,
  },
  {
    ids: ["m3-exponential-log-limits-2-v1"],
    title: "自然対数の基本極限を見分ける",
    text: m`$\log$ は自然対数です。$\log(1+t)$ で真数の $1$ からの増分は $t$。例えば $t=2h$ なら、$\dfrac{\log(1+2h)}{2h}$ は $h\to0$ で $1$ に近づきます。近くでは真数は正です。`,
  },
  {
    ids: ["m3-exponential-log-limits-9-v1"],
    title: "連続なら近づく先を代入できる",
    text: m`$e^x$ はすべての実数で、自然対数 $\log x$ は $x>0$ で連続です。例えば $x\to 2$ なら $e^x\to e^2$、$\log x\to\log 2$ です。`,
  },
  {
    ids: ["m3-exponential-log-limits-10-v1"],
    title: "自然対数で底をそろえる",
    text: m`例えば $5^x=e^{x\log 5}$。$u=x\log 5$ と置くと $x\to0$ で $u\to0$。$\dfrac{5^x-1}x=\dfrac{e^u-1}u\log5$ なので、極限は $\log5$ です。`,
  },
  {
    ids: ["m3-continuity-5-v1"],
    title: "根号の差を有理化してから近づける",
    text: m`$x\ne0$ で $\dfrac{\sqrt{4+x}-2}x=\dfrac1{\sqrt{4+x}+2}$（$x\ge-4$）。分子と分母に根号の和を掛けました。$0$ で連続にする値は極限の $\dfrac14$ です。`,
  },
  {
    ids: ["m3-continuity-6-v1"],
    title: "一点を直す前に左右の極限を比べる",
    text: m`左からは $3$、右からは $4$ に近づくとします。その点だけの値を変えても、左右で使う式は同じままです。両方に一致する値は選べません。`,
  },
  {
    ids: ["m3-continuity-7-v1"],
    title: "角と分母を同じ形にする",
    text: m`弧度法で $x\to0$ のとき $\dfrac{\sin 3x}{x}=3\dfrac{\sin 3x}{3x}\to3$。連続にするには、$0$ での関数値をこの極限と同じにします。`,
  },
  {
    ids: ["m3-continuity-9-v1"],
    title: "周りの式はそのままで一点だけ直す",
    text: m`$x\ne2$ では $\dfrac{3(x-2)}{x-2}=3$。$x=2$ の値が $4$ と指定されていれば、そこだけを極限と同じ $3$ に直すと連続です。`,
  },
  {
    ids: ["m3-continuity-10-v1"],
    title: "定義域の内側から近づく",
    text: m`$\sqrt{x-1}$ の定義域は $x\ge1$。左端 $1$ には右からだけ近づきます。右極限が $0$ で端の値とも一致するので、端でも連続です。`,
  },
  {
    ids: [
      "m3-function-limits-check-4-v1", "m3-function-limits-check-24-v1",
    ],
    title: "指数と分母を比べる",
    text: m`$\dfrac{e^t-1}t$ は $t$ がどちらから $0$ に近づいても極限が $1$ です。例えば $\dfrac{e^{2x}-1}x=2\dfrac{e^{2x}-1}{2x}$ なので $x\to0$ で $2$ に近づきます。`,
  },
  {
    ids: ["m3-function-limits-check-10-v1"],
    title: "二乗を根号の外に出すときの符号",
    text: m`$x<0$ では $\sqrt{x^2}=\lvert x\rvert=-x$。例えば $\dfrac{\sqrt{x^2+4}}x=-\sqrt{1+\dfrac4{x^2}}$ となり、$x\to-\infty$ で $-1$ に近づきます。`,
  },
  {
    ids: ["m3-function-limits-check-12-v1"],
    title: "対数が表す指数を読む",
    text: m`自然対数 $\log b$ は $e$ を何乗すれば $b$ になるかを表します（$b>0$）。例えば $\log(e^3)=3$、$e^{\log 5}=5$ です。`,
  },
  {
    ids: ["m3-function-limits-check-13-v1"],
    title: "真数の増分と分母をそろえる",
    text: m`自然対数では $t\to0$ で $\dfrac{\log(1+t)}t\to1$。例えば $x\to0$ で $\dfrac{\log(1+3x)}x=3\dfrac{\log(1+3x)}{3x}\to3$。$0$ の近くでは真数は正です。`,
  },
  {
    ids: ["m3-function-limits-check-14-v1"],
    title: "穴の周りで使える式に直す",
    text: m`$x\ne2$ なら $\dfrac{x^2-4}{x-2}=x+2$。$x\to2$ で $4$ に近づくので、$2$ で連続にするには点の値を $4$ と定めます。`,
  },
  {
    ids: ["m3-function-limits-check-16-v1"],
    title: "その点の定義と周囲の式を分ける",
    text: m`$x\ne3$ では $f(x)=x+1$、$f(3)=7$ とします。$3$ に近いところでは $x+1$ なので極限は $4$。点の値 $7$ は別に読みます。`,
  },
  {
    ids: ["m3-function-limits-check-17-v1"],
    title: "分母がどちら側から0に近づくか",
    text: m`$\dfrac1{x-2}$ で $x$ が $2$ に近づくと、分母は左からなら負、右からなら正です。逆数は左から $-\infty$、右から $+\infty$ に発散します。`,
  },
  {
    ids: ["m3-function-limits-check-20-v1"],
    title: "分数の差に隠れた共通因子",
    text: m`$\dfrac1{2+x}-\dfrac12$ を通分すると $\dfrac{-x}{2(2+x)}$。$x\ne0,-2$ でこれを $x$ で割ると $-\dfrac1{2(2+x)}$ となり、$x\to0$ の極限が読めます。`,
  },
  {
    ids: ["m3-function-limits-check-21-v1"],
    title: "分母の最高次でそろえる",
    text: m`$x\ne0$ で $\dfrac{x^2+1}{3x^2+2}=\dfrac{1+\frac1{x^2}}{3+\frac2{x^2}}$。$x\to-\infty$ で小さな分数は $0$ に近づき、極限は $\dfrac13$ です。`,
  },
  {
    ids: ["m3-function-limits-check-23-v1"],
    title: "ひとまとまりの極限を使う",
    text: m`$a_n=\left(1+\dfrac1n\right)^n$ は $e$ に近づきます。例えば全体に $1$ を足した $a_n+1$ の極限は $e+1$ です。`,
  },
  {
    ids: ["m3-derivative-meaning-practice-3-v1"],
    title: "導関数に座標を入れる",
    text: m`$g'(x)=4x^2$ が分かっていれば、$x=-1$ での傾きは $g'(-1)=4(-1)^2=4$ と求まります。`,
  },
  {
    ids: ["m3-derivative-meaning-practice-6-v1"],
    title: "高さを変えても傾きは同じ",
    text: m`直線 $y=2x$ を上に $1$ 動かすと $y=2x+1$。どこでも傾きは $2$ ですが、同じ入力での高さは $1$ だけ違います。`,
  },
  {
    ids: ["m3-differentiability-practice-4-v1"],
    title: "微分できる点では連続",
    text: m`微分可能なら差商は有限の値に近づきます。関数値の差は差商に入力の差を掛けたものなので、入力の差とともに $0$ に近づきます。このため、不連続な点では微分できません。`,
  },
  {
    ids: ["m3-differentiability-practice-6-v1"],
    title: "二乗があれば絶対値を外せる",
    text: m`例えば $\lvert x+1\rvert^2=(x+1)^2$。$x=-1$ での差商は $\dfrac{h^2-0}h=h$（$h\ne0$）で、$h\to0$ のとき $0$ に近づきます。`,
  },
  {
    ids: [
      "m3-power-derivatives-guided-2-v1", "m3-power-derivatives-practice-6-v1",
      "m3-power-derivatives-review-3-v1",
    ],
    title: "分母の根号を指数で表す",
    text: m`$x>0$ のとき $\sqrt{x}=x^{\frac12}$。逆数なら指数の符号が変わります。例えば $\frac1{x\sqrt{x}}=x^{-\frac32}$ です。`,
  },
  {
    ids: [
      "m3-product-derivative-guided-2-v1", "m3-product-derivative-practice-5-v1",
      "m3-product-derivative-practice-6-v1", "m3-product-derivative-review-3-v1",
    ],
    title: "真数の条件を積の微分に引き継ぐ",
    text: m`$\log x$ が一方の因子なら $x>0$ です。例えば $(x^2\log x)'=2x\log x+x^2\cdot\frac1x$。整理しても、条件は残ります。`,
  },
  {
    ids: [
      "m3-quotient-derivative-practice-6-v1", "m3-quotient-derivative-review-3-v1",
    ],
    title: "対数と分母の条件を重ねる",
    text: m`$\frac{\log x}{x^2}$ では、真数が正かつ分母が $0$ でないことが必要です。$x>0$ に絞ってから、分子と分母をそれぞれ微分します。`,
  },
  {
    ids: ["m3-quotient-derivative-guided-2-v1"],
    title: "逆数の分子は定数",
    text: m`$v\ne0$ なら、商の公式で $\left(\frac1v\right)'=\frac{0\cdot v-1\cdot v'}{v^2}=-\frac{v'}{v^2}$。分母を微分した項の負号が残ります。`,
  },
  {
    ids: ["m3-simplify-before-derivative-practice-2-v1"],
    title: "指数を引いてから微分する",
    text: m`分母が $\sqrt{x}$ なら $x>0$ です。例えば $\frac{x^4}{\sqrt{x}}=x^{4-\frac12}=x^{\frac72}$。一つの累乗に直せば、商の公式は要りません。`,
  },
  {
    ids: ["m3-second-derivative-guided-2-v1"],
    title: "一度微分しても積が残る",
    text: m`$y=xe^x$ なら $y'=e^x+xe^x=(1+x)e^x$。この二つの因子はどちらも $x$ で変わるので、もう一度積の微分を使います。`,
  },
  {
    ids: [
      "m3-second-derivative-practice-3-v1", "m3-second-derivative-practice-4-v1",
    ],
    title: "分数の導関数をもう一度微分する",
    text: m`一度目の結果が分数なら、累乗に直すと負号を追えます。例えば $y'=5x^{-2}$ なら $y''=5\cdot(-2)x^{-3}$（$x\ne0$）です。`,
  },
  {
    ids: [
      "m3-second-derivative-practice-5-v1", "m3-second-derivative-review-2-v1",
    ],
    title: "二度目にも内側の微分を掛ける",
    text: m`$y=\cos(3x)$ では内側が $3x$。$y'=-3\sin(3x)$ にも同じ内側が残るので、$y''=-3\cos(3x)\cdot3$ です。`,
  },
  {
    ids: ["m3-choose-derivative-practice-1-v1"],
    title: "全体は積、片方は合成関数",
    text: m`$x^2\log(3x)$ なら、$x>0$ で積の微分を使います。第二項で必要な $(\log(3x))'$ は、真数の変化率を使って $\frac3{3x}$ です。`,
  },
  {
    ids: ["m3-choose-derivative-practice-4-v1"],
    title: "逆数の対数をほどく",
    text: m`$\log\left(\frac1u\right)$ は $u>0$ のときだけ定義されます。この範囲では $\frac1u=u^{-1}$ なので、$-\log u$ と書けます。`,
  },
  {
    ids: ["m3-choose-derivative-practice-5-v1"],
    title: "根号を分母と見る",
    text: m`$v=\sqrt{g(x)}$ が分母なら $g(x)>0$。商の公式に入れる $v'$ は、合成関数の微分で $\frac{g'(x)}{2\sqrt{g(x)}}$ です。`,
  },
  {
    ids: [
      "m3-choose-derivative-practice-7-v1", "m3-choose-derivative-review-3-v1",
    ],
    title: "真数の変化率を真数で割る",
    text: m`真数 $u$ が正の範囲で $(\log u)'=\frac{u'}u$。例えば $u=x^2+1$ なら、分子は $2x$、分母は $x^2+1$ です。`,
  },
  {
    ids: ["m3-choose-derivative-practice-8-v1"],
    title: "単項式で割る",
    text: m`分母が $x$ なら、$x\ne0$ で分子の各項を割れます。例えば $\dfrac{x^3+2}{x}=x^2+2x^{-1}$。この形なら、各項に累乗の微分を使えます。`,
  },
  {
    ids: ["m3-choose-derivative-guided-2-v1", "m3-choose-derivative-review-2-v1"],
    title: "商の分子に連鎖律を使う",
    text: m`$u=e^{g(x)}$ で $g$ が微分可能なら、$u'=g'(x)e^{g(x)}$。$x\ne0$ で $\left(\dfrac{u}{x}\right)'=\dfrac{u'x-u}{x^2}$ の $u'$ に入れます。`,
  },
  {
    ids: ["m3-choose-derivative-practice-9-v1"],
    title: "指数の変化率を掛ける",
    text: m`$e^{x^2}$ なら $u=x^2$ と見ます。$e^u$ を $u$ で微分した $e^u$ に、$u$ を $x$ で微分した $2x$ を掛けます。`,
  },
  {
    ids: ["m3-choose-derivative-practice-10-v1"],
    title: "最後に累乗した式を見つける",
    text: m`$(\log x)^4$ では最後の操作が四乗です。$x>0$ で、まず四乗の中身を残した $4(\log x)^3$ に、内側の変化率 $\frac1x$ を掛けます。`,
  },
  {
    ids: ["m3-power-derivatives-practice-10-v1"],
    title: "端では差商を調べる",
    text: m`$f(x)=3\sqrt{x}$ は $x\ge0$ で定義され、$x>0$ なら $f'(x)=\dfrac3{2\sqrt{x}}$。$0$ では右からの差商 $\dfrac{3\sqrt h}{h}=\dfrac3{\sqrt h}$ が $+\infty$ に発散します。`,
  },
  {
    ids: ["m3-trigonometric-derivatives-guided-2-v1"],
    title: "正接を微分してから角を入れる",
    text: m`弧度法で $\cos x\ne0$ のとき $(\tan x)'=\dfrac1{\cos^2 x}$。例えば $x=\dfrac\pi3$ なら余弦は $\dfrac12$ なので、この点での傾きは $4$ です。`,
  },
  {
    ids: ["m3-trigonometric-derivatives-practice-9-v1"],
    title: "正接の分母を先に調べる",
    text: m`$\tan x=\dfrac{\sin x}{\cos x}$ が定義されるには $\cos x\ne0$ が必要です。例えば $x=\dfrac{3\pi}2$ では余弦が $0$。関数に値がないので微分もできません。`,
  },
  {
    ids: ["m3-exponential-log-derivatives-practice-7-v1"],
    title: "指数関数の導関数に代入する",
    text: m`$f(x)=e^x$ なら $f'(x)=e^x$ です。例えば $x=-2$ での傾きは $f'(-2)=e^{-2}=\frac1{e^2}$ です。`,
  },
  {
    ids: ["m3-exponential-log-derivatives-practice-9-v1"],
    title: "微分する点で元の値があるか",
    text: m`実数の自然対数 $\log x$ が定義されるのは $x>0$。導関数 $\dfrac1x$ を使えるのもその範囲です。`,
  },
  {
    ids: [
      "m3-quotient-derivative-practice-9-v1", "m3-quotient-derivative-practice-10-v1",
    ],
    title: "分母の変化も引く",
    text: m`微分できる $u,v$ で $v\ne0$ なら $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$。例えば $\dfrac{x}{x-3}$ の導関数は $\dfrac{(x-3)-x}{(x-3)^2}$ です（$x\ne3$）。`,
  },
  {
    ids: [
      "m3-chain-rule-practice-4-v1", "m3-chain-rule-practice-7-v1",
      "m3-chain-rule-practice-10-v1", "m3-chain-rule-review-4-v1",
    ],
    title: "分母の条件を先に調べる",
    text: m`$y=(2x-1)^{-2}$ では $x\ne\frac12$。指数の $-2$ と内側の微分 $2$ が掛かり、$y'=-4(2x-1)^{-3}$ です。`,
  },
  {
    ids: ["m3-chain-rule-practice-6-v1"],
    title: "根号の中が正なら",
    text: m`$u=x^2+5$ は常に正です。$y=\sqrt u$ の導関数は $\frac{1}{2\sqrt u}$ に $u'=2x$ を掛けた $\frac{x}{\sqrt{x^2+5}}$ です。`,
  },
  {
    ids: ["m3-chain-rule-practice-9-v1"],
    title: "内側の式とその微分を分ける",
    text: m`$u=x^2-5$、$y=u^2$ なら、外側を微分すると $2u$ です。$u$ には元の式を入れ、$u'$ は別に掛けます。$y'=2(x^2-5)\cdot2x$。`,
  },
  {
    ids: [
      "m3-chain-rule-functions-practice-1-v1", "m3-chain-rule-functions-practice-2-v1",
      "m3-chain-rule-functions-practice-7-v1", "m3-chain-rule-functions-review-1-v1",
    ],
    title: "角の変化率を掛ける",
    text: m`$y=\cos(4x-1)$ では、角をそのまま残して余弦を微分します。次に角の微分 $4$ を掛け、$y'=-4\sin(4x-1)$ です。`,
  },
  {
    ids: [
      "m3-chain-rule-functions-guided-2-v1", "m3-chain-rule-functions-review-4-v1",
    ],
    title: "何を累乗しているか",
    text: m`$\sin^2x$ は $(\sin x)^2$。$u=\sin x$ と置き、二乗の微分 $2u$ に $\cos x$ を掛けると $2\sin x\cos x$ です。`,
  },
  {
    ids: ["m3-chain-rule-functions-practice-3-v1"],
    title: "正接が定義される範囲",
    text: m`$y=\tan(1-x)$ では $\cos(1-x)\ne0$。角の微分が $-1$ なので、$y'=-\frac{1}{\cos^2(1-x)}$ です。`,
  },
  {
    ids: ["m3-chain-rule-functions-practice-5-v1"],
    title: "真数が正の範囲を求める",
    text: m`$y=\log(3-4x)$ では、$3-4x>0$ より $x<\frac34$。この範囲で、真数の微分を真数で割ると $y'=-\frac4{3-4x}$ です。`,
  },
  {
    ids: ["m3-chain-rule-functions-practice-8-v1"],
    title: "底と指数を見分ける",
    text: m`$y=5^{2x}$ では、底 $5$ に対応する $\log5$ と、指数の微分 $2$ を掛けます。$y'=5^{2x}\log5\cdot2$。`,
  },
  {
    ids: [
      "m3-chain-rule-functions-practice-6-v1", "m3-chain-rule-functions-review-3-v1",
      "m3-derivatives-check-practice-m3-chain-rule-functions-v1",
    ],
    title: "真数が常に正のとき",
    text: m`$y=\log(x^2+5)$ では $x^2+5\ge5>0$。すべての実数で、真数の微分を真数で割った $y'=\frac{2x}{x^2+5}$ が使えます。`,
  },
  {
    ids: ["m3-chain-rule-practice-8-v1"],
    title: "二つの変化率を掛けてから代入する",
    text: m`$y=u^2,\ u=4x+1$ では $\dfrac{dy}{du}=2u$、$\dfrac{du}{dx}=4$。積は $\dfrac{dy}{dx}=8(4x+1)$ で、$x=2$ なら傾きは $72$ です。`,
  },
  {
    ids: ["m3-simplify-before-derivative-practice-3-v1"],
    title: "同じ角の二乗の和を探す",
    text: m`どの角 $t$ でも $\sin^2t+\cos^2t=1$。このように定数になる部分は、$x$ が変わっても値が変わらないので微分すると $0$ です。`,
  },
  {
    ids: ["m3-simplify-before-derivative-practice-4-v1"],
    title: "対数の中の定数を分ける",
    text: m`$a>0,b>0$ なら $\log(ab)=\log a+\log b$。例えば $x>0$ で $\log(2x)=\log 2+\log x$。定数項の微分は $0$ です。`,
  },
  {
    ids: ["m3-simplify-before-derivative-practice-5-v1"],
    title: "指数の和を積に戻す",
    text: m`例えば $e^{x+4}=e^4e^x$。$e^4$ は $x$ によらないので微分の外に出せます。微分すると $e^4(e^x)'=e^4e^x$ です。`,
  },
  {
    ids: ["m3-simplify-before-derivative-practice-6-v1"],
    title: "和と差の積を先にほどく",
    text: m`$(x+2)(x-2)=x^2-4$ のように、展開すると真ん中の項が消えます。微分は $(x^2)'-4'=2x$ です。`,
  },
  {
    ids: [
      "m3-logarithmic-differentiation-practice-5-v1", "m3-logarithmic-differentiation-practice-6-v1",
    ],
    title: "底と指数がどちらも変わるとき",
    text: m`$x>0$ で $y=x^{3x}$ なら $y>0$。$\log y=3x\log x$ を積の微分で扱うと $\dfrac{y'}y=3\log x+3$ です。両辺に $y$ を掛け戻してから値を入れます。`,
  },
  {
    ids: ["m3-implicit-derivative-ready-1-v1"],
    title: "どの変数で微分するか",
    text: m`$v$ が $s$ の微分可能な関数なら、$v^3$ を $s$ で微分すると $3v^2\dfrac{dv}{ds}$。外側を微分した後に、内側の変化率を掛けます。`,
  },
  {
    ids: ["m3-implicit-derivative-practice-1-v1"],
    title: "従属変数の変化を残す",
    text: m`$x^2+2y^2=5$ を $x$ で微分すると $2x+4yy'=0$。$y\ne0$ の部分では $4y$ で割って $y'=-\dfrac{x}{2y}$ です。`,
  },
  {
    ids: ["m3-implicit-derivative-practice-4-v1"],
    title: "積を微分し、導関数の項を集める",
    text: m`$xy+x=2$ で $y$ も $x$ によって変わるので $y+xy'+1=0$。元の式から $x\ne0$。よって $y'=-\dfrac{y+1}x$ です。`,
  },
  {
    ids: ["m3-inverse-derivative-practice-4-v1", "m3-inverse-derivative-review-one-to-one-v1"],
    title: "出力から入力を一つに決められるか",
    text: m`例えば $y=|x-1|$ では、$x=-1$ と $x=3$ のどちらでも $y=2$ です。実数全体では元の入力を一つに決められません。$x\ge1$ に限れば、$x=y+1$ と一つに決まります。`,
  },
  {
    ids: ["m3-inverse-derivative-practice-5-v1", "m3-inverse-derivative-review-zero-slope-v1"],
    title: "元の傾きの逆数を取れるか",
    text: m`$f(x)=(x-1)^3$ は単調に増加し、逆関数があります。ただし $f'(x)=3(x-1)^2$ なので $f'(1)=0$。対応する点では、傾きの逆数を使えません。`,
  },
  {
    ids: ["m3-parametric-derivative-ready-2-v1"],
    title: "横の変化に対する縦の変化",
    text: m`媒介変数 $t$ に関して $x'=3,\ y'=-6$ なら、横の変化率が $0$ ではないので、傾きは $\dfrac{y'}{x'}=\dfrac{-6}3=-2$ です。`,
  },
  {
    ids: ["m3-parametric-derivative-practice-6-v1"],
    title: "座標は元の式、傾きは変化率の比",
    text: m`$x=t^2,\ y=t$ なら $t=3$ で点は $(9,3)$。$x'=2t$、$y'=1$ なので、この点では $x'\ne0$ で傾きは $\dfrac{y'}{x'}=\dfrac16$ です。`,
  },
  {
    ids: [
      "m3-second-derivative-ready-1-v1", "m3-second-derivative-ready-2-v1",
    ],
    title: "導関数から次の導関数へ",
    text: m`$f'(x)=2x-3$ なら、次は $2x-3$ を微分します。$f''(x)=2$ で、$f'$ を二回掛けた $(2x-3)^2$ とは違います。`,
  },
  {
    ids: ["m3-choose-derivative-ready-1-v1"],
    title: "式全体を二つの塊に分ける",
    text: m`$x\cos(x^2)$ の外側は $x$ と $\cos(x^2)$ の掛け算です。積の微分を使い、$\cos(x^2)$ を微分する段階で連鎖律を使います。`,
  },
  {
    ids: ["m3-choose-derivative-practice-6-v1"],
    title: "積の片方ずつを微分する",
    text: m`例えば $x\cos x$ では $x$ の微分は $1$、$\cos x$ の微分は $-\sin x$。二つの変化を足して $(x\cos x)'=\cos x-x\sin x$ です。`,
  },
  {
    ids: ["m3-derivatives-check-practice-m3-differentiability-v1"],
    title: "折れ目から離れたところで微分する",
    text: m`$\lvert x+1\rvert$ なら $x=-2$ の近くで $x+1<0$。そこでの式は $-(x+1)$ なので、微分係数は $-1$ です。`,
  },
  {
    ids: ["m3-derivatives-check-practice-m3-simplify-before-derivative-v1"],
    title: "約分しても消えない条件",
    text: m`$\dfrac{x^2+2x}x$ は $x\ne0$ で $x+2$ と等しく、この範囲での導関数は $1$。$0$ では元の関数が定義されず、微分もできません。`,
  },
  {
    ids: ["m3-derivatives-check-practice-m3-implicit-derivative-v1"],
    title: "積と二乗を同じ変数で微分する",
    text: m`$y$ が $x$ の微分可能な関数なら $(xy)'=y+xy'$、$(y^2)'=2yy'$。例えば $xy+y^2=2$ で $(1,1)$ を入れると $1+3y'=0$ で、傾きは $-\dfrac13$ です。`,
  },
  {
    ids: ["m3-derivatives-check-practice-m3-choose-derivative-v1"],
    title: "真数の条件を残して微分する",
    text: m`$y=x\log(2x+1)$ は $2x+1>0$ で考えます。積の二項目では対数の中の $2x+1$ も微分し、$y'=\log(2x+1)+\dfrac{2x}{2x+1}$ です。`,
  },
  {
    ids: ["m3-derivatives-check-guided-1-v1"],
    title: "積を微分してから点を選ぶ",
    text: m`$g(x)=x^2\log x$（$x>0$）なら、積の微分で $g'(x)=2x\log x+x^2\cdot\dfrac1x$。例えば $g'(2)=4\log2+2$ です。`,
  },
  {
    ids: ["m3-tangent-at-point-practice-6-v1"],
    title: "点と傾きで一本の直線を決める",
    text: m`$f(1)=3$ は接点が $(1,3)$、$f'(1)=2$ は傾きが $2$ という意味です。接線は $y-3=2(x-1)$ です。`,
  },
  {
    ids: ["m3-normal-line-ready-2-v1"],
    title: "接線が水平なら縦に引く",
    text: m`接点が $(4,1)$ で接線が水平なら、法線はその点を通る縦の直線です。どこでも横の座標が $4$ なので $x=4$ です。`,
  },
  {
    ids: ["m3-normal-line-practice-6-v1"],
    title: "接点はそのまま、傾きを変える",
    text: m`接線の傾きが $3$ なら法線の傾きは、積が $-1$ になる $-\dfrac13$。接点が $(1,2)$ なら法線は $y-2=-\dfrac13(x-1)$ です。`,
  },
  {
    ids: ["m3-unknown-contact-ready-1-v1"],
    title: "接点と通過点を分けて使う",
    text: m`$y=x^2$ の $x=t$ での接線は $y-t^2=2t(x-t)$。例えば $(0,-1)$ を通るなら $-1=-t^2$。$t=1,-1$ の両方を接線に戻します。`,
  },
  {
    ids: ["m3-linear-approximation-practice-5-v1"],
    title: "近似がどれだけずれるか",
    text: m`$x=0$ で $x^2$ も $100x^2$ も接線は $y=0$。$x=0.1$ で誤差は順に $0.01$ と $1$ です。入力の変化が同じでも、関数によって誤差が違います。`,
  },
  {
    ids: ["m3-linear-approximation-practice-6-v1"],
    title: "近い点での変化を接線で見積もる",
    text: m`$g(3)=5,\ g'(3)=2$ なら、入力が $0.01$ 減ると高さは約 $2\cdot(-0.01)$ だけ変化します。$g(2.99)\approx5-0.02=4.98$ です。`,
  },
  {
    ids: ["m3-linear-approximation-review-2-v1"],
    title: "近い値と等しい値を区別する",
    text: m`例えば $\sqrt{4.2}\approx2.05$ ですが、$2.05^2=4.2025$。等号を使うには二乗した結果が元の数と正確に一致する必要があります。`,
  },
  {
    ids: ["m3-mean-value-theorem-practice-5-v1"],
    title: "定理で保証できる範囲",
    text: m`閉区間で連続、内部で微分可能なら平均値の定理で該当する点の存在が分かります。条件が欠けるなら、実際の平均変化率と内点での傾きを直接比べます。`,
  },
  {
    ids: ["m3-monotonicity-extrema-ready-1-v1"],
    title: "積の中で符号を決める部分",
    text: m`$f'(x)=e^x(x-3)$ では $e^x$ は常に正です。$x-3$ が負になる $x<3$ で減少、正になる $x>3$ で増加します。`,
  },
  {
    ids: [
      "m3-monotonicity-extrema-ready-2-v1", "m3-monotonicity-extrema-practice-6-v1",
    ],
    title: "導関数の符号が切り替わるか",
    text: m`例えば $f(x)=x^3$ なら $f'(x)=3x^2$。$0$ でいったん傾きは $0$ でも、左右で正なので、増加が続いて極値にはなりません。`,
  },
  {
    ids: ["m3-concavity-inflection-ready-2-v1"],
    title: "候補の左右で凹凸を見る",
    text: m`$f(x)=x^3$ なら $f''(x)=6x$ は原点の左右で符号が変わり、凹凸が変わります。$f''(0)=0$ だけでは左右の符号がまだ分かりません。`,
  },
  {
    ids: ["m3-curve-sketch-ready-1-v1"],
    title: "増減と凹凸と高さを別々に見る",
    text: m`$y=2e^x$ では $y'>0$ で増加し、$y''>0$ で下に凸。常に $y>0$ で、$x\to-\infty$ では $y\to0$ なので左で横軸に近づきます。`,
  },
  {
    ids: ["m3-curve-sketch-practice-5-v1"],
    title: "途中の点が定義されているか",
    text: m`導関数が負なら、その区間で関数は減少します。例えば $g(x)=\dfrac1{x+1}$ では $-1$ の左右で別の区間です。$g(-2)=-1$ と $g(0)=1$ は区間をまたぐ比較です。`,
  },
  {
    ids: ["m3-roots-existence-count-ready-1-v1"],
    title: "同じ高さを二度通れるか",
    text: m`$g(x)=x+e^x-2$ は $g'(x)=1+e^x>0$ なので増加し続けます。ある高さを一度とれば、それより右では必ず高くなります。`,
  },
  {
    ids: ["m3-derivative-inequalities-ready-1-v1"],
    title: "差が一番小さい場所を探す",
    text: m`$G(x)=e^{-x}-(1-x)$ なら $G'(x)=1-e^{-x}$。$0$ の左で負、右で正なので $G(0)=0$ が最小です。したがって差は常に $0$ 以上です。`,
  },
  {
    ids: ["m3-derivative-inequalities-ready-2-v1"],
    title: "対数の定義域で符号を調べる",
    text: m`$x>0$ で $g(x)=2x-\log x$ なら $g'(x)=\dfrac{2x-1}{x}$。分母が正なので、分子の符号が負から正になる $x=\dfrac12$ で最小です。`,
  },
  {
    ids: ["m3-velocity-acceleration-ready-1-v1"],
    title: "位置から速度、速度から加速度",
    text: m`例えば $t$ 秒後の位置が $s(t)=2t-5$ メートルなら、速度は $s'(t)=2$ メートル毎秒。変わらないので加速度は $s''(t)=0\,\dfrac{\mathrm m}{\mathrm s^2}$ です。`,
  },
  {
    ids: ["m3-velocity-acceleration-practice-6-v1"],
    title: "位置が0と、速度が0の違い",
    text: m`位置が $s(t)=t^2-6t$ なら、原点では $t(t-6)=0$。静止するときは速度 $s'(t)=2t-6$ が $0$ です。それぞれの解が指定された時間内かも確かめます。`,
  },
  {
    ids: ["m3-optimization-model-practice-3-v1"],
    title: "最大の候補を指定区間に限定する",
    text: m`周が $16$、一辺が $1\le x\le3$ なら、面積は $x(8-x)=16-(x-4)^2$。頂点の $4$ は使えず、最も近い端の $x=3$ で最大になります。`,
  },
  {
    ids: ["m3-optimization-model-practice-6-v1"],
    title: "周と一辺の長さから面積を求める",
    text: m`周が $16\,\mathrm{cm}$ なら隣り合う二辺の和は $8\,\mathrm{cm}$。一辺が $3\,\mathrm{cm}$ なら他方は $5\,\mathrm{cm}$、面積は $15\,\mathrm{cm}^2$ です。`,
  },
  {
    ids: ["m3-applications-check-practice-4-v1"],
    title: "逆数の接線を使う",
    text: m`$f(x)=\dfrac1x$ では $f(2)=\dfrac12$、$f'(2)=-\dfrac14$。例えば $2.02$ での値は、接線を使うと $\dfrac12-\dfrac14\cdot0.02=0.495$ と見積もれます。`,
  },
  {
    ids: ["m3-applications-check-review-4-v1"],
    title: "指数関数の接線を使う",
    text: m`$f(x)=e^x$ は $f(0)=f'(0)=1$ と簡単に求まるので、基準点に $0$ を選びます。$0$ の近くでは $e^h\approx1+h$ と見積もれます。例えば $e^{-0.01}\approx0.99$ です。`,
  },
  {
    ids: ["m3-applications-check-practice-5-v1"],
    title: "端での連続性と内部での微分可能性",
    text: m`$\sqrt{x}$ は $[0,4]$ で連続、$(0,4)$ で微分可能です。平均変化率は $\dfrac24$。$\dfrac1{2\sqrt c}=\dfrac12$ より、内点 $c=1$ で傾きが一致します。`,
  },
  {
    ids: ["m3-applications-check-practice-12-v1"],
    title: "静止する瞬間と向きの変化を分ける",
    text: m`位置が $s(t)=(t-3)^3$ なら速度は $3(t-3)^2$。$t=3$ では静止しても、前後で速度は正のままなので向きは変わりません。`,
  },
  {
    ids: ["m3-applications-check-review-12-v1"],
    title: "速度が0になる点の左右を見る",
    text: m`例えば $0<t<4$ で $v(t)=(t-1)(t+2)$ なら、速度は $1$ の前で負、後で正。したがって $t=1$ で進む向きが変わります。`,
  },
  {
    ids: ["m3-applications-check-practice-13-v1"],
    title: "正の条件を残して変数を減らす",
    text: m`$x,y>0$ で $2x+y=8$ とすると $0<x<4$。積は $x(8-2x)$ なので、導関数 $8-4x$ が正から負に変わる $x=2$ で最大です。$y=4$ と戻します。`,
  },
  {
    ids: ["m3-antiderivative-constant-ready-2-v1"],
    title: "関数値から定数を決める",
    text: m`$G(x)=x^2+C$ が $G(1)=5$ を満たすとき、入力を $1$ にすると $1+C=5$。これで $C=4$ と決まります。`,
  },
  {
    ids: ["m3-antiderivative-constant-practice-5-v1"],
    title: "微分結果が同じ関数を集める",
    text: m`$x+2$ も $x-3$ も微分すると $1$ です。区間上の原始関数をすべて表すため、$\int1\,dx=x+C$ のように任意の定数 $C$ を加えます。`,
  },
  {
    ids: ["m3-exponential-integrals-practice-6-v1"],
    title: "指数関数の積分公式の条件",
    text: m`$\dfrac{a^x}{\log a}$ を使えるのは $a>0,\ a\ne1$ のときです。底が $1$ なら定数です。例えば $\int 2\cdot1^x\,dx=2x+C$（$C$ は積分定数）です。`,
  },
  {
    ids: [
      "m3-reverse-chain-integrals-ready-2-v1", "m3-indefinite-integrals-check-practice-10-v1",
    ],
    title: "割った因子も微分される",
    text: m`$x>0$ で $F(x)=\dfrac{e^{2x^2}}{4x}$ とすると、商の微分から $F'(x)=e^{2x^2}-\dfrac{e^{2x^2}}{4x^2}$。分母を微分するため、第一項だけにはなりません。`,
  },
  {
    ids: ["m3-algebra-before-integrals-practice-6-v1"],
    title: "元の分母の条件を残して約分する",
    text: m`$2$ を含まない区間では $\dfrac{x^2-4}{x-2}=x+2$。積分すると $\dfrac{x^2}2+2x+C$ です（$C$ は積分定数）。微分すれば同じ区間で元の式に戻ります。`,
  },
  {
    ids: ["m3-trig-transform-integrals-practice-5-v1"],
    title: "同じ角の積を倍角に直す",
    text: m`$\sin u\cos u=\dfrac12\sin 2u$。例えば $\sin x\cos x$ を積分すると $-\dfrac14\cos 2x+C$ です（$C$ は積分定数）。微分すると $\dfrac12\sin 2x$ に戻ります。`,
  },
  {
    ids: [
      "m3-radical-substitution-practice-5-v1", "m3-indefinite-integrals-check-practice-18-v1",
    ],
    title: "置換後の分子を分母に合わせる",
    text: m`$x>0$ で $u=\sqrt{x}+4$ なら $dx=2(u-4)\,du$。$\dfrac{dx}{u^2}=\left(\dfrac2u-\dfrac8{u^2}\right)du$ なので、積分すると $2\log u+\dfrac8u+C$ です（$C$ は積分定数）。`,
  },
  {
    ids: ["m3-trig-substitution-practice-4-v1"],
    title: "根号を消した後に角から戻す",
    text: m`$x=3\sin\theta$、$-\dfrac\pi2<\theta<\dfrac\pi2$ なら $\cos\theta>0$。$\sqrt{9-x^2}=3\cos\theta$ と $dx=3\cos\theta\,d\theta$ に同じ因子が現れ、$\dfrac{x\,dx}{\sqrt{9-x^2}}=3\sin\theta\,d\theta$。積分すると $-3\cos\theta+C=-\sqrt{9-x^2}+C$ です（$C$ は積分定数）。`,
  },
  {
    ids: ["m3-trig-substitution-practice-6-v1"],
    title: "余弦の符号を角の範囲で決める",
    text: m`$a>0$ で $x=a\sin\theta$ と置くと $\sqrt{a^2-x^2}=a\lvert\cos\theta\rvert$。例えば $\theta=\pi$ では余弦が負なので、絶対値を外すと $-a\cos\theta$ です。`,
  },
  {
    ids: ["m3-parts-introduction-practice-2-v1"],
    title: "部分積分を繰り返す",
    text: m`$I_n=\int x^ne^x\,dx$ とします。$n\ge1$ の整数で $I_n=x^ne^x-nI_{n-1}$。例えば $I_1=xe^x-e^x+C$（$C$ は積分定数）です。二次式でも、一次式になるまで同じように次数を下げます。`,
  },
  {
    ids: ["m3-indefinite-integrals-check-practice-1-v1"],
    title: "微分して同じ式になるか調べる",
    text: m`$(x+3)^2$ と $x^2+6x$ を微分するとどちらも $2x+6$。元の二式を引くと定数 $9$ が残ります。定数を微分すると $0$ なので、どちらも $2x+6$ の原始関数です。`,
  },
  {
    ids: ["m3-indefinite-integrals-check-review-10-v1"],
    title: "原始関数の候補を微分する",
    text: m`例えば $\sin(3x)$ の導関数は $3\cos(3x)$ です。内側を微分した係数 $3$ が残るので、そのままでは $\cos(3x)$ の原始関数にはなりません。`,
  },
  {
    ids: ["m3-indefinite-integrals-check-review-18-v1"],
    title: "微分に含まれる根号を使う",
    text: m`$x>0$ で $u=\sqrt{x}+3$ なら $du=\dfrac{dx}{2\sqrt{x}}$。$\dfrac{dx}{\sqrt{x}\,u^2}=\dfrac2{u^2}\,du$ なので、積分すると $-\dfrac2u+C$ です（$C$ は積分定数）。`,
  },
  {
    ids: [
      "m3-definite-meaning-practice-1-v1", "m3-definite-integrals-check-practice-1-v1",
    ],
    title: "両端の差と積分定数",
    text: m`例えば $3$ の原始関数は $3x+C$。両端の差をとると $\int_0^1 3\,dx=(3+C)-(0+C)=3$ です。同じ定数を引くので $C$ は消えます。`,
  },
  {
    ids: ["m3-definite-meaning-practice-3-v1"],
    title: "高さの符号を残すか、距離を使うか",
    text: m`例えば $y=-1$ は区間 $[0,3]$ で横軸より下です。定積分は $-1\cdot3=-3$。面積を求めるときは高さを正の長さ $1$ とみて $1\cdot3=3$ です。`,
  },
  {
    ids: ["m3-integral-properties-ready-2-v1"],
    title: "積分区間の幅を見る",
    text: m`原始関数を $F$ とすると、連続な関数の定積分は $F(b)-F(a)$ です。例えば両端が $4$ なら、差は $F(4)-F(4)=0$ です。`,
  },
  {
    ids: ["m3-integral-properties-guided-1-v1"],
    title: "定積分を項ごとに分ける",
    text: m`連続な $f,g$ の同じ区間での積分値が順に $A,B$ なら、$f+2g$ の積分値は $A+2B$。例えば $A=3,\ B=-1$ なら $3+2(-1)=1$ です。`,
  },
  {
    ids: ["m3-integral-properties-practice-5-v1"],
    title: "境目で二つの区間をつなぐ",
    text: m`連続な関数 $f$ で $\int_0^2f(x)\,dx=-1$、$\int_2^4 f(x)\,dx=5$ なら、同じ向きに足して $\int_0^4 f(x)\,dx=-1+5=4$ です。`,
  },
  {
    ids: ["m3-dummy-variable-ready-1-v1"],
    title: "積分する変数を見つける",
    text: m`$\int_0^1(3+s)\,ds$ なら、最後の $ds$ が、$s$ を $0$ から $1$ まで動かして積分することを表します。`,
  },
  {
    ids: [
      "m3-dummy-variable-guided-1-v1", "m3-dummy-variable-practice-3-v1",
    ],
    title: "積分する文字は両端の数に替わる",
    text: m`$\int_0^2x\,dx$ は文字を替えても $\int_0^2s\,ds$。計算すると $\left[\dfrac{s^2}2\right]_0^2=2$ なので、変数の名前にかかわらず同じ数です。`,
  },
  {
    ids: ["m3-definite-substitution-ready-1-v1"],
    title: "積分の端も置き換える",
    text: m`例えば $t=x+3$ で $x=1$ から $x=4$ まで積分するなら、下端は $t=1+3=4$、上端は $t=4+3=7$ です。`,
  },
  {
    ids: [
      "m3-definite-parts-practice-1-v1", "m3-definite-integrals-check-practice-12-v1",
    ],
    title: "対数に1を掛けた形を使う",
    text: m`$x>0$ で $\log x$ を微分し、$1$ を積分します。例えば $\int_1^2\log x\,dx=[x\log x]_1^2-\int_1^2 1\,dx=2\log2-1$ です。`,
  },
  {
    ids: ["m3-integral-symmetry-ready-2-v1"],
    title: "反対の入力で符号が変わるか",
    text: m`$g(x)=\sin x$ なら $g(-x)=-g(x)$ なので奇関数です。$[-\pi,\pi]$ で連続で、原点から等距離の二点での値が打ち消し合うため、積分は $0$ です。`,
  },
  {
    ids: ["m3-integral-symmetry-practice-1-v1"],
    title: "原点から等距離の二つの値を比べる",
    text: m`$f(x)=\cos 3x$ なら $f(-x)=f(x)$。左右の積分が等しいので、$a>0$ で $\int_{-a}^{a}f(x)\,dx=2\int_0^a\cos 3x\,dx=\dfrac23\sin 3a$ です。`,
  },
  {
    ids: ["m3-integral-symmetry-practice-6-v1"],
    title: "対称な二点を組にして足す",
    text: m`$g(x)=x^3$ なら連続で $g(-x)=-g(x)$。例えば $[-1,1]$ で $0$ から等距離の二点を組にすると、高さが打ち消し合うため積分は $0$ です。`,
  },
  {
    ids: ["m3-integral-function-ready-2-v1"],
    title: "高さと区間の幅",
    text: m`$H(x)=\int_1^x 4\,dt$ では、$H(2)=4\times1=4$。上端を $1$ に戻すと、高さは $4$ のままでも幅は $0$ になり、$H(1)=0$ です。`,
  },
  {
    ids: [
      "m3-integral-bounds-practice-3-v1", "m3-definite-integrals-check-practice-22-v1",
    ],
    title: "指数の範囲から上下の定数を作る",
    text: m`$0\le x\le3$ なら $-9\le-x^2\le0$。指数関数は増加するので $e^{-9}\le e^{-x^2}\le1$。区間の長さが $3$ なので、積分値は $3e^{-9}$ 以上 $3$ 以下です。`,
  },
  {
    ids: ["m3-integral-bounds-practice-5-v1"],
    title: "最小の高さと最大の高さを探す",
    text: m`$1\le x\le3$ では分母が大きいほど $\dfrac1x$ は小さくなり、$\dfrac13\le\dfrac1x\le1$。各辺を積分すると $\dfrac23\le\int_1^3\dfrac1x\,dx\le2$ です。`,
  },
  {
    ids: ["m3-definite-integrals-check-guided-2-v1"],
    title: "下端が動くときは符号を変える",
    text: m`連続な関数の積分を上端で微分すると、その端での関数値になります。例えば $\int_x^3t\,dt=-\int_3^xt\,dt$ なので、$x$ で微分すると $-x$ です。`,
  },
  {
    ids: ["m3-definite-integrals-check-practice-11-v1"],
    title: "置換で両端の順序と微分の符号を確認する",
    text: m`$t=4-2x$ のとき、$x=0,1$ は $t=4,2$、$dx=-\dfrac12\,dt$。$\int_0^1(4-2x)\,dx=-\dfrac12\int_4^2t\,dt=\dfrac12\int_2^4t\,dt$ です。`,
  },
  {
    ids: ["m3-definite-integrals-check-practice-23-v1"],
    title: "負の係数と、積分する向き",
    text: m`連続な $f,g$ について $[0,2]$ で $f\le g$ なら $\int_0^2 f\,dx\le\int_0^2g\,dx$。負の数を掛けると大小は逆になり、さらに端を入れ替えると両辺に負号が付いてもう一度逆になります。`,
  },
  {
    ids: ["m3-definite-integrals-check-review-4-v1"],
    title: "連続な区間で両端を代入する",
    text: m`$1\le x\le5$ で $x+1>0$ なので $\dfrac1{x+1}$ は連続です。$\int_1^5\dfrac1{x+1}\,dx=[\log(x+1)]_1^5=\log6-\log2$ です。`,
  },
  {
    ids: ["m3-definite-integrals-check-review-12-v1"],
    title: "一次式と指数関数の積をほどく",
    text: m`$x$ を微分、$e^x$ を積分する部分積分で、$\int_0^1xe^x\,dx=[xe^x]_0^1-\int_0^1e^x\,dx=e-(e-1)=1$ です。`,
  },
  {
    ids: ["m3-definite-integrals-check-review-24-v1"],
    title: "大きいはずの関数からもう一方を引く",
    text: m`$0\le x\le1$ で $x-x^3=x(1-x^2)\ge0$。両関数はこの区間で連続なので、差の積分も $0$ 以上です。よって $\int_0^1x^3\,dx\le\int_0^1x\,dx$ です。`,
  },
  {
    ids: [
      "m3-between-curves-practice-5-v1", "m3-between-curves-practice-6-v1",
    ],
    title: "両端が与えられた縦の帯",
    text: m`$0\le x\le1$ で $y=x+4$ と $y=x$ の間の高さは $(x+4)-x$。縦の帯を足すと、面積は $\int_0^1\bigl((x+4)-x\bigr)\,dx=4$ です。`,
  },
  {
    ids: ["m3-horizontal-area-ready-1-v1"],
    title: "横の長さを座標から読む",
    text: m`左端が $x=-1$、右端が $x=2$ なら、横の長さは右から左を引いて $2-(-1)=3$ です。`,
  },
  {
    ids: [
      "m3-horizontal-area-practice-5-v1", "m3-horizontal-area-practice-6-v1",
    ],
    title: "両端が与えられた横の帯",
    text: m`$0\le y\le2$ で $x=y+1$ と $x=y$ の間の長さは $(y+1)-y$。横の帯を積むと、面積は $\int_0^2\bigl((y+1)-y\bigr)\,dy=2$ です。`,
  },
  {
    ids: [
      "m3-cross-section-volume-practice-1-v1", "m3-integral-applications-check-practice-9-v1",
    ],
    title: "三角形の面積を先に出す",
    text: m`$0\le x\le2$ で $x$ 軸に垂直な断面が底辺 $x$、高さ $x$ の三角形なら、面積は $\dfrac12 x^2$。厚さ $dx$ の薄片を足すと体積は $\int_0^2\dfrac12 x^2\,dx$ です。`,
  },
  {
    ids: ["m3-cross-section-volume-practice-5-v1"],
    title: "薄く切った一枚の単位を見る",
    text: m`例えば断面積が $3\,\mathrm{cm}^2$ で一定、厚さが $2\,\mathrm{cm}$ の柱なら、体積は $6\,\mathrm{cm}^3$ です。断面積が変わっても、一枚ごとに面積と厚さを掛けて足します。`,
  },
  {
    ids: [
      "m3-rotation-direction-practice-5-v1", "m3-integral-applications-check-practice-15-v1",
    ],
    title: "縦軸回転では高さを固定して横に読む",
    text: m`例えば $0\le x\le1,\ 3x^2\le y\le3$ なら $0\le y\le3$ で $0\le x\le\sqrt{\dfrac y3}$。$y$ 軸の周りに回すと半径の二乗は $\dfrac y3$、体積は $\pi\int_0^3\dfrac y3\,dy$ です。`,
  },
  {
    ids: [
      "m3-graph-length-practice-4-v1", "m3-integral-applications-check-practice-18-v1",
    ],
    title: "傾きを二乗してから積分する",
    text: m`$0\le x\le1$ で $y=2x^{\frac32}$ なら $y'=3\sqrt x$。弧長は $\int_0^1\sqrt{1+9x}\,dx$ です。$u=1+9x$ と置けば $\dfrac19\int_1^{10}\sqrt u\,du$ になります。`,
  },
  {
    ids: [
      "m3-graph-length-review-2-v1", "m3-integral-applications-check-review-18-v1",
    ],
    title: "根号の残る弧長を角度で積分する",
    text: m`半径 $2$ の円弧 $y=\sqrt{4-x^2}$（$0\le x\le1$）では $\sqrt{1+(y')^2}=\dfrac2{\sqrt{4-x^2}}$。$x=2\sin t$ とすると $0\le t\le\dfrac\pi6$ で $\cos t>0$、長さは $\int_0^{\frac\pi6}2\,dt=\dfrac\pi3$ です。`,
  },
  {
    ids: [
      "m3-parametric-area-practice-6-v1", "m3-integral-applications-check-practice-22-v1",
    ],
    title: "横に進む向きで帯の幅を決める",
    text: m`$0\le t\le\dfrac\pi2$ で $(x,y)=(\cos t,\sin t)$ は左へ進みます。正の幅は $-dx$ なので、面積は $-\int_0^{\frac\pi2}y\,x'\,dt=\int_0^{\frac\pi2}\sin^2t\,dt=\dfrac\pi4$。右へ進むなら幅は $dx$ です。`,
  },
  {
    ids: ["m3-displacement-distance-ready-1-v1"],
    title: "出発点を基準に位置の差をとる",
    text: m`初めの位置が $4$ メートル、終わりが $-1$ メートルなら、変位は $-1-4=-5$ メートルです。途中の経路によらず、終わりから初めを引きます。`,
  },
  {
    ids: ["m3-integral-applications-check-practice-10-v1"],
    title: "断面積が与えられたらそのまま積分する",
    text: m`例えば $0\le x\le1$ で $x$ 軸に垂直な断面積が $2x+1$ なら、体積は $\int_0^1(2x+1)\,dx=[x^2+x]_0^1=2$ です。`,
  },
  {
    ids: ["m3-integral-applications-check-practice-20-v1"],
    title: "速さを積分する範囲を選ぶ",
    text: m`$-1\le t\le1$ で点 $(t^2,0)$ は同じ線分を往復します。速さは $2\lvert t\rvert$。線分は片道だけで $\int_0^1 2t\,dt=1$、道のりは往復で $2$ です。`,
  },
  {
    ids: [
      "m3-integral-applications-check-review-9-v1", "m3-integral-applications-check-review-10-v1",
    ],
    title: "辺の長さを断面積に直す",
    text: m`$0\le x\le1$ で $x$ 軸に垂直な断面が一辺 $x+3$ の正方形なら、断面積は $(x+3)^2$。体積は $\int_0^1(x+3)^2\,dx=\left[\dfrac{(x+3)^3}3\right]_0^1=\dfrac{37}3$ です。`,
  },
  {
    ids: ["m3-integral-applications-check-review-20-v1"],
    title: "円弧を一度だけたどる区間を見る",
    text: m`$0\le t\le\dfrac\pi2$ で $(3\cos t,3\sin t)$ の速さは $\sqrt{9\sin^2t+9\cos^2t}=3$。四分円を一度たどるので、長さは $\int_0^{\frac\pi2}3\,dt=\dfrac{3\pi}2$ です。`,
  },
  {
    ids: ["m3-integral-applications-check-review-22-v1"],
    title: "左へ進むときは幅を正にする",
    text: m`$x=1-t,\ y=t$（$0\le t\le1$）では $x'=-1$ なので左へ進みます。両軸と囲む面積は高さが $t$、幅が $-dx=dt$ なので $\int_0^1t\,dt=\dfrac12$ です。`,
  },
];
