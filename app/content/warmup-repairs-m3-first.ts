import type { WarmupRepair } from './warmup-repairs';

const m = String.raw;

function step(title: string, text: string, check: string, answer: string, tex = ''): WarmupRepair {
  return { title, text, tex, check, answer };
}

const squareRoot = step(
  '平方根の符号を選ぶ',
  m`$3$ と $-3$ はどちらも二乗すると $9$ です。$\sqrt{9}$ はそのうち $0$ 以上の $3$ を表します。`,
  m`$\sqrt{16}$ は？`,
  m`$4^2=16$ で $4$ は正なので、$\sqrt{16}=4$ です。`,
);
const realRoot = step(
  '根号の中の条件',
  m`実数を二乗した値は $0$ 以上です。$\sqrt{u}$ を実数として扱えるのは $u\ge 0$ のときです。`,
  m`$\sqrt{t}$ が実数となる $t$ の範囲は？`,
  m`$\sqrt{0}=0$ なので、$0$ も含めて $t\ge 0$ です。`,
);
const reciprocalLimit = step(
  '分母を大きくする',
  m`正の整数 $n$ が $10,100,1000,\ldots$ と大きくなるほど、$\frac{1}{n}$ は $0$ に近づきます。`,
  m`$n\to\infty$ のとき、$\frac{1}{n}$ は何に近づきますか。`,
  m`$0$ です。分母がいくらでも大きくなるので、値はいくらでも小さくなります。`,
);
const increment = step(
  '変化後の値から元の値を引く',
  m`$x$ が $1$ から $1+h$ に変わると、増加量は $(1+h)-1=h$ です。`,
  m`$x$ が $2$ から $2+k$ に変わるときの増加量は？`,
  m`$(2+k)-2=k$ です。`,
);
const innerAndOuter = step(
  'ひとまとまりを置き換える',
  m`$u=3x-1$ と置くと $(3x-1)^4=u^4$ です。内側は $3x-1$、最後の操作は四乗です。`,
  m`$(x+2)^3$ の内側の式と最後の操作は？`,
  m`$u=x+2$ と置くと $u^3$。内側は $x+2$、最後の操作は三乗です。`,
);

