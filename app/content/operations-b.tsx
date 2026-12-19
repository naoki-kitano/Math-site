import type { ReactNode } from "react";
import type { OperationMap } from "../lib/lesson-operation";
import {
  Arrow,
  between,
  clamp,
  Dot,
  gold,
  grid,
  ink,
  Label,
  Line,
  mix,
  pale,
  sample,
  Scene,
  teal,
  Tick,
  Trace,
} from "../components/BCOperationDrawing";
import type { Point } from "../components/BCOperationDrawing";

const m = String.raw;
function scene(
  title: string,
  frames: string[],
  draw: (position: number) => ReactNode,
) {
  return {
    title,
    frames,
    draw: (t: number) => <Scene label={title}>{draw(t)}</Scene>,
  };
}
// Marks stay in place. One jump is one update, even when the next term is negative.
function jumps(values: number[], t: number, options: { fromZero?: boolean; showDifference?: boolean; showIndices?: boolean } = {}) {
  const lo = options.showIndices ? Math.min(...values) : Math.min(0, ...values),
    hi = Math.max(...values);
  const x = (v: number) => 40 + (240 * (v - lo)) / (hi - lo);
  const turn = (values.length - 1) * t,
    index = Math.min(values.length - 2, Math.floor(turn));
  const f = turn - index,
    end: Point = [
      x(mix(values[index], values[index + 1], f)),
      106 - 48 * Math.sin(Math.PI * f),
    ];
  return (
    <>
      <Line a={[21, 106]} b={[300, 106]} />
      {options.fromZero && (
        <Line a={[x(0), 106]} b={[end[0], 106]} color={gold} weight={3} />
      )}
      {[...new Set(lo < 0 ? [0, ...values] : values)].map((v, i) => (
        <g key={v}>
          {options.showIndices && <Label at={[x(v), 147]} text={m`$a_{${i+1}}$`} />}
          {options.showIndices && turn < i
            ? <Line a={[x(v), 102]} b={[x(v), 110]} />
            : <Tick x={x(v)} y={106} value={String(v)} />}
        </g>
      ))}
      {values.slice(1).map((v, i) => {
        const u = clamp(turn - i);
        const arc = sample(0, u, (k) => [
          mix(x(values[i]), x(v), k),
          106 - 48 * Math.sin(Math.PI * k),
        ]);
        return <g key={i}>
          <Trace points={arc} color={options.showIndices || i % 2 === 0 ? teal : gold} />
          {options.showDifference && u === 1 && (
            <Label at={[(x(values[i]) + x(v)) / 2, 44]} text={`$+${v - values[i]}$`} />
          )}
        </g>;
      })}
      <Dot at={end} color={ink} r={5.5} />
    </>
  );
}
function indices(t: number) {
  const heights = [2, 3, 4, 5];
  return (
    <>
      {heights.map((n, col) => {
        const u = clamp(t * 4 - col),
          x = 59 + 65 * col,
          prior = heights.slice(0, col).reduce((sum, v) => sum + v, 0);
        return (
          <g key={n}>
            <Label at={[x, 86]} text={"$k=" + n + "$"} />
            {Array.from({ length: n }, (_, i) => {
              const start: Point = [x, 69 - 12 * i],
                end: Point = [44 + 18 * (prior + i), 123],
                at = between(start, end, u);
              return (
                <g key={i}>
                  <circle
                    cx={start[0]}
                    cy={start[1]}
                    r="4"
                    stroke={grid}
                    fill="white"
                  />
                  <Dot at={at} color={teal} r={5.5} />
                </g>
              );
            })}
          </g>
        );
      })}
      <Line a={[33, 133]} b={[287, 133]} />
      <Label at={[159, 148]} text={t === 1 ? "合計 $14$ 個" : "集めた点"} width={98} />
    </>
  );
}
function fractionStrips(t: number) {
  const width = 228,
    x = 46,
    y = 39;
  const half = clamp(t - 1);
  return (
    <>
      {[0, 1].map((row) => (
        <g key={row}>
          <rect
            x={x}
            y={y + 48 * row}
            width={width}
            height={23}
            fill="white"
            stroke={grid}
          />
          <rect
            x={x}
            y={y + 48 * row}
            width={width / (row ? 4 : 2)}
            height={23}
            fill={row ? "#e8d7ad" : pale}
            stroke={row ? gold : teal}
          />
          {Array.from({ length: 7 }, (_, i) => (
            <Line
              key={i}
              a={[x + (width * (i + 1)) / 8, y + row * 48]}
              b={[x + (width * (i + 1)) / 8, y + 23 + row * 48]}
            />
          ))}
        </g>
      ))}
      <rect
        x={x}
        y={y + 48 * (1 - clamp(t))}
        width={width / 4}
        height="23"
        fill={gold}
        fillOpacity={0.52}
      />
      <rect
        x={x + width / 4}
        y={y}
        width={width * (0.25 - 0.125 * half)}
        height="23"
        fill={teal}
        opacity={clamp(t) * 0.85}
      />
      <Label at={[x + width / 4, y - 17]} text={m`$\frac12$`} />
      <Label at={[x + width / 8, y + 89]} text={m`$\frac14$`} />
      {(t === 1 || t === 2) && <Label
        at={[x + width * (0.375 - 0.0625 * half), y + 37]}
        text={t === 1 ? m`$\frac14$` : m`$\frac18$`}
        color={teal}
      />}
    </>
  );
}
function triangleSum(t: number) {
  const dots = (n: number, color: string, added = false) =>
    Array.from({ length: n }, (_, i) => (
      <circle
        key={i}
        cx={111 + i * 17}
        cy={33 + n * 19 + (added ? (1 - t) * 25 : 0)}
        r="6.4"
        fill={color}
      />
    ));
  return (
    <>
      {[1, 2, 3, 4].map((n) => (
        <g key={n}>{dots(n, teal)}</g>
      ))}
      <g>{dots(5, gold, true)}</g>
    </>
  );
}
function groupsOfThree(t: number) {
  const original: Point[] = [
    [45, 53],
    [59, 53],
    [73, 53],
  ];
  const groups: Point[] = [
    [45, 53],
    [105, 53],
    [165, 53],
    [225, 53],
  ];
  return (
    <>
      {groups.map((pt, g) => (
        <g key={g} opacity={g === 0 ? 1 : clamp(t * 3)}>
          {original.map((dot, i) => {
            const dest: Point = [pt[0] + 14 * i, pt[1]];
            return <Dot key={i} at={between(dot, dest, t)} r={5.5} />;
          })}
        </g>
      ))}
      {original.map((_, i) => (
        <Dot key={i} at={[132 + i * 14, 140 - 44 * t]} color={gold} r={5.5} />
      ))}
    </>
  );
}
function meanScores(t: number, variance: boolean) {
  const values = [0, 2, 2, 4],
    unit = 15;
  if (!variance) {
    return (
      <>
        {values.map((value, i) => (
          <g key={i}>
            <Line a={[46 + 63 * i, 122]} b={[77 + 63 * i, 122]} />
            {Array.from({ length: value }, (_, j) => {
              const moving = i === 3 && j >= 2;
              const start: Point = [62 + i * 63, 112 - j * unit],
                end: Point = moving ? [62, 112 - (j - 2) * unit] : start;
              const at = between(start, end, t);
              return (
                <rect
                  key={j}
                  x={at[0] - 8}
                  y={at[1] - 7 - (moving ? 26 * Math.sin(t * Math.PI) : 0)}
                  width="16"
                  height="14"
                  fill={moving ? gold : teal}
                  rx="2"
                />
              );
            })}
            {(value === 2 || t === 0 || t === 1) && (
              <Label at={[62 + 63 * i, 142]} text={"$" + (t === 1 ? 2 : value) + "$"} />
            )}
          </g>
        ))}
        <Line a={[34, 90]} b={[282, 90]} dashed color={ink} />
      </>
    );
  }
  const d = [-2, 0, 0, 2];
  return (
    <>
      <Line a={[50, 88]} b={[295, 88]} color={grid} />
      <Label at={[26, 88]} text="平均 $2$" width={50} />
      {values.map((v, i) => {
        const x = 56 + i * 69,
          y = 88;
        const width = Math.abs(d[i]) * 13;
        return (
          <g key={i}>
            <Line
              a={[x, y]}
              b={[x, y - d[i] * 13]}
              color={d[i] < 0 ? gold : teal}
              weight={3}
            />
            {d[i] !== 0 && (
              <rect
                x={x}
                y={d[i] > 0 ? y - width : y}
                width={width * t}
                height={width}
                stroke={d[i] < 0 ? gold : teal}
                fill={d[i] < 0 ? "#eadcbd" : pale}
              />
            )}
            <Dot at={[x, y - d[i] * 13]} color={ink} />
            {t === 1 && d[i] !== 0 && (
              <Label at={[x + width / 2, y - d[i] * 6.5]} text="$4$" />
            )}
            <Label at={[x, 141]} text={"$" + v + "$"} />
          </g>
        );
      })}
    </>
  );
}
function independentProducts(t: number) {
  const left = mix(132, 109, t), right = mix(240, 177, t);
  const yValues = [-1, 1];
  return (
    <>
      {yValues.map((y, j) =>
        <Label key={y} at={[j ? right : left, 22]} text={m`$Y=${y}$`} width={66} />
      )}
      {[-1, 1].map((x, i) => {
        const row = 63 + 57*i;
        return <g key={x}>
          <Label at={[42, row]} text={m`$X=${x}$`} width={76} />
          {yValues.map((y, j) => {
            const col = j ? right : left, positive = x*y>0;
            return <g key={y}>
              <rect x={col-19} y={row-15} width={38} height={30} rx={5}
                stroke={positive ? teal : gold} fill={positive ? pale : "#f6ead4"} />
              <Label at={[col, row]} text={positive ? "$+1$" : "$-1$"} width={38}/>
            </g>;
          })}
          {t===1 && <>
            <Label at={[(left+right)/2, row]} text="$+$" width={26}/>
            <Label at={[234, row]} text="$=0$" width={60}/>
          </>}
        </g>;
      })}
    </>
  );
}
function population(t: number, bag: boolean) {
  if (bag) {
    const pos: Point[] = [
      [104, 102],
      [137, 102],
      [174, 102],
      [204, 102],
    ];
    const a = t <= 1 ? t : 2 - t;
    return (
      <>
        <path d="M86 70v54h139V70" stroke={grid} strokeWidth="2" fill="none" />
        {pos.map((p, i) => (
          <Dot
            key={i}
            at={i === 0 ? [p[0] + 52 * a, p[1] - 65 * a] : p}
            r={10}
            color={i < 2 ? "#ad4644" : "#3370a7"}
          />
        ))}
      </>
    );
  }
  const sampled = [0, 3, 7, 11];
  return (
    <>
      {Array.from({ length: 12 }, (_, i) => {
        const a: Point = [38 + (i % 4) * 38, 47 + 31 * Math.floor(i / 4)],
          n = sampled.indexOf(i),
          dest: Point =
            n < 0 ? a : [220 + (n % 2) * 36, 53 + 37 * Math.floor(n / 2)];
        return (
          <g key={i}>
            <Dot at={a} color={ink} r={5.5} />
            {n >= 0 && <Dot at={between(a, dest, t)} color={teal} r={6} />}
          </g>
        );
      })}
      <Label at={[94, 143]} text="全校の名簿" width={100} />
      <Label at={[238, 143]} text="選ばれた人" width={112} />
    </>
  );
}
function proportionInterval(t: number) {
  const center = 0.5, half = 0.049;
  return (
    <>
      <Line a={[25, 99]} b={[295, 99]} />
      <Line
        a={[160 - 90 * t, 79]}
        b={[160 + 90 * t, 79]}
        color={teal}
        weight={4}
      />
      {[-1, 1].map((side) => (
        <g key={side}>
          <Line
            a={[160 + 90 * t * side, 71]}
            b={[160 + 90 * t * side, 87]}
            color={teal}
          />
          <Tick
            x={160 + 90 * side}
            y={99}
            value={String(Number((center + side * half).toFixed(3)))}
          />
        </g>
      ))}
      <Dot at={[160, 79]} color={ink} />
      <Tick x={160} y={99} value={String(center)} />
    </>
  );
}
function testTail(t: number, two: boolean) {
  const x = (z: number) => 156 + 39 * z,
    y = (z: number) => 103 - 67 * Math.exp(-0.5 * z * z),
    critical = two ? 1.96 : 1.645,
    observed = two ? 2.4 : -2.4;
  const curve = (z: number): Point => [x(z), y(z)],
    right = sample(critical, 3.65, curve);
  return (
    <>
      <Trace
        points={[[x(critical), 103], ...right, [x(3.65), 103]]}
        closed
        color={gold}
        fill="#f3dfb9"
      />
      {two && (
        <Trace
          points={[
            [x(-3.65), 103],
            ...sample(-3.65, -critical, curve),
            [x(-critical), 103],
          ]}
          closed
          color={gold}
          fill="#f3dfb9"
        />
      )}
      <Trace points={sample(-3.65, 3.65, curve)} />
      <Line a={[12, 104]} b={[307, 104]} />
      <Tick x={x(0)} y={104} value="0" />
      <Tick x={x(critical)} y={104} value={String(critical)} />
      {two && <Tick x={x(-critical)} y={104} value={String(-critical)} />}
      <Arrow a={[x(0), 81]} b={[x(observed * t), 81]} />
      <Dot at={[x(observed * t), 81]} color={ink} />
      {t === 1 && (
        <>
          <Line a={[x(observed), 85]} b={[x(observed), 104]} dashed />
          <Label at={[x(observed), 65]} text={`$z=${observed}$`} width={72} />
        </>
      )}
    </>
  );
}
function pointMass(t: number) {
  const cards = [0, 5, 5, 10];
  return (
    <>
      {cards.map((v, i) => {
        const x = mix(46 + 76*i, 65 + 19*v, t), y = i === 2 ? mix(85, 40, clamp(2.2*t)) : 85;
        return (
          <g key={i}>
            <rect x={x - 23} y={y - 18} width={46} height={36} rx={6}
              stroke={v === 5 ? teal : grid} fill={v === 5 ? pale : "white"} />
            <Label at={[x, y]} text={m`$${v}$`} color={v === 5 ? teal : ink} />
          </g>
        );
      })}
      {t === 1 && [1, 2, 1].map((count, i) =>
        <Label key={i} at={[65 + 95*i, 132]} text={m`$\dfrac{${count}}4$`} color={i === 1 ? teal : ink} />
      )}
    </>
  );
}

