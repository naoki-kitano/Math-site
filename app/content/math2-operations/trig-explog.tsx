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
  scene,
  teal,
  type Plot,
  type Point,
} from "./plot";

const pi = Math.PI;
const unit = (a: number): Point => [Math.cos(a), Math.sin(a)];
const trigWindow = [-1.55, 1.55, -1.32, 1.32] as const;
function triangle(p: Plot, t: number) {
  const pt = unit(between(pi / 6, (2 * pi) / 3, part(t)));
  return (
    <>
      {p.axes()}
      {p.circle([0, 0], 1, "#bbccd3")}
      {p.area([[0, 0], [pt[0], 0], pt], pale, teal)}
      {p.line([0, 0], pt, navy)}
      {p.arrow([0, 0], [pt[0], 0], teal)}
      {p.arrow([pt[0], 0], pt, gold)}
      {p.dot(pt, teal)}
      {Number.isInteger(t) && <>
        {p.label([pt[0]/2,pt[1]/2],"1",pt[0]<0?-22:-8,-10)}
        {p.label([pt[0]/2,0],"\\cos\\theta",pt[0]<0?-20:10,17,54)}
        {p.label([pt[0],pt[1]/2],"\\sin\\theta",pt[0]<0?-55:45,0,55)}
      </>}
    </>
  );
}
function wave(p: Plot, t: number) {
  const x = between(0, 2 * pi, part(t)),
    point: Point = [x, Math.sin(x)];
  const circle: Point = [-2.05, 0],
    moving: Point = [circle[0] + Math.cos(x), Math.sin(x)];
  return (
    <>
      {p.axes("\\theta", "y")}
      {p.circle(circle, 1, "#c2d2d8")}
      {p.line(circle, moving, gold)}
      {p.line(moving, point, grey, 1, true)}
      {p.dot(moving, gold, 3)}
      {p.curve(Math.sin, 0, 2 * pi, "#c2d2d8", 1.6)}
      {p.curve(Math.sin, 0, x, teal, 3)}
      {p.line([x, 0], point, gold, 1.7)}
      {p.dot(point, teal)}
      {p.label([pi, 0], "\\pi", 0, 13)}
      {p.label([2 * pi, 0], "2\\pi", 0, 28)}
    </>
  );
}
function levelArc(p: Plot, t: number, region: boolean) {
  const from = pi / 6,
    to = (5 * pi) / 6,
    theta = between(from, to, part(t));
  return (
    <>
      {p.axes()}
      {p.circle([0, 0], 1, "#a7c1c7")}
      {p.line([-1.25, 0.5], [1.25, 0.5], gold, 1.6)}
      {region && p.arc([0, 0], 1, from, theta, teal)}
      {p.line([0, 0], unit(theta), teal)}
      {theta > from && theta < to && p.dot(unit(theta), navy)}
      {indexed([from, to].map((a) => p.dot(unit(a), gold, 3, region)))}
      {p.label([-1.25, 0.5], "y=\\tfrac12", -24, 4, 52)}
      {t === 1 && <>
        {p.label(unit(from), "\\tfrac{\\pi}{6}", 22, -18, 45)}
        {p.label(unit(to), "\\tfrac{5\\pi}{6}", -18, -20, 52)}
      </>}
    </>
  );
}
function doubleAngle(p: Plot, t: number) {
  const theta = between(pi / 3, (2 * pi) / 3, part(t)),
    pt = unit(theta);
  return (
    <>
      {p.axes()}
      {p.circle([0, 0], 1, "#c2d2d8")}
      {p.line([0, 0], unit(pi / 3), grey, 1.2, true)}
      {p.arc([0, 0], 0.42, 0, theta, gold)}
      {p.line([0, 0], pt, teal)}
      {p.line([pt[0], 0], pt, gold, 1.7, true)}
      {p.dot(pt, teal)}
      {p.dot([pt[0], 0], gold, 3)}
      {Number.isInteger(t) && p.label([pt[0], 0], t === 0 ? "\\tfrac12" : "-\\tfrac12", 0, 16)}
    </>
  );
}
function synthesis(p: Plot, t: number) {
  const a = between(0, pi / 4, part(t)),
    delta = pi / 6;
  // Rotate one radius vector at fixed length 2. Its height is the sum
  // of the vertical components after rotating its adjacent and opposite legs.
  const foot: Point = [Math.sqrt(3) * Math.cos(a), Math.sqrt(3) * Math.sin(a)],
    end: Point = [2 * Math.cos(a + delta), 2 * Math.sin(a + delta)];
  return (
    <>
      {p.axes()}
      {p.circle([0, 0], 2, "#c2d2d8")}
      {p.arrow([0, 0], foot, teal)}
      {p.arrow(foot, end, gold)}
      {p.line([0, 0], end, navy, 1.4)}
      {p.line([end[0], 0], end, grey, 1, true)}
      {p.dot(end, navy)}
      {t === 0 ? <>
        {p.label([foot[0] / 2, 0], "\\sqrt3", 0, 15)}
        {p.label([foot[0], 0.5], "1", 12)}
        {p.label([end[0] / 2, end[1] / 2], "2", -3, -11)}
      </> : <>
        {p.line(foot, [2.6, foot[1]], grey, 1, true)}
        {p.line(end, [2.6, end[1]], grey, 1, true)}
        {p.line([2.6, 0], [2.6, foot[1]], teal, 3)}
        {p.line([2.6, foot[1]], [2.6, end[1]], gold, 3)}
        {t === 1 && <>
          {p.label([2.6, foot[1] / 2], "\\sqrt3\\sin\\theta", 32, 3, 68)}
          {p.label([2.6, (foot[1] + end[1]) / 2], "\\cos\\theta", 27, 2, 55)}
        </>}
      </>}
    </>
  );
}

