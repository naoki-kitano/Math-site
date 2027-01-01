import type { OperationMap } from "../../lib/lesson-operation";
import {
  MathLabel,
  Picture,
  clamp,
  gold,
  graph,
  ink,
  m,
  mix,
  slate,
  tangent,
  type Scene,
  type Rule,
  type Window,
} from "./plot";

const parabola = (x: number) => x * x,
  twice = (x: number) => 2 * x;
const exp = Math.exp,
  log = Math.log,
  root = Math.sqrt;
const hill = (x: number) => x * exp(-x),
  hillSlope = (x: number) => (1 - x) * exp(-x);
const hillWindow: Window = [-0.22, 3.65, -0.15, 0.6];

function normalTurn(): Scene & {duration: number} {
  const title = "接点を中心に直角に回す";
  const frames = [
    m`接点 $P$ から、右に $2$、上に $3$ 進むとします。接線の傾きは $\dfrac32$ です。`,
    m`反時計回りに $90^\circ$ 回すと、上に $2$、左に $3$。法線の傾きは $\dfrac{2}{-3}=-\dfrac23$ です。`,
  ];
  // A rigid turn keeps both lengths. In SVG the vertical coordinate increases
  // downwards, so the turn from (2,3) to (-3,2) has a negative angle.
  const u = 12 / Math.sqrt(13);
  return {
    title, frames, duration: 1300,
    draw: (position) => {
      const t = clamp(position);
      const start = t === 0, finish = t === 1;
      return (
        <Picture label={start ? "接線上で右に2、上に3" : finish ? "法線上で上に2、左に3" : title}>
          <g transform="translate(151 124)">
            <line x1="-30" y1="45" x2="72" y2="-108" stroke={slate} strokeWidth="2"/>
            {finish && <g data-normal-perpendicular="">
              <line x1="45" y1="30" x2="-108" y2="-72" stroke={slate} strokeWidth="2"/>
              <path d={`M${2*u} ${-3*u} l${3*u} ${2*u} l${-2*u} ${3*u}`}
                stroke={slate} strokeWidth="1.5" fill="none"/>
            </g>}
            <g data-normal-turn="" transform={`rotate(${-90*t})`}>
              <path d="M0 0 H60 V-90 Z" fill={ink} fillOpacity=".07"/>
              <line x2="60" y2="-90" stroke={slate} strokeWidth="2.5"/>
              <g fill={ink}>
                <path d="M0 0 H51" stroke={ink} strokeWidth="3"/>
                <path d="M60 0 L49 -5 V5 Z"/>
              </g>
              <g fill={gold}>
                <path d="M60 -3 V-81" stroke={gold} strokeWidth="3"/>
                <path d="M60 -90 L55 -79 H65 Z"/>
              </g>
            </g>
            <circle r="4" fill={slate} stroke="white" strokeWidth="1.3"/>
          </g>
          <MathLabel x={152} y={146} tex="P" width={22} size={16}/>
          <text x="252" y="28" textAnchor="middle" fontSize="16" fill={slate}>接線</text>
          {finish && <text x="31" y="40" textAnchor="middle" fontSize="16" fill={slate}>法線</text>}
          {(start || finish) && <>
            <MathLabel x={start ? 182 : 131} y={start ? 140 : 85}
              tex={m`{\color{${ink}}+2}`} width={36} size={16}/>
            <MathLabel x={start ? 232 : 106} y={start ? 80 : 45}
              tex={m`{\color{${gold}}${start ? "+3" : "-3"}}`} width={36} size={16}/>
          </>}
        </Picture>
      );
    },
  };
}

