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

const m = String.raw;
type Corner = [number, number, number];
const iso = ([x, y, z]: Corner): Point => [x + 0.53 * y, z + 0.38 * y];
function block(p: Plot, origin: Corner, size: Corner, fills: string[]) {
  const pt = (i: number, j: number, k: number): Point =>
    iso([
      origin[0] + i * size[0],
      origin[1] + j * size[1],
      origin[2] + k * size[2],
    ]);
  return (
    <>
      {p.area(
        [pt(0, 0, 0), pt(1, 0, 0), pt(1, 0, 1), pt(0, 0, 1)],
        fills[0],
        navy,
      )}
      {p.area(
        [pt(1, 0, 0), pt(1, 1, 0), pt(1, 1, 1), pt(1, 0, 1)],
        fills[1],
        navy,
      )}
      {p.area(
        [pt(0, 0, 1), pt(1, 0, 1), pt(1, 1, 1), pt(0, 1, 1)],
        fills[2],
        navy,
      )}
    </>
  );
}
const cubeColors = [
  ["#d8eded", "#a8d1cd", "#e7f3f0"],
  ["#eed9b4", "#d6b97e", "#f7ecd5"],
  ["#b8d2e0", "#8cb0c4", "#d6e6ed"],
  ["#b9bdce", "#9a9fb7", "#dce0ec"],
];
function cube(p: Plot, t: number) {
  const gap = 0.62 * part(t);
  return (
    <>
      {indexed(
        [1, 0].flatMap((y) =>
          [0, 1].flatMap((z) =>
            [0, 1].map((x) =>
              block(
                p,
                [x * (2 + gap), y * (2 + gap), z * (2 + gap)],
                [x ? 1 : 2, y ? 1 : 2, z ? 1 : 2],
                cubeColors[x + y + z],
              ),
            ),
          ),
        ),
      )}
      {p.label([1, -0.36], "a")}
      {p.label([2.5 + gap, -0.36], "b")}
    </>
  );
}
function shell(p: Plot, t: number) {
  const open = part(t, 1),
    lifted = part(t);
  return (
    <>
      {block(p, [0, 1 + 0.45 * open, 0], [1, 2, 1], cubeColors[2])}
      {block(p, [0, 0, 1 + 0.5 * open], [1, 3, 2], cubeColors[1])}
      {block(p, [1 + 0.65 * open, 0, 0], [2, 3, 3], cubeColors[0])}
      <g opacity={1 - lifted}>
        {block(p, [-0.8 * lifted, -0.4 * lifted, 0], [1, 1, 1], cubeColors[3])}
      </g>
      {t === 0 ? <>
        {p.label(iso([0.5,0,0]), "b", 0, 13)}
        {p.label(iso([3,3,1.5]), "a", 13)}
      </> : p.label([2 + 0.65 * open, -0.36], "a-b", 0, 0, 48)}
    </>
  );
}
function routes(n: number, k: number, t: number, p: Plot) {
  const X = (row: number) => 1.5 * row;
  // A rising segment chooses 1 and a level segment chooses x.
  const at = (row: number, ones: number): Point => [X(row), ones * 0.97];
  const paths: number[][] = [];
  function visit(path: number[], ones: number) {
    if (path.length === n) {
      if (ones === k) paths.push(path);
      return;
    }
    visit([...path, 0], ones);
    visit([...path, 1], ones + 1);
  }
  visit([], 0);
  const counts = (row: number, ones: number) =>
    paths.filter(
      (path) => path.slice(0, row).reduce((sum, v) => sum + v, 0) === ones,
    ).length;
  // Nodes show partial paths arriving there. Counts at a shared node add,
  // even though the following section of the paths lies on the same line.
  const incoming = (row: number, ones: number): number =>
    ones < 0 || ones > row
      ? 0
      : ones === 0 || ones === row
        ? 1
        : incoming(row - 1, ones - 1) + incoming(row - 1, ones);
  return (
    <>
      {indexed(
        Array.from({ length: n }, (_, r) =>
          indexed(
            Array.from({ length: r + 1 }, (_, j) => (
              <>
                {p.line(at(r, j), at(r + 1, j), grey, 1)}
                {p.line(at(r, j), at(r + 1, j + 1), grey, 1)}
              </>
            )),
          ),
        ),
      )}
      {indexed(
        paths.map((choices, index) => {
          const position = Math.min(
            n,
            Math.max(0, (t === 0 ? 0 : index === 0 ? part(t) : part(t, 1)) * n),
          );
          let ones = 0;
          return indexed(
            choices.map((next, row) => {
              const from = at(row, ones);
              ones += next;
              const to = at(row + 1, ones),
                s = part(position, row);
              return s
                ? p.line(
                    from,
                    [between(from[0], to[0], s), between(from[1], to[1], s)],
                    index === 0 ? gold : teal,
                    index === 0 ? 3 : 2.6,
                  )
                : null;
            }),
          );
        }),
      )}
      {p.dot(at(0, 0), navy)}
      {/* A count replaces the dot as soon as the paths reach that column. */}
      {t < 2 && p.dot(at(n, k), teal)}
      {t > 1 && (
        <g>
          {indexed(
            Array.from({ length: n }, (_, r) =>
              indexed(
                Array.from({ length: r + 2 }, (_, j) => {
                  const row = r + 1;
                  if (row > n * part(t, 1) || !counts(row, j)) return null;
                  const position = at(row, j);
                  return (
                    <>
                      {p.dot(position, navy, 8, true)}
                      {p.label(position, String(incoming(row, j)), 0, 0, 22)}
                    </>
                  );
                }),
              ),
            ),
          )}
        </g>
      )}
      {t === 0 && <>
        {p.label([0.74, 0], "x", 0, 13)}
        {p.label([0.74, 0.48], "1", -5, -8)}
      </>}
      {p.label(at(n, k), n - k === 1 ? "x" : "x^{" + (n - k) + "}", 23, -2, 35)}
    </>
  );
}
function quotient(p: Plot, t: number) {
  const s = part(t);
  return (
    <>
      {p.box(0, 0, 3, 4, pale)}
      {p.box(3 + 0.6 * (1 - s), 0, 2, 4, sand, gold)}
      {p.line([0, 1], [3, 1], navy, 1.2)}
      {p.line([3 + 0.6 * (1 - s), 1], [5 + 0.6 * (1 - s), 1], navy, 1.2)}
      {p.label([1.5, 2.5], "x^2")}
      {p.label([1.5, 0.5], "x")}
      {p.label([4 + 0.6 * (1 - s), 2.5], "2x")}
      {p.label([4 + 0.6 * (1 - s), 0.5], "2")}
      {p.label([-0.46, 2], "x+1", -10, 0, 52)}
      {p.label([1.5, -0.34], "x")}
      {p.label([4 + 0.6 * (1 - s), -0.34], "2")}
    </>
  );
}
function rearrangeDifference(p: Plot, t: number) {
  // A square of side 4 minus the top-right unit square. Turn the upper
  // 3-by-1 strip and place it to the right of the 4-by-3 rectangle.
  const s = part(t),
    angle = (-s * Math.PI) / 2;
  const center: Point = [
    between(1.5, 4.5, s),
    between(3.5, 1.5, s) + 0.7 * Math.sin(s * Math.PI),
  ];
  const rotated: Point[] = [
    [-1.5, -0.5],
    [1.5, -0.5],
    [1.5, 0.5],
    [-1.5, 0.5],
  ].map(([x, y]) => [
    center[0] + x * Math.cos(angle) - y * Math.sin(angle),
    center[1] + x * Math.sin(angle) + y * Math.cos(angle),
  ]);
  return (
    <>
      {p.box(0, 0, 4, 3, pale)}
      {p.area(rotated, sand, gold)}
      {p.label([2, 1.45], "x(x-1)", 0, 0, 86)}
      {p.label([2, -0.4], "x")}
      {p.label([-0.48, 1.5], "x-1", -6, 0, 45)}
    </>
  );
}
function cutStrips(p: Plot, t: number, division: boolean) {
  const s = part(t),
    unit = division ? 2 : 3,
    total = division ? 4 : 6;
  return (
    <>
      {p.box(0, 1, total, 0.72, pale)}
      {p.box(0, 1, unit, 0.72, pale)}
      {p.box(
        between(0, division ? unit : total - unit, s),
        between(-0.45, 1, s),
        unit,
        0.72,
        sand,
        gold,
      )}
      {p.label(
        [total / 2, 2.1],
        division ? "\\frac{x}{2}" : "\\frac1x",
        0,
        0,
        64,
      )}
      {p.label(
        [
          between(0, division ? unit : total - unit, s) + unit / 2,
          between(-0.85, 0.6, s),
        ],
        division ? "\\frac{x}{4}" : "\\frac1{2x}",
        0,
        0,
        60,
      )}
    </>
  );
}
function linearComparison(p: Plot, t: number) {
  const x = along([-1, 1.5, 1.5], t),
    s = part(t, 1);
  return (
    <>
      {p.axes()}
      {p.curve((x) => 2 * x + 1, -1.4, 1.6, teal)}
      {s<1 && p.curve((x) => (1 + s) * x + 1, -1.4, 1.6, gold, 2)}
      {p.line([x, 0], [x, 2 * x + 1], grey, 1, true)}
      {p.dot([x, 2 * x + 1], teal)}
      {p.dot([x, (1 + s) * x + 1], gold, 3)}
      {p.label([1.6, 4.2], m`\color{#176c82}{2x+1}`, 31, -6, 58)}
      {s < 0.98 && p.label([1.6, (1+s)*1.6+1], m`\color{#936114}{ax+1}`, 31, 12, 60)}
    </>
  );
}
function differenceSquares(p: Plot, t: number) {
  // Four rectangles of side lengths 3 and 1 fill the border between
  // the concentric squares of sides 4 and 2.
  const gap = 0.36 * part(t);
  return (
    <>
      {p.box(-gap, 3 + gap, 3, 1, pale)}
      {p.box(3 + gap, 1 + gap, 1, 3, sand, gold)}
      {p.box(1 + gap, -gap, 3, 1, pale)}
      {p.box(-gap, -gap, 1, 3, sand, gold)}
      {p.box(1, 1, 2, 2, "none", grey)}
      {p.label([2, 2], "a-b")}
      {t === 0 ? p.label([2, 0], "a+b", 0, 12) : <>
        {p.label([1.5-gap, 4+gap], "a", 0, -10)}
        {p.label([-gap, 3.5+gap], "b", -10)}
      </>}
    </>
  );
}
function squareGap(p: Plot, t: number) {
  const a = 3, b = between(1, a, part(t, 1)), d = a - b;
  // Move around the first square, then remove the seam of the new rectangle.
  const move = part(t), x = between(a+.5, 0, part(2*move,1)), y = a*part(2*move);
  return (
    <>
      {move===0 ? <>
        {p.box(0, 0, a, a)}
        {p.box(x, y, b, b)}
        {p.label([a/2, a/2], "a^2")}
        {p.label([x+b/2, b/2], "b^2")}
      </> : <>
        {p.box(0, 0, a, b)}
        {p.box(0, b, b, move===1 ? a : d)}
        {move<1 && p.box(x, y, b, b)}
        {d>0 && p.box(b, b, d, d, sand, gold)}
        {p.label([a/2, b/2], "ab")}
        {move===1 && p.label([b/2, b+a/2], "ab")}
        {move===1 && d>.08 && <>
          {p.line([b+d/2,b+d/2],[a+.65,b+d/2],gold,1.3)}
          {p.label([a+.65,b+d/2], "(a-b)^2", 29, 0, 58)}
        </>}
      </>}
      {p.label([a/2,0], "a", 0, 14)}
      {move===0 ? p.label([x+b/2,0], "b", 0, 14) : p.label([0,b/2], "b", -12)}
    </>
  );
}
function fixedArea(p: Plot, t: number) {
  const w = along([4, 2, 1], t),
    h = 4 / w;
  return (
    <>
      {p.box(0, 0, w, h, pale)}
      {p.label([w / 2, -0.35], Number.isInteger(t) ? `x=${w}` : "x", 0, 1, 50)}
      {p.label([0, h / 2], Number.isInteger(t) ? `\\tfrac4x=${h}` : "\\tfrac4x", -29, 2, 58)}
      {p.dot([w, h], gold)}
      {p.curve((x) => 4 / x, 1, 4, gold, 1.25)}
    </>
  );
}
function complexTurn(p: Plot, t: number) {
  const theta = (t * Math.PI) / 2,
    pt: Point = [Math.cos(theta), Math.sin(theta)];
  return (
    <>
      {p.axes("\\mathrm{Re}", "\\mathrm{Im}")}
      {p.circle([0, 0], 1, "#c3d1db")}
      {p.arc([0, 0], 1, 0, theta, gold)}
      {p.arrow([0, 0], pt)}
      {p.dot(pt, teal, 3)}
      {p.label([1, 0], "1", 2, 14)}
      {p.label([0, 1], "i", 8, -6)}
      {p.label([-1, 0], "-1", -2, 14)}
    </>
  );
}
function complexAdd(p: Plot, t: number) {
  const s = part(t),
    second = part(t, 1),
    base: Point = [2 * s, s],
    end: Point = [2 * s - 1, s + 2];
  return (
    <>
      {p.axes("\\mathrm{Re}", "\\mathrm{Im}")}
      {p.arrow([0, 0], [2, 1])}
      {p.arrow(base, end, gold)}
      {second > 0 && p.arrow([0, 0], [second, 3 * second], navy)}
      {p.dot([2, 1])}
      {p.dot(end, gold)}
      {p.label([2,1], "2+i", 10, 13, 48)}
      {t === 0 && p.label(end, "-1+2i", -33, -9, 68)}
      {t === 2 && p.label(end, "1+3i", 28, -6, 55)}
    </>
  );
}