export const warmupRepairsM3First = {
  // 第1章 関数
  'm3-function-input-2-v1': step(
    '二乗を展開する',
    m`$(x+a)^2=(x+a)(x+a)$ では、$ax$ が二つできるので $x^2+2ax+a^2$ です。`,
    m`$(x+1)^2$ を展開すると？`,
    m`$x^2+x+x+1=x^2+2x+1$ です。`,
  ),
  'm3-domain-range-1-v1': squareRoot,
  'm3-rational-functions-1-v1': step(
    '分母に入れられない数',
    m`$\frac{1}{x}$ は $x$ を掛けると $1$ になる数です。$0$ を掛けて $1$ になる数はありません。`,
    m`$\frac{2}{x}$ に $x=0$ を入れられますか。`,
    m`分母が $0$ になるので入れられません。`,
  ),
  'm3-rational-functions-2-v1': step(
    '必要な形を先に作る',
    m`$x$ を $x-1$ に替えても、引いた $1$ を足せば元に戻ります。`,
    m`$x+1$ を $x-1$ と定数の和で表すと？`,
    m`$x+1=(x-1)+1+1=(x-1)+2$ です。`,
  ),
  'm3-radical-functions-1-v1': step(
    '根号はどちらの数を表すか',
    m`$\sqrt{16}$ は二乗すると $16$ になる数のうち、$0$ 以上の $4$ を表します。`,
    m`$\sqrt{4}$ は？`,
    m`$2^2=4$ で $2$ は正なので、$\sqrt{4}=2$ です。`,
  ),
  'm3-composition-1-v1': step(
    '指定された値を代入する',
    m`$g(x)=x-2$ の $g(5)$ は、$x$ を $5$ に替えて $5-2$ と読みます。`,
    m`$g(x)=x-2$ のとき $g(4)$ は？`,
    m`$g(4)=4-2=2$ です。`,
  ),
  'm3-composition-2-v1': step(
    '最後の操作を読む',
    m`$(2x+1)^2$ は、括弧の中の $2x+1$ を求めてから、全体を二乗します。`,
    m`$(x-1)^2$ で最後にする操作は？`,
    m`括弧全体の二乗です。`,
  ),
  'm3-composition-domain-1-v1': realRoot,
  'm3-composition-domain-2-v1': step(
    '分母の条件を見る',
    m`$0$ では割れないので、$\frac{1}{u}$ の条件は $u\ne 0$ です。`,
    m`$\frac{1}{x-1}$ に $x=1$ を入れられますか。`,
    m`分母が $1-1=0$ になるので入れられません。`,
  ),
  'm3-inverse-functions-1-v1': step(
    '式を入力の値に戻す',
    m`$y=3x-2$ では、引いた $2$ を両辺に足すと $y+2=3x$。次に両辺を $3$ で割ります。`,
    m`$y=2x-1$ を $x$ について解くと？`,
    m`$y+1=2x$ なので、$x=\frac{y+1}{2}$ です。`,
  ),
  'm3-inverse-functions-2-v1': step(
    '二乗すると同じになる数',
    m`$2$ も $-2$ も二乗すると $4$ です。$x^2=4$ には正負二つの解があります。`,
    m`$x^2=1$ の実数解をすべて挙げると？`,
    m`$1^2=(-1)^2=1$ なので、$x=1,-1$ です。`,
  ),
  'm3-graph-equations-1-v1': realRoot,
  'm3-graph-equations-2-v1': step(
    '分数の符号を読む',
    m`正の数を負の数で割ると負になります。$\frac{1}{-2}=-\frac{1}{2}$ です。`,
    m`$x=-1$ のとき $\frac{1}{x}$ の符号は？`,
    m`$\frac{1}{-1}=-1$ なので負です。`,
  ),
  'm3-functions-check-1-v1': step(
    '代入してから二乗する',
    m`$f(x)=x^2+1$ なら、$f(2)$ は $2$ を二乗した値に $1$ を足します。`,
    m`$f(x)=x^2+1$ のとき $f(1)$ は？`,
    m`$f(1)=1^2+1=2$ です。`,
  ),
  'm3-functions-check-2-v1': step(
    '根号の中を調べる',
    m`$\sqrt{x-1}$ が実数になるのは、根号の中が $0$ 以上、つまり $x-1\ge 0$ のときです。`,
    m`$\sqrt{x-2}$ が実数となる条件は？`,
    m`$x-2\ge 0$ を解いて $x\ge 2$ です。`,
  ),

  // 第2章 数列の極限
  'm3-sequence-rational-limit-1-v1': step(
    '分母と分数の大きさ',
    m`分子が $1$ で正の分母がいくらでも大きくなると、分数は $0$ に近づきます。$n$ も $n^2$ もそのような分母です。`,
    m`$n\to\infty$ のとき、$\frac{1}{n^2}$ は何に近づきますか。`,
    m`$n^2$ がいくらでも大きくなるので、$0$ です。`,
  ),
  'm3-sequence-rational-limit-2-v1': step(
    '増え方に上限があるか',
    m`$3n$ は $3,6,9,\ldots$ と、毎回 $3$ ずつ増えます。何回でも足せるので、どんな大きな値も超えます。`,
    m`$n\to\infty$ のとき、$2n$ はどうなりますか。`,
    m`毎回 $2$ ずつ増えてどんな値も超えるので、正の無限大へ発散します。`,
  ),
  'm3-sequence-radical-limit-1-v1': step(
    '和と差の積を作る',
    m`$(a-b)(a+b)=a^2-b^2$。例えば $a=\sqrt{5}$ なら、$a^2=5$ です。`,
    m`$(\sqrt{3}-1)(\sqrt{3}+1)$ は？`,
    m`$(\sqrt{3})^2-1^2=3-1=2$ です。`,
  ),
  'm3-sequence-radical-limit-2-v1': step(
    '根号を外すときの符号',
    m`$\sqrt{n^2}$ は二乗すると $n^2$ になる数のうち、$0$ 以上の数です。正の整数 $n$ なら $n$ 自身です。`,
    m`$a>0$ のとき $\sqrt{a^2}$ は？`,
    m`$a$ は正なので $\sqrt{a^2}=a$ です。`,
  ),
  'm3-geometric-sequence-limit-1-v1': step(
    '数直線で距離を比べる',
    m`絶対値は $0$ からの距離です。$-\frac{1}{3}$ の絶対値は $\frac{1}{3}$ です。`,
    m`$\left|-\frac{1}{2}\right|$ は $1$ より小さいですか。`,
    m`はい。$\left|-\frac{1}{2}\right|=\frac{1}{2}<1$ です。`,
  ),
  'm3-sequence-squeeze-1-v1': step(
    '余弦の値の範囲',
    m`$\cos t$ は単位円上の点の横座標です。$-1\le\cos t\le 1$ なので、絶対値は $1$ 以下です。`,
    m`$|\cos x|$ は $1$ を超えますか。`,
    m`超えません。横座標の絶対値は半径 $1$ 以下です。`,
  ),
  'm3-sequence-squeeze-2-v1': step(
    '一定の値からの差を見る',
    m`$n\to\infty$ で $\frac{1}{n}\to 0$。足しても引いても、$2$ からの差が $0$ に近づきます。`,
    m`$n\to\infty$ のとき、$1-\frac{1}{n}$ は何に近づきますか。`,
    m`$1-0=1$ に近づきます。`,
  ),
  'm3-infinite-series-meaning-1-v1': step(
    '添字から足す項を読む',
    m`$S_3$ は初項から第 $3$ 項までの和です。$1,\frac{1}{2},\frac{1}{4}$ なら、次の三つを足します。`,
    m`同じ数列の $S_2$ は？`,
    m`初項から第 $2$ 項までなので、$S_2=1+\frac{1}{2}=\frac{3}{2}$ です。`,
    m`S_3=a_1+a_2+a_3=1+\frac{1}{2}+\frac{1}{4}`,
  ),
  'm3-infinite-series-meaning-2-v1': step(
    '一定のままの数列',
    m`$a_n=2$ なら、どの項も $2$ との差が $0$ です。したがって極限は $2$ です。`,
    m`すべての項が $5$ の数列の極限は？`,
    m`どの項も $5$ との差が $0$ なので、極限は $5$ です。`,
  ),
  'm3-geometric-series-1-v1': step(
    '隣り合う項を割る',
    m`$4,2,1,\ldots$ の最初の項は $4$。次の項を前の項で割ると $2\div4=\frac{1}{2}$ です。`,
    m`次の組でも $1\div2$ は同じ値ですか。`,
    m`はい。$1\div2=\frac{1}{2}$ で、この等比数列の公比です。`,
  ),
  'm3-telescoping-series-1-v1': step(
    '分母を積にそろえる',
    m`正の整数 $k$ について、左の分数の上下に $k+1$、右の分数の上下に $k$ を掛けます。`,
    m`$\frac{1}{2}-\frac{1}{3}$ を通分して計算すると？`,
    m`$\frac{3-2}{2\cdot 3}=\frac{1}{6}$ です。`,
    m`\frac{1}{k}-\frac{1}{k+1}=\frac{(k+1)-k}{k(k+1)}`,
  ),
  'm3-telescoping-series-2-v1': step(
    '同じ大きさの正負の項を探す',
    m`$-\frac{1}{2}$ と $+\frac{1}{2}$ を合わせると $0$ になります。`,
    m`$(1-\frac{1}{2})+(\frac{1}{2}-\frac{1}{3})$ は？`,
    m`真ん中の二つが打ち消し合い、$1-\frac{1}{3}=\frac{2}{3}$ です。`,
  ),
  'm3-recurrence-limit-1-v1': step(
    '前の項を式に入れる',
    m`$a_{n+1}=\frac{a_n+2}{2}$ に $n=1$ を入れると、$a_2=\frac{a_1+2}{2}$。$a_1=0$ なら $a_2=1$ です。`,
    m`同じ規則で、$a_2=1$ のとき $a_3$ は？`,
    m`$a_3=\frac{a_2+2}{2}=\frac{3}{2}$ です。`,
  ),
  'm3-recurrence-limit-2-v1': step(
    '公比の絶対値を見る',
    m`等比数列の公比を $r$ とすると、$|r|<1$ なら $r^{n-1}\to 0$ です。初項を掛けても極限は $0$ です。`,
    m`初項 $1$、公比 $\frac{1}{2}$ の等比数列の極限は？`,
    m`$\left|\frac{1}{2}\right|<1$ なので $0$ です。`,
  ),
  'm3-sequences-check-1-v1': step(
    '添字を一般項に入れる',
    m`$a_n=n+1$ なら、$a_3$ は $n$ に $3$ を入れた値です。`,
    m`$a_n=n+1$ のとき $a_2$ は？`,
    m`$a_2=2+1=3$ です。`,
  ),
  'm3-sequences-check-2-v1': reciprocalLimit,

  // 第3章 関数の極限と連続性
  'm3-limit-and-value-1-v1': step(
    '分母だけを取り出す',
    m`分母が $x-2$ なら、$x-2=0$ を解くと $x=2$。$0$ では割れないので、この値は代入できません。`,
    m`$\frac{x+1}{x-3}$ の分母が $0$ になる値は？`,
    m`$x-3=0$ より $x=3$ です。`,
  ),
  'm3-limit-and-value-2-v1': step(
    '関数に値を入れる',
    m`$f(x)=x^2$ は、入力した数を二乗して返します。$f(2)$ では $2$ を二乗します。`,
    m`$f(x)=x^2$ のとき $f(3)$ は？`,
    m`$f(3)=3^2=9$ です。`,
  ),
  'm3-one-sided-limits-1-v1': step(
    '負の数の絶対値',
    m`絶対値は $0$ からの距離です。負の数は符号を反転して距離を求めます。`,
    m`$a<0$ のとき $|a|$ を絶対値なしで表すと？`,
    m`$-a$ です。例えば $a=-2$ なら $-a=2$ です。`,
  ),
  'm3-direct-substitution-1-v1': step(
    '負の数を二乗する',
    m`$(-2)^2=(-2)(-2)=4$ です。また、負の数を引くときは、符号を反転して足します。`,
    m`$(-1)^2-(-1)$ は？`,
    m`$1+1=2$ です。`,
  ),
  'm3-factorization-limits-1-v1': step(
    '二乗の差を見つける',
    m`$9=3^2$ なので、$x^2-9$ は $a^2-b^2=(a-b)(a+b)$ の形です。`,
    m`$x^2-4$ を因数分解すると？`,
    m`$4=2^2$ より、$(x-2)(x+2)$ です。`,
  ),
  'm3-factorization-limits-2-v1': step(
    '同じ数で割る',
    m`$a\ne 0$ なら $\frac{a}{a}=1$ です。$x\ne 2$ のとき $x-2$ をこの $a$ と見られます。`,
    m`$x\ne 1$ のとき $\frac{x-1}{x-1}$ は？`,
    m`$x-1\ne 0$ なので $1$ です。`,
  ),
  'm3-rationalizing-limits-1-v1': step(
    '和と差を掛ける',
    m`$(a-b)(a+b)=a^2-b^2$ です。$x\ge -1$ なら、$a=\sqrt{x+1}$ の二乗は $x+1$ です。`,
    m`$t\ge 0$ のとき $(\sqrt{t}-1)(\sqrt{t}+1)$ は？`,
    m`$(\sqrt{t})^2-1^2=t-1$ です。`,
  ),
  'm3-rationalizing-limits-2-v1': step(
    '通分して分子をまとめる',
    m`$x\ne-2$ なら分母を $2(x+2)$ にそろえられます。引く側の分子全体を括弧で囲みます。`,
    m`$t\ne 0$ のとき $\frac{1}{t}-\frac{1}{2}$ を通分すると？`,
    m`$\frac{2}{2t}-\frac{t}{2t}=\frac{2-t}{2t}$ です。`,
    m`\frac{1}{x+2}-\frac{1}{2}=\frac{2-(x+2)}{2(x+2)}`,
  ),
  'm3-limits-at-infinity-2-v1': step(
    '二乗の平方根は絶対値',
    m`$\sqrt{x^2}=|x|$ です。$x<0$ のときは、符号を反転すると正になります。`,
    m`$t<0$ なら $\sqrt{t^2}$ は？`,
    m`$|t|=-t$ なので $-t$ です。`,
  ),
  'm3-trigonometric-limits-2-v1': step(
    '単位円の半径の傾きを読む',
    m`単位円上の点 $(\cos x,\sin x)$ と原点を結ぶ直線の傾きが $\tan x$ です。傾きは縦の差を横の差で割って求めます。`,
    m`$\cos t\ne 0$ のとき、$\tan t$ を正弦と余弦で表すと？`,
    m`横の差は $\cos t$、縦の差は $\sin t$ なので、$\tan t=\frac{\sin t}{\cos t}$ です。`,
  ),
  'm3-e-and-natural-log-1-v1': step(
    '分母と指数に同じ値を入れる',
    m`$n=1$ なら、分母の $n$ と指数の $n$ を両方とも $1$ に替えます。`,
    m`$\left(1+\frac{1}{n}\right)^n$ に $n=2$ を入れた式は？`,
    m`$\left(1+\frac{1}{2}\right)^2$ です。`,
    m`\left(1+\frac{1}{1}\right)^1=2`,
  ),
  'm3-exponential-log-limits-1-v1': step(
    '対数を指数に戻す',
    m`自然対数 $\log e$ は「$e$ を何乗すると $e$ になるか」という問いです。$e^1=e$ なので $1$ です。`,
    m`自然対数 $\log 1$ は？`,
    m`$e^0=1$ なので $\log 1=0$ です。`,
  ),
  'm3-continuity-1-v1': step(
    '一次式の極限',
    m`$x$ が $2$ に近づけば、$x+2$ は $2+2$ に近づきます。`,
    m`$\lim_{x\to 1}(x+2)$ は？`,
    m`$1+2=3$ です。`,
  ),
  'm3-continuity-2-v1': step(
    '指定した点での値を求める',
    m`$f(0)$ は $x$ に $0$ を入れた値です。$f(x)=x^2$ なら $0$ を二乗します。`,
    m`$g(x)=x^2$ のとき $g(1)$ は？`,
    m`$g(1)=1^2=1$ です。`,
  ),
  'm3-intermediate-value-1-v1': step(
    '両端での値を計算する',
    m`$f(x)=x^2-2$ に $1$ と $2$ を入れると、$f(1)=1-2=-1$、$f(2)=4-2=2$ です。`,
    m`$g(x)=x^2-3$ のとき、$g(1)$ と $g(2)$ はそれぞれ正ですか、負ですか。`,
    m`$g(1)=1-3=-2$ は負、$g(2)=4-3=1$ は正です。`,
  ),
  'm3-function-limits-check-1-v1': step(
    '式に数を入れる',
    m`$f(x)=x^2+1$ では、入力した数を二乗し、$1$ を足します。`,
    m`この関数の $f(0)$ は？`,
    m`$f(0)=0^2+1=1$ です。`,
  ),
  'm3-function-limits-check-2-v1': step(
    '左側から近づく',
    m`$x\to 1-0$ では $x<1$ です。両辺から $1$ を引くと $x-1<0$ です。`,
    m`$x\to 2-0$ のとき $x-2$ の符号は？`,
    m`$x<2$ なので $x-2$ は負です。`,
  ),

  // 第4章 微分法
  'm3-derivative-meaning-ready-1-v1': step(
    '負の数は括弧ごと代入する',
    m`$f(x)=x^2$ で $x$ を $-2$ に替えると、負号も含めて二乗するので $f(-2)=(-2)^2$ です。`,
    m`$f(x)=x^2$ のとき $f(-1)$ は？`,
    m`$f(-1)=(-1)^2=(-1)(-1)=1$ です。`,
  ),
  'm3-derivative-meaning-ready-2-v1': increment,
  'm3-derivative-definition-ready-1-v1': step(
    '入力を一つのまとまりにする',
    m`$f(t)=t^2+t$ の $f(x+h)$ は、二つの $t$ をどちらも $(x+h)$ に替えます。`,
    m`$g(t)=t^2+1$ のとき $g(x+h)$ は？`,
    m`二乗するのは入力全体なので、$g(x+h)=(x+h)^2+1$ です。`,
  ),
  'm3-derivative-definition-ready-2-v1': step(
    '共通の因数をくくる',
    m`$3h+h^2=h(3+h)$ です。$h\ne 0$ なら、分母と分子をともに $h$ で割れます。`,
    m`$h\ne 0$ のとき $\frac{2h+h^2}{h}$ は？`,
    m`$\frac{h(2+h)}{h}=2+h$ です。`,
  ),
  'm3-differentiability-ready-1-v1': step(
    '絶対値を外して割る',
    m`$h<0$ なら $|h|=-h$。$h$ は $0$ ではないので、分母と分子の $h$ を約分できます。`,
    m`$t<0$ のとき $\frac{|t|}{t}$ は？`,
    m`$\frac{-t}{t}=-1$ です。`,
  ),
  'm3-differentiability-ready-2-v1': step(
    '原点までの距離を見る',
    m`$|x|$ は数直線上の $x$ と $0$ の距離です。どちらから $0$ に近づいても、距離は $0$ に近づきます。`,
    m`$x=0$ のときの距離 $|0|$ は、この極限と同じですか。`,
    m`はい。$|0|=0$ で、極限も $0$ です。`,
  ),
  'm3-power-derivatives-ready-1-v1': step(
    '逆数を負の指数で表す',
    m`$x\ne 0$ のとき、正の整数 $n$ について $\frac{1}{x^n}=x^{-n}$ です。`,
    m`$x\ne 0$ のとき $\frac{1}{x^2}$ を累乗で表すと？`,
    m`指数 $2$ の符号を逆にして、$x^{-2}$ です。`,
  ),
  'm3-power-derivatives-ready-2-v1': step(
    '指数を分数にそろえる',
    m`$x>0$ で $\sqrt{x}=x^{\frac{1}{2}}$。指数から $1$ を引くには、$1=\frac{2}{2}$ と書きます。`,
    m`$\frac{1}{2}-\frac{2}{2}$ は？`,
    m`$\frac{1-2}{2}=-\frac{1}{2}$ です。`,
  ),
  'm3-trigonometric-derivatives-ready-1-v1': step(
    '単位円の座標を読む',
    m`角 $x$ の点は $(\cos x,\sin x)$ です。角 $0$ の点は単位円の右端 $(1,0)$ です。`,
    m`$\sin 0$ は、この点のどちらの座標で、値はいくつですか。`,
    m`縦座標なので $\sin 0=0$ です。横座標は $\cos 0=1$ です。`,
  ),
  'm3-trigonometric-derivatives-ready-2-v1': step(
    '正接の分母を調べる',
    m`$\tan x$ は $\frac{\sin x}{\cos x}$ で表されます。分母が $0$ では割れません。`,
    m`$\frac{\sin t}{\cos t}$ が定義されないのはどんなときですか。`,
    m`分母が $0$ になる $\cos t=0$ のときです。`,
  ),
  'm3-exponential-log-derivatives-ready-1-v1': step(
    '指数と対数を行き来する',
    m`$e^0=1$ は「$e$ を $0$ 乗すると $1$」という意味です。自然対数 $\log 1$ はこの指数を返します。`,
    m`$e^0=1$ を対数の式で書くと？`,
    m`$\log 1=0$ です。`,
  ),
  'm3-exponential-log-derivatives-ready-2-v1': step(
    '底の変換で自然対数へ',
    m`$x>0$ で $y=\log_2 x$ なら $2^y=x$。両辺の自然対数を取り、$\log 2$ で割ります。`,
    m`$x>0$ のとき $\log_3 x$ を自然対数で表すと？`,
    m`$\log_3 x=\frac{\log x}{\log 3}$。分母には元の底 $3$ の対数が入ります。`,
    m`y\log 2=\log x\ \Rightarrow\ y=\frac{\log x}{\log 2}`,
  ),
  'm3-product-derivative-ready-1-v1': step(
    '掛けている二つの関数を分ける',
    m`$x\sin x$ の因子は $x$ と $\sin x$。それぞれを別々に微分すると、$1$ と $\cos x$ です。`,
    m`$x\cos x$ の二つの因子を別々に微分すると？`,
    m`$x$ の導関数は $1$、$\cos x$ の導関数は $-\sin x$ です。`,
  ),
  'm3-product-derivative-ready-2-v1': step(
    '共通する因数を一つ消す',
    m`$x^2=x\cdot x$ です。$x\ne 0$ なら分母の $x$ と、分子の二つの $x$ のうち一つを約分できます。`,
    m`$t\ne 0$ のとき $t^2\cdot\frac{1}{t}$ は？`,
    m`$\frac{t\cdot t}{t}=t$ です。条件 $t\ne 0$ は残ります。`,
  ),
  'm3-quotient-derivative-ready-1-v1': step(
    '分子と分母を分けて見る',
    m`$\frac{x^2+1}{x-1}$ では、分子は $x^2+1$、分母は $x-1$ です。それぞれを微分するとき、定数の微分は $0$ です。`,
    m`分子 $x^2+1$ と分母 $x-1$ を別々に微分すると？`,
    m`$(x^2+1)'=2x$、$(x-1)'=1$ です。`,
  ),
  'm3-quotient-derivative-ready-2-v1': step(
    '括弧全体を引く',
    m`$-(x-1)=-x+1$ です。括弧の中の二つの項の符号を両方とも変えます。`,
    m`$x+2-(x-1)$ を整理すると？`,
    m`$x+2-x+1=3$ です。`,
  ),
  'm3-chain-rule-ready-1-v1': innerAndOuter,
  'm3-chain-rule-ready-2-v1': step(
    '各項を微分する',
    m`$x^2$ の導関数は $2x$、$-2x$ の導関数は $-2$。差は項ごとに微分します。`,
    m`$u=x^2-x$ のとき $\frac{du}{dx}$ は？`,
    m`$\frac{du}{dx}=2x-1$ です。`,
  ),
  'm3-chain-rule-functions-ready-1-v1': step(
    '対数の中身を取り出す',
    m`$\log(x^2+1)$ で $u=x^2+1$ とすると $\log u$。内側は $x^2+1$、外側の操作は自然対数を取ることです。`,
    m`$\log(x+1)$ で自然対数を取る前の式はどこですか。`,
    m`内側の式は $x+1$ です。`,
  ),
  'm3-chain-rule-functions-ready-2-v1': step(
    'どこを二乗するか',
    m`$\cos^2 x=(\cos x)^2$ は余弦の値を二乗します。$\cos(x^2)$ は角を二乗してから余弦を取ります。`,
    m`$\sin^2 x$ を括弧を使って書くと？`,
    m`正弦の値を二乗するので $(\sin x)^2$ です。`,
  ),
  'm3-simplify-before-derivative-ready-1-v1': step(
    '分子をくくって条件を残す',
    m`$x^3+x=x(x^2+1)$ です。元の分母が $x$ なら、約分後も $x\ne 0$ は必要です。`,
    m`$\frac{x^2+x}{x}$ を整理し、条件も書くと？`,
    m`$\frac{x(x+1)}{x}=x+1$ で、条件は $x\ne 0$ です。`,
  ),
  'm3-simplify-before-derivative-ready-2-v1': step(
    '単位円の半径に戻す',
    m`単位円上の点 $(\cos x,\sin x)$ と原点との距離は $1$ です。二つの座標の二乗和は半径の二乗です。`,
    m`$\cos^2 x+\sin^2 x$ はいくつですか。`,
    m`$1^2=1$ です。二つの項の順を替えても和は同じです。`,
  ),
  'm3-logarithmic-differentiation-ready-1-v1': step(
    '真数の指数を前に出す',
    m`$a>0$ のとき $\log(a^b)=b\log a$。真数が $x^x$ なら、指数も $x$ です。`,
    m`$x>0$ のとき $\log(x^2)$ は？`,
    m`指数 $2$ を前に出すと $2\log x$ です。`,
  ),
  'm3-logarithmic-differentiation-ready-2-v1': step(
    '自然対数と内側の関数を分ける',
    m`$y>0$ のとき、$\log y$ を $y$ で微分すると $\frac{1}{y}$。$x$ で微分するには、さらに $y$ の導関数を掛けます。`,
    m`$u=u(x)$ が正で微分可能なとき、$\frac{d}{dx}\log u$ は？`,
    m`$\frac{1}{u}\cdot\frac{du}{dx}=\frac{u'}{u}$ です。`,
  ),
  'm3-implicit-derivative-ready-2-v1': step(
    '点の座標を円の式に入れる',
    m`$x^2+y^2=1$ に点の座標を入れ、二乗和が $1$ なら円上の点です。`,
    m`点 $\left(\frac{4}{5},\frac{3}{5}\right)$ はこの円の上にありますか。`,
    m`$\frac{16}{25}+\frac{9}{25}=1$ なので、円上にあります。`,
  ),
  'm3-inverse-derivative-ready-1-v1': step(
    '入力と出力を逆にたどる',
    m`逆関数 $g$ は $f$ の出力を元の入力に戻します。$f(2)=5$ なら、$g$ は $5$ から $2$ に戻します。`,
    m`$f(3)=7$ で $f$ の逆関数が $g$ のとき、$g(7)$ は？`,
    m`$f$ で出力が $7$ になる入力は $3$ なので、$g(7)=3$ です。`,
    m`2\xrightarrow{f}5\quad 5\xrightarrow{g}2`,
  ),
  'm3-parametric-derivative-ready-1-v1': step(
    'どの文字で微分するか',
    m`$\frac{dx}{dt}$ は $x$ の式を $t$ で微分したものです。$t^2$ は $2t$ に、定数は $0$ になります。`,
    m`$x=t^2+3$ のとき $\frac{dx}{dt}$ は？`,
    m`$\frac{dx}{dt}=2t+0=2t$ です。`,
  ),
  'm3-choose-derivative-ready-2-v1': step(
    '最後の操作を残す',
    m`$(\sin x)^2$ では $u=\sin x$ と置くと $u^2$ だけが残ります。この二乗が外側の操作です。`,
    m`$(\cos x)^2$ の外側の操作は？`,
    m`$\cos x$ を一つの数と見れば、その二乗です。`,
  ),
  'm3-derivatives-check-ready-value-v1': increment,
  'm3-derivatives-check-ready-structure-v1': innerAndOuter,

  // 第5章 微分法の応用
  'm3-tangent-at-point-ready-1-v1': step(
    '点と傾きから直線を作る',
    m`点 $(a,b)$ を通り傾き $m$ の直線では、縦の差 $y-b$ が横の差 $x-a$ の $m$ 倍です。`,
    m`点 $(1,1)$ を通り傾き $2$ の直線の式は？`,
    m`$y-1=2(x-1)$ なので $y=2x-1$ です。`,
    m`y-b=m(x-a)`,
  ),
  'm3-curve-sketch-ready-2-v1': step(
    'グラフに含められる点か',
    m`$y=\frac{1}{x}$ の分母に $0$ は入れられません。$x=0$ に対応する点がないので、左右の曲線は分けて描きます。`,
    m`$y=\frac{2}{x}$ のグラフは原点を通りますか。`,
    m`通りません。原点では $x=0$ となり、式が定義されないためです。`,
  ),
  'm3-applications-check-ready-1-v1': step(
    '接点と傾きをそろえる',
    m`$f(x)=x^2$ なら、$x=1$ での接点は $(1,1)$ です。$f'(x)=2x$ より、その点での接線の傾きは $2$ です。`,
    m`点 $(1,1)$ を通り傾き $2$ の直線の式は？`,
    m`$y-1=2(x-1)$ より $y=2x-1$ です。`,
  ),
  'm3-applications-check-ready-2-v1': step(
    '導関数の符号を決める因子',
    m`$e^x$ は常に正です。$f'(x)=e^x(x+1)$ の符号は $x+1$ だけで決まります。`,
    m`$g'(x)=x+1$ のとき、$g$ はどこで減少し、どこで増加しますか。`,
    m`$x<-1$ では導関数が負なので減少し、$x>-1$ では正なので増加します。`,
  ),
} satisfies Record<string, WarmupRepair>;
