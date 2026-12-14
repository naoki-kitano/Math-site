import type { ReactNode } from "react";
import {
  amber,
  blue,
  Dot,
  lightAmber,
  lightBlue,
  line,
  MathLabel,
  mix,
  m,
  scene,
  Segment,
} from "./drawing";
import type { Point } from "./drawing";

type Curve = {
  f: (x: number) => number;
  color?: string;
  from?: number;
  to?: number;
  dashed?: boolean;
};
type Limits = [number, number, number, number];
type MapPoint = (x: number, y: number) => Point;
function graph(
  limits: Limits,
  curves: Curve[],
  overlay: (p: MapPoint) => ReactNode,
  xMarks: number[],
  yMarks: number[],
  withLegend = false,
) {
  const [xmin, xmax, ymin, ymax] = limits,
    left = 31,
    right = 288,
    top = 21,
    bottom = withLegend ? 110 : 137;
  const p: MapPoint = (x, y) => [
    mix(left, right, (x - xmin) / (xmax - xmin)),
    mix(bottom, top, (y - ymin) / (ymax - ymin)),
  ];
  const xAxis = Math.max(ymin, Math.min(ymax, 0)),
    yAxis = Math.max(xmin, Math.min(xmax, 0));
  return (
    <>
      <svg
        x={left - 5}
        y={top - 5}
        width={right - left + 10}
        height={bottom - top + 10}
        viewBox={`${left - 5} ${top - 5} ${right - left + 10} ${bottom - top + 10}`}
      >
        {xMarks.filter(x=>x!==0).map(x=>
          <Segment key={'x'+x} a={p(x,ymin)} b={p(x,ymax)} color="#d9e4eb" width={1}/>
        )}
        {yMarks.filter(y=>y!==0).map(y=>
          <Segment key={'y'+y} a={p(xmin,y)} b={p(xmax,y)} color="#d9e4eb" width={1}/>
        )}
        <Segment a={p(xmin, xAxis)} b={p(xmax, xAxis)} color={line} />
        <Segment a={p(yAxis, ymin)} b={p(yAxis, ymax)} color={line} />
        {curves.map(({ f, color = blue, from = xmin, to = xmax, dashed }, i) => (
          <polyline
            key={i}
            points={Array.from({ length: 101 }, (_, j) => {
              const x = mix(from, to, j / 100);
              return p(x, f(x)).join(",");
            }).join(" ")}
            fill="none"
            stroke={color}
            strokeDasharray={dashed ? "5 3" : undefined}
            strokeWidth="1.8"
          />
        ))}
        {overlay(p)}
      </svg>
      {xMarks.map((x) => (
        <g key={x}>
          <Segment
            a={p(x, ymin)}
            b={[p(x, ymin)[0], bottom + 3]}
            color={line}
          />
          <MathLabel
            p={[p(x, ymin)[0], bottom + 15]}
            tex={String(x)}
            width={32}
          />
        </g>
      ))}
      {yMarks.map((y) => (
        <MathLabel
          key={y}
          p={[left - 15, p(xmin,y)[1]]}
          tex={String(y)}
          width={27}
        />
      ))}
      <MathLabel p={[305, p(xmax, xAxis)[1]]} tex="x" width={18} />
      <MathLabel p={[p(yAxis, ymax)[0] - 10, 10]} tex="y" width={19} />
    </>
  );
}
function height(p: MapPoint, x: number, y: number, color = blue) {
  return (
    <>
      <Segment a={p(x, 0)} b={p(x, y)} color={color} dash />
      <Segment a={p(0, y)} b={p(x, y)} color={color} dash />
      <Dot p={p(x, y)} color={color} />
    </>
  );
}
function trace(
  t: number,
  f: (x: number) => number,
  xs: [number, number],
  limits: Limits,
  xMarks: number[],
  yMarks: number[],
) {
  const x = mix(xs[0], xs[1], t);
  return graph(limits, [{ f }], (p) => height(p, x, f(x)), xMarks, yMarks);
}
// Erase the arrow from -3 back toward its source. The other preimage
// still reaches the very same 9. The output does not disappear or move.
function domain(t: number) {
  const incoming = (input: number, from: number, to: number, keep = 1) => {
    const x=mix(85,229,keep), y=mix(from,to,keep);
    const angle=Math.atan2(to-from,144);
    return <g data-input-value={input} opacity={Math.min(1,keep*4)}>
      <MathLabel p={[59,from]} tex={String(input)} size={19} color={blue}/>
      <Segment a={[85,from]} b={[x,y]}/>
      {[-1,1].map(sign=><Segment key={sign} a={[x,y]}
        b={[x-8*Math.cos(angle+0.5*sign),y-8*Math.sin(angle+0.5*sign)]}/>)}
    </g>;
  };
  return <>
    <MathLabel p={[59,16]} tex="x" color={blue} size={19}/>
    <MathLabel p={[257,16]} tex="y=x^2" color={amber} size={19} width={101}/>
    {t<1&&incoming(-3,52,68,1-t)}
    {incoming(3,96,80)}
    {incoming(1,140,140)}
    <MathLabel p={[257,74]} tex="9" size={19} color={amber}/>
    <MathLabel p={[257,140]} tex="1" size={19} color={amber}/>
  </>;
}
function symmetric(t: number, h: number, k: number) {
  const f = (x: number) => (x - h) ** 2 + k,
    d = 1.6 * t;
  return graph(
    [h - 2.6, h + 2.6, Math.min(-0.7, k - 1), k + 4.5],
    [{ f }],
    (p) => (
      <>
        <Segment a={p(h, k - 0.3)} b={p(h, k + 4.3)} color={amber} dash />
        <Segment a={p(h - d, f(h - d))} b={p(h + d, f(h + d))} color={amber} />
        {[-1, 1].map((sign) => (
          <Dot key={sign} p={p(h + sign * d, f(h + d))} />
        ))}
      </>
    ),
    [h],
    k === 0 ? [2] : [k, k + 2],
  );
}
function squaredCopies(t: number) {
  return (
    <>
      {[41, 185].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="33"
            width="63"
            height="63"
            fill={lightBlue}
            stroke={blue}
          />
          <MathLabel p={[x + 31, 65]} tex="x^2" />
          {x === 41 && <>
            <MathLabel p={[x + 31, 18]} tex="x" width={30} />
            <MathLabel p={[x + 74, 18]} tex="2" width={25} />
            <MathLabel p={[x - 14, 107]} tex="2" width={25} />
          </>}
          <rect
            x={x + 63}
            y="33"
            width="23"
            height="63"
            fill={lightBlue}
            stroke={blue}
          />
          <rect
            x={x}
            y="96"
            width="63"
            height="23"
            fill={lightBlue}
            stroke={blue}
          />
          <rect
            x={x + 63 + 20 * (1 - t)}
            y={96 + 25 * (1 - t)}
            width="23"
            height="23"
            fill={lightAmber}
            stroke={amber}
          />
          <MathLabel
            p={[x + 74 + 20 * (1 - t), 107 + 25 * (1 - t)]}
            tex="4"
            width={20}
          />
        </g>
      ))}
    </>
  );
}
function parabolaFit(t: number) {
  const a = 1 + 2 * t,
    f = (x: number) => a * (x - 1) ** 2 - 2;
  return graph(
    [-1, 3, -3, 4],
    [{ f }],
    (p) => (
      <>
        <Dot p={p(1, -2)} />
        <Dot p={p(2, 1)} color={amber} r={5} open />
        <Dot p={p(2, f(2))} r={3} />
        <Segment a={p(2, f(2))} b={p(2, 1)} color={amber} dash />
      </>
    ),
    [1, 2],
    [-2, 1],
  );
}
function level(t: number) {
  const h = 1,
    f = (x: number) => (x - h) ** 2,
    k = t <= 1 ? 2 * (1 - t) : 1 - t;
  return graph(
    [-1.2, 3.2, -1.5, 3],
    [{ f }, { f: () => k, color: amber }],
    (p) => (
      <>
        <MathLabel p={[273, p(3,k)[1] + (k<0?13:-13)]} tex={t === 0 ? "k=2" : t === 1 ? "k=0" : t === 2 ? "k<0" : "k"} width={52} color={amber} />
        {k >= 0 &&
          [-1, 1].map((s) => (
            <Dot key={s} p={p(h + s * Math.sqrt(k), k)} color={amber} />
          ))}
      </>
    ),
    [1],
    [2],
  );
}
function intersections(t: number) {
  const f = (x: number) => 2 * x * x - 2,
    g = (x: number) => x * x + x,
    x = -1 + 3 * t;
  return (
    <>
      {graph(
        [-1.6, 2.5, -3, 7.5],
        [{ f }, { f: g, color: amber, dashed: true }],
        (p) => (
          <>
            <Segment a={p(x, -3)} b={p(x, 7.5)} color={line} dash />
            <Segment a={p(x, f(x))} b={p(x, g(x))} color={line} width={4} />
            <Dot p={p(x, f(x))} />
            <Dot p={p(x, g(x))} color={amber} r={3} />
          </>
        ),
        [-1, 2],
        [6],
        true,
      )}
      <Segment a={[45, 151]} b={[66, 151]} />
      <MathLabel p={[112, 151]} tex="2x^2-2" width={80} color={blue} />
      <Segment a={[168, 151]} b={[189, 151]} color={amber} dash />
      <MathLabel p={[225, 151]} tex="x^2+x" width={67} color={amber} />
    </>
  );
}
function interval(t: number, chapter = false) {
  const [from, axis, to] = chapter ? [1, 3, 4] : [0, 1, 3];
  const f = (x: number) => (x - axis) ** 2 + 1,
    x = mix(from, to, t);
  return graph(
    [-1, to + .6, -1, 6],
    [
      { f, color: line },
      { f, from, to },
    ],
    (p) => (
      <>
        <Segment a={p(from, 0)} b={p(to, 0)} width={4} color={amber} />
        {[from, axis, to].map((n) => (
          <Dot key={n} p={p(n, f(n))} color={amber} r={3} />
        ))}
        {height(p, x, f(x))}
      </>
    ),
    [from, axis, to],
    [1, 2, 5],
  );
}
function signRegion(t: number, tangent: boolean) {
  const f = tangent
      ? (x: number) => (x - 1) ** 2
      : (x: number) => (x - 1) * (x + 1),
    x = tangent ? 2 * t : -1 + 2 * t;
  return graph(
    [-2.3, 3.1, -2.1, 4],
    [{ f }],
    (p) => (
      <>
        {tangent ? (
          <Dot p={p(1, 0)} color={amber} />
        ) : (
          <>
            <Segment a={p(-1, 0)} b={p(x, 0)} color={amber} width={4} />
            <Dot p={p(-1, 0)} color={amber} open />
            <Dot p={p(1, 0)} color={amber} open />
          </>
        )}
        <Segment a={p(x, 0)} b={p(x, f(x))} dash />
        <Dot p={p(x, f(x))} open={!tangent && (t === 0 || t === 1)} />
      </>
    ),
    tangent ? [1, 2] : [-1, 1],
    [2],
  );
}
function rectangle(t: number) {
  const vertical = 1 + 2 * t,
    horizontal = 6 - vertical,
    scale = 22,
    px = 159 - (horizontal * scale) / 2,
    py = 80 - (vertical * scale) / 2;
  return (
    <>
      <rect
        x={px}
        y={py}
        width={horizontal * scale}
        height={vertical * scale}
        fill={lightBlue}
        stroke={blue}
        strokeWidth="2"
      />
      <MathLabel
        p={[160, py + vertical * scale + 17]}
        tex={t === 0 ? m`5\,\mathrm{cm}` : t === 1 ? m`3\,\mathrm{cm}` : "6-x"}
      />
      <MathLabel
        p={[px - 29, 80]}
        tex={t === 0 ? m`1\,\mathrm{cm}` : t === 1 ? m`3\,\mathrm{cm}` : "x"}
        width={52}
      />
      {t === 1 && <MathLabel p={[160, 80]} tex={m`9\,\mathrm{cm}^2`} />}
    </>
  );
}
export const quadraticOperations = {
  "m1-function-values": scene(
    "入力から曲線の高さを読む",
    [
      m`$f(x)=x^2-2x+3$ のグラフで、入力を $0$ から $-1$ に動かします。`,
      m`$x=-1$ から縦にたどった点の高さが $6$。したがって $f(-1)=6$ です。`,
    ],
    (t) =>
      trace(
        t,
        (x) => x * x - 2 * x + 3,
        [0, -1],
        [-1.8, 3, -1, 8],
        [-1, 1],
        [3, 6],
      ),
  ),
  "m1-graph-points": scene(
    "候補の点と曲線の高さを照合する",
    [
      m`点 $(2,4)$ が $y=x^2$ 上にあるか、横座標 $2$ を固定して確かめます。`,
      m`曲線に届く高さは $2^2=4$。候補の縦座標と一致します。`,
    ],
    (t) =>
      graph(
        [-2.6, 2.6, -1, 5],
        [{ f: (x) => x * x }],
        (p) => (
          <>
            <Dot p={p(2, 4)} open color={amber} r={6} />
            <Segment a={p(2, 0)} b={p(2, 4 * t)} dash />
            <Dot p={p(2, 4 * t)} />
          </>
        ),
        [2],
        [4],
      ),
  ),
  "m1-domain-range": scene(
    "入力を一つ除くと？",
    [
      m`$y=x^2$ で、入力は $-3,3,1$ だけです。$x=-3$ を除くと、$y=9$ はとれなくなりますか。`,
      m`$x=3$ でも $y=9$ をとります。値域は $\{1,9\}$ のままです。`,
    ],
    domain,
  ),
  "m1-basic-parabola": scene(
    "軸から左右へ同じ距離をとる",
    [
      m`$y=x^2$ の頂点から、二つの入力を左右へ同じ距離だけ動かします。`,
      m`$(-x)^2=x^2$ なので、二点の高さはいつも一致します。`,
    ],
    (t) => symmetric(t, 0, 0),
  ),
  "m1-parabola-translation": "existing" as const,
  "m1-completing-square": "existing" as const,
  "m1-completing-square-coefficient": scene(
    "二枚分の補正を数える",
    [
      m`$2(x^2+4x)+1$ を平方完成します。$x>0$ の面積図では、各枚の角に $2\times2$ の穴が開きます。`,
      m`二枚とも角を埋めると合計 $8$ 増えます。これを引き、$2(x+2)^2-8+1=2(x+2)^2-7$ です。`,
    ],
    squaredCopies,
  ),
  "m1-quadratic-graph": scene(
    "頂点を基準に対称な点を描く",
    [
      m`$y=(x-1)^2-1$ の頂点 $(1,-1)$ を出発します。`,
      m`横に同じ距離だけ離れると二乗の値が等しいので、同じ高さの点が左右に並びます。`,
    ],
    (t) => symmetric(t, 1, -1),
  ),
  "m1-determine-quadratic": scene(
    "頂点を保って開きを合わせる",
    [
      m`頂点 $(1,-2)$ は固定し、$y=a(x-1)^2-2$ の開きを変えます。丸印を通るのはいつでしょう。`,
      m`$(2,1)$ と重なると $1=a-2$。係数は $a=3$ です。`,
    ],
    parabolaFit,
  ),
  "m1-parabola-extrema": scene(
    "曲線のいちばん低い点までたどる",
    [
      m`$y=(x-1)^2+1$ の曲線を、$x=-1$ から頂点へたどります。`,
      m`平方が $0$ になる $x=1$ で高さは $1$。他では平方が正なので、これが最小値です。`,
    ],
    (t) =>
      trace(
        t,
        (x) => (x - 1) ** 2 + 1,
        [-1, 1],
        [-1.6, 3.4, -1, 6],
        [-1, 1],
        [1, 5],
      ),
  ),
  "m1-interval-extrema": scene(
    "閉区間の中だけで高さを調べる",
    [
      m`$y=(x-1)^2+1$ の $0\le x\le3$ の部分をたどります。`,
      m`頂点 $x=1$ で最小値 $1$。頂点から最も遠い端 $x=3$ で最大値 $5$ です。`,
    ],
    interval,
  ),
  "m1-quadratic-factor-equation": scene(
    "積がゼロになる二つの場所",
    [
      m`$y=(x+1)(x-2)$ をたどり、$y=0$ になる入力を探します。`,
      m`一つめの因数が $0$ の $x=-1$ と、二つめが $0$ の $x=2$ で曲線は横軸に戻ります。`,
    ],
    (t) =>
      trace(
        t,
        (x) => (x + 1) * (x - 2),
        [-1, 2],
        [-1.9, 2.9, -3.2, 3],
        [-1, 2],
        [-2],
      ),
  ),
  "m1-quadratic-formula": scene(
    "水平線と交わる点の数を追う",
    [
      m`$(x-1)^2=k$ の解を、高さ $k$ の線との交点で見ます。$k=2$ なら二点です。`,
      m`$k=0$ で二点は頂点に重なります。`,
      m`$k<0$ になると交点は消えます。この式の判別式は $4k$ なので、その符号が解の個数を表します。`,
    ],
    level,
  ),
  "m1-equation-graph": scene(
    "交点を横軸へ読み取る",
    [
      m`$y=x^2-1$ の曲線で、高さ $0$ になる場所を一方の交点から探します。`,
      m`もう一方も横軸上です。横座標 $-1,1$ が $x^2-1=0$ の二つの解です。`,
    ],
    (t) =>
      trace(
        t,
        (x) => x * x - 1,
        [-1, 1],
        [-2.2, 2.2, -1.8, 3.4],
        [-1, 1],
        [-1],
      ),
  ),
  "m1-quadratic-inequality": scene(
    "軸の下の弧を横軸に写す",
    [
      m`$(x+1)(x-1)<0$。横軸の下にある曲線の位置をたどります。`,
      m`その弧に対応する横座標は $-1<x<1$。両端の値は $0$ なので除きます。`,
    ],
    (t) => signRegion(t, false),
  ),
  "m1-quadratic-inequality-boundaries": scene(
    "接点の左右で符号を比べる",
    [
      m`$y=(x-1)^2$ で、入力を接点の左から右に動かします。`,
      m`$x=1$ の一点で横軸に触れ、両側の曲線は上です。$(x-1)^2\le0$ の解は $1$ だけです。`,
    ],
    (t) => signRegion(t, true),
  ),
  "m1-graph-intersections": scene(
    "同じ入力で二曲線の高さを比較する",
    [
      m`$y=2x^2-2$ と $y=x^2+x$ を同じ縦線で切ります。$x=-1$ では高さはどちらも $0$ です。`,
      m`途中では離れ、$x=2$ で同じ高さ $6$ に戻ります。二つの高さを等しくすると共有点を求められます。`,
    ],
    intersections,
  ),
  "m1-quadratic-model": scene(
    "周を保ったまま二辺を変える",
    [
      m`周が $12\,\mathrm{cm}$ の長方形。縦を長くした分だけ横を短くすると、二辺の和は $6\,\mathrm{cm}$ のままです。`,
      m`縦横がともに $3\,\mathrm{cm}$ のとき面積は $9\,\mathrm{cm}^2$。式 $x(6-x)=9-(x-3)^2$ からも最大と分かります。`,
    ],
    rectangle,
  ),
  "m1-quadratics-check": scene(
    "頂点から遠いのはどちらの端？",
    [
      m`$y=(x-3)^2+1$ の $1\le x\le4$ の部分をたどります。左端から軸までの距離は $2$ です。`,
      m`軸まで近づくと高さは下がり、過ぎると上がります。右端から軸までの距離は $1$。左端の高さまでは戻りません。`,
    ],
    t=>interval(t,true),
  ),
};
