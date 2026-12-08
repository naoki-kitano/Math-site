import type { OperationMap } from "../../lib/lesson-operation";
import {
  MathLabel,
  Picture,
  gold,
  graph,
  ink,
  m,
  mix,
  slate,
  type Rule,
  type Scene,
} from "./plot";

const zero = () => 0,
  square = (x: number) => x * x,
  exp = Math.exp,
  log = Math.log,
  root = Math.sqrt;
type Interval = readonly [number, number];

// Align the abscissas in two plots so that a slope and its value are compared at the same input.
function primitive(
  title: string,
  frames: string[],
  F: Rule,
  f: Rule,
  domain: Interval,
  height: Interval,
  rates: Interval,
  travel: Interval,
): Scene {
  const scaleX = (x: number) =>
    55 + (225 * (x - domain[0])) / (domain[1] - domain[0]);
  const upper = (z: number) =>
    74 - (54 * (z - height[0])) / (height[1] - height[0]);
  const lower = (z: number) =>
    151 - (54 * (z - rates[0])) / (rates[1] - rates[0]);
  const path = (rule: Rule, y: (z: number) => number) =>
    Array.from({ length: 91 }, (_, i) => {
      const x = mix(domain[0], domain[1], i / 90);
      return scaleX(x) + "," + y(rule(x));
    }).join(" ");
  const curve = path(F, upper),
    derivative = path(f, lower);
  return {
    title,
    frames,
    draw: (t) => {
      const x = mix(...travel, t),
        v = F(x),
        s = f(x),
        radius = (domain[1] - domain[0]) * 0.07,
        X = scaleX(x);
      return (
        <Picture label={title}>
          {(
            [
              [height, upper, 74],
              [rates, lower, 151],
            ] as const
          ).map(([limits, row, y], i) => {
            const includesZero = limits[0] <= 0 && limits[1] >= 0;
            const axisX = domain[0] < 0 && domain[1] > 0 ? scaleX(0) : 52;
            return (
              <g key={i}>
                <path d={`M${axisX} ${y - 56}V${y + 1}`} stroke="#c4cfd6" />
                {includesZero && (
                  <>
                    <path d={`M52 ${row(0)}H284`} stroke="#c4cfd6" />
                    <MathLabel x={47} y={row(0)} tex="0" width={13} />
                  </>
                )}
              </g>
            );
          })}
          <MathLabel x={28} y={34} tex="F(x)" width={49} />
          <MathLabel x={28} y={109} tex="f(x)" width={49} />
          <MathLabel x={297} y={height[0] <= 0 && height[1] >= 0 ? upper(0) : 74} tex="x" width={24} />
          <MathLabel x={297} y={rates[0] <= 0 && rates[1] >= 0 ? lower(0) : 151} tex="x" width={24} />
          <polyline points={curve} fill="none" stroke={ink} strokeWidth="2.4" />
          <polyline
            points={derivative}
            fill="none"
            stroke={slate}
            strokeWidth="2.1"
          />
          <path
            d={`M${X} ${upper(v)}V${lower(s)}`}
            stroke={gold}
            strokeDasharray="3 3"
          />
          <line
            x1={scaleX(x - radius)}
            y1={upper(v - s * radius)}
            x2={scaleX(x + radius)}
            y2={upper(v + s * radius)}
            stroke={gold}
            strokeWidth="3"
          />
          <circle cx={X} cy={upper(v)} r="3.5" fill={gold} />
          <circle cx={X} cy={lower(s)} r="3.5" fill={gold} />
          <MathLabel
            x={161}
            y={168}
            width={300}
            tex={`x${readout(x)},\\quad F'(x)=f(x)${readout(s)}`}
          />
        </Picture>
      );
    },
  };
}