// Each mark still belongs to the population after we copy a selected name.
// One path renders the 500 marks without updating 500 elements on every frame.
const schoolPosition = (i: number): Point => [13 + 6.7*(i%25), 40 + 5.9*Math.floor(i/25)];
const schoolRoster = Array.from({length:500}, (_, i) => `M${schoolPosition(i).join(" ")}h.01`).join("");
const sampleIds = [
  0, 1, 3, 38, 50, 61, 74, 76, 78, 99, 113, 125, 141, 156, 160, 165, 178, 187, 192, 194,
  197, 208, 231, 232, 249, 260, 290, 299, 301, 304, 321, 342, 349, 357, 364, 368, 369,
  374, 377, 397, 398, 412, 419, 426, 441, 447, 454, 460, 494, 496,
];
function schoolSample(t: number) {
  return (
    <>
      <Label at={[94, 17]} text="母集団 $500$ 人" width={148} />
      <path d={schoolRoster} stroke={grid} strokeWidth={3.4} strokeLinecap="round" fill="none" />
      {t > 0 && (
        <>
          <Label at={[252, 17]} text={t === 1 ? "標本 $50$ 人" : "標本"} width={116} color={teal} />
          {sampleIds.map((id, j) => {
            const source = schoolPosition(id), dest: Point = [217 + 17.5*(j%5), 42 + 12*Math.floor(j/5)];
            return (
              <g key={id}>
                <circle cx={source[0]} cy={source[1]} r={2.05} fill="white" stroke={teal} strokeWidth={1.3} />
                <Dot at={between(source, dest, t)} r={mix(2.45, 4.3, t)} color={teal} />
              </g>
            );
          })}
        </>
      )}
    </>
  );
}

