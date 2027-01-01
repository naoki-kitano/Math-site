import type { OperationMap } from "../../lib/lesson-operation";
import {
  along,
  between,
  gold,
  grey,
  indexed,
  navy,
  pale,
  part,
  sand,
  scene,
  teal,
  type Plot,
  type Point,
} from "./plot";

const parabola = (x: number) => x * x;
const cubic = (x: number) => x * x * x - 3 * x;
function secant(p: Plot, t: number) {
  const a = 1,
    b = between(1.3, 3, part(t)),
    m = a + b;
  return (
    <>
      {p.axes()}
      {p.curve(parabola, -0.8, 3.05)}
      {p.line([a, 1], [b, 1], gold, 2.3)}
      {p.line([b, 1], [b, b * b], teal, 2.3)}
      {p.line(
        [a - 0.28, 1 - 0.28 * m],
        [b + 0.06, b * b + 0.06 * m],
        navy,
        1.8,
      )}
      {p.dot([a, 1], gold)}
      {p.dot([b, b * b], teal)}
      {p.label([a, 0], "1", 0, 13)}
      {t === 0 && p.label([a,1], "(1,1)", 33, 0, 52)}
      {t === 1 && <>
        {p.label([(a+b)/2, 1], "2", 0, 10)}
        {p.label([b, (1+b*b)/2], "8", 11)}
        {p.label([b, b*b], "(3,9)", 24, -2, 48)}
      </>}
    </>
  );
}
function movingSlope(
  p: Plot,
  t: number,
  kind: "derivative" | "sign" | "extremum" | "sketch" | "tangent" | "height",
) {
  const chapter = kind === "height";
  const isParabola = kind === "derivative" || kind === "tangent";
  const f = chapter ? (x:number)=>x**3+3*x**2-1 : isParabola ? parabola : cubic;
  const stops =
    kind === "tangent"
      ? [0, 1]
      : chapter
        ? [-2, -1, 0]
        : kind === "derivative"
          ? [-1, 0, 1.5]
          : kind === "extremum"
            ? [-1.7, -1, 0]
            : [-1.9, -1, 1, 1.9];
  const x = along(stops, t),
    y = f(x),
    slope = chapter ? 3*x*(x+2) : isParabola ? 2 * x : 3 * x * x - 3;
  // The segment stays at the same visible length as its direction changes.
  const dx = 0.72 / Math.hypot(1, slope),
    dy = slope * dx;
  return (
    <>
      {p.axes()}
      {p.curve(f, chapter?-3.08:-1.9, chapter?1.08:1.9, kind === "sketch" ? "#d2dbe0" : teal)}
      {kind === "sketch" && p.curve(f, -1.9, x, teal, 3)}
      {p.line([x, 0], [x, y], grey, 1.2, true)}
      {p.line([x - dx, y - dy], [x + dx, y + dy], gold, 3)}
      {p.dot([x, y], navy, 3)}
      {chapter ? Number.isInteger(t)&&p.label([x,y],`(${x},${y})`, x===0?48:x===-1?-83:-54, x===0?14:x===-2?-3:0,72)
        : kind === "tangent" && Number.isInteger(t)
        ? p.label([x,y], `(${x},${y})`, x < 0 ? -35 : 35, x===0?15:5, 62)
        : (Math.abs(x) < 0.001 || x === -1 || x === 1) && p.label([x, 0], String(x), x === 0 ? -10 : 0, y<0?-14:14)}
    </>
  );
}
function growSquare(p: Plot, t: number) {
  const x = 2,
    h = along([1, 0.48, 0.13], t);
  return (
    <>
      {p.box(0, 0, x, x, pale, teal)}
      {p.box(x, 0, h, x, sand, gold)}
      {p.box(0, x, x, h, sand, gold)}
      {p.box(x, x, h, h, "#b6a2ce", "#715388")}
      {p.label([x / 2, x / 2], "x^2")}
      {h > 0.8 && <>
        {p.label([x / 2, x + h / 2], "xh")}
        {p.label([x + h / 2, x / 2], "xh")}
        {p.label([x + h / 2, x + h / 2], "h^2")}
      </>}
      {p.label([x / 2, 0], "x", 0, 15)}
      {p.label([x + h / 2, 0], "h", 0, 15)}
    </>
  );
}
function interval(p: Plot, t: number) {
  const f = (x: number) => (x - 1) ** 2;
  const x = along([-0.5, 1, 2.8], t);
  return (
    <>
      {p.axes()}
      {p.curve(f, -0.7, 3, "#c4d3d8", 1.4)}
      {p.curve(f, -0.5, 2.8, teal, 2.7)}
      {indexed([-0.5, 1, 2.8].map((a) => p.dot([a, f(a)], navy, 3)))}
      {p.line([x, 0], [x, f(x)], gold, 2.4)}
      {p.dot([x, f(x)], gold)}
      {p.label(
        [x, f(x)],
        x === 1 ? "(1,0)" : x === -0.5 ? "(-0.5,2.25)" : x === 2.8 ? "(2.8,3.24)" : "",
        x === -0.5 ? -32 : x === 2.8 ? 32 : 0,
        x===1?15:-14,
        90,
      )}
    </>
  );
}
function level(p: Plot, t: number) {
  const h = along([0, 2, 2.55], t);
  return (
    <>
      {p.axes()}
      {p.curve(cubic, -2.08, 2.09, teal)}
      {p.line([-2.15, h], [2.15, h], gold, 2.3)}
      {p.label([-2.15, h], Number.isInteger(h) ? `k=${h}` : "y=k", -19, -10, 45)}
      {indexed([-1, 1].map((x) => p.dot([x, cubic(x)], navy, 3)))}
      {Math.abs(h) < 0.0001 &&
        indexed(
          [-Math.sqrt(3), 0, Math.sqrt(3)].map((x) => p.dot([x, 0], gold, 3)),
        )}
      {Math.abs(h - 2) < 0.0001 &&
        indexed([-1, 2].map((x) => p.dot([x, 2], gold, 3)))}
    </>
  );
}
function primitives(p: Plot, t: number, coefficient: boolean, target = false) {
  if (coefficient) {
    const a = between(1, 1 / 3, part(t)),
      f = (x: number) => a * x ** 3;
    const m = 3 * a,
      dx = 0.9 / Math.hypot(1, m);
    return (
      <>
        {p.axes()}
        {p.curve(f, -1.45, 1.45, teal)}
        {p.line([1 - dx, a - m * dx], [1 + dx, a + m * dx], gold, 2.8)}
        {p.dot([1, a], navy, 3)}
        {p.label([1, 0], "1", 0, 13)}
      </>
    );
  }
  const c = between(-1, 2, part(t)),
    x = 0.8,
    y = x * x + c;
  return (
    <>
      {p.axes()}
      {p.curve((z) => z * z - 1, -1.7, 1.7, "#b9c9d2", 1.4)}
      {p.curve((z) => z * z + c, -1.7, 1.7, teal)}
      {p.line([x - 0.33, y - 0.66 * x], [x + 0.33, y + 0.66 * x], gold, 2.8)}
      {p.dot([0, c], teal, 3)}
      {target ? <>
        {p.dot([0, 2], gold, 4, t<1)}
        {Number.isInteger(t) && p.label([0, 2], "2", -15, 11)}
      </> : p.line([x - 0.33, x*x-1-0.66*x], [x + 0.33, x*x-1+0.66*x], grey, 2, true)}
    </>
  );
}
function accumulated(p: Plot, t: number) {
  const b = between(1, 2, part(t)),
    f = (x: number) => x * x;
  return (
    <>
      {p.axes()}
      {p.curve(f, -0.7, 2.15, teal)}
      {p.line([1, 1], [b, 1], grey, 1.1, true)}
      {p.line([b, 1], [b, f(b)], gold, 3)}
      {p.dot([1, 1], teal, 3)}
      {p.dot([b, f(b)], gold)}
      {p.label([1, 1], "(1,1)", 33, 13, 48)}
      {t === 1 && <>
        {p.label([2, 4], "(2,4)", 24, -4, 48)}
        {p.label([2, 2.5], "3", 12)}
      </>}
    </>
  );
}
function splitInterval(p: Plot, t: number) {
  const a = 0,
    b = 1,
    c = 2,
    right = between(b, c, part(t)),
    f = (x: number) => x + 1;
  return (
    <>
      {p.axes()}
      {p.area(
        [
          [a, 0],
          [b, 0],
          [b, f(b)],
          [a, f(a)],
        ],
        pale,
        teal,
      )}
      {p.area(
        [
          [b, 0],
          [right, 0],
          [right, f(right)],
          [b, f(b)],
        ],
        sand,
        gold,
      )}
      {p.curve(f, -0.2, 2.3, navy, 1.7)}
      {p.line([b, 0], [b, f(b)], navy, 1.4)}
      {indexed([0, 1, 2].map((x) => p.label([x, 0], String(x), x===0?-10:0, 13)))}
    </>
  );
}
function signedArea(p: Plot, t: number) {
  const x = along([-1, 0, 1], t),
    left = Math.min(x, 0),
    right = Math.max(x, 0);
  return (
    <>
      {p.area(
        [
          [-1, 0],
          [left, 0],
          [left, left],
          [-1, -1],
        ],
        sand,
        gold,
      )}
      {p.area(
        [
          [0, 0],
          [right, 0],
          [right, right],
        ],
        pale,
        teal,
      )}
      {p.axes()}
      {p.curve((x) => x, -1.35, 1.35)}
      {p.line([x, 0], [x, x], navy, 2.2)}
      {p.dot([x, x], navy, 3)}
      {p.label([-1, 0], "-1", -2, -12)}
      {p.label([1, 0], "1", 0, 13)}
    </>
  );
}
function areaBetween(p: Plot, t: number) {
  const x = between(0, 2, part(t)),
    f = (u: number) => u * (2 - u);
  const roof = Array.from({ length: 51 }, (_, i): Point => {
    const u = (x * i) / 50;
    return [u, 2 * u];
  });
  const floor = Array.from({ length: 51 }, (_, i): Point => {
    const u = (x * (50 - i)) / 50;
    return [u, u * u];
  });
  return (
    <>
      {p.axes()}
      {p.area([...roof, ...floor], pale, "none")}
      {p.curve((z) => 2 * z, -0.15, 2.15, navy, 1.8)}
      {p.curve((z) => z * z, -0.12, 2.07, teal)}
      {p.line([x, x * x], [x, x * x + f(x)], gold, 3)}
      {p.dot([x, x * x], gold, 2.6)}
      {p.dot([0, 0], teal, 3)}
      {p.dot([2, 4], teal, 3)}
      {p.label([0, 0], "0", -9, 12)}
      {p.label([2, 4], "(2,4)", 24, -6, 48)}
      {p.label([0.72, 1.44], "2x", -12, -10)}
      {p.label([1.45, 2.1025], "x^2", 16, 9)}
    </>
  );
}
const slopeWindow = [-2.45, 2.45, -2.9, 3.05] as const;
export const calculusOperations: OperationMap = {
  "average-rate": scene(
    "二点を結び、横と縦の変化をとる",
    [
      "$y=x^2$ 上の $(1,1)$ を固定し、もう一方の点を動かします。",
      "$(3,9)$ までの横の変化は $2$、縦の変化は $8$。二点を結ぶ直線の傾きは $\\frac82=4$ です。",
    ],
    [-1.4, 3.9, -0.85, 9.9],
    secant,
  ),
  "derivative-at-point": "existing",
  "derivative-function": scene(
    "点を動かして傾きの変化を読む",
    [
      "$y=x^2$ の接線を点と一緒に動かします。$x=-1$ では右下がりで傾きは $-2$。",
      "$x=0$ で接線は水平になります。",
      "$x$ が正の範囲では右上がりです。入力 $x$ ごとに接線の傾き $2x$ を返すのが導関数です。",
    ],
    [-2.4, 2.4, -0.7, 4.15],
    (p, t) => movingSlope(p, t, "derivative"),
  ),
  "polynomial-differentiation": scene(
    "二乗の変化を二本の帯に分ける",
    [
      "一辺 $x>0$ の正方形を $h>0$ だけ広げます。増えた面積は二本の帯 $xh$ と角の $h^2$。",
      "$h$ で割ると、帯二本で $2x$、角が $h$。式で展開すれば、どの $x$ でも差商は $2x+h$ です（$h\\ne0$）。",
      "$h$ を正負どちらから $0$ に近づけても $2x+h$ は $2x$ に近づきます。したがって $(x^2)'=2x$ です。",
    ],
    [-0.4, 3.4, -0.58, 3.4],
    growSquare,
  ),
  "tangent-line": scene(
    "接線を求めたい点へ運ぶ",
    [
      "$y=x^2$ 上を動く点に、その点での傾き $2x$ の直線を添えます。",
      "$x=1$ では接点が $(1,1)$、傾きは $2$。接線の式は $y-1=2(x-1)$ です。",
    ],
    [-2.35, 2.35, -0.75, 4.2],
    (p, t) => movingSlope(p, t, "tangent"),
  ),
  "derivative-sign": scene(
    "曲線に沿って接線の向きを追う",
    [
      "$y=x^3-3x$ を左からたどります。接線が右上がりの区間では値が増えます。",
      "$x=-1$ で接線が水平になり、その右では傾きが負になります。",
      "$x=1$ までは減少します。ここで接線が再び水平になります。",
      "さらに右では傾きが正に戻り、元の関数も増加します。",
    ],
    slopeWindow,
    (p, t) => movingSlope(p, t, "sign"),
  ),
  "local-extrema": scene(
    "水平な接線の両側を比べる",
    [
      "$y=x^3-3x$ の山の左側では、接線は右上がりです。",
      "$x=-1$ に到着すると傾きは $0$。前後の傾きも見ます。",
      "右側は右下がりに変わりました。増加から減少に変わるので、$x=-1$ で極大です。",
    ],
    slopeWindow,
    (p, t) => movingSlope(p, t, "extremum"),
  ),
  "graph-sketch": scene(
    "傾きの向きに曲線をつなぐ",
    [
      "$y=x^3-3x$ の接線の向きに沿って、左側から曲線を描きます。",
      "$x=-1$ の山で、右上がりから右下がりへ変わります。",
      "$x=1$ の谷で、右下がりから右上がりへ変わります。",
      "この三つの区間をつなぐと概形が描けます。",
    ],
    slopeWindow,
    (p, t) => movingSlope(p, t, "sketch"),
  ),
  "closed-interval-extrema": scene(
    "候補を元のグラフの高さで比べる",
    [
      "$y=(x-1)^2$ を区間 $-0.5\\le x\\le2.8$ で比べます。左端での値は $2.25$。",
      "内部で傾きが $0$ になる $x=1$ では値は $0$ です。",
      "右端では $3.24$。端点と内部の候補を比べると、最小値 $0$、最大値 $3.24$ です。",
    ],
    [-1, 3.4, -0.6, 4.65],
    interval,
  ),
  "derivative-applications": scene(
    "水平線を動かして解の個数を見る",
    [
      "$x^3-3x=k$ の実数解は曲線と水平線 $y=k$ の交点です。$k=0$ では三つあります。",
      "山の高さ $k=2$ で二つの交点が一つに重なり、異なる交点は二つです。",
      "さらに上げると右の枝との交点だけが残ります。交点数の境目は極値の高さです。",
    ],
    [-2.45, 2.45, -2.9, 3.3],
    level,
  ),
  "chapter-six-check": scene(
    "点の高さと接線の傾き",
    [
      "$f(x)=x^3+3x^2-1$ のグラフで接点を動かします。$x=-2$ では高さが $3$、接線の傾きは $0$ です。",
      "$x=-1$ では高さは $1$。接線は右下がりで傾きは $-3$ です。",
      "$x=0$ では高さは $-1$。$x=-2$ のときと高さは違っても、接線は同じく水平です。",
    ],
    [-5.2, 3.2, -2.2, 4.2],
    (p, t) => movingSlope(p, t, "height"),
  ),
  antiderivatives: scene(
    "曲線を上下に動かして傾きを比べる",
    [
      "曲線 $y=x^2-1$ を上下に平行移動します。同じ横座標で接線を見ます。",
      "$y=x^2+2$ に移しても、接線の向きは元のまま。$2x$ の原始関数には定数の違いがあります。",
    ],
    [-2.2, 2.2, -1.5, 5.3],
    (p, t) => primitives(p, t, false),
  ),
  "polynomial-integrals": scene(
    "微分で戻るように係数を合わせる",
    [
      "$x^2$ の原始関数を $ax^3$ の形で探します。$a=1$ では $x=1$ の接線の傾きは $3$ です。",
      "$a=\\frac13$ にすると傾きは $1$。すべての $x$ で $3ax^2=x^2$ となるので、原始関数の一つは $\\frac13 x^3$ です。",
    ],
    [-1.85, 1.85, -3.4, 3.4],
    (p, t) => primitives(p, t, true),
  ),
  "integral-constant": scene(
    "指定点に曲線を通す",
    [
      "導関数が $2x$ の曲線 $y=x^2+C$ を動かし、白丸 $(0,2)$ を通るものを探します。",
      "原点の真上で高さが $2$ になれば白丸に重なります。条件 $y(0)=2$ から $C=2$ です。",
    ],
    [-2.2, 2.2, -1.5, 5.3],
    (p, t) => primitives(p, t, false, true),
  ),
  "definite-integrals": scene(
    "原始関数の二つの高さの差を測る",
    [
      "$2x$ の原始関数 $F(x)=x^2$ を描きます。出発点の高さは $F(1)=1$。",
      "$x=2$ の高さは $4$。縦の差 $4-1=3$ が $\\int_1^2 2x\\,dx$ の値です。",
    ],
    [-0.95, 2.55, -0.6, 4.85],
    accumulated,
  ),
  "definite-properties": scene(
    "隣り合う積分区間をつなぐ",
    [
      "$y=x+1$ の下で、$0$ から $1$ までの部分を取ります。",
      "$1$ から $2$ までの部分を付け足すと、重なりなく全区間を覆います。二つの定積分の和が全体の定積分です。",
    ],
    [-0.5, 2.7, -0.5, 3.65],
    splitInterval,
  ),
  "area-with-axis": scene(
    "縦の切り口を横軸の上下で比べる",
    [
      "$y=x$ と横軸の間を $x=-1$ から $1$ まで調べます。",
      "左半分は横軸の下。縦の長さは $-x$ なので、面積は $\\frac12$ です。",
      "右半分の縦の長さは $x$ で、面積も $\\frac12$。面積を足すと $1$、符号付きで積分すると $0$ です。",
    ],
    [-1.6, 1.6, -1.55, 1.55],
    signedArea,
  ),
  "area-between-curves": scene(
    "二曲線の間を縦の切り口で掃く",
    [
      "$y=2x$ と $y=x^2$ は $x=0,2$ で交わります。この間では直線が上です。",
      "各位置の縦の長さは $2x-x^2$。この長さを積み重ねた面積は $\\int_0^2(2x-x^2)\\,dx=\\frac43$ です。",
    ],
    [-0.65, 2.7, -0.5, 4.75],
    areaBetween,
  ),
  "chapter-seven-check": scene(
    "面積と符号付きの和を見分ける",
    [
      "直線 $y=x$ と横軸の間を、$-1$ から右へたどります。",
      "横軸より下の部分は、面積なら正、定積分なら負に数えます。",
      "上下の三角形は同じ大きさです。面積の和は $1$、定積分は $0$。求めたい量で足し方を選びます。",
    ],
    [-1.6, 1.6, -1.55, 1.55],
    signedArea,
  ),
};