function changeVariable(
  title: string,
  frames: string[],
  from: Interval,
  map: Rule,
  xScale: Interval,
  uScale: Interval,
  into: string,
  shrink = false,
): Scene {
  // Each position represents the same two endpoints in the old and new variables.
  const span = Math.max(xScale[1] - xScale[0], uScale[1] - uScale[0]);
  const project = (v: number, domain: Interval) =>
    47 + (229 * (v - domain[0])) / span;
  return {
    title,
    frames,
    draw: (t) => {
      const a = from[0],
        b = shrink
          ? mix(from[1], a + (from[1] - a) * 0.16, t)
          : mix(a, from[1], t);
      const coord = [
        [project(a, xScale), project(b, xScale)],
        [project(map(a), uScale), project(map(b), uScale)],
      ];
      return (
        <Picture label={title}>
          {[48, 120].map((y, i) => (
            <g key={y}>
              <path d={`M36 ${y}H291`} stroke="#b1bfca" />
              <MathLabel x={305} y={y} tex={i ? into : "x"} width={32} />
              <path
                d={`M${coord[i][0]} ${y}H${coord[i][1]}`}
                stroke={i ? gold : ink}
                strokeWidth="5"
              />
              {coord[i].map((value, j) => (
                <g key={j}>
                  <circle
                    cx={value}
                    cy={y}
                    r="4.2"
                    fill={j ? (i ? gold : ink) : "white"}
                    stroke={i ? gold : ink}
                    strokeWidth="1.6"
                  />
                </g>
              ))}
              {shrink && <MathLabel x={(coord[i][0] + coord[i][1]) / 2 + 18} y={i ? 164 : 77} tex={i ? m`\Delta u` : m`\Delta x`} width={54} />}
              <MathLabel
                x={coord[i][0]}
                y={i ? 143 : 26}
                tex={number(i ? map(a) : a)}
                width={54}
              />
            </g>
          ))}
          <path
            d={`M${coord[0][0]} 54L${coord[1][0]} 114 M${coord[0][1]} 54L${coord[1][1]} 114`}
            stroke={slate}
            strokeDasharray="3 4"
          />
          {Math.abs(coord[0][1] - coord[0][0]) > 42 && (
            <MathLabel x={coord[0][1]} y={26} tex={number(b)} width={52} />
          )}
          {Math.abs(coord[1][1] - coord[1][0]) > 42 && (
            <MathLabel
              x={coord[1][1]}
              y={143}
              tex={number(map(b))}
              width={60}
            />
          )}
        </Picture>
      );
    },
  };
}
function number(x: number) {
  return Number.isInteger(x) ? String(x) : m`\approx${Number(x.toFixed(2))}`;
}
function readout(x: number) {
  if (Math.abs(x - Math.PI) < 1e-12) return m`=\pi`;
  const rounded = Number(x.toFixed(2));
  return (Math.abs(x - rounded) < 1e-10 ? "=" : m`\approx`) + rounded;
}