function inverseTangent(): Scene & {duration: number} {
  const title = "接線の横と縦を入れ替える";
  // The triangle is on the tangent y=4x-4, not a secant of the parabola.
  // A fold on y=x fixes the midpoint of (x,y) and its reflection. Both
  // axes must have the same scale for the exchanged lengths to be legible.
  const scale = 27, X = (x: number) => 26 + scale * x, Y = (y: number) => 155 - scale * y;
  const curve = (inverse: boolean) => Array.from({length:81},(_,i) => {
    const x = 0.02 + (Math.sqrt(5) - 0.02) * i / 80;
    return inverse ? `${X(x*x)},${Y(x)}` : `${X(x)},${Y(x*x)}`;
  }).join(" ");
  const square = curve(false), inverse = curve(true);
  return {
    title,
    frames: [
      m`$f(x)=x^2$（$x>0$）の点 $(2,4)$ で接線を引きます。接線上で右に $1$ 進むと、上に $4$ 進みます。`,
      m`直線 $y=x$ で折り返すと、逆関数 $g$ の点 $(4,2)$ に移ります。横と縦が入れ替わり、傾きは $\frac14$ です。`,
    ],
    duration: 1300,
    draw: (t) => {
      const phase = (1-Math.cos(Math.PI*t))/2;
      const fold = (x:number,y:number) => ({
        x: X(mix(x,y,phase)), y: Y(mix(y,x,phase)),
      });
      const p=fold(2,4), a=fold(1.125,.5), b=fold(2.125,.5), c=fold(2.125,4.5);
      const labels=clamp(1-6*Math.min(t,1-t));
      const dx=251+17*Math.sin(Math.PI*t), dy=251-17*Math.sin(Math.PI*t);
      const xLabel=202;
      return (
        <Picture label={title}>
          <path d="M10 155H173 M26 165V8" fill="none" stroke="#9bafbe" />
          <path d="M26 155L161 20" fill="none" stroke={slate} strokeDasharray="4 4"/>
          <MathLabel tex="x" x={174} y={164} width={24} />
          <MathLabel tex="y" x={36} y={12} width={24} />
          {[2,4].map(k=><g key={k}>
            <MathLabel tex={String(k)} x={X(k)} y={167} width={22} />
            <MathLabel tex={String(k)} x={12} y={Y(k)} width={22} />
          </g>)}
          <polyline points={square} stroke={slate} opacity={1-.72*phase} fill="none" strokeWidth="2"/>
          <polyline points={inverse} stroke={slate} opacity={.28+.72*phase} fill="none" strokeWidth="2"/>
          <path d={`M${p.x} 155V${p.y}H26`} fill="none" stroke="#9bafbe" strokeDasharray="2 3" opacity={labels}/>
          <polygon points={`${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}`} fill={ink} opacity=".09"/>
          <line x1={a.x} y1={a.y} x2={c.x} y2={c.y} stroke="#102948" strokeWidth="2"/>
          <line data-tangent-length="1" x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={ink} strokeWidth="4"/>
          <line data-tangent-length="4" x1={b.x} y1={b.y} x2={c.x} y2={c.y} stroke={gold} strokeWidth="4"/>
          <circle cx={p.x} cy={p.y} r="4.2" fill="#102948" stroke="white" strokeWidth="1.3"/>
          <g opacity={labels}>
            <MathLabel x={236} y={21} tex={t<.5?"f(2)=4":"g(4)=2"} width={136} size={17}/>
            <MathLabel x={xLabel} y={59} tex={m`\Delta x=`} width={68} size={17} />
            <MathLabel x={xLabel} y={94} tex={m`\Delta y=`} width={68} size={17} />
            <MathLabel x={242} y={140} width={148} size={19}
              tex={t<.5
                ? m`f'(2)=\frac{\color{${gold}}4}{\color{${ink}}1}`
                : m`g'(4)=\frac{\color{${ink}}1}{\color{${gold}}4}`} />
          </g>
          <g style={{color:ink}}>
            <MathLabel x={dx} y={mix(59,94,phase)} tex="1" size={17} width={28}/>
          </g>
          <g style={{color:gold}}>
            <MathLabel x={dy} y={mix(94,59,phase)} tex="4" size={17} width={28}/>
          </g>
        </Picture>
      );
    },
  };
}