function compareRecurrences(t: number) {
  // Both rules send 3 to 8. Apply them to the same 8 before separating the paths.
  return (
    <>
      <Label at={[30, 20]} text="$a_1$" />
      <Label at={[112, 20]} text="$a_2$" />
      <Label at={[288, 20]} text="$a_3$" />
      <Label at={[30, 86]} text="$3$" />
      <Arrow a={[47,86]} b={[94,86]} color={ink} />
      <Label at={[112, 86]} text="$8$" />
      {([true,false] as const).map(add => {
        const color=add?teal:gold, y=add?54:126;
        const from:Point=[130,add?80:92], to:Point=[266,y];
        return (
          <g key={y}>
            <Label at={[201,add?39:139]} width={114} color={color}
              text={add?"$a_n+5$":"$2a_n+2$"} />
            <Line a={from} b={to} dashed />
            <Arrow a={from} b={between(from,to,t)} color={color} />
            {t===1 && <Label at={[288,y]} color={color} text={add?"$13$":"$18$"} />}
          </g>
        );
      })}
    </>
  );
}

function interestBase(t: number) {
  return (
    <>
      <Label at={[123, 17]} width={144} text="$1$ 年後の残高" />
      <Label at={[263, 17]} width={108} text="$2$ 年目の利息" />
      {[false,true].map(compound => {
        const y=compound?121:55;
        const right=compound?mix(120,188,t):120;
        return (
          <g key={y}>
            <Label at={[29,y]} text={compound?"複利":"単利"} />
            <Label at={[90,y]} width={56} text="$20000$" color={teal} />
            <Label at={[130,y]} width={24} text="$+$" />
            <Label at={[163,y]} width={48} text="$1000$" color={gold} />
            {(!compound||t>0) && <path d={`M60 ${y+13}v5H${right}v-5`} fill="none" stroke={teal} strokeWidth={2} />}
            {(!compound||t===1) && <>
              <Label at={[(60+right)/2,y+32]} width={60} text={m`$\times5\%$`} color={teal} />
              <Arrow a={[197,y]} b={[222,y]} />
              <Label at={[263,y]} width={82} text={compound?"$1050$ 円":"$1000$ 円"} />
            </>}
          </g>
        );
      })}
    </>
  );
}

