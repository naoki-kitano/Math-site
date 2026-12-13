import {reduceFraction} from "./rational-reduction";
import type { ReviewAlternate } from "./review-alternates";
import {monotoneReview} from "./variation-exercises";
const m = String.raw;

export const practiceAlternatesM2 = {
  // 三次式を展開する
  "cubic-expansion-2-v1": {
    kind: "number", prompt: m`$(x-2)^3$ を展開したときの $x^2$ の係数は？`, correct: -6,
    hint: m`どの括弧から定数を選びますか。`,
    title: "定数を一つだけ選ぶ", reason: m`$x$ を二つ、$-2$ を一つ選びます。$-2$ を選ぶ位置は $3$ 通りなので、係数は $3\cdot(-2)=-6$ です。`,
    answer: m`$-6$`,
  },
  "cubic-expansion-3-v1": {
    kind: "number", prompt: m`$(1-3x)^3$ を展開したときの $x^3$ の係数は？`, correct: -27,
    hint: m`三つの括弧すべてから $x$ を含む項を選びます。`,
    title: "最高次の項を作る", reason: m`$x^3$ を作れるのは $(-3x)^3$ だけです。係数は $(-3)^3=-27$ です。`,
    answer: m`$-27$`,
  },
  "cubic-expansion-8-v1": {
    kind: "choice", prompt: m`$(x-2)^3$ を展開したときの $x$ の項は？`,
    correct: 1, options: [m`$-12x$`, m`$12x$`, m`$6x$`],
    hint: m`$x$ を一つ選んだら、残りの二つから何を選びますか。`,
    title: "残りの定数の符号を見る", reason: m`$x$ を選ぶ位置は $3$ 通りです。残りはどちらも $-2$ なので、$3x(-2)^2=12x$ です。`,
    answer: m`$12x$`,
  },
  // 三次式を因数分解する
  "cubic-factorization-2-v1": {
    kind: "number", prompt: m`$x^3+27=(x+3)(x^2-3x+\square)$ の空欄に入る数は？`, correct: 9,
    hint: m`積の定数項に注目します。`,
    title: "定数項を合わせる", reason: m`右辺の定数項は $3$ と空欄の積です。それが $27$ になるので空欄は $9$ です。`,
    answer: m`$9$`,
  },
  "cubic-factorization-3-v1": {
    kind: "choice", prompt: m`$x^3-125$ の因数はどれですか。`,
    correct: 2, options: [m`$x+5$`, m`$x-25$`, m`$x-5$`],
    hint: m`$125$ をある数の三乗で表します。`,
    title: "三乗の差を見つける", reason: m`$125=5^3$ なので $x^3-125=(x-5)(x^2+5x+25)$ です。選択肢のうち因数は $x-5$ です。`,
    answer: m`$x-5$`,
  },
  "cubic-factorization-7-v1": {
    kind: "paper", prompt: m`$2x^3-16$ を因数分解しなさい。`,
    hint: m`共通因数をくくり、残った定数を三乗で表します。`,
    title: "三乗の差に直す", reason: m`$2$ でくくると $2(x^3-8)$ です。$8=2^3$ なので、$2(x-2)(x^2+2x+4)$ となります。`,
    answer: m`$2(x-2)(x^2+2x+4)$`,
  },
  // 二項定理の意味
  "binomial-meaning-2-v1": {
    kind: "number", prompt: m`$(x+1)^5$ の展開で $x^3$ を作るには、$1$ を何個選びますか。`, correct: 2,
    hint: m`一つの括弧から選ぶのは $x$ か $1$ の一方です。`,
    title: "残りの括弧を数える", reason: m`$5$ 個の括弧のうち $3$ 個から $x$ を選ぶので、$1$ を選ぶのは $5-3=2$ 個です。`,
    answer: m`$2$`,
  },
  "binomial-meaning-3-v1": {
    kind: "number", prompt: m`$(x+3)^5$ の展開で、$3$ を三つ、$x$ を二つ選びます。この一通りで選んだ数 $3$ だけの積は？`, correct: 27,
    hint: m`選ぶ位置の数は掛けず、一通りの積を考えます。`,
    title: "選んだ数だけを掛ける", reason: m`選んだ $3$ が三つあるので、$3\cdot3\cdot3=27$ です。`,
    answer: m`$27$`,
  },
  "binomial-meaning-8-v1": {
    kind: "choice", prompt: m`$(a+b)^6$ で $b$ を二つ選んだとき、一通りの積は？`,
    correct: 0, options: [m`$a^4b^2$`, m`$a^2b^4$`, m`$15a^4b^2$`],
    hint: m`残りの括弧からはすべて $a$ を選びます。`,
    title: "一通りに含まれる文字を数える", reason: m`$6-2=4$ 個の $a$ と $2$ 個の $b$ を掛けた $a^4b^2$ です。組合せの数は、同じ項をまとめるときに掛けます。`,
    answer: m`$a^4b^2$`,
  },
  "binomial-meaning-9-v1": {
    kind: "number", prompt: m`$(x+2)^4$ の定数項は？`, correct: 16,
    hint: m`$x$ を含まない積になる選び方を考えます。`,
    title: "すべての括弧から定数を選ぶ", reason: m`定数だけの積にはどの括弧からも $2$ を選びます。したがって $2^4=16$ です。`,
    answer: m`$16$`,
  },
  // 必要な項・係数を取り出す
  "binomial-coefficient-2-v1": {
    kind: "number", prompt: m`$(x+3)^6$ で $x^2$ を作るには、$3$ を何個選びますか。`, correct: 4,
    hint: m`展開前の括弧は全部で何個ありますか。`,
    title: "文字を選ばない位置を数える", reason: m`$x$ を選ぶのは $2$ か所です。残りの $6-2=4$ か所から $3$ を選びます。`,
    answer: m`$4$`,
  },
  "binomial-coefficient-3-v1": {
    kind: "number", prompt: m`$(x-1)^5$ の展開で $x$ を一つ選びます。残りの定数の積 $(-1)^4$ は？`, correct: 1,
    hint: m`負の数を二つずつ組にします。`,
    title: "負号を二つずつ組にする", reason: m`$(-1)^2=1$ が二組なので、$(-1)^4=1$ です。`,
    answer: m`$1$`,
  },
  "binomial-coefficient-9-v1": {
    kind: "number", prompt: m`$(3x-2)^5$ の定数項は？`, correct: -32,
    hint: m`$x$ を含まない項だけを選び、負号の個数を確かめます。`,
    title: "負の定数を繰り返し掛ける", reason: m`$5$ 個の括弧すべてから $-2$ を選びます。奇数乗なので $(-2)^5=-32$ です。`,
    answer: m`$-32$`,
  },
  // 多項式の割り算
  "polynomial-division-2-v1": {
    kind: "choice", prompt: m`$6x^2-x+2$ を $2x+1$ で割るとき、商の最初の項は？`,
    correct: 1, options: [m`$2x$`, m`$3x$`, m`$3$`],
    hint: m`割る式の先頭の項に何を掛ければ $6x^2$ になりますか。`,
    title: "最高次の項を消す", reason: m`$2x\cdot3x=6x^2$ となるので、最初に立てる商は $3x$ です。`,
    answer: m`$3x$`,
  },
  "polynomial-division-3-v1": {
    kind: "choice", prompt: m`多項式を $x^2-4$ で割ったとき、余りになり得るのはどれですか。`,
    correct: 2, options: [m`$x^3$`, m`$x^2+1$`, m`$5-x$`],
    hint: m`割る式と余りの次数を比べます。`,
    title: "さらに割れるかを調べる", reason: m`割る式は二次式なので、二次以上の項はまだ割れます。選択肢のうち次数が $2$ 未満なのは $5-x$ です。`,
    answer: m`$5-x$`,
  },
  "polynomial-division-9-v1": {
    kind: "choice", prompt: m`多項式 $P$ を $x-2$ で割ると $P=(x-2)Q-3$ でした。$Q$ が商のとき、余りは？`,
    correct: 0, options: [m`$-3$`, m`$3$`, m`$x-2$`],
    hint: m`割る式と商の積に、何を加える形になっていますか。`,
    title: "積の後に残る量を読む", reason: m`$P-(x-2)Q=-3$ なので、余りは符号も含めて $-3$ です。`,
    answer: m`$-3$`,
  },
  // 分数式を約分する
  "r-guide-factor-v1": {
    kind: "number", prompt: m`$x^2+3x-10=(x+5)(x+\square)$ の空欄に入る数は？`, correct: -2,
    hint: m`右辺の定数どうしを掛けた値を左辺と比べます。`,
    title: "定数の積と和を合わせる", reason: m`$5$ と掛けて $-10$ になる数は $-2$ です。和も $5+(-2)=3$ なので空欄は $-2$ です。`,
    answer: m`$-2$`,
  },
  "r-practice-1-v1": {
    kind: "paper", prompt: m`$\dfrac{(x+2)(x-5)}{x+2}$ を簡単にし、使えない値も書きなさい。`,
    hint: m`元の分母が $0$ になる値を、約分の前に調べます。`,
    steps:[reduceFraction({shared:-2,top:5})],
    answer: m`$x-5$、ただし $x\ne-2$。`,
  },
  "r-practice-5-v1": {
    kind: "choice", prompt: m`$\dfrac{x^2+5x}{x}$ で、$x\ne0$ のとき、$x$ を消して $x+5x$ としてよいですか。`,
    correct: 1, options: [m`よい。`, m`よくない。`],
    hint: m`分子を積に直すと、何が共通因数ですか。`,
    title: "分子全体を同じ数で割る", reason: m`よくありません。分子は $x(x+5)$ です。両方の項にある $x$ をくくって約分すると $x+5$ です。`,
    answer: m`よくない。`,
  },
  "r-practice-6-v1": {
    kind: "choice", prompt: m`$\dfrac{x^2-4}{x+2}=x-2$ と約分しました。元の式に $x=2$ を代入できますか。`,
    correct: 0, options: [m`代入できる。`, m`代入できない。`],
    hint: m`元の分母が $0$ になる値を確かめます。`,
    title: "代入する数の符号に注意する", reason: m`代入できます。元の分母は $2+2=4$ です。分母が $0$ になるのは $x=-2$ のときです。`,
    answer: m`代入できる。`,
  },
  // 分数式の掛け算・割り算
  "rational-product-3-v1": {
    kind: "choice", prompt: m`各分母は $0$ でないとします。$\dfrac{x+1}{x-3}\cdot\dfrac{x+2}{x+1}$ で約分する因数は？`,
    correct: 2, options: [m`$x-3$`, m`$x+2$`, m`$x+1$`],
    hint: m`分子どうし、分母どうしを掛けた形で考えます。`,
    title: "上下に共通する因数を見る", reason: m`積全体の分子と分母のどちらにも $x+1$ があるので、約分する因数は $x+1$ です。`,
    answer: m`$x+1$`,
  },
  // 分数式の足し算・引き算
  "rational-sum-0-v1": {
    kind: "choice", prompt: m`$x\ne0$ のとき、$\dfrac{2}{x}+\dfrac{3}{x}$ は？`,
    correct: 1, options: [m`$\dfrac{5}{2x}$`, m`$\dfrac{5}{x}$`, m`$\dfrac{6}{x}$`],
    hint: m`分母が共通なら、何を足せばよいですか。`,
    title: "同じ大きさの分数をまとめる", reason: m`$\dfrac1x$ が合わせて $2+3=5$ 個分です。したがって $\dfrac5x$ です。`,
    answer: m`$\dfrac{5}{x}$`,
  },
  "rational-sum-2-v1": {
    kind: "choice", prompt: m`$\dfrac{1}{x-2}$ の分母を $(x-2)(x+3)$ に直すと、分子は何ですか。$x\ne2,-3$ とします。`,
    correct: 1, options: [m`$x-2$`, m`$x+3$`, m`$x+1$`],
    hint: m`分母に新しく掛けた因数を見つけます。`,
    title: "分子にも同じ因数を掛ける", reason: m`分母に掛けたのは $x+3$ です。分数の値を変えないため、分子も $1\cdot(x+3)=x+3$ にします。`,
    answer: m`$x+3$`,
  },
  "rational-sum-3-v1": {
    kind: "number", prompt: m`$x\ne2,-3$ のとき、$\dfrac1{x-2}-\dfrac1{x+3}$ を分母 $(x-2)(x+3)$ の一つの分数にすると、分子は？`, correct: 5,
    hint: m`通分した後、引く側の分子全体に括弧を付けます。`,
    title: "分子の差をとる", reason: m`通分すると、分子は順に $x+3$ と $x-2$。差は $(x+3)-(x-2)=5$ です。`,
    answer: m`$5$`,
  },
  "rational-sum-9-v1": {
    kind: "paper", prompt: m`$\dfrac{2x}{x+3}+\dfrac{6}{x+3}$ を簡単にし、使えない値も書きなさい。`,
    hint: m`分子を足してくくり、元の分母と見比べます。`,
    title: "分母の条件を残して約分する", reason: m`$x=-3$ は使えません。分子は $2x+6=2(x+3)$ なので、$x\ne-3$ では $x+3$ を約分して $2$ です。`,
    answer: m`$2$、ただし $x\ne-3$。`,
  },
  // 恒等式と方程式
  "identities-2-v1": {
    kind: "number", prompt: m`$ax-1=-4x-1$ が $x$ についての恒等式になるとき、$a$ は？`, correct: -4,
    hint: m`どの $x$ でも成り立つために、両辺のどこが一致する必要がありますか。`,
    title: "同じ次数の係数を比べる", reason: m`定数項はどちらも $-1$ です。$x$ の係数も一致するので $a=-4$ です。`,
    answer: m`$-4$`,
  },
  "identities-3-v1": {
    kind: "number", prompt: m`$3(x-2)+b=3x+4$ が $x$ についての恒等式になるとき、$b$ は？`, correct: 10,
    hint: m`左辺を展開して、文字を含まない部分を集めます。`,
    title: "定数項を一致させる", reason: m`左辺は $3x-6+b$ です。定数項を比べると $-6+b=4$ なので、$b=10$ です。`,
    answer: m`$10$`,
  },
  "identities-4-v1": {
    kind: "choice", prompt: m`実数 $x$ の値にかかわらず成り立つ等式を選びなさい。`,
    correct: 2, options: [m`$(x-2)^2=x^2-4$`, m`$x^2=2x$`, m`$(x-2)^2=x^2-4x+4$`],
    hint: m`左右を展開し、同じ次数の係数がすべて並ぶかを見ます。`,
    title: "すべての係数を比べる", reason: m`$(x-2)(x-2)=x^2-4x+4$ です。他の二式は左右の係数が違うので、恒等式は $(x-2)^2=x^2-4x+4$ です。`,
    answer: m`$(x-2)^2=x^2-4x+4$`,
  },
  "identities-5-v1": {
    kind: "paper", prompt: m`$ax+b=5-2x$ が $x$ についての恒等式となる定数 $a,b$ を求め、確かめなさい。`,
    hint: m`右辺を、左辺と同じ次数の順に並べます。`,
    title: "係数を合わせて戻す", reason: m`右辺は $-2x+5$ なので $a=-2,\ b=5$ です。左辺に戻すと $-2x+5=5-2x$ となり、どの $x$ でも一致します。`,
    answer: m`$a=-2,\ b=5$`,
  },
  "identities-8-v1": {
    kind: "choice", prompt: m`二つの多項式の値が $x=1$ で一致しました。これだけで、二つが等しいという式は恒等式と分かりますか。`,
    correct: 0, options: [m`分からない。`, m`恒等式と分かる。`],
    hint: m`その値だけで一致する例を探します。`,
    title: "一つの値では足りない", reason: m`分かりません。例えば $x$ と $x^2$ は $x=1$ では一致しますが、$x=2$ では $2$ と $4$ に分かれます。`,
    answer: m`分からない。`,
  },
  // 等式を証明する
  "equalities-1-v1": {
    kind: "choice", prompt: m`「$a-b=2$ なら $a^2-b^2=2(a+b)$」の証明で、初めから成り立つとして使えるのはどれですか。`,
    correct: 1, options: [m`証明する等式そのもの`, m`仮定の $a-b=2$`, m`確かめた数値例だけ`],
    hint: m`「なら」の前と後で、仮定と結論を分けます。`,
    title: "仮定から結論へ進む", reason: m`与えられた仮定は $a-b=2$ です。これを $(a-b)(a+b)$ に使うと、証明したい $2(a+b)$ が得られます。`,
    answer: m`仮定の $a-b=2$`,
  },
  "equalities-2-v1": {
    kind: "number", prompt: m`$(x-3)^2-x^2$ を展開したときの $x$ の係数は？`, correct: -6,
    hint: m`一次の項は、二つの括弧から $x$ と $-3$ を選んだ積です。`,
    title: "一次の項を取り出す", reason: m`$(x-3)^2=x^2-6x+9$ です。$x^2$ を引いても $-6x$ は残るので、係数は $-6$ です。`,
    answer: m`$-6$`,
  },
  "equalities-3-v1": {
    kind: "choice", prompt: m`$a-b=3$ のとき、$a^2+b^2$ と等しく、差 $a-b$ にそのまま $3$ を代入できる式はどれですか。`,
    correct: 2, options: [m`$(a+b)^2-2ab$`, m`$(a-b)^2-2ab$`, m`$(a-b)^2+2ab$`],
    hint: m`差の二乗を展開し、余分な項を消します。`,
    title: "条件と同じまとまりを作る", reason: m`$(a-b)^2=a^2-2ab+b^2$ です。$2ab$ を足した $(a-b)^2+2ab$ なら $a^2+b^2$ に等しく、差に $3$ を代入できます。`,
    answer: m`$(a-b)^2+2ab$`,
  },
  "equalities-8-v1": {
    kind: "paper", prompt: m`$x\ne0,-3$ のとき、$\dfrac1x-\dfrac1{x+3}=\dfrac{3}{x(x+3)}$ を証明しなさい。`,
    hint: m`右辺の分母を目標に、左辺を通分します。`,
    title: "共通分母で差をとる", reason: m`条件より $x(x+3)\ne0$ です。左辺をこの分母にそろえると、分子は $(x+3)-x=3$ です。よって左辺は $\dfrac3{x(x+3)}$ で右辺に一致します。`,
    answer: m`左辺を通分すると $\dfrac{3}{x(x+3)}$ です。`,
  },
  "equalities-9-v1": {
    kind: "choice", prompt: m`実数 $A,B$ について $B-A=0$ を示しました。必ず成り立つのは？`,
    correct: 1, options: [m`$A=-B$`, m`$A=B$`, m`$A=B=0$`],
    hint: m`両辺に $A$ を加えます。`,
    title: "差が表すものを読む", reason: m`$B-A=0$ の両辺に $A$ を加えると $B=A$ です。差が $0$ なので $A=B$ といえます。`,
    answer: m`$A=B$`,
  },
  // 不等式を証明する
  "inequalities-2-v1": {
    kind: "choice", prompt: m`$6x\le x^2+9$ を示すには、どちらの差が $0$ 以上と示せばよいですか。`,
    correct: 1, options: [m`$6x-(x^2+9)$`, m`$x^2+9-6x$`],
    hint: m`大きいと示したい側から、小さいと示したい側を引きます。`,
    title: "不等号の向きから差を決める", reason: m`両辺から $6x$ を引くと $0\le x^2+9-6x$ です。調べる差は $x^2+9-6x$ です。`,
    answer: m`$x^2+9-6x$`,
  },
  "inequalities-3-v1": {
    kind: "number", prompt: m`$(x+3)^2=0$ となる $x$ は？`, correct: -3,
    hint: m`どんな数を二乗すると $0$ になりますか。`,
    title: "二乗する前に戻る", reason: m`二乗して $0$ になるのは $0$ だけです。$x+3=0$ から $x=-3$ です。`,
    answer: m`$-3$`,
  },
  "inequalities-9-v1": {
    kind: "choice", prompt: m`実数 $x$ について $A-B=2(x+4)^2$ です。$A=B$ となる $x$ はありますか。`,
    correct: 0, options: [m`ある。`, m`ない。`],
    hint: m`差が $0$ になるかを確かめます。`,
    title: "差を小さくできる限界を見る", reason: m`あります。$x=-4$ を入れると $2(x+4)^2=0$ となり、$A=B$ です。`,
    answer: m`ある。`,
  },
  // 相加平均・相乗平均
  "amgm-2-v1": {
    kind: "number", prompt: m`$x>0$ のとき、$\dfrac9x\cdot x$ の値は？`, correct: 9,
    hint: m`分子全体と分母に共通する因数を見ます。`,
    title: "共通因数を約分する", reason: m`$x>0$ なので $x\ne0$ です。$\dfrac{9x}{x}$ の $x$ を約分すると $9$ です。`,
    answer: m`$9$`,
  },
  "amgm-3-v1": {
    kind: "number", prompt: m`$x=\dfrac{25}{x}$ を満たす正の $x$ は？`, correct: 5,
    hint: m`分母を払った後、符号の条件を使います。`,
    title: "正の解を選ぶ", reason: m`両辺に $x$ を掛けると $x^2=25$。$x>0$ なので $x=5$ です。`,
    answer: m`$5$`,
  },
  "amgm-8-v1": {
    kind: "choice", prompt: m`$x>1$ のとき、$x-1$ と $\dfrac2x$ に正の二数の相加平均・相乗平均の関係を使えますか。`,
    correct: 0, options: [m`使える。`, m`どちらも正とは限らない。`],
    hint: m`二つの式の符号を別々に調べます。`,
    title: "正である条件を確かめる", reason: m`$x>1$ から $x-1>0$ です。$x$ 自体も正なので $\dfrac2x>0$ です。両方とも正で、使えます。`,
    answer: m`使える。`,
  },
  "amgm-9-v1": {
    kind: "choice", prompt: m`$x>0$ で $x+\dfrac9x\ge6$ を示しました。最小値を決めるには、これで十分ですか。`,
    correct: 1, options: [m`この不等式だけで最小値は $6$ といえる。`, m`等号が成り立つ値を確かめる必要がある。`],
    hint: m`下回らないことと、実際にその値をとることを分けます。`,
    title: "等号を実現する値を探す", reason: m`まだ等号の確認が必要です。$x=3$ なら $3+\dfrac93=6$ なので、初めて $6$ が最小値と分かります。`,
    answer: m`等号が成り立つ値を確かめる必要がある。`,
  },
  // 第1章のまとめ
  "chapter-one-check-2-v1": {
    kind: "choice", prompt: m`$x^3-64$ を因数分解するには、$64$ をどの形で見るとよいですか。`,
    correct: 0, options: [m`$64=4^3$`, m`$64=8^2$`, m`$64=2\cdot32$`],
    hint: m`$x^3$ と同じ指数の形を探します。`,
    title: "二つの指数をそろえる", reason: m`$64=4^3$ と見れば $x^3-4^3$ になります。これで三乗の差の公式を使えます。`,
    answer: m`$64=4^3$`,
  },
  "chapter-one-check-3-v1": {
    kind: "choice", prompt: m`$x\ne-2,1$ のとき、$\dfrac1{x+2}-\dfrac1{x-1}$ を一つの分数にするには、まずどうしますか。`,
    correct: 2, options: [m`分母どうしを引く。`, m`分子だけを引く。`, m`分母を $(x+2)(x-1)$ にそろえる。`],
    hint: m`二つの分母の両方を因数にもつ式を選びます。`,
    title: "分子を引ける形にする", reason: m`分母が違うので、分母を $(x+2)(x-1)$ にそろえます。こうすると対応する分子の差をとれます。`,
    answer: m`分母を $(x+2)(x-1)$ にそろえる。`,
  },
  // 複素数とは何か
  "complex-numbers-3-v1": {
    kind: "number", prompt: m`実数 $a$ が $a-3i=-5-3i$ を満たすとき、$a$ は？`, correct: -5,
    hint: m`複素数の等式で、$i$ を含まない部分どうしを比べます。`,
    title: "実部をそろえる", reason: m`等しい複素数は実部も等しいので、$a=-5$ です。`,
    answer: m`$-5$`,
  },
  "complex-numbers-6-v1": {
    kind: "choice", prompt: m`純虚数を一つ選びなさい。`,
    correct: 2, options: [m`$0$`, m`$4+i$`, m`$4i$`],
    hint: m`実部が $0$ で、虚部が $0$ ではない数を探します。`,
    title: "実部と虚部を確かめる", reason: m`$4i$ は実部が $0$、虚部が $4$ なので純虚数です。$0$ は虚部も $0$ です。`,
    answer: m`$4i$`,
  },
  "complex-numbers-7-v1": {
    kind: "choice", prompt: m`$-7$ は複素数ですか。`,
    correct: 1, options: [m`複素数ではない。`, m`複素数である。`],
    hint: m`$a+bi$ の $b$ に $0$ を入れて考えます。`,
    title: "実数を複素数の形で表す", reason: m`$-7=-7+0i$ と表せるので、$-7$ も複素数です。`,
    answer: m`複素数である。`,
  },
  "complex-numbers-8-v1": {
    kind: "paper", prompt: m`$a+bi=3-5i$ を満たす実数 $a,b$ を求めなさい。`,
    hint: m`実部と虚部を分けて、符号も合わせます。`,
    title: "二つの成分を比べる", reason: m`等しい複素数は実部も虚部もそれぞれ等しいので、$a=3,\ b=-5$ です。`,
    answer: m`$a=3,\ b=-5$`,
  },
  // 複素数の四則
  "complex-arithmetic-1-v1": {
    kind: "choice", prompt: m`$-1+4i$ と共役な複素数は？`,
    correct: 0, options: [m`$-1-4i$`, m`$1-4i$`, m`$1+4i$`],
    hint: m`実部と虚部のうち、どちらの符号を変えますか。`,
    title: "虚部だけの符号を変える", reason: m`実部 $-1$ はそのままで、虚部を $4$ から $-4$ にします。共役な複素数は $-1-4i$ です。`,
    answer: m`$-1-4i$`,
  },
  "complex-arithmetic-2-v1": {
    kind: "number", prompt: m`複素数の計算で現れた $5i^2$ の値は？`, correct: -5,
    hint: m`虚数単位 $i$ の二乗を実数に直します。`,
    title: "虚数単位の定義を使う", reason: m`$i^2=-1$ なので $5i^2=5(-1)=-5$ です。`,
    answer: m`$-5$`,
  },
  "complex-arithmetic-3-v1": {
    kind: "number", prompt: m`$(2+i)(2-i)$ を計算しなさい。`, correct: 5,
    hint: m`和と差の積にすると、一次の $i$ が消えます。`,
    title: "平方の差に直す", reason: m`$(2+i)(2-i)=2^2-i^2$ です。$i^2=-1$ なので $4-(-1)=5$ です。`,
    answer: m`$5$`,
  },
  // 二次方程式を解く
  "quadratic-equations-2-v1": {
    kind: "number", prompt: m`$2x^2+7x+3=0$ に解の公式を使います。$ax^2+bx+c=0$ の $-b$ に当たる数は？`, correct: -7,
    hint: m`$x$ の係数を読み取ってから符号を変えます。`,
    title: "係数とその反対の数を区別する", reason: m`一次の係数は $b=7$ です。公式で使うのはその反対の数なので $-b=-7$ です。`,
    answer: m`$-7$`,
  },
  "quadratic-equations-3-v1": {
    kind: "choice", prompt: m`複素数の範囲で、$x^2=-16$ の解をすべて挙げたのはどれですか。`,
    correct: 2, options: [m`$4,-4$`, m`$4i$ だけ`, m`$4i,-4i$`],
    hint: m`$i^2=-1$ を使って、二乗すると $-16$ になる数を探します。`,
    title: "二つの解を取る", reason: m`$(4i)^2=16i^2=-16$ です。$-4i$ の二乗も同じなので、解は $4i,-4i$ です。`,
    answer: m`$4i,-4i$`,
  },
  // 判別式で解を分類する
  "discriminant-2-v1": {
    kind: "number", prompt: m`$2x^2+3x+2=0$ の判別式 $D=b^2-4ac$ の値は？`, correct: -7,
    hint: m`$a$ は二次の係数、$c$ は定数項です。`,
    title: "三つの係数を当てはめる", reason: m`$a=2,\ b=3,\ c=2$ より、$D=3^2-4\cdot2\cdot2=9-16=-7$ です。`,
    answer: m`$-7$`,
  },
  // 解と係数の関係
  "root-relations-9-v1": {
    kind: "choice", prompt: m`$(x+3)^2=0$ で、解と係数の関係を使って二つの解の和を考えます。重解 $-3$ の数え方とその理由を選びなさい。`,
    correct: 1, options: [m`一つだけ数える。値が一つだから。`, m`二つ分数える。同じ一次因数が二つあるから。`, m`数えない。重解だから。`],
    hint: m`同じ括弧を二つ並べて、二次式の二つの因数を見ます。`,
    title: "重解を二つ分数える", reason: m`$(x+3)(x+3)=0$ では二つの因数から出る解が同じ $-3$ です。二つ分数えるので、和は $(-3)+(-3)=-6$ です。`,
    answer: m`二つ分数える。同じ一次因数が二つあるから。`,
  },
  // 解から方程式を作る
  "equation-from-roots-2-v1": {
    kind: "choice", prompt: m`$-2$ と $5$ を解にもつ二次方程式は？`,
    correct: 0, options: [m`$(x+2)(x-5)=0$`, m`$(x-2)(x+5)=0$`, m`$(x+2)(x+5)=0$`],
    hint: m`それぞれの解を代入すると $0$ になる因数を作ります。`,
    title: "解から一次式を作る", reason: m`$x=-2$ なら $x+2=0$、$x=5$ なら $x-5=0$ です。よって $(x+2)(x-5)=0$ です。`,
    answer: m`$(x+2)(x-5)=0$`,
  },
  "equation-from-roots-3-v1": {
    kind: "number", prompt: m`二つの解の和が $-3$、積が $2$ です。二次の係数が $1$ の二次方程式で、一次の係数はいくつですか。`, correct: 3,
    hint: m`二つの解を $\alpha,\beta$ として $(x-\alpha)(x-\beta)$ の一次の項に注目します。`,
    title: "和の符号を変える", reason: m`一次の係数は $-(\alpha+\beta)$ です。解の和が $-3$ なので $-(-3)=3$ です。`,
    answer: m`$3$`,
  },
  // 剰余の定理
  "remainder-theorem-2-v1": {
    kind: "number", prompt: m`$P(x)=2x^2-1$ とします。$P(-2)$ の値は？`, correct: 7,
    hint: m`負の数を代入するときは括弧で囲みます。`,
    title: "入力を丸ごと二乗する", reason: m`$P(-2)=2(-2)^2-1=2\cdot4-1=7$ です。`,
    answer: m`$7$`,
  },
  "remainder-theorem-3-v1": {
    kind: "choice", prompt: m`多項式 $P,Q$ と定数 $r$ が $P(x)=(x+3)Q(x)+r$ を満たします。$x=-3$ を代入して必ず得られるのは？`,
    correct: 1, options: [m`$P(3)=r$`, m`$P(-3)=r$`, m`$P(-3)=0$`],
    hint: m`積の部分がどんな値になるかを調べます。`,
    title: "掛け算の部分を消す", reason: m`$-3+3=0$ なので $P(-3)=0\cdot Q(-3)+r=r$。よって $P(-3)=r$ です。`,
    answer: m`$P(-3)=r$`,
  },
  "remainder-theorem-9-v1": {
    kind: "number", prompt: m`$P(x)=x^2+k$ を $x+2$ で割った余りが $3$ のとき、定数 $k$ を求めなさい。`, correct: -1,
    hint: m`割る式を $0$ にする数を $P$ に入れます。`,
    title: "余りを等式に直す", reason: m`剰余の定理より $P(-2)=3$ です。$4+k=3$ なので $k=-1$ です。`,
    answer: m`$-1$`,
  },
  // 因数定理
  "factor-theorem-1-v1": {
    kind: "choice", prompt: m`多項式 $P(x)$ で $P(-3)=0$ です。因数定理から必ず因数と分かるものは？`,
    correct: 2, options: [m`$x-3$`, m`$x+9$`, m`$x+3$`],
    hint: m`$x=-3$ のとき $0$ になる一次式を選びます。`,
    title: "代入する値と因数をつなぐ", reason: m`$P(a)=0$ なら $x-a$ が因数です。$a=-3$ より $x-(-3)=x+3$ が因数です。`,
    answer: m`$x+3$`,
  },
  "factor-theorem-2-v1": {
    kind: "choice", prompt: m`三次式 $P(x)$ で $P(-2)=0$ と分かりました。因数分解を進める次の一手は？`,
    correct: 0, options: [m`$x+2$ で割り、商の因数分解も調べる。`, m`$x-2$ で割る。`, m`因数は $x+2$ だけと決める。`],
    hint: m`見つけた因数を取り出すと、次数が一つ下がります。`,
    title: "残りの因数を探す", reason: m`因数定理から $x+2$ で割り切れます。$x+2$ で割り、商の二次式がさらに因数分解できるか調べます。`,
    answer: m`$x+2$ で割り、商の因数分解も調べる。`,
  },
  "factor-theorem-3-v1": {
    kind: "number", prompt: m`$P(x)=x^3+kx-2$ で $P(2)=0$ となる定数 $k$ は？`, correct: -3,
    hint: m`$x$ の場所すべてに $2$ を入れます。`,
    title: "代入して定数を決める", reason: m`$P(2)=8+2k-2=0$ から $2k=-6$ です。よって $k=-3$ です。`,
    answer: m`$-3$`,
  },
  "factor-theorem-6-v1": {
    kind: "paper", prompt: m`$x^3+7x^2+10x$ を因数分解しなさい。`,
    hint: m`すべての項に共通する因数を先に取り出します。`,
    title: "残る二次式の積と和を見る", reason: m`$x$ でくくると $x(x^2+7x+10)$。積が $10$、和が $7$ の二数は $2,5$ なので $x(x+2)(x+5)$ です。`,
    answer: m`$x(x+2)(x+5)$`,
  },
  // 高次方程式を解く
  "higher-equations-2-v1": {
    kind: "choice", prompt: m`$x(x^2-4)=0$ の解を漏らさず求める次の一手は？`,
    correct: 1, options: [m`両辺を $x$ で割る。`, m`$x=0$ または $x^2-4=0$ と分ける。`, m`$x^2-4=0$ だけを解く。`],
    hint: m`積が $0$ になるのは、どんな場合ですか。`,
    title: "消える解を残す", reason: m`$x$ で割ると $x=0$ が消えます。少なくとも一方の因数が $0$ なので、$x=0$ または $x^2-4=0$ と分けます。`,
    answer: m`$x=0$ または $x^2-4=0$ と分ける。`,
  },
  "higher-equations-3-v1": {
    kind: "choice", prompt: m`$2x^2-2x+3=0$ の解の種類は？`,
    correct: 2, options: [m`異なる二つの実数解`, m`重解`, m`異なる二つの虚数解`],
    hint: m`判別式の符号を調べます。`,
    title: "判別式と解の種類を結ぶ", reason: m`判別式は $(-2)^2-4\cdot2\cdot3=-20<0$ なので、異なる二つの虚数解があります。`,
    answer: m`異なる二つの虚数解`,
  },
  "higher-equations-6-v1": {
    kind: "paper", prompt: m`$x^3-3x^2-4x+12=0$ を複素数の範囲で解きなさい。`,
    hint: m`前の二項と後ろの二項を、それぞれくくります。`,
    title: "二次式も分解する", reason: m`$x^2(x-3)-4(x-3)=(x-3)(x^2-4)$。さらに $x^2-4=(x-2)(x+2)$ なので、各因数を $0$ にして $x=3,2,-2$ です。`,
    answer: m`$x=3,2,-2$`,
  },
  "higher-equations-8-v1": {
    kind: "paper", prompt: m`$x^4-16=0$ を複素数の範囲で解きなさい。`,
    hint: m`$x^4$ を $x^2$ の二乗、$16$ を $4$ の二乗と見ます。`,
    title: "二つの二次方程式を解く", reason: m`$(x^2-4)(x^2+4)=0$ より、$x^2=4$ または $x^2=-4$。したがって $x=2,-2,2i,-2i$ です。`,
    answer: m`$x=2,-2,2i,-2i$`,
  },
  "higher-equations-9-v1": {
    kind: "paper", prompt: m`$x^3+8=0$ を複素数の範囲で解きなさい。`,
    hint: m`$8=2^3$ と見て、三乗の和を因数分解します。`,
    first: { title: "三乗の和を分ける", text: m`$(x+2)(x^2-2x+4)=0$ です。$x=-2$ と、残りの二次方程式の解を求めます。` },
    title: "虚数解も取り出す", reason: m`$x^2-2x+4=0$ は $(x-1)^2=-3$ なので $x=1\pm\sqrt3i$。一次式からの解も合わせて $x=-2,1+\sqrt3i,1-\sqrt3i$ です。`,
    answer: m`$x=-2,1+\sqrt3i,1-\sqrt3i$`,
  },
  // 第2章のまとめ
  "chapter-two-check-2-v1": {
    kind: "choice", prompt: m`多項式 $P(x)$ を $x+4$ で割った余りを調べるには、$x$ に何を代入しますか。`,
    correct: 0, options: [m`$-4$`, m`$4$`, m`$0$`],
    hint: m`割る式の値を $0$ にする数を探します。`,
    title: "余りだけを残す", reason: m`$x=-4$ なら $x+4=0$ です。商を掛けた部分が消えるので、$-4$ を代入した $P(-4)$ が余りです。`,
    answer: m`$-4$`,
  },
  "chapter-two-check-3-v1": {
    kind: "choice", prompt: m`多項式 $P(x)$ で $P(5)=0$ が分かりました。必ず因数となる式は？`,
    correct: 1, options: [m`$x+5$`, m`$x-5$`, m`$5x-1$`],
    hint: m`余りを $0$ にした値から一次式を作ります。`,
    title: "余りと割り切れる条件を結ぶ", reason: m`$x-5$ で割った余りは $P(5)=0$ です。割り切れるので $x-5$ が因数です。`,
    answer: m`$x-5$`,
  },
  "chapter-two-check-5-v1": {
    kind: "paper", prompt: m`$(1+2i)-(4-3i)$ を計算しなさい。`,
    hint: m`後ろの括弧の両方の項に負号を付けます。`,
    title: "実部と虚部をそれぞれ引く", reason: m`$(1-4)+(2-(-3))i$ となり、$-3+5i$ です。`,
    answer: m`$-3+5i$`,
  },
  "chapter-two-check-8-v1": {
    kind: "number", prompt: m`$2x^2+6x-1=0$ の二つの解の和は？`, correct: -3,
    hint: m`二次の係数が $1$ でないことに注意します。`,
    title: "係数から和を読む", reason: m`解と係数の関係より、和は $-\dfrac ba$ です。$a=2,\ b=6$ を入れて $-\dfrac62=-3$ です。`,
    answer: m`$-3$`,
  },
  "chapter-two-check-11-v1": {
    kind: "choice", prompt: m`$x^3-4x+3$ は $x-1$ を因数にもちますか。`,
    correct: 1, options: [m`もたない。`, m`もつ。`],
    hint: m`$x-1=0$ となる値を左の三次式に入れます。`,
    title: "代入して余りを見る", reason: m`$x=1$ で $1-4+3=0$ です。余りが $0$ なので $x-1$ を因数にもちます。`,
    answer: m`もつ。`,
  },
  "chapter-two-check-14-v1": {
    kind: "paper", prompt: m`$(1+2i)(3-i)$ を計算しなさい。`,
    hint: m`積を展開して、$i^2=-1$ に直します。`,
    title: "二乗の項を実数に戻す", reason: m`展開すると $3-i+6i-2i^2$ です。$-2i^2=2$ を使って実部と虚部をまとめると $5+5i$ です。`,
    answer: m`$5+5i$`,
  },
  "chapter-two-check-17-v1": {
    kind: "number", prompt: m`$x^2-3x-4=0$ の二つの解の二乗の和は？`, correct: 17,
    hint: m`二乗の和を、解の和と積で表します。`,
    title: "和の二乗から積の二倍を引く", reason: m`二つの解を $\alpha,\beta$ とすると、和は $3$、積は $-4$。$\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta$ なので $3^2-2(-4)=17$ です。`,
    answer: m`$17$`,
  },
  "chapter-two-check-20-v1": {
    kind: "paper", prompt: m`$x^3-2x^2-9x+18$ を因数分解しなさい。`,
    hint: m`前の二項から $x^2$、後ろの二項から $-9$ をくくります。`,
    title: "共通の括弧を取り出す", reason: m`$x^2(x-2)-9(x-2)=(x-2)(x^2-9)$ です。平方の差も分解して $(x-2)(x-3)(x+3)$ となります。`,
    answer: m`$(x-2)(x-3)(x+3)$`,
  },
  // 座標とグラフ上の点
  "p-guide-1-v1": {
    kind: "number", prompt: m`点 $(3,7)$ が $y=x^2-1$ 上にあるか調べます。右辺に $x=3$ を入れた値は？`, correct: 8,
    hint: m`点の一つ目の座標を右辺に使います。`,
    title: "点の高さと比べる", reason: m`右辺は $3^2-1=8$ です。点の $y$ 座標 $7$ とは違うので、この点はグラフ上にありません。`,
    answer: m`$8$`,
  },
  "p-guide-2-v1": {
    kind: "choice", prompt: m`点 $(2,b)$ が直線 $y=3x-1$ 上にあります。この条件を表す式は？`,
    correct: 0, options: [m`$b=3\cdot2-1$`, m`$2=3b-1$`, m`$b=3\cdot2+1$`],
    hint: m`座標の順は $(x,y)$ です。`,
    title: "点の座標を式に入れる", reason: m`$x$ が $2$、$y$ が $b$ です。直線上では式を満たすので $b=3\cdot2-1$ です。`,
    answer: m`$b=3\cdot2-1$`,
  },
  "p-practice-4-v1": {
    kind: "number", prompt: m`点 $(-3,b)$ が $y=x^2-2$ 上にあるとき、$b$ を求めなさい。`, correct: 7,
    hint: m`$x$ 座標を括弧で囲み、二乗します。`,
    title: "横の座標から縦の座標を決める", reason: m`$x=-3$ のとき、$b=(-3)^2-2=9-2=7$ です。`,
    answer: m`$7$`,
  },
  "p-practice-5-v1": {
    kind: "choice", prompt: m`$y=x^2$ 上で、$y$ 座標が $16$ の点をすべて挙げたものはどれですか。`,
    correct: 2, options: [m`$(4,16)$ だけ`, m`$(16,4)$ と $(16,-4)$`, m`$(4,16)$ と $(-4,16)$`],
    hint: m`$y$ が分かっているので、$x$ について解きます。`,
    title: "同じ高さの点を両方取る", reason: m`$x^2=16$ を満たすのは $x=4,-4$。どちらも $y=16$ なので、点は $(4,16)$ と $(-4,16)$ です。`,
    answer: m`$(4,16)$ と $(-4,16)$`,
  },
  "p-practice-6-v1": {
    kind: "number", prompt: m`直線 $y=3x+c$ が点 $(2,4)$ を通るとき、定数 $c$ を求めなさい。`, correct: -2,
    hint: m`点の二つの座標を両方使います。`,
    title: "通る点で切片を決める", reason: m`点 $(2,4)$ を通るので $4=3\cdot2+c$ が成り立ちます。両辺から $6$ を引いて $c=-2$ です。`,
    answer: m`$-2$`,
  },
  // 条件から点の座標を表す
  "coordinate-conditions-practice-coordinate-conditions-4-v1": {
    kind: "paper", prompt: m`点 $P$ が直線 $x-2y=5$ の上を動きます。$y$ 座標を $t$ として、点の座標と $t$ の範囲を書きなさい。`,
    hint: m`$y=t$ とおくと、$x$ はどんな式になりますか。`,
    title: "もう一方の座標を決める", reason: m`$x-2t=5$ から $x=5+2t$。どんな実数 $t$ にも $x$ が一つ決まるので、$P=(5+2t,t)$ で $t$ はすべての実数です。`,
    answer: m`$P=(5+2t,t)$、$t$ はすべての実数。`,
  },
  // 内分点と外分点
  "section-points-ready-internal-section-1-v1": {
    kind: "paper", prompt: m`数直線上の $A=1,\ B=9$ を $AP:PB=1:3$ に内分する点 $P$ の座標を求めなさい。`,
    hint: m`線分を合計で何等分するか考えます。`,
    title: "始点から一つ分進む", reason: m`長さ $9-1=8$ を $1+3=4$ 等分すると、一つ分は $2$ です。$A$ から $B$ へ $2$ 進むので座標は $1+2=3$ です。`,
    answer: m`$3$`,
  },
  "section-points-ready-external-section-1-v1": {
    kind: "paper", prompt: m`数直線上の $A=2,\ B=6$ を $AP:PB=1:3$ に外分する点 $P$ は、どちらの端の外側にあり、座標はいくつですか。`,
    hint: m`近い方の端を決め、二つの距離の差を線分の長さと比べます。`,
    title: "距離の差から一つ分を求める", reason: m`$AP<PB$ なので $P$ は $A$ の外側です。$PB-AP=4$ が比の $3-1=2$ 個分なので $AP=2$。座標は $2-2=0$ です。`,
    answer: m`$A$ の外側で、座標は $0$。`,
  },
  "section-points-guided-internal-section-1-v1": {
    kind: "paper", prompt: m`$A(1,0),B(7,6)$ に対し、$AP:PB=2:1$ に内分する点 $P$ と中点 $M$ を求めなさい。$A$ から進む割合を使い、途中式も書きなさい。`,
    hint: m`$A$ から $B$ への座標の変化を、比の合計で割ります。`,
    title: "端から進む割合を変える", reason: m`$A$ から $B$ へは横、縦ともに $6$ 増えます。$P$ へは $\dfrac23$ だけ進み $(1+4,0+4)=(5,4)$。中点へは半分進み $M=(1+3,0+3)=(4,3)$ です。`,
    answer: m`$P=(5,4),\ M=(4,3)$`,
  },
  "section-points-guided-external-section-1-v1": {
    kind: "paper", prompt: m`$A(1,-2),B(5,2)$ を $AP:PB=3:1$ に外分する点 $P$ を求めなさい。線分のどちら側かを決め、途中式も書きなさい。`,
    hint: m`$AB$ の長さは、比のいくつ分に当たりますか。`,
    title: "端から延ばす割合を決める", reason: m`$AP>PB$ なので $P$ は $B$ の先です。$AB$ は比の $3-1=2$ 個分で、$PB$ はその半分。$A$ から $B$ への変化 $(4,4)$ の半分だけ先へ進み、$P=(5+2,2+2)=(7,4)$ です。`,
    answer: m`$P=(7,4)$`,
  },
  // 直線の式
  "line-equations-ready-axis-parallel-line-1-v1": {
    kind: "paper", prompt: m`二点 $(-2,3),(-2,-1)$ を通る直線の式を求めなさい。`,
    hint: m`二点のどちらの座標が変わっていませんか。`,
    title: "変わらない座標を式にする", reason: m`二点は $x$ 座標が同じで縦に並びます。この直線では $y$ が変わっても $x$ は一定なので $x=-2$ です。`,
    answer: m`$x=-2$`,
  },
  "line-equations-practice-line-through-points-3-v1": {
    kind: "paper", prompt: m`点 $(4,1)$ を通り、傾きが $-\dfrac12$ の直線の式を求めなさい。`,
    hint: m`通る点からの横と縦の変化を使います。`,
    title: "通る点を基準にする", reason: m`縦の変化は横の変化の $-\dfrac12$ 倍です。$y-1=-\dfrac12(x-4)$ を整理すると $y=-\dfrac12x+3$ です。`,
    answer: m`$y=-\dfrac12x+3$`,
  },
  // 平行と垂直
  "parallel-perpendicular-ready-parallel-line-1-v1": {
    kind: "paper", prompt: m`直線 $y=\dfrac32x-4$ に平行な直線の傾きを求めなさい。`,
    hint: m`横に同じだけ進むとき、縦の変化を比べます。`,
    title: "平行なら傾きは等しい", reason: m`平行な二直線は横の変化に対する縦の変化の割合が等しいので、傾きは $\dfrac32$ です。`,
    answer: m`$\dfrac32$`,
  },
  "parallel-perpendicular-ready-perpendicular-line-1-v1": {
    kind: "paper", prompt: m`傾きが $4$ の直線に垂直な直線の傾きを求めなさい。`,
    hint: m`二直線が垂直なとき、二つの傾きの積を使えます。`,
    title: "積が負の一になる数を探す", reason: m`求める傾きを $m$ とすると、垂直なので $4m=-1$ です。したがって $m=-\dfrac14$ です。`,
    answer: m`$-\dfrac14$`,
  },
  // 円の式を作る
  "circle-equation-ready-circle-center-radius-1-v1": {
    kind: "paper", prompt: m`中心 $(-2,3)$、半径 $4$ の円を $(x-a)^2+(y-b)^2=R$ と書きます。$a,b,R$ を求めなさい。`,
    hint: m`左辺は中心からの距離の二乗を表します。`,
    title: "右辺は半径の二乗", reason: m`$(a,b)$ は中心なので $a=-2,\ b=3$。距離の二乗が $R$ なので $R=4^2=16$ です。`,
    answer: m`$a=-2,\ b=3,\ R=16$`,
  },
  "circle-equation-practice-circle-center-radius-2-v1": {
    kind: "paper", prompt: m`中心が $(-2,1)$ で点 $(1,3)$ を通る円の方程式を求めなさい。`,
    hint: m`中心から通る点までの距離の二乗が、そのまま右辺に入ります。`,
    title: "二つの座標の差を使う", reason: m`半径の二乗は $(1+2)^2+(3-1)^2=13$ です。中心からの距離の二乗が一定なので $(x+2)^2+(y-1)^2=13$ です。`,
    answer: m`$(x+2)^2+(y-1)^2=13$`,
  },
  // 円の式を読む
  "circle-completing-square-review-circle-completing-square-2-v1": {
    kind: "paper", prompt: m`円 $x^2+y^2-25=0$ の中心と半径を求めなさい。`,
    hint: m`定数を右辺に移し、中心からの距離の二乗と見ます。`,
    title: "距離の二乗から読み取る", reason: m`$x^2+y^2=25$ より原点からの距離は $\sqrt{25}=5$ です。中心は $(0,0)$、半径は $5$ です。`,
    answer: m`中心 $(0,0)$、半径 $5$。`,
  },
  // 円と直線の位置関係
  "circle-line-position-ready-circle-line-position-2-v1": {
    kind: "paper", prompt: m`半径 $5$ の円の中心から直線までの距離が $3$ です。円と直線の共有点は何個ですか。`,
    hint: m`円の中心から直線へ下ろした垂線の足は、円の内側ですか。`,
    title: "中心からの距離と半径を比べる", reason: m`$3<5$ なので垂線の足は円の内側です。直線はその両側で円と交わり、共有点は $2$ 個です。`,
    answer: m`$2$ 個。`,
  },
  // 円の接線
  "circle-tangents-ready-tangents-from-point-1-v1": {
    kind: "paper", prompt: m`点 $(-5,0)$ を通る縦線以外の直線を傾き $m$ で表し、円 $x^2+y^2=16$ に接するための距離の等式を書きなさい。`,
    hint: m`直線を左辺にまとめ、原点から直線までの距離を調べます。`,
    title: "距離を半径と等しくする", reason: m`直線は $y=m(x+5)$、つまり $mx-y+5m=0$ です。接するとき原点からの距離は半径 $4$ に等しいので、$\dfrac{5\lvert m\rvert}{\sqrt{m^2+1}}=4$ です。`,
    answer: m`$y=m(x+5)$、$\dfrac{5\lvert m\rvert}{\sqrt{m^2+1}}=4$。`,
  },
  "circle-tangents-guided-tangent-at-point-1-v1": {
    kind: "paper", prompt: m`円 $x^2+y^2=25$ 上の点 $T(-4,3)$ における接線を求めなさい。半径と接線の垂直を使って、途中式も書きなさい。`,
    hint: m`中心と接点を結ぶ直線の傾きから、接線の傾きを求めます。`,
    title: "半径と直交する直線を作る", reason: m`原点と $T$ を結ぶ直線の傾きは $-\dfrac34$ です。垂直なので接線の傾きは $\dfrac43$。点 $T$ を通るので $y-3=\dfrac43(x+4)$、すなわち $-4x+3y=25$ です。`,
    answer: m`$-4x+3y=25$`,
  },
  // 二円の位置関係
  "two-circle-position-ready-two-circle-position-2-v1": {
    kind: "paper", prompt: m`半径が $5$ と $2$、中心間距離が $3$ の二円の位置関係と共有点の個数を答えなさい。`,
    hint: m`中心間距離を、半径の和と差の両方と比べます。`,
    title: "内側で触れる条件を見る", reason: m`中心間距離 $3$ は半径の差 $5-2$ に等しいので、小さい円が内側から接します。内接し、共有点は $1$ 個です。`,
    answer: m`内接し、共有点は $1$ 個。`,
  },
  // 二円の共通点を通る直線
  "circle-common-chord-ready-circle-common-chord-1-v1": {
    kind: "paper", prompt: m`二円 $x^2+y^2=9$ と $(x-3)^2+y^2=9$ の二つ目の式から一つ目の式を引き、一次方程式にしなさい。`,
    hint: m`展開して両方にある $x^2,y^2$ を消します。`,
    title: "二次の項を引き消す", reason: m`$(x-3)^2=x^2-6x+9$ です。二つ目から一つ目を引くと $x^2,y^2$ が消え、右辺は $9-9=0$ なので $-6x+9=0$ です。`,
    answer: m`$-6x+9=0$`,
  },
  "circle-common-chord-ready-circle-common-chord-2-v1": {
    kind: "paper", prompt: m`二円を $F(x,y)=0,\ G(x,y)=0$ と表します。共通点 $P(a,b)$ での $2F(a,b)+3G(a,b)$ の値を、理由とともに答えなさい。`,
    hint: m`二つの式に同じ点の座標を入れます。`,
    title: "共通点はどちらの式も満たす", reason: m`$P$ は両方の円の上にあるので $F(a,b)=0$ かつ $G(a,b)=0$ です。したがって $2F(a,b)+3G(a,b)=2\cdot0+3\cdot0=0$ です。`,
    answer: m`$0$。共通点では $F=0$ と $G=0$ が同時に成り立ちます。`,
  },
  // 軌跡
  "locus-equations-guided-distance-ratio-locus-1-v1": {
    kind: "paper", prompt: m`点 $A(0,0),B(3,0)$ に対し、$PA=2PB$ を満たす点 $P(x,y)$ の軌跡を求め、逆も確認しなさい。二乗から平方完成までの途中式も書きなさい。`,
    hint: m`距離の比を二乗すると、右辺の係数も二乗されます。`,
    first: { title: "距離の式を二乗する", text: m`$x^2+y^2=4\{(x-3)^2+y^2\}$。展開して $3$ で割ると $x^2-8x+y^2=-12$ です。` },
    title: "円上の点から逆にたどる", reason: m`$(x-4)^2+y^2=4$ です。この円上なら式を逆にたどって $PA^2=4PB^2$。距離は非負なので $PA=2PB$ も成り立ち、軌跡はこの円全体です。`,
    answer: m`円 $(x-4)^2+y^2=4$。両辺が非負なので逆も成り立ちます。`,
  },
  // 不等式の領域
  "inequality-regions-ready-half-plane-region-1-v1": {
    kind: "paper", prompt: m`不等式 $y\le2x-1$ の表す領域の境界線の式を書き、境界を含むか答えなさい。`,
    hint: m`境界上では左右の値が等しくなります。`,
    title: "等号が許されるかを見る", reason: m`両辺を等しくした $y=2x-1$ が境界です。$\le$ は等号を許すので、境界を含みます。`,
    answer: m`境界は $y=2x-1$。境界を含みます。`,
  },
  "inequality-regions-ready-intersection-region-1-v1": {
    kind: "paper", prompt: m`点 $(-2,0)$ は $x^2+y^2\le9,\ x\ge0$ の表す領域に入りますか。両方の不等式に代入して答えなさい。`,
    hint: m`一つの条件で判断せず、もう一つにも代入します。`,
    title: "両方を満たすか調べる", reason: m`$(-2)^2+0^2=4\le9$ です。一方、$x=-2$ は $x\ge0$ を満たしません。両方を満たす必要があるので、領域に入りません。`,
    answer: m`$4\le9$ ですが $-2<0$ なので、領域に入りません。`,
  },
  // 章末確認：図形と方程式
  "chapter-three-check-guided-perpendicular-v1": {
    kind: "paper", prompt: m`点 $(2,2)$ を通り、直線 $y=2x+5$ に垂直な直線を求めなさい。傾きの積と通る点を使いなさい。`,
    hint: m`垂直な直線の傾きを $m$ として、$2m$ の値を決めます。`,
    title: "傾きを決めてから点を使う", reason: m`傾きの積が $-1$ なので $2m=-1$ より $m=-\dfrac12$。点を通る条件は $y-2=-\dfrac12(x-2)$ です。よって $y=-\dfrac12x+3$ です。`,
    answer: m`$y=-\dfrac12x+3$`,
  },
  "chapter-three-check-guided-intersection-v1": {
    kind: "paper", prompt: m`円 $x^2+y^2=13$ と直線 $y=2$ の交点をすべて求めなさい。円の式に代入して、二乗の方程式を解きなさい。`,
    hint: m`同じ数を二乗で作る $x$ がいくつあるか考えます。`,
    title: "両方の式に合う点を探す", reason: m`$y=2$ を入れると $x^2+4=13$ なので $x^2=9$。$x=3,-3$ より、交点は $(-3,2),(3,2)$ です。`,
    answer: m`$(-3,2),(3,2)$`,
  },
  "chapter-three-check-practice-coordinate-conditions-v1": {
    kind: "paper", prompt: m`点 $P$ は直線 $y=5-2x$ 上を $0<x\le3$ の範囲で動きます。$x$ 座標を $t$ として、座標と $t$ の範囲を書きなさい。`,
    hint: m`直線の式と範囲の両方に $x=t$ を入れます。`,
    title: "端を含むかも引き継ぐ", reason: m`$x=t$ なら $y=5-2t$ です。$x$ の条件はそのまま $t$ に移るので、$P=(t,5-2t),\ 0<t\le3$ です。`,
    answer: m`$P=(t,5-2t),\ 0<t\le3$`,
  },
  "chapter-three-check-review-coordinate-conditions-v1": {
    kind: "paper", prompt: m`点 $P$ の $y$ 座標は $4$ で、$x$ 座標は負です。$x$ 座標を $t$ として座標と $t$ の範囲を書きなさい。`,
    hint: m`固定した座標と変化する座標を分けます。`,
    title: "符号の条件を文字に移す", reason: m`$y$ は $4$ に固定され、$x=t$ は負なので、$P=(t,4),\ t<0$ です。`,
    answer: m`$P=(t,4),\ t<0$`,
  },
  // 一般角と弧度法
  "trig-radians-practice-to-degree-v1": {
    kind: "paper", prompt: m`$\dfrac{5\pi}{4}$ ラジアンを度で表しなさい。`,
    hint: m`半回転が何度で、何ラジアンかを比べます。`,
    title: "半回転を基準にする", reason: m`$\pi$ ラジアンが $180^\circ$ なので、その $\dfrac54$ 倍は $\dfrac54\cdot180^\circ=225^\circ$ です。`,
    answer: m`$225^\circ$`,
  },
  "trig-radians-practice-arc-v1": {
    kind: "paper", prompt: m`半径 $5\,\mathrm{cm}$、中心角 $\dfrac{2\pi}{5}$ ラジアンの扇形の弧の長さを求めなさい。`,
    hint: m`ラジアンで表した中心角は、弧の長さが半径の何倍かを表します。`,
    title: "半径を基準に長さを求める", reason: m`弧の長さは半径と中心角の積なので、$5\cdot\dfrac{2\pi}5=2\pi\,\mathrm{cm}$ です。`,
    answer: m`$2\pi\,\mathrm{cm}$`,
  },
  "trig-radians-review-negative-v1": {
    kind: "paper", prompt: m`$-\dfrac{2\pi}3$ ラジアンを度で表し、同じ向きで $0^\circ\le\alpha<360^\circ$ にある角も求めなさい。`,
    hint: m`半回転の角度を使って度に直し、向きを変えない回転を加えます。`,
    title: "一周分ずらして範囲に入れる", reason: m`$-\dfrac23\cdot180^\circ=-120^\circ$。一周すると同じ向きなので、$-120^\circ+360^\circ=240^\circ$ です。`,
    answer: m`$-120^\circ$、指定範囲では $240^\circ$。`,
  },
  "trig-radians-review-sector-v1": {
    kind: "paper", prompt: m`半径 $4\,\mathrm{cm}$、弧の長さ $2\pi\,\mathrm{cm}$ の扇形の中心角をラジアンで求め、面積も求めなさい。`,
    hint: m`弧の長さが半径の何倍かを求めます。`,
    title: "弧の長さから角を決める", reason: m`中心角は $\theta=\dfrac{2\pi}4=\dfrac{\pi}2$ ラジアンです。面積は $\dfrac12r^2\theta=\dfrac12\cdot16\cdot\dfrac{\pi}2=4\pi\,\mathrm{cm}^2$ です。`,
    answer: m`中心角 $\dfrac{\pi}{2}$ ラジアン、面積 $4\pi\,\mathrm{cm}^2$。`,
  },
  // 単位円と三角関数
  "trig-unit-circle-ready-horizontal-v1": {
    kind: "paper", prompt: m`単位円で角 $\theta$ に対応する点が $\left(-\dfrac45,\dfrac35\right)$ のとき、$\cos\theta$ を求めなさい。`,
    hint: m`単位円上の点を $(\cos\theta,\sin\theta)$ と比べます。`,
    title: "横の座標を読む", reason: m`単位円で余弦を表すのは $x$ 座標です。点は縦軸の左にあるので符号も含めて $\cos\theta=-\dfrac45$ です。`,
    answer: m`$-\dfrac45$`,
  },
  "trig-unit-circle-guided-ratio-v1": {
    kind: "paper", prompt: m`単位円で角 $\theta$ に対応する点が $\left(-\dfrac35,\dfrac45\right)$ です。座標の商を使って $\tan\theta$ を求めなさい。`,
    hint: m`原点と点を結ぶ直線の傾きを考えます。`,
    title: "縦を横で割る", reason: m`$x$ 座標は $0$ ではないので、$\tan\theta$ は縦と横の商です。$\dfrac45\div\left(-\dfrac35\right)=-\dfrac43$ です。`,
    answer: m`$-\dfrac43$`,
  },
  "trig-unit-circle-practice-quadrant-v1": {
    kind: "paper", prompt: m`$\dfrac{\pi}2<\theta<\pi$ のとき、正弦・余弦・正接の符号を答えなさい。`,
    hint: m`単位円のどこに点があるかを考えます。`,
    title: "座標と商の符号を読む", reason: m`点は左上にあるので、縦の正弦は正、横の余弦は負です。正接は正弦を余弦で割るので負です。`,
    answer: m`正弦は正、余弦は負、正接は負。`,
  },
  "trig-unit-circle-review-axis-v1": {
    kind: "paper", prompt: m`$-\pi\le\theta<\pi$ で、$\tan\theta$ が定義されない角をすべて求めなさい。`,
    hint: m`正接を分数で表したときの分母に注目します。`,
    title: "横の座標が0になる角を探す", reason: m`$\tan\theta=\dfrac{\sin\theta}{\cos\theta}$ なので $\cos\theta=0$ で定義されません。指定範囲では $\theta=-\dfrac{\pi}2,\ \dfrac{\pi}2$ です。`,
    answer: m`$\theta=-\dfrac{\pi}2,\ \dfrac{\pi}2$`,
  },
  // 角を変えた三角関数の値
  "trig-angle-change-guided-negative-v1": {
    kind: "paper", prompt: m`単位円で $x$ 軸に関する対称移動を使い、$\sin\left(-\dfrac{\pi}3\right)$ を求めなさい。`,
    hint: m`対称移動で符号が変わる座標はどちらですか。`,
    title: "縦の座標の符号を反転する", reason: m`$\dfrac{\pi}3$ で縦の座標は $\dfrac{\sqrt3}2$。$x$ 軸に関して対称な点では縦の座標の符号が変わるので、答えは $-\dfrac{\sqrt3}2$ です。`,
    answer: m`$-\dfrac{\sqrt3}2$`,
  },
  // 三角関数の相互関係
  "trig-identities-ready-square-v1": {
    kind: "paper", prompt: m`$\sin\theta=-\dfrac35$ のとき $\cos^2\theta$ を求めなさい。`,
    hint: m`単位円の方程式を使い、二乗のまま求めます。`,
    title: "二乗の和を使う", reason: m`$\cos^2\theta=1-\sin^2\theta$ なので、$1-\left(-\dfrac35\right)^2=1-\dfrac9{25}=\dfrac{16}{25}$ です。`,
    answer: m`$\dfrac{16}{25}$`,
  },
  "trig-identities-ready-rewrite-v1": {
    kind: "paper", prompt: m`$\cos^2\theta-1$ を正弦だけで表しなさい。`,
    hint: m`$1$ を正弦と余弦の二乗の和に置き換えます。`,
    title: "引く順に注意する", reason: m`$\cos^2\theta+\sin^2\theta=1$ なので、$\cos^2\theta-1=\cos^2\theta-(\cos^2\theta+\sin^2\theta)=-\sin^2\theta$ です。`,
    answer: m`$-\sin^2\theta$`,
  },
  "trig-identities-practice-ratio-identity-v1": {
    kind: "paper", prompt: m`$\cos t\ne0$ のとき、$\dfrac1{\cos^2 t}-\tan^2 t=1$ を証明しなさい。`,
    hint: m`正接を正弦と余弦で表し、左辺を通分します。`,
    title: "分子と分母を同じ形にする", reason: m`$\cos t\ne0$ なので左辺は $\dfrac{1-\sin^2t}{\cos^2t}$ です。二乗の和が $1$ なので分子は $\cos^2t$。よって左辺は $1$ です。`,
    answer: m`$\dfrac1{\cos^2 t}-\tan^2 t=1$`,
  },
  // 三角関数のグラフと周期
  "trig-graphs-ready-tangent-period-v1": {
    kind: "paper", prompt: m`$y=\tan\left(x+\dfrac{\pi}4\right)$ の最小の正の周期を答えなさい。`,
    hint: m`正接で同じ値をとる角の間隔を考えます。`,
    title: "角のずれと繰り返しを分ける", reason: m`正接は角が $\pi$ 増えると初めて同じ値に戻ります。$x$ に一定の数を加えても、その間隔は変わらないので周期は $\pi$ です。`,
    answer: m`$\pi$`,
  },
  "trig-graphs-guided-period-v1": {
    kind: "paper", prompt: m`$y=\sin(3x)$ の周期を、中の角が $2\pi$ 増える条件から求めなさい。`,
    hint: m`$x$ が $T$ 増えると $3x$ はどれだけ増えますか。`,
    title: "角の一周を横の長さに直す", reason: m`$x$ を $T$ 増やすと角の増加は $3T$ です。$3T=2\pi$ を満たす $T=\dfrac{2\pi}3$ が周期です。`,
    answer: m`$\dfrac{2\pi}3$`,
  },
  "trig-graphs-guided-asymptote-v1": {
    kind: "paper", prompt: m`$y=\tan x$ について、$-\pi\le x<\pi$ にある縦の漸近線をすべて書きなさい。`,
    hint: m`正弦が $0$ にならず、余弦が $0$ に近づく場所を調べます。`,
    title: "分母だけが0に近づく場所", reason: m`$\cos x=0$ となる場所では $\sin x=\pm1$ なので、近づくと正接の絶対値はいくらでも大きくなります。漸近線は $x=-\dfrac{\pi}2$ と $x=\dfrac{\pi}2$ です。`,
    answer: m`$x=-\dfrac{\pi}2,\ \dfrac{\pi}2$`,
  },
  "trig-graphs-practice-shift-v1": {
    kind: "paper", prompt: m`$y=\sin\left(x+\dfrac{\pi}2\right)$ は $y=\sin x$ を左右のどちらへどれだけ動かしたグラフですか。最も短い移動で答え、周期と $x=0$ での値も求めなさい。`,
    hint: m`中の角が $0$ になる $x$ を探します。`,
    title: "同じ角になる位置を追う", reason: m`中の角が $0$ になるのは $x=-\dfrac{\pi}2$。最も短い移動は左へ $\dfrac{\pi}2$ です。角の増え方は同じなので周期は $2\pi$。$x=0$ で $\sin\dfrac{\pi}2=1$ です。`,
    answer: m`左へ $\dfrac{\pi}2$。周期 $2\pi$、$x=0$ で $1$。`,
  },
  "trig-graphs-practice-tangent-branch-v1": {
    kind: "paper", prompt: m`$y=\tan x$ の $\dfrac{\pi}2<x<\dfrac{3\pi}2$ のグラフを、三点と漸近線を示してかきなさい。`,
    hint: m`原点を通る部分を、正接の周期だけずらします。`,
    first: { title: "繰り返す間隔を見る", text: m`周期は $\pi$ です。原点を通る部分を右に $\pi$ ずらすので、漸近線もずれて $x=\dfrac{\pi}2$ と $x=\dfrac{3\pi}2$ になります。` },
    title: "三点と両端を結び付ける", reason: m`$(\dfrac{3\pi}4,-1)$、$(\pi,0)$、$(\dfrac{5\pi}4,1)$ を通ります。左端に近づくと $y$ は限りなく小さく、右端に近づくと限りなく大きくなります。両方の漸近線に近づく右上がりの曲線をかきます。`,
    answer: m`$(\dfrac{3\pi}4,-1),(\pi,0),(\dfrac{5\pi}4,1)$ を通る増加曲線。漸近線は $x=\dfrac{\pi}2,\dfrac{3\pi}2$。`,
  },
  // 三角方程式
  "trig-equations-guided-double-v1": {
    kind: "paper", prompt: m`$0\le\theta<\dfrac{2\pi}3$ で $\cos(3\theta)=0$ を解きなさい。$u=3\theta$ とおきます。`,
    hint: m`角と一緒に、範囲も三倍にします。`,
    title: "元の角に戻す", reason: m`$0\le u<2\pi$ で $\cos u=0$ となるのは $u=\dfrac{\pi}2,\dfrac{3\pi}2$。$u=3\theta$ なので $3$ で割り、$\theta=\dfrac{\pi}6,\dfrac{\pi}2$ です。`,
    answer: m`$\theta=\dfrac{\pi}6,\dfrac{\pi}2$`,
  },
  "trig-equations-practice-general-v1": {
    kind: "paper", prompt: m`すべての実数 $\theta$ について $\sin\theta=0$ を解きなさい。`,
    hint: m`単位円上で縦の座標が $0$ になる点の間隔を考えます。`,
    title: "半回転ごとに同じ高さに戻る", reason: m`縦の座標が $0$ になるのは左右の端です。角 $0$ から $\pi$ ごとに現れるので、$\theta=k\pi$（$k$ は整数）です。`,
    answer: m`$\theta=k\pi$（$k$ は整数）。`,
  },
  // 加法定理
  "trig-addition-ready-tan-denominator-v1": {
    kind: "paper", prompt: m`$\alpha=\dfrac{\pi}4,\ \beta=0$ のとき、正接の和の公式の分母 $1-\tan\alpha\tan\beta$ の値と、公式を使えるかを答えなさい。`,
    hint: m`二つの正接の値を確かめてから掛けます。`,
    title: "分母が0かを判定する", reason: m`正接はそれぞれ $1,0$ なので分母は $1-1\cdot0=1$ です。両方の正接が定義され、分母も $0$ ではないので公式を使えます。`,
    answer: m`分母は $1$。公式を使えます。`,
  },
  "trig-addition-guided-cosine-difference-v1": {
    kind: "paper", prompt: m`$\cos\left(\dfrac{5\pi}{12}\right)$ を $\dfrac{\pi}4+\dfrac{\pi}6$ の和の公式で求めなさい。`,
    hint: m`余弦の和の公式で、二つの積を結ぶ符号を確かめます。`,
    title: "二つの積の差をとる", reason: m`$\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta$ です。角を入れると $\dfrac{\sqrt2}2\cdot\dfrac{\sqrt3}2-\dfrac{\sqrt2}2\cdot\dfrac12=\dfrac{\sqrt6-\sqrt2}4$ です。`,
    answer: m`$\dfrac{\sqrt6-\sqrt2}{4}$`,
  },
  "trig-addition-practice-given-values-v1": {
    kind: "paper", prompt: m`$0<\alpha,\beta<\dfrac{\pi}2$、$\sin\alpha=\dfrac45,\ \cos\beta=\dfrac{12}{13}$ のとき、$\sin(\alpha+\beta)$ を求めなさい。`,
    hint: m`和の公式に足りない二つの値を求めます。`,
    first: { title: "角の範囲で符号を決める", text: m`二乗の和は $1$ です。二つとも鋭角なので正の値をとり、$\cos\alpha=\dfrac35,\ \sin\beta=\dfrac5{13}$ です。` },
    title: "和の公式に入れる", reason: m`$\sin\alpha\cos\beta+\cos\alpha\sin\beta$ に入れると、$\dfrac{4\cdot12+3\cdot5}{5\cdot13}=\dfrac{63}{65}$ です。`,
    answer: m`$\dfrac{63}{65}$`,
  },
  // 二倍角と半角
  "trig-double-half-guided-double-cosine-v1": {
    kind: "paper", prompt: m`$\cos\theta=-\dfrac45$ のとき、余弦だけの公式を使って $\cos2\theta$ を求めなさい。`,
    hint: m`正弦の値が要らない形を選びます。`,
    title: "余弦の二乗を使う", reason: m`$\cos2\theta=2\cos^2\theta-1$ なので、$2\left(-\dfrac45\right)^2-1=\dfrac{32}{25}-1=\dfrac7{25}$ です。`,
    answer: m`$\dfrac7{25}$`,
  },
  "trig-double-half-practice-double-tangent-v1": {
    kind: "paper", prompt: m`$\tan\theta=2$ のとき $\tan2\theta$ を求めなさい。`,
    hint: m`正接の二倍角の公式で、分母が $0$ にならないかも確かめます。`,
    title: "二乗の前の負号に注意する", reason: m`分母は $1-\tan^2\theta=1-4=-3$ で $0$ ではありません。$\tan2\theta=\dfrac{2\tan\theta}{1-\tan^2\theta}=\dfrac4{-3}=-\dfrac43$ です。`,
    answer: m`$-\dfrac43$`,
  },
  "trig-double-half-practice-double-undefined-v1": {
    kind: "paper", prompt: m`$\theta=\dfrac{3\pi}4$ で $\tan2\theta$ は定義されますか。理由も答えなさい。`,
    hint: m`二倍した角の単位円上の位置を考えます。`,
    title: "二倍した角の余弦を調べる", reason: m`$2\theta=\dfrac{3\pi}2$ なので余弦は $0$ です。正接は正弦を余弦で割るため、定義されません。`,
    answer: m`定義されません。$\cos2\theta=0$ です。`,
  },
  // 三角関数の合成
  "trig-synthesis-check-guided-maximum-v1": {
    kind: "paper", prompt: m`すべての実数 $\theta$ について、$\sin\theta-\cos\theta$ を合成して最大値と最小値を求めなさい。`,
    hint: m`二つの係数の二乗の和から、合成後の振幅を求めます。`,
    first: { title: "二つの係数を合わせる", text: m`振幅は $\sqrt{1+1}=\sqrt2$。$\sqrt2\sin(\theta+\phi)$ とおくと、$\cos\phi=\dfrac1{\sqrt2},\ \sin\phi=-\dfrac1{\sqrt2}$ なので $\phi=-\dfrac\pi4$ と選べます。` },
    title: "正弦がとる値を見る", reason: m`式は $\sqrt2\sin\left(\theta-\dfrac{\pi}4\right)$ です。角はすべての実数を動けるので正弦は $\pm1$ をとり、最大値 $\sqrt2$、最小値 $-\sqrt2$ です。`,
    answer: m`最大値 $\sqrt2$、最小値 $-\sqrt2$。`,
  },
  // 第4章のまとめ
  "trig-synthesis-check-check-guided-boundary-v1": {
    kind: "paper", prompt: m`$0\le\theta<2\pi$ で $2\sin\theta=-1$ を解きなさい。正弦だけを残し、単位円上の点を探しなさい。`,
    hint: m`単位円で縦の座標が負になる側に注目します。`,
    title: "同じ高さの二点を探す", reason: m`$\sin\theta=-\dfrac12$ です。下半円で高さ $-\dfrac12$ の点は、左右の端からそれぞれ角 $\dfrac{\pi}6$ だけ下にあるので、$\theta=\dfrac{7\pi}6,\dfrac{11\pi}6$ です。`,
    answer: m`$\theta=\dfrac{7\pi}6,\dfrac{11\pi}6$`,
  },
  "trig-synthesis-check-check-guided-half-v1": {
    kind: "paper", prompt: m`$0<\theta<\pi$ で $\cos\theta=-\dfrac79$ です。先に半角の範囲を書き、$\cos\dfrac{\theta}2$ を求めなさい。`,
    hint: m`符号を先に決めてから、半角の公式で二乗を求めます。`,
    title: "半角がある側で符号を選ぶ", reason: m`$0<\dfrac\theta2<\dfrac\pi2$ なので余弦は正です。$\cos^2\dfrac\theta2=\dfrac{1+\cos\theta}{2}=\dfrac19$ より、$\cos\dfrac\theta2=\dfrac13$ です。`,
    answer: m`$\dfrac13$`,
  },
  // 指数を広げる
  "exponent-extension-ready-zero-negative-power-1-v1": {
    kind: "paper", prompt: m`$\left(\dfrac13\right)^0$ を求めなさい。`,
    hint: m`同じ数の累乗どうしを割り、指数の差が $0$ になる場合を考えます。`,
    title: "同じ数の商を使う", reason: m`$a\ne0$ なら $a^2\div a^2=1$ です。指数の差が $0$ なので $a^0=1$ と定めます。底が $\dfrac13$ でも値は $1$ です。`,
    answer: m`$1$`,
  },
  "exponent-extension-practice-root-rational-power-4-v1": {
    kind: "paper", prompt: m`$\sqrt[3]{-64}$ を求めなさい。`,
    hint: m`三乗して負の数になる実数を探します。`,
    title: "奇数乗では符号が残る", reason: m`$4^3=64$ で、$(-4)^3=-64$ です。三乗して $-64$ になる実数は $-4$ なので、$\sqrt[3]{-64}=-4$ です。`,
    answer: m`$-4$`,
  },
  "exponent-extension-practice-zero-negative-power-5-v1": {
    kind: "paper", prompt: m`$3^0+2^{-2}$ を求めなさい。`,
    hint: m`それぞれを正の指数の式や分数に直してから足します。`,
    title: "負の指数を逆数で表す", reason: m`$3^0=1$、$2^{-2}=\dfrac1{2^2}=\dfrac14$。よって $1+\dfrac14=\dfrac54$ です。`,
    answer: m`$\dfrac54$`,
  },
  "exponent-extension-practice-root-rational-power-5-v1": {
    kind: "paper", prompt: m`$\sqrt{36}$ の値と、方程式 $x^2=36$ の実数解すべてをそれぞれ求めなさい。`,
    hint: m`根号の約束と、二乗して条件を満たす数の個数を分けます。`,
    title: "正の値と二つの解を区別する", reason: m`$\sqrt{36}$ は負でない方なので $6$。方程式では $6$ も $-6$ も二乗すると $36$ なので、実数解は $x=\pm6$ です。`,
    answer: m`根号は $6$、実数解は $x=\pm6$。`,
  },
  // 指数法則を整理する
  "exponent-laws-guided-base-rewrite-2-v1": {
    kind: "paper", prompt: m`$9^{\frac12}\cdot3^2$ を、底をそろえて計算しなさい。`,
    hint: m`$9$ は $3$ の何乗ですか。`,
    title: "積の前に底をそろえる", reason: m`$9^{\frac12}=(3^2)^{\frac12}=3$ です。積では同じ底の指数を足せるので、$3\cdot3^2=3^3=27$ です。`,
    answer: m`$27$`,
  },
  "exponent-laws-practice-base-rewrite-5-v1": {
    kind: "paper", prompt: m`$4^1+4^2$ を計算し、$4^3$ と等しいか答えなさい。`,
    hint: m`二つの累乗をつなぐ記号が、積か和かを見ます。`,
    title: "足し算では指数を足せない", reason: m`$4^1+4^2=4+16=20$ で、$4^3=64$ とは等しくありません。同じ底で指数を足す法則を使えるのは積のときです。`,
    answer: m`$20$。$4^3$ とは等しくありません。`,
  },
  // 指数関数のグラフ
  "exponential-graph-ready-exp-points-monotonicity-1-v1": {
    kind: "paper", prompt: m`$y=3^x$ のグラフ上で、$x=0,2$ に対応する点の座標をそれぞれ書きなさい。`,
    hint: m`横の座標を指数に入れます。`,
    title: "入力と出力を組にする", reason: m`$3^0=1,\ 3^2=9$ です。$(x,y)$ の順に書くので、点は $(0,1),(2,9)$ です。`,
    answer: m`$(0,1),(2,9)$`,
  },
  "exponential-graph-ready-exp-range-shift-1-v1": {
    kind: "paper", prompt: m`$y=\left(\dfrac13\right)^x$ の定義域と値域を答えなさい。`,
    hint: m`底が $1$ より小さいときも、累乗の符号は変わりますか。`,
    title: "減少しても0にはならない", reason: m`$3^{-x}$ はすべての実数 $x$ で定義され、常に正です。$x$ が増えると $0$ に近づき、逆向きには限りなく大きくなります。グラフは途中で途切れないので、定義域は実数全体、値域は $y>0$ です。`,
    answer: m`定義域は実数全体、値域は $y>0$。`,
  },
  "exponential-graph-practice-exp-range-shift-5-v1": {
    kind: "paper", prompt: m`$y=2^{x+1}$ の概形をかき、漸近線の式を答えなさい。`,
    hint: m`指数が $-1,0,1$ になる位置を探します。`,
    title: "左に動く点と動かない直線", reason: m`$y=2^x$ を左へ $1$ 動かすと $(-2,\dfrac12),(-1,1),(0,2)$ を通る増加曲線です。横に移しても、左へ行くほど近づく漸近線は $y=0$ のままです。`,
    answer: m`$(-2,\dfrac12),(-1,1),(0,2)$ を通る増加曲線。漸近線は $y=0$。`,
  },
  // 対数の意味
  "logarithm-meaning-ready-log-domain-1-v1": {
    kind: "paper", prompt: m`$\log_3(-9)$ は実数として定義されますか。理由も答えなさい。`,
    hint: m`実数 $u$ で $3^u=-9$ となることはありますか。`,
    title: "真数になれる値を調べる", reason: m`どの実数 $u$ でも $3^u>0$ なので、値が $-9$ になることはありません。したがって $\log_3(-9)$ は実数として定義されません。`,
    answer: m`定義されません。正の底の累乗は負になりません。`,
  },
  "logarithm-meaning-practice-log-domain-5-v1": {
    kind: "paper", prompt: m`$\log_1 7$ と $\log_0 7$ は、実数の対数として定義されますか。理由も答えなさい。`,
    hint: m`指数を実数全体で動かせて、真数から指数が一つに決まる底かを調べます。`,
    title: "底の条件を二つ確かめる", reason: m`対数の底は正で $1$ 以外です。$1$ の累乗は常に $1$ で、底が $0$ では負の指数で定義できません。したがって両方とも定義されません。`,
    answer: m`両方とも定義されません。`,
  },
  // 対数の性質
  "logarithm-laws-practice-log-power-expand-3-v1": {
    kind: "paper", prompt: m`$2\log_3 9-\log_3 3$ を、差を一つの対数にまとめて求めなさい。`,
    hint: m`前の係数を指数に移し、差を一つの対数にします。`,
    title: "差を真数の商に直す", reason: m`$2\log_3 9=\log_3 81$。真数はともに正で、差をまとめると $\log_3\dfrac{81}{3}=\log_3 27=3$ です。`,
    answer: m`$3$`,
  },
  // 底の変換
  "logarithm-base-change-guided-base-change-value-2-v1": {
    kind: "paper", prompt: m`$\log_{125}25$ を底が $5$ の対数で表して求めなさい。`,
    hint: m`元の底と真数をそれぞれ $5$ の何乗かで表します。`,
    title: "元の底が分母に入る", reason: m`底の変換で $\log_{125}25=\dfrac{\log_5 25}{\log_5 125}$ です。$25=5^2$、$125=5^3$ なので、値は $\dfrac23$ です。`,
    answer: m`$\dfrac23$`,
  },
  "logarithm-base-change-practice-base-change-product-5-v1": {
    kind: "paper", prompt: m`$\dfrac{\log_5 8}{\log_5 4}$ を一つの対数に直し、値を求めなさい。`,
    hint: m`底の変換公式を逆に使うと、分母の真数はどこへ移りますか。`,
    title: "一つの対数に戻す", reason: m`分母の真数 $4$ を底、分子の真数 $8$ を真数にすると $\log_4 8$。$4=2^2,\ 8=2^3$ より $\log_4 8=\dfrac32$ です。`,
    answer: m`$\log_4 8=\dfrac32$`,
  },
  // 対数関数のグラフ
  "logarithmic-graph-ready-log-points-monotonicity-1-v1": {
    kind: "paper", prompt: m`$y=\log_3 x$ で $x=1,9$ に対応する点の座標をそれぞれ書きなさい。`,
    hint: m`$3$ の何乗が $x$ になるかを考えます。`,
    title: "指数を縦の座標にする", reason: m`$3^0=1$、$3^2=9$ なので、$y$ はそれぞれ $0,2$。点は $(1,0),(9,2)$ です。`,
    answer: m`$(1,0),(9,2)$`,
  },
  "logarithmic-graph-ready-log-range-shift-1-v1": {
    kind: "paper", prompt: m`$y=\log_{\frac12}x$ の定義域と値域を書きなさい。`,
    hint: m`定義を使い、$x$ を $y$ の指数関数として表します。`,
    title: "真数と指数の範囲を分ける", reason: m`$x=\left(\dfrac12\right)^y$ と書けます。真数 $x$ は正の値をすべてとり、指数 $y$ に制限はないので、定義域は $x>0$、値域は実数全体です。`,
    answer: m`定義域は $x>0$、値域は実数全体。`,
  },
  // 章末確認：指数関数・対数関数
  "chapter-five-check-guided-rational-power-v1": {
    kind: "paper", prompt: m`$81^{\frac14}$ を、$81=3^4$ を使って求めなさい。`,
    hint: m`累乗をさらに累乗するとき、二つの指数をどうしますか。`,
    title: "二つの指数を掛ける", reason: m`底が正なので、$(3^4)^{\frac14}=3^{4\cdot\frac14}=3^1=3$ です。`,
    answer: m`$3$`,
  },
  "chapter-five-check-log-power-expand-basic-v1": {
    kind: "paper", prompt: m`$2\log_5 10-\log_5 20$ を求めなさい。`,
    hint: m`真数が両方とも正なので、係数を指数にして差をまとめられます。`,
    title: "真数を一つにまとめる", reason: m`$2\log_5 10=\log_5 100$ です。差をまとめると $\log_5\dfrac{100}{20}=\log_5 5=1$ です。`,
    answer: m`$1$`,
  },
  "chapter-five-check-log-power-expand-retry-v1": {
    kind: "paper", prompt: m`$x>0$ のとき、$\log_3(9x^3)$ を $\log_3 x$ で表しなさい。`,
    hint: m`真数の積を分けた後、指数に注目します。`,
    title: "積と累乗の法則を順に使う", reason: m`$x>0$ なので $\log_3 9+\log_3(x^3)$ に分けられます。$9=3^2$ で指数 $3$ は前に出せるので $2+3\log_3 x$ です。`,
    answer: m`$2+3\log_3 x$`,
  },
  // 多項式微分
  "polynomial-differentiation-practice-polynomial-rules-5-v1": {
    kind: "paper", prompt: m`$f(x)=(x-3)^2$ を展開してから微分しなさい。`,
    hint: m`二乗を展開して、各項を別々に微分します。`,
    title: "定数の変化は0", reason: m`展開すると $f(x)=x^2-6x+9$ です。各項の導関数は $2x,-6,0$ なので $f'(x)=2x-6$ です。`,
    answer: m`$f'(x)=2x-6$`,
  },
  // 原始関数と不定積分
  "antiderivatives-guided-indefinite-1-v1": {
    kind: "paper", prompt: m`$\int 6x\,dx$ を求め、微分して確かめなさい。新しい次数と係数も書きなさい。`,
    hint: m`微分すると係数に掛かる数を、あらかじめ割ります。`,
    title: "次数を一つ上げて割る", reason: m`次数は $2$、係数は $6\div2=3$ なので $3x^2+C$（$C$ は積分定数）です。微分すると $3\cdot2x+0=6x$ に戻ります。`,
    answer: m`$3x^2+C$（$C$ は積分定数）。`,
  },
  // 多項式の積分
  "polynomial-integrals-guided-indefinite-1-v1": {
    kind: "paper", prompt: m`$\int(6x^2+4x-3)\,dx$ を求め、微分して確かめなさい。各項の新しい次数と係数も書きなさい。`,
    hint: m`定数項も $x$ の次数が $0$ の項と見ます。`,
    first: { title: "次数を一つずつ上げる", text: m`新しい次数は順に $3,2,1$ です。各係数をその次数で割ると $6\div3=2$、$4\div2=2$、$-3\div1=-3$ です。` },
    title: "微分して係数を確かめる", reason: m`よって $2x^3+2x^2-3x+C$（$C$ は積分定数）です。微分すると $6x^2+4x-3$ になり、元の式に戻ります。`,
    answer: m`$2x^3+2x^2-3x+C$（$C$ は積分定数）。`,
  },
  // 定積分の意味と計算
  "definite-integrals-guided-evaluate-definite-1-v1": {
    kind: "paper", prompt: m`$\int_1^3(2x+1)\,dx$ を求めなさい。原始関数の上端と下端での値を使い、差の式も書きなさい。`,
    hint: m`下端が $0$ ではないので、引く値も計算します。`,
    title: "両端の値を引く", reason: m`原始関数の一つは $F(x)=x^2+x$。上端の値から下端の値を引くので $F(3)-F(1)=(9+3)-(1+1)=10$ です。`,
    answer: m`$10$`,
  },
  // 定積分の性質
  "definite-properties-guided-linear-integral-1-v1": {
    kind: "paper", prompt: m`連続な関数 $f,g$ で $\int_1^4 f(x)\,dx=-1,\ \int_1^4 g(x)\,dx=2$ です。$\int_1^4\{3f(x)-g(x)\}\,dx$ を二つの定積分に分けて求めなさい。`,
    hint: m`区間が一致しているので、それぞれの定積分に同じ係数を付けます。`,
    title: "係数と符号を保って分ける", reason: m`定積分の線形性より $3\int_1^4 f(x)\,dx-\int_1^4 g(x)\,dx$ です。与えられた値を入れると $3(-1)-2=-5$ です。`,
    answer: m`$-5$`,
  },
  "definite-properties-guided-split-interval-1-v1": {
    kind: "paper", prompt: m`連続な関数 $f$ で $\int_1^6 f(x)\,dx=7,\ \int_1^3 f(x)\,dx=3$ です。全区間の積分を二つに分ける式を書き、$\int_3^6 f(x)\,dx$ を求めなさい。`,
    hint: m`全区間を $x=3$ で二つに分けます。`,
    title: "全体から前半を引く", reason: m`$\int_1^6 f(x)\,dx=\int_1^3 f(x)\,dx+\int_3^6 f(x)\,dx$ です。求める値を $I$ とすると $7=3+I$ なので $I=4$ です。`,
    answer: m`$4$`,
  },
  "definite-properties-practice-reverse-bounds-2-v1": {
    kind: "paper", prompt: m`連続な関数 $f$ について $\int_{-3}^{-3}f(x)\,dx$ を求め、理由も書きなさい。`,
    hint: m`原始関数のどの値どうしを引きますか。`,
    title: "二つの端を比べる", reason: m`$f$ の原始関数を $F$ とすると、上端も下端も $-3$ なので $F(-3)-F(-3)=0$ です。`,
    answer: m`$0$。原始関数の同じ値を引くからです。`,
  },
  "definite-properties-practice-split-interval-2-v1": {
    kind: "paper", prompt: m`連続な関数 $f$ で $\int_1^5 f(x)\,dx=2,\ \int_1^2 f(x)\,dx=-4$ です。$\int_2^5 f(x)\,dx$ を求めなさい。`,
    hint: m`引く積分の値が負なので、括弧に入れて計算します。`,
    title: "符号を保って区間を分ける", reason: m`全体の積分は、$2$ で区切った二つの積分の和です。後半を $I$ とすると $2=-4+I$ より $I=2-(-4)=6$ です。`,
    answer: m`$6$`,
  },
  // 章末確認：積分の考え
  "chapter-seven-check-guided-initial-value-1-v1": {
    kind: "paper", prompt: m`実数全体で $F'(x)=2x-3$、$F(2)=5$ を満たす $F(x)$ を求めなさい。積分定数を残し、点の条件を使いなさい。`,
    hint: m`微分して消える定数は、関数の値から決めます。`,
    title: "通る点で定数を決める", reason: m`積分すると $F(x)=x^2-3x+C$ です。$F(2)=5$ より $4-6+C=5$ なので $C=7$。よって $F(x)=x^2-3x+7$ です。`,
    answer: m`$F(x)=x^2-3x+7$`,
  },
  "chapter-seven-check-practice-reverse-bounds-1-v1": {
    kind: "paper", prompt: m`連続な関数 $f$ について $\int_{-1}^{2}f(x)\,dx=4$ です。$\int_2^{-1}f(x)\,dx$ を求めなさい。`,
    hint: m`上端と下端を交換すると、二つの値を引く順が逆になります。`,
    title: "端を入れ替えて符号を変える", reason: m`$F$ を原始関数とすると、$F(2)-F(-1)=4$ です。求める積分は $F(-1)-F(2)$ なので $-4$ です。`,
    answer: m`$-4$`,
  },
  "chapter-seven-check-practice-split-interval-1-v1": {
    kind: "paper", prompt: m`連続な関数 $f$ について $\int_{-2}^4 f(x)\,dx=-1,\ \int_{-2}^0 f(x)\,dx=-3$ です。$\int_0^4 f(x)\,dx$ を求めなさい。`,
    hint: m`前半と後半の積分を足すと全体です。`,
    title: "前半を符号ごと引く", reason: m`$0$ で区間を分け、後半の積分を $I$ とおくと $-1=-3+I$ です。したがって $I=-1-(-3)=2$ です。`,
    answer: m`$2$`,
  },
  "chapter-seven-check-review-reverse-bounds-1-v1": {
    kind: "paper", prompt: m`連続な関数 $f$ について $\int_4^4 f(x)\,dx$ を求め、理由も書きなさい。`,
    hint: m`上端と下端を使って、原始関数の値の差に直します。`,
    title: "両端が一致するとき", reason: m`$f$ の原始関数を $F$ とすると、両端の値を引いて $F(4)-F(4)=0$ です。関数の具体的な値は要りません。`,
    answer: m`$0$。両端が等しく、同じ値の差です。`,
  },
  "chapter-seven-check-review-split-interval-1-v1": {
    kind: "paper", prompt: m`連続な関数 $f$ について $\int_0^2 f(x)\,dx=5,\ \int_2^4 f(x)\,dx=-2$ です。$\int_0^4 f(x)\,dx$ を求めなさい。`,
    hint: m`二つの区間の端が、どこでつながるかを見ます。`,
    title: "隣り合う区間を足す", reason: m`$0$ から $4$ までの区間は $2$ で分けられます。向きが同じ二つの積分を足して $5+(-2)=3$ です。`,
    answer: m`$3$`,
  },
  // 1点だけ傾き0と、傾きが0にならない場合を分ける。
  "derivative-sign-practice-monotonicity-5-v1": monotoneReview([-1,-3,-3,0]),
  "derivative-sign-practice-monotonicity-6-v1": monotoneReview([-1,0,-2,0]),
} satisfies Record<string, ReviewAlternate>;