function strips(power: boolean): Scene {
  const title = power ? "正方形が広がるときの面積" : "積が増える二つの方向";
  const frames = power
    ? [
        m`一辺 $x$ を $h$ だけ伸ばすと、もとの正方形の外に二つの帯と小さな正方形ができます。`,
        m`帯はそれぞれ $xh$、角は $h^2$。面積の増加を $h$ で割ると $2x+h$、$h\to0$ で $2x$ です。`,
      ]
    : [
        m`横 $u$、縦 $v$ の長方形で、横も縦も少し伸ばします。もとの面積は $uv$ です。`,
        m`横の増加で $v\,\Delta u$、縦の増加で $u\,\Delta v$ の帯ができます。角の面積 $\Delta u\,\Delta v$ は両方の増分の積です。`,
        m`二辺が $x$ の微分可能な関数なら、$\Delta x$ で割って極限を取ると角の寄与は $0$。二つの帯から $u'v+uv'$ が残ります。`,
      ];
  return {
    title,
    frames,
    draw: (t) => {
      const progress = power ? 1 - t : t < 1 ? t : 2 - t;
      const dw = power ? mix(4, 35, progress) : mix(3, 45, progress),
        dh = power ? dw : mix(2, 25, progress);
      const left = 73,
        baseline = 151,
        w = power ? 91 : 125,
        h = power ? 91 : 68;
      return (
        <Picture label={title}>
          <rect
            x={left}
            y={baseline - h}
            width={w}
            height={h}
            fill="#eaf1f4"
            stroke={slate}
          />
          <rect
            x={left + w}
            y={baseline - h}
            width={dw}
            height={h}
            fill={ink}
            opacity=".66"
          />
          <rect
            x={left}
            y={baseline - h - dh}
            width={w}
            height={dh}
            fill={gold}
            opacity=".65"
          />
          <rect
            x={left + w}
            y={baseline - h - dh}
            width={dw}
            height={dh}
            fill="none"
            stroke={slate}
            strokeDasharray="3 2"
          />
          <MathLabel x={left + w + dw / 2} y={baseline + 14} tex={power ? "h" : m`\Delta u`} width={46} />
          <MathLabel x={left + w + dw + 30} y={baseline - h - dh / 2} tex={power ? "h" : m`\Delta v`} width={48} />
          <MathLabel
            x={left + w / 2}
            y={baseline + 14}
            tex={power ? "x" : "u"}
          />
          <MathLabel
            x={left - 20}
            y={baseline - h / 2}
            tex={power ? "x" : "v"}
          />
        </Picture>
      );
    },
  };
}
function rates(exponential: boolean): Scene {
  const title = exponential
    ? "内側の幅と、指数関数での増加"
    : "一つの増分が二つの関数を通る";
  const frames = exponential
    ? [
        m`$u=x^2$、$y=e^u$。$x=1$ の近くで入力の増分を追います。最上段を同じ長さにそろえて比を比べます。`,
        m`入力の幅は内側で約 $2$ 倍、外側でさらに約 $e$ 倍。$x=1$ での変化率は $2e$ です。`,
      ]
    : [
        m`$u=2x+1$、$y=u^3$。$x=0$ から少し増やすと、$u$ の増分は $x$ の増分の $2$ 倍です。最上段を同じ長さにそろえます。`,
        m`幅を縮めると、$u=1$ の近くで $y$ の増分は $u$ の増分の約 $3$ 倍。二つを通る変化率は $3\times2=6$ です。`,
      ];
  return {
    title,
    frames,
    draw: (t) => {
      const h = mix(0.13, 0.016, t);
      const du = exponential ? (1 + h) ** 2 - 1 : 2 * h,
        dy = exponential ? Math.E * Math.expm1(du) : (1 + du) ** 3 - 1;
      return (
        <Picture label={title}>
          {[h, du, dy].map((v, i) => (
            <g key={i}>
              <MathLabel
                x={42}
                y={41 + 46 * i}
                tex={["\\Delta x", "\\Delta u", "\\Delta y"][i]}
                width={60}
              />
              <line
                x1="84"
                y1={41 + 46 * i}
                x2={84 + (24 * v) / h}
                y2={41 + 46 * i}
                stroke={i === 2 ? gold : ink}
                strokeWidth="9"
                strokeLinecap="butt"
              />
              <path
                d={`M84 ${31 + 46 * i}v20 M${84 + (24 * v) / h} ${31 + 46 * i}v20`}
                stroke={slate}
              />
            </g>
          ))}
        </Picture>
      );
    },
  };
}
function secant(
  title: string,
  frames: string[],
  w: Window,
  f: Rule,
  x: number,
  start: number,
  finish: number,
  range: readonly [number, number],
): Scene {
  return graph(
    title,
    frames,
    w,
    (d, t) => {
      const h = mix(start, finish, t),
        s = (f(x + h) - f(x)) / h;
      return (
        <>
          {d.curve(f, range)}
          {d.line(
            w[0],
            f(x) + (w[0] - x) * s,
            w[1],
            f(x) + (w[1] - x) * s,
            gold,
          )}
          {d.line(x, f(x), x + h, f(x), slate, true)}
          {d.line(x + h, f(x), x + h, f(x + h), slate, true)}
          {d.dot(x, f(x), ink)}
          {d.dot(x + h, f(x + h))}
          <MathLabel x={d.X(x + h / 2)} y={d.Y(f(x)) + 18} tex="h" width={24} />
        </>
      );
    },
    { xs: [x, x + start], ys: [f(x)] },
  );
}
function signOfSlope(): Scene {
  const title = "角の左右で傾きを比べる";
  return graph(
    title,
    [
      m`$y=|x|$ の原点と、左右の枝の点を結びます。`,
      m`左右から点を近づけても、左の傾きは $-1$、右の傾きは $1$。原点で一つの微分係数は定まりません。`,
    ],
    [-2.1, 2.1, -0.45, 2.1],
    (d, t) => {
      const h = mix(1.65, 0.12, t);
      return (
        <>
          {d.path(
            [
              [-2, 2],
              [0, 0],
              [2, 2],
            ],
            slate,
          )}
          {d.line(-h, h, 0, 0, ink)}
          {d.line(0, 0, h, h, gold)}
          {d.dot(-h, h, ink)}
          {d.dot(h, h)}
          {d.dot(0, 0, slate)}
        </>
      );
    },
    { xs: [-1, 0, 1], ys: [1] },
  );
}
function nestedProduct(): Scene {
  const title = "積の二辺のうち、どちらに合成があるか";
  const frames = [
    m`$y=x\sin(x^2)$ を、横 $x$、縦 $\sin(x^2)$ の長方形で見ます。図では二辺が正の $x=0.6$ 付近を扱います。`,
    m`横の変化と縦の変化が別々の帯を作ります。縦には $x^2$ が入るので、こちらだけは連鎖律も使います。`,
    m`幅を縮めて得る横の変化による項は $\sin(x^2)$、縦の変化による項は $x\cos(x^2)\cdot2x$。二つを足して微分します。`,
  ];
  return {
    title,
    frames,
    draw: (t) => {
      const x = 0.6 + 0.28 * clamp(t) - 0.24 * clamp(t - 1),
        base = 0.6,
        h = 105 * Math.sin(x * x),
        old = 105 * Math.sin(base * base),
        w = 195 * x,
        oldW = 195 * base;
      return (
        <Picture label={title}>
          <rect
            x="90"
            y={138 - old}
            width={oldW}
            height={old}
            stroke={slate}
            fill="#e5eeef"
          />
          <rect
            x={90 + oldW}
            y={138 - old}
            width={w - oldW}
            height={old}
            fill={ink}
            opacity=".7"
          />
          <rect
            x="90"
            y={138 - h}
            width={oldW}
            height={h - old}
            fill={gold}
            opacity=".7"
          />
          <rect
            x={90 + oldW}
            y={138 - h}
            width={w - oldW}
            height={h - old}
            stroke={slate}
            fill="none"
            strokeDasharray="3 3"
          />
          <MathLabel x={90 + w / 2} y={155} tex="x" />
          <MathLabel x={48} y={138 - h / 2} tex={m`\sin(x^2)`} width={73} />
        </Picture>
      );
    },
  };
}
function productSlope(check: boolean): Scene {
  // Differentiating a product can be read as adding the contributions from the two changing factors.
  const title = check
    ? "積が変わる二つの分を測る"
    : "二つの関数の積を、面積で読む";
  if (!check) return strips(false);
  return graph(
    title,
    [
      m`$y=x\log x$ の点 $(1,0)$ 近くを見ます。$x=1$ では $\log 1=0$ です。`,
      m`接線の傾きは $\log 1+1=1$。積の微分のうち、ここでは対数が変わる側だけが寄与します。`,
    ],
    [-0.2, 2.35, -0.7, 2],
    (d, t) => {
      const f = (x: number) => x * log(x),
        h = mix(0.9, 0.035, t),
        s = f(1 + h) / h;
      return (
        <>
          {d.curve(f, [0.04, 2.35])}
          {d.line(-0.2, -1.2 * s, 2.35, 1.35 * s, gold)}
          {d.dot(1, 0, ink)}
          {d.dot(1 + h, f(1 + h))}
        </>
      );
    },
    { xs: [0, 1, 2], ys: [1] },
  );
}

