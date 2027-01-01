import { intermediateMotion } from "../../lib/intermediate-value";
import type { OperationMap } from "../../lib/lesson-operation";
import {
  Graph,
  MathLabel,
  Picture,
  clamp,
  gold,
  graph,
  ink,
  m,
  mix,
  slate,
  sweep,
  type Scene,
} from "./plot";

const root = Math.sqrt;
const line = (x: number) => x + 2;
const ratio = (x: number) => (2 * x + 1) / (x + 3);

function sequence(
  title: string,
  frames: string[],
  term: (n: number) => number,
  limit: number,
  ymin: number,
  ymax: number,
  axis = "a_n",
): Scene {
  return graph(
    title,
    frames,
    [0, 11, ymin, ymax],
    (d, t) => {
      const last = 1 + Math.round(9 * t);
      return (
        <>
          {d.line(0, limit, 10.7, limit, slate, true)}
          {Array.from({ length: last }, (_, i) => (
            <g key={i}>
              {d.dot(i + 1, term(i + 1), i + 1 === last ? gold : ink)}
            </g>
          ))}
          {d.line(last, limit, last, term(last), gold)}
        </>
      );
    },
    { xLabel: "n", yLabel: axis, xs: [1, 5, 10], ys: [limit], showZeroY: true },
  );
}

function sumStrip(check: boolean, initial = false): Scene {
  const first = initial ? 2 : 1,
    second = 4,
    unit = initial ? 38 : 43;
  const end = 25 + unit * first;
  const frames = check
    ? [
        m`数列 $${first},4,${initial ? 6 : 7}$ の第2項は、2本目の帯の長さ $4$ です。`,
        m`$S_2$ は最初の2本をつないだ長さです。$S_2=${first}+4=${first + second}$。`,
      ]
    : [
        m`$1,\frac12,\frac14,\ldots$ を足します。長さ $2$ の帯に、まず長さ $1$ を置きます。`,
        m`残りの半分を順に埋めます。$n$ 項目までの長さが部分和で、残りが $0$ に近づくので和は $2$ です。`,
      ];
  const title = check ? "一つの項と、つないだ長さ" : "部分和の行き先を測る";
  return {
    title,
    frames,
    draw: (t) => (
      <Picture label={title}>
        {check ? (
          <>
            <rect x="25" y="47" width={first * unit} height="23" fill={ink} />
            <g transform={`translate(${(end - 105) * t},${-49 * t})`}>
              <rect
                x="105"
                y="96"
                width={second * unit}
                height="23"
                fill={gold}
              />
              <MathLabel x={105 + (second * unit) / 2} y={78} tex="4" />
            </g>
            <MathLabel x={25 + (first * unit) / 2} y={32} tex={String(first)} />
            {(t === 0 || t === 1) && <MathLabel x={25 + (first * unit + second * unit * t) / 2} y={107} tex={t === 1 ? "S_2" : "a_1"} width={40} />}
            <path
              d={`M25 83v6h${first * unit + second * unit * t}v-6`}
              stroke={slate}
              fill="none"
            />
          </>
        ) : (
          <>
            <rect
              x="18"
              y="64"
              width="288"
              height="32"
              fill="#eff4f5"
              stroke={slate}
            />
            {Array.from({ length: 7 }, (_, i) => {
              const start = 18 + 288 * (1 - Math.pow(0.5, i)),
                width = 288 * Math.pow(0.5, i + 1);
              const part = i === 0 ? 1 : clamp(t * 6 - i + 1);
              return (
                <rect
                  key={i}
                  x={start}
                  y="65"
                  width={width * part}
                  height="30"
                  fill={i % 2 ? gold : ink}
                  stroke="white"
                  strokeWidth=".6"
                />
              );
            })}
            <MathLabel x={20} y={114} tex="0" />
            <MathLabel x={162} y={114} tex="1" />
            <MathLabel x={305} y={114} tex="2" />
          </>
        )}
      </Picture>
    ),
  };
}

