import type { OperationMap } from "../lib/lesson-operation";
import {
  ArrayAndTwo,
  FactorBeads,
  FactorRows,
  LikeTerms,
  PrimeGroups,
  ProductArea,
  Ratio,
  SignedScale,
  SignedSum,
  Substitute,
} from "../components/junior-operations/Arithmetic";
import {
  Eliminate,
  Isolate,
  RadicalSquares,
  TwoRoots,
  ZeroProduct,
} from "../components/junior-operations/Equations";
import {
  ConstantProduct,
  CoordinateWalk,
  MirrorParabola,
  Slope,
} from "../components/junior-operations/Functions";
import {
  Enlarge,
  Inscribed,
  OverlayTriangles,
  ParallelAngles,
  AreaAndVolume,
} from "../components/junior-operations/Geometry";
import { FourTriangles } from "../components/junior-operations/PythagorasProof";
import {
  ChooseBall,
  LevelBars,
  Quartiles,
  TakeSample,
} from "../components/junior-operations/Data";

const m = String.raw;

export const operationsJunior: OperationMap = {
  "jr-signed-add": {
    title: "負の数を足すときの向き",
    frames: [
      m`$3+(-5)$ を数直線で考えます。出発点は $3$ です。`,
      m`負の数を足すので、左へ $5$ 進みます。着いた位置は $-2$ です。`,
    ],
    draw: (t) => <SignedSum time={t} />,
  },
  "jr-signed-product": {
    title: "負の数を掛けると矢印はどう変わるか",
    frames: [
      m`右へ $3$ の矢印に $-2$ を掛けます。`,
      m`大きさを $2$ 倍すると、右へ $6$ の矢印になります。`,
      m`負の符号で向きが逆になるので、積は $-6$ です。`,
    ],
    draw: (t) => <SignedScale time={t} />,
  },
  "jr-order-powers": {
    title: "先にまとめるのはどの点か",
    frames: [
      m`$2+3\times3$ の青緑の点は、$3$ 個ずつ $3$ 組あります。`,
      m`掛け算の部分を先にまとめると、$9$ 個です。`,
      m`別にある $2$ 個を合わせて、$2+9=11$ です。`,
    ],
    draw: (t) => <ArrayAndTwo time={t} />,
  },
  "jr-fractions": "existing",
  "jr-ratio-percent": {
    title: "比に合わせて分ける",
    frames: [
      m`$15$ 個を $2:3$ に分けます。`,
      m`合わせて $5$ 組なので、$1$ 組は $15\div5=3$ 個です。`,
      m`二組と三組に分けると、$6$ 個と $9$ 個になります。`,
    ],
    draw: (t) => <Ratio time={t} />,
  },
  "jr-prime-factors": {
    title: "等しい組に分けて積を読む",
    frames: [
      m`$12$ 個の点を、素数の積で表します。`,
      m`$3$ 組に分けると、各組に $4$ 個あります。`,
      m`各組の $4$ 個は $2$ 個ずつ二組。したがって $12=3\times2\times2$ です。`,
    ],
    draw: (t) => <PrimeGroups time={t} />,
  },
  "jr-numbers-check": {
    title: "括弧の中の負の数を二乗する",
    frames: [
      m`$(-3)^2$ は $(-3)\times(-3)$。左へ $3$ の矢印から始めます。`,
      m`大きさを $3$ 倍した矢印の先は $-9$ です。`,
      m`負の数を掛けるので向きが反転します。$(-3)^2=9$ です。`,
    ],
    draw: (t) => <SignedScale time={t} power />,
  },
  "jr-substitution": {
    title: "文字一つ分を数直線に置く",
    frames: [
      m`$x=-3$ のときの $2x+3$ を考えます。`,
      m`$x$ 一つ分は、左へ $3$ の移動です。`,
      m`$2x$ は同じ移動を二回。$-6$ に着きます。`,
      m`最後に右へ $3$ 進むので、$2(-3)+3=-3$ です。`,
    ],
    draw: (t) => <Substitute time={t} />,
  },
  "jr-like-terms": {
    title: "同じ文字の項を集める",
    frames: [
      m`$3x+2x-3$ で、青緑の札はどれも $x$ 一つ分です。`,
      m`札は合わせて $5$ 枚。定数の $-3$ を残すと $5x-3$ です。`,
    ],
    draw: (t) => <LikeTerms time={t} />,
  },
  "jr-monomials": {
    title: "掛け合わせる因数の個数",
    frames: [
      m`$x^2$ は $x$ 二つの積、$x^3$ は $x$ 三つの積です。`,
      m`二つの積をつなぐと $x$ が五つ並びます。$x^2x^3=x^5$ です。`,
    ],
    draw: (t) => <FactorBeads time={t} />,
  },
  "jr-expansion": {
    title: "積を四つの面積に分ける",
    frames: [
      m`$x>0$ とし、横 $x+2$、縦 $x+1$ の長方形を考えます。`,
      m`横を $x$ と $2$ に分けます。`,
      m`縦も $x$ と $1$ に分けます。四つの面積の和は $x^2+2x+x+2$ です。`,
    ],
    draw: (t) => <ProductArea time={t} />,
  },
  "jr-factorization": {
    title: "同じ組を取り出す",
    frames: [
      m`長い札は $x$、小さい札は $1$。$4x+12$ を四つの等しい組にします。`,
      m`どの組も $x+3$。同じ組が四つあるので $4x+12=4(x+3)$ です。`,
    ],
    draw: (t) => <FactorRows time={t} />,
  },
  "jr-algebra-check": {
    title: "括弧の外の数はどこに掛かるか",
    frames: [
      m`大きい札は $x$、小さい札は $1$。$x+3$ の組が四つあります。`,
      m`札の種類ごとに集めると、大きい札は $4$ 枚、小さい札は $12$ 枚。$4(x+3)=4x+12$ です。`,
    ],
    draw: (t) => <FactorRows time={t} reverse />,
  },
  "jr-linear-equation": "existing",
  "jr-simultaneous": {
    title: "二つの式を足して一文字を消す",
    frames: [
      m`$x+y=5$ と $x-y=1$。右の点一つが $1$ です。`,
      m`二式を足すと $+y$ と $-y$ が打ち消し合い、$2x=6$ が残ります。`,
      m`二等分して $x=3$。最初の式に戻すと $3+y=5$ より $y=2$ です。`,
    ],
    draw: (t) => <Eliminate time={t} />,
  },
  "jr-formula-quantities": {
    title: "全体から一つ分を取り出す",
    frames: [
      m`$y=4x+2$ の関係を、正の量を使った帯で見ます。黄土色は $1$ ずつです。`,
      m`全体 $y$ から $2$ を除くと、同じ長さ $x$ の帯が四本残ります。`,
      m`残りを四等分した一つが $x$。$x=\dfrac{y-2}{4}$ です。`,
    ],
    draw: (t) => <Isolate time={t} />,
  },
  "jr-square-roots": {
    title: "二乗すると同じ数になる二つの位置",
    frames: [
      m`二乗すると $9$ になる数を、数直線上で探します。`,
      m`$3$ と $-3$ はどちらも二乗すると $9$。このうち $\sqrt{9}$ が表すのは正の $3$ です。`,
    ],
    draw: (t) => <TwoRoots time={t} />,
  },
  "jr-root-calculation": {
    title: "根号の中の平方数を取り出す",
    frames: [
      m`面積がそれぞれ $3$ の正方形です。一辺の長さは $\sqrt{3}$ です。`,
      m`四枚を組むと面積は $12$、一辺は小さい正方形の二辺分。$\sqrt{12}=2\sqrt{3}$ です。`,
    ],
    draw: (t) => <RadicalSquares time={t} />,
  },
  "jr-quadratic-equation": {
    title: "どちらの因数が0になるか",
    frames: [
      m`$(x-3)(x+2)=0$ を考えます。二本の帯は各因数の値を示し、左向きは負です。初めは $x=0$ です。`,
      m`$x=3$ で上の因数 $x-3$ が $0$ になり、積も $0$ です。`,
      m`$x=-2$ で下の因数 $x+2$ が $0$。積が $0$ になる解はこの二つです。`,
    ],
    draw: (t) => <ZeroProduct time={t} />,
  },
  "jr-equations-check": {
    title: "等しい大きさの三本の帯",
    frames: [
      m`青緑の帯は $x$、黄土色の小片は $1$。全部の長さは $11$ です。`,
      m`小片二つを取ると、帯三本分が $11-2=9$ です。`,
      m`三等分して $x=3$。戻して確かめると $3\times3+2=11$ です。`,
    ],
    draw: (t) => <Isolate time={t} numeric />,
  },
  "jr-coordinates": {
    title: "座標を横と縦の移動で読む",
    frames: [
      m`原点から点 $(3,-2)$ を取ります。`,
      m`最初の数 $3$ に合わせ、右へ $3$ 進みます。`,
      m`次の数 $-2$ に合わせ、そこから下へ $2$ 進みます。`,
    ],
    draw: (t) => <CoordinateWalk time={t} />,
  },
  "jr-proportion": {
    title: "面積を保つと二辺はどう変わるか",
    frames: [
      m`面積 $12$ の長方形の横を $x$、縦を $y$ とします。横 $2$ のとき縦は $6$ です。`,
      m`横を $3$ に広げると、同じ面積にするには縦を $4$ に縮めます。`,
      m`横が $4$ なら縦は $3$。積 $xy=12$ が一定なので $y$ は $x$ に反比例します。`,
    ],
    draw: (t) => <ConstantProduct time={t} />,
  },
  "jr-linear-function": {
    title: "切片から傾きの分だけ進む",
    frames: [
      m`直線 $y=2x+3$ は $y$ 軸の高さ $3$ を通ります。`,
      m`切片の点 $(0,3)$ から右へ $1$ 進みます。`,
      m`傾きは $2$ なので上へ $2$。直線上の次の点は $(1,5)$ です。`,
    ],
    draw: (t) => <Slope time={t} />,
  },
  "jr-quadratic-function": {
    title: "反対の入力で高さを比べる",
    frames: [
      m`$y=2x^2$ で $x=-1,1$ の点は、どちらも高さ $2$ です。`,
      m`左右へ同じ距離だけ動かすと、高さはそろったままです。$x=-3,3$ ではどちらも $y=18$ です。`,
    ],
    draw: (t) => <MirrorParabola time={t} />,
  },
  "jr-functions-check": {
    title: "横の座標から直線上の点を探す",
    frames: [
      m`直線 $y=2x$ 上で、横の座標が $3$ の点を探します。`,
      m`まず横軸の $3$ に進みます。`,
      m`そこから縦にたどると、高さ $2\times3=6$ で直線と交わります。点は $(3,6)$ です。`,
    ],
    draw: (t) => <CoordinateWalk time={t} check />,
  },
  "jr-angles": {
    title: "同位角を重ねる",
    frames: [
      m`二本の平行線に、斜めの直線が交わっています。`,
      m`下の交点の角を向きを変えずに上の交点へ移すと、二辺が重なります。これが等しい同位角です。`,
    ],
    draw: (t) => <ParallelAngles time={t} />,
  },
  "jr-congruence": {
    title: "形を保ったまま重ねる",
    frames: [
      m`二つの三角形を重ねます。`,
      m`青緑の印の頂点を対応する頂点まで平行移動します。`,
      m`その頂点のまわりに回すと、三つの辺が重なります。二つは合同です。`,
    ],
    draw: (t) => <OverlayTriangles time={t} />,
  },
  "jr-similarity": {
    title: "すべての辺を同じ倍率にする",
    frames: [
      m`直角を挟む二辺が $2$ と $5$ の三角形を拡大します。`,
      m`対応する辺が $2$ から $6$ になるなら倍率は $3$。もう一方の辺も $5\times3=15$ になります。`,
    ],
    draw: (t) => <Enlarge time={t} />,
  },
  "jr-circle-angles": {
    title: "同じ弧を見込む角",
    frames: [
      m`黄土色の弧 $AB$ に対する中心角は $\angle AOB=80^\circ$。反対側の円周上で $P$ を動かします。`,
      m`両端が $A,B$ の同じ弧を見込むので、$\angle APB$ は中心角の半分の $40^\circ$ のままです。`,
    ],
    draw: (t) => <Inscribed time={t} />,
  },
  "jr-pythagoras": {
    title: "同じ枠のすき間を二通りに測る",
    frames: [
      m`直角を挟む辺を $a,b$、斜辺を $c$ とします。合同な三角形を4枚並べると、外枠は一辺 $a+b$ の正方形です。`,
      m`二つの印は、もとの直角三角形の二つの鋭角です。和は $90^\circ$ なので、間の角も $180^\circ-90^\circ=90^\circ$。四辺はすべて $c$ なので、中央は正方形です。`,
      m`同じ4枚を移すと、今度は一辺 $a$ と一辺 $b$ の正方形が残ります。`,
      m`どちらも同じ外枠から同じ4枚を除いた面積です。二通りに表すと $c^2=a^2+b^2$。この並べ方はどの直角三角形にも使えます。`,
    ],
    draw: (t) => <FourTriangles time={t} />,
  },
  "jr-area-volume": {
    title: "三角形の面積と角錐の体積",
    frames: [
      m`底辺の長さを $b$ とします。向かいの頂点から底辺を含む直線に下ろした垂線の長さが、高さ $h$ です。`,
      m`同じ三角形をもう1枚、右の斜めの辺の中点を中心に半回転すると、底辺 $b$、高さ $h$ の平行四辺形になります。`,
      m`左端を右に移すと、2枚分の面積は長方形の $bh$。合同な三角形1枚の面積は $\dfrac{bh}{2}$ です。`,
      m`一辺 $a$ の立方体で、一つの頂点を $O$ とします。$O$ を通らない三つの面を、それぞれ角錐の底面にします。`,
      m`$O$ を頂点とする三つの角錐に分けます。青緑の角錐の高さは、底面と直角に交わる立方体の一辺 $a$ です。`,
      m`両側の角錐を回して向きをそろえます。どれも一辺 $a$ の正方形の同じ角から、垂直に $a$ だけ離れた点が頂点です。三つは合同です。`,
      m`この形の角錐は三つで立方体をぴったり埋めます。一つの体積は立方体の $\frac13$、つまり $\frac{a^2\cdot a}{3}$ です。`,
    ],
    draw: (t) => <AreaAndVolume time={t} />,
  },
  "jr-geometry-check": {
    title: "向きの違う三角形で対応する辺を探す",
    frames: [
      m`三角形 $ABC$ の辺 $AB$ は、三角形 $DEF$ のどの辺に重なるでしょう。`,
      m`平行移動で $A$ を $D$ に重ねます。`,
      m`その点を中心に回すと $B$ は $E$ に、$C$ は $F$ に重なります。辺 $AB$ に対応するのは $DE$ です。`,
    ],
    draw: (t) => <OverlayTriangles time={t} clockwise={false} />,
  },
  "jr-averages": "existing",
  "jr-frequency-quartiles": {
    title: "四分位数を決める位置",
    frames: [
      m`八つの値の第1四分位数と第3四分位数を求めます。`,
      m`小さい順に並べ、下の四つと上の四つに分けます。`,
      m`各半分の中央二つを平均します。下は $(2+3)\div2=2.5$、上は $(7+8)\div2=7.5$ です。`,
    ],
    draw: (t) => <Quartiles time={t} />,
  },
  "jr-probability": {
    title: "同じ確率の結果を数える",
    frames: [
      m`赤玉 $3$ 個、白玉 $2$ 個から、どの玉も同じ確率で一つ引きます。`,
      m`五つの結果のうち、赤を引く結果は三つ。したがって確率は $\dfrac35$ です。`,
    ],
    draw: (t) => <ChooseBall time={t} />,
  },
  "jr-sampling": {
    title: "取り出した一部から全体を見積もる",
    frames: [
      m`中身が見えない $30$ 個の玉から、無作為に $10$ 個を取り出す例です。`,
      m`標本では $10$ 個のうち $3$ 個が赤。全体の赤玉は $30\times\dfrac3{10}=9$ 個ほどと推定します。`,
    ],
    draw: (t) => <TakeSample time={t} />,
  },
  "jr-data-check": {
    title: "増えた分を均等に分ける",
    duration: 1400,
    frames: [
      m`例題の $8,3,5,4$ です。最初の柱には、高さ $5$ を超える分が $3$ あります。`,
      m`余っている $3$ を、高さ $3$ の柱へ $2$、高さ $4$ の柱へ $1$ 移します。そろった高さ $5$ が平均値です。`,
      m`元の $8$ を $20$ に直すと、合計は $12$ 増えます。元の分は均したまま、増えた分だけを四つに分けます。`,
      m`どの柱も $12\div4=3$ だけ高くなります。新しい平均値は $5+3=8$ です。`,
    ],
    draw: (t) => <LevelBars time={t} />,
  },
};
