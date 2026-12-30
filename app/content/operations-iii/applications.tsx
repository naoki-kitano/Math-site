import { introductoryStrip as strip } from "../parametric-area";
import { pointAlong } from "../../lib/parametric-strip";
import type { OperationMap } from "../../lib/lesson-operation";
import {
  MathLabel,
  Picture,
  between,
  gold,
  graph,
  ink,
  m,
  mix,
  slate,
  type Scene,
} from "./plot";

// Oblique view of horizontal circles. The projected axes keep the unrotated radius horizontal.
function verticalRotation(): Scene {
  const title = "縦の軸に垂直な円板を作る";
  const frames = [
    m`$0\le y\le1,\ 0\le x\le\sqrt y$ を $y$ 軸のまわりに回します。高さを決めて横の線分を取ります。`,
    m`線分を一周させると、その高さで半径 $\sqrt y$ の円板ができます。`,
    m`円板を上へ動かすと半径も変わります。厚さは縦の $dy$、断面積は $\pi y$ です。`,
  ];
  return {
    title,
    frames,
    draw: (t) => {
      const y = t <= 1 ? 0.38 : mix(0.38, 0.92, t - 1),
        angle = 2 * Math.PI * Math.min(t, 1);
      const cy = (h: number) => 155 - 116 * h,
        rx = (h: number) => 89 * Math.sqrt(h),
        ry = (h: number) => 16 * Math.sqrt(h);
      const arc = Array.from({ length: 73 }, (_, i) => {
        const a = (angle * i) / 72;
        return [145 + rx(y) * Math.cos(a), cy(y) + ry(y) * Math.sin(a)].join(
          ",",
        );
      }).join(" ");
      const hull = (side: number) =>
        Array.from({ length: 65 }, (_, i) =>
          [145 + side * rx(i / 64), cy(i / 64)].join(","),
        ).join(" ");
      const edgeX = 145 + rx(y) * Math.cos(angle),
        edgeY = cy(y) + ry(y) * Math.sin(angle);
      return (
        <Picture label={title}>
          <path d="M145 163V10" fill="none" stroke={slate} />
          <MathLabel x={159} y={10} tex="y" width={24} />
          <ellipse
            cx="145"
            cy={cy(1)}
            rx={rx(1)}
            ry={ry(1)}
            stroke="#b3c1c8"
            fill="none"
            strokeDasharray="4 4"
          />
          <polyline
            points={hull(-1)}
            stroke="#b3c1c8"
            fill="none"
            strokeDasharray="4 4"
          />
          <polyline points={hull(1)} stroke={slate} fill="none" />
          <polygon points={`145,${cy(y)} ${arc}`} fill="#d6e9e6" />
          <polyline points={arc} stroke={ink} strokeWidth="2" fill="none" />
          <path
            d={`M145 ${cy(y)}L${edgeX} ${edgeY}`}
            stroke={gold}
            strokeWidth="3"
          />
          <circle cx={edgeX} cy={edgeY} r="3.7" fill={gold} />
          <circle cx="145" cy={cy(y)} r="3.4" fill={slate} />
          <MathLabel x={265} y={cy(1) - 7} tex="y=1" width={65} />
          <MathLabel x={130} y={165} tex="0" width={22} />
          <MathLabel x={270} y={cy(y) + 24} tex={m`r=\sqrt y`} width={85} />
        </Picture>
      );
    },
  };
}
// Equal steps in t sweep different horizontal distances. Keep the first
// endpoint and both projections in view when the second half is complete.
function compareWidths(): Scene {
  const {path, middle, firstWidth, lastWidth, midHeight} = strip;
  const {width, height} = path;
  const curve = (x:number) => height * Math.sqrt(x / width);
  const zero = () => 0;
  return graph(
    "同じ時間で横に進む量は？",
    [
      m`$x=${strip.x}$、$y=${strip.y}$。$t$ が $0$ から $\frac12$ まで進むと、横幅は $${strip.atHalf}=${firstWidth}$ です。`,
      m`$t$ が $\frac12$ から $1$ まで進むと、横幅は $${width}-${firstWidth}=${lastWidth}$。同じ時間でも横幅は変わります。`,
    ],
    [-.26*width, 1.16*width, -.16*height, 1.41*height],
    (d, position) => {
      const {x,y} = pointAlong(path, mix(.5, 1, position));
      return (
        <g data-strip-widths="">
          {d.area(curve, zero, 0, middle.x, ink)}
          {d.area(curve, zero, middle.x, x, gold)}
          {d.curve(curve, [0, width])}
          <MathLabel x={d.X(.60*width)} y={d.Y(1.21*height)} tex={m`x=${strip.x},\;y=${strip.y}`} width={108} size={16}/>
          {d.line(0, middle.y, middle.x, middle.y, ink, true)}
          <MathLabel x={d.X(-.13*width)} y={d.Y(middle.y)} tex={midHeight} width={32} size={20}/>
          {d.line(middle.x, 0, middle.x, middle.y, ink)}
          {d.dot(middle.x, middle.y, ink)}
          {position>0&&<>
            {d.line(x, 0, x, y, gold)}
            {d.dot(x, y, gold)}
          </>}
        </g>
      );
    },
    {xs:[0,{value:middle.x,tex:firstWidth},width],ys:[height],fractionTicks:true},
  );
}