function zeros(p: Plot, t: number, mode: "solve" | "build" | "cubic") {
  const cubic = mode === "cubic",
    roots = cubic ? [-1, 0, 2] : [-1, 2];
  const f = (x: number) => (cubic ? (x + 1) * x * (x - 2) : (x + 1) * (x - 2));
  const x = along(cubic ? [-1, 0, 2] : [-1, 2], t),
    end = mode === "build" ? between(-1.4, 2.45, part(t)) : 2.45;
  return (
    <>
      {p.axes()}
      {p.curve(f, -1.4, end, teal)}
      {indexed(
        roots.map((r) => (
          <>
            {p.dot([r, 0], gold, 3)}
            {p.label([r, 0], String(r), r<0?-13:12, cubic&&r<=0?-15:14)}
          </>
        )),
      )}
      {mode !== "build" && (
        <>
          {p.line([x, 0], [x, f(x)], grey, 1, true)}
          {p.dot([x, f(x)], teal)}
        </>
      )}
    </>
  );
}
function discriminant(p: Plot, t: number) {
  const k = along([-1, 0, 1], t);
  return (
    <>
      {p.axes()}
      {p.curve((x) => x * x + k, -1.72, 1.72)}
      {k <= 0 &&
        indexed(
          (k === 0 ? [0] : [-Math.sqrt(-k), Math.sqrt(-k)]).map((x) =>
            p.dot([x, 0], gold),
          ),
        )}
      {p.dot([0, k], teal, 3)}
      {Number.isInteger(t) && p.label([0,k], `(0,${k})`, 36, 13, 58)}
    </>
  );
}
function expandRoots(p: Plot, t: number) {
  const margin = 0.45 * (1 - part(t));
  return (
    <>
      {p.box(0, 0, 2, 2, pale)}
      {p.box(2 + margin, 0, 1, 2, sand, gold)}
      {p.box(0, 2 + margin, 2, 3, sand, gold)}
      {p.box(2 + margin, 2 + margin, 1, 3, "#dfe6ef", navy)}
      {p.label([1, 1], "x^2")}
      {p.label([2.5 + margin, 1], "x")}
      {p.label([1, 3.5 + margin], "3x")}
      {p.label([2.5 + margin, 3.5 + margin], "3")}
    </>
  );
}
function divideValue(p: Plot, t: number, remainder: number) {
  const x = between(2.6, 1, part(t)),
    f = (a: number) => (a - 1) * (a + 1) + remainder;
  return (
    <>
      {p.axes()}
      {p.curve(f, -1.75, 2.6)}
      {p.line([-0.6, remainder], [2.65, remainder], gold, 1.4, true)}
      {p.line([x, remainder], [x, f(x)], navy, 3)}
      {p.dot([x, f(x)], teal)}
      {p.dot([1, remainder], gold, 3)}
      {t === 1 && p.label([1,remainder], `(1,${remainder})`, 24, -11, 48)}
      {p.label([1, 0], "1", 0, 14)}
    </>
  );
}
export const algebraOperations: OperationMap = {
  "cubic-expansion": scene(
    "立方体を八つに分ける",
    [
      m`各辺を正の長さ $a,b$ に分けます。立方体の体積は $(a+b)^3$ です。`,
      m`縦・横・高さのどれを $b$ にするかで、$a^2b$ の直方体が三つできます。一辺だけ $a$ にした $ab^2$ も三つです。`,
    ],
    [-0.5, 6, -0.5, 5.5],
    cube,
  ),
  "cubic-factorization": scene(
    "小さな立方体を抜き取る",
    [
      m`一辺 $a$ の立方体の角から、一辺 $b$ の立方体を取り除きます。図では $a>b>0$ です。`,
      m`残った体積は $a^3-b^3$。残りを三つの直方体に分けます。`,
      m`どれも一方向の長さは $a-b$。それに垂直な面の面積が $a^2,ab,b^2$ です。`,
    ],
    [-0.6, 5.8, -0.5, 5.5],
    shell,
  ),
  "binomial-meaning": scene(
    "同じ項に着く選び方",
    [
      m`$(x+1)^3$ の三つの括弧を左から選びます。横に進むと $x$、右上へ進むと $1$ を選びます。`,
      m`上がるのが一度、横へ進むのが二度なら $x^2$ になります。`,
      m`一度上がる位置は三通り。三本の経路が同じ $x^2$ に着くので、係数は $3$ です。`,
    ],
    [-0.2, 5.3, -0.3, 3.3],
    (p, t) => routes(3, 1, t, p),
  ),
  "binomial-coefficient": scene(
    "欲しい次数に着く経路",
    [
      m`$(x+1)^4$ の $x^2$ の項を探します。横は $x$ を、右上は $1$ を選ぶ一手です。`,
      m`四回のうち二回が横なら、残り二回が右上。終点が決まります。`,
      m`その終点へ行く経路は $ {}_4 C_2=6$ 本。$x^2$ の係数は $6$ です。`,
    ],
    [-0.2, 6.9, -0.3, 4.3],
    (p, t) => routes(4, 2, t, p),
  ),
  "polynomial-division": scene(
    "同じ高さで横に並べる",
    [
      m`$x>0$ として、$x^2+3x+2$ の面積を高さ $x+1$ の帯にそろえます。`,
      m`$x^2+x$ の帯の幅は $x$、残る $2x+2$ の幅は $2$。並べた幅 $x+2$ が商です。`,
    ],
    [-1, 6, -0.65, 4.3],
    quotient,
  ),
  rational: scene(
    "面積を高さで割って幅を読む",
    [
      m`図では $x>1$。一辺 $x$ の正方形から、一辺 $1$ の正方形を除きます。`,
      m`上の細い帯を回すと、高さ $x-1$、幅 $x+1$。式では $x\ne1$ のとき $(x^2-1)\div(x-1)=x+1$ です。`,
    ],
    [-1, 5.7, -0.65, 4.7],
    rearrangeDifference,
  ),
  "rational-product": scene(
    "割る長さがいくつ入るか",
    [
      m`$x>0$ として、長さ $\frac{x}{2}$ の帯に $\frac{x}{4}$ がいくつ入るかを考えます。`,
      m`半分ずつ二つ入ります。$\frac{x}{2}\div\frac{x}{4}=\frac{x}{2}\times\frac4x=2$ です。`,
    ],
    [-0.5, 4.5, -1.4, 2.8],
    (p, t) => cutStrips(p, t, true),
  ),
  "rational-sum": scene(
    "同じ大きさの単位で引く",
    [
      m`$x>0$。長さ $\frac1x$ の帯から、長さ $\frac1{2x}$ の帯を引きます。`,
      m`大きい帯は小さい帯二つ分。一つ分を重ねて除くと、$\frac1{2x}$ が残ります。`,
    ],
    [-0.4, 6.4, -1.35, 2.6],
    (p, t) => cutStrips(p, t, false),
  ),
  identities: scene(
    "どの入力でも同じ高さになる条件",
    [
      m`$y=2x+1$ と $y=ax+1$ は、どんな $a$ でも $x=0$ で高さが $1$ です。`,
      m`$a=1$ のまま $x$ を動かすと、傾きが違うので高さがずれます。`,
      m`$a=2$ にそろえると二直線が重なります。傾きも切片も同じなら、どの入力でも高さは同じです。`,
    ],
    [-1.65, 2, -2, 4.6],
    linearComparison,
  ),
  equalities: scene(
    "二つの正方形の面積の差",
    [
      m`$a>b>0$ のとき、一辺 $a+b$ の正方形から中央の一辺 $a-b$ の正方形を除きます。`,
      m`周りは縦横が $a,b$ の長方形四枚。面積の差は $4ab$ です。`,
    ],
    [-0.65, 4.65, -0.65, 4.65],
    differenceSquares,
  ),
  inequalities: scene(
    "差はどんな面積か",
    [
      m`$a\ge b>0$ とします。二つの正方形の面積の和 $a^2+b^2$ と $2ab$ の差を考えます。`,
      m`小さい正方形を上に移すと、面積 $ab$ の長方形が二枚。残る正方形の一辺は $a-b$ です。`,
      m`$b=a$ にすると残りは消えます。実数 $a,b$ ならいつでも $a^2+b^2-2ab=(a-b)^2\ge0$ です。`,
    ],
    [-0.8, 6, -0.7, 6.4],
    squareGap,
  ),
  amgm: scene(
    "二辺の和が最小になる形",
    [
      m`辺が $4,1$ の長方形を、面積 $4$ のまま変形します。正の二辺 $x,\frac4x$ の和は、相加相乗平均より $2\sqrt4=4$ 以上です。`,
      m`等号は二辺が等しいときだけ。正方形では $x=\frac4x=2$ となり、和は最小値 $4$ をとります。`,
      m`縦と横が最初と入れ替わり、辺は $1,4$。面積は $4$ のまま、和は $5$ です。`,
    ],
    [-0.5, 5.1, -0.65, 4.5],
    fixedArea,
  ),
  "chapter-one-check": scene(
    "積から係数を取り出す",
    [
      m`$(x+1)^3$ の $x$ の係数を求めます。一つの括弧につき、横は $x$、右上は $1$ です。`,
      m`$x$ を一度選ぶ経路の終点を決めます。`,
      m`横へ進む場所が三通り。同じ $x$ が三つ集まります。`,
    ],
    [-0.2, 5.4, -0.3, 3.3],
    (p, t) => routes(3, 2, t, p),
  ),
  "complex-numbers": scene(
    "二回掛けると符号が変わる",
    [
      m`横に実部、縦に虚部をとると $1$ は右、$i$ は上にあります。`,
      m`$1$ に $i$ を掛けると $i$。矢印は直角だけ左に回ります。`,
      m`もう一度 $i$ を掛けると $i^2=-1$。右向きだった矢印が左向きになります。`,
    ],
    [-1.6, 1.6, -1.28, 1.38],
    complexTurn,
  ),
  "complex-arithmetic": scene(
    "実部と虚部をそれぞれ足す",
    [
      m`横を実部、縦を虚部として $2+i$ と $-1+2i$ を二つの移動で表します。`,
      m`二つ目の移動を一つ目の先につなぎます。横の変化も縦の変化も保ちます。`,
      m`合わせた移動は右へ $1$、上へ $3$。和は $1+3i$ です。`,
    ],
    [-1.7, 2.85, -0.55, 3.6],
    complexAdd,
  ),
  "quadratic-equations": scene(
    "積が0になる入力を探す",
    [
      m`$y=(x+1)(x-2)$ の曲線で、$x=-1$ では一つ目の因数が $0$ です。`,
      m`もう一方が $0$ になる $x=2$ でも横軸に届きます。この二つが方程式の解です。`,
    ],
    [-1.75, 2.85, -2.8, 2.3],
    (p, t) => zeros(p, t, "solve"),
  ),
  discriminant: scene(
    "二つの交点が一つになるとき",
    [
      m`$y=x^2+k$ で $k=-1$。横軸との二つの交点が、二つの実数解です。`,
      m`$k=0$ まで持ち上げると二点が重なります。判別式 $D=-4k$ も $0$ です。`,
      m`$k=1$ では交点が消えます。$D<0$ で実数解がない場合です。`,
    ],
    [-2, 2, -1.4, 4.2],
    discriminant,
  ),
  "root-relations": scene(
    "二つの因数から係数を組み立てる",
    [
      m`$(x+1)(x+3)$ を長方形の面積で見ます。図は $x>0$ の例です。`,
      m`二つの帯は $x+3x=4x$、角は $1\cdot3=3$。二解 $-1,-3$ の和の符号を変えた数と積が係数に出ます。`,
    ],
    [-0.4, 4, -0.4, 5.9],
    expandRoots,
  ),
  "equation-from-roots": scene(
    "指定した二点で高さを0にする",
    [
      m`解を $-1,2$ にするには、それぞれで消える $x+1$ と $x-2$ を選びます。`,
      m`二つの因数の積を描くと、指定した二点で横軸を通ります。$(x+1)(x-2)=0$ が求める方程式の一つです。`,
    ],
    [-1.75, 2.85, -2.8, 2.3],
    (p, t) => zeros(p, t, "build"),
  ),
  "remainder-theorem": scene(
    "割る式が0になる入力に寄せる",
    [
      m`$P(x)=(x-1)(x+1)+2$。曲線と高さ $2$ の線の間の差は $(x-1)(x+1)$ です。`,
      m`$x=1$ で差が消え、$P(1)=2$ が残ります。これが $x-1$ で割った余りです。`,
    ],
    [-1.9, 3, -0.6, 8],
    (p, t) => divideValue(p, t, 2),
  ),
  "factor-theorem": scene(
    "余りが0なら横軸に届く",
    [
      m`$P(x)=x^2-1$ の高さを、割る式 $x-1$ が $0$ になる入力まで追います。`,
      m`$P(1)=0$。$x-1$ で割った余りが $0$ なので、$x-1$ は因数です。`,
    ],
    [-1.9, 3, -1.4, 6.3],
    (p, t) => divideValue(p, t, 0),
  ),
  "higher-equations": scene(
    "一つの解で次数を下げる",
    [
      m`$P(x)=x^3-x^2-2x$。$P(-1)=0$ なので $x+1$ を因数に取り出せます。`,
      m`残った商は $x^2-2x=x(x-2)$。その一つ目の因数は $x=0$ で消えます。`,
      m`もう一つは $x=2$ で消えます。三点が元の三次関数の横軸との交点です。`,
    ],
    [-1.8, 2.9, -2.8, 4.8],
    (p, t) => zeros(p, t, "cubic"),
  ),
  "chapter-two-check": scene(
    "解の個数を頂点で判断する",
    [
      m`$y=x^2+k$ の $k$ を動かします。$k=-1$ では頂点が横軸より下にあり、交点は二つです。`,
      m`$k=0$ で頂点が横軸に重なります。交点は一つで、$x=0$ が重解です。`,
      m`$k=1$ では頂点が横軸より上です。放物線は上に開くので、$x^2+1=0$ に実数解はありません。`,
    ],
    [-2, 2, -1.4, 4.2],
    discriminant,
  ),
};