export const derivativeOperations: OperationMap = {
  "m3-derivative-meaning": "existing",
  "m3-derivative-definition": secant(
    "差商を作り、横の差を縮める",
    [
      m`$f(x)=x^2-3x$ で $x=2$ を固定します。弦の横幅は $h$、縦の差は $f(2+h)-f(2)$ です。`,
      m`弦の傾きは $1+h$。$h\ne0$ のまま $0$ に近づけると、接線の傾き $1$ が得られます。`,
    ],
    [-0.15, 3.5, -2.8, 2],
    (x) => x * x - 3 * x,
    2,
    1,
    0.045,
    [0, 3.5],
  ),
  "m3-differentiability": signOfSlope(),
  "m3-power-derivatives": strips(true),
  "m3-trigonometric-derivatives": tangent(
    "余弦の山から接線を動かす",
    [
      m`弧度法で $y=\cos x$ を考えます。$x=0$ で接線は水平です。`,
      m`$x=\frac\pi2$ へ動くと、接線は右下がりになり傾きは $-1$。余弦の微分 $-\sin x$ の負号に対応します。`,
    ],
    [-0.4, 3.45, -1.45, 1.65],
    Math.cos,
    (x) => -Math.sin(x),
    [-0.4, 3.45],
    0,
    Math.PI / 2,
    { xs: [0], ys: [-1, 1] },
  ),
  "m3-exponential-log-derivatives": tangent(
    "指数関数の高さと傾きを比べる",
    [
      m`$y=e^x$ で $x=0$ の高さは $1$、その点の傾きも $1$ です。`,
      m`$x=1$ に移ると高さと傾きがともに $e$ になります。$e^x$ の導関数は $e^x$ です。`,
    ],
    [-1.25, 1.55, -0.45, 4.15],
    exp,
    exp,
    [-1.25, 1.55],
    0,
    1,
    { xs: [0, 1], ys: [1, Math.E] },
  ),
  "m3-product-derivative": productSlope(false),
  "m3-quotient-derivative": {
    title: "分母を広げると商の高さが下がる",
    frames: [
      m`$y=\dfrac6x$（$x>0$）を、横 $x$、高さ $y$、面積 $6$ の長方形で表します。`,
      m`横を広げたまま面積を保つには、高さを下げます。$xy=6$ を微分した $y+xy'=0$ に、この減少が表れます。`,
    ],
    draw: (t) => {
      const width = mix(96, 180, t),
        height = 8208 / width;
      return (
        <Picture label="面積を保つ長方形">
          <rect
            x="52"
            y={139 - height}
            width={width}
            height={height}
            fill="#deeeeb"
            stroke={ink}
            strokeWidth="2"
          />
          <MathLabel x={52 + width / 2} y={139 - height / 2} tex="6" />
          <MathLabel x={52 + width / 2} y={157} tex="x" />
          <MathLabel x={37} y={139 - height / 2} tex="y" width={25} />
        </Picture>
      );
    },
  },
  "m3-chain-rule": rates(false),
  "m3-chain-rule-functions": rates(true),
  "m3-simplify-before-derivative": graph(
    "式を短くしても、穴を残す",
    [
      m`$\dfrac{x^2-1}{x-1}=x+1$ は $x\ne1$ で成り立ちます。白丸は関数が定義されない点です。`,
      m`左からも右からも直線の傾きは $1$。白丸の点には接線を求めるもとの関数値がなく、導関数の定義域からも除きます。`,
    ],
    [-0.45, 3, -0.5, 4.5],
    (d, t) => {
      // The two points approach the hole but are never placed at the excluded input.
      const h = mix(1, 0.12, t);
      return (
        <>
          {d.curve((x) => x + 1)}
          {d.dot(1, 2, ink, true)}
          {d.dot(1 - h, 2 - h)}
          {d.dot(1 + h, 2 + h)}
        </>
      );
    },
    { xs: [0, 1, 2], ys: [2] },
  ),
  "m3-logarithmic-differentiation": graph(
    "同じ入力で値と対数の値を比べる",
    [
      m`$y=x^x$（$x>0$）を青緑、$\log y=x\log x$ を茶色で示します。`,
      m`高さに対数を取ると、変化する指数 $x$ が積の因子へ移ります。$\log y$ の傾き $\frac{y'}y$ から $y'$ を戻せます。`,
    ],
    [-0.1, 2.1, -0.6, 4.6],
    (d, t) => {
      const f = (x: number) => x ** x,
        g = (x: number) => x * log(x),
        x = mix(0.6, 2, t);
      return (
        <>
          {d.curve(f, [0.06, 2.1])}
          {d.curve(g, [0.06, 2.1], gold)}
          {d.line(x, g(x), x, f(x), slate, true)}
          {d.dot(x, f(x), ink)}
          {d.dot(x, g(x))}
        </>
      );
    },
    { xs: [1, 2], ys: [1, 4] },
  ),
  "m3-implicit-derivative": tangent(
    "円の上で動ける向きは一つ",
    [
      m`$x^2+y^2=1$ の上半分をたどります。点を少し右へ動かすと、円の上に留まるため高さも変わります。`,
      m`$(\frac35,\frac45)$ では $2x+2yy'=0$ より接線の傾きは $-\frac34$。半径と接線の向きは直交します。`,
    ],
    [-1.05, 1.1, -0.35, 1.35],
    (x) => root(Math.max(0, 1 - x * x)),
    (x) => -x / root(1 - x * x),
    [-1, 1],
    0,
    0.6,
    { xs: [0, 1], ys: [1], equal: true },
    (d, x) => d.line(0, 0, x, root(1 - x * x), slate, true),
  ),
  "m3-inverse-derivative": inverseTangent(),
  "m3-parametric-derivative": graph(
    "一つの時刻から横と縦の変化を測る",
    [
      m`$x=t^2,\ y=t^3$ の $t=1$ で少し時間を進め、横と縦の増分を取ります。`,
      m`時間幅を縮めると、縦と横の比は $\dfrac{dy}{dt}\div\dfrac{dx}{dt}=\dfrac32$ に近づきます。ここで $\dfrac{dx}{dt}=2\ne0$ です。`,
    ],
    [-0.15, 2.75, -0.2, 4.5],
    (d, t) => {
      const u = 1 + mix(0.55, 0.055, t),
        x = u * u,
        y = u ** 3;
      return (
        <>
          {d.curve((x) => x ** 1.5, [0, 2.75])}
          {d.line(1, 1, x, 1, ink, true)}
          {d.line(x, 1, x, y, gold)}
          <MathLabel x={d.X((1 + x) / 2)} y={d.Y(1) + 18} tex={m`\Delta x`} width={50} />
          <MathLabel x={d.X(x)+19} y={d.Y((1+y)/2)} tex={m`\Delta y`} width={50} />
          {d.line(1, 1, x, y, slate)}
          {d.dot(1, 1, ink)}
          {d.dot(x, y)}
        </>
      );
    },
    { xs: [0, 1, 2], ys: [1, 3] },
  ),
  "m3-second-derivative": tangent(
    "導関数のグラフで、もう一度傾きを測る",
    [
      m`$f(x)=x^3-2x$ の導関数は $f'(x)=3x^2-2$。図はこの導関数のグラフです。`,
      m`この上で接線を動かすと、傾きは $6x$。$x=1$ では $f''(1)=6$ です。`,
    ],
    [-1.6, 1.6, -2.7, 5.9],
    (x) => 3 * x * x - 2,
    (x) => 6 * x,
    [-1.6, 1.6],
    -1,
    1,
    { xs: [-1, 0, 1], ys: [-2, 1], yLabel: "f'", yLabelOffset: 4 },
  ),
  "m3-choose-derivative": nestedProduct(),
  "m3-derivatives-check": productSlope(true),
  "m3-tangent-at-point": tangent(
    "接点から同じ傾きで直線を引く",
    [
      m`$y=\log x$ 上の点と、そこでの接線を一緒に動かします。`,
      m`$x=1$ の接点は $(1,0)$、傾きは $1$。この二つが定まると、接線は $y=x-1$ に決まります。`,
    ],
    [-0.25, 3.25, -1.8, 1.9],
    log,
    (x) => 1 / x,
    [0.14, 3.25],
    2.4,
    1,
    { xs: [0, 1, 2], ys: [-1, 1] },
  ),
  "m3-normal-line": normalTurn(),
  "m3-unknown-contact": graph(
    "接点を動かし、指定の点を通す",
    [
      m`点 $(0,-1)$ を固定し、$y=x^2$ の接点を動かします。接点が $(t,t^2)$ なら接線は $y=2tx-t^2$ です。`,
      m`$t=-1$ で接線が指定点を通ります。この直線を破線で残します。`,
      m`$t=1$ でも指定点を通ります。$x=0$ での高さが $-t^2=-1$ になるのは、この二つのときだけです。`,
    ],
    [-1.55, 1.65, -1.6, 2.65],
    (d, t) => {
      const x = t < 1 ? mix(-0.35, -1, t) : mix(-1, 1, t - 1);
      const at = (a: number, color: string, dash = false) =>
        d.line(-1.55, -3.1 * a - a * a, 1.65, 3.3 * a - a * a, color, dash);
      return (
        <>
          {d.curve(parabola)}
          {t >= 1 && at(-1, slate, true)}
          {at(x, gold)}
          {d.dot(0, -1, slate)}
          {d.dot(x, x * x)}
        </>
      );
    },
    { xs: [-1, 0, 1], ys: [-1, 1] },
  ),
  "m3-linear-approximation": graph(
    "曲線の近くで接線の高さを使う",
    [
      m`青緑の $y=\sqrt{x}$ の $(4,2)$ に灰色の接線を引き、二つの高さを同じ横座標で比べます。`,
      m`$x=4.1$ まで近づくと差は小さくなります。接線の高さ $2+\frac14(4.1-4)=2.025$ を近似値に使えます。`,
    ],
    [3.6, 7.3, 1.75, 3],
    (d, t) => {
      const x = mix(7, 4.1, t),
        g = (x: number) => 2 + (x - 4) / 4;
      return (
        <>
          {d.curve(root, [3.6, 7.3])}
          {d.curve(g, [3.6, 7.3], slate)}
          {d.line(x, root(x), x, g(x), gold)}
          {d.dot(4, 2, ink)}
          {d.dot(x, root(x), ink)}
          {d.dot(x, g(x))}
        </>
      );
    },
    { xs: [4, 6], ys: [2, 2.5] },
  ),
  "m3-mean-value-theorem": tangent(
    "端点を結ぶ弦と平行になる接線を探す",
    [
      m`$y=x^2$ の $(0,0)$ と $(2,4)$ を結ぶ弦の傾きは $2$。曲線上で接点を動かします。`,
      m`$x=1$ で接線の傾きも $2$ です。閉区間で連続、内部で微分可能なら、このような点が内部にあります。`,
    ],
    [-0.35, 2.4, -0.5, 5],
    parabola,
    twice,
    [0, 2.2],
    0.24,
    1,
    { xs: [0, 1, 2], ys: [1, 4] },
    (d) => d.line(0, 0, 2, 4, slate, true),
  ),
  "m3-monotonicity-extrema": tangent(
    "増加から減少へ変わる点を通る",
    [
      m`$f(x)=xe^{-x}$ の接線を右へ動かします。$x<1$ では傾きは正です。`,
      m`$x=1$ の水平な接線を越えると傾きが負になります。増加から減少に変わるので、ここが極大点です。`,
    ],
    hillWindow,
    hill,
    hillSlope,
    [-0.15, 3.65],
    0.2,
    2.5,
    { xs: [0, 1, 2] },
    (d) => d.dot(1, hill(1), slate),
  ),
  "m3-global-extrema": tangent(
    "停留点と区間の端の行き先を比べる",
    [
      m`$f(x)=\dfrac{\log x}{x}$（$x>0$）は $x=e$ まで増加し、その後減少します。`,
      m`$x=e$ で接線は水平、ここが最大値 $\frac1e$。一方 $x\to0+0$ で値は $-\infty$ に下がるので最小値はありません。`,
    ],
    [-0.25, 7, -1.2, 1.1],
    (x) => log(x) / x,
    (x) => (1 - log(x)) / (x * x),
    [0.55, 7],
    0.91,
    Math.E,
    { xs: [0, 1, Math.E] },
  ),
  "m3-concavity-inflection": "existing",
  "m3-curve-sketch": tangent(
    "頂上の先で接線の傾きも調べる",
    [
      m`$y=xe^{-x}$ で極大点 $x=1$ を越えると曲線は下がります。`,
      m`$x=2$ を越えると下がり方は緩やかになり、右へ行くほど高さ $0$ に近づきます。増減・凹凸・極限を一つの曲線に合わせます。`,
    ],
    [-0.22, 5.5, -0.15, 0.6],
    hill,
    hillSlope,
    [-0.15, 5.5],
    1,
    4.8,
    { xs: [0, 1, 2, 5] },
    (d) => d.dot(2, hill(2), slate),
  ),
  "m3-roots-existence-count": tangent(
    "軸をまたぐか、何回またげるかを見る",
    [
      m`$f(x)=e^x+x$ は $x=-1$ で負、$x=0$ で正。連続なので途中で横軸を通ります。`,
      m`接線の傾きは $e^x+1>0$。全域で増加するので横軸を通る点は一つだけです。`,
    ],
    [-1.5, 0.65, -1.6, 2.4],
    (x) => exp(x) + x,
    (x) => exp(x) + 1,
    [-1.5, 0.65],
    -1,
    0,
    { xs: [-1, 0], ys: [-1, 1] },
  ),
  "m3-derivative-inequalities": graph(
    "二つの高さの差が最も小さくなる点を探す",
    [
      m`青緑の $y=e^x$ と灰色の $y=1+x$ の間を、同じ横座標の縦の線分で測ります。`,
      m`差 $e^x-1-x$ の導関数は $e^x-1$。$x=0$ で負から正に変わり、差の最小値は $0$ です。`,
    ],
    [-1.65, 1.55, -0.8, 4.2],
    (d, t) => {
      const x = mix(1.3, 0, t);
      return (
        <>
          {d.curve(exp)}
          {d.curve((x) => x + 1, undefined, slate)}
          {d.line(x, x + 1, x, exp(x), gold)}
          {d.dot(x, x + 1, slate)}
          {d.dot(x, exp(x))}
        </>
      );
    },
    { xs: [-1, 0, 1], ys: [1, 3] },
  ),
  "m3-velocity-acceleration": "existing",
  "m3-optimization-model": "existing",
  "m3-applications-check": graph(
    "接線の向きと両端の高さ",
    [
      m`$f(x)=(x+1)e^{-x}$ の $-1\le x\le1$ の部分です。左端では高さは $0$ で、接線は右上がりです。`,
      m`$x=0$ で接線が水平になります。高さは $1$ です。`,
      m`接線が右下がりになり、右端でも高さは正です。内部の候補と両端の高さを比べます。`,
    ],
    [-1.32, 1.32, -.33, 1.36],
    (d,t)=>{
      const f=(x:number)=>(x+1)*exp(-x);
      const x=t-1,y=f(x),slope=-x*exp(-x);
      return <>
        {d.curve(f,[-1,1])}
        {[-1,0,1].map(a=><g key={a}>{d.dot(a,f(a),slate)}</g>)}
        {d.line(-1.25,y+slope*(-1.25-x),1.25,y+slope*(1.25-x),gold)}
        {d.dot(x,y)}
      </>;
    },
    {xs:[-1,0,1],ys:[1]},
  ),
};
