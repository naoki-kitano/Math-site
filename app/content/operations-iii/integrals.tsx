import type { OperationMap } from "../../lib/lesson-operation";
import {
  MathLabel,
  Picture,
  drawing,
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
  log = Math.log;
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

// A finite width h gives an exact ratio 2+h at 1 for both s² and s²+1.
// Keep the two rulers at the same scale. The ratio shown in the picture
// is never the derivative at a finite h, even in reduced motion.
function squareWidths(
  title: string,
  frames: [string,string],
  input: "x" | "t",
  output: "x" | "t" | "u",
  offset: 0 | 1,
): Scene {
  return {
    title,
    frames,
    draw: (t) => {
      const h = mix(1, 0.2, t);
      const widths = [h, h * (2 + h)];
      const left = 33, end = widths.map(w => left + w * 49);
      const start = [1, 1 + offset], name = [input, output];
      return (
        <Picture label={title}>
          <path d={`M${left} 55V121M${end[0]} 55L${end[1]} 121`}
            stroke={slate} strokeDasharray="3 4" />
          {[49,127].map((y,i) => {
            const color=i ? gold : ink, labelY=i ? 152 : 24;
            return (
              <g key={y}>
                <path d={`M13 ${y}H284`} stroke="#b1bfca" />
                <line x1={left} x2={end[i]} y1={y} y2={y} stroke={color} strokeWidth="5" />
                <circle cx={left} cy={y} r="3.6" fill="white" stroke={color} strokeWidth="1.6" />
                <circle cx={end[i]} cy={y} r="4" fill={color} />
                <MathLabel x={left} y={labelY} tex={String(start[i])} />
                {end[i]-left>40 &&
                  <MathLabel x={end[i]} y={labelY} tex={number(start[i]+widths[i])} />}
                <g style={{color}}>
                  <MathLabel x={301} y={y} tex={name[i]} width={30} size={16} />
                  <MathLabel x={253} y={labelY} tex={m`\Delta ${name[i]}${readout(widths[i])}`}
                    width={124} size={16} />
                </g>
              </g>
            );
          })}
          <MathLabel x={222} y={88} width={178} size={16}
            tex={m`\Delta ${output}${readout(2+h)}\,\Delta ${input}`} />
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
): Scene {
  // Each position represents the same two endpoints in the old and new variables.
  const span = Math.max(xScale[1] - xScale[0], uScale[1] - uScale[0]);
  const project = (v: number, domain: Interval) =>
    47 + (229 * (v - domain[0])) / span;
  const reversed = map(from[1]) < map(from[0]);
  return {
    title,
    frames,
    draw: (t) => {
      const a = from[0],
        b = mix(a, from[1], t);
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
                stroke={reversed ? slate : i ? gold : ink}
                strokeWidth={reversed ? 3 : 5}
              />
              {reversed && Math.abs(coord[i][1]-coord[i][0])>28 && (
                <path d={`M${(coord[i][0]+coord[i][1])/2+(i?3:-3)} ${y-5}l${i?-7:7} 5 ${i?7:-7} 5`}
                  stroke={slate} strokeWidth="3" strokeLinejoin="round" fill="none"/>
              )}
              {coord[i].map((value, j) => {
                if (j && value===coord[i][0])return null;
                const color = (reversed ? j : i) ? gold : ink;
                return <circle key={j} cx={value} cy={y} r="4.2"
                  fill={j ? color : "white"} stroke={color} strokeWidth="1.6"/>;
              })}
              <MathLabel
                x={coord[i][0]}
                y={i ? 143 : 26}
                tex={number(i ? map(a) : a)}
                width={54}
              />
            </g>
          ))}
          {coord[0].map((start,j)=>j && start===coord[0][0]?null:
            <path key={j} d={`M${start} 54L${coord[1][j]} 114`}
              stroke={reversed ? (j ? gold : ink) : slate}
              strokeDasharray="3 4" />
          )}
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
function exponentialParts(definite = false): Scene {
  const title = "長方形から曲線の下側を引く";
  const frames = definite
    ? [
        m`右端は $1$。曲線 $y=e^t$ が、面積 $e$ の長方形を二つに分けます。`,
        m`縦に切ると高さは $e^t$。下側の面積は $\int_0^1 e^t\,dt=e-1$ です。`,
        m`高さ $e^t$ で横に切ると幅は $t$。厚さは $d(e^t)=e^t\,dt$ なので、上側の面積は $\int_0^1 te^t\,dt$ です。`,
        m`上側は長方形から下側を引いた残りです。$\int_0^1 te^t\,dt=e-(e-1)=1$。`,
      ]
    : [
        m`右端 $x>0$ を固定します。曲線 $y=e^t$ が、面積 $xe^x$ の長方形を二つに分けます。`,
        m`縦に切ると高さは $e^t$。下側の面積は $\int_0^x e^t\,dt=e^x-1$ です。`,
        m`高さ $e^t$ で横に切ると幅は $t$。厚さは $d(e^t)=e^t\,dt$ なので、上側の面積は $\int_0^x te^t\,dt$ です。`,
        m`上側は $xe^x-(e^x-1)$。定数 $1$ を積分定数に含めると、$\int xe^x\,dx=xe^x-e^x+C$ です。`,
      ];
  // Draw the representative case x = 1. The right endpoint stays fixed as
  // the same point (t,e^t) locates first a vertical, then a horizontal strip.
  const d = drawing([0, 1.12, 0, 3.2]);
  const left = d.X(0), right = d.X(1), top = d.Y(Math.E), bottom = d.Y(0);
  const lower = "#936114"; // u′v in the preceding formula
  return {
    title,
    frames,
    draw: (position) => {
      const t = position <= 1 ? mix(0, 0.55, position)
        : position <= 2 ? mix(0.55, 0.68, position - 1)
        : mix(0.68, 1, position - 2);
      const x = d.X(t), y = d.Y(exp(t));
      const vertical = Math.min(position, 1, Math.max(0, 2 - position));
      const horizontal = Math.max(0, Math.min(1, position - 1, (3 - position) * 2));
      const marker = Math.max(0, Math.min(1, 6 * (t - 0.32), 8 * (0.81 - t)));
      const result = Math.max(0, (position - 2.65) / 0.35);
      return (
        <Picture label={title}>
          {d.area(() => Math.E, exp, 0, 1, ink)}
          {d.area(exp, zero, 0, 1, lower)}
          <rect x={left} y={top} width={right - left} height={bottom - top} fill="none" stroke={ink} strokeWidth="1.6" />
          {d.curve(exp, [0, 1], slate)}
          <MathLabel x={left} y={bottom + 14} tex="0" width={24} />
          <MathLabel x={right} y={bottom + 14} tex={definite ? "1" : "x"} width={24} />
          <MathLabel x={left - 20} y={top} tex={definite ? "e" : "e^x"} width={34} />
          <MathLabel x={left - 20} y={d.Y(1)} tex="1" width={24} />
          <MathLabel x={(left + right) / 2} y={top - 17} tex={definite ? "S=e" : "S=xe^x"} />
          <g opacity={vertical}>
            <line x1={x} y1={bottom} x2={x} y2={y} stroke={lower} strokeWidth="4.5" />
            <line x1={left} y1={y} x2={x} y2={y} stroke={lower} strokeDasharray="4 4" />
          </g>
          <g opacity={horizontal}>
            <line x1={left} y1={y} x2={x} y2={y} stroke={ink} strokeWidth="4.5" />
            <line x1={x} y1={bottom} x2={x} y2={y} stroke={ink} strokeDasharray="4 4" />
          </g>
          {marker > 0 && <g opacity={marker}>
            {d.dot(t, exp(t), slate)}
            <MathLabel x={left - 20} y={y} tex="e^t" width={34} />
            <MathLabel x={x} y={bottom + 14} tex="t" width={24} />
          </g>}
          {result > 0 && <g opacity={result}>
            <MathLabel x={left + 69} y={top + 21} tex={definite ? "1" : "xe^x-e^x+1"} width={130} />
            <MathLabel x={right - 80} y={bottom - 30} tex={definite ? "e-1" : "e^x-1"} width={90} />
          </g>}
        </Picture>
      );
    },
  };
}

function logarithmParts(): Scene {
  const title = "長方形から対数の下の面積を取り出す";
  const b = 3.4, v = log(b);
  const d = drawing([-0.4, 3.75, 0, 1.45]);
  const left = d.X(0), right = d.X(b), top = d.Y(v), bottom = d.Y(0);
  return {
    title,
    frames: [
      m`$b>1$ とします。横 $b$、縦 $\log b$ の長方形を、曲線 $y=\log x$ が二つに分けます。`,
      m`上側を高さ $y$ で横に切ると、幅は $x=e^y$。上側の面積は $\int_0^{\log b}e^y\,dy=b-1$ です。`,
      m`長方形から上側を引くと、$\int_1^b\log x\,dx=b\log b-(b-1)$。定数をまとめれば、$\int\log x\,dx=x\log x-x+C$ です。`,
    ],
    draw: (position) => {
      const y = position <= 1 ? v * 0.58 * position : mix(v * 0.58, v, position - 1);
      const x = exp(y);
      const marker = Math.max(0, Math.min(1, (position - 0.45) * 4, (1.42 - position) * 4));
      const result = Math.max(0, (position - 1.6) * 2.5);
      return (
        <Picture label={title}>
          {d.area(() => v, zero, 0, 1, gold)}
          {d.area(() => v, log, 1, b, gold)}
          {d.area(log, zero, 1, b, ink)}
          <rect x={left} y={top} width={right-left} height={bottom-top} fill="none" stroke={ink} strokeWidth="1.6" />
          {d.curve(log, [1, b], slate)}
          <MathLabel x={left} y={bottom+14} tex="0" width={24} />
          <MathLabel x={d.X(1)} y={bottom+14} tex="1" width={24} />
          <MathLabel x={right} y={bottom+14} tex="b" width={24} />
          <MathLabel x={left-28} y={top} tex={m`\log b`} width={50} />
          <MathLabel x={(left+right)/2} y={top-17} tex={m`S=b\log b`} width={90} />
          <g opacity={Math.max(0,Math.min(1,position*2,(1.6-position)*5))}>
            <line x1={left} y1={d.Y(y)} x2={d.X(x)} y2={d.Y(y)} stroke={gold} strokeWidth="4.5" />
            {d.line(x, 0, x, y, gold, true)}
          </g>
          {marker > 0 && <g opacity={marker}>
            {d.dot(x, y, slate)}
            <MathLabel x={left-28} y={d.Y(y)} tex="y" width={24} />
            <MathLabel x={d.X(x)} y={bottom+14} tex="e^y" width={34} />
          </g>}
          {result > 0 && <g opacity={result}>
            <MathLabel x={left+48} y={top+28} tex="b-1" />
            <MathLabel x={right-58} y={bottom-22} tex={m`b\log b-b+1`} width={128} />
          </g>}
        </Picture>
      );
    },
  };
}
function variableCircle(): Scene {
  const title = "円周上の点を動かして根号を辺にする";
  return {
    title,
    frames: [
      m`単位円で $x=\sin\theta$ と置きます。$-\frac\pi2<\theta<\frac\pi2$ の範囲で、角を $-\frac\pi6$ から $\frac\pi6$ まで動かします。`,
      m`縦の座標 $x$ の符号が変わっても、点は右半円上です。横の長さは $\sqrt{1-x^2}=\cos\theta>0$ のままです。`,
    ],
    draw: (t) => {
      const angle = mix(-Math.PI / 6, Math.PI / 6, t),
        ox = 91,
        oy = 92,
        r = 78,
        x = ox + r * Math.cos(angle),
        y = oy - r * Math.sin(angle),
        labelOpacity = Math.max(0, Math.min(1, (Math.abs(angle) - 0.35) * 8));
      return (
        <Picture label={title}>
          <path d={`M42 ${oy}H229 M${ox} 8V174`} fill="none" stroke="#b7c4cc" />
          <path
            d={`M${ox} ${oy - r} A${r} ${r} 0 0 1 ${ox} ${oy + r}`}
            fill="none"
            stroke={slate}
            strokeWidth="2"
          />
          <circle cx={ox} cy={oy-r} r="3.4" fill="white" stroke={slate} strokeWidth="1.5" />
          <circle cx={ox} cy={oy+r} r="3.4" fill="white" stroke={slate} strokeWidth="1.5" />
          <path d={`M${ox} ${oy}L${x} ${y}`} stroke={slate} />
          <path d={`M${ox} ${oy}H${x}`} stroke={ink} strokeWidth="4" />
          <path d={`M${x} ${oy}V${y}`} stroke={gold} strokeWidth="4" />
          <circle cx={x} cy={y} r="4.2" fill={ink} />
          <MathLabel x={ox-12} y={oy+16} tex="O" width={24} />
          <path d={`M${ox+26} ${oy}A26 26 0 0 ${angle<0?1:0} ${ox+26*Math.cos(angle)} ${oy-26*Math.sin(angle)}`} fill="none" stroke={slate} />
          <g opacity={labelOpacity}>
            <MathLabel x={ox+38*Math.cos(angle/2)} y={oy-38*Math.sin(angle/2)} tex={m`\theta`} width={24} />
            <MathLabel x={ox+0.58*r*Math.cos(angle)-13*Math.abs(Math.sin(angle))}
              y={oy-0.58*r*Math.sin(angle)-13*Math.sign(angle)*Math.cos(angle)} tex="1" width={20} />
          </g>
          <MathLabel x={250} y={65} tex={m`x=\sin\theta`} width={98} />
          <MathLabel x={244} y={110} tex={m`\sqrt{1-x^2}`} width={93} />
          <path d="M209 79h68" stroke={gold} strokeWidth="3" />
          <path d="M209 125h68" stroke={ink} strokeWidth="3" />
        </Picture>
      );
    },
  };
}
function movingEnds(): Scene {
  const title = "右で加わる面積、左で失う面積";
  const x=1.5, lower=x, upper=x*x;
  const X=(t:number)=>31+68*t, Y=(value:number)=>130-30*value;
  return {
    title,
    frames: [
      m`$H(x)=\int_x^{x^2}t\,dt$（$x>1$）。直線 $y=t$ の下で、$t=x$ から $t=x^2$ までの面積です。`,
      m`$x$ を $\Delta x$ だけ増やすと、両端とも右へ動きます。$H$ の変化は、右で加わる面積から左で失う面積を引いた分です。`,
      m`$H$ の変化を $\Delta x$ で割り、$\Delta x$ を $0$ に近づけると、「高さ $\times$ 端の変化率」の差が残ります。$\begin{aligned}H'(x)&={\color{${ink}}x^2\cdot2x}-{\color{${gold}}x\cdot1}\\&=2x^3-x\end{aligned}$`,
    ],
    draw: (t) => {
      // Two different abscissas move together. For a finite increment,
      // the upper edge moves by 2xh+h², not just by its linear part.
      const h=t<1?.4*t:mix(.4,.08,t-1);
      const nextLower=x+h, nextUpper=(x+h)**2;
      const region=(a:number,b:number,color:string,opacity:number)=>(
        <polygon points={`${X(a)},130 ${X(a)},${Y(a)} ${X(b)},${Y(b)} ${X(b)},130`}
          fill={color} fillOpacity={opacity} />
      );
      const strip=(a:number,b:number,color:string,width:string,sign:string)=>(
        <g key={width} style={{color}}>
          {region(a,b,color,.25)}
          <path d={`M${X(a)} 130V${Y(a)}`} fill="none" stroke={color} strokeDasharray="3 3" />
          <line data-band={width} x1={X(b)} y1={130} x2={X(b)} y2={Y(b)} stroke={color} strokeWidth="2"/>
          {t>0 && <>
            <path d={`M${X(a)} 135v5H${X(b)}v-5`} fill="none" stroke={color} strokeWidth="1.6"/>
            <MathLabel x={(X(a)+X(b))/2} y={155} tex={width} width={60} size={15}/>
            {X(b)-X(a)>21 && <MathLabel x={(X(a)+X(b))/2} y={Y(a/2)} tex={sign} width={24} size={17}/>}
          </>}
        </g>
      );
      return (
        <Picture label={title}>
          <path d="M17 130H298 M31 136V8" fill="none" stroke="#9bafbe" />
          <MathLabel x={308} y={130} tex="t" width={22} />
          <MathLabel x={44} y={11} tex="y" width={22} />
          <MathLabel x={20} y={139} tex="0" width={22} />
          {region(nextLower,upper,slate,.12)}
          {[lower,upper].map((u,i)=><g key={u}>
            <path d={`M31 ${Y(u)}H${X(u)}`} stroke="#9bafbe" strokeDasharray="3 3" />
            <MathLabel x={15} y={Y(u)} tex={i?"x^2":"x"} width={30} />
            {t===0 && <MathLabel x={X(u)} y={146} tex={i?"x^2":"x"} width={36} />}
          </g>)}
          {strip(lower,nextLower,gold,m`\Delta x`,"-")}
          {strip(upper,nextUpper,ink,m`\Delta(x^2)`,"+")}
          <path d={`M31 130L${X(3.8)} ${Y(3.8)}`} fill="none" stroke={slate} strokeWidth="2"/>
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
  "m3-reverse-chain-integrals": squareWidths(
    "指数の変化率を探す",
    [
      m`$2xe^{x^2}$ の指数を $u=x^2$ と置きます。$x$ が $1$ から $2$ まで動くと、$u$ は $1$ から $4$ まで動きます。`,
      m`左端 $x=1$ を固定して幅を縮めると、幅の比は $2$ に近づきます。一般に $u'=2x$ で、指数の微分が外の因子に一致します。`,
    ],
    "x", "u", 0,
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
  "m3-substitution-integrals": squareWidths(
    "置換で幅は何倍になるか",
    [
      m`$t=x^2+1$ と置きます。$x$ が $1$ から $2$ まで動くと、$t$ は $2$ から $5$ まで動きます。`,
      m`左端 $x=1$ を固定して幅を縮めると、幅の比は $2$ に近づきます。$t=x^2+1$ なら $dt=2x\,dx$ なので、$x\,dx=\frac12\,dt$ です。`,
    ],
    "x", "t", 1,
  ),
  "m3-radical-substitution": squareWidths(
    "根号を外すと幅はどう変わるか",
    [
      m`$t=\sqrt{x}$ なら $x=t^2$。$t$ が $1$ から $2$ まで動くと、$x$ は $1$ から $4$ まで動きます。`,
      m`左端 $t=1$ を固定して幅を縮めると、幅の比は $2$ に近づきます。$x=t^2$ なら $dx=2t\,dt$ なので、$\frac{dx}{\sqrt{x}+1}=\frac{2t}{t+1}\,dt$ です。`,
    ],
    "t", "x", 0,
  ),
  "m3-trig-substitution": variableCircle(),
  "m3-parts-introduction": exponentialParts(),
  "m3-parts-log-trig": logarithmParts(),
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
      m`上は $F(x)=\frac12\log(2+x^2)$、下は $f(x)=\frac{x}{2+x^2}$。上の傾きを下の高さと比べます。`,
      m`$x=1$ ではどちらも $\frac13$。すべての $x$ で $F'=f$ となることは、合成関数の微分で確かめられます。`,
    ],
    (x) => Math.log(2 + x * x) / 2,
    (x) => x / (2 + x * x),
    [-1.6, 1.6],
    [-0.1, 0.86],
    [-0.48, 0.48],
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
    "両端も新しい変数で表す",
    [
      m`$t=x^2+1$ と置くと、左端 $x=0$ は $t=1$ に移ります。`,
      m`右端 $x=1$ は $t=2$ に移ります。$2x\,dx=dt$ と合わせると、$\int_0^1 2x\sqrt{x^2+1}\,dx=\int_1^2\sqrt t\,dt$ です。`,
    ],
    [0, 1],
    (x) => x*x + 1,
    [-0.1, 2.5],
    [-0.1, 2.5],
    "t",
  ),
  "m3-definite-parts": exponentialParts(true),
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
  "m3-moving-endpoints": movingEnds(),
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
    "置換で積分の向きが変わる",
    [
      m`$u=3-2x$ と置きます。$x=0$ に対応するのは $u=3$ です。`,
      m`$x$ が右へ $1$ 動く間に、$u$ は左へ $2$ 動きます。$u$ の積分は $3$ から $1$ へ向かい、$du=-2\,dx$ です。`,
    ],
    [0, 1],
    (x) => 3 - 2 * x,
    [-0.3, 3.3],
    [-0.3, 3.3],
    "u",
  ),
};
