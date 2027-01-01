import {intervalStart} from "./first-visuals";
const m=String.raw;
export const visualLessons = {
 "jr-fractions": {
  kind:"fractions",title:"同じ大きさの区切りにそろえる",
  goal:"まず、二つの分数を同じ大きさの区切りで表します。",
  check:"通分しても、色の付いた部分の大きさは変わりません。",
  steps:["元の分数","六等分にそろえる","同じ区切りを足す"],
  text:["同じ長さの帯を使います。上は三等分したうちの二つ、下は二等分したうちの一つです。","どちらも六等分すると、上は四つ分、下は三つ分です。","六等分した区切りが七つ分。一つ分の帯を越えます。"],
  tex:[m`\dfrac23+\dfrac12`,m`\dfrac46+\dfrac36`,m`\dfrac76=1+\dfrac16`],
 },
 "rational": {
  kind:"cancel",title:"共通因数で割る",
  goal:"同じ文字ではなく、分子と分母に共通する「掛けている式」を探します。",
  check:m`元の分母が$0$になる $x=1$ は、約分後も使えません。`,
  steps:["元の分母を確かめる","分子を因数分解","共通の因数で割る"],
  text:[m`分母が $0$ になる $x=1$ は、先に除きます。`,m`二乗の差を積に直すと、共通の因数が見えます。`,m`$x\ne1$ なら $\frac{x-1}{x-1}=1$ です。約分後も $x=1$ は除きます。`],
  tex:[m`\dfrac{x^2-1}{x-1}\quad(x\ne1)`,m`\dfrac{(x-1)(x+1)}{x-1}`,m`x+1\quad(x\ne1)`],
 },
 "m1-linear-inequalities": {
  kind:"inequality",title:"負の数を掛けると、左右が逆になる",
  goal:"不等号を覚える前に、数直線で二つの数の左右を比べます。",
  check:"足す・引く操作と、負の数を掛ける・割る操作を区別します。",
  steps:["大小を見る","負の数を掛ける","不等式を解く"],
  text:[m`数直線では右の数ほど大きくなります。$2$ は $5$ より左です。`,m`両方に $-1$ を掛けると、$-2$ は $-5$ より右になります。大小の順序が逆です。`,m`両辺を $-2$ で割ります。不等号を逆にし、解を数直線で表します。白丸は $-3$ を含まない印です。`],
  tex:[m`2<5`,m`-2>-5`,m`-2x<6\ \Longrightarrow\ x>-3`],
 },
 "m1-interval-extrema": {
  kind:"extrema",title:intervalStart.title,
  goal:"まず、指定された区間の外を除きます。残ったグラフのどこが高く、どこが低いでしょう。",
  check:"ここでは両端を含む区間を扱います。同じ値をとる点が複数あれば、すべて答えます。",
  steps:["区間を選ぶ","候補を調べる","高さを比べる"],
  text:[intervalStart.text,"軸 $x=1$ から離れるほど高くなります。区間内の頂点と両端を比べます。","同じ高さの点があれば、その高さをとる $x$ をすべて答えます。"],
  tex:[intervalStart.equation,intervalStart.equation,intervalStart.equation],
 },
 "ma-combination": {
  kind:"combination",title:"同じ二人を、二度数えていないか",
  goal:"並ぶ順番を変えても、選ばれた人が同じなら一組です。",
  check:m`$r$ 人の組なら、同じ組を $r!$ 回ずつ数えるので $r!$ で割ります。`,
  steps:["順番付きで数える","同じ二人をまとめる","一組ずつ数える"],
  text:[m`四人 $A,B,C,D$ から、順番を付けて二人選ぶと十二通りです。`,m`$AB$ と $BA$ は同じ二人。他の組も必ず二通りずつあります。`,"各組から一つずつ残すと六組です。何組でも同じ回数ずつ重複していたので、二で割れます。"],
  tex:[m`4\times3=12`,m`AB,\ BA\ \longrightarrow\ \{A,B\}`,m`{}_4C_2=\dfrac{4\times3}{2}=6`],
 },
 "mb-geometric-sum": {
  kind:"geometric",title:"公比を掛けて、同じ項をそろえる",
  goal:"元の和と、公比を掛けた和を並べてみます。",
  check:m`公比 $r=1$ では引いた式が $0=0$ になるので、この割り算はできません。同じ項を $n$ 個足して $S_n=na$ とします。`,
  steps:["同じ和を用意する","公比を掛ける","そろった項を引く"],
  text:[m`$S=2+4+8+16$ とします。公比は $2$ です。`,"下の行の各項を二倍すると、上の行の一つ先の項と一致します。","下の行から上の行を引くと、途中の項は消えます。最後の項と最初の項だけが残ります。"],
  tex:[m`S=2+4+8+16`,m`2S=4+8+16+32`,m`2S-S=32-2=30`],
 },
 "m3-signed-area": {
  kind:"area",title:"定積分では引く部分も、面積では足す",
  goal:"まずグラフが横軸を横切るところで区間を分けます。",
  check:m`連続な $f$ と $a<b$ に対し、面積は $\int_a^b|f(x)|\,dx$。軸より下でも、面積自体は負になりません。`,
  steps:["0になる点で分ける","定積分を求める","面積を求める"],
  text:[m`$y=x$ は $x=0$ で符号が変わります。左の三角形の面積は $\dfrac12$、右は $2$ です。`,"定積分は、横軸より下の部分を負の寄与として加えます。","面積は二つの三角形の面積を足します。左側では高さを正にするため、被積分関数を逆符号にします。"],
  tex:[m`[-1,0]\quad\text{と}\quad[0,2]`,m`\int_{-1}^{2}x\,dx=-\dfrac12+2=\dfrac32`,m`S=\dfrac12+2=\dfrac52`],
 },
 "mc-complex-rotation": {
  kind:"rotation",title:"中心を原点に移してから回す",
  goal:"原点を中心とする回転の式を使うため、まず点と中心を同じ量だけ動かします。",
  check:m`中心 $\alpha$ 自身なら、$z-\alpha=0$ なので最後も $\alpha$。中心が動かないことを確かめられます。`,
  steps:["元の点と中心","中心を原点へ","反時計回りに回す","中心の位置を戻す"],
  text:[m`$z=4+3i$ を $\alpha=1+2i$ のまわりに反時計回りに $90^\circ$ 回します。`,"点と中心の両方から同じ複素数を引きます。中心から見た点の位置が残ります。",m`原点中心なら $i$ を掛けます。中心からの距離を保ち、反時計回りに直角だけ回ります。`,"最初に引いた複素数を足し、中心の位置を戻します。"],
  tex:[m`z=4+3i,\quad\alpha=1+2i`,m`z-\alpha=3+i`,m`i(3+i)=-1+3i`,m`w=\alpha+i(z-\alpha)=5i`],
 },
} as const;
export type VisualSlug=keyof typeof visualLessons;
export type VisualKind=typeof visualLessons[VisualSlug]["kind"];