function exponentialSteps(
  p: Plot,
  t: number,
  kind: "exponents" | "factor" | "meaning" | "laws" | "base" | "review",
) {
  const stops =
    kind === "exponents"
      ? [2, 0, -1]
      : kind === "factor"
        ? [0, 2, 4]
        : kind === "laws"
          ? [0, 2, 5]
          : kind === "base"
            ? [0, 2, 4]
            : kind === "review"
              ? [0, 2, 3]
              : [0, 2, 3];
  const n = along(stops, t),
    min = kind === "exponents" ? -1 : 0,
    max = kind === "laws" ? 5 : kind === "base" || kind === "factor" ? 4 : 3;
  const value = (i: number) => (i < 0 ? "\\frac12" : String(2 ** i));
  const inputs = Array.from({ length: max - min + 1 }, (_, j) => min + j);
  return (
    <>
      {p.line([min - 0.17, 0], [max + 0.15, 0], grey, 1.3)}
      {indexed(
        inputs.map((i) => (
          <>
            {p.line([i, -0.06], [i, 0.05], grey, 1.3)}
            {p.label([i, 0], value(i), 0, 17, 34)}
          </>
        )),
      )}
      {kind === "base" &&
        indexed(
          [0, 2].map((i) => (
            <>
              {p.line([i, 0.35], [i + 2, 0.35], teal, 2)}
              {p.line([i, 0.26], [i, 0.43], teal)}
              {p.line([i + 2, 0.26], [i + 2, 0.43], teal)}
              {p.label([i + 1, 0.35], "\\times4", 0, -13, 46)}
            </>
          )),
        )}
      {p.arrow([stops[0], 0], [n, 0], gold)}
      {p.dot([n, 0], gold)}
      {kind !== "base" &&
        p.label(
          [Math.min(max - 0.42, Math.max(min + 0.42, n)), 0.57],
          kind === "exponents" ? "\\div2" : "\\times2",
          0,
          -4,
          50,
        )}
    </>
  );
}
function exponentialGraph(p: Plot, t: number, decreasing: boolean) {
  const f = (x: number) => Math.pow(decreasing ? 0.5 : 2, x);
  const x = along(decreasing ? [-1, 0, 1] : [0, 1, 2], t);
  return (
    <>
      {p.axes()}
      {p.curve(f, decreasing ? -1.8 : -1.6, decreasing ? 2.3 : 2.1)}
      {p.line([x, 0], [x, f(x)], grey, 1.2, true)}
      {p.line([0, f(x)], [x, f(x)], gold, 1.4, true)}
      {p.dot([x, f(x)], gold)}
      {Number.isInteger(t) && p.label([0, f(x)], f(x) === 0.5 ? "\\tfrac12" : String(f(x)), decreasing && x < 0 ? 12 : -13)}
      {Number.isInteger(t) && p.label([x, 0], String(x), x===0?-11:0, 14)}
    </>
  );
}
function logDomain(p: Plot, t: number) {
  const x = between(1.5, 3, part(t)),
    f = (n: number) => Math.log2(n - 1);
  return (
    <>
      {p.axes()}
      {p.line([1, -2.6], [1, 2], grey, 1.3, true)}
      {p.curve(f, 1.18, 4.6, teal)}
      {p.line([0.25, 1], [4.65, 1], gold, 1.5)}
      {p.line([x, 0], [x, f(x)], grey, 1, true)}
      {p.dot([x, f(x)], teal)}
      {p.label([1, 0], "1", -8, 13)}
      {p.label([3, 0], "3", 0, 13)}
      {p.label([4, 1], "y=1", 13, 15, 50)}
    </>
  );
}
function decade(p: Plot, t: number) {
  const exponent = along([2, 2.5, 3], t),
    bounds = [2, 3];
  return (
    <>
      {p.line([1.86, 0], [3.15, 0], grey, 1.3)}
      {indexed(
        bounds.map((e) => (
          <>
            {p.line([e, -0.04], [e, 0.06], grey, 1.6)}
            {p.label([e, 0], String(10 ** e), 0, 14)}
          </>
        )),
      )}
      {p.line([2, 0.16], [3, 0.16], teal, 2.5)}
      {p.dot([exponent, 0], gold)}
      {p.label(
        [exponent, 0.29],
        exponent === 2
          ? "10^2"
          : exponent === 3
            ? "10^3"
            : "10^{" + Number(exponent.toFixed(2)) + "}",
        0,
        0,
        72,
      )}
    </>
  );
}
export const trigExpOperations: OperationMap = {
  "trig-radians": "existing",
  "trig-unit-circle": "existing",
  "trig-angle-change": "existing",
  "trig-identities": scene(
    "半径を保って二つの辺を変える",
    [
      "単位円の点から横軸に垂線を下ろします。三角形の斜辺は半径 $1$ です。",
      "角を変えても横と縦の座標の二乗和は $1$。三平方の定理から $\\cos^2\\theta+\\sin^2\\theta=1$ です。",
    ],
    trigWindow,
    triangle,
  ),
  "trig-graphs": scene(
    "一周分の高さを横に記録する",
    [
      "横軸は角、縦軸は単位円上の点の高さです。角 $0$ から $\\sin\\theta$ の値を追います。",
      "$2\\pi$ で一周した点は同じ高さに戻ります。さらに一周すると、この波形がもう一度現れます。",
    ],
    [-3.38, 6.75, -1.52, 1.55],
    wave,
  ),
  "trig-equations": scene(
    "指定された高さを通る半径",
    [
      "$0\\le\\theta<2\\pi$ で $\\sin\\theta=\\frac12$ を解きます。横の直線は高さ $\\frac12$ です。",
      "半径を回すと、その高さに届くのは右の $\\frac\\pi6$ と左の $\\frac{5\\pi}6$。どちらも解です。",
    ],
    trigWindow,
    (p, t) => levelArc(p, t, false),
  ),
  "trig-inequalities": scene(
    "条件に合う高さの弧をたどる",
    [
      "$0\\le\\theta<2\\pi$ で $\\sin\\theta>\\frac12$。直線より上の点に限ります。",
      "右の境目から左の境目までの弧が条件に合います。白丸の端を除いて $\\frac\\pi6<\\theta<\\frac{5\\pi}6$ です。",
    ],
    trigWindow,
    (p, t) => levelArc(p, t, true),
  ),
  "trig-addition": "existing",
  "trig-double-half": scene(
    "角を二倍にした点をたどる",
    [
      "$\\theta=\\frac\\pi3$ の点から始めます。横座標は $\\frac12$ です。",
      "同じ角だけもう一度回ると横座標は $-\\frac12$。二倍角の式 $\\cos2\\theta=2\\cos^2\\theta-1$ と一致します。",
    ],
    trigWindow,
    doubleAngle,
  ),
  "trig-synthesis": scene(
    "二つの長さを一本の半径にまとめる",
    [
      "横に $\\sqrt3$、縦に $1$ 進んだ先は、原点からの距離 $2$、角 $\\frac\\pi6$ の点です。",
      "全体を $\\theta$ だけ回すと、高さは二つの移動の縦成分の和。$\\sqrt3\\sin\\theta+\\cos\\theta=2\\sin(\\theta+\\frac\\pi6)$ です。",
    ],
    [-2.4, 2.5, -2.35, 2.55],
    synthesis,
  ),
  "chapter-four-check": scene(
    "角の答えと角の範囲を区別する",
    [
      "高さ $\\frac12$ と円が交わる二点は、$\\sin\\theta=\\frac12$ の解の位置です。",
      "$\\sin\\theta>\\frac12$ に変えると、二点より上の弧の全体が答えです。端は含みません。",
    ],
    trigWindow,
    (p, t) => levelArc(p, t, t > 0),
  ),
  "exponent-extension": scene(
    "指数を一つずつ戻す",
    [
      "目盛は、一つ右へ進むごとに $2$ 倍になる尺度です。$2^2=4$ から逆にたどります。",
      "左へ二目盛で $4\\div2\\div2=1$。指数は $0$ になりました。",
      "もう一目盛左なら $1\\div2=\\frac12$。これが $2^{-1}$ です。",
    ],
    [-1.55, 3.55, -0.6, 1.1],
    (p, t) => exponentialSteps(p, t, "exponents"),
  ),
  "exponent-laws": scene(
    "掛ける回数をつなぐ",
    [
      "一目盛右へ進むたびに $2$ を掛けます。出発点は $1$ です。",
      "二目盛進むと $2^2$ 倍で $4$ に着きます。",
      "そこからさらに二目盛進むと $16$。$2^2\\times2^2$ では進んだ回数が $2+2$ 回です。",
    ],
    [-0.5, 4.5, -0.6, 1.1],
    (p, t) => exponentialSteps(p, t, "factor"),
  ),
  "exponential-graph": scene(
    "横に1進むたびに高さを倍にする",
    [
      "曲線 $y=2^x$ 上の点を $(0,1)$ から動かします。",
      "$x=1$ では高さは $2$ です。",
      "$x=2$ では高さはさらに倍の $4$。横の同じ幅が、縦の同じ倍率に対応します。",
    ],
    [-1.8, 2.55, -0.6, 4.6],
    (p, t) => exponentialGraph(p, t, false),
  ),
  "exponential-equations": scene(
    "底が1より小さいときの大小",
    [
      "$y=(\\frac12)^x$ 上で $x=-1$ の点の高さは $2$ です。",
      "$x=0$ で高さは $1$ に半減します。",
      "$x=1$ まで進めると高さは $\\frac12$。指数の大きい方が、値は小さくなります。",
    ],
    [-2.1, 2.65, -0.6, 4.1],
    (p, t) => exponentialGraph(p, t, true),
  ),
  "logarithm-meaning": scene(
    "目的の数までの歩数を数える",
    [
      "一目盛ごとに $2$ 倍する尺度で $1$ から $8$ まで進みます。",
      "$4$ までは二目盛です。",
      "$8$ までは三目盛。$2$ を何回掛けたかを読むと $\\log_2 8=3$ です。",
    ],
    [-0.5, 3.55, -0.6, 1.1],
    (p, t) => exponentialSteps(p, t, "meaning"),
  ),
  "logarithm-laws": scene(
    "二つの倍率を続けて進む",
    [
      "一目盛で $2$ 倍になる尺度で、$1$ から始めます。",
      "$4$ 倍すると二目盛進みます。",
      "続けて $8$ 倍するとさらに三目盛。$\\log_2(4\\times8)=2+3$ は二つの移動の合計です。",
    ],
    [-0.55, 5.55, -0.6, 1.1],
    (p, t) => exponentialSteps(p, t, "laws"),
  ),
  "logarithm-base-change": scene(
    "同じ距離を二つの単位で測る",
    [
      "下の目盛は一つで $2$ 倍、上の一区間では $4$ 倍です。$1$ から $16$ までの距離を測ります。",
      "$4$ 倍の一区間は、$2$ 倍の目盛二つ分です。",
      "$16$ までは下の四目盛、上の二区間。$\\log_4 16=\\frac{\\log_2 16}{\\log_2 4}=\\frac42$ です。",
    ],
    [-0.55, 4.55, -0.64, 1.05],
    (p, t) => exponentialSteps(p, t, "base"),
  ),
  "logarithmic-graph": "existing",
  "logarithmic-equations": scene(
    "定義できる範囲で高さを合わせる",
    [
      "$\\log_2(x-1)=1$ を考えます。真数が正になる $x>1$ にだけ曲線があります。",
      "高さ $1$ に到着するのは $x=3$。そのとき真数は $2$ なので、確かに $\\log_2 2=1$ です。",
    ],
    [-0.4, 4.85, -2.8, 2.4],
    logDomain,
  ),
  "common-logarithm": scene(
    "10の累乗の間を測る",
    [
      "一目盛が $10$ 倍になる尺度で、$10^2=100$ から右へ進みます。",
      "指数が $2$ 以上 $3$ 未満の間、値は $100$ 以上 $1000$ 未満。整数なら三桁です。",
      "$10^3$ で初めて四桁に入ります。整数の桁数を決めるのは、常用対数がどの整数の間にあるかです。",
    ],
    [1.7, 3.3, -0.4, 0.6],
    decade,
  ),
  "chapter-five-check": scene(
    "同じ底で数と指数を読み分ける",
    [
      "一目盛を $2$ 倍として、$1$ から $8$ まで進みます。",
      "二目盛に対応する値は $2^2=4$ です。",
      "$8$ に対応する歩数は三目盛。同じ対応を逆に読めば、$\\log_2 8=3$ です。",
    ],
    [-0.55, 3.55, -0.6, 1.1],
    (p, t) => exponentialSteps(p, t, "review"),
  ),
};
