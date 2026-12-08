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
function jumps(values: number[], t: number, options: { fromZero?: boolean; showDifference?: boolean } = {}) {
  const lo = Math.min(0, ...values),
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
      {[...new Set(lo < 0 ? [0, ...values] : values)].map((v) => (
        <Tick key={v} x={x(v)} y={106} value={String(v)} />
      ))}
      {values.slice(1).map((v, i) => {
        const u = clamp(turn - i);
        const arc = sample(0, u, (k) => [
          mix(x(values[i]), x(v), k),
          106 - 48 * Math.sin(Math.PI * k),
        ]);
        return <g key={i}>
          <Trace points={arc} color={i % 2 === 0 ? teal : gold} />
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
      {values.map((v, i) => {
        const x = 56 + i * 69,
          y = 88;
        const width = Math.abs(d[i]) * 13;
        return (
          <g key={i}>
            <Line a={[x - 20, y]} b={[x + 20, y]} color={grid} />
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
      <Label at={[164, 25]} text="横線は平均 $2$" width={135} />
    </>
  );
}
function independentProducts(t: number) {
  const terms = [1, -1, -1, 1];
  const locations: Point[] = [
    [68, 49],
    [142, 49],
    [68, 108],
    [142, 108],
  ];
  return (
    <>
      <g opacity={1 - t}>
        <Label at={[21, 26]} text={m`$X\backslash Y$`} width={42} />
        {[-1, 1].map((v, i) => (
          <g key={v}>
            <Label at={[68 + 74 * i, 24]} text={"$" + v + "$"} />
            <Label at={[23, 49 + 59 * i]} text={"$" + v + "$"} />
          </g>
        ))}
      </g>
      {terms.map((sign, i) => {
        const destination: Point = [
          218 + (i === 0 || i === 1 ? 0 : 51),
          sign > 0 ? 60 : 99,
        ];
        const at = between(locations[i], destination, t);
        return (
          <g key={i}>
            <rect
              x={at[0] - 19}
              y={at[1] - 15}
              width="38"
              height="30"
              rx="5"
              stroke={sign > 0 ? teal : gold}
              fill={sign > 0 ? pale : "#f6ead4"}
            />
            <Label at={at} text={sign > 0 ? "$+1$" : "$-1$"} />
          </g>
        );
      })}
      {[218, 269].map((x) => (
        <Line key={x} a={[x, 76]} b={[x, 83]} color={grid} />
      ))}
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
function interval(t: number, proportion: boolean) {
  const center = proportion ? 0.5 : 50,
    half = proportion ? 0.049 : 1.96;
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
  // A discrete distribution on {0,1,2} above a uniform density on [0,2].
  const x = (v: number) => 80 + 77 * v;
  const lo = 1 - t * 0.46,
    hi = 1 + t * 0.46;
  return (
    <>
      <Line a={[56, 60]} b={[266, 60]} />
      {[0, 1, 2].map((v) => (
        <Dot key={v} at={[x(v), 60]} r={6} color={v === 1 ? teal : ink} />
      ))}
      <rect
        x={x(0)}
        y="91"
        width="154"
        height="37"
        fill="white"
        stroke={grid}
      />
      <rect
        x={x(lo)}
        y="91"
        width={x(hi) - x(lo)}
        height="37"
        fill={pale}
        stroke={teal}
      />
      {[lo, hi].map((v, i) => (
        <Line key={i} a={[x(v), 37]} b={[x(v), 132]} color={gold} dashed />
      ))}
      {[0, 1, 2].map((v) => (
        <Tick key={v} x={x(v)} y={129} value={String(v)} />
      ))}
    </>
  );
}
function runningGrowth(t: number) {
  const terms = [100, 110, 121],
    heights = terms.map((v) => v * 0.6);
  return (
    <>
      {terms.map((n, i) => {
        const amount = i === 0 ? 1 : clamp(t - (i - 1)),
          x = 57 + i * 96;
        return (
          <g key={n}>
            <Line a={[x - 22, 124]} b={[x + 22, 124]} />
            <rect
              x={x - 14}
              y={124 - amount * heights[i]}
              width="28"
              height={amount * heights[i]}
              fill={i === 0 ? teal : pale}
              stroke={teal}
            />
            {amount >= 1 && (
              <Label at={[x, 109 - heights[i]]} text={"$" + n + "$"} />
            )}
            <Label at={[x, 143]} text={i ? "$" + i + "$ 年後" : "元金"} />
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
    "項ではなく間の幅を比べる",
    [
      "数列 $2,5,8,11$ に合う規則を数直線上で調べます。",
      "間の幅がすべて $3$。初めの項から幅を何回足すかで、離れた項を求められます。",
    ],
    (t) => jumps([2, 5, 8, 11], t, { showDifference: true }),
  ),
  "mb-recurrence": scene(
    "出力を次の出発点にする",
    [
      "初項は $2$。今の値を $2$ 倍して $1$ 足す規則です。",
      "最初の更新で $2$ が $5$ になり、その $5$ を次の入力にして $11$ に着きます。",
    ],
    (t) => jumps([2, 5, 11], t),
  ),
  "mb-recurrence-difference": scene(
    "一回ずつ異なる増分を足す",
    [
      "初項 $2$、$a_{n+1}=a_n+n$。第1項から、番号に合わせた幅で進みます。",
      "移動した幅は $1,2,3$。第4項は $2+1+2+3=8$ です。",
    ],
    (t) => jumps([2, 3, 5, 8], t, { showDifference: true }),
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
    "増分が番号に依存する場合",
    [
      "初項が $4$、次の項へは $n$ を足します。移動する幅を調べます。",
      "第1項からの三つの幅は $1,2,3$。第4項は初項と増分の和 $4+1+2+3=10$ です。",
    ],
    (t) => jumps([4, 5, 7, 10], t, { showDifference: true }),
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
      "横に並べたカードは等確率で、得点は $0,2,2,4$。各列の横線は平均 $2$ の高さです。",
      "ずれの長さを一辺とする正方形を作ると、面積は $4,0,0,4$。正負で消えず、平均した分散は $2$ です。",
    ],
    (t) => meanScores(t, true),
  ),
  "mb-random-transform": "existing",
  "mb-independent-sum": scene(
    "独立な二つのずれの積を組にする",
    [
      "独立な $X,Y$ がそれぞれ $-1,1$ を等確率で取ります。四マスは各組の積 $XY$ で、どれも等確率です。",
      "正と負の積を組にすると、平均は $0$。独立な二つの中心化した変数では積の期待値が $0$ になり、和の分散の交差項が消えます。",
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
    "一点の確率と区間の面積を比べる",
    [
      "上は $0,1,2$ が等確率の離散分布、下は $0$ から $2$ の一様分布です。金色の線は値 $1$ にあります。",
      "線を左右に広げても、上で含む点は $1$ だけ。下の確率は帯の面積で、区間を一点に戻すと $0$ になります。",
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
    (t) => interval(t, true),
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
    "標本平均を中心に区間を作る",
    [
      "正規母集団から独立に抽出した $100$ 個の標本平均が $50$。母標準偏差は既知の $10$ なので、平均の標準誤差は $1$ です。",
      m`標本平均から両側に $1.96$ ずつ取った区間 $[48.04,51.96]$ が、母平均の約 $95\%$ 信頼区間です。`,
    ],
    (t) => interval(t, false),
  ),
  "mb-compound-growth": "existing",
  "mb-balance-recurrence": "existing",
  "mb-data-function": "existing",
  "mb-residuals": "existing",
  "mb-survey-simulation": "existing",
  "mb-society-check": scene(
    "利息を付ける元の額を更新する",
    [
      m`元金 $100$ 万円、年利 $10\%$ の複利です。途中の出入金はありません。`,
      "一年後は $110$ 万円。翌年の利息は、この残高全体を基準にします。",
      "二年目の利息は $11$ 万円。一定額ずつ増える場合と異なり、残高が毎年 $1.1$ 倍になります。",
    ],
    runningGrowth,
  ),
};