function twoScales() {
  const title = "内側の出力を外側の入力にする";
  return {
    title,
    frames: [
      m`$g(x)=x+1$、$f(u)=u^2$ とします。$x=2$ をまず $g$ に入れます。`,
      m`$g(2)=3$。この $3$ が、次の関数 $f$ の入力になります。`,
      m`$f(3)=9$。二つの操作を順につないだ結果が $f(g(2))$ です。`,
    ],
    draw: (t: number) => {
      const a = clamp(t),
        b = clamp(t - 1),
        x = 34 + a * 125 + b * 125;
      return (
        <Picture label={title}>
          <path d="M34 91h250" fill="none" stroke="#bccbd1" strokeWidth="2" />
          <MathLabel x={95} y={63} tex="g(x)=x+1" width={106} />
          <MathLabel x={220} y={63} tex="f(u)=u^2" width={110} />
          {[34, 159, 284].map((v, i) => (
            <g key={v}>
              <circle cx={v} cy="91" r="5" fill="white" stroke={slate} />
              <MathLabel x={v} y={118} tex={["2", "3", "9"][i]} />
            </g>
          ))}
          <circle cx={x} cy="91" r="7" fill={t > 1 ? gold : ink} />
        </Picture>
      );
    },
  };
}

function shrinkSecant(a: number): Scene {
  const title =
    a === 1
      ? "根号の差を、弦の高さの差として見る"
      : "根号の差と横幅を一緒に縮める";
  return graph(
    title,
    [
      m`$y=\sqrt{x}$ 上で、入力 $${a}$ の点を固定します。もう一点の横の差を $h$ とします。`,
      m`弦の傾きは $\dfrac{\sqrt{${a}+h}-${root(a)}}{h}=\dfrac1{\sqrt{${a}+h}+${root(a)}}$。$h\ne0$ のまま縮めると $\dfrac1{${2 * root(a)}}$ に近づきます。`,
    ],
    [a === 1 ? -0.18 : 0, a + 2.5, -0.15, root(a + 2) + 0.6],
    (d, t) => {
      const b = a + mix(1.8, 0.09, t),
        y = root(b),
        slope = 1 / (root(b) + root(a));
      return (
        <>
          {d.curve(root, [0, a + 2.5])}
          {d.line(a, root(a), b, root(a), slate, true)}
          {d.line(b, root(a), b, y, slate, true)}
          {d.line(
            a - 0.65,
            root(a) - 0.65 * slope,
            b + 0.5,
            y + 0.5 * slope,
            gold,
          )}
          {d.dot(a, root(a), ink)}
          {d.dot(b, y)}
          <MathLabel x={d.X((a + b) / 2)} y={d.Y(root(a)) + 18} tex="h" width={24} />
        </>
      );
    },
    { xs: [a], ys: [root(a)] },
  );
}
const poly = (x: number) => x * x - 3 * x + 4;
function tripToLimit(): Scene {
  return graph(
    "両側から代入先の高さへ",
    [
      m`$y=x^2-3x+4$ の上で、$2$ より小さい入力と大きい入力を選びます。`,
      m`左右の点が $(2,2)$ に近づきます。多項式では、近づく値 $2$ を代入すればこの高さが求まります。`,
    ],
    [0.1, 3.4, 0, 6],
    (d, t) => {
      const gap = mix(1, 0.055, t);
      return (
        <>
          {d.curve(poly, [0.1, 3.4])}
          {d.mark(2, 2, slate)}
          {[-1, 1].map((s) => (
            <g key={s}>
              {d.dot(2 + s * gap, poly(2 + s * gap), s < 0 ? ink : gold)}
            </g>
          ))}
        </>
      );
    },
    { xs: [1, 2, 3], ys: [2, 4] },
  );
}