export const operationsB: OperationMap = {
  "mb-sequence-terms": "existing",
  "mb-arithmetic": scene(
    "同じ歩幅で項から項へ進む",
    [
      "初項が $3$、公差が $2$ の数列です。点を第4項まで進めます。",
      "同じ幅の移動が三つで $3+3\\times2=9$。項は四つでも、間にある区間は三つです。",
    ],
    (t) => jumps([3, 5, 7, 9], t),
  ),
  "mb-arithmetic-sum": "existing",
  "mb-geometric": scene(
    "同じ倍率で数直線上の点を移す",
    [
      "初項 $2$ に毎回 $-2$ を掛けます。点は $0$ の反対側へ移ります。",
      "符号が交互になり、$0$ からの距離は $2,4,8,16$ と倍になります。四番目の項は $-16$ です。",
    ],
    (t) => jumps([2, -4, 8, -16], t, { fromZero: true }),
  ),
  "mb-geometric-sum": "existing",
  "mb-sigma": scene(
    "下端から上端までの列を数える",
    [
      m`$\sum_{k=2}^{5}k$。横の番号は $2,3,4,5$ で、各列の点の数が足す値です。`,
      "下端と上端を含めて四列。拾った点は $2+3+4+5=14$ 個です。",
    ],
    indices,
  ),
  "mb-power-sums": "existing",
  "mb-differences": scene(
    "項と項の間の差を積み上げる",
    [
      "数列 $1,4,9,16$ の項を数直線上に置きます。",
      "初項から幅 $3,5,7$ の順に進むと第4項に着きます。第4項を作るのに使う差は三つです。",
    ],
    (t) => jumps([1, 4, 9, 16], t, { showDifference: true }),
  ),
  "mb-partial-fractions": scene(
    "二つの逆数の差を帯で測る",
    [
      m`$k=2$ のとき、上段は $\frac1k=\frac12$、下段は $\frac1{k+2}=\frac14$。二本の帯の全長は等しいです。`,
      m`短い帯を重ねると、右に残る差は $\frac14$。通分した分子には $(k+2)-k=2$ が現れます。`,
      m`差を半分にすると $\frac18=\frac1{2\cdot4}$。一般にも $\frac1{k(k+2)}=\frac12(\frac1k-\frac1{k+2})$ です（$k$ は正の整数）。`,
    ],
    fractionStrips,
  ),
  "mb-telescoping": "existing",
  "mb-weighted-geometric": "existing",
  "mb-sequences-check": scene(
    "番号が一つ進むと、値はどう変わる？",
    [
      m`$a_n=3n-2$ では、番号 $n$ が $1$ 増えると値は $3$ 増えます。初項は $1$ です。`,
      m`第 $5$ 項までは $4$ 回進むので、$a_5=1+3\times4=13$ です。`,
    ],
    (t) => jumps([1, 4, 7, 10, 13], t, { showDifference: true, showIndices: true }),
  ),
  "mb-recurrence": scene(
    "出力を次の出発点にする",
    [
      "初項は $1$。今の値を $2$ 倍して $1$ を足します。",
      "第 $2$ 項は $3$。この $3$ を使うので、第 $3$ 項は $2\\times3+1=7$ です。",
    ],
    (t) => jumps([1, 3, 7], t, { showIndices: true }),
  ),
  "mb-recurrence-difference": scene(
    "一回ずつ異なる増分を足す",
    [
      "初項 $1$、$a_{n+1}=a_n+n$。第 $n$ 項から次に進む幅は $n$ です。",
      "第 $4$ 項までに進む幅は $1,2,3$ なので、$a_4=1+1+2+3=7$ です。",
    ],
    (t) => jumps([1, 2, 4, 7], t, { showDifference: true, showIndices: true }),
  ),
  "mb-affine-recurrence": "existing",
  "mb-sum-to-term": "existing",
  "mb-induction-identities": scene(
    "一つ先の和に一列をつけ足す",
    [
      "上の青緑の四列で $S_4=1+2+3+4$。次の和を作るため、その下に五個の列を用意します。",
      "一列つないでも最初の四列は同じです。一般に $S_{k+1}=S_k+(k+1)$ の $S_k$ に帰納法の仮定を使えます。",
    ],
    triangleSum,
  ),
  "mb-induction-properties": scene(
    "三個組を壊さずに次を作る",
    [
      "青緑の三個は $4^1-1$。次を作るには、この組を四組用意し、金色の三個を足します。",
      "全部で三個組が五つ。一般にも $4^{k+1}-1=4(4^k-1)+3$ なので、$4^k-1$ が $3$ の倍数なら次も倍数です。",
    ],
    groupsOfThree,
  ),
  "mb-recurrence-check": scene(
    "二つの規則の違いが出るのは？",
    [
      m`初項 $3$ に $5$ を足しても、$2$ 倍して $2$ を足しても、次の項は $8$ です。`,
      m`第 $3$ 項では、$8+5=13$ と $2\times8+2=18$ に分かれます。`,
    ],
    compareRecurrences,
  ),
  "mb-random-variable": "existing",
  "mb-expectation": scene(
    "等確率の得点を均等に分ける",
    [
      "四枚のカードの得点は $0,2,2,4$。各カードは等確率です。得点を一個ずつ積んで表します。",
      "右端の二個を左端へ移すと、四列が同じ高さ $2$ です。得点の合計を四枚に均した値が期待値です。",
    ],
    (t) => meanScores(t, false),
  ),
  "mb-variance": scene(
    "ずれた長さを正方形の面積にする",
    [
      "等確率のカードの得点は $0,2,2,4$。両端は平均 $2$ から反対向きに $2$ ずつ離れています。",
      m`ずれの二乗は正方形の面積 $4,0,0,4$。平均は $2$ です。得点の二乗の平均から平均点の二乗を引いても、$V(X)=6-2^2=2$ です。`,
    ],
    (t) => meanScores(t, true),
  ),
  "mb-random-transform": "existing",
  "mb-independent-sum": scene(
    "同じ行の積を足す",
    [
      "独立な $X,Y$ がそれぞれ $-1,1$ を等確率で取ります。四マスは各組の積 $XY$ で、どれも等確率です。",
      "どちらの行でも正負の積が打ち消し合い、$E(XY)=0$ です。一般に、独立な二つの変数では、平均との差の積の期待値が $0$ になります。",
    ],
    independentProducts,
  ),
  "mb-binomial-distribution": "existing",
  "mb-continuous-distribution": "existing",
  "mb-normal-distribution": "existing",
  "mb-distribution-conditions": scene(
    "玉を戻してから次の試行を始める",
    [
      "赤二個、青二個から等確率で一個を引きます。最初の赤の確率は $\\frac12$ です。",
      "赤が出た例です。戻す前は赤一個、青二個です。",
      "元の箱に戻してよく混ぜ、独立に引けば、毎回の赤の確率は同じです。回数を決めて繰り返すと赤の個数は二項分布に従います。",
    ],
    (t) => population(t, true),
  ),
  "mb-distributions-check": scene(
    "同じ値のカードを集める",
    [
      m`$4$ 枚のカードを同じ確率で引きます。数の種類とカードの枚数は同じですか。`,
      m`数は $3$ 種類でも、カードは $4$ 枚です。$5$ に集まる確率は $\frac14+\frac14=\frac12$ です。`,
    ],
    pointMass,
  ),
  "mb-sampling": scene(
    "母集団の名簿から標本を取り出す",
    [
      "全校生徒を十二個の点で表します。全員が載った名簿から、四人ずつのどの組も等確率になるように選びます。",
      "右は抽出された四人の一例です。図書室にいる人だけから選ぶと、そこに来ない人が初めから対象外になります。",
    ],
    (t) => population(t, false),
  ),
  "mb-sample-mean": "existing",
  "mb-binomial-normal": "existing",
  "mb-mean-interval": "existing",
  "mb-proportion-interval": scene(
    "標本比率の両側に幅を取る",
    [
      m`独立な無作為標本 $400$ 人中、賛成は $200$ 人。中心は標本比率 $0.5$、推定した標準誤差は $\sqrt{\frac{0.5(1-0.5)}{400}}=0.025$ です。`,
      m`成功・失敗が十分多いので正規近似します。左右に $1.96\times0.025=0.049$ ずつ取り、約 $95\%$ の信頼区間は $[0.451,0.549]$ です。`,
    ],
    proportionInterval,
  ),
  "mb-two-sided-test": scene(
    "両側の境界と観測されたずれを比べる",
    [
      m`帰無仮説の下で検定統計量は標準正規分布に従います。「異なる」を調べる有意水準 $5\%$ の検定では、両端に $2.5\%$ ずつ取ります。`,
      m`観測値 $z=2.4$ まで中心から測ると上側の境界 $1.96$ を越えます。この検定では帰無仮説を棄却します。`,
    ],
    (t) => testTail(t, true),
  ),
  "mb-one-sided-test": scene(
    "増加を調べる向きと観測値を比べる",
    [
      m`帰無仮説の下で統計量は標準正規分布に従います。増加を調べる有意水準 $5\%$ の棄却域は右端です。`,
      "観測値 $z=-2.4$ は左側です。右側の境界 $1.645$ を越えないので、この上側検定では帰無仮説を棄却しません。",
    ],
    (t) => testTail(t, false),
  ),
  "mb-inference-meaning": "existing",
  "mb-inference-check": scene(
    "標本は母集団の一部",
    [
      m`図書室の利用頻度を知りたいのは全校の $500$ 人です。名簿の一点が一人を表します。`,
      m`無作為に選んだ $50$ 人が標本です。右の人は全員、左の名簿にも載っています。`,
    ],
    schoolSample,
  ),
  "mb-compound-growth": "existing",
  "mb-balance-recurrence": "existing",
  "mb-data-function": "existing",
  "mb-residuals": "existing",
  "mb-survey-simulation": "existing",
  "mb-society-check": scene(
    "翌年、どこに利率を掛ける？",
    [
      m`元金 $20000$ 円、年率 $5\%$ です。単利では翌年も、元金だけに利息が付きます。`,
      m`複利では、前年の利息 $1000$ 円にも $5\%$ が付きます。この分だけ利息が $50$ 円増えます。`,
    ],
    interestBase,
  ),
};
