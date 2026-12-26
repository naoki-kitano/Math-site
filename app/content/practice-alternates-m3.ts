import type { ReviewAlternate } from "./review-alternates";
const m = String.raw;

export const practiceAlternatesM3 = {
  // 関数に数や式を代入する
  "m3-function-input-8-v1": {
    kind: "paper", prompt: m`$f(x)=x^2$ のとき、$f(x-2)$ と $f(x)-2$ をそれぞれ求めなさい。`,
    hint: m`引くのは、二乗する前と後のどちらですか。`,
    title: "入力と出力を区別する", reason: m`入力が $x-2$ なら全体を二乗し、$f(x-2)=(x-2)^2=x^2-4x+4$。出力から引くなら $f(x)-2=x^2-2$ です。`,
    answer: m`$f(x-2)=x^2-4x+4$、$f(x)-2=x^2-2$。`,
  },
  "m3-function-input-11-v1": {
    kind: "paper", prompt: m`$f(x)=\dfrac1{x+3}$ のとき、$f(2)$ を求めなさい。$f(-3)$ は定義されますか。`,
    hint: m`分母がどんな値なら割り算ができますか。`,
    title: "代入した後の分母を見る", reason: m`$f(2)=\dfrac1{2+3}=\dfrac15$ です。$x=-3$ では分母が $0$ になるため、$f(-3)$ は定義されません。`,
    answer: m`$f(2)=\dfrac15$。$f(-3)$ は定義されません。`,
  },
  // 定義域と値域を区別する
  "m3-domain-range-6-v1": {
    kind: "paper", prompt: m`$y=\sqrt{x}-4$ の値域を求めなさい。`,
    hint: m`根号の部分はどこまで小さくできますか。`,
    title: "根号の最小値を移す", reason: m`$x\ge0$ のとき $\sqrt{x}$ は $0$ 以上のすべての値をとります。そこから $4$ を引くので、$y\ge-4$ です。`,
    answer: m`$y\ge-4$。`,
  },
  "m3-domain-range-16-v1": {
    kind: "paper", prompt: m`$0<x\le16$ で $y=\sqrt{x}+1$ の値域を求めなさい。`,
    hint: m`入力の両端のうち、含まれるのはどちらですか。`,
    title: "端を含むかを移す", reason: m`平方根は単調に増加するので $0<\sqrt{x}\le4$。それぞれに $1$ を足すと $1<y\le5$。$x=0$ は範囲外なので $1$ は含みません。`,
    answer: m`$1<y\le5$。`,
  },
  "m3-geometric-sequence-limit-10-v1": {
    kind: "paper", prompt: m`$a_1=0,\ a_{n+1}=-3a_n$ です。この数列が収束するか、理由とともに答えなさい。`,
    hint: m`次の項を実際に作ってみます。`,
    title: "初項から次の項を作る", reason: m`$a_2=-3\cdot0=0$。項が $0$ なら次も $0$ なので、すべての項が $0$ です。したがって $0$ に収束します。`,
    answer: m`全項が $0$ なので $0$ に収束します。`,
  },
  "m3-geometric-series-8-v1": {
    kind: "paper", prompt: m`$\sum_{n=1}^{\infty}0\cdot(-4)^{n-1}$ の和を、部分和から求めなさい。`,
    hint: m`第 $n$ 項の値から、部分和を作ります。`,
    title: "部分和を作ってから極限をとる", reason: m`$(-4)^{n-1}$ に $0$ を掛けるので各項は $0$。どの $n$ でも $S_n=0$ より、$\lim_{n\to\infty}S_n=0$ です。`,
    answer: m`$0$。`,
  },
  "m3-recurrence-limit-4-v1": {
    kind: "paper", prompt: m`$a_1=1,\ a_{n+1}=5-a_n$ です。この数列は収束しますか。`,
    hint: m`同じ値が再び現れるか、初項から順に調べます。`,
    title: "二つ先の値を比べる", reason: m`$a_2=4$、$a_3=1$ で初項に戻ります。同じ規則で $1$ と $4$ を交互にとり続けるので、一つの値には収束しません。`,
    answer: m`収束しません。`,
  },
  "m3-recurrence-limit-8-v1": {
    kind: "paper", prompt: m`$a_1=2,\ a_{n+1}=2a_n-3$ です。この数列の極限を調べなさい。`,
    hint: m`変わらない値を求め、そこからの差を追います。`,
    title: "固定点との差の符号を見る", reason: m`$3=2\cdot3-3$ より $a_{n+1}-3=2(a_n-3)$。初項の差は $-1$ なので、$a_n=3-2^{n-1}\to-\infty$ です。`,
    answer: m`負の無限大へ発散します。`,
  },
  "m3-limit-and-value-6-v1": {
    kind: "paper", prompt: m`$x\ne2$ で $f(x)=x+1$ とし、$f(2)$ は定めません。$\lim_{x\to2}f(x)$ はありますか。`,
    hint: m`$2$ の左右でどんな値に近づくかを調べます。`,
    title: "点の周りの式を使う", reason: m`$x\ne2$ で使える式は $x+1$。左右どちらから $2$ に近づけても $x+1\to3$ なので、$f(2)$ がなくても極限は $3$ です。`,
    answer: m`あります。極限は $3$。`,
  },
  "m3-limits-at-infinity-8-v1": {
    kind: "paper", prompt: m`$\lim_{x\to-\infty}\left(\sqrt{x^2+4x}+x\right)$ を求めなさい。`,
    hint: m`$t=-x$ と置き、正の無限大での差に直します。`,
    steps: [
      { title: "根号を含む差を有理化する", text: m`$t=-x$ とおくと $t\to+\infty$。差に和を掛けると根号が消えます。`,
        tex: m`\sqrt{t^2-4t}-t=\dfrac{-4t}{\sqrt{t^2-4t}+t}` },
      { title: "分子と分母を同じ数で割る", text: m`$t>0$ なので $\sqrt{t^2}=t$。分子と分母を $t$ で割ると、分母は $2$ に近づきます。`,
        tex: m`\dfrac{-4}{\sqrt{1-\frac{4}{t}}+1}\to -2` },
    ],
    answer: m`$-2$。`,
  },
  "m3-mean-value-theorem-practice-6-v1": {
    kind: "paper", prompt: m`$f(x)=x^3$、$[-2,2]$ で平均値の定理の $c$ をすべて求めなさい。`,
    hint: m`割線の傾きと等しい接線を、区間の内部ですべて探します。`,
    title: "正負の解を区間と照らす", reason: m`多項式なので閉区間で連続、内部で微分可能です。$3c^2=\frac{8-(-8)}{2-(-2)}=4$ より、$c=\pm\frac2{\sqrt3}$。両方とも $(-2,2)$ に入ります。`,
    answer: m`$c=\pm\dfrac2{\sqrt3}$。`,
  },
  "m3-velocity-acceleration-review-2-v1": {
    kind: "paper", prompt: m`$0<t<6$ で、時刻 $t$ 秒の速度は $v(t)=t(4-t)$ メートル毎秒です。進む向きが変わる時刻を求めなさい。`,
    hint: m`$t$ は正です。もう一方の因子の符号を比べます。`,
    title: "速度の符号が切り替わる時刻", reason: m`$t>0$ なので、速度の符号は $4-t$ の符号と同じです。$0<t<4$ では正、$t=4$ で $0$、$4<t<6$ では負。$4$ 秒で向きが変わります。`,
    answer: m`$4$ 秒。正から負の向きへ変わります。`,
  },
  "m3-velocity-acceleration-practice-4-v1": {
    kind: "paper", prompt: m`$0\le t\le4$ で、時刻 $t$ 秒の速度は $v(t)=-(t-2)^2$ メートル毎秒です。$t=2$ で進む向きは変わりますか。`,
    hint: m`$t=2$ の直前と直後の速度を比べます。`,
    title: "静止の前後で符号を比べる", reason: m`$t=2$ では $v=0$。その前後では $(t-2)^2>0$ なので、どちらも $v<0$。一瞬止まり、再び負の向きに進みます。`,
    answer: m`静止しますが、向きは変わりません。`,
  },
  "m3-domain-range-2-v1": {
    kind: "paper", prompt: m`$x\ge-2$ のとき、$y=x+3$ の値域を求めなさい。`,
    hint: m`許される最も小さい $x$ から、$y$ がどう動くか考えます。`,
    title: "増える向きと端を確かめる", reason: m`$x=-2$ のとき $y=1$。$x$ が増えると $y$ も同じだけ増え続けるので、値域は $y\ge1$ です。`,
    answer: m`$y\ge1$`,
  },
  "m3-domain-range-3-v1": {
    kind: "paper", prompt: m`$y=\dfrac2{x-5}$ の定義域を求めなさい。`,
    hint: m`計算できなくなるのは、どんな入力のときですか。`,
    title: "分母が0になる値を除く", reason: m`分母は $x-5$ です。$x=5$ のときだけ $0$ で割ることになるので、定義域は $x\ne5$ です。`,
    answer: m`$x\ne5$`,
  },
  "m3-domain-range-4-v1": {
    kind: "paper", prompt: m`$y=x^2$ を $-1\le x\le3$ で考えます。頂点と両端を比べ、値域を求めなさい。`,
    hint: m`頂点の $x$ 座標が区間に入るかを調べます。`,
    title: "端の間にある最小値も見る", reason: m`頂点 $(0,0)$ は区間にあり、最小値は $0$。両端の値は $(-1)^2=1$ と $3^2=9$ なので、最大値は $9$ です。途中の高さもすべて通るので $0\le y\le9$ です。`,
    answer: m`$0\le y\le9$`,
  },
  "m3-domain-range-9-v1": {
    kind: "paper", prompt: m`$y=\log_3(x+4)$ の定義域を求めなさい。`,
    hint: m`真数は、正の底の累乗がとれる値に限られます。`,
    title: "真数の条件を解く", reason: m`$3$ の累乗は正なので、真数に必要なのは $x+4>0$ です。したがって定義域は $x>-4$ です。`,
    answer: m`$x>-4$`,
  },
  "m3-domain-range-11-v1": {
    kind: "paper", prompt: m`$y=\dfrac{\sqrt{x-2}}{x-5}$ の定義域を求めなさい。`,
    hint: m`根号の中と分母で、$0$ が許されるかを別々に考えます。`,
    title: "二つの条件を重ねる", reason: m`根号から $x-2\ge0$、分母から $x-5\ne0$ が必要です。両方を満たすのは $x\ge2$ かつ $x\ne5$ です。`,
    answer: m`$x\ge2$ かつ $x\ne5$。`,
  },
  "m3-domain-range-12-v1": {
    kind: "paper", prompt: m`$y=\dfrac2{x+3}$ の値域を求めなさい。`,
    hint: m`$y=0$ が可能か調べた後、$x$ を $y$ の式で表します。`,
    title: "残りの値をすべてとれるか", reason: m`分子が $2$ なので $y=0$ にはなりません。$y\ne0$ なら $x=\dfrac2y-3$ とすれば分母は $0$ にならず、その $y$ が得られます。よって値域は $y\ne0$ です。`,
    answer: m`$y\ne0$`,
  },
  // 分数関数のグラフを読む
  "m3-rational-functions-3-v1": {
    kind: "paper", prompt: m`$y=\dfrac1{x-2}+3$ は $y=\dfrac1x$ をどう平行移動したものですか。漸近線も求めなさい。`,
    hint: m`分母が $0$ になる位置と、分数の部分が $0$ に近づくときの高さを見ます。`,
    title: "二本の漸近線も一緒に動かす", reason: m`元の $x$ の位置に $x-2$ が入り、出力に $3$ を足すので、右へ $2$、上へ $3$ 移動します。漸近線の両座標軸も動いて $x=2,\ y=3$ です。`,
    answer: m`右へ $2$、上へ $3$。漸近線は $x=2,\ y=3$。`,
  },
  "m3-rational-functions-5-v1": {
    kind: "paper", prompt: m`$y=\dfrac{3x+2}{x-1}$ を、定数と分数の和の形に直しなさい。`,
    hint: m`分母を何倍すると分子の $x$ の項がそろいますか。`,
    title: "分子に分母の倍数を作る", reason: m`$3x+2=3(x-1)+5$ です。$x\ne1$ で各項を $x-1$ で割ると、$y=3+\dfrac5{x-1}$ です。`,
    answer: m`$y=3+\dfrac5{x-1}$（$x\ne1$）`,
  },
  "m3-rational-functions-7-v1": {
    kind: "paper", prompt: m`$y=-\dfrac3x$ のグラフは $x$ 軸、$y$ 軸と交わりますか。理由も答えなさい。`,
    hint: m`各座標軸上で、どの座標が $0$ になるかを考えます。`,
    title: "座標軸ごとに0の条件を見る", reason: m`分子が $-3$ なので $y=0$ にはならず、$x$ 軸と交わりません。$x=0$ では分母が $0$ で定義されず、$y$ 軸とも交わりません。`,
    answer: m`どちらの軸とも交わりません。`,
  },
  "m3-rational-functions-10-v1": {
    kind: "paper", prompt: m`$y=\dfrac{2}{x-3}-2$ と $x$ 軸との交点を求めなさい。`,
    hint: m`横軸上での高さと、分母に使えない値を確認します。`,
    title: "高さを0とおく", reason: m`$x\ne3$ で $y=0$ とすると $\dfrac2{x-3}=2$。よって $x-3=1$ から $x=4$。条件を満たし、交点は $(4,0)$ です。`,
    answer: m`$(4,0)$`,
  },
  "m3-rational-functions-11-v1": {
    kind: "paper", prompt: m`$y=-\dfrac3{x-2}$ で、$x=1,\ 3$ に対応する点を求めなさい。`,
    hint: m`二つの入力が分母の符号をどう変えるか見ます。`,
    title: "分母を計算してから座標にする", reason: m`$x=1$ では分母が $-1$ なので $y=3$。$x=3$ では分母が $1$ なので $y=-3$。順に $(1,3),\ (3,-3)$ です。`,
    answer: m`$(1,3),\ (3,-3)$`,
  },
  "m3-rational-functions-15-v1": {
    kind: "paper", prompt: m`$y=\dfrac{2x+1}{x+2}$ を定数と分数の和に直し、$y$ 軸との交点も求めなさい。`,
    hint: m`分子に分母の倍数を作ります。縦軸上ではどちらの座標が $0$ でしょうか。`,
    title: "縦軸との交点を求める", reason: m`$2x+1=2(x+2)-3$ より、$x\ne-2$ で $y=2-\dfrac3{x+2}$。$x=0$ なら $y=2-\dfrac32=\dfrac12$ なので、交点は $\left(0,\dfrac12\right)$ です。`,
    answer: m`$y=2-\dfrac3{x+2}$（$x\ne-2$）、交点は $\left(0,\dfrac12\right)$。`,
  },
  // 無理関数のグラフを読む
  "m3-radical-functions-2-v1": {
    kind: "paper", prompt: m`$y=\sqrt{x}$ で、$x=0,4,9$ に対応する三点の座標を求めなさい。`,
    hint: m`各入力の平方根のうち、根号が表す側を選びます。`,
    title: "負でない値を縦に取る", reason: m`$\sqrt0=0,\ \sqrt4=2,\ \sqrt9=3$ です。対応する点は $(0,0),(4,2),(9,3)$ です。`,
    answer: m`$(0,0),(4,2),(9,3)$`,
  },
  "m3-radical-functions-3-v1": {
    kind: "paper", prompt: m`$y=\sqrt{x+1}+2$ のグラフの端と、根号の中が $1,4$ になる点を求めなさい。`,
    hint: m`端では、根号の中は許される最小の値になります。`,
    title: "根号の中から入力を決める", reason: m`$x+1=0$ でグラフが始まるので、端は $(-1,2)$ です。$x+1=1,4$ のときは順に $x=0,3$。高さは $1+2,2+2$ なので $(0,3),(3,4)$ です。`,
    answer: m`端は $(-1,2)$。ほかの二点は $(0,3),(3,4)$。`,
  },
  "m3-radical-functions-5-v1": {
    kind: "paper", prompt: m`$y=\sqrt{x}+2$ は $y=\sqrt{x}$ のグラフをどの向きにどれだけ平行移動したものですか。端の座標も答えなさい。`,
    hint: m`根号の外の $+2$ は、入力と出力のどちらを変えますか。`,
    title: "同じ入力で高さを比べる", reason: m`同じ $x$ で $y$ だけが $2$ 増えるので、上へ $2$ 平行移動します。元の端 $(0,0)$ も同じだけ動き、$(0,2)$ です。`,
    answer: m`上へ $2$ 平行移動。端は $(0,2)$。`,
  },
  "m3-radical-functions-8-v1": {
    kind: "paper", prompt: m`実数 $t$ について $\sqrt{t^2}$ を簡単にし、$t=-5$ で確かめなさい。`,
    hint: m`根号の値は、$t$ が負でも負にはなりません。`,
    title: "符号を含めて確かめる", reason: m`二乗して $t^2$ になる負でない数は $\lvert t\rvert$ なので $\sqrt{t^2}=\lvert t\rvert$。$t=-5$ では $\sqrt{25}=5=\lvert-5\rvert$ です。`,
    answer: m`$\lvert t\rvert$。$t=-5$ では $5$。`,
  },
  "m3-radical-functions-10-v1": {
    kind: "paper", prompt: m`$y=\sqrt{x-1}$ の定義域を $1<x\le5$ としたとき、値域を求めなさい。`,
    hint: m`両端でどんな高さになり、その高さを実際にとれるかを調べます。`,
    title: "含まない端も追う", reason: m`$0<x-1\le4$ の範囲で平方根は大きい数ほど大きくなります。$x=1$ は含まず、$x=5$ は含むので $0<y\le2$ です。`,
    answer: m`$0<y\le2$`,
  },
  "m3-radical-functions-11-v1": {
    kind: "paper", prompt: m`$y=\sqrt{2-x}$ と $y=\sqrt{2+x}$ のグラフは、どの軸について対称ですか。`,
    hint: m`同じ高さが得られる二つの入力を比べます。`,
    title: "横の座標だけを反転する", reason: m`$x$ を $-x$ に替えると $\sqrt{2+x}$ は $\sqrt{2-x}$ に変わります。同じ高さで横の座標だけ符号が変わるので、$y$ 軸について対称です。`,
    answer: m`$y$ 軸について対称です。`,
  },
  // 合成関数の計算順を読む
  "m3-composition-4-v1": {
    kind: "paper", prompt: m`$f(x)=x^2,\ g(x)=3x-2$ とします。$f(g(x))$ を求めなさい。`,
    hint: m`最初に働くのは内側の関数です。`,
    title: "内側の出力を一まとまりにする", reason: m`$g(x)$ の出力は $3x-2$。$f$ は受け取った量全体を二乗するので、$f(g(x))=(3x-2)^2$ です。`,
    answer: m`$(3x-2)^2$`,
  },
  // 合成関数の定義域を調べる
  "m3-composition-domain-3-v1": {
    kind: "paper", prompt: m`$f(u)=\dfrac2u,\ g(x)=x+4$ とします。$f(g(x))$ とその定義域を求めなさい。`,
    hint: m`外側の関数に渡せない値を、内側がいつ出すか調べます。`,
    title: "外側の条件を入力に戻す", reason: m`$u=x+4$ を入れると $f(g(x))=\dfrac2{x+4}$ です。$f$ は $u=0$ で定義されないので $x+4\ne0$、つまり $x\ne-4$ です。`,
    answer: m`$\dfrac2{x+4}$、定義域は $x\ne-4$。`,
  },
  "m3-composition-domain-5-v1": {
    kind: "paper", prompt: m`$y=\sqrt{9-x^2}$ の定義域を求めなさい。`,
    hint: m`根号の中を負にしない $x$ の範囲を求めます。`,
    title: "二乗の上限を区間に直す", reason: m`$9-x^2\ge0$ なので $x^2\le9$ です。$0$ からの距離が $3$ 以下だから、定義域は $-3\le x\le3$ です。`,
    answer: m`$-3\le x\le3$`,
  },
  "m3-composition-domain-8-v1": {
    kind: "paper", prompt: m`$f(u)=\sqrt u,\ g(x)=(x-1)^2$ とします。$f(g(x))$ を簡単にし、定義域を求めなさい。`,
    hint: m`二乗した数を根号に入れるとき、元の数の符号に注意します。`,
    title: "定義域と値域を区別する", reason: m`$(x-1)^2$ は常に $0$ 以上なので定義域はすべての実数です。根号は負でない値を表すので $f(g(x))=\sqrt{(x-1)^2}=\lvert x-1\rvert$ です。`,
    answer: m`$\lvert x-1\rvert$、定義域はすべての実数。`,
  },
  "m3-composition-domain-9-v1": {
    kind: "paper", prompt: m`$y=\log_3(x^2-9)$ の定義域を求めなさい。`,
    hint: m`真数は $0$ でもよいでしょうか。`,
    title: "真数が正の範囲を探す", reason: m`真数は正なので $x^2-9>0$、つまり $x^2>9$。原点からの距離が $3$ を超えるので、$x<-3$ または $x>3$ です。`,
    answer: m`$x<-3$ または $x>3$。`,
  },
  "m3-composition-domain-11-v1": {
    kind: "paper", prompt: m`$y=\sqrt{\dfrac{2}{x+2}}$ の定義域を求めなさい。`,
    hint: m`根号の中が $0$ になることはありますか。分母の符号を調べます。`,
    title: "分数が正になる条件を読む", reason: m`分子が $2$ なので分数は $0$ になりません。根号の中を正にするには分母も正である必要があり、$x+2>0$ より $x>-2$ です。`,
    answer: m`$x>-2$`,
  },
  "m3-composition-domain-15-v1": {
    kind: "paper", prompt: m`$y=\dfrac{\sqrt{4-x}}{x-2}$ の定義域を求めなさい。`,
    hint: m`根号の中と分母を別々に調べてから重ねます。`,
    title: "境界と除く点を区別する", reason: m`根号の中は $4-x\ge0$、分母は $x-2\ne0$ が必要です。したがって $x\le4$ の範囲から $x=2$ だけを除きます。`,
    answer: m`$x\le4$ かつ $x\ne2$。`,
  },
  // 逆関数を入力と出力から考える
  "m3-inverse-functions-6-v1": {
    kind: "paper", prompt: m`実数全体で $f(x)=(x-1)^2$ とします。逆関数を定められない理由を、具体的な入力の例で説明しなさい。`,
    hint: m`頂点の左右で、同じ出力になる二点を探します。`,
    title: "出力から一つの入力に戻れるか", reason: m`$f(0)=f(2)=1$。出力が $1$ でも、入力が $0$ と $2$ のどちらか決まりません。一つの入力に値を一つだけ返す逆関数は作れません。`,
    answer: m`異なる入力 $0,2$ が同じ $1$ に移るためです。`,
  },
  "m3-inverse-functions-9-v1": {
    kind: "paper", prompt: m`実数全体で $f(x)=3x$ とします。逆関数 $f^{-1}(x)$ と、値の逆数 $\dfrac1{f(x)}$ をそれぞれ求めなさい。`,
    hint: m`元の入力に戻す操作と、出力で $1$ を割る操作を分けます。`,
    title: "逆にする対象を比べる", reason: m`$3$ 倍した入力を元に戻すには $3$ で割るので $f^{-1}(x)=\dfrac{x}{3}$。一方、値の逆数は $x\ne0$ で $\dfrac1{f(x)}=\dfrac1{3x}$ です。`,
    answer: m`$f^{-1}(x)=\dfrac{x}{3}$、$\dfrac1{f(x)}=\dfrac1{3x}$（後者は $x\ne0$）。`,
  },
  "m3-inverse-functions-11-v1": {
    kind: "paper", prompt: m`逆関数をもつ関数 $f$ のグラフ上に点 $(-2,4)$ があります。逆関数のグラフ上の対応する点はどこですか。`,
    hint: m`元の出力を逆関数に入れたとき、何が返りますか。`,
    title: "入力と出力を入れ替える", reason: m`$f(-2)=4$ なので $f^{-1}(4)=-2$。逆関数のグラフ上の点は $(4,-2)$ です。`,
    answer: m`$(4,-2)$`,
  },
  // グラフから方程式と不等式を読む
  "m3-graph-equations-3-v1": {
    kind: "paper", prompt: m`$\sqrt{x}=4$ を、根号の条件を書いて解きなさい。`,
    hint: m`根号が定義される範囲と、右辺の符号を確認します。`,
    title: "非負どうしを二乗する", reason: m`根号の条件は $x\ge0$。両辺が $0$ 以上なので二乗して $x=16$。実際に $\sqrt{16}=4$ です。`,
    answer: m`$x=16$`,
  },
  "m3-graph-equations-4-v1": {
    kind: "paper", prompt: m`$\dfrac1{x+2}=2$ を、分母の条件を残して解きなさい。`,
    hint: m`両辺に分母を掛けるとき、除くべき値を先に書きます。`,
    title: "分母が0でない範囲で解く", reason: m`$x\ne-2$ なら $1=2(x+2)$ と同値です。解は $x=-\dfrac32$ で、除いた値と異なるので使えます。`,
    answer: m`$x=-\dfrac32$`,
  },
  // 第1章を振り返る
  "m3-functions-check-4-v1": {
    kind: "paper", prompt: m`$f(x)=x^2$（$x\ge0$）とします。逆関数の値 $f^{-1}(16)$ を求めなさい。`,
    hint: m`元の入力を探すとき、どちらの符号が条件に合いますか。`,
    title: "元の入力の範囲で選ぶ", reason: m`$x^2=16$ の解は $\pm4$。元の入力は $x\ge0$ なので、$f^{-1}(16)=4$ です。`,
    answer: m`$4$`,
  },
  // 一般項と部分和を区別する
  "m3-sequence-basics-3-v1": {
    kind: "paper", prompt: m`初項 $5$、公比 $-2$ の等比数列の一般項 $a_n$ を求めなさい。`,
    hint: m`初項から第 $n$ 項へ進む回数を数えます。`,
    title: "掛ける回数を指数にする", reason: m`初項から第 $n$ 項までは $n-1$ 回公比を掛けます。負号も含めて $-2$ が公比なので $a_n=5(-2)^{n-1}$ です。`,
    answer: m`$a_n=5(-2)^{n-1}$`,
  },
  // 収束と発散を読み分ける
  "m3-sequence-convergence-1-v1": {
    kind: "paper", prompt: m`すべての正の整数 $n$ で $a_n=-3$ です。$\lim_{n\to\infty}a_n$ を求めなさい。`,
    hint: m`番号をどれだけ大きくしても変わらないものは何ですか。`,
    title: "各項からの距離を見る", reason: m`すべての項が $-3$ なので、$-3$ との距離は常に $0$。極限は $-3$ です。`,
    answer: m`$-3$`,
  },
  "m3-sequence-convergence-6-v1": {
    kind: "paper", prompt: m`数列 $a_n=3n$ の $n\to\infty$ での振る舞いを答えなさい。`,
    hint: m`どれほど大きな値を決めても、それを超える項が続くか考えます。`,
    title: "上限なく大きくなる", reason: m`番号が一つ増すたびに $3$ ずつ増えます。どの値もやがて超え、その後も増え続けるので、$a_n\to+\infty$ です。`,
    answer: m`正の無限大に発散します。`,
  },
  "m3-sequence-convergence-9-v1": {
    kind: "paper", prompt: m`数列 $a_n=-\dfrac1n$ の項はすべて負です。極限が $0$ であることと矛盾しますか。理由も答えなさい。`,
    hint: m`ある値に等しくなることと、その値との距離が小さくなることを比べます。`,
    title: "極限の値を項がとる必要はない", reason: m`どの項も $0$ より小さいままですが、$0$ との距離は $\dfrac1n$ でいくらでも小さくなります。極限が $0$ でも矛盾しません。`,
    answer: m`矛盾しません。各項が0にならなくても、0との距離は0に近づきます。`,
  },
  // 根号の差を有理化する
  "m3-sequence-radical-limit-10-v1": {
    kind: "paper", prompt: m`正の整数 $n$ に対して、$\dfrac{\sqrt{n^2+3n}}n=\sqrt{n+3}$ は正しいですか。理由も答えなさい。`,
    hint: m`根号の外で $n$ で割るとき、根号の中では何で割る必要がありますか。`,
    title: "根号の中では二乗で割る", reason: m`$n>0$ なので $n=\sqrt{n^2}$。したがって $\dfrac{\sqrt{n^2+3n}}n=\sqrt{\dfrac{n^2+3n}{n^2}}=\sqrt{1+\dfrac3n}$ であり、示された等式は一般には誤りです。`,
    answer: m`誤りです。$\sqrt{1+\dfrac3n}$ です。`,
  },
  // 等比数列の大きさと符号を見る
  "m3-geometric-sequence-limit-12-v1": {
    kind: "paper", prompt: m`数列 $(2t)^n$ が収束する実数 $t$ の範囲を求めなさい。`,
    hint: m`底の絶対値が $1$ のとき、正負で振る舞いを比べます。`,
    title: "両端を別々に扱う", reason: m`$\lvert2t\rvert<1$ なら $0$ に、$2t=1$ なら $1$ に収束します。$2t=-1$ は符号が交互に変わり、$\lvert2t\rvert>1$ は絶対値が限りなく増えます。よって $-\dfrac12<t\le\dfrac12$ です。`,
    answer: m`$-\dfrac12<t\le\dfrac12$`,
  },
  // 値の範囲ではさむ
  "m3-sequence-squeeze-6-v1": {
    kind: "paper", prompt: m`$a_n=-2+\dfrac{\cos n}{n}$ の極限を求めなさい。`,
    hint: m`変動する部分がどれくらいの幅に収まるか調べます。`,
    title: "揺れの大きさを押さえる", reason: m`$\lvert\cos n\rvert\le1$ なので $0\le\lvert a_n+2\rvert\le\dfrac1n$ です。右端が $0$ に近づくので $a_n$ は $-2$ に収束します。`,
    answer: m`$-2$`,
  },
  "m3-sequence-squeeze-8-v1": {
    kind: "paper", prompt: m`すべての正の整数 $n$ で $6<a_n<10$ なら、数列 $\{a_n\}$ は必ず収束しますか。理由も述べなさい。`,
    hint: m`区間の両端は使えません。区間の内側で、値が揺れ続ける数列は作れますか。`,
    title: "両端を使わずに反例を作る",
    reason: m`例えば $a_n=8+(-1)^n$ は、$6$ と $10$ の間で $7$ と $9$ を交互に取ります。一つの値に近づかないので、必ず収束するとはいえません。`,
    answer: m`いいえ。例えば $a_n=8+(-1)^n$ は条件を満たしますが、収束しません。`,
  },
  // 無限級数を部分和で考える
  "m3-infinite-series-meaning-6-v1": {
    kind: "paper", prompt: m`$a_1=-3,\ a_2=1$、$n\ge3$ で $a_n=0$ です。「$a_n\to0$ なら級数の和は $0$」といえるか、この例の部分和を使って答えなさい。`,
    hint: m`最初の二つの項が、その後の部分和にどう残るかを見ます。`,
    title: "級数の和は部分和の極限", reason: m`第 $3$ 項からは $0$ なので項の極限は $0$ です。一方、$N\ge2$ では $S_N=-3+1=-2$。和は $-2$ であり、項の極限が $0$ でも和が $0$ とはいえません。`,
    answer: m`断定できません。項の極限は $0$ でも、この級数の和は $-2$ です。`,
  },
  "m3-infinite-series-meaning-7-v1": {
    kind: "paper", prompt: m`級数 $2-2+2-2+\cdots$ の部分和を調べ、収束するか答えなさい。`,
    hint: m`二項ずつまとめた和のほか、途中で止めた場合を考えます。`,
    title: "奇数個と偶数個で比べる", reason: m`二項で打ち消すので $S_{2n}=0$、一項手前の $S_{2n-1}=2$ です。部分和が一つの値に近づかないので、級数は収束しません。`,
    answer: m`奇数番目の部分和は $2$、偶数番目は $0$。収束しません。`,
  },
  "m3-infinite-series-meaning-8-v1": {
    kind: "paper", prompt: m`級数 $\sum_{n=1}^{\infty}a_n$ の和が $5$ です。$a_n$ の極限を、部分和 $S_n$ を使って説明しなさい。`,
    hint: m`連続する二つの部分和を引くと、どの項が残りますか。`,
    title: "同じ極限をもつ部分和の差", reason: m`$S_n\to5$ なら $S_{n-1}\to5$ でもあります。$n\ge2$ で $a_n=S_n-S_{n-1}$ なので、$a_n\to5-5=0$ です。`,
    answer: m`$a_n=S_n-S_{n-1}\to5-5=0$。`,
  },
  "m3-infinite-series-meaning-10-v1": {
    kind: "paper", prompt: m`$\sum_{k=9}^{16}\dfrac1k\ge\dfrac12$ となる理由を説明しなさい。`,
    hint: m`足す分数のうち一番小さい値と、足す個数を調べます。`,
    title: "最小の項で下から押さえる", reason: m`各項は $\dfrac1{16}$ 以上で、項数は $16-9+1=8$。したがって和は $8\cdot\dfrac1{16}=\dfrac12$ 以上です。`,
    answer: m`各項が $\dfrac1{16}$ 以上で、$8$ 項あるからです。`,
  },
  // 無限等比級数の条件を確かめる
  "m3-geometric-series-10-v1": {
    kind: "paper", prompt: m`初項が $-2$ の無限等比級数が収束する実数の公比 $r$ の範囲を求めなさい。`,
    hint: m`初項は $0$ ではありません。まず一般項が $0$ に近づく範囲を考えます。`,
    title: "部分和が一定の値に近づく範囲", reason: m`$\lvert r\rvert<1$ なら $r^n\to0$ で部分和 $-2\dfrac{1-r^n}{1-r}$ は収束します。$\lvert r\rvert\ge1$ では一般項が $0$ に近づきません。よって $-1<r<1$ です。`,
    answer: m`$-1<r<1$`,
  },
  // 部分和で消える項を見つける
  "m3-telescoping-series-7-v1": {
    kind: "paper", prompt: m`正の整数 $k$ に対して $\dfrac{3}{k(k+3)}=\dfrac1k-\dfrac1{k+3}$ は正しいですか。通分して確かめなさい。`,
    hint: m`分母が一致した後、分子にどんな数が残りますか。`,
    title: "ずれた分だけ分子に残る", reason: m`右辺を分母 $k(k+3)$ にそろえると分子は $(k+3)-k=3$ です。左辺の分子と一致するので、この等式は正しいです。`,
    answer: m`正しいです。通分すると分子が $3$ になります。`,
  },
  "m3-telescoping-series-10-v1": {
    kind: "paper", prompt: m`$\sum_{k=1}^{\infty}\left(\dfrac1{k+1}-\dfrac1{k+2}\right)$ で、第 $N$ 項までの部分和に最後に残る負の項は何ですか。`,
    hint: m`最後の括弧に $k=N$ と入れます。`,
    title: "次の項はまだ含まれない", reason: m`第 $N$ 項の負の部分は $-\dfrac1{N+2}$ です。これを消す正の部分は第 $N+1$ 項にあるので、部分和には $-\dfrac1{N+2}$ が残ります。`,
    answer: m`$-\dfrac1{N+2}$`,
  },
  // 漸化式から収束を確かめる
  "m3-recurrence-limit-10-v1": {
    kind: "paper", prompt: m`数列の収束を仮定して漸化式に極限を入れると $L=3$ になりました。もう収束するといえますか。残る確認を答えなさい。`,
    hint: m`「収束するなら」として得た式で、何が分かりましたか。`,
    title: "候補と収束を分ける", reason: m`まだいえません。$3$ は収束すると仮定したときの候補です。例えば $\lvert a_n-3\rvert$ が $0$ に近づくことを別に示せば、収束が確かめられます。`,
    answer: m`まだいえません。実際の項が $3$ に近づくことを示します。`,
  },
  // 数列と級数を自分で確かめる
  "m3-sequences-check-5-v1": {
    kind: "paper", prompt: m`$a_n=2n-1$ のとき、第 $4$ 項 $a_4$ と初項から第 $4$ 項までの和 $S_4$ を求めなさい。`,
    hint: m`$a_4$ は一つの項、$S_4$ は四つの項を足したものです。`,
    title: "項の位置と足す範囲を区別する", reason: m`$a_4=2\cdot4-1=7$。$S_4$ は初項から第 $4$ 項までを足すので $S_4=1+3+5+7=16$ です。`,
    answer: m`$a_4=7,\ S_4=16$`,
  },
  "m3-sequences-check-10-v1": {
    kind: "paper", prompt: m`$\lim_{n\to\infty}\dfrac{2-\sin n}{n}$ を求めなさい。`,
    hint: m`分子が入る範囲を、$n$ を使わない数で表します。`,
    title: "上下から同じ極限へ挟む", reason: m`$-1\le\sin n\le1$ より $\dfrac1n\le\dfrac{2-\sin n}{n}\le\dfrac3n$。両端がともに $0$ に収束するので、極限は $0$ です。`,
    answer: m`$0$`,
  },
  "m3-sequences-check-11-v1": {
    kind: "paper", prompt: m`ある級数の第 $N$ 部分和が $S_N=-1+\dfrac{3}{N+1}$ です。この級数の和を求めなさい。`,
    hint: m`級数の和は、何の極限で定義されますか。`,
    title: "部分和の行き先を見る", reason: m`級数の和は部分和 $S_N$ の極限です。$N$ が増えると $\dfrac{3}{N+1}$ は $0$ に近づくので、和は $-1$ です。`,
    answer: m`$-1$`,
  },
  "m3-sequences-check-15-v1": {
    kind: "paper", prompt: m`初項から第 $n$ 項までの和が $S_n=2n^2$ です。一般項 $a_n$ を求めなさい。`,
    hint: m`連続する二つの和に、共通して含まれる項を考えます。`,
    title: "差をとり、初項も調べる", reason: m`$n\ge2$ では $a_n=S_n-S_{n-1}=2n^2-2(n-1)^2=4n-2$。初項は $S_1=2$ で同じ式に合うので、$n\ge1$ で $a_n=4n-2$ です。`,
    answer: m`$a_n=4n-2$`,
  },
  "m3-sequences-check-20-v1": {
    kind: "paper", prompt: m`$\lvert a_n+3\rvert\le\dfrac5n$ を満たす数列 $a_n$ の極限を求めなさい。`,
    hint: m`絶対値を、ある数と第 $n$ 項との距離と見ます。`,
    title: "距離が0になる相手を読む", reason: m`$0\le\lvert a_n-(-3)\rvert\le\dfrac5n$ です。右端は $0$ に収束するので、$-3$ までの距離が $0$ に近づき、極限は $-3$ です。`,
    answer: m`$-3$`,
  },
  "m3-sequences-check-21-v1": {
    kind: "paper", prompt: m`$a_n=-2+\dfrac1n$ とします。級数 $\sum_{n=1}^{\infty}a_n$ は収束しますか。理由も答えなさい。`,
    hint: m`もし部分和が収束するなら、隣り合う部分和の差はどうなりますか。`,
    title: "項が0に近づくか調べる", reason: m`級数が収束すれば、部分和の差 $a_n=S_n-S_{n-1}$ は $0$ に近づきます。ここでは $a_n\to-2$ なので、級数は収束しません。`,
    answer: m`収束しません。一般項の極限が $-2$ です。`,
  },
  // 関数値と極限値
  "m3-limit-and-value-8-v1": {
    kind: "paper", prompt: m`$f(2)=-1$ なら、$\lim_{x\to2} f(x)$ は必ず $-1$ ですか。理由も答えなさい。`,
    hint: m`点の値を変えずに、その周りだけを別の値にできるか考えます。`,
    title: "近くの値は別に決められる", reason: m`例えば $f(2)=-1$、$x\ne2$ では $f(x)=3$ とします。$2$ に近づく途中では常に $3$ なので、極限は $3$。点の値だけでは決まりません。`,
    answer: m`決まりません。$x=2$ の近くでの値が必要です。`,
  },
  "m3-limit-and-value-9-v1": {
    kind: "paper", prompt: m`$\dfrac{(x-2)^2}{x-2}=x-2$ が元の分数の等式として成り立つ実数 $x$ の範囲はどこですか。`,
    hint: m`同じ因子を割る前に、元の分母を確認します。`,
    title: "約分の条件を残す", reason: m`$x=2$ では左辺の分母が $0$ です。右辺に値があっても左辺にはありません。$x\ne2$ なら $x-2$ で割れるので、この範囲でだけ成り立ちます。`,
    answer: m`$x\ne2$ に限ります。`,
  },
  // 左右から近づく極限
  "m3-one-sided-limits-2-v1": {
    kind: "paper", prompt: m`$x\to-1-0$ のとき、$x+1$ の符号は正と負のどちらですか。`,
    hint: m`近づいている途中の $x$ と $-1$ の大小を考えます。`,
    title: "左側での符号を読む", reason: m`左から近づくときは $x<-1$。両辺に $1$ を足すと $x+1<0$ なので、負です。`,
    answer: m`負です。`,
  },
  "m3-one-sided-limits-8-v1": {
    kind: "paper", prompt: m`$\dfrac2{(x-1)^2}$ の $x\to1$ のときの極限を調べなさい。`,
    hint: m`分母の符号は、左右で変わりますか。`,
    title: "両側で分母は正のまま", reason: m`$x\ne1$ では $(x-1)^2>0$。左右どちらからでも分母は正のまま $0$ に近づくので、商は $+\infty$ に発散します。`,
    answer: m`$+\infty$ に発散します。`,
  },
  "m3-one-sided-limits-10-v1": {
    kind: "paper", prompt: m`$x<1$ で $f(x)=x+2$、$x\ge1$ で $f(x)=2x$ とします。$\lim_{x\to1}f(x)$ は存在しますか。`,
    hint: m`左右どちらでどの式を使うかを先に決めます。`,
    title: "両側から近づく値を比べる", reason: m`左からは $x+2\to3$、右からは $2x\to2$ です。左右の極限が違うため、両側の極限は存在しません。`,
    answer: m`極限は存在しません。`,
  },
  // 代入で求まる極限
  "m3-direct-substitution-10-v1": {
    kind: "paper", prompt: m`$\lim_{x\to-2}\dfrac{3(x+2)}{x+2}$ は、分子が $0$ に近づくので $0$ としてよいですか。理由も答えなさい。`,
    hint: m`分母が近づく値と、約分できる範囲を調べます。`,
    title: "代入する前に分母も見る", reason: m`分母も $0$ に近づくため、分子だけでは判断できません。$x\ne-2$ で約分すると値は常に $3$。したがって極限は $3$ です。`,
    answer: m`いけません。極限は $3$ です。`,
  },
  // 因数分解と不定形
  "m3-factorization-limits-10-v1": {
    kind: "paper", prompt: m`$x\to1$ で $\dfrac00$ 型になり、極限が $-3$ になる分数式を一つ作り、理由を示しなさい。`,
    hint: m`$x\to1$ で $0$ に近づく式を分母に選びます。`,
    title: "約分した後に残す値を決める", reason: m`分母を $x-1$ とし、分子をその $-3$ 倍にします。$\dfrac{-3(x-1)}{x-1}$ は $x\to1$ で分子も分母も $0$ に近づきます。$x\ne1$ なら常に $-3$ なので、極限は $-3$ です。`,
    answer: m`例えば $\dfrac{-3(x-1)}{x-1}$。分子も分母も $0$ に近づき、$x\ne1$ では約分すると $-3$ です。`,
  },
  // 無限遠と式の主要項
  "m3-limits-at-infinity-1-v1": {
    kind: "paper", prompt: m`$\lim_{x\to-\infty}\dfrac3x$ を求めなさい。`,
    hint: m`分母の符号と、分数の絶対値を分けて考えます。`,
    title: "分母の大きさを追う", reason: m`$x$ は負で、その絶対値は限りなく大きくなります。$\dfrac3{\lvert x\rvert}$ は $0$ に近づくので、$\dfrac3x$ は負の側から $0$ に近づきます。`,
    answer: m`$0$`,
  },
  // 三角関数の基本極限
  "m3-trigonometric-limits-1-v1": {
    kind: "paper", prompt: m`角は弧度法で表します。$\lim_{t\to0-0}\dfrac{\sin t}{t}$ の値を答えなさい。`,
    hint: m`両側からの極限があるとき、左からの極限を考えます。`,
    title: "どちらから近づいても同じ", reason: m`弧度法の基本極限 $\lim_{t\to0}\dfrac{\sin t}{t}=1$ は両側から成り立ちます。したがって左から近づけた極限も $1$ です。`,
    answer: m`$1$`,
  },
  "m3-trigonometric-limits-8-v1": {
    kind: "paper", prompt: m`角は弧度法で表します。$\lim_{x\to0}\dfrac{\sin^3x}{x^3}$ を求めなさい。`,
    hint: m`分子と分母をまとめて一つの累乗にします。`,
    title: "基本極限の累乗にする", reason: m`$x\ne0$ で式は $\left(\dfrac{\sin x}x\right)^3$ です。括弧の中が $1$ に近づくので極限は $1^3=1$ です。`,
    answer: m`$1$`,
  },
  // 自然対数への入口
  "m3-e-and-natural-log-8-v1": {
    kind: "paper", prompt: m`自然対数の方程式 $\log x=-3$ を解きなさい。`,
    hint: m`自然対数が表すのは、$e$ を何乗すれば真数になるかです。`,
    title: "対数の定義に戻る", reason: m`自然対数の底は $e$ です。$\log x=-3$ は $x=e^{-3}$ と同じ意味です。$e^{-3}>0$ なので真数の条件も満たします。`,
    answer: m`$x=e^{-3}$`,
  },
  "m3-e-and-natural-log-9-v1": {
    kind: "paper", prompt: m`$a_n=(1+\frac1n)^n$ とし、第 $50$ 項までは $b_n=a_n$、その後は $b_n=2+(-1)^n$ とします。$b_n$ は収束しますか。最初の $50$ 項の値だけで $a_n$ の収束を証明できるかも説明しなさい。`,
    hint: m`第 $51$ 項以降を奇数番目と偶数番目に分けます。`,
    title: "続きの項を比べる", reason: m`第 $51$ 項以降、$b_n$ は $1$ と $3$ を交互にとり、収束しません。最初の $50$ 項だけでは $a_n$ と $b_n$ を区別できないので、$a_n$ の収束は証明できません。`,
    answer: m`$b_n$ は $1$ と $3$ を交互にとるので収束しません。第 $50$ 項までは同じなので、その値だけでは $a_n$ の収束を証明できません。`,
  },
  "m3-e-and-natural-log-10-v1": {
    kind: "paper", prompt: m`$\log(-1)$ は実数の自然対数として定義されますか。理由も答えなさい。`,
    hint: m`$e$ の実数乗で $-1$ を作れるでしょうか。`,
    title: "指数関数の値域を使う", reason: m`どの実数 $x$ でも $e^x>0$ なので、$e^x=-1$ となる実数はありません。したがって実数の自然対数として定義されません。`,
    answer: m`定義されません。$e^x$ は常に正だからです。`,
  },
  "m3-e-and-natural-log-12-v1": {
    kind: "paper", prompt: m`$\log$ は自然対数です。$e^{\log 7}$ と $\log(e^{-3})$ をそれぞれ求めなさい。`,
    hint: m`一方は正の数に、もう一方は指数に戻ります。`,
    title: "互いに逆の操作を使う", reason: m`$7>0$ なので $e^{\log 7}=7$ です。$\log(e^{-3})$ は $e$ を $e^{-3}$ にする指数を尋ねているので $-3$ です。`,
    answer: m`$7,-3$`,
  },
  // 指数・対数の基本極限
  "m3-exponential-log-limits-2-v1": {
    kind: "paper", prompt: m`$\log$ は自然対数です。$\lim_{t\to0-0}\dfrac{\log(1+t)}{t}$ の値を求めなさい。`,
    hint: m`左からでも $0$ に十分近ければ、真数は正でしょうか。`,
    title: "両側で成り立つ基本極限", reason: m`$-1<t<0$ では $1+t>0$ です。$\dfrac{\log(1+t)}t$ は $t\to0$ で $1$ に近づくので、左からの極限も $1$ です。`,
    answer: m`$1$`,
  },
  "m3-exponential-log-limits-9-v1": {
    kind: "paper", prompt: m`$\log$ は自然対数です。$\lim_{x\to-1}e^x$ と $\lim_{x\to e}\log x$ を求めなさい。`,
    hint: m`それぞれの関数が連続である範囲を確認します。`,
    title: "連続な点では関数値を使う", reason: m`指数関数はすべての実数で、自然対数は $x>0$ で連続です。よって順に $e^{-1}=\dfrac1e$、$\log e=1$ です。`,
    answer: m`順に $\dfrac1e,\ 1$。`,
  },
  "m3-exponential-log-limits-10-v1": {
    kind: "paper", prompt: m`$\lim_{x\to0}\dfrac{3^x-1}{x}$ を求めなさい。$\log$ は自然対数です。`,
    hint: m`底を $e$ に直すと指数は何になりますか。`,
    title: "指数と分母をそろえる", reason: m`$3^x=e^{x\log3}$ です。$u=x\log3$ と置くと $u\to0$。式は $\dfrac{e^u-1}u\log3$ になり、前の因子は $1$ に近づくので極限は $\log3$ です。`,
    answer: m`$\log 3$`,
  },
  // 連続性と点のつながり
  "m3-continuity-5-v1": {
    kind: "paper", prompt: m`$x\ge-9,\ x\ne0$ で $f(x)=\dfrac{\sqrt{9+x}-3}{x}$ です。$0$ で連続になるように $f(0)$ を決めなさい。`,
    hint: m`連続にするために必要なのは、$0$ に近づく途中での値です。分子を有理化します。`,
    title: "有理化して穴を埋める", reason: m`$\sqrt{9+x}+3$ を分子と分母に掛け、$x\ne0$ で $x$ を約分すると $f(x)=\dfrac1{\sqrt{9+x}+3}$。極限に合わせて $f(0)=\dfrac16$ とします。`,
    answer: m`$f(0)=\dfrac16$`,
  },
  "m3-continuity-6-v1": {
    kind: "paper", prompt: m`$x<-1$ では $f(x)=2$、$x>-1$ では $f(x)=-2$ です。$f(-1)$ の値だけを決めて $-1$ で連続にできますか。`,
    hint: m`点の値を決める前に、左右から近づく先を比べます。`,
    title: "左右のずれは一点では直せない", reason: m`左極限は $2$、右極限は $-2$ です。両方に等しい値がないので、$f(-1)$ をどう選んでも連続にはできません。`,
    answer: m`できません。左右の極限が異なります。`,
  },
  "m3-continuity-7-v1": {
    kind: "paper", prompt: m`弧度法で、$x\ne0$ のとき $f(x)=\dfrac{\sin(2x)}x$ とします。$0$ で連続になるように $f(0)$ を決めなさい。`,
    hint: m`正弦の中の角と分母をそろえ、$0$ に近づく先を求めます。`,
    title: "基本極限に合わせて値を補う", reason: m`$x\ne0$ で $f(x)=2\dfrac{\sin(2x)}{2x}$。$2x\to0$ で分数は $1$ に近づきます。極限と関数値を一致させるには $f(0)=2$ とします。`,
    answer: m`$f(0)=2$`,
  },
  "m3-continuity-9-v1": {
    kind: "paper", prompt: m`$x\ne1$ で $f(x)=\dfrac{2x-2}{x-1}$、$f(1)=5$ とします。$1$ で連続にするために、どの関数値をいくつに直せばよいですか。`,
    hint: m`$x\ne1$ の式を整理し、近づく値と設定された値を比べます。`,
    title: "周りの高さに点を合わせる", reason: m`$x\ne1$ なら $f(x)=\dfrac{2(x-1)}{x-1}=2$。$x\to1$ の極限は $2$ なので、$f(1)$ を $5$ から $2$ に直します。`,
    answer: m`$f(1)$ を $2$ に直します。`,
  },
  "m3-continuity-10-v1": {
    kind: "paper", prompt: m`$f(x)=\sqrt{3-x}$ は定義域 $x\le3$ の端 $x=3$ で連続ですか。理由も答えなさい。`,
    hint: m`定義域にとどまったまま $3$ に近づけるのはどちら側ですか。`,
    title: "右端には左から近づく", reason: m`定義域内では左からだけ近づけます。$x\to3-0$ で $3-x\to0$ なので $\sqrt{3-x}\to0=f(3)$。したがって連続です。`,
    answer: m`連続です。定義域内からの極限と関数値はともに $0$ です。`,
  },
  // 関数の極限・章末確認
  "m3-function-limits-check-4-v1": {
    kind: "paper", prompt: m`$\lim_{u\to0+0}\dfrac{e^u-1}{u}$ の値を求めなさい。`,
    hint: m`この分子と分母で成り立つ、両側の基本極限を思い出します。`,
    title: "右からも同じ値に近づく", reason: m`$\lim_{u\to0}\dfrac{e^u-1}{u}=1$ が成り立ちます。左右とも同じ値に近づくので、右極限も $1$ です。`,
    answer: m`$1$`,
  },
  "m3-function-limits-check-5-v1": {
    kind: "paper", prompt: m`$f(x)=\dfrac{x^2-4}{x+2}$ の $f(-2)$ と $x\to-2$ のときの極限を求めなさい。`,
    hint: m`その点での式と、その点以外で等しい式を分けます。`,
    title: "約分できる範囲を確かめる", reason: m`$x=-2$ では分母が $0$ なので $f(-2)$ は未定義です。$x\ne-2$ なら $f(x)=x-2$ なので、近づく先は $-2-2=-4$ です。`,
    answer: m`$f(-2)$ は未定義、極限は $-4$。`,
  },
  "m3-function-limits-check-6-v1": {
    kind: "paper", prompt: m`$\dfrac{\lvert x+2\rvert}{x+2}$ は $x\to-2$ で極限をもちますか。`,
    hint: m`$x+2$ が負の側と正の側で、絶対値を外します。`,
    title: "左右で符号を比べる", reason: m`$x<-2$ では $\lvert x+2\rvert=-(x+2)$ なので値は $-1$。$x>-2$ では値は $1$ です。左右の極限が違うので極限はありません。`,
    answer: m`ありません。左は $-1$、右は $1$。`,
  },
  "m3-function-limits-check-9-v1": {
    kind: "paper", prompt: m`$\lim_{x\to0}\dfrac{\sqrt{16+x}-4}{x}$ を求めなさい。`,
    hint: m`根号の差を、平方の差に変える組を考えます。`,
    title: "差の因数を消してから近づける", reason: m`分母と分子に $\sqrt{16+x}+4$ を掛けると分子は $(16+x)-16=x$ です。$x\ne0$ では $\dfrac1{\sqrt{16+x}+4}$ に等しいので、極限は $\dfrac18$ です。`,
    answer: m`$\dfrac18$`,
  },
  "m3-function-limits-check-10-v1": {
    kind: "paper", prompt: m`$\lim_{x\to-\infty}\dfrac{\sqrt{9x^2+4}}{x}$ を求めなさい。`,
    hint: m`根号の外に出すとき、$\sqrt{x^2}$ の符号に注意します。`,
    title: "根号から絶対値を取り出す", reason: m`分子は $\lvert x\rvert\sqrt{9+\dfrac4{x^2}}$ です。$x<0$ では $\dfrac{\lvert x\rvert}{x}=-1$ なので、極限は $-\sqrt9=-3$ です。`,
    answer: m`$-3$`,
  },
  "m3-function-limits-check-12-v1": {
    kind: "paper", prompt: m`$\log$ は自然対数です。$\log(e^{-4})$ と $e^{\log 3}$ を求めなさい。`,
    hint: m`自然対数は底 $e$ の指数を読み取る操作です。`,
    title: "先に働いた関数を戻す", reason: m`$e^{-4}$ は正で、その指数は $-4$ なので $\log(e^{-4})=-4$。また $\log 3$ は $e$ を何乗すれば $3$ かを表すので $e^{\log 3}=3$ です。`,
    answer: m`順に $-4,\ 3$。`,
  },
  "m3-function-limits-check-13-v1": {
    kind: "paper", prompt: m`$\lim_{x\to0}\dfrac{\log(1-3x)}{2x}$ を求めなさい。$\log$ は自然対数です。`,
    hint: m`真数が $1$ からどれだけ変わったかを分母にそろえます。`,
    title: "変化量の比を外に残す", reason: m`$t=-3x$ とすると $t\to0$ で、$0$ の近くでは $1+t>0$。式は $-\dfrac32\cdot\dfrac{\log(1+t)}t$ となります。分数が $1$ に近づくので極限は $-\dfrac32$ です。`,
    answer: m`$-\dfrac32$`,
  },
  "m3-function-limits-check-14-v1": {
    kind: "paper", prompt: m`$x\ne-3$ のとき $f(x)=\dfrac{x^2-9}{x+3}$ です。$-3$ で連続になるように $f(-3)$ を決めなさい。`,
    hint: m`分母と同じ因子を分子から取り出し、$-3$ の近くでの式を求めます。`,
    title: "約分後の極限を関数値にする", reason: m`$x\ne-3$ で $f(x)=\dfrac{(x-3)(x+3)}{x+3}=x-3$。$x\to-3$ の極限が $-6$ なので $f(-3)=-6$ とします。`,
    answer: m`$f(-3)=-6$`,
  },
  "m3-function-limits-check-16-v1": {
    kind: "paper", prompt: m`$x\ne1$ では $f(x)=3x-4$、$x=1$ では $f(1)=4$ です。$f(1)$ と $\lim_{x\to1}f(x)$ をそれぞれ答えなさい。`,
    hint: m`ちょうど $1$ のときと、$1$ に近づくときでは使う式が違います。`,
    title: "点の値と近くの値を分ける", reason: m`定義より $f(1)=4$ です。$1$ に近づく途中では $3x-4$ を使うので、極限は $3\cdot1-4=-1$ です。`,
    answer: m`$f(1)=4$、極限は $-1$。`,
  },
  "m3-function-limits-check-17-v1": {
    kind: "paper", prompt: m`$\dfrac{1}{x+1}$ の $x\to-1+0$ のときの極限を調べなさい。`,
    hint: m`指定された側では分母が正か負かを調べます。`,
    title: "近づく側と発散の符号", reason: m`$x>-1$ なので $x+1$ は正のまま $0$ に近づきます。逆数は正の向きにいくらでも大きくなるので、極限は $+\infty$ です。`,
    answer: m`$+\infty$`,
  },
  "m3-function-limits-check-20-v1": {
    kind: "paper", prompt: m`$\lim_{x\to0}\dfrac{\frac1{4+x}-\frac14}{x}$ を求めなさい。`,
    hint: m`上の二つの分数を通分し、差の分子が何になるかを見ます。`,
    title: "先に分数の差をまとめる", reason: m`上の差は分子が $4-(4+x)=-x$ なので $\dfrac{-x}{4(4+x)}$。$x\ne0$ で全体は $-\dfrac1{4(4+x)}$ です。したがって極限は $-\dfrac1{16}$ です。`,
    answer: m`$-\dfrac1{16}$`,
  },
  "m3-function-limits-check-21-v1": {
    kind: "paper", prompt: m`$\lim_{x\to-\infty}\dfrac{-3x^2+2x}{2x^2+5}$ を求めなさい。`,
    hint: m`分母の最高次の項に合わせ、分子と分母を同じ式で割ります。`,
    title: "定数と0に近づく項を分ける", reason: m`$x^2$ で上下を割ると $\dfrac{-3+\frac2x}{2+\frac5{x^2}}$ です。$\dfrac2x,\dfrac5{x^2}$ は $0$ に近づくので、極限は $-\dfrac32$ です。`,
    answer: m`$-\dfrac32$`,
  },
  "m3-function-limits-check-23-v1": {
    kind: "paper", prompt: m`$\lim_{n\to\infty}\left\{\left(1+\dfrac1n\right)^n-3\right\}$ を求めなさい。`,
    hint: m`定数を引く前の部分に、基本の極限を見つけます。`,
    title: "収束する部分をまとめる", reason: m`$\left(1+\dfrac1n\right)^n$ は $e$ に収束します。どの項からも $3$ を引くので、極限は $e-3$ です。`,
    answer: m`$e-3$`,
  },
  "m3-function-limits-check-24-v1": {
    kind: "paper", prompt: m`$\lim_{x\to0}\dfrac{e^{-3x}-1}{x}$ を求めなさい。`,
    hint: m`指数を分母にそろえたとき、係数として何が残りますか。`,
    title: "指数と同じ形にそろえる", reason: m`$u=-3x$ とすると式は $-3\dfrac{e^u-1}{u}$ です。$u\to0$ で分数は $1$ に近づくため、極限は $-3$ です。`,
    answer: m`$-3$`,
  },
  "m3-function-limits-check-25-v1": {
    kind: "paper", prompt: m`$x<1$ では $f(x)=x+1$、$x\ge1$ では $f(x)=3x$ です。$x=1$ で連続ですか。理由も答えなさい。`,
    hint: m`左右の極限と $f(1)$ を、該当する式で別々に求めます。`,
    title: "左右の極限と関数値を比べる", reason: m`左からは $x+1\to2$。右からは $3x\to3$ で、$f(1)=3$ です。左極限が他と一致しないため、$1$ では連続ではありません。`,
    answer: m`連続ではありません。左極限は $2$、右極限と関数値は $3$ です。`,
  },
  // 微分係数と導関数
  "m3-derivative-meaning-practice-3-v1": {
    kind: "paper", prompt: m`$f'(x)=2x^2$ のとき、$f'(-3)$ を求めなさい。`,
    hint: m`すでに導関数が与えられています。`,
    title: "指定された点の傾きを読む", reason: m`導関数に $x=-3$ を入れればよいので、$f'(-3)=2(-3)^2=18$ です。`,
    answer: m`$18$`,
  },
  "m3-derivative-meaning-practice-6-v1": {
    kind: "paper", prompt: m`$f'(1)=3$ だけから $f(1)$ の値は決まりますか。理由も答えなさい。`,
    hint: m`グラフを上下に動かすと、接線の傾きは変わりますか。`,
    title: "傾きが同じ二つの例を作る", reason: m`決まりません。$f(x)=3x$ と $f(x)=3x+2$ はどちらも $f'(1)=3$ ですが、$f(1)$ はそれぞれ $3$ と $5$ です。`,
    answer: m`決まりません。傾きが同じでも高さは変えられます。`,
  },
  // 差商から導く微分
  "m3-derivative-definition-practice-4-v1": {
    kind: "paper", prompt: m`$f(x)=x^2+3$ の $f'(-1)$ を微分係数の定義から求めなさい。`,
    hint: m`$f(-1+h)-f(-1)$ を先に計算します。`,
    title: "差商を作ってから極限をとる", reason: m`$f(-1+h)-f(-1)=-2h+h^2$ です。$h\ne0$ でこれを $h$ で割ると $-2+h$。$h\to0$ の極限より $f'(-1)=-2$ です。`,
    answer: m`$f'(-1)=-2$`,
  },
  // 連続性と微分可能性
  "m3-differentiability-practice-4-v1": {
    kind: "paper", prompt: m`$x\ne2$ のとき $f(x)=x+1$、$f(2)=0$ とします。$x=2$ で微分できますか。理由も答えなさい。`,
    hint: m`差商を計算する前に、微分できる関数が必ず満たす性質を考えます。`,
    title: "その点で連続かを先に見る", reason: m`$x\to2$ で $f(x)\to3$ ですが $f(2)=0$ です。微分可能ならその点で連続なので、不連続な $x=2$ では微分できません。`,
    answer: m`微分できません。`,
  },
  "m3-differentiability-practice-6-v1": {
    kind: "paper", prompt: m`$f(x)=\lvert x-2\rvert^2$ のとき、$f'(2)$ を求めなさい。`,
    hint: m`絶対値を二乗すると、符号の違いは残りますか。`,
    title: "二乗で符号の違いが消える", reason: m`実数の絶対値の二乗は元の数の二乗と同じなので、$f(x)=(x-2)^2=x^2-4x+4$。よって $f'(x)=2x-4$ から $f'(2)=0$ です。`,
    answer: m`$f'(2)=0$`,
  },
  // 累乗の微分
  "m3-power-derivatives-practice-1-v1": {
    kind: "paper", prompt: m`$y=x^4+3x-5$ を微分しなさい。`,
    hint: m`定数項の変化率を考えます。`,
    title: "項ごとに微分する", reason: m`定数 $-5$ の微分は $0$。$y'=4x^3+3\cdot1-0=4x^3+3$ です。`,
    answer: m`$y'=4x^3+3$。`,
  },
  "m3-trigonometric-derivatives-practice-10-v1": {
    kind: "paper", prompt: m`$(3\cos x)'=3\sin x$ を正しく直しなさい。`,
    hint: m`余弦の導関数の符号に注目します。`,
    title: "余弦の微分に係数を掛ける", reason: m`$(\cos x)'=-\sin x$ です。係数 $3$ を残して、$(3\cos x)'=-3\sin x$。`,
    answer: m`$(3\cos x)'=-3\sin x$。`,
  },
  "m3-exponential-log-derivatives-practice-5-v1": {
    kind: "paper", prompt: m`$y=\log x+4x$ を微分しなさい。`,
    hint: m`真数の条件を確認し、対数と一次式を分けて微分します。`,
    title: "真数の条件を保つ", reason: m`$x>0$ で $(\log x)'=\frac1x$。一次式の微分と合わせると $y'=\frac1x+4$ です。`,
    answer: m`$y'=\dfrac1x+4$（$x>0$）。`,
  },
  "m3-product-derivative-practice-9-v1": {
    kind: "paper", prompt: m`$((x^2+1)e^x)'=2xe^x$ は正しいですか。誤りなら直しなさい。`,
    hint: m`どちらの因子を微分した項が抜けていますか。`,
    title: "積の微分のもう一項", reason: m`右の $e^x$ を微分した項が抜けています。正しくは $2xe^x+(x^2+1)e^x$ です。`,
    answer: m`誤り。$((x^2+1)e^x)'=2xe^x+(x^2+1)e^x$。`,
  },
  "m3-quotient-derivative-guided-2-v1": {
    kind: "paper", prompt: m`$y=\dfrac1{\sin x}$ を商の公式で微分しなさい。`,
    hint: m`分子が定数なら、その微分は何ですか。`,
    title: "分母を微分した項を引く", reason: m`$\sin x\ne0$ が必要です。分子の微分は $0$ なので、$y'=\frac{0\cdot\sin x-1\cdot\cos x}{\sin^2x}=-\frac{\cos x}{\sin^2x}$ です。`,
    answer: m`$y'=-\dfrac{\cos x}{\sin^2x}$（$\sin x\ne0$）。`,
  },
  "m3-quotient-derivative-practice-7-v1": {
    kind: "paper", prompt: m`$y=\dfrac{x}{x^2+4}$ を微分しなさい。`,
    hint: m`分母が $0$ になるか確かめ、商の公式を使います。`,
    title: "分母を微分した項を引く", reason: m`$x^2+4$ は常に正です。$y'=\frac{1\cdot(x^2+4)-x\cdot2x}{(x^2+4)^2}=\frac{4-x^2}{(x^2+4)^2}$。`,
    answer: m`$y'=\dfrac{4-x^2}{(x^2+4)^2}$。`,
  },
  "m3-simplify-before-derivative-practice-2-v1": {
    kind: "paper", prompt: m`$y=\dfrac{x^3}{\sqrt{x}}$ を累乗に直して微分しなさい。`,
    hint: m`分母の根号を $x$ の累乗で表し、指数を引きます。`,
    title: "分母の指数を引く", reason: m`分母の根号が正になる条件は $x>0$。$y=x^{3-\frac12}=x^{\frac52}$ より $y'=\frac52x^{\frac32}$。`,
    answer: m`$y'=\dfrac52x^{\frac32}$（$x>0$）。`,
  },
  "m3-second-derivative-guided-2-v1": {
    kind: "paper", prompt: m`$y=(x-3)e^x$ の第二次導関数を求めなさい。`,
    hint: m`一度微分した後も、$e^x$ をくくると積の形です。`,
    title: "積の微分を二度使う", reason: m`$y'=e^x+(x-3)e^x=(x-2)e^x$。もう一度積の微分で、$y''=e^x+(x-2)e^x=(x-1)e^x$ です。`,
    answer: m`$y''=(x-1)e^x$。`,
  },
  "m3-second-derivative-practice-3-v1": {
    kind: "paper", prompt: m`$y=2\log x$ の第二次導関数を求めなさい。`,
    hint: m`一度目に現れる分数を、負の指数で表します。`,
    title: "一度目の導関数を累乗に直す", reason: m`$x>0$ で $y'=\frac2x=2x^{-1}$。もう一度微分すると $y''=-2x^{-2}=-\frac{2}{x^2}$。`,
    answer: m`$y''=-\dfrac2{x^2}$（$x>0$）。`,
  },
  "m3-second-derivative-practice-4-v1": {
    kind: "paper", prompt: m`$y=\dfrac3x$ の第二次導関数を求めなさい。`,
    hint: m`負の指数から、微分するたびに $1$ を引きます。`,
    title: "二つの負号を追う", reason: m`$x\ne0$ で $y=3x^{-1}$。$y'=-3x^{-2}$ なので、$y''=(-3)(-2)x^{-3}=\frac6{x^3}$ です。`,
    answer: m`$y''=\dfrac6{x^3}$（$x\ne0$）。`,
  },
  "m3-choose-derivative-practice-1-v1": {
    kind: "paper", prompt: m`$y=x\log(2x+1)$ を微分しなさい。`,
    hint: m`全体は積です。対数を微分するときは、真数の変化率に注目します。`,
    title: "積の中の対数を微分する", reason: m`真数条件は $2x+1>0$。積の微分で、$y'=\log(2x+1)+x\cdot\frac2{2x+1}=\log(2x+1)+\frac{2x}{2x+1}$（$x>-\frac12$）。`,
    answer: m`$y'=\log(2x+1)+\dfrac{2x}{2x+1}$（$x>-\frac12$）。`,
  },
  "m3-choose-derivative-practice-5-v1": {
    kind: "paper", prompt: m`$y=\dfrac{x}{\sqrt{x^2+2}}$ を微分しなさい。`,
    hint: m`分母が正かを確かめ、分母の微分には連鎖律を使います。`,
    title: "商と合成を使う", reason: m`分母 $v=\sqrt{x^2+2}$ は常に正で、$v'=\frac{x}{v}$。商の微分で、$y'=\frac{v-xv'}{v^2}=\frac{v^2-x^2}{v^3}=\frac{2}{(x^2+2)^{\frac32}}$。`,
    answer: m`$y'=\dfrac2{(x^2+2)^{\frac32}}$。`,
  },
  "m3-choose-derivative-practice-4-v1": {
    kind: "paper", prompt: m`$y=\log\left(\dfrac1{x-1}\right)$ を微分しなさい。`,
    hint: m`真数が正になる範囲で、逆数の対数を書き換えます。`,
    title: "逆数の対数を直す", reason: m`$\frac1{x-1}>0$ より $x>1$。この範囲で $y=-\log(x-1)$ なので、$y'=-\frac1{x-1}$。`,
    answer: m`$y'=-\dfrac1{x-1}$（$x>1$）。`,
  },
  "m3-choose-derivative-practice-7-v1": {
    kind: "paper", prompt: m`$-\frac{\pi}{2}<x<\frac{\pi}{2}$ で $y=\log(\cos x)$ を微分しなさい。`,
    hint: m`真数を一つの関数と見て、その変化率を求めます。`,
    title: "真数の微分を真数で割る", reason: m`この範囲で $\cos x>0$。真数の微分は $-\sin x$ なので、$y'=-\frac{\sin x}{\cos x}=-\tan x$。`,
    answer: m`$y'=-\tan x$（$-\frac{\pi}{2}<x<\frac{\pi}{2}$）。`,
  },
  "m3-choose-derivative-practice-8-v1": {
    kind: "paper", prompt: m`$y=\dfrac{(x^2-2)^2}{x}$ を微分しなさい。`,
    hint: m`分子の二乗を展開して、各項を分母の $x$ で割ります。`,
    first: {title:"各項を割る",text:m`$x\ne0$ で、分子の定数項 $4$ は、割ると $4x^{-1}$ になります。`,
      tex:m`y=\dfrac{x^4-4x^2+4}{x}=x^3-4x+4x^{-1}`},
    title: "項ごとに微分する", reason: m`$(4x^{-1})'=-4x^{-2}$ なので、$y'=3x^2-4-\dfrac4{x^2}$（$x\ne0$）です。`,
    answer: m`$y'=3x^2-4-\dfrac4{x^2}$（$x\ne0$）。`,
  },
  "m3-choose-derivative-practice-9-v1": {
    kind: "paper", prompt: m`$y=e^{\sin x-2}$ を微分しなさい。`,
    hint: m`指数に入っている式を一つの関数として見ます。`,
    title: "指数の変化率を掛ける", reason: m`指数 $\sin x-2$ の微分は $\cos x$ なので、$y'=e^{\sin x-2}\cos x$ です。`,
    answer: m`$y'=e^{\sin x-2}\cos x$。`,
  },
  "m3-choose-derivative-practice-10-v1": {
    kind: "paper", prompt: m`$y=(\log x)^3$ を微分しなさい。`,
    hint: m`対数を取る操作と三乗する操作のうち、最後の操作はどちらですか。`,
    title: "三乗の中に対数を残す", reason: m`$x>0$ で、三乗の微分に $\log x$ の微分を掛けます。$y'=3(\log x)^2\cdot\frac1x=\frac{3(\log x)^2}x$。`,
    answer: m`$y'=\dfrac{3(\log x)^2}{x}$（$x>0$）。`,
  },
  "m3-choose-derivative-review-3-v1": {
    kind: "paper", prompt: m`$y=\log(4-x)$ を微分しなさい。`,
    hint: m`真数が正になる条件と、真数の変化率を調べます。`,
    title: "真数の条件を保つ", reason: m`$4-x>0$ より $x<4$。真数の変化率は $-1$ なので、$y'=-\frac1{4-x}$。`,
    answer: m`$y'=-\dfrac1{4-x}$（$x<4$）。`,
  },
  "m3-power-derivatives-practice-10-v1": {
    kind: "paper", prompt: m`$y=2\sqrt{x}$ の定義域と、有限な通常の導関数をもつ範囲を求めなさい。端での理由も答えなさい。`,
    hint: m`根号の中が $0$ になる端で、右からの差商を調べます。`,
    title: "端でも差商が有限か調べる", reason: m`定義域は $x\ge0$。$x>0$ では導関数は $\dfrac1{\sqrt{x}}$ です。$x=0$ での右の差商は $\dfrac{2\sqrt h}{h}=\dfrac2{\sqrt h}$ で、$h\to+0$ で発散します。よって微分できるのは $x>0$ です。`,
    answer: m`定義域は $x\ge0$、微分できるのは $x>0$。`,
  },
  // 三角関数の微分
  "m3-trigonometric-derivatives-guided-2-v1": {
    kind: "paper", prompt: m`弧度法で $f(x)=3\tan x$ とします。$f'\left(\dfrac{\pi}4\right)$ を求めなさい。`,
    hint: m`指定された角の余弦を、正接の導関数で使います。`,
    title: "分母の余弦を二乗する", reason: m`$\cos x\ne0$ で $f'(x)=\dfrac3{\cos^2 x}$。$\cos\dfrac\pi4=\dfrac{\sqrt2}2$ なので、$f'\left(\dfrac\pi4\right)=3\div\dfrac12=6$ です。`,
    answer: m`$f'\left(\dfrac{\pi}4\right)=6$`,
  },
  "m3-trigonometric-derivatives-practice-9-v1": {
    kind: "paper", prompt: m`弧度法で $f(x)=2\tan x$ とします。$f'\left(-\dfrac{\pi}2\right)$ を求められますか。理由も答えなさい。`,
    hint: m`正接を正弦と余弦の商で表して、分母を調べます。`,
    title: "微分する前に元の式を見る", reason: m`$\tan x=\dfrac{\sin x}{\cos x}$ で $\cos\left(-\dfrac\pi2\right)=0$。元の関数に値がないので、その点の微分係数も求められません。`,
    answer: m`求められません。$x=-\dfrac\pi2$ で関数が定義されません。`,
  },
  // 指数・対数関数の微分
  "m3-exponential-log-derivatives-practice-7-v1": {
    kind: "paper", prompt: m`$f(x)=e^x$ のとき $f'(2)$ を求めなさい。`,
    hint: m`微分してから、指定された値を代入します。`,
    title: "導関数に代入する", reason: m`$e^x$ の導関数は $e^x$ 自身です。したがって $f'(2)=e^2$ です。`,
    answer: m`$e^2$`,
  },
  "m3-exponential-log-derivatives-practice-9-v1": {
    kind: "paper", prompt: m`$f(x)=\log x$ は実数の自然対数です。$f'(x)=\dfrac1x$ に $x=-2$ を入れ、$f'(-2)=-\dfrac12$ としてよいですか。`,
    hint: m`公式を使う前に元の関数の定義域を確かめます。`,
    title: "導関数にも定義域がある", reason: m`いけません。$\log x$ の定義域は $x>0$ です。$x=-2$ では $f(-2)$ 自体が定義されず、そこでの微分係数も存在しません。`,
    answer: m`いえません。元の関数が $-2$ で未定義です。`,
  },
  // 商の微分
  "m3-quotient-derivative-practice-9-v1": {
    kind: "paper", prompt: m`$f(x)=\dfrac{x}{x+1}$ のとき、$f'(2)$ を求めなさい。`,
    hint: m`関数値を先に求めず、商の微分で導関数を作ります。`,
    title: "商を微分してから値を入れる", reason: m`$x\ne-1$ で $f'(x)=\dfrac{(x+1)-x}{(x+1)^2}=\dfrac1{(x+1)^2}$ です。$x=2$ を入れると $f'(2)=\dfrac19$ です。`,
    answer: m`$\dfrac19$`,
  },
  "m3-quotient-derivative-practice-10-v1": {
    kind: "paper", prompt: m`$u=x,\ v=x+2$ とします。$\left(\dfrac uv\right)'=\dfrac{u'}{v'}$ は正しいですか。両辺を計算して確かめなさい。`,
    hint: m`商を一つの関数として微分した結果を、別々に微分した商と比べます。`,
    title: "両辺の値を比べる", reason: m`$x\ne-2$ で左辺は $\dfrac{(x+2)-x}{(x+2)^2}=\dfrac2{(x+2)^2}$、右辺は $1$ です。例えば $x=0$ で左辺は $\dfrac12$。値が異なるので公式としては正しくありません。`,
    answer: m`正しくありません。導関数は $\dfrac2{(x+2)^2}$ です。`,
  },
  // 合成関数の微分
  "m3-chain-rule-practice-6-v1": {
    kind: "paper", prompt: m`$y=\sqrt{2x^2+3}$ を微分しなさい。`,
    hint: m`根号の中はいつ正になりますか。`,
    title: "根号の中を一つの式と見る", reason: m`$u=2x^2+3$ は常に正です。平方根の微分に $u'=4x$ を掛けると、$y'=\frac{1}{2\sqrt{2x^2+3}}\cdot4x=\frac{2x}{\sqrt{2x^2+3}}$。`,
    answer: m`$y'=\dfrac{2x}{\sqrt{2x^2+3}}$。`,
  },
  "m3-chain-rule-practice-9-v1": {
    kind: "paper", prompt: m`$((x^3+1)^4)'=4(3x^2)^3$ を正しく直しなさい。`,
    hint: m`四乗を微分したとき、何が三乗の中に残りますか。`,
    title: "内側の微分は別に掛ける", reason: m`三乗に入るのは元の $x^3+1$。その微分 $3x^2$ は外から掛けて、$4(x^3+1)^3\cdot3x^2=12x^2(x^3+1)^3$ です。`,
    answer: m`$12x^2(x^3+1)^3$。`,
  },
  "m3-chain-rule-functions-practice-3-v1": {
    kind: "paper", prompt: m`$y=\tan(3x+1)$ を微分しなさい。`,
    hint: m`$\tan u$ が定義される条件と、角 $u$ の変化率を考えます。`,
    title: "角の変化率を掛ける", reason: m`$\cos(3x+1)\ne0$ のとき、正接の微分に角の変化率 $3$ を掛けて、$y'=\frac{1}{\cos^2(3x+1)}\cdot3=\frac{3}{\cos^2(3x+1)}$。`,
    answer: m`$y'=\dfrac{3}{\cos^2(3x+1)}$（$\cos(3x+1)\ne0$）。`,
  },
  "m3-chain-rule-functions-practice-5-v1": {
    kind: "paper", prompt: m`$y=\log(5-2x)$ を微分しなさい。`,
    hint: m`真数が正になる $x$ の範囲を先に求めます。`,
    title: "真数の変化率を使う", reason: m`$5-2x>0$ なので $x<\frac{5}{2}$。真数の微分は $-2$ なので、$y'=\frac{1}{5-2x}\cdot(-2)=-\frac{2}{5-2x}$。`,
    answer: m`$y'=-\dfrac{2}{5-2x}$（$x<\frac{5}{2}$）。`,
  },
  "m3-chain-rule-functions-practice-8-v1": {
    kind: "paper", prompt: m`$y=3^{1-2x}$ を微分しなさい。`,
    hint: m`底は $3$ です。指数を一つの変数と見てから、指数の変化率を掛けます。`,
    title: "底と指数を見分ける", reason: m`底 $3$ から $\log3$、指数の微分から $-2$ が掛かります。$y'=3^{1-2x}\log3\cdot(-2)=-2\cdot3^{1-2x}\log3$。`,
    answer: m`$y'=-2\cdot3^{1-2x}\log3$。`,
  },
  "m3-chain-rule-functions-practice-9-v1": {
    kind: "paper", prompt: m`$y=\log((x+2)^2)$ を微分しなさい。`,
    hint: m`$x+2$ が負のとき、真数の符号はどうなりますか。`,
    title: "二乗してから符号を調べる", reason: m`$(x+2)^2>0$ より $x\ne-2$。$x+2<0$ の範囲も残し、$y'=\frac{2(x+2)}{(x+2)^2}=\frac{2}{x+2}$。`,
    answer: m`$y'=\dfrac{2}{x+2}$（$x\ne-2$）。`,
  },
  "m3-chain-rule-functions-practice-10-v1": {
    kind: "paper", prompt: m`$y=e^{1+\cos x}$ を微分しなさい。`,
    hint: m`指数の $1+\cos x$ が内側の関数です。`,
    title: "指数の変化率を掛ける", reason: m`$u=1+\cos x$ と置くと $u'=-\sin x$。$e^u$ にこの変化率を掛けて、$y'=e^{1+\cos x}\cdot(-\sin x)=-e^{1+\cos x}\sin x$。`,
    answer: m`$y'=-e^{1+\cos x}\sin x$。`,
  },
  "m3-derivatives-check-practice-m3-chain-rule-functions-v1": {
    kind: "paper", prompt: m`$y=\log(x^2+4)$ を微分しなさい。`,
    hint: m`真数全体を $u$ と置き、$u$ の符号も調べます。`,
    title: "真数の微分を真数で割る", reason: m`$x^2+4$ は常に正です。真数の逆数に真数の微分を掛けて、$y'=\frac1{x^2+4}\cdot2x=\frac{2x}{x^2+4}$。`,
    answer: m`$y'=\dfrac{2x}{x^2+4}$。`,
  },
  "m3-derivatives-check-review-m3-chain-rule-functions-v1": {
    kind: "paper", prompt: m`$y=e^{1-3x}$ を微分しなさい。`,
    hint: m`指数 $1-3x$ の変化率を求めます。`,
    title: "指数の変化率を掛ける", reason: m`指数の微分は $-3$ です。$y'=e^{1-3x}\cdot(-3)=-3e^{1-3x}$。`,
    answer: m`$y'=-3e^{1-3x}$。`,
  },
  "m3-chain-rule-practice-8-v1": {
    kind: "paper", prompt: m`$f(x)=(3x-2)^3$ のとき、$f'(1)$ を求めなさい。`,
    hint: m`外側と内側で、それぞれどれだけ変化するかを分けます。`,
    title: "二つの変化率を掛ける", reason: m`$u=3x-2$ とすると外側の導関数は $3u^2$、内側は $3$。合成関数の微分で $f'(x)=9(3x-2)^2$ なので $f'(1)=9$ です。`,
    answer: m`$f'(1)=9$`,
  },
  // 微分前の式整理
  "m3-simplify-before-derivative-practice-3-v1": {
    kind: "paper", prompt: m`$y=\sin^2(2x)+\cos^2(2x)$ を微分しなさい。`,
    hint: m`二つの三角関数の角を見比べます。`,
    title: "同じ角の二乗の和を見抜く", reason: m`どちらも角は $2x$ なので、二乗の和は常に $1$ です。定数を微分すればよいので $y'=0$ です。`,
    answer: m`$y'=0$`,
  },
  "m3-simplify-before-derivative-practice-4-v1": {
    kind: "paper", prompt: m`$y=\log(5x)$ を微分しなさい。$\log$ は自然対数とします。`,
    hint: m`真数の条件を押さえてから、定数部分を先に分けられるか調べます。`,
    title: "積を和にしてから微分する", reason: m`真数の条件 $5x>0$ から $x>0$ です。この範囲で $\log(5x)=\log5+\log x$。定数項が消えて $y'=\dfrac1x$（$x>0$）です。`,
    answer: m`$y'=\dfrac1x$（$x>0$）。`,
  },
  "m3-simplify-before-derivative-practice-5-v1": {
    kind: "paper", prompt: m`$y=e^{x-2}$ を微分しなさい。`,
    hint: m`指数の和や差を利用し、定数の因子を分けます。`,
    title: "指数の定数部分を分ける", reason: m`$y=e^{-2}e^x$ で $e^{-2}$ は定数です。$(e^x)'=e^x$ なので $y'=e^{-2}e^x=e^{x-2}$ です。`,
    answer: m`$y'=e^{x-2}$`,
  },
  "m3-simplify-before-derivative-practice-6-v1": {
    kind: "paper", prompt: m`$y=(2x+3)(2x-3)$ を微分しなさい。`,
    hint: m`和と差の積を展開すると、どの項が消えますか。`,
    title: "平方の差に直す", reason: m`$y=(2x)^2-3^2=4x^2-9$ です。定数項を微分すると $0$ なので $y'=8x$ です。`,
    answer: m`$y'=8x$`,
  },
  // 対数を使う微分
  "m3-logarithmic-differentiation-practice-5-v1": {
    kind: "paper", prompt: m`$x>0$ で $f(x)=x^x$ とします。$f'(2)$ を求めなさい。`,
    hint: m`底と指数がともに変化するので、対数を取って積の形にします。`,
    title: "微分後に元の関数を掛ける", reason: m`$f(x)>0$ なので $\log f(x)=x\log x$。両辺を微分すると $\dfrac{f'(x)}{f(x)}=\log x+1$ です。$f(2)=4$ より $f'(2)=4(\log2+1)$ です。`,
    answer: m`$f'(2)=4(\log 2+1)$`,
  },
  "m3-logarithmic-differentiation-practice-6-v1": {
    kind: "paper", prompt: m`$x>0$ で $y=x^{2x}$ です。$y'=2x\cdot x^{2x-1}$ としてよいですか。正しい導関数を求めて説明しなさい。`,
    hint: m`累乗の公式 $(x^a)'=ax^{a-1}$ は $a$ について何を仮定していますか。`,
    title: "指数の変化も微分する", reason: m`指数 $2x$ は定数ではないので、その公式を直接は使えません。$\log y=2x\log x$ より $\dfrac{y'}y=2\log x+2$。よって $y'=x^{2x}(2\log x+2)$ です。`,
    answer: m`できません。$y'=x^{2x}(2\log x+2)$ です。`,
  },
  // 方程式から求める微分
  "m3-implicit-derivative-ready-1-v1": {
    kind: "paper", prompt: m`$u$ は $t$ の微分可能な関数です。$\dfrac{d}{dt}(u^4)$ を求めなさい。`,
    hint: m`四乗の中の $u$ 自身も $t$ とともに変わります。`,
    title: "内側の変化率を掛ける", reason: m`$u$ で微分すると $4u^3$。連鎖律でこれに $\dfrac{du}{dt}$ を掛けるので、$\dfrac{d}{dt}(u^4)=4u^3\dfrac{du}{dt}$ です。`,
    answer: m`$4u^3\dfrac{du}{dt}$`,
  },
  "m3-implicit-derivative-practice-1-v1": {
    kind: "paper", prompt: m`$2x^2+y^2=9$ を満たす $y$ を $x$ の関数とみます。$y\ne0$ の部分で $\dfrac{dy}{dx}$ を求めなさい。`,
    hint: m`$y^2$ を $x$ で微分したとき、$2y$ に掛かる因子を考えます。`,
    title: "両辺を同じ変数で微分する", reason: m`$y$ も $x$ によって変わるので $4x+2yy'=0$。$y\ne0$ のとき $2y$ で割れて、$\dfrac{dy}{dx}=-\dfrac{2x}{y}$ です。`,
    answer: m`$\dfrac{dy}{dx}=-\dfrac{2x}{y}$`,
  },
  "m3-implicit-derivative-practice-4-v1": {
    kind: "paper", prompt: m`$xy-2y=3$ を満たす $y$ を $x$ の関数とみます。$\dfrac{dy}{dx}$ を求めなさい。`,
    hint: m`$xy$ の両方の因子が変化します。微分した後、$y'$ の項を集めます。`,
    title: "積の微分で現れる二項", reason: m`積を微分すると $y+xy'$ なので $y+(x-2)y'=0$。元の式で $(x-2)y=3$ より $x\ne2$ です。よって $\dfrac{dy}{dx}=-\dfrac{y}{x-2}$ です。`,
    answer: m`$\dfrac{dy}{dx}=-\dfrac{y}{x-2}$（$x\ne2$）`,
  },
  // 媒介変数と傾き
  "m3-parametric-derivative-ready-2-v1": {
    kind: "paper", prompt: m`媒介変数 $t$ で表した曲線上のある点で、$\dfrac{dx}{dt}=-2$、$\dfrac{dy}{dt}=8$ です。その点での $\dfrac{dy}{dx}$ を求めなさい。`,
    hint: m`縦の変化率と横の変化率のどちらで割ると、横に対する縦の変化率になりますか。`,
    title: "横の変化率で割る", reason: m`$\dfrac{dx}{dt}\ne0$ なので、$\dfrac{dy}{dx}=\dfrac{dy}{dt}\div\dfrac{dx}{dt}=8\div(-2)=-4$ です。`,
    answer: m`$-4$`,
  },
  "m3-parametric-derivative-practice-6-v1": {
    kind: "paper", prompt: m`$x=t^2,\ y=2t^3$（$t>0$）で表す曲線の、$t=1$ での点と接線の傾きを求めなさい。`,
    hint: m`座標には元の式を、傾きには二つの変化率を使います。`,
    title: "座標と傾きで使う式を分ける", reason: m`$t=1$ の点は $(1,2)$。$\dfrac{dx}{dt}=2t$、$\dfrac{dy}{dt}=6t^2$ なので、この点の傾きは $\dfrac{6}{2}=3$ です。`,
    answer: m`点 $(1,2)$、傾き $3$`,
  },
  // 第二次導関数
  "m3-second-derivative-ready-1-v1": {
    kind: "paper", prompt: m`$f'(x)=4-3x$ のとき、$f''(x)$ を求めなさい。`,
    hint: m`すでに一度微分した式が与えられています。`,
    title: "導関数をもう一度微分する", reason: m`$f''(x)$ は $f'(x)$ の導関数です。$4$ の微分は $0$、$-3x$ の微分は $-3$ なので、$f''(x)=-3$ です。`,
    answer: m`$-3$`,
  },
  "m3-second-derivative-ready-2-v1": {
    kind: "paper", prompt: m`$g(x)=2x^2$ とします。$g''(x)$ と $\{g'(x)\}^2$ は同じ関数ですか。それぞれ求めて答えなさい。`,
    hint: m`$g'(x)$ を求めた後、それぞれの記号が指す操作を考えます。`,
    title: "二階微分と二乗の違い", reason: m`$g'(x)=4x$ をもう一度微分すると $g''(x)=4$。一方、二乗すると $\{g'(x)\}^2=16x^2$ です。例えば $x=0$ で異なるので、同じ関数ではありません。`,
    answer: m`$g''(x)=4,\ \{g'(x)\}^2=16x^2$。一般には等しくありません。`,
  },
  "m3-second-derivative-practice-6-v1": {
    kind: "paper", prompt: m`$f(x)=2x^3+x$ のとき、$f''(-1)$ を求めなさい。`,
    hint: m`代入する前に、何回微分するかを確認します。`,
    title: "二度微分してから代入する", reason: m`$f'(x)=6x^2+1$、$f''(x)=12x$。ここで $x=-1$ を入れると $f''(-1)=-12$ です。`,
    answer: m`$-12$`,
  },
  // 式の構造と微分法
  "m3-choose-derivative-ready-1-v1": {
    kind: "paper", prompt: m`$x^2\sin(2x+1)$ をこの形のまま微分します。式全体に最初に使う公式は何ですか。`,
    hint: m`正弦の中に入っている部分と、正弦の外にある部分を区別します。`,
    title: "一番外側の演算を見る", reason: m`$x^2$ と $\sin(2x+1)$ の積なので、最初は積の微分です。その中で $\sin(2x+1)$ を微分するときに連鎖律を使います。`,
    answer: m`積の微分`,
  },
  "m3-choose-derivative-practice-6-v1": {
    kind: "paper", prompt: m`$y=e^x\cos x$ を微分しなさい。`,
    hint: m`どちらの因子も $x$ とともに変わります。片方ずつ微分します。`,
    title: "積を二つの項に分けて微分する", reason: m`積の微分より $y'=e^x\cos x+e^x(-\sin x)$。共通の $e^x$ をくくると $y'=e^x(\cos x-\sin x)$ です。`,
    answer: m`$y'=e^x(\cos x-\sin x)$`,
  },
  // 微分法の総合確認
  "m3-derivatives-check-practice-m3-differentiability-v1": {
    kind: "paper", prompt: m`$f(x)=\lvert x-2\rvert$ は $x=3$ で微分可能ですか。可能なら $f'(3)$ を求めなさい。`,
    hint: m`指定された点の近くで、絶対値の中の符号が変わるか調べます。`,
    title: "折れ目の片側で考える", reason: m`$3$ の近くでは $x-2>0$ なので、$f(x)=x-2$ と書けます。傾き $1$ の直線なので、微分可能で $f'(3)=1$ です。`,
    answer: m`微分可能で $f'(3)=1$ です。`,
  },
  "m3-derivatives-check-review-m3-differentiability-v1": {
    kind: "paper", prompt: m`$f(x)=\lvert 2x-2\rvert$ は $x=1$ で微分できますか。左右の差商で説明しなさい。`,
    hint: m`$f(1+h)$ を $h$ で表し、$h$ の符号ごとに整理します。`,
    title: "左右の差商の行き先が異なる", reason: m`$f(1)=0$ なので差商は $\dfrac{\lvert 2h\rvert}{h}$。$h<0$ で $-2$、$h>0$ で $2$ です。左右の極限が一致せず、微分できません。`,
    answer: m`微分できません。`,
  },
  "m3-derivatives-check-practice-m3-simplify-before-derivative-v1": {
    kind: "paper", prompt: m`$y=\dfrac{2x^2+3x}{x}$ を微分し、$x=0$ での微分係数があるか答えなさい。`,
    hint: m`約分した式だけを見たときに消える条件を考えます。`,
    title: "元の定義域を確かめる", reason: m`$x\ne0$ なら $y=\dfrac{x(2x+3)}x=2x+3$ なので $y'=2$ です。$x=0$ では元の値が定義されず、微分係数もありません。`,
    answer: m`$y'=2$（$x\ne0$）。$0$ での微分係数はありません。`,
  },
  "m3-derivatives-check-review-m3-simplify-before-derivative-v1": {
    kind: "paper", prompt: m`$y=\dfrac{2x^2-5}{x}$ を微分しなさい。`,
    hint: m`分子の各項を分母で割ると、何乗の項に分かれますか。`,
    title: "分母を負の指数で表す", reason: m`$x\ne0$ で $y=2x-5x^{-1}$。$-5x^{-1}$ の係数と指数がともに負なので、$y'=2+5x^{-2}=2+\dfrac5{x^2}$ です。`,
    answer: m`$y'=2+\dfrac5{x^2}$（$x\ne0$）`,
  },
  "m3-derivatives-check-practice-m3-implicit-derivative-v1": {
    kind: "paper", prompt: m`曲線 $x^2+xy+y^2=7$ の点 $(2,1)$ での接線の傾きを求めなさい。この点の近くで $y$ は $x$ の微分可能な関数とします。`,
    hint: m`$xy$ の両方の因子が変化します。$y^2$ の微分に掛かる因子にも注意します。`,
    title: "積と合成を区別して微分する", reason: m`$(xy)'=y+xy'$、$(y^2)'=2yy'$ より $2x+y+(x+2y)y'=0$。点 $(2,1)$ では $5+4y'=0$ なので、傾きは $-\dfrac54$ です。`,
    answer: m`$-\dfrac54$`,
  },
  "m3-derivatives-check-review-m3-implicit-derivative-v1": {
    kind: "paper", prompt: m`円 $x^2+y^2=25$ の点 $(-4,3)$ での接線の傾きを求めなさい。`,
    hint: m`点の近くで $y$ を $x$ の関数とみて、両辺を $x$ で微分します。`,
    title: "微分した式に座標を代入する", reason: m`両辺を微分すると $2x+2yy'=0$ です。$(-4,3)$ を入れると $-8+6y'=0$ より、傾きは $\dfrac43$ です。`,
    answer: m`$\dfrac43$`,
  },
  "m3-derivatives-check-practice-m3-choose-derivative-v1": {
    kind: "paper", prompt: m`$y=x\log(3x+2)$ を微分し、導関数の定義域も答えなさい。$\log$ は自然対数です。`,
    hint: m`全体がどんな演算かを見た後、対数の中の変化率と真数の条件を調べます。`,
    title: "積の中で連鎖律を使う", reason: m`真数が正なので $x>-\dfrac23$。この範囲で $\log(3x+2)$ の導関数は $\dfrac3{3x+2}$。積の微分から $y'=\log(3x+2)+\dfrac{3x}{3x+2}$ です。`,
    answer: m`$y'=\log(3x+2)+\dfrac{3x}{3x+2}$（$x>-\dfrac23$）`,
  },
  "m3-derivatives-check-review-m3-choose-derivative-v1": {
    kind: "paper", prompt: m`$y=x\cos(3x)$ を微分しなさい。`,
    hint: m`式全体の微分で使う公式と、余弦の中の角を扱う公式を分けます。`,
    title: "片方の因子に連鎖律を使う", reason: m`$\cos(3x)$ を微分すると、内側の $3x$ の変化率が掛かって $-3\sin(3x)$ です。積の微分から $y'=\cos(3x)-3x\sin(3x)$ です。`,
    answer: m`$y'=\cos(3x)-3x\sin(3x)$`,
  },
  "m3-derivatives-check-guided-1-v1": {
    kind: "paper", prompt: m`$f(x)=x\log x$（$x>0$）の $f'(e^2)$ を求めなさい。$\log$ は自然対数とします。`,
    hint: m`積を微分した後で $x=e^2$ を代入します。`,
    title: "積を微分してから代入する", reason: m`$f'(x)=\log x+x\cdot\dfrac1x=\log x+1$。$\log(e^2)=2$ より $f'(e^2)=3$ です。`,
    answer: m`$f'(e^2)=3$`,
  },
  "m3-derivatives-check-guided-2-v1": {
    kind: "paper", prompt: m`$y=\cos(5x)$ の第二次導関数を求めなさい。`,
    hint: m`一度目と二度目で、内側の角の変化率がそれぞれどう掛かりますか。`,
    title: "毎回、角の変化率を掛ける", reason: m`$5x$ の微分は $5$ なので $y'=-5\sin(5x)$。もう一度連鎖律を使うと $y''=-5\cdot5\cos(5x)=-25\cos(5x)$ です。`,
    answer: m`$y''=-25\cos(5x)$`,
  },
  // 接点と接線
  "m3-tangent-at-point-practice-6-v1": {
    kind: "paper", prompt: m`$f(-1)=2,\ f'(-1)=3$ です。曲線 $y=f(x)$ の $x=-1$ での接線を求めなさい。`,
    hint: m`関数値と微分係数から、それぞれ直線の何が分かりますか。`,
    title: "接点と傾きをそろえる", reason: m`接点は $(-1,2)$、接線の傾きは $3$ です。よって $y-2=3(x+1)$ から $y=3x+5$ です。`,
    answer: m`$y=3x+5$`,
  },
  // 接線に垂直な法線
  "m3-normal-line-ready-2-v1": {
    kind: "paper", prompt: m`曲線上の点 $(-3,2)$ で接線が水平です。この点での法線の方程式を求めなさい。`,
    hint: m`水平な線に垂直な線では、どちらの座標が一定ですか。`,
    title: "横の座標を固定する", reason: m`水平な接線に垂直な法線は縦の直線です。$(-3,2)$ を通るので、方程式は $x=-3$ です。`,
    answer: m`$x=-3$`,
  },
  "m3-normal-line-practice-6-v1": {
    kind: "paper", prompt: m`$f(2)=3,\ f'(2)=2$ です。曲線 $y=f(x)$ の $x=2$ での法線を求めなさい。`,
    hint: m`法線は接線と同じ点を通り、接線と垂直です。`,
    title: "垂直な直線の傾きを使う", reason: m`接線の傾きが $2$ なので、法線の傾きは積が $-1$ になる $-\dfrac12$。$(2,3)$ を通るので $y-3=-\dfrac12(x-2)$ より $y=-\dfrac12x+4$ です。`,
    answer: m`$y=-\dfrac12x+4$`,
  },
  // 接点が未知の接線
  "m3-unknown-contact-ready-1-v1": {
    kind: "paper", prompt: m`放物線 $y=x^2$ の点 $(t,t^2)$ での接線が $(0,-9)$ を通ります。$t$ の条件を求め、接線をすべて答えなさい。`,
    hint: m`与えられた点は接点とは限りません。接線を $t$ で表してから、その点を通す条件を使います。`,
    first: { title:"指定点と高さをそろえる", drawing:{kind:"tangent",task:{p:0,q:-9,c:0}}, text: m`傾きは $2t$。$y-t^2=2t(x-t)$ を整理すると $y=2tx-t^2$。$x=0$ での高さは $h=-t^2$ です。` },
    title: "通る点から接点を絞る", reason: m`$(0,-9)$ を入れると $-9=-t^2$。$t^2=9$ より $t=\pm3$ なので、接線は $y=6x-9$ と $y=-6x-9$ です。`,
    answer: m`$t^2=9$。接線は $y=6x-9,\ y=-6x-9$。`,
  },
  // 接線による一次近似
  "m3-linear-approximation-practice-5-v1": {
    kind: "paper", prompt: m`入力を $0.001$ だけ変えました。この情報だけで、一次近似の誤差は必ず $0.01$ 未満だといえますか。理由も答えなさい。`,
    hint: m`同じ入力の変化でも、関数の曲がり方はすべて同じでしょうか。`,
    title: "同じ変化量でも誤差は変わる", reason: m`例えば $f(x)=20000x^2$ を $x=0$ で一次近似すると、$f(0)=f'(0)=0$ なので近似値は $0$。実際は $f(0.001)=0.02$ です。変化量だけでは保証できません。`,
    answer: m`保証できません。誤差の上限が必要です。`,
  },
  "m3-linear-approximation-practice-6-v1": {
    kind: "paper", prompt: m`$f(2)=4,\ f'(2)=-4$ です。一次近似で $f(2.03)$ を求めなさい。`,
    hint: m`基準からの入力の変化に、傾きを掛けます。`,
    title: "接線で高さの変化を見積もる", reason: m`$x$ は $2$ から $0.03$ 増えます。接線の傾きが $-4$ なので、$f(2.03)\approx4+(-4)\cdot0.03=3.88$ です。`,
    answer: m`$f(2.03)\approx 3.88$`,
  },
  "m3-linear-approximation-review-2-v1": {
    kind: "paper", prompt: m`$\sqrt{1.02}\approx1.01$ と近似しました。$\sqrt{1.02}=1.01$ と書けますか。二乗して確かめなさい。`,
    hint: m`等しいなら、同じ操作をした結果も等しくなります。`,
    title: "二乗して元の数と比べる", reason: m`$1.01^2=(1+0.01)^2=1.0201$ で $1.02$ とは異なります。近い値でも、等号では結べません。`,
    answer: m`等号では結べません。$1.01^2=1.0201$ です。`,
  },
  // 平均値の定理
  "m3-mean-value-theorem-practice-5-v1": {
    kind: "paper", prompt: m`$[-1,1]$ で $f(0)=1$、$x\ne0$ では $f(x)=0$ です。平均値の定理を使えないので、両端の平均変化率に等しい傾きをもつ内点もないといえますか。`,
    hint: m`定理の条件を調べた後、$0$ 以外の内点の傾きと両端の平均変化率を直接比べます。`,
    title: "仮定と結論を別々に調べる", reason: m`$0$ で不連続なので定理は使えません。両端の平均変化率は $0$ です。例えば $c=\dfrac12$ の近くでは値が一定で $f'(c)=0$ なので、該当する点はあります。`,
    answer: m`いいえ。例えば $c=\dfrac12$ があります。`,
  },
  // 導関数の符号と極値
  "m3-monotonicity-extrema-ready-1-v1": {
    kind: "paper", prompt: m`実数全体で $f'(x)=e^x(2-x)$ です。$f$ が増加する区間と減少する区間を求めなさい。`,
    hint: m`積の中から、常に正の因子を探します。`,
    title: "符号を変える因子に注目する", reason: m`$e^x>0$ なので、$f'(x)$ の符号は $2-x$ と同じです。$x<2$ では正で増加し、$x>2$ では負で減少します。`,
    answer: m`$x<2$ で増加、$x>2$ で減少。`,
  },
  "m3-monotonicity-extrema-ready-2-v1": {
    kind: "paper", prompt: m`$f(x)=x^2,\ g(x)=x^5$ はどちらも $x=0$ で微分係数が $0$ です。この点で極値をとるのはどちらですか。理由も答えなさい。`,
    hint: m`導関数が $0$ になる点の左右で、それぞれの増減を比べます。`,
    title: "同じ傾きでも左右の増減が違う", reason: m`$f'(x)=2x$ は負から正に変わるので、$f$ は $0$ で極小です。$g'(x)=5x^4$ は左右で正で、$g$ は増え続けます。極値をとるのは $f$ だけです。`,
    answer: m`$f$ だけが極値をとります。`,
  },
  "m3-monotonicity-extrema-practice-6-v1": {
    kind: "paper", prompt: m`$f'(x)=-(x+2)^2$ のとき、$x=-2$ で $f$ は極値をとりますか。理由も答えなさい。`,
    hint: m`導関数が $0$ になる点の両側で、符号を比べます。`,
    title: "両側の増減を比べる", reason: m`$x=-2$ の左右で $f'(x)<0$ です。減少から減少へと続き、増減が切り替わらないため、極値をとりません。`,
    answer: m`極値をとりません。`,
  },
  // 凹凸と変曲点
  "m3-concavity-inflection-ready-2-v1": {
    kind: "paper", prompt: m`$f(x)=x^6,\ g(x)=x^5$ は $f''(0)=g''(0)=0$ を満たします。原点が変曲点になるのはどちらのグラフですか。理由も答えなさい。`,
    hint: m`原点の左右で二階導関数の符号が切り替わるか調べます。`,
    title: "一つの値より左右の符号を見る", reason: m`$f''(x)=30x^4$ は原点の左右で正のままです。$g''(x)=20x^3$ は負から正に変わります。原点で凹凸が変わるのは $g$ のグラフだけです。`,
    answer: m`$g$ のグラフだけです。`,
  },
  // 極限・増減・凹凸とグラフ
  "m3-curve-sketch-ready-1-v1": {
    kind: "paper", prompt: m`$y=e^{-x}$ の増減と凹凸を調べ、横軸と交わるか、どちらで横軸に近づくかを答えなさい。`,
    hint: m`元の関数、一階導関数、二階導関数の符号をそれぞれ調べます。`,
    title: "符号で増減と凹凸を分けて読む", reason: m`$y'=-e^{-x}<0$、$y''=e^{-x}>0$ なので減少し、下に凸です。常に $y>0$ で横軸と交わらず、$x\to+\infty$ で上から横軸に近づきます。`,
    answer: m`減少し、下に凸。横軸とは交わらず、右で上から近づきます。`,
  },
  "m3-curve-sketch-practice-5-v1": {
    kind: "paper", prompt: m`$f(x)=\dfrac1{x-1}$ は、定義域の任意の二点 $a<b$ で $f(a)>f(b)$ を満たしますか。理由も答えなさい。`,
    hint: m`関数が定義されない点を挟んで、二つの入力を選びます。`,
    title: "別々の区間の値を比べる", reason: m`$x\ne1$ で $f'(x)=-\dfrac1{(x-1)^2}<0$ ですが、$0<2$ でも $f(0)=-1<1=f(2)$。各区間では減少しても、定義域全体では満たしません。`,
    answer: m`満たしません。例えば $f(0)=-1<1=f(2)$ です。`,
  },
  // 解の存在と個数
  "m3-roots-existence-count-ready-1-v1": {
    kind: "paper", prompt: m`$f(x)=2x+e^x$ は実数全体で単調に増加しますか。$f(x)=0$ の実数解は高々いくつですか。`,
    hint: m`導関数の符号が変わるかを調べ、同じ高さを二度とれるか考えます。`,
    title: "同じ高さを二度とれない理由", reason: m`常に $f'(x)=2+e^x>0$ なので、$x$ が大きくなると $f(x)$ は必ず大きくなります。高さ $0$ をとる点も高々一つです。`,
    answer: m`狭義に増加し、高々一つです。`,
  },
  // 差の最小値と不等式
  "m3-derivative-inequalities-ready-1-v1": {
    kind: "paper", prompt: m`すべての実数 $x$ で $e^{2x}\ge1+2x$ を示すため、左辺から右辺を引いた関数を作り、その最小値を求めなさい。`,
    hint: m`差の導関数が負から正に変わる場所を探します。`,
    title: "最小の差で不等式を確かめる", reason: m`$F(x)=e^{2x}-1-2x$ とすると $F'(x)=2(e^{2x}-1)$。$x<0$ で負、$x>0$ で正なので、最小値は $F(0)=0$。差は常に $0$ 以上です。`,
    answer: m`差は $e^{2x}-1-2x$、最小値は $0$（$x=0$）。`,
  },
  "m3-derivative-inequalities-ready-2-v1": {
    kind: "paper", prompt: m`$x>0$ で $f(x)=x-2-2\log\dfrac{x}{2}$ の最小値を求めなさい。$\log$ は自然対数です。`,
    hint: m`対数の中を商のまま微分するか、対数の差に分けます。`,
    title: "正の範囲で符号を調べる", reason: m`$\log\dfrac x2=\log x-\log 2$ より $f'(x)=\dfrac{x-2}{x}$。$0<x<2$ で負、$x>2$ で正です。最小値は $f(2)=0$ です。`,
    answer: m`最小値は $0$（$x=2$）。`,
  },
  // 位置・速度・加速度
  "m3-velocity-acceleration-ready-1-v1": {
    kind: "paper", prompt: m`直線上の物体の $t$ 秒後の位置は $s(t)=7-4t$ メートルです。速度と加速度を求めなさい。`,
    hint: m`位置の変化率と、速度の変化率を順に考えます。`,
    title: "速度が一定の運動", reason: m`速度は $s'(t)=-4$ メートル毎秒です。負号は進む向きを表します。速度は変わらないので、加速度は $s''(t)=0\,\dfrac{\mathrm m}{\mathrm s^2}$ です。`,
    answer: m`速度 $-4\,\dfrac{\mathrm{m}}{\mathrm{s}}$、加速度 $0\,\dfrac{\mathrm{m}}{\mathrm{s}^2}$。`,
  },
  "m3-velocity-acceleration-practice-6-v1": {
    kind: "paper", prompt: m`直線上の物体の $t$ 秒後の位置は $s(t)=t^2-8t$ メートルです。$0<t<9$ で、原点を通る時刻と静止する時刻を求め、比べなさい。`,
    hint: m`原点を通るときと静止するときで、$0$ になる量を区別します。`,
    title: "原点では位置が、静止するときは速度が0", reason: m`$s(t)=t(t-8)=0$ より $t=0,8$。$0<t<9$ で原点を通るのは $8$ 秒後です。速度 $s'(t)=2t-8$ が $0$ になるのは $4$ 秒後なので、二つの時刻は異なります。`,
    answer: m`原点は $8$ 秒後、静止は $4$ 秒後で、異なります。`,
  },
  // 条件から作る最大・最小
  "m3-optimization-model-practice-3-v1": {
    kind: "paper", prompt: m`周の長さが $28\,\mathrm{cm}$ の長方形です。一辺の長さ $x\,\mathrm{cm}$ が $8\le x\le10$ のとき、面積の最大値を求めなさい。`,
    hint: m`制限がなければ最大になる点は、今回の区間に含まれていますか。`,
    title: "頂点に近い端を選ぶ", reason: m`面積は平方センチメートルで $x(14-x)=49-(x-7)^2$。$8\le x\le10$ で $7$ に最も近いのは $8$ なので、最大値は $8\cdot6=48$ より $48\,\mathrm{cm}^2$ です。`,
    answer: m`$48\,\mathrm{cm}^2$（辺は $8\,\mathrm{cm}$ と $6\,\mathrm{cm}$）。`,
  },
  "m3-optimization-model-practice-6-v1": {
    kind: "paper", prompt: m`周の長さが $24\,\mathrm{cm}$ の長方形の面積は、一辺が $6\,\mathrm{cm}$ のとき最大になります。その最大面積を求めなさい。`,
    hint: m`隣り合う二辺の長さの和は、周の長さの何倍ですか。`,
    title: "一辺の長さを面積に戻す", reason: m`隣り合う二辺の和は $12\,\mathrm{cm}$ です。もう一辺も $12-6=6$ より $6\,\mathrm{cm}$。最大面積は $6\cdot6=36$ より $36\,\mathrm{cm}^2$ です。`,
    answer: m`$36\,\mathrm{cm}^2$`,
  },
  // 微分の応用を確かめる
  "m3-applications-check-practice-4-v1": {
    kind: "paper", prompt: m`$x=1$ での一次近似を使い、$\dfrac1{1.04}$ を求めなさい。`,
    hint: m`$f(x)=\dfrac1x$ として、基準点での高さと傾きを調べます。`,
    title: "入力の増加に傾きを掛ける", reason: m`$f(1)=1$、$f'(x)=-\dfrac1{x^2}$ より $f'(1)=-1$。したがって $\dfrac1{1.04}\approx1+(-1)\cdot0.04=0.96$ です。`,
    answer: m`$\dfrac1{1.04}\approx0.96$`,
  },
  "m3-applications-check-review-4-v1": {
    kind: "paper", prompt: m`一次近似で $e^{0.02}$ を求めなさい。`,
    hint: m`$0.02$ に近く、関数値と傾きがすぐ分かる基準点を選びます。`,
    title: "基準点での接線を使う", reason: m`$f(x)=e^x$ は $0$ で $f(0)=f'(0)=1$ と簡単に求まるので、$0$ を基準にします。$e^{0.02}\approx1+1\cdot0.02=1.02$ です。`,
    answer: m`$e^{0.02}\approx1.02$`,
  },
  "m3-applications-check-practice-5-v1": {
    kind: "paper", prompt: m`$f(x)=\sqrt{x}$ に区間 $[0,16]$ で平均値の定理を使える理由を述べ、定理の $c$ を求めなさい。`,
    hint: m`両端を含める条件と、内部だけに求める条件を分けます。`,
    first: { title: "端での微分は必要か", text: m`$[0,16]$ で連続、$(0,16)$ では微分可能です。端の $0$ で微分できなくても、この二条件で定理を使えます。` },
    title: "割線と接線の傾きをそろえる", reason: m`両端の平均変化率は $\dfrac{4-0}{16-0}=\dfrac14$。$f'(c)=\dfrac1{2\sqrt c}=\dfrac14$ から $c=4$。$0<c<16$ を満たします。`,
    answer: m`閉区間で連続、内部で微分可能なので使えます。$c=4$ です。`,
  },
  "m3-applications-check-review-5-v1": {
    kind: "paper", prompt: m`$f(x)=x^3$ に区間 $[0,3]$ で平均値の定理を使い、条件を満たす $c$ を求めなさい。`,
    hint: m`両端の平均変化率を求め、同じ傾きになる内点を選びます。`,
    title: "開区間に入る解だけ選ぶ", reason: m`多項式なので閉区間で連続、内部で微分可能です。平均変化率は $\dfrac{27}3=9$。$3c^2=9$ の解 $\pm\sqrt3$ のうち $0<c<3$ に入るのは $c=\sqrt3$ です。`,
    answer: m`$c=\sqrt3$`,
  },
  "m3-applications-check-practice-12-v1": {
    kind: "paper", prompt: m`直線上の物体の $t$ 秒後の位置は $s(t)=t^3-6t^2+12t$ メートルです。$0<t<4$ で静止する時刻を求め、そのとき進む向きが変わるか答えなさい。`,
    hint: m`静止する時刻の直前と直後で、速度の符号を調べます。`,
    title: "速度が0になる前後を比べる", reason: m`速度は $s'(t)=3t^2-12t+12=3(t-2)^2$。$2$ 秒後に静止しますが、その前も後も速度は正なので、進む向きは変わりません。`,
    answer: m`$2$ 秒後に静止し、向きは変わりません。`,
  },
  "m3-applications-check-review-12-v1": {
    kind: "paper", prompt: m`直線上の物体の $t$ 秒後の速度は $v(t)=t(3-t)$ メートル毎秒です。$0<t<5$ で進む向きが変わる時刻を求めなさい。`,
    hint: m`速度が $0$ になる時刻のうち、区間内にあるものを調べます。`,
    title: "速度の符号が切り替わる時刻", reason: m`範囲内では $t>0$ なので $3-t$ が速度の符号を決めます。$t=3$ の前で正、後で負になるため、$3$ 秒後に向きが変わります。`,
    answer: m`$3$ 秒後に正から負へ変わります。`,
  },
  "m3-applications-check-practice-13-v1": {
    kind: "paper", prompt: m`正の数 $x,y$ が $2x+y=16$ を満たすとき、積 $xy$ の最大値とそのときの $x,y$ を求めなさい。`,
    hint: m`条件から一つの文字を消し、残る文字の範囲を確かめます。`,
    title: "一変数の増減を調べる", reason: m`$y=16-2x$ より $0<x<8$ です。$P(x)=x(16-2x)$ とすると $P'(x)=16-4x$。$x=4$ で正から負に変わるので、$x=4,\ y=8$ のとき最大値 $32$ です。`,
    answer: m`$x=4,\ y=8$ のとき最大値 $32$。`,
  },
  "m3-applications-check-review-13-v1": {
    kind: "paper", prompt: m`周の長さが $32\,\mathrm{cm}$ の長方形について、面積の最大値とそのときの二辺の長さを求めなさい。`,
    hint: m`隣り合う二辺の長さの和を使い、面積を一つの変数で表します。`,
    title: "増加から減少に変わる点を使う", reason: m`一辺を $x\,\mathrm{cm}$ とすると、面積は平方センチメートルで $A=x(16-x)$（$0<x<16$）。$A'=16-2x$ は $8$ で正から負に変わり、二辺がともに $8\,\mathrm{cm}$ で最大面積 $64\,\mathrm{cm}^2$ です。`,
    answer: m`辺がともに $8\,\mathrm{cm}$ のとき最大面積 $64\,\mathrm{cm}^2$。`,
  },
  // 原始関数と積分定数
  "m3-antiderivative-constant-ready-2-v1": {
    kind: "paper", prompt: m`$F(x)=x^2+C$ です。$F(2)=6$ のとき、積分定数 $C$ を求めなさい。`,
    hint: m`どの値を関数の入力に、どの値を出力に使うかを確認します。`,
    title: "与えられた点を通す", reason: m`$F(2)=2^2+C=6$。両辺から $4$ を引くと、$C=2$ です。`,
    answer: m`$C=2$`,
  },
  "m3-antiderivative-constant-practice-5-v1": {
    kind: "paper", prompt: m`不定積分の答えとして $\int 3x^2\,dx=x^3$ とだけ書きました。不足しているものを理由とともに答えなさい。`,
    hint: m`微分すると同じ $3x^2$ になる、別の関数を考えます。`,
    title: "微分で消えるものを補う", reason: m`$x^3+1$ も微分すると $3x^2$ です。定数を加えても微分結果は同じなので、任意の定数 $C$ を含めて $x^3+C$ と書きます。`,
    answer: m`任意の定数 $C$ を加え、$x^3+C$ とします。`,
  },
  // 指数関数の積分
  "m3-exponential-integrals-practice-6-v1": {
    kind: "paper", prompt: m`実数全体で $\int 3\cdot1^x\,dx$ を求め、微分して確かめなさい。`,
    hint: m`指数関数の積分公式を使う前に、底が $1$ の累乗の値を考えます。`,
    title: "底が1なら定数として積分する", reason: m`$1^x=1$ なので被積分関数は $3$。不定積分は $3x+C$（$C$ は積分定数）です。微分すると $3=3\cdot1^x$ に戻ります。`,
    answer: m`$3x+C$（$C$ は積分定数）`,
  },
  // 内側の微分を見付ける
  "m3-reverse-chain-integrals-ready-2-v1": {
    kind: "paper", prompt: m`$x>0$ で $F(x)=\dfrac{e^{3x^2}}{6x}$ を微分し、$e^{3x^2}$ の原始関数か確かめなさい。`,
    hint: m`分母の $6x$ を定数のように扱えるか、微分して確かめます。`,
    title: "分母が変わる分も残る", reason: m`商の微分で $F'(x)=\dfrac{(6x)^2e^{3x^2}-6e^{3x^2}}{(6x)^2}$。これは $e^{3x^2}-\dfrac{e^{3x^2}}{6x^2}$ です。第二項が残るので原始関数ではありません。`,
    answer: m`原始関数ではありません。$F'(x)=e^{3x^2}-\dfrac{e^{3x^2}}{6x^2}$ です。`,
  },
  // 分母の微分と対数
  "m3-log-derivative-integrals-practice-3-v1": {
    kind: "paper", prompt: m`$\cos x\ne0$ の一つの区間で $\int 2\tan x\,dx$ を求め、微分して確かめなさい。`,
    hint: m`正接を分数にし、分母の微分と分子を比べます。`,
    title: "対数の微分に合わせる", reason: m`$(\cos x)'=-\sin x$ より、$2\tan x=-2\dfrac{(\cos x)'}{\cos x}$。不定積分は $-2\log\lvert\cos x\rvert+C$（$C$ は積分定数）。微分すると $-2\dfrac{-\sin x}{\cos x}=2\tan x$ です。`,
    answer: m`$-2\log\lvert\cos x\rvert+C$（$C$ は積分定数）`,
  },
  // 積分の前の式変形
  "m3-algebra-before-integrals-practice-6-v1": {
    kind: "paper", prompt: m`$3$ を含まない区間で $\int\dfrac{x^2-9}{x-3}\,dx$ を求め、微分して確かめなさい。`,
    hint: m`分母と同じ因子を、分子から取り出します。`,
    title: "約分できる範囲を保つ", reason: m`$x\ne3$ なので $\dfrac{(x+3)(x-3)}{x-3}=x+3$。積分すると $\dfrac{x^2}2+3x+C$（$C$ は積分定数）です。微分すれば $x+3$ に戻り、元の区間で一致します。`,
    answer: m`$\dfrac{x^2}2+3x+C$（$C$ は積分定数）`,
  },
  // 三角関数を積分できる形へ
  "m3-trig-transform-integrals-practice-5-v1": {
    kind: "paper", prompt: m`実数全体で $\int\sin 3x\cos 3x\,dx$ を求め、微分して確かめなさい。`,
    hint: m`同じ角の正弦と余弦の積が現れる公式を探します。`,
    title: "倍角に直す", reason: m`$\sin 3x\cos 3x=\dfrac12\sin 6x$。積分すると $-\dfrac1{12}\cos 6x+C$（$C$ は積分定数）です。微分すると $\dfrac6{12}\sin 6x$ となり、元の積に戻ります。`,
    answer: m`$-\dfrac1{12}\cos 6x+C$（$C$ は積分定数）`,
  },
  // 根号を外す置換
  "m3-radical-substitution-practice-5-v1": {
    kind: "paper", prompt: m`$x>0$ で $\int\dfrac{1}{(\sqrt{x}+2)^2}\,dx$ を求め、微分して確かめなさい。`,
    hint: m`根号を含む分母のまとまりを一文字とし、$dx$ もその文字で表します。`,
    first: { title: "分母のまとまりに置き換える", text: m`$u=\sqrt{x}+2$ と置くと $x=(u-2)^2$、$dx=2(u-2)\,du$。積分する式は $\dfrac{2(u-2)}{u^2}=\dfrac2u-\dfrac4{u^2}$ です。` },
    title: "積分後に元の変数に戻す", reason: m`$u>0$ より $2\log(\sqrt{x}+2)+\dfrac4{\sqrt{x}+2}+C$（$C$ は積分定数）。微分すると $\left(\dfrac2u-\dfrac4{u^2}\right)\dfrac1{2\sqrt{x}}=\dfrac1{u^2}$ に戻ります。`,
    answer: m`$2\log(\sqrt{x}+2)+\dfrac4{\sqrt{x}+2}+C$（$C$ は積分定数）`,
  },
  // 三角置換と角の範囲
  "m3-trig-substitution-practice-4-v1": {
    kind: "paper", prompt: m`$-2<x<2$ で $x=2\sin\theta$（$-\dfrac\pi2<\theta<\dfrac\pi2$）と置き、$\int\dfrac{x}{\sqrt{4-x^2}}\,dx$ を求め、微分して確かめなさい。`,
    hint: m`根号の中を余弦の二乗で表し、$dx$ と比べます。`,
    first: { title: "根号と微分を組にする", text: m`$\cos\theta>0$ より $\sqrt{4-x^2}=2\cos\theta$。$dx=2\cos\theta\,d\theta$ なので、積分は $\int2\sin\theta\,d\theta$ です。` },
    title: "元の変数に戻して微分する", reason: m`積分は $-2\cos\theta+C=-\sqrt{4-x^2}+C$（$C$ は積分定数）。微分すると $-\dfrac{-2x}{2\sqrt{4-x^2}}=\dfrac{x}{\sqrt{4-x^2}}$ に戻ります。`,
    answer: m`$-\sqrt{4-x^2}+C$（$C$ は積分定数）`,
  },
  "m3-trig-substitution-practice-6-v1": {
    kind: "paper", prompt: m`$x=3\sin\theta$、$\dfrac\pi2<\theta<\dfrac{3\pi}2$ のとき、$\sqrt{9-x^2}$ を余弦で表しなさい。`,
    hint: m`根号から出す前に、指定された範囲で余弦の符号を調べます。`,
    title: "根号の値は負にならない", reason: m`$\sqrt{9-x^2}=\sqrt{9\cos^2\theta}=3\lvert\cos\theta\rvert$。この範囲では $\cos\theta<0$ なので、$-3\cos\theta$ です。`,
    answer: m`$-3\cos\theta$`,
  },
  // 積の微分から部分積分へ
  "m3-parts-introduction-practice-2-v1": {
    kind: "paper", prompt: m`実数全体で $\int 2x^2e^x\,dx$ を求め、微分して確かめなさい。`,
    hint: m`部分積分で多項式の次数を一つずつ下げます。`,
    first: { title: "次数を一つ下げる", text: m`$2x^2$ を微分し、$e^x$ を積分すると $\int 2x^2e^x\,dx=2x^2e^x-\int4xe^x\,dx$ です。` },
    title: "もう一度部分積分し、積の微分で確かめる", reason: m`$\int4xe^x\,dx=(4x-4)e^x+C$ より、答えは $(2x^2-4x+4)e^x+C$（$C$ は積分定数）。微分すると係数の和は $(4x-4)+(2x^2-4x+4)=2x^2$ となり、$2x^2e^x$ に戻ります。`,
    answer: m`$(2x^2-4x+4)e^x+C$（$C$ は積分定数）`,
  },
  // 不定積分を確かめる
  "m3-indefinite-integrals-check-practice-1-v1": {
    kind: "paper", prompt: m`$F(x)=(x-2)^2$ と $G(x)=x^2-4x$ はどちらも $2x-4$ の原始関数ですか。差 $F-G$ も求めなさい。`,
    hint: m`両方を微分してから、展開して差に残る項を調べます。`,
    title: "定数の差は微分で消える", reason: m`$F'(x)=2(x-2)=2x-4$、$G'(x)=2x-4$。どちらも原始関数です。展開すると $F(x)=x^2-4x+4$ なので $F-G=4$ です。`,
    answer: m`どちらも原始関数で、$F-G=4$。`,
  },
  "m3-indefinite-integrals-check-review-1-v1": {
    kind: "paper", prompt: m`実数全体で $\int5x^4\,dx$ を求め、微分して確かめなさい。`,
    hint: m`微分で指数を一つ下げると $4$ になる累乗を探します。`,
    title: "微分して係数を確かめる", reason: m`$x^5$ を微分すると $5x^4$ です。よって不定積分は $x^5+C$（$C$ は積分定数）。実際に $(x^5+C)'=5x^4$ です。`,
    answer: m`$x^5+C$（$C$ は積分定数）`,
  },
  "m3-indefinite-integrals-check-practice-10-v1": {
    kind: "paper", prompt: m`$x>0$ で $F(x)=\dfrac{\sin(2x^2)}{4x}$ は $\cos(2x^2)$ の原始関数ですか。微分して確かめなさい。`,
    hint: m`分子の微分で現れる因子と、分母を微分したときに現れる項を分けます。`,
    first: { title: "商の微分の分子を作る", text: m`分子の微分は $4x\cos(2x^2)$、分母の微分は $4$ です。商の微分の分子は $(4x)^2\cos(2x^2)-4\sin(2x^2)$ です。` },
    title: "変数で割ると余分な項が現れる", reason: m`商の微分で $F'(x)=\cos(2x^2)-\dfrac{\sin(2x^2)}{4x^2}$。第二項は恒等的には $0$ でないので、原始関数ではありません。`,
    answer: m`原始関数ではありません。`,
  },
  "m3-indefinite-integrals-check-review-10-v1": {
    kind: "paper", prompt: m`$\int\sin(x^2)\,dx=-\cos(x^2)+C$ は正しいですか。右辺を微分して確かめなさい。$C$ は任意の定数です。`,
    hint: m`外側の余弦だけでなく、内側の二乗も変化します。`,
    title: "微分して被積分関数と比べる", reason: m`連鎖律で $(-\cos(x^2)+C)'=\sin(x^2)\cdot2x$。因子 $2x$ が余分に現れ、元の $\sin(x^2)$ と一致しないので誤りです。`,
    answer: m`誤りです。微分すると $2x\sin(x^2)$ になります。`,
  },
  "m3-indefinite-integrals-check-practice-18-v1": {
    kind: "paper", prompt: m`$x>0$ で $\int\dfrac1{(\sqrt{x}+3)^2}\,dx$ を求め、微分して確かめなさい。`,
    hint: m`分母にある和を一文字とし、$x$ をその文字の式に直します。`,
    first: { title: "根号を含む和で置換する", text: m`$u=\sqrt{x}+3$ とすると $x=(u-3)^2$、$dx=2(u-3)\,du$。積分する式は $\dfrac{2(u-3)}{u^2}=\dfrac2u-\dfrac6{u^2}$ になります。` },
    title: "対数と逆数に分けて積分する", reason: m`$u>0$ より $2\log(\sqrt{x}+3)+\dfrac6{\sqrt{x}+3}+C$（$C$ は積分定数）。微分すると $\left(\dfrac2u-\dfrac6{u^2}\right)\dfrac1{2\sqrt{x}}=\dfrac1{u^2}$ です。`,
    answer: m`$2\log(\sqrt{x}+3)+\dfrac6{\sqrt{x}+3}+C$（$C$ は積分定数）`,
  },
  "m3-indefinite-integrals-check-review-18-v1": {
    kind: "paper", prompt: m`$x>0$ で $\int\dfrac{1}{\sqrt{x}(\sqrt{x}+4)^2}\,dx$ を求め、微分して確かめなさい。`,
    hint: m`和の部分を微分すると、分母のどの因子と対応しますか。`,
    first: { title: "根号と微分をまとめる", text: m`$u=\sqrt{x}+4$ と置くと $du=\dfrac{dx}{2\sqrt{x}}$ です。$\dfrac{dx}{\sqrt{x}}=2\,du$ を使い、積分を $\int\dfrac2{u^2}\,du$ に直します。` },
    title: "微分で元の因子に戻る", reason: m`$\int\dfrac2{u^2}\,du=-\dfrac2{\sqrt{x}+4}+C$（$C$ は積分定数）。微分すると $\dfrac2{u^2}\cdot\dfrac1{2\sqrt{x}}=\dfrac1{\sqrt{x}(\sqrt{x}+4)^2}$ です。`,
    answer: m`$-\dfrac2{\sqrt{x}+4}+C$（$C$ は積分定数）`,
  },
  "m3-indefinite-integrals-check-practice-23-v1": {
    kind: "paper", prompt: m`$0$ を含まない区間で $\int x^3\log(x^2)\,dx$ を求め、微分して確かめなさい。$\log$ は自然対数です。`,
    hint: m`対数を微分する側に選ぶと、残りの積分はどんな形になりますか。`,
    first: { title: "対数を微分する側に選ぶ", text: m`$x\ne0$ で $(\log(x^2))'=\dfrac2x$。$x^3$ の原始関数を $\dfrac{x^4}4$ とすれば、部分積分で $\dfrac{x^4}4\log(x^2)-\int\dfrac{x^3}2\,dx$ です。` },
    title: "積の微分で確かめる", reason: m`答えは $\dfrac{x^4}4\log(x^2)-\dfrac{x^4}8+C$（$C$ は積分定数）。微分すると $x^3\log(x^2)+\dfrac{x^3}2-\dfrac{x^3}2=x^3\log(x^2)$ です。`,
    answer: m`$\dfrac{x^4}4\log(x^2)-\dfrac{x^4}8+C$（$C$ は積分定数）`,
  },
  // 不定積分と定積分
  "m3-definite-meaning-practice-1-v1": {
    kind: "paper", prompt: m`$\int_1^4 2\,dx=6+C$ と、答えに任意の定数 $C$ を付けてよいですか。理由も答えなさい。`,
    hint: m`両端に同じ原始関数を入れたとき、定数はどうなりますか。`,
    title: "定積分では両端の差をとる", reason: m`$[2x+C]_1^4=(8+C)-(2+C)=6$。定数は引き算で消えるので、定積分の答えには付けません。`,
    answer: m`不適切です。答えは $6$ です。`,
  },
  "m3-definite-meaning-practice-3-v1": {
    kind: "paper", prompt: m`$\int_0^2(-3)\,dx$ と、$0\le x\le2$ で直線 $y=-3$ と $x$ 軸の間の面積を比べなさい。`,
    hint: m`横軸より下にある部分の符号を、定積分と面積でどう扱いますか。`,
    title: "負の高さと長さを区別する", reason: m`定積分は $[-3x]_0^2=-6$。長方形の高さは横軸からの距離なので $3$ です。面積は $3\cdot2=6$ となり、符号が異なります。`,
    answer: m`異なります。定積分は $-6$、面積は $6$ です。`,
  },
  // 積分区間と基本性質
  "m3-integral-properties-ready-1-v1": {
    kind: "paper", prompt: m`$\int_1^2(-3x^2)\,dx$ を、定数倍の性質を使って書き換えなさい。`,
    hint: m`積分する間、$x$ が動いても変わらない因子を探します。`,
    title: "符号を含めて定数を外に出す", reason: m`$-3$ は $x$ によらないので、各項の共通の係数としてくくれます。$\int_1^2(-3x^2)\,dx=-3\int_1^2 x^2\,dx$ です。`,
    answer: m`$-3\int_1^2 x^2\,dx$`,
  },
  "m3-integral-properties-ready-2-v1": {
    kind: "paper", prompt: m`実数全体で連続な関数 $g$ について、$\int_{-3}^{-3}g(x)\,dx$ を求めなさい。`,
    hint: m`積分区間の両端を比べます。`,
    title: "区間の幅が0になる", reason: m`連続な $g$ の原始関数を $G$ とすると、上端と下端が同じなので $G(-3)-G(-3)=0$ です。`,
    answer: m`$0$`,
  },
  "m3-integral-properties-guided-1-v1": {
    kind: "paper", prompt: m`$[0,2]$ で連続な $f,g$ について $\int_0^2 f(x)\,dx=4$、$\int_0^2 g(x)\,dx=-2$ です。$\int_0^2(f(x)-3g(x))\,dx$ を求めなさい。`,
    hint: m`二つの積分の区間がそろっているので、係数を保って分けられます。`,
    title: "係数と積分値の符号を両方使う", reason: m`積分の線形性から、求める値は $\int_0^2 f(x)\,dx-3\int_0^2 g(x)\,dx=4-3(-2)=10$ です。`,
    answer: m`$10$`,
  },
  "m3-integral-properties-guided-2-v1": {
    kind: "paper", prompt: m`連続な関数 $f$ について $\int_{-1}^2 f(x)\,dx=-7$ です。$\int_2^{-1} f(x)\,dx$ を求めなさい。`,
    hint: m`上端と下端を入れ替えると、原始関数の値を引く順序がどう変わりますか。`,
    title: "引く順序を逆にする", reason: m`積分区間を逆にすると上端の値と下端の値が入れ替わるので、$\int_2^{-1}f(x)\,dx=-\int_{-1}^2 f(x)\,dx=-(-7)=7$ です。`,
    answer: m`$7$`,
  },
  "m3-integral-properties-practice-5-v1": {
    kind: "paper", prompt: m`$[-1,3]$ で連続な $f$ について、$\int_{-1}^1 f(x)\,dx=2$、$\int_1^3 f(x)\,dx=-4$ です。$\int_{-1}^3 f(x)\,dx$ を求めなさい。`,
    hint: m`二つの区間がどの点でつながるかを見ます。`,
    title: "隣り合う区間をつなぐ", reason: m`積分区間を $1$ で分けると、与えられた二つの定積分の和になります。負の値も符号を保って足すので、$2+(-4)=-2$ です。`,
    answer: m`$-2$`,
  },
  // 積分変数と定数
  "m3-dummy-variable-ready-1-v1": {
    kind: "paper", prompt: m`$a$ は定数です。$\int_0^2(a+t)\,dt$ で積分する変数は何ですか。`,
    hint: m`積分の最後の微分記号を見ます。`,
    title: "動かす文字を読む", reason: m`末尾が $dt$ なので、$0$ から $2$ まで動かす変数は $t$ です。$a$ は動かしません。`,
    answer: m`$t$`,
  },
  "m3-dummy-variable-guided-1-v1": {
    kind: "paper", prompt: m`$\int_0^3 x\,dx$ の積分変数を $t$ に書き換え、値も求めなさい。`,
    hint: m`変数の名前だけを替えるとき、式のどの二か所をそろえますか。`,
    title: "積分変数をそろえる", reason: m`$x$ と $dx$ を $t$ と $dt$ に替え、端の数は保ちます。$\int_0^3 t\,dt=\left[\dfrac{t^2}2\right]_0^3=\dfrac92$ です。`,
    answer: m`$\int_0^3 t\,dt=\dfrac92$`,
  },
  "m3-dummy-variable-practice-1-v1": {
    kind: "paper", prompt: m`$\int_1^2\sin x\,dx$ の積分変数の名前だけを $u$ に替えなさい。`,
    hint: m`式にある $x$ と、末尾の $dx$ に注目します。`,
    title: "同じ範囲を別の文字で表す", reason: m`変数の名前を替えるだけなので、積分区間は変わりません。$\sin x$ と $dx$ をそろえて替え、$\int_1^2\sin u\,du$ です。`,
    answer: m`$\int_1^2\sin u\,du$`,
  },
  "m3-dummy-variable-practice-3-v1": {
    kind: "paper", prompt: m`$\int_0^2u^3\,du$ の値に、積分した文字 $u$ は残りますか。実際に計算して答えなさい。`,
    hint: m`原始関数の変数に、両端で何を代入しますか。`,
    title: "両端の値を代入する", reason: m`$\int_0^2u^3\,du=\left[\dfrac{u^4}4\right]_0^2=\dfrac{16}4-0=4$。両端に数を入れるので、$u$ は残りません。`,
    answer: m`残りません。値は $4$ です。`,
  },
  // 置換と積分範囲
  "m3-definite-substitution-ready-1-v1": {
    kind: "paper", prompt: m`定積分で $t=2x-1$ と置きます。$x=0,\ 2$ はそれぞれどの $t$ に移りますか。`,
    hint: m`元の端の値を、置換の式に一つずつ入れます。`,
    title: "両端も新しい変数で表す", reason: m`$x=0$ では $t=2\cdot0-1=-1$、$x=2$ では $t=2\cdot2-1=3$。順に $-1,\ 3$ です。`,
    answer: m`順に $t=-1,\ 3$。`,
  },
  // 部分積分と境界の項
  "m3-definite-parts-practice-1-v1": {
    kind: "paper", prompt: m`自然対数について $\int_1^{e^2}\log x\,dx$ を求めなさい。`,
    hint: m`$\log x$ と $1$ の積とみて、どちらを微分すると簡単になりますか。`,
    title: "対数を微分する側に選ぶ", reason: m`$x>0$ で $(\log x)'=\dfrac1x$。部分積分で $[x\log x]_1^{e^2}-\int_1^{e^2}1\,dx=2e^2-(e^2-1)=e^2+1$ です。`,
    answer: m`$e^2+1$`,
  },
  // 偶奇性と対称区間
  "m3-integral-symmetry-ready-2-v1": {
    kind: "paper", prompt: m`$f(x)=x^3-x$ は偶関数と奇関数のどちらですか。$\int_{-2}^2 f(x)\,dx$ も求めなさい。`,
    hint: m`$x$ と $-x$ での値を比べ、積分区間の左右の対応を考えます。`,
    title: "反対の符号の値を組にする", reason: m`$f(-x)=-x^3+x=-f(x)$ なので奇関数です。左右の積分が打ち消し合い、$\int_{-2}^2 f(x)\,dx=0$ です。`,
    answer: m`奇関数で、定積分は $0$。`,
  },
  "m3-integral-symmetry-practice-1-v1": {
    kind: "paper", prompt: m`$f(x)=\cos(2x)$ は偶関数と奇関数のどちらですか。$\int_{-\frac{\pi}4}^{\frac{\pi}4} f(x)\,dx$ も求めなさい。`,
    hint: m`$x$ を $-x$ に替えて、左右の積分がどう対応するか考えます。`,
    title: "左右の分を合わせる", reason: m`$f(-x)=\cos(-2x)=f(x)$ なので偶関数です。左右の積分は等しく、$2\int_0^{\frac{\pi}4}\cos(2x)\,dx=\left[\sin(2x)\right]_0^{\frac{\pi}4}=1$ です。`,
    answer: m`偶関数。定積分は $1$。`,
  },
  "m3-integral-symmetry-practice-6-v1": {
    kind: "paper", prompt: m`$[-2,2]$ で連続な $g$ は $g(-x)=-g(x)$ を満たします。$\int_{-2}^2g(x)\,dx$ の値を理由とともに答えなさい。`,
    hint: m`$0$ から等しい距離にある二点を対にします。`,
    title: "左右で符号が反対になる", reason: m`$-2$ から $0$ までの積分は $\int_0^2g(-x)\,dx=-\int_0^2g(x)\,dx$。右半分を足すと打ち消し合い、全体は $0$ です。`,
    answer: m`$0$ です。$x$ と $-x$ で値が打ち消し合います。`,
  },
  // 積分で定義された関数
  "m3-integral-function-ready-2-v1": {
    kind: "paper", prompt: m`連続な $g$ は $g(-2)<0$ を満たします。$G(x)=\int_{-2}^x g(t)\,dt$ のとき、$G(-2)$ は負ですか。値と理由を答えなさい。`,
    hint: m`積分する区間はどこからどこまでですか。`,
    title: "積分区間を確かめる", reason: m`$G(-2)=\int_{-2}^{-2}g(t)\,dt$。高さは負でも、区間の幅が $0$ なので $G(-2)=0$ です。`,
    answer: m`いいえ。区間の幅が $0$ なので $G(-2)=0$ です。`,
  },
  // 小長方形の和と定積分
  "m3-riemann-sums-practice-5-v1": {
    kind: "paper", prompt: m`$[0,2]$ を等分した右端の和 $\dfrac2n\sum_{k=1}^n f\left(\dfrac{2k}n\right)$ で、各区間の幅、第 $k$ 区間の右端、区間の個数を答えなさい。`,
    hint: m`和の一つの項を、幅と関数値の積として見ます。`,
    title: "幅と右端、和の範囲を読む", reason: m`幅は和の外の $\dfrac2n$。$0$ から幅の $k$ 倍だけ進むので右端は $\dfrac{2k}n$。$k$ が $1$ から $n$ まで動くので $n$ 個です。`,
    answer: m`幅 $\dfrac2n$、第 $k$ 区間の右端 $\dfrac{2k}n$、個数 $n$。`,
  },
  // 関数の大小と積分の評価
  "m3-integral-bounds-practice-3-v1": {
    kind: "paper", prompt: m`$I=\int_0^2 e^{-x^2}\,dx$ を $e^{-4}\le e^{-x^2}\le1$ から評価し、関数の大小が成り立つ理由も述べなさい。`,
    hint: m`まず指数が動く範囲を調べます。上下の定数を積分するときは区間の幅を見ます。`,
    title: "指数の大小から積分を挟む", reason: m`$0\le x\le2$ で $-4\le-x^2\le0$。指数関数は増加するので $e^{-4}\le e^{-x^2}\le1$ です。各辺を長さ $2$ の区間で積分し、$2e^{-4}\le I\le2$ です。`,
    answer: m`$2e^{-4}\le I\le2$`,
  },
  "m3-integral-bounds-practice-5-v1": {
    kind: "paper", prompt: m`$I=\int_1^4\dfrac1x\,dx$ を、区間内での関数の最小値と最大値を使って評価しなさい。`,
    hint: m`分母が大きくなると値はどう変わりますか。区間の長さも確かめます。`,
    title: "上下の値に区間の長さを掛ける", reason: m`$1\le x\le4$ で $\dfrac14\le\dfrac1x\le1$。区間の長さは $3$ なので、各辺を積分して $\dfrac34\le I\le3$ です。`,
    answer: m`$\dfrac34\le I\le3$`,
  },
  "m3-integral-bounds-practice-6-v1": {
    kind: "paper", prompt: m`$0\le x\le1$ で $x^2\le x$ を用い、$\int_0^1 x^2\,dx$ と $\int_0^1 x\,dx$ の大小を理由とともに答えなさい。`,
    hint: m`関数の大小は、積分する区間の一部分だけですか、全体で成り立ちますか。`,
    title: "同じ区間で積分を比べる", reason: m`どちらも連続で $[0,1]$ 全体で $x^2\le x$。同じ向きで同じ範囲を積分するので $\int_0^1x^2\,dx\le\int_0^1x\,dx$ です。`,
    answer: m`$\int_0^1x^2\,dx\le\int_0^1x\,dx$`,
  },
  // 定積分の総確認
  "m3-definite-integrals-check-guided-2-v1": {
    kind: "paper", prompt: m`$\dfrac{d}{dx}\int_x^2t^3\,dt$ を求めなさい。`,
    hint: m`動くのは上端と下端のどちらですか。`,
    title: "変数を上端に移す", reason: m`$\int_x^2t^3\,dt=-\int_2^xt^3\,dt$ です。上端が $x$ の積分を微分するとそこでの関数値になるので、負号を残して $-x^3$ です。`,
    answer: m`$-x^3$`,
  },
  "m3-definite-integrals-check-practice-1-v1": {
    kind: "paper", prompt: m`$\int_{-1}^1 2\,dx=4+C$ と書きました。任意の定数 $C$ は必要ですか。理由を添えて訂正しなさい。`,
    hint: m`同じ定数を含む原始関数に、両端の値を代入してみます。`,
    title: "共通の定数は引き算で消える", reason: m`$[2x+C]_{-1}^1=(2+C)-(-2+C)=4$。定積分は一つの数に決まるため $C$ は不要です。`,
    answer: m`不適切です。答えは $4$ です。`,
  },
  "m3-definite-integrals-check-practice-4-v1": {
    kind: "paper", prompt: m`$\int_{-3}^0\dfrac1{x+2}\,dx$ は、連続関数の定積分を原始関数の差で求める公式で計算できますか。理由も答えなさい。`,
    hint: m`分母が $0$ になる点は、積分区間に入りますか。`,
    title: "区間全体を確かめる", reason: m`$x=-2$ は区間 $[-3,0]$ の中にあり、そこで分母が $0$ になります。区間全体で連続ではないので、この公式は使えません。`,
    answer: m`使えません。区間内の $x=-2$ で分母が $0$ です。`,
  },
  "m3-definite-integrals-check-practice-11-v1": {
    kind: "paper", prompt: m`$\int_0^1(5-3x)^2\,dx$ を $t=5-3x$ と置いて書き換えなさい。積分の下端を上端より小さくして表しなさい。`,
    hint: m`端を代入した順と、$dx$ を直したときの符号を両方確認します。`,
    title: "負号と端の逆転を組にする", reason: m`$x=0,1$ に対し $t=5,2$。$dx=-\dfrac13\,dt$ なので、$-\dfrac13\int_5^2t^2\,dt=\dfrac13\int_2^5t^2\,dt$ です。`,
    answer: m`$\dfrac13\int_2^5 t^2\,dt$`,
  },
  "m3-definite-integrals-check-practice-12-v1": {
    kind: "paper", prompt: m`自然対数を使った $\int_e^{e^2}\log x\,dx$ を求めなさい。`,
    hint: m`対数を微分する側にし、残る因子を $1$ と考えます。`,
    title: "部分積分をして両端を代入する", reason: m`$x>0$ で $(\log x)'=\dfrac1x$。部分積分で $[x\log x-x]_e^{e^2}=(2e^2-e^2)-(e-e)=e^2$ です。`,
    answer: m`$e^2$`,
  },
  "m3-definite-integrals-check-practice-14-v1": {
    kind: "paper", prompt: m`$\int_{-1}^1(x^5+6x^2)\,dx$ を、左右の対称性を使って求めなさい。`,
    hint: m`$x$ を $-x$ に替えたとき、符号が変わる項を探します。`,
    title: "奇関数の部分だけが消える", reason: m`対称な区間なので奇関数 $x^5$ の積分は $0$。$6x^2$ は偶関数なので、残りは $2\int_0^1 6x^2\,dx=2[2x^3]_0^1=4$ です。`,
    answer: m`$4$`,
  },
  "m3-definite-integrals-check-practice-22-v1": {
    kind: "paper", prompt: m`$I=\int_0^1e^{-2x^2}\,dx$ を $e^{-2}\le e^{-2x^2}\le1$ から評価し、関数の大小が成り立つ理由も答えなさい。`,
    hint: m`指数が動く範囲と、底が $e$ の指数関数の増減を考えます。`,
    title: "指数から上下の高さを決める", reason: m`$0\le x\le1$ で $-2\le-2x^2\le0$ です。指数関数は増加するため $e^{-2}\le e^{-2x^2}\le1$。長さ $1$ の区間で積分し、$e^{-2}\le I\le1$ です。`,
    answer: m`$e^{-2}\le I\le1$`,
  },
  "m3-definite-integrals-check-practice-23-v1": {
    kind: "paper", prompt: m`$[1,3]$ で連続な $f,g$ は $f\le g$ を満たします。$\int_3^1(-2f)\,dx$ と $\int_3^1(-2g)\,dx$ の大小を理由とともに答えなさい。`,
    hint: m`負の数を掛けた影響と、積分の向きを変えた影響を一つずつ考えます。`,
    title: "二度の反転で元の向きに戻る", reason: m`$-2f\ge-2g$ なので、$1$ から $3$ の積分でも同じ向きです。端を入れ替えると再び反転し、$\int_3^1(-2f)\,dx\le\int_3^1(-2g)\,dx$ です。`,
    answer: m`$\int_3^1(-2f)\,dx\le\int_3^1(-2g)\,dx$`,
  },
  "m3-definite-integrals-check-practice-24-v1": {
    kind: "paper", prompt: m`$1\le x\le2$ で $x\le x^2$ です。$\int_1^2 x\,dx$ と $\int_1^2 x^2\,dx$ を、値を計算せずに比較し、理由を答えなさい。`,
    hint: m`二つの積分で区間と積分の向きが同じか確認します。`,
    title: "区間全体での大小を使う", reason: m`どちらも連続で、$[1,2]$ 全体で $x\le x^2$。同じ向きに積分するので、$\int_1^2 x\,dx\le\int_1^2 x^2\,dx$ です。`,
    answer: m`$\int_1^2 x\,dx\le\int_1^2 x^2\,dx$`,
  },
  "m3-definite-integrals-check-review-1-v1": {
    kind: "paper", prompt: m`$\int3\,dx$ と $\int_2^4 3\,dx$ を求め、二つの答えの意味の違いを説明しなさい。`,
    hint: m`微分すると $3$ になる関数は一つでしょうか。両端を指定したときとも比べます。`,
    title: "関数の集まりと両端の差", reason: m`不定積分 $3x+C$ は任意の定数 $C$ による原始関数の集まりです。定積分は $[3x+C]_2^4=6$。定数が消えて一つの数になります。`,
    answer: m`$3x+C$ は原始関数の集まり、$6$ は数です。`,
  },
  "m3-definite-integrals-check-review-4-v1": {
    kind: "paper", prompt: m`$\int_0^2\dfrac1{x+2}\,dx$ に、閉区間で連続な関数の定積分の公式を使えますか。理由を述べ、使えるなら値も求めなさい。`,
    hint: m`分母が動く範囲を調べてから、原始関数を選びます。`,
    title: "分母が0にならないか調べる", reason: m`区間全体で $x+2\ge2$。分母が $0$ にならず連続なので使えます。$[\log(x+2)]_0^2=\log4-\log2=\log2$ です。`,
    answer: m`使えます。値は $\log 2$ です。`,
  },
  "m3-definite-integrals-check-review-11-v1": {
    kind: "paper", prompt: m`$\int_0^2(5-x)^3\,dx$ を $t=5-x$ で置換して、$t$ の定積分に書き換えなさい。`,
    hint: m`元の下端と上端に対応する値を順に入れ、微分の符号を見ます。`,
    title: "変数と両端を一緒に置き換える", reason: m`$dx=-dt$、$x=0,2$ のとき $t=5,3$。よって $-\int_5^3t^3\,dt$ です。端を逆にすれば $\int_3^5t^3\,dt$ とも書けます。`,
    answer: m`$-\int_5^3 t^3\,dt=\int_3^5 t^3\,dt$`,
  },
  "m3-definite-integrals-check-review-12-v1": {
    kind: "paper", prompt: m`$\int_1^3 xe^x\,dx$ を求めなさい。`,
    hint: m`部分積分で、微分すると次数が下がる因子を選びます。`,
    title: "一次式を微分して積をほどく", reason: m`$x$ を微分し、$e^x$ を積分すると $[xe^x]_1^3-\int_1^3e^x\,dx=[(x-1)e^x]_1^3=2e^3$ です。`,
    answer: m`$2e^3$`,
  },
  "m3-definite-integrals-check-review-14-v1": {
    kind: "paper", prompt: m`$\int_{-2}^2(x^3+x^2+1)\,dx$ を求めなさい。`,
    hint: m`積分区間の両端は、$0$ からどの位置にありますか。`,
    title: "対称な区間で消える項", reason: m`奇関数 $x^3$ の寄与は $0$。$x^2+1$ は偶関数なので、$2\int_0^2(x^2+1)\,dx=2\left(\dfrac83+2\right)=\dfrac{28}3$ です。`,
    answer: m`$\dfrac{28}3$`,
  },
  "m3-definite-integrals-check-review-22-v1": {
    kind: "paper", prompt: m`連続な関数 $f$ が $[-2,2]$ 全体で $-1\le f(x)\le3$ を満たします。$\int_{-2}^2 f(x)\,dx$ を評価しなさい。`,
    hint: m`上下の定数を同じ区間で積分したら、それぞれ何倍になりますか。`,
    title: "定数に区間の長さを掛ける", reason: m`区間の長さは $2-(-2)=4$ です。各辺を積分すると下は $-1\cdot4$、上は $3\cdot4$。よって $-4\le\int_{-2}^2 f(x)\,dx\le12$ です。`,
    answer: m`$-4\le\int_{-2}^2f(x)\,dx\le12$`,
  },
  "m3-definite-integrals-check-review-23-v1": {
    kind: "paper", prompt: m`$[0,4]$ で連続な $f,g$ が $f\ge g$ を満たします。$\int_4^0f\,dx$ と $\int_4^0g\,dx$ の大小を理由とともに答えなさい。`,
    hint: m`小さい端から積分したときの大小を先に考えます。`,
    title: "積分の向きと不等号", reason: m`$0$ から $4$ に積分すると $\int_0^4f\,dx\ge\int_0^4g\,dx$。両辺を $-1$ 倍するので不等号の向きが変わり、$\int_4^0f\,dx\le\int_4^0g\,dx$ です。`,
    answer: m`$\int_4^0f\,dx\le\int_4^0g\,dx$`,
  },
  "m3-definite-integrals-check-review-24-v1": {
    kind: "paper", prompt: m`$\int_0^1x^6\,dx\le\int_0^1x^2\,dx$ を、積分値を計算せずに説明しなさい。`,
    hint: m`二つの関数の差を因数分解して、各因子の符号を調べます。`,
    title: "差が負にならないことを示す", reason: m`$0\le x\le1$ なら $x^2-x^6=x^2(1-x^4)\ge0$。両関数はこの区間で連続なので、積分しても $\int_0^1x^6\,dx\le\int_0^1x^2\,dx$ です。`,
    answer: m`$x^2-x^6=x^2(1-x^4)\ge0$ より成り立ちます。`,
  },
  // 二曲線の間の面積
  "m3-between-curves-practice-5-v1": {
    kind: "paper", prompt: m`$y=x$、$y=x+3$ と $x=-1$、$x=2$ に囲まれた面積を、$x$ の積分で表しなさい。`,
    hint: m`同じ $x$ で二直線の高さを比べます。`,
    title: "縦の帯の高さを式にする", reason: m`上端の高さは $x+3$、下端は $x$。高さの差を左から右へ足すので、面積は $\int_{-1}^{2}\bigl((x+3)-x\bigr)\,dx$ です。`,
    answer: m`$\int_{-1}^{2}\bigl((x+3)-x\bigr)\,dx$`,
  },
  "m3-between-curves-practice-6-v1": {
    kind: "paper", prompt: m`$y=x$、$y=x+2$ と $x=0$、$x=3$ に囲まれた面積を積分で求めなさい。`,
    hint: m`どの $x$ でも、縦の帯の高さを上端と下端の差で表せます。`,
    title: "一定の高さを積分する", reason: m`同じ $x$ で高さの差は $(x+2)-x=2$。面積は $\int_0^3 2\,dx=[2x]_0^3=6$ です。`,
    answer: m`$6$`,
  },
  // 横に切る面積
  "m3-horizontal-area-ready-1-v1": {
    kind: "paper", prompt: m`横の帯の左端が $x=-2$、右端が $x=3$ です。帯の長さを求めなさい。`,
    hint: m`左端を出発し、右端までに増える座標の量を考えます。`,
    title: "右端から左端を引く", reason: m`横の長さは右端と左端の座標の差です。左端が負なので $3-(-2)=5$ です。`,
    answer: m`$5$`,
  },
  "m3-horizontal-area-practice-5-v1": {
    kind: "paper", prompt: m`$x=y,\ x=y+3$ の間で $-1\le y\le1$ の部分の面積を、$y$ で積分する式に表しなさい。`,
    hint: m`一つの高さ $y$ で、どちらの直線が右にありますか。`,
    title: "横の帯の長さを式にする", reason: m`右端は $x=y+3$、左端は $x=y$ です。右から左を引いた長さを下から上へ積み、$\int_{-1}^1\bigl((y+3)-y\bigr)\,dy$ とします。`,
    answer: m`$\int_{-1}^1\bigl((y+3)-y\bigr)\,dy$`,
  },
  "m3-horizontal-area-practice-6-v1": {
    kind: "paper", prompt: m`$x=y,\ x=y+2$ の間で $0\le y\le3$ の部分の面積を、$y$ で積分して求めなさい。`,
    hint: m`同じ高さでの二つの $x$ の差が、横の帯の長さです。`,
    title: "一定の長さの帯を積む", reason: m`右端から左端を引くと $(y+2)-y=2$。面積は $\int_0^3 2\,dy=[2y]_0^3=6$ です。`,
    answer: m`$6$`,
  },
  // 断面積から体積へ
  "m3-cross-section-volume-practice-1-v1": {
    kind: "paper", prompt: m`$0\le x\le2$ で、$x$ 軸に垂直な断面が底辺 $2x$、高さ $3x$ の三角形です。立体の体積を定積分の式で表しなさい。`,
    hint: m`薄く切った一枚について、厚さを掛ける前に必要な量を考えます。`,
    title: "三角形の断面積を積み重ねる", reason: m`断面積は $\dfrac12\cdot 2x\cdot 3x=3x^2$ です。$x$ に沿ってこの面積を積分するので、体積は $\int_0^2 3x^2\,dx$ です。`,
    answer: m`$\int_0^2 3x^2\,dx$`,
  },
  "m3-cross-section-volume-practice-5-v1": {
    kind: "paper", prompt: m`$x$ の単位をメートル、断面積 $A(x)$ の単位を平方メートルとします。$\int_0^3 A(x)\,dx$ の単位を理由とともに答えなさい。`,
    hint: m`薄い一枚の体積を考えて、$dx$ が表す量に注目します。`,
    title: "厚さにも単位がある", reason: m`一枚の体積は断面積と厚さの積です。$\mathrm{m}^2\cdot\mathrm{m}=\mathrm{m}^3$ なので、これを足した体積の単位は立方メートルです。`,
    answer: m`立方メートル（$\mathrm{m}^3$）。面積に厚さを掛けて足すためです。`,
  },
  // 円環の断面と回転体
  "m3-washer-volume-ready-1-v1": {
    kind: "paper", prompt: m`外側の半径が $5$、内側の半径が $2$ の円環の面積を、式に表して求めなさい。`,
    hint: m`内側に空いた穴を、円の面積として考えます。`,
    title: "二つの円の面積の差をとる", reason: m`外側の円の面積は $25\pi$、穴の面積は $4\pi$。円環の面積は $\pi(5^2-2^2)=21\pi$ です。`,
    answer: m`$\pi(5^2-2^2)=21\pi$`,
  },
  // 回転軸と積分方向
  "m3-rotation-direction-practice-5-v1": {
    kind: "paper", prompt: m`$0\le x\le2,\ x^2\le y\le4$ の領域を $y$ 軸の周りに一回転します。横に切り、体積を定積分の式で表しなさい。`,
    hint: m`高さ $y$ を固定して、その高さにある横の線分の右端を調べます。`,
    title: "横の長さを円板の半径にする", reason: m`$0\le y\le4$ で $0\le x\le\sqrt y$ です。回転軸から右端までの距離は $\sqrt y$ なので、断面積は $\pi y$。体積は $\pi\int_0^4 y\,dy$ です。`,
    answer: m`$\pi\int_0^4 y\,dy$`,
  },
  // 曲線の長さと小線分
  "m3-graph-length-practice-4-v1": {
    kind: "paper", prompt: m`$y=\dfrac23 x^{\frac32}$（$0\le x\le3$）の曲線の長さを積分で求めなさい。`,
    hint: m`弧長の公式で、導関数を二乗したときに残る式を見ます。`,
    title: "傾きから微小な長さを作る", reason: m`$y'=\sqrt x$ より $\sqrt{1+(y')^2}=\sqrt{1+x}$。長さは $\int_0^3\sqrt{1+x}\,dx=\left[\dfrac23(1+x)^{\frac32}\right]_0^3=\dfrac{14}3$ です。`,
    answer: m`$\dfrac{14}3$`,
  },
  "m3-graph-length-review-2-v1": {
    kind: "paper", prompt: m`$y=\sqrt{1-x^2}$（$0\le x\le\dfrac{\sqrt2}{2}$）の曲線の長さを、弧長の公式を使って求めなさい。`,
    hint: m`$\sqrt{1+(y')^2}$ を整理し、根号を外せる三角関数の置換を考えます。`,
    first: { title: "傾きの二乗を使って整理する", text: m`$y'=-\dfrac{x}{\sqrt{1-x^2}}$。$\sqrt{1+(y')^2}=\dfrac1{\sqrt{1-x^2}}$ なので、求める長さは $\int_0^{\frac{\sqrt2}{2}}\dfrac1{\sqrt{1-x^2}}\,dx$ です。` },
    title: "円弧を角度で測る", reason: m`$x=\sin t$ と置くと $0\le t\le\dfrac\pi4$ で $\cos t>0$。$dx=\cos t\,dt$、$\sqrt{1-x^2}=\cos t$ なので、長さは $\int_0^{\frac\pi4}1\,dt=\dfrac\pi4$ です。`,
    answer: m`$\dfrac\pi4$`,
  },
  // 媒介変数と面積の向き
  "m3-parametric-area-practice-6-v1": {
    kind: "paper", prompt: m`$x=3\cos t,\ y=3\sin t$（$0\le t\le\dfrac\pi2$）の曲線と両座標軸で囲まれた面積を、$t$ で積分して求めなさい。`,
    hint: m`$t$ が増えるときに $x$ が増えるか減るかで、帯の幅の符号を決めます。`,
    first: {title:"",text:m`$(3,0)$ から $(0,3)$ へ左に進みます。帯の幅は $-\Delta x$ です。`,drawing:{kind:"parametric-strip",task:{kind:"ellipse",width:3,height:3,left:true}}},
    title: "左へ進むときの帯の幅", reason: m`$x'=-3\sin t$ なので、面積は $-\int_0^{\frac\pi2}y\,x'\,dt=9\int_0^{\frac\pi2}\sin^2t\,dt$。$\sin^2t=\dfrac{1-\cos2t}2$ より $\dfrac{9\pi}4$ です。`,
    answer: m`$\dfrac{9\pi}4$`,
  },
  // 変位と道のり
  "m3-displacement-distance-ready-1-v1": {
    kind: "paper", prompt: m`直線上を動く物体の初めの位置が $-2$ メートル、終わりの位置が $3$ メートルです。変位を求めなさい。`,
    hint: m`出発点を基準にして、最後に位置がどれだけ変わったかを考えます。`,
    title: "位置の差から変位を求める", reason: m`変位は位置の変化です。$3-(-2)=5$ より、変位は $5$ メートルです。`,
    answer: m`$5$ メートル`,
  },
  // 積分の応用の総確認
  "m3-integral-applications-check-practice-9-v1": {
    kind: "paper", prompt: m`$0\le x\le1$ で、$x$ 軸に垂直な断面が底辺 $4x$、高さ $x$ の三角形です。立体の体積を定積分の式で表しなさい。`,
    hint: m`積み重ねるのは辺の長さですか、断面の面積ですか。`,
    title: "断面積を積分する", reason: m`三角形の面積は $\dfrac12\cdot4x\cdot x=2x^2$。これに薄い一枚の厚さを掛けて足すので、体積は $\int_0^1 2x^2\,dx$ です。`,
    answer: m`$\int_0^1 2x^2\,dx$`,
  },
  "m3-integral-applications-check-practice-10-v1": {
    kind: "paper", prompt: m`$0\le x\le2$ で、$x$ 軸に垂直な断面の面積が $x+1$ です。立体の体積を求めなさい。`,
    hint: m`どの量がすでに面積として与えられていますか。`,
    title: "断面積をそのまま積分する", reason: m`$x+1$ は面積なので、体積は $\int_0^2(x+1)\,dx=\left[\dfrac{x^2}2+x\right]_0^2=4$ です。`,
    answer: m`$4$`,
  },
  "m3-integral-applications-check-practice-15-v1": {
    kind: "paper", prompt: m`$0\le x\le1,\ 2x^2\le y\le2$ の領域を $y$ 軸の周りに一回転します。横に切って、体積を定積分の式で表しなさい。`,
    hint: m`横の帯を回すために、$2x^2\le y$ から右端の $x$ を求めます。`,
    title: "高さごとの半径を求める", reason: m`$0\le y\le2$ のとき $0\le x\le\sqrt{\dfrac y2}$ です。円板の半径は $\sqrt{\dfrac y2}$ で断面積は $\dfrac{\pi y}2$。体積は $\dfrac\pi2\int_0^2 y\,dy$ です。`,
    answer: m`$\dfrac\pi2\int_0^2 y\,dy$`,
  },
  "m3-integral-applications-check-practice-18-v1": {
    kind: "paper", prompt: m`$y=\dfrac43x^{\frac32}$（$0\le x\le2$）の曲線の長さを積分で求めなさい。`,
    hint: m`導関数の二乗で、根号を含む式がどこまで簡単になりますか。`,
    title: "根号の中の一次式に合わせる", reason: m`$y'=2\sqrt x$ より長さは $\int_0^2\sqrt{1+4x}\,dx$。$u=1+4x$ と置くと $\dfrac14\int_1^9\sqrt u\,du=\left[\dfrac{u^{\frac32}}6\right]_1^9=\dfrac{13}3$ です。`,
    answer: m`$\dfrac{13}3$`,
  },
  "m3-integral-applications-check-practice-20-v1": {
    kind: "paper", prompt: m`$t$ が $-1$ から $1$ まで増えるとき、点 $(5t^2,12t^2)$ が進む道のりと、重なりを一度だけ数えた図形の長さを求めなさい。`,
    hint: m`$t^2$ が $t=0$ の前後でどう変わるか、始点・折り返す点・終点を比べます。`,
    first: { title: "同じ線分を二度通る", text: m`$t^2$ は $1$ から $0$ まで減り、再び $1$ まで増えます。どちらの座標も同じ割合で変わるため、$(5,12)$ と原点を結ぶ線分を往復します。` },
    title: "片道と往復を区別する", reason: m`速さは $\sqrt{(10t)^2+(24t)^2}=26\lvert t\rvert$。線分の長さは片道で $\int_0^1 26t\,dt=13$、道のりは $2\cdot13=26$ です。`,
    answer: m`道のり $26$、図形の長さ $13$。`,
  },
  "m3-integral-applications-check-practice-22-v1": {
    kind: "paper", prompt: m`$x=4\sin t,\ y=4\cos t$（$0\le t\le\dfrac\pi2$）の曲線と両座標軸で囲まれた面積を、$t$ で積分して求めなさい。`,
    hint: m`$t$ が増える向きと、面積を左から右へ足す向きが一致するか確認します。`,
    first: {title:"",text:m`$(0,4)$ から $(4,0)$ へ右に進みます。帯の幅は $\Delta x$ です。`,drawing:{kind:"parametric-strip",task:{kind:"ellipse",width:4,height:4,left:false}}},
    title: "右へ進むときはそのまま足す", reason: m`$x'=4\cos t\ge0$ より右へ進みます。面積は $\int_0^{\frac\pi2}y\,x'\,dt=16\int_0^{\frac\pi2}\cos^2t\,dt$。$\cos^2t=\dfrac{1+\cos2t}2$ なので $4\pi$ です。`,
    answer: m`$4\pi$`,
  },
  "m3-integral-applications-check-review-9-v1": {
    kind: "paper", prompt: m`$0\le x\le2$ で、$x$ 軸に垂直な断面が一辺 $x+2$ の正方形です。立体の体積を定積分の式で表しなさい。`,
    hint: m`与えられたのは一辺の長さです。薄く切った一枚の面積を考えます。`,
    title: "正方形を積み重ねる", reason: m`一辺 $x+2$ の正方形の面積は $(x+2)^2$。体積はこれを $x$ で積分した $\int_0^2(x+2)^2\,dx$ です。`,
    answer: m`$\int_0^2 (x+2)^2\,dx$`,
  },
  "m3-integral-applications-check-review-10-v1": {
    kind: "paper", prompt: m`$0\le x\le1$ で、$x$ 軸に垂直な断面が一辺 $x+2$ の正方形です。立体の体積を求めなさい。`,
    hint: m`積分するのは一辺の長さから求めた断面積です。`,
    title: "断面積を積分して差をとる", reason: m`一辺を二乗すると断面積は $(x+2)^2$。体積は $\int_0^1(x+2)^2\,dx=\left[\dfrac{(x+2)^3}3\right]_0^1=\dfrac{27-8}3=\dfrac{19}3$ です。`,
    answer: m`$\dfrac{19}3$`,
  },
  "m3-integral-applications-check-review-15-v1": {
    kind: "paper", prompt: m`$0\le y\le3,\ 0\le x\le2\sqrt y$ の領域を $y$ 軸の周りに一回転します。体積を $y$ で積分する式に表しなさい。`,
    hint: m`回転軸から外側の端までの距離が、そのまま読めます。`,
    title: "半径の係数も含めて二乗する", reason: m`半径は $2\sqrt y$。円板の面積は $\pi(2\sqrt y)^2=4\pi y$ なので、体積は $4\pi\int_0^3 y\,dy$ です。`,
    answer: m`$4\pi\int_0^3 y\,dy$`,
  },
  "m3-integral-applications-check-review-18-v1": {
    kind: "paper", prompt: m`$y=\sqrt{1-x^2}$（$0\le x\le\dfrac{\sqrt2}2$）の曲線の長さを、弧長の公式を使って求めなさい。`,
    hint: m`導関数の二乗に $1$ を足してから、通分してみます。`,
    first: { title: "導関数から弧長の式を作る", text: m`$y'=-\dfrac{x}{\sqrt{1-x^2}}$ なので $\sqrt{1+(y')^2}=\dfrac1{\sqrt{1-x^2}}$。長さは $\int_0^{\frac{\sqrt2}2}\dfrac1{\sqrt{1-x^2}}\,dx$ です。` },
    title: "円弧に合う置換を使う", reason: m`$x=\sin t$ と置くと $0\le t\le\dfrac\pi4$。$\cos t>0$ なので $\sqrt{1-x^2}=\cos t$、$dx=\cos t\,dt$ です。したがって長さは $\int_0^{\frac\pi4}1\,dt=\dfrac\pi4$ です。`,
    answer: m`$\dfrac\pi4$`,
  },
  "m3-integral-applications-check-review-20-v1": {
    kind: "paper", prompt: m`$x=2\cos t,\ y=2\sin t$（$0\le t\le\pi$）で表される曲線の長さを求めなさい。`,
    hint: m`縦と横の変化率から、点が進む速さを求めます。`,
    title: "一定の速さを積分する", reason: m`$x'=-2\sin t$、$y'=2\cos t$ より、速さは $\sqrt{4(\sin^2 t+\cos^2 t)}=2$ です。上半円を一度だけたどるので、長さは $\int_0^\pi2\,dt=2\pi$ です。`,
    answer: m`$2\pi$`,
  },
  "m3-integral-applications-check-review-22-v1": {
    kind: "paper", prompt: m`$x=2-2t^2,\ y=t$（$0\le t\le1$）の曲線と両座標軸で囲まれた面積を、$t$ で積分して求めなさい。`,
    hint: m`両端の座標を求め、$t$ が増えるときの進む向きを確かめます。`,
    first: {title:"",text:m`$(2,0)$ から $(0,1)$ へ進むと $\Delta x<0$。帯の幅は $-\Delta x$ です。`,drawing:{kind:"parametric-strip",task:{kind:"power",width:2,height:1,left:true,xPower:2,yPower:1}}},
    title: "横の移動量を正の幅にする", reason: m`微小な幅は $-dx=4t\,dt$ です。高さは $t$ なので、面積は $\int_0^14t^2\,dt=\dfrac43$ です。`,
    answer: m`$\dfrac43$`,
  },
} satisfies Record<string, ReviewAlternate>;