export const functionLimitOperations: OperationMap = {
  "m3-function-input": sweep(
    "入力から、対応する高さを読む",
    [
      m`$f(x)=x^2-2x$ で入力を $0$ から $-2$ に移します。`,
      m`$x=-2$ の真上にある点の高さは $8$。式でも $(-2)^2-2(-2)=8$ です。`,
    ],
    [-2.6, 1.7, -1.7, 10],
    (x) => x * x - 2 * x,
    [-2.6, 1.7],
    0,
    -2,
    { xs: [-2, 0, 1], ys: [8] },
  ),
  "m3-domain-range": sweep(
    "使える入力を動かし、出力を読む",
    [
      m`$y=\sqrt{x-1}$ では、根号の中が $0$ になる $x=1$ から始めます。`,
      m`入力を右へ動かすと高さは $0$ から増え続けます。定義域は $x\ge1$、値域は $y\ge0$ です。`,
    ],
    [-0.4, 5.7, -0.35, 2.7],
    (x) => root(x - 1),
    [1, 5.7],
    1,
    5,
    { xs: [0, 1, 5], ys: [2] },
  ),
  "m3-rational-functions": graph(
    "曲線と二つの漸近線を一緒に移す",
    [
      m`$y=\dfrac1x$ は両軸を漸近線にもつ曲線です。`,
      m`すべての点を右へ $2$、上へ $1$ 移すと $y=\dfrac1{x-2}+1$。漸近線も $x=2$、$y=1$ に移ります。`,
    ],
    [-3.2, 5.3, -3, 4.5],
    (d, t) => {
      const h = 2 * t,
        k = t,
        f = (x: number) => 1 / (x - h) + k;
      return (
        <>
          {d.line(h, -3, h, 4.5, slate, true)}
          {d.line(-3.2, k, 5.3, k, slate, true)}
          {d.curve(f, [-3.2, h - 0.12])}
          {d.curve(f, [h + 0.12, 5.3])}
          {d.dot(h + 1, k + 1)}
        </>
      );
    },
    { xs: [0, 2, 3], ys: [1, 2] },
  ),
  "m3-radical-functions": graph(
    "端点ごとグラフを移す",
    [
      m`$y=\sqrt{x}$ は原点から右に続きます。`,
      m`左へ $1$、下へ $2$ 移すと $y=\sqrt{x+1}-2$。端点も $(-1,-2)$ へ移り、そこから右に続きます。`,
    ],
    [-1.8, 5.7, -2.7, 3.1],
    (d, t) => (
      <>
        {d.curve((x) => root(Math.max(0, x + t)) - 2 * t, [-t, 5.7])}
        {d.dot(-t, -2 * t)}
      </>
    ),
    { xs: [-1, 0, 4], ys: [-2, 2] },
  ),
  "m3-composition": twoScales(),
  "m3-composition-domain": graph(
    "根号に渡せる高さだけを残す",
    [
      m`$f(g(x))=\sqrt{1-x^2}$。まず内側のグラフ $u=1-x^2$ を描きます。`,
      m`外側の平方根に渡せるのは $u\ge0$ の部分です。これを横軸に写すと $-1\le x\le1$ です。`,
    ],
    [-1.65, 1.65, -1.6, 1.5],
    (d, t) => (
      <>
        {d.curve((x) => 1 - x * x, [-1.65, 1.65], slate)}
        {d.curve((x) => (1 - x * x) * (1 - t), [-1, 1])}
        {d.dot(-1, 0)}
        {d.dot(1, 0)}
      </>
    ),
    { xs: [-1, 0, 1], ys: [1], yLabel: "u" },
  ),
  "m3-inverse-functions": graph(
    "点の入力と出力を入れ替える",
    [
      m`$y=2x+1$ に $3$ を入れると $7$。グラフの点は $(3,7)$ です。`,
      m`破線 $y=x$ で折り返すと $(7,3)$。逆関数に $7$ を入れると $3$ に戻ります。`,
    ],
    [-1.5, 8.5, -1.5, 8.5],
    (d, t) => {
      const reflect = (x: number): [number, number] => [
        mix(x, 2 * x + 1, t),
        mix(2 * x + 1, x, t),
      ];
      const [x, y] = reflect(3);
      return (
        <>
          {d.line(-1.5, -1.5, 8.5, 8.5, slate, true)}
          {d.curve((x) => 2 * x + 1, [-1.25, 3.75], slate)}
          {d.path([reflect(-1.25), reflect(3.75)])}
          {d.line(x, 0, x, y, gold, true)}
          {d.line(0, y, x, y, gold, true)}
          {t > 0 && d.dot(3, 7, slate)}
          {d.dot(x, y, gold)}
        </>
      );
    },
    { xs: [3, 7], ys: [3, 7], equal: true },
  ),
  "m3-graph-equations": graph(
    "二つの高さがそろうところを探す",
    [
      m`青緑の $y=\sqrt{x}$ と灰色の $y=x$ を同じ横座標で比べます。`,
      m`$0<x<1$ では根号の曲線が上にあり、$x=1$ で再び高さがそろいます。交点は $(0,0),(1,1)$ です。`,
    ],
    [-0.15, 1.7, -0.16, 1.7],
    (d, t) => (
      <>
        {d.curve(root, [0, 1.7])}
        {d.curve((x) => x, [0, 1.7], slate)}
        {d.line(t, t, t, root(t), gold)}
        {d.dot(t, t, slate)}
        {d.dot(t, root(t))}
      </>
    ),
    { xs: [0, 1], ys: [1] },
  ),
  "m3-functions-check": graph(
    "入力を一つ進めて値の差を測る",
    [
      m`$f(x)=x^2+x$ のグラフで、入力 $x$ と $x+1$ を見ます。`,
      m`横の間隔が $1$ でも高さの差は変わります。$f(x+1)-f(x)=2x+2$ です。`,
    ],
    [-0.4, 2.3, -0.5, 7],
    (d, t) => {
      const f = (x: number) => x * x + x;
      return (
        <>
          {d.curve(f)}
          {d.line(t, f(t), t + 1, f(t), slate, true)}
          {d.line(t + 1, f(t), t + 1, f(t + 1), gold)}
          {d.dot(t, f(t), ink)}
          {d.dot(t + 1, f(t + 1))}
          <MathLabel x={d.X(t + 0.73)} y={d.Y(f(t)) - 12} tex="1" width={24} />
        </>
      );
    },
    { xs: [0, 1, 2], ys: [2, 6] },
  ),
  "m3-sequence-basics": sumStrip(true, true),
  "m3-sequence-convergence": sequence(
    "項と0の距離を見る",
    [
      m`$a_n=\dfrac1n$ の項を順に置きます。`,
      m`第 $n$ 項と $0$ との距離は $\frac1n$。$n$ を大きくすると、どんな正の幅よりも小さくできます。`,
    ],
    (n) => 1 / n,
    0,
    -0.16,
    1.2,
  ),
  "m3-sequence-rational-limit": sequence(
    "余りがつくる高さの差を見る",
    [
      m`$a_n=\dfrac{2n+1}{n+3}=2-\dfrac5{n+3}$。破線の高さは $2$ です。`,
      m`分母が増えるにつれて不足分 $\frac5{n+3}$ が $0$ に近づくので、項は $2$ に近づきます。`,
    ],
    (n) => ratio(n),
    2,
    0,
    2.45,
  ),
  "m3-sequence-radical-limit": sequence(
    "根号の差が近づく高さを測る",
    [
      m`$a_n=\sqrt{n^2+n}-n$。有理化すると $a_n=\dfrac1{\sqrt{1+\tfrac1n}+1}$ です。`,
      m`$\frac1n$ が小さくなると分母は $2$ に近づくので、点の高さは $\frac12$ に近づきます。`,
    ],
    (n) => 1 / (root(1 + 1 / n) + 1),
    0.5,
    0.39,
    0.54,
  ),
  "m3-geometric-sequence-limit": sequence(
    "0をまたぎながら距離を半分にする",
    [
      m`$a_n=(-\frac12)^n$ は公比が負です。`,
      m`掛けるたびに点は反対側へ移り、$0$ までの距離は半分になります。符号が交互でも極限は $0$ です。`,
    ],
    (n) => (-0.5) ** n,
    0,
    -0.62,
    0.42,
  ),
  "m3-sequence-squeeze": "existing",
  "m3-infinite-series-meaning": sumStrip(false),
  "m3-geometric-series": "existing",
  "m3-telescoping-series": "existing",
  "m3-recurrence-limit": sequence(
    "前の項と2の中点を次の項にする",
    [
      m`$a_1=0$、$a_{n+1}=\frac{a_n+2}{2}$。次の項の高さは、前の項と $2$ の中点です。`,
      m`次の点を打つたびに $2$ までの距離が半分になるので、数列は $2$ に収束します。`,
    ],
    (n) => 2 - 2 ** (2 - n),
    2,
    -0.25,
    2.5,
  ),
  "m3-sequences-check": sumStrip(true),
  "m3-limit-and-value": "existing",
  "m3-one-sided-limits": "existing",
  "m3-direct-substitution": tripToLimit(),
  "m3-factorization-limits": graph(
    "穴の両側から同じ高さへ近づける",
    [
      m`$\dfrac{x^2-4}{x-2}$ は $x\ne2$ で $x+2$ と一致します。白丸の入力 $2$ では分母が $0$ です。`,
      m`穴を埋めなくても、左右の高さはどちらも $4$ に近づきます。約分は $x\ne2$ の範囲で使えます。`,
    ],
    [-0.5, 4.3, -0.4, 7],
    (d, t) => {
      const gap = mix(1.65, 0.1, t);
      return (
        <>
          {d.curve(line)}
          {d.dot(2, 4, ink, true)}
          {[-1, 1].map((s) => (
            <g key={s}>{d.dot(2 + s * gap, 4 + s * gap, s < 0 ? gold : ink)}</g>
          ))}
        </>
      );
    },
    { xs: [0, 2, 4], ys: [2, 4] },
  ),
  "m3-rationalizing-limits": shrinkSecant(1),
  "m3-limits-at-infinity": graph(
    "入力を右へ進めて主要項の比に近づける",
    [
      m`$y=\dfrac{2x+1}{x+3}=2-\dfrac5{x+3}$ のグラフで、高さ $2$ までの差を測ります。`,
      m`$x$ を大きくすると差 $\frac5{x+3}$ は $0$ に近づきます。分子・分母の最高次の係数の比 $2$ が残ります。`,
    ],
    [-1, 20, -0.2, 2.45],
    (d, t) => {
      const x = mix(0, 18, t);
      return (
        <>
          {d.curve(ratio, [-1, 20])}
          {d.line(-1, 2, 20, 2, slate, true)}
          {d.line(x, ratio(x), x, 2, gold)}
          {d.dot(x, ratio(x))}
        </>
      );
    },
    { xs: [0, 10, 18], ys: [1, 2] },
  ),
  "m3-trigonometric-limits": angleLimit(),
  "m3-e-and-natural-log": sequence(
    "分けて増やした結果を比べる",
    [
      m`元金を $1$ とし、年利 $100\%$ を年 $n$ 回に等分して複利で増やします。一回で $1+\frac1n$ 倍です。`,
      m`$n$ 回後は $(1+\frac1n)^n$。この値の極限が $e$ です。破線はその高さです。`,
    ],
    (n) => (1 + 1 / n) ** n,
    Math.E,
    1.7,
    3,
  ),
  "m3-exponential-log-limits": graph(
    "指数の増分を横幅と比べる",
    [
      m`$y=e^x$ 上の $(0,1)$ と $(h,e^h)$ を結びます。弦の傾きは $\dfrac{e^h-1}{h}$ です。`,
      m`$h$ を $0$ に近づけると傾きは $1$ に近づきます。指数が $3x$ なら、横幅も $3x$ にそろえます。`,
    ],
    [-1.2, 1.65, -0.2, 4.6],
    (d, t) => {
      const h = mix(1.25, 0.05, t),
        s = Math.expm1(h) / h;
      return (
        <>
          {d.curve(Math.exp)}
          {d.line(-0.85, 1 - 0.85 * s, 1.45, 1 + 1.45 * s, gold)}
          {d.dot(0, 1, ink)}
          {d.dot(h, Math.exp(h))}
        </>
      );
    },
    { xs: [0, 1], ys: [1, 3] },
  ),
  "m3-continuity": graph(
    "一点の値だけでつながるか",
    [
      m`$x\ne1$ で $f(x)=x+1$。左右から $2$ に近づきますが、$f(1)=4$ だと点が離れます。`,
      m`$f(1)$ を $2$ に変えます。点と左右の極限がそろい、$x=1$ で連続になります。`,
      m`今度は $x>1$ の部分だけを $2$ 上げます。$f(1)=2$ は左の極限に合いますが、右の極限は $4$ です。`,
      m`$f(1)=4$ にすると、今度は左と離れます。左右の極限が違うので、一点の値だけではつながりません。`,
    ],
    [-0.4, 2.4, -0.45, 5.85],
    (d, t) => {
      // Change only the assigned value, then only the right-hand branch,
      // then try the other value. Never join two distinct limits by a line.
      const shift = 2 * clamp(t - 1);
      const value = 4 - 2 * clamp(t) + 2 * clamp(t - 2);
      return (
        <g data-curve="continuity">
          <g data-side="left">{d.line(-0.4, 0.6, 1, 2, ink)}</g>
          <g data-side="right">{d.line(1, 2 + shift, 2.4, 3.4 + shift, ink)}</g>
          <g data-assigned="">
            {d.line(1, 0, 1, value, gold, true)}
            {d.line(0, value, 1, value, gold, true)}
            {value !== 2 && d.dot(1, 2, ink, true)}
            {shift > 0 && value !== 2 + shift && d.dot(1, 2 + shift, ink, true)}
            {d.dot(1, value)}
          </g>
        </g>
      );
    },
    { xs: [0, 1, 2], ys: [2, 4] },
  ),
  "m3-intermediate-value": {
    title: "交点は一つに決まるか",
    frames: [
      m`直線 $y=2x-1$ は、点 $(0,-1)$ と $(1,1)$ を結びます。`,
      m`直線は $x=\frac12$ で $x$ 軸と交わります。両端を固定して曲げると、交点の数は変わるでしょうか。`,
      m`$y=-\cos(3\pi x)$ は $0<x<1$ で $x$ 軸と三回交わります。定理が保証するのは「少なくとも一つ」です。`,
    ],
    duration: 1300,
    draw(t) {
      const { height, trace, bend, roots, distance } = intermediateMotion(t);
      const middle = {value: 0.5, tex: m`\frac12`};
      const marks = bend === 1
        ? [{value: 1/6, tex: m`\frac16`}, middle, {value: 5/6, tex: m`\frac56`}]
        : trace >= 0.5 ? [middle] : [];
      return <Graph
        label="両端の高さを固定した連続な曲線と横軸の交点"
        w={[-0.11, 1.11, -1.4, 1.5]}
        axes={{xs:[0, ...marks, 1], ys:[-1, 1], fractionTicks:true}}
        draw={d => (
          <g data-curve="intermediate">
            {trace < 1 && d.curve(height, [0, 1], slate)}
            {trace > 0 && d.curve(height, [0, trace])}
            {d.dot(0, -1, slate)}
            {d.dot(1, 1, slate)}
            {trace > 0 && trace < 1 && d.dot(trace, height(trace), ink)}
            {roots.filter(x => x <= trace).map((x, i) => (
              <g key={i} data-intersection={x} opacity={x === 0.5 ? 1 : clamp(distance / 0.05)}>
                {d.dot(x, 0, gold)}
              </g>
            ))}
          </g>
        )}
      />;
    },
  },
  "m3-function-limits-check": shrinkSecant(4),
};