export const applicationOperations: OperationMap = {
  "m3-signed-area": "existing",
  "m3-between-curves": between(
    "縦の帯で二曲線の間を満たす",
    [
      m`$0\le x\le1$ で青緑の $y=x$ が上、灰色の $y=x^2$ が下です。同じ入力で上と下を結びます。`,
      m`$x=\frac12$ の帯の高さは $\frac12-\frac14=\frac14$ です。`,
      m`帯を右へ動かすと、右の交点で高さが $0$ になります。帯の高さ $x-x^2$ を $0$ から $1$ まで積分します。`,
    ],
    [-0.2, 1.25, -0.2, 1.35],
    (x) => x,
    (x) => x * x,
    0,
    1,
    { xs: [0, 1], ys: [1] },
  ),
  "m3-area-splitting": "existing",
  "m3-horizontal-area": graph(
    "水平な帯の両端を測る",
    [
      m`青緑の $x=y^2$ と灰色の $x=2-y$ の間に横の帯を置きます。交点の高さは $y=-2,1$ です。`,
      m`高さ $0$ で、左端は $x=0$、右端は $x=2$。帯の長さは $2$ です。`,
      m`高さを上げながら右端から左端を引きます。帯の長さは $(2-y)-y^2$、足す向きは $dy$ です。`,
    ],
    [-0.55, 4.7, -2.5, 1.6],
    (d, t) => {
      const a = -2,
        b = t <= 1 ? mix(-2, 0, t) : mix(0, 1, t - 1);
      const points = (f: (y: number) => number, from: number, to: number) =>
        Array.from({ length: 58 }, (_, j) => {
          const y = mix(from, to, j / 57);
          return [f(y), y] as const;
        });
      const left = (v: number) => v * v,
        right = (v: number) => 2 - v;
      return (
        <>
          <polygon
            points={d.points([...points(left, a, b), ...points(right, b, a)])}
            fill={ink}
            opacity=".18"
          />
          {d.path(points(left, -2.13, 1.25))}
          {d.path(points(right, -2.13, 1.25), slate)}
          {d.line(left(b), b, right(b), b, gold)}
          {d.dot(left(b), b, ink)}
          {d.dot(right(b), b)}
        </>
      );
    },
    { xs: [0, 2, 4], ys: [-2, 1] },
  ),
  "m3-cross-section-volume": "existing",
  "m3-disk-volume": "existing",
  "m3-washer-volume": "existing",
  "m3-rotation-direction": verticalRotation(),
  "m3-graph-length": graph(
    "弦の間に点を加えて曲線を測る",
    [
      m`$y=x^2$ を $0\le x\le1$ でたどります。まず両端を一本の線分で結びます。`,
      m`途中の点を曲線へ移し、二本の線分で結び直します。各片の長さは横と縦の変化から三平方の定理で求まります。`,
      m`さらに各片の中点を曲線に合わせます。滑らかな曲線の長さは、分割を細かくした折れ線の長さの極限です。`,
    ],
    [-0.17, 1.24, -0.14, 1.26],
    (d, t) => {
      const s = Math.min(t, 1),
        r = Math.max(0, t - 1);
      const mid = 0.5 - 0.25 * s;
      const k = 0.25 * (1 - s) + 0.125 * s,
        l = 0.75 * (1 - s) + 0.625 * s;
      const points = [
        [0, 0],
        [0.25, mix(k, 0.25 ** 2, r)],
        [0.5, mid],
        [0.75, mix(l, 0.75 ** 2, r)],
        [1, 1],
      ] as const;
      return (
        <>
          {d.curve((x) => x * x, [0, 1], slate)}
          {d.path(points, ink)}
          {points.map(
            ([x, y], i) =>
              (i === 0 ||
                i === 4 ||
                (i === 2 && t > 0) ||
                (i % 2 === 1 && t > 1)) && (
                <g key={i}>{d.dot(x, y, i % 2 ? gold : ink)}</g>
              ),
          )}
        </>
      );
    },
    { xs: [0, 1], ys: [1], equal: true },
  ),
  "m3-parametric-length": graph(
    "同じ時間幅だけ円周を進む",
    [
      m`$(x,y)=(\cos t,\sin t)$ を $t=0$ からたどります。位置と一緒に、接線方向の速度ベクトルも動きます。`,
      m`速度は $(-\sin t,\cos t)$ で長さは常に $1$。$0\le t\le\frac\pi2$ の道のりは、速さを時間で積分した $\frac\pi2$ です。`,
    ],
    [-0.6, 1.6, -0.35, 1.6],
    (d, t) => {
      const a = (t * Math.PI) / 2,
        x = Math.cos(a),
        y = Math.sin(a),
        vx = -Math.sin(a),
        vy = Math.cos(a);
      const arc = Array.from(
        { length: 65 },
        (_, i) =>
          [
            Math.cos((Math.PI * i) / 128),
            Math.sin((Math.PI * i) / 128),
          ] as const,
      );
      // Keep the velocity arrow's length equal to one coordinate unit.
      return (
        <>
          {d.path(arc)}
          {d.line(0, 0, x, y, slate, true)}
          {d.line(x, y, x + vx, y + vy, gold)}
          {d.path(
            [
              [x + vx * 0.9 - vy * 0.05, y + vy * 0.9 + vx * 0.05],
              [x + vx, y + vy],
              [x + vx * 0.9 + vy * 0.05, y + vy * 0.9 - vx * 0.05],
            ],
            gold,
          )}
          {d.dot(x, y, ink)}
        </>
      );
    },
    { xs: [0, 1], ys: [1], equal: true },
  ),
  "m3-parametric-area": compareWidths(),
  "m3-displacement-distance": {
    title: "行きと帰りをたどり、位置と道のりを比べる",
    frames: [
      m`時刻 $t$ は秒、位置 $s$ はメートルです。$v(t)=t-1$、$t=0$ で $s=0$ とします。速度が負の間は左へ進みます。`,
      m`$t=1$ で速度が $0$、位置は $-\frac12$。ここで折り返します。`,
      m`$t=2$ で位置 $0$ に戻りました。変位は $0$ でも、道のりは $\frac12+\frac12=1$ です。`,
    ],
    draw: (t) => {
      const s = (t * t) / 2 - t,
        x = 240 + 340 * s,
        turn = 70,
        start = 240;
      return (
        <Picture label="折り返しを含む直線上の運動">
          <path d="M40 84H281" stroke={slate} />
          <MathLabel x={296} y={84} tex="s" width={28} />
          <MathLabel x={162} y={28} tex={`t${Number.isInteger(t) ? "=" : m`\approx`}${Number(t.toFixed(2))}`} width={80} />
          <path
            d={`M${start} 78H${t <= 1 ? x : turn}`}
            stroke={ink}
            strokeWidth="5"
          />
          {t > 1 && (
            <path d={`M${turn} 92H${x}`} stroke={gold} strokeWidth="5" />
          )}
          <circle cx={x} cy="84" r="6" fill={t <= 1 ? ink : gold} />
          <MathLabel x={turn} y={115} tex={m`-\frac12`} />
          <MathLabel x={start} y={115} tex="0" />
        </Picture>
      );
    },
  },
  "m3-integral-applications-check": graph(
    "上のグラフを追って高さを測る",
    [
      m`$x=-1$ から縦の線分を右に動かします。最初は放物線 $y=x^2$ が直線 $y=2x$ より上です。`,
      m`$x=0$ で線分が消えます。ここまでは放物線から直線を引き、高さは $x^2-2x$ です。`,
      m`$0<x<2$ では直線が上です。高さは $2x-x^2$ に替わり、$x=2$ でまた $0$ になります。`,
      m`$x=2$ を過ぎると再び放物線が上です。上から下を引いた三つの面積を足します。`,
    ],
    [-1.42, 3.42, -2.6, 9.65],
    (d, t) => {
      const x=t<=1 ? t-1 : t<=2 ? 2*(t-1) : t;
      const parabola=(v:number)=>v*v, line=(v:number)=>2*v;
      return (
        <>
          {d.area(parabola, line, -1, Math.min(x,0), gold)}
          {x>0 && d.area(line, parabola, 0, Math.min(2,x), ink)}
          {x>2 && d.area(parabola, line, 2, x, gold)}
          {d.curve(parabola, [-1, 3], gold)}
          {d.curve(line, [-1, 3], ink)}
          <line x1={d.X(x)} y1={d.Y(line(x))} x2={d.X(x)} y2={d.Y(parabola(x))}
            stroke="#142942" strokeWidth={3.4}/>
          {d.dot(x,parabola(x), x===0||x===2 ? "#142942":gold)}
          {x!==0&&x!==2&&d.dot(x,line(x),ink)}
        </>
      );
    },
    { xs: [-1,0,2,3], ys: [4,6,9] },
  ),
};