function pieces(): Scene {
  const title = "長方形を積分できる項に分ける";
  return {
    title,
    frames: [
      m`$(x+1)(x+2)$ を二辺の積として見ます。図は長さで表せる $x>0$ の例です。`,
      m`辺を $x$ と残りに分けると、面積は $x^2,2x,x,2$。展開した $x^2+3x+2$ を項ごとに積分できます。`,
    ],
    draw: (t) => (
      <Picture label={title}>
        {[
          [0, 0, 80, 80, "x^2"],
          [80, 0, 50, 80, "2x"],
          [0, 80, 80, 25, "x"],
          [80, 80, 50, 25, "2"],
        ].map(([xx, yy, ww, hh, tex], i) => {
          const x = 83 + Number(xx) + (i % 2) * 13 * t,
            y = 29 + Number(yy) + (i > 1 ? 9 * t : 0),
            w = Number(ww),
            h = Number(hh);
          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width={w}
                height={h}
                fill={["#cee4de", "#efdfc6", "#d9e6ef", "#e7eaf2"][i]}
                stroke={slate}
              />
              <MathLabel
                x={x + w / 2}
                y={y + h / 2}
                tex={String(tex)}
                width={50}
              />
            </g>
          );
        })}
      </Picture>
    ),
  };
}
function byParts(logCase: boolean, definite = false): Scene {
  const title = logCase
    ? "長方形から、対数の下の面積を取り出す"
    : "積の増加を、縦に足す分と横に足す分に分ける";
  const frames = logCase
    ? [
        m`$1\le x\le b$ の $\log x$ の下を考えます。横 $b$、縦 $\log b$ の長方形を取ります。`,
        m`残りを横に切ると、幅は $x=e^y$。その面積は $\int_0^{\log b}e^y\,dy=b-1$ なので、対数の下は $b\log b-(b-1)$ です。`,
      ]
    : [
        m`横 $x$、縦 $e^x$ の長方形を $x=0$ から伸ばします。曲線 $y=e^x$ が面積を二つに分けます。`,
        definite
          ? m`$x=1$ で長方形の面積は $e$。下側は $\int_0^1 e^x\,dx=e-1$ なので、残る $\int_0^1 xe^x\,dx=1$ です。`
          : m`下側は $\int e^x\,dx$ に対応します。残りを横に切ると幅 $x$、高さの増分 $d(e^x)$。積の変化から下側を引けば、残りが求まります。`,
      ];
  if (logCase)
    return graph(
      title,
      frames,
      [-0.3, 3.7, -0.2, 1.55],
      (d, t) => {
        const b = mix(1.4, 3.4, t),
          v = log(b);
        return (
          <>
            {d.area(() => v, zero, 0, b, gold)}
            {d.area(log, zero, 1, b, ink)}
            {d.curve(log, [1, 3.6])}
            {d.line(0, v, b, v, slate)}
            {d.line(b, 0, b, v, slate)}
            {d.line(0, log((b + 1) / 2), (b + 1) / 2, log((b + 1) / 2), gold)}
            {d.dot(b, v)}
          </>
        );
      },
      { xs: [0, 1, 3], ys: [1] },
    );
  return graph(
    title,
    frames,
    [-0.15, 1.35, -0.3, 3.5],
    (d, t) => {
      const b = mix(0.1, 1, t),
        v = exp(b);
      return (
        <>
          {d.area(() => v, zero, 0, b, gold)}
          {d.area(exp, zero, 0, b, ink)}
          {d.curve(exp, [0, 1.25])}
          {d.line(0, v, b, v, slate)}
          {d.line(b, 0, b, v, slate)}
          {d.line(0, exp(b * 0.55), b * 0.55, exp(b * 0.55), gold)}
          {d.dot(b, v)}
        </>
      );
    },
    { xs: [0, 1], ys: [1, Math.E] },
  );
}
function variableCircle(): Scene {
  const title = "円周上の点を動かして根号を辺にする";
  return {
    title,
    frames: [
      m`単位円で $x=\sin\theta$ とすると、縦の座標が $x$ になります。$-\frac\pi2<\theta<\frac\pi2$ に限ります。`,
      m`点が円の右半分にあるので、横の長さは $\sqrt{1-x^2}=\cos\theta>0$。角をこの範囲に選ぶ理由です。`,
    ],
    draw: (t) => {
      const angle = mix(-0.74, 0.92, t),
        ox = 91,
        oy = 92,
        r = 78,
        x = ox + r * Math.cos(angle),
        y = oy - r * Math.sin(angle);
      return (
        <Picture label={title}>
          <path d={`M42 ${oy}H229 M${ox} 8V174`} fill="none" stroke="#b7c4cc" />
          <path
            d={`M${ox} ${oy - r} A${r} ${r} 0 0 1 ${ox} ${oy + r}`}
            fill="none"
            stroke={slate}
            strokeWidth="2"
          />
          <path d={`M${ox} ${oy}L${x} ${y}`} stroke={slate} />
          <path d={`M${ox} ${oy}H${x}`} stroke={ink} strokeWidth="4" />
          <path d={`M${x} ${oy}V${y}`} stroke={gold} strokeWidth="4" />
          <circle cx={x} cy={y} r="4.2" fill={ink} />
          <MathLabel x={ox-12} y={oy+16} tex="O" width={24} />
          <path d={`M${ox+26} ${oy}A26 26 0 0 ${angle<0?1:0} ${ox+26*Math.cos(angle)} ${oy-26*Math.sin(angle)}`} fill="none" stroke={slate} />
          <MathLabel x={ox+43} y={oy-Math.sign(angle)*17} tex={m`\theta`} width={28} />
          <MathLabel x={ox+Math.cos(angle)*r/2-13} y={oy-Math.sin(angle)*r/2-8} tex="1" width={20} />
          <MathLabel x={250} y={65} tex={m`x=\sin\theta`} width={98} />
          <MathLabel x={244} y={110} tex={m`\sqrt{1-x^2}`} width={93} />
          <path d="M209 79h68" stroke={gold} strokeWidth="3" />
          <path d="M209 125h68" stroke={ink} strokeWidth="3" />
        </Picture>
      );
    },
  };
}
function endpointDifference(): Scene {
  return graph(
    "原始関数をずらしても、両端の差は同じ",
    [
      m`$F(x)=x^2+C$ の $x=0,1$ での高さを読み、右側に二つの高さの差を取ります。`,
      m`$C$ を増やすと両端が同じだけ上がるので、差は $1$ のまま。$\int_0^1 2x\,dx=1$ です。`,
    ],
    [-0.35, 1.95, -0.4, 3],
    (d, t) => {
      const f = (x: number) => square(x) + t;
      return (
        <>
          {d.curve(f, [0, 1.45])}
          {d.dot(0, t, ink)}
          {d.dot(1, 1 + t)}
          {d.line(0, t, 1.65, t, slate, true)}
          {d.line(1, 1 + t, 1.65, 1 + t, slate, true)}
          {d.line(1.65, t, 1.65, 1 + t, gold)}
          <MathLabel x={d.X(1.65) + 16} y={d.Y(t + 0.5)} tex="1" width={22} />
        </>
      );
    },
    { xs: [0, 1], ys: [1, 2] },
  );
}
export const integralOperations: OperationMap = {
  "m3-antiderivative-constant": "existing",
  "m3-power-integrals": primitive(
    "原始関数の傾きと、もとの高さを合わせる",
    [
      m`$x>0$ で、上は $F(x)=-\frac1x$、下は $f(x)=\frac1{x^2}$。上の接線と下の高さを同じ入力で比べます。`,
      m`$x$ が増えると、上の曲線の傾きと下の高さはともに小さくなります。$F'=f$ なので、原始関数は $-\frac1x+C$ です。`,
    ],
    (x) => -1 / x,
    (x) => 1 / (x * x),
    [0.7, 2.6],
    [-1.55, -0.2],
    [0, 2.25],
    [1, 2.4],
  ),
  "m3-trig-basic-integrals": primitive(
    "接線の傾きが正弦になる曲線をたどる",
    [
      m`上は $F(x)=-\cos x$、下は $f(x)=\sin x$。角は弧度法です。`,
      m`$0$ から $\pi$ へ進むと、上の傾きは $0$ から増え、再び $0$ へ戻ります。各点の傾きが下の高さに一致します。`,
    ],
    (x) => -Math.cos(x),
    Math.sin,
    [0, Math.PI],
    [-1.35, 1.35],
    [-0.1, 1.25],
    [0, Math.PI],
  ),
  "m3-exponential-integrals": primitive(
    "元の高さがそのまま傾きになる曲線",
    [
      m`上に原始関数の候補 $F=e^x$、下に被積分関数 $f=e^x$ を置きます。`,
      m`どの入力でも上の接線の傾きと下の高さが一致します。$\int e^x\,dx=e^x+C$ です。`,
    ],
    exp,
    exp,
    [-0.6, 1.2],
    [0, 3.9],
    [0, 3.9],
    [-0.4, 1],
  ),
  "m3-linear-inner-integrals": changeVariable(
    "内側で幅が何倍になるか測る",
    [
      m`$u=2x+1$ とすると、$x=0$ は $u=1$ に移ります。上の幅を下へ写します。`,
      m`$x$ の幅 $1$ が $u$ の幅 $2$ に移ります。$du=2\,dx$ なので、$dx$ を置き換える係数は $\frac12$ です。`,
    ],
    [0, 1],
    (x) => 2 * x + 1,
    [-0.2, 2.6],
    [-0.2, 3.4],
    "u",
  ),
  "m3-reverse-chain-integrals": changeVariable(
    "中身の変化と、その微分をそろえる",
    [
      m`$u=x^2$ と置き、$x=1$ から右の短い区間を $u$ の目盛りに写します。`,
      m`横幅を $0$ に近づけると、二つの増分の比 $\dfrac{\Delta u}{\Delta x}$ は $2x$ に近づきます。$2xe^{x^2}\,dx$ にある $2x\,dx$ が、そのまま $du$ になります。`,
    ],
    [1, 2],
    square,
    [0, 3],
    [0, 4.8],
    "u",
    true,
  ),
  "m3-log-derivative-integrals": primitive(
    "分母の対数を取り、傾きを確かめる",
    [
      m`上に $F(x)=\log(x^2+1)$、下に $f(x)=\frac{2x}{x^2+1}$ を描きます。`,
      m`左右へ動くと上の傾きの符号と下の高さの符号がそろいます。分母は常に正で、$F'=f$ です。`,
    ],
    (x) => Math.log1p(x * x),
    (x) => (2 * x) / (x * x + 1),
    [-2, 2],
    [-0.1, 1.9],
    [-1.25, 1.25],
    [-1.6, 1.6],
  ),
  "m3-algebra-before-integrals": pieces(),
  "m3-partial-fractions": graph(
    "二つの逆数の差を縦の長さにする",
    [
      m`$x>0$ で青緑の $y=\frac1x$ と灰色の $y=\frac1{x+1}$ の高さを同じ入力で比べます。`,
      m`茶色の線分の長さは $\frac1x-\frac1{x+1}=\frac1{x(x+1)}$。通分で一致を確かめれば、二つの逆数に分けて積分できます。`,
    ],
    [0, 3.5, -0.15, 2.1],
    (d, t) => {
      const x = mix(0.58, 2.7, t);
      return (
        <>
          {d.curve((x) => 1 / x, [0.48, 3.5])}
          {d.curve((x) => 1 / (x + 1), [0.48, 3.5], slate)}
          {d.line(x, 1 / (x + 1), x, 1 / x, gold)}
          {d.dot(x, 1 / x, ink)}
          {d.dot(x, 1 / (x + 1))}
        </>
      );
    },
    { xs: [1, 2, 3], ys: [1, 2] },
  ),
  "m3-trig-transform-integrals": graph(
    "二乗の波を、倍角の波に重ねる",
    [
      m`青緑は $\sin^2 x$。茶色の $-\frac12\cos 2x$ は同じ周期で、中央の高さが $0$ です。`,
      m`茶色の波を $\frac12$ 持ち上げると重なります。$\sin^2x=\frac12-\frac12\cos2x$ なら項ごとに積分できます。`,
    ],
    [-0.2, 4.85, -0.8, 1.5],
    (d, t) => (
      <>
        {d.curve((x) => Math.sin(x) ** 2, [0, 4.8])}
        {d.curve((x) => (t - Math.cos(2 * x)) / 2, [0, 4.8], gold)}
      </>
    ),
    { xs: [0], ys: [1] },
  ),
  "m3-substitution-integrals": changeVariable(
    "入力を置き換えると幅も変わる",
    [
      m`$u=x^2+1$ のもとで、$x$ の区間と、その両端に対応する $u$ の区間を見ます。`,
      m`幅を縮めると $\frac{\Delta u}{\Delta x}$ は $2x$ に近づきます。$x\sqrt{x^2+1}\,dx$ の $x\,dx$ が $\frac12du$ になります。`,
    ],
    [1, 2],
    (x) => x * x + 1,
    [0, 3],
    [0, 5.7],
    "u",
    true,
  ),
  "m3-radical-substitution": changeVariable(
    "平方根の目盛りに幅を写す",
    [
      m`$t=\sqrt{x}$（$x>0$）。$x=1$ から $4$ までの区間を、$t$ の目盛りへ写します。`,
      m`$x=4$ は $t=2$。逆に $x=t^2$ なので、$dx=2t\,dt$ です。根号と微小量を同じ変数で扱えます。`,
    ],
    [1, 4],
    root,
    [0, 4.6],
    [0, 4.6],
    "t",
  ),
  "m3-trig-substitution": variableCircle(),
  "m3-parts-introduction": byParts(false),
  "m3-parts-log-trig": byParts(true),
  "m3-choose-integral": changeVariable(
    "内側の向きと倍率を読み取る",
    [
      m`$xe^{1-x^2}$ の内側 $u=1-x^2$ を見ます。$x>0$ で上の点を右へ動かします。`,
      m`下の点は左へ動きます。$du=-2x\,dx$ より、$x\,dx$ は $-\frac12du$。符号もこの向きに対応します。`,
    ],
    [0, 1],
    (x) => 1 - x * x,
    [-0.3, 1.6],
    [-0.3, 1.6],
    "u",
  ),
  "m3-indefinite-integrals-check": primitive(
    "求めた原始関数の傾きで係数を確かめる",
    [
      m`上は $F(x)=\frac12\log(1+x^2)$、下は $f(x)=\frac{x}{1+x^2}$。上の傾きを下の高さと比べます。`,
      m`$x=1$ ではどちらも $\frac12$。すべての $x$ で $F'=f$ となることは、合成関数の微分で確かめられます。`,
    ],
    (x) => Math.log1p(x * x) / 2,
    (x) => x / (1 + x * x),
    [-1.6, 1.6],
    [-0.1, 0.8],
    [-0.7, 0.7],
    [-1, 1],
  ),
  "m3-definite-meaning": endpointDifference(),
  "m3-endpoint-evaluation": graph(
    "下端の高さから上端の高さまでを測る",
    [
      m`$\int_0^2 2x\,dx$ を、原始関数 $F(x)=x^2-1$ で求めます。出発点の高さは $F(0)=-1$ です。`,
      m`到着点の高さは $F(2)=3$。縦の変化は $3-(-1)=4$ で、下端の値全体を引きます。`,
    ],
    [-0.4, 2.65, -1.7, 4.4],
    (d, t) => {
      const x = 2 * t,
        f = (v: number) => v * v - 1;
      return (
        <>
          {d.curve(f, [0, 2.3])}
          {d.line(0, -1, 2.35, -1, slate, true)}
          {d.line(x, f(x), 2.35, f(x), slate, true)}
          {d.line(2.35, -1, 2.35, f(x), gold)}
          {d.dot(x, f(x))}
        </>
      );
    },
    { xs: [0, 1, 2], ys: [-1, 3] },
  ),
  "m3-integral-properties": graph(
    "隣り合う区間の面積をつなぐ",
    [
      m`$f(x)=x+1$ の下で、先に $0$ から $1$ までを青緑で測ります。`,
      m`$1$ から $2$ までを足すと、$0$ から $2$ までをちょうど覆います。隣り合う区間の積分を足せる理由です。`,
    ],
    [-0.25, 2.45, -0.35, 3.75],
    (d, t) => (
      <>
        {d.area((x) => x + 1, zero, 0, 1)}
        {d.area((x) => x + 1, zero, 1, 1 + t, gold)}
        {d.curve((x) => x + 1, [0, 2.2])}
        {d.line(1 + t, 0, 1 + t, 2 + t, gold)}
      </>
    ),
    { xs: [0, 1, 2], ys: [1, 3] },
  ),
  "m3-dummy-variable": graph(
    "積分の中で動く位置をたどる",
    [
      m`$\int_0^1 t^2\,dt$ では、$t$ が $0$ から $1$ まで動きます。`,
      m`同じ帯を $x$ と呼んでも、動く範囲と各点の高さは同じです。$\int_0^1 t^2\,dt=\int_0^1 x^2\,dx$。`,
    ],
    [-0.16, 1.24, -0.18, 1.45],
    (d, t) => (
      <>
        {d.area(square, zero, 0, t)}
        {d.curve(square, [0, 1.1])}
        {d.line(t, 0, t, t * t, gold)}
        {d.dot(t, t * t)}
      </>
    ),
    { xs: [0, 1], ys: [1], xLabel: "t" },
  ),
  "m3-definite-substitution": changeVariable(
    "新しい目盛りに両端を移す",
    [
      m`$u=x^2$。上の $x$ の区間を $0$ から $2$ まで伸ばします。`,
      m`$x=0,2$ に対応する下の端は $u=0,4$。積分を $du$ で書いたら、この新しい区間を使います。`,
    ],
    [0, 2],
    square,
    [-0.5, 4.6],
    [-0.5, 4.6],
    "u",
  ),
  "m3-definite-parts": byParts(false, true),
  "m3-integral-symmetry": graph(
    "反対側の帯と組にする",
    [
      m`$y=x^3$ を $[-1,1]$ で積分します。同じ幅の二本の帯を原点の左右に置きます。`,
      m`左右の帯は高さの絶対値が等しく、符号が逆です。区間全体で組にできるので奇関数の積分は $0$ です。`,
    ],
    [-1.3, 1.3, -1.28, 1.28],
    (d, t) => {
      const edge = mix(0.15, 1, t),
        cube = (x: number) => x ** 3;
      return (
        <>
          {d.area(cube, zero, -edge, 0, gold)}
          {d.area(cube, zero, 0, edge, ink)}
          {d.curve(cube, [-1.07, 1.07])}
          {d.line(edge, 0, edge, cube(edge), ink)}
          {d.line(-edge, 0, -edge, cube(-edge), gold)}
        </>
      );
    },
    { xs: [-1, 0, 1], ys: [-1, 1] },
  ),
  "m3-integral-function": "existing",
  "m3-moving-endpoints": graph(
    "上端の増加と下端の減少を別々に測る",
    [
      m`$F(x)=\int_x^{2x}t\,dt$。$x=1$ のとき $t$ の区間は $[1,2]$ です。`,
      m`$x$ を右へ動かすと、上端には下端の2倍の幅が加わり、下端では帯が失われます。$F'(x)=2(2x)-x=3x$ です。`,
    ],
    [-0.2, 3.3, -0.3, 3.75],
    (d, t) => {
      const x = 1 + 0.45 * t,
        f = (s: number) => s;
      return (
        <>
          {d.area(f, zero, x, 2, slate)}
          {d.area(f, zero, 1, x, gold)}
          {d.area(f, zero, 2, 2 * x, ink)}
          {d.line(2, 0, 2, 2, slate, true)}
          {d.curve(f, [0, 3.2])}
          {d.line(x, 0, x, x, gold)}
          {d.line(2 * x, 0, 2 * x, 2 * x, ink)}
          <MathLabel x={d.X(x) - 14} y={d.Y(0) - 18} tex="x" width={24} />
          <MathLabel x={d.X(2 * x) + 16} y={d.Y(0) - 18} tex="2x" width={34} />
        </>
      );
    },
    { xs: [0, 1, 2, 3], ys: [1, 3], xLabel: "t" },
  ),
  "m3-riemann-sums": "existing",
  "m3-integral-bounds": graph(
    "各帯の高さを上下からはさむ",
    [
      m`$0\le x\le1$ で $\frac12\le\frac1{1+x^2}\le1$。縦の帯が二つの高さの間に入ります。`,
      m`区間全体の帯を足しても大小は保たれます。横幅は $1$ なので、積分値も $\frac12$ と $1$ の間です。`,
    ],
    [-0.14, 1.2, -0.2, 1.33],
    (d, t) => {
      const f = (x: number) => 1 / (1 + x * x);
      return (
        <>
          {d.area(() => 1, zero, 0, t, slate)}
          {d.area(f, zero, 0, t, ink)}
          {d.line(0, 1, 1, 1, slate, true)}
          {d.line(0, 0.5, 1, 0.5, slate, true)}
          {d.curve(f, [0, 1])}
          {d.line(t, 0, t, f(t), gold)}
        </>
      );
    },
    { xs: [0, 1], ys: [0.5, 1] },
  ),
  "m3-definite-integrals-check": changeVariable(
    "置換した幅と端点を一緒に確かめる",
    [
      m`$\int_0^1 e^{2x}\,dx$ で $u=2x$ と置き、対応する区間を伸ばします。`,
      m`$x$ の幅 $1$ は $u$ の幅 $2$ に移ります。端は $0,2$、$dx=\frac12du$。この両方を積分に反映します。`,
    ],
    [0, 1],
    (x) => 2 * x,
    [-0.25, 2.5],
    [-0.25, 2.5],
    "u",
  ),
};