// Keep the pre-existing sector proof and compare the same two quantities.
// When an arc of length L turns through b radians its radius is L/b.
// Reducing b to zero straightens it without changing L.
export function sectorComparison(position: number) {
  const start = Math.PI / 4;
  const unfold = clamp(position);
  const u = mix(start, .13, clamp(position-1));
  const ox = 32, oy = 136, r = 128;
  const base = r * start;
  const bend = (1-unfold)*start;
  const height = base * Math.sin(u)/u;
  const x = ox + r*Math.cos(u), y = oy - r*Math.sin(u);
  const arcStart = mix(ox+r,292,unfold);
  const points = Array.from({length:49},(_,i) => {
    const fraction=i/48;
    if (bend === 0) return [arcStart, oy-base*fraction];
    const phi=bend*fraction;
    return [arcStart-2*base*Math.sin(phi/2)**2/bend, oy-base*Math.sin(phi)/bend];
  });
  return {ox,oy,r,x,y,u,base,height,unfold,points};
}

function angleLimit(): Scene {
  const title = "弧の長さと高さを比べる";
  const blue = "#3e6586";
  return {
    title,
    frames: [
      m`半径 $1$、中心角 $u$（弧度法）。弧 $AB$ の長さは $u$、点 $B$ の高さは $\sin u$ です。`,
      m`弧をまっすぐに伸ばし、高さと並べます。$\sin u<u$ です。`,
      m`右では弧の長さを $1$ にそろえます。$u\to 0$ で、高さ $\dfrac{\sin u}{u}$ は $1$ に近づきます。`,
    ],
    draw: (t) => {
      const {ox,oy,r,x,y,u,base,height,unfold,points}=sectorComparison(t);
      const normalized=t>1;
      const heightX=mix(x,239,unfold);
      const angleX=ox+48*Math.cos(u/2), angleY=oy-48*Math.sin(u/2);
      return (
        <Picture label={title}>
          <path d={`M${ox+r} ${oy}A${r} ${r} 0 0 0 ${ox} ${oy-r}`} stroke="#b2c2cc" fill="none" />
          <path d={`M${x} ${y}L${ox} ${oy}H${ox+r}`} stroke={slate} strokeWidth="1.5" fill="none" />
          <path d={`M${ox+27} ${oy}A27 27 0 0 0 ${ox+27*Math.cos(u)} ${oy-27*Math.sin(u)}`} fill="none" stroke={slate} />
          <path d={`M${ox+r} ${oy}A${r} ${r} 0 0 0 ${x} ${y}`} stroke={ink} strokeWidth="3.5" fill="none" />
          <path d={`M${x} ${oy}V${y}`} stroke={blue} strokeWidth="2.5" strokeDasharray="4 2"/>
          <circle cx={x} cy={y} r="3.5" fill={slate} />
          <MathLabel x={ox-10} y={oy+13} tex="O" width={24} />
          <MathLabel x={ox+r+5} y={oy+16} tex="A" width={26} />
          <MathLabel x={x-21} y={y-8} tex="B" width={26} />
          <MathLabel x={ox+r/2} y={oy+16} tex="1" width={26} />
          <g opacity={clamp((u-.38)/.16)}>
            <MathLabel x={angleX} y={angleY} tex="u" width={22}/>
          </g>
          <g opacity={1-unfold}>
            <MathLabel x={x-27} y={oy-32} tex={m`\sin u`} width={50}/>
            <MathLabel x={ox+(r+19)*Math.cos(u/2)} y={oy-(r+19)*Math.sin(u/2)} tex="u" width={24}/>
          </g>
          <g opacity={clamp(unfold*4)}>
            <g opacity={clamp((unfold-.65)/.35)}>
              <path d={`M214 ${oy}H313 M214 ${oy-base}H313`} stroke="#aebccb" strokeDasharray="4 3"/>
              <MathLabel x={239} y={normalized?149:155} tex={normalized?m`\dfrac{\sin u}{u}`:m`\sin u`} width={50}/>
              <MathLabel x={292} y={155} tex={normalized?"1":"u"} width={28}/>
            </g>
            <path d={`M${heightX} ${oy}v${-height}`} strokeWidth="4" stroke={blue} fill="none"/>
            <polyline points={points.map(p=>p.join(",")).join(" ")} stroke={ink} strokeWidth="4" fill="none"/>
          </g>
        </Picture>
      );
    },
  };
}
