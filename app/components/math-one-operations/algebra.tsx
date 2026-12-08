import {
  amber,
  blue,
  Card,
  Dot,
  lightAmber,
  lightBlue,
  lineX,
  MathLabel,
  mix,
  m,
  NumberLine,
  point,
  scene,
  Segment,
  Word,
} from "./drawing";
import type { Point } from "./drawing";

// Dissect a rectangle. The pieces keep their dimensions while they move together or apart.
function productTiles(
  t: number,
  hLabels: string[],
  vLabels: string[],
  widthUnits: number[],
  heightUnits: number[],
  products: string[],
  assemble: boolean,
) {
  const scale = Math.min(1, 104 / heightUnits.reduce((a, b) => a + b, 0));
  const widths = widthUnits.map((v) => v * scale),
    heights = heightUnits.map((v) => v * scale);
  const gap = 16 * (assemble ? 1 - t : t);
  const left =
    (320 - widths.reduce((a, b) => a + b, 0) - gap * (widths.length - 1)) / 2 +
    10;
  const top =
    (164 - heights.reduce((a, b) => a + b, 0) - gap * (heights.length - 1)) /
      2 +
    6;
  let y = top;
  return heights.map((h, row) => {
    let x = left;
    const rowY = y;
    y += h + gap;
    return (
      <g key={row}>
        <MathLabel
          p={[left - 27, rowY + h / 2]}
          tex={vLabels[row]}
          width={49}
        />
        {widths.map((w, col) => {
          const colX = x;
          x += w + gap;
          return (
            <g key={col}>
              <rect
                x={colX}
                y={rowY}
                width={w}
                height={h}
                fill={row === col ? lightBlue : lightAmber}
                stroke={row === col ? blue : amber}
              />
              <MathLabel
                p={[colX + w / 2, rowY + h / 2]}
                tex={products[row * widths.length + col]}
                width={w}
              />
              {row === 0 && (
                <MathLabel
                  p={[colX + w / 2, top - 15]}
                  tex={hLabels[col]}
                  width={w}
                />
              )}
            </g>
          );
        })}
      </g>
    );
  });
}
function groupPowers(t: number) {
  const factors = ["-2", "x", "x", "x", "y", "y"];
  const targets = [42, 160, 195, 230, 77, 112];
  return (
    <>
      {factors.map((f, i) => (
        <Card
          key={i}
          p={[
            mix(36 + 48 * i, targets[i], t),
            mix(49, f === "x" ? 64 : 108, t),
          ]}
          value={f}
          width={32}
          color={f === "x" ? blue : amber}
          fill={f === "x" ? lightBlue : lightAmber}
        />
      ))}
      <g opacity={t}>
        <Word p={[76, 142]}>係数</Word>
        <MathLabel p={[198, 101]} tex="x^3" />
      </g>
    </>
  );
}
function sharedLength(t: number, grouped: boolean) {
  return grouped
    ? productTiles(
        t,
        ["x", "2"],
        ["y", "3"],
        [76, 38],
        [57, 57],
        ["xy", "2y", "3x", "6"],
        true,
      )
    : productTiles(
        t,
        ["2x", "3"],
        ["3x"],
        [72, 54],
        [108],
        [m`6x^2`, "9x"],
        true,
      );
}
function scope(t: number) {
  return (
    <>
      <Word p={[160, 22]}>二乗する数</Word>
      <MathLabel p={[160, 50]} tex="(-3)^2" />
      {[0, 1].map((i) => (
        <Card
          key={i}
          p={point([i ? 182 : 138, 88], [i ? 223 : 99, 99], t)}
          value="-3"
          width={37}
        />
      ))}
      <MathLabel p={[160, 97]} tex={m`\times`} width={24} />
      <g opacity={t}>
        <MathLabel p={[160, 139]} tex="=9" />
      </g>
    </>
  );
}
function opposingAreas(t: number) {
  const a = 84,
    b = 44;
  return (
    <>
      <g opacity={1 - t}>
        <MathLabel p={[82, 20]} tex="a" width={22} />
        <MathLabel p={[146, 20]} tex="b" width={22} />
        <MathLabel p={[23, 80]} tex="a" width={22} />
        <MathLabel p={[22, 133]} tex="-b" width={33} />
      </g>
      {[
        [40, 38, a, a, "a^2", blue],
        [124, 38, b, a, "ab", amber],
        [40, 122, a, 22, "-ab", amber],
        [124, 122, b, 22, "-b^2", blue],
      ].map(([x, y, w, h, tex, c], i) => {
        // These are signed products in a multiplication table; cell area does not encode a negative number.
        const px = mix(Number(x), i === 1 || i === 2 ? 215 : Number(x), t),
          py = mix(Number(y), i === 1 ? 49 : i === 2 ? 86 : Number(y), t);
        return (
          <g key={i}>
            <rect
              x={px}
              y={py}
              width={i === 1 || i === 2 ? mix(Number(w), 65, t) : Number(w)}
              height={i === 1 || i === 2 ? mix(Number(h), 31, t) : Number(h)}
              fill={c === blue ? lightBlue : lightAmber}
              stroke={String(c)}
            />
            <MathLabel
              p={[
                px +
                  (i === 1 || i === 2 ? mix(Number(w), 65, t) : Number(w)) / 2,
                py +
                  (i === 1 || i === 2 ? mix(Number(h), 31, t) : Number(h)) / 2,
              ]}
              tex={String(tex)}
            />
          </g>
        );
      })}
      <g opacity={t}>
        <MathLabel p={[247, 135]} tex="ab-ab=0" width={110} />
      </g>
    </>
  );
}
function movingPairs(t: number) {
  const terms = ["3x^2", "-2x", "5x", "-x^2"];
  const dest: Point[] = [
    [66, 49],
    [190, 111],
    [247, 111],
    [123, 49],
  ];
  return (
    <>
      {terms.map((s, i) => (
        <Card
          key={s}
          p={point([51 + 72 * i, 80], dest[i], t)}
          value={s}
          width={55}
          color={i === 0 || i === 3 ? blue : amber}
          fill={i === 0 || i === 3 ? lightBlue : lightAmber}
        />
      ))}
      <g opacity={t}>
        <MathLabel p={[93, 86]} tex="2x^2" />
        <MathLabel p={[217, 145]} tex="3x" />
      </g>
    </>
  );
}
function twoRoots(t: number) {
  const x = (v: number) => lineX(v, -4, 4);
  return (
    <>
      <NumberLine min={-4} max={4} ticks={[-3, 0, 3]} />
      {[-1, 1].map((sign) => (
        <g key={sign}>
          <Segment
            a={[x(0), 74]}
            b={[x(sign * 3 * t), 74]}
            color={sign < 0 ? amber : blue}
          />
          <Dot p={[x(sign * 3 * t), 74]} color={sign < 0 ? amber : blue} />
        </g>
      ))}
      <g opacity={t}>
        <MathLabel p={[x(-3), 44]} tex="(-3)^2=9" width={90} />
        <MathLabel p={[x(3), 44]} tex="3^2=9" width={80} />
      </g>
    </>
  );
}
function decimalPlaces(t: number) {
  // One fixed decimal boundary, with the second repeating digit pair sliding two places.
  const x0 = 123,
    dx = 21,
    start = 52;
  return (
    <>
      {[0, 1].map((row) => (
        <g key={row}>
          {(!row || t === 0 || t === 1) && (
            <MathLabel p={[35, row ? 104 : start]} tex={row && t === 1 ? "100a=" : "a="} />
          )}
          {row && t > 0 && t < 1
            ? <Segment a={[x0, 116]} b={[x0, 123]} color={amber} />
            : <MathLabel p={[x0, row ? 104 : start]} tex="." width={10} />}
          {Array.from({ length: 8 }, (_, i) => {
            const pos = x0 + dx * (i - 0.5) - (row ? 2 * dx * t : 0);
            return (
              <g key={i} opacity={row && i === 0 ? 1 - t : 1}>
                <MathLabel
                  p={[pos, row ? 104 : start]}
                  tex={String(i === 0 ? 0 : i % 2 ? 2 : 7)}
                  width={19}
                />
              </g>
            );
          })}
          <MathLabel
            p={[x0 + dx * 7.65 - (row ? 2 * dx * t : 0), row ? 104 : start]}
            tex={m`\ldots`}
            width={24}
          />
        </g>
      ))}
      {t === 1 && <>
        <Segment a={[x0 + 5, 126]} b={[x0 + 5 * dx, 126]} color={amber} />
        <Word p={[185, 146]}>同じ並び</Word>
      </>}
    </>
  );
}
function squareTiles(t: number) {
  const size = 45,
    starts: Point[] = [
      [40, 20],
      [208, 20],
      [42, 95],
      [218, 98],
    ];
  return (
    <>
      {starts.map((p, i) => {
        const [x, y] = point(
          p,
          [141 + size * (i % 2) - size / 2, 40 + size * Math.floor(i / 2)],
          t,
        );
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={size}
              height={size}
              fill={lightBlue}
              stroke={blue}
            />
            <MathLabel p={[x + size / 2, y + size / 2]} tex="3" width={23} />
          </g>
        );
      })}
      <g opacity={t}>
        <MathLabel p={[160, 149]} tex={m`2\sqrt3`} />
      </g>
    </>
  );
}
function leftRight(t: number, kind: "distance" | "reflect" | "intersect") {
  if (kind === "distance") {
    const x = (n: number) => lineX(n, -6, 2);
    return (
      <>
        <NumberLine min={-6} max={2} ticks={[-5, -2, 1]} />
        <Dot p={[x(-2), 93]} />
        {[-1, 1].map((k) => (
          <g key={k}>
            <Segment
              a={[x(-2), 70]}
              b={[x(-2 + k * 3 * t), 70]}
              color={amber}
            />
            <Dot p={[x(-2 + k * 3 * t), 70]} color={amber} open />
          </g>
        ))}
        <MathLabel p={[x(-2), 34]} tex={m`|x+2|<3`} width={120} />
      </>
    );
  }
  if (kind === "reflect") {
    const x = (n: number) => lineX(n, -4, 4);
    return (
      <>
        <NumberLine min={-4} max={4} ticks={[-3, -1, 0, 1, 3]} />
        {(t === 0 || t === 1) && <MathLabel p={[160, 20]} tex={t === 0 ? "1<3" : "-1>-3"} width={89} />}
        {[1, 3].map((n, i) => (
          <g key={n}>
            <Dot
              p={[
                x(n * (1 - 2 * t)),
                65 + (i ? -9 : 0) * Math.sin(Math.PI * t),
              ]}
              color={i ? amber : blue}
            />
            <Segment
              a={[x(n), 39 + 9 * i]}
              b={[x(n * (1 - 2 * t)), 39 + 9 * i]}
              color={i ? amber : blue}
            />
          </g>
        ))}
      </>
    );
  }
  const x = (n: number) => lineX(n, 0, 5);
  return (
    <>
      <NumberLine min={0} max={5} ticks={[0, 1, 2, 3, 4, 5]} y={113} />
      <Segment a={[x(1), 43]} b={[300, 43]} color={blue} />
      <Dot p={[x(1), 43]} open />
      <Segment
        a={[18, mix(83, 50, t)]}
        b={[x(4), mix(83, 50, t)]}
        color={amber}
      />
      <Dot p={[x(4), mix(83, 50, t)]} color={amber} />
      <g opacity={t}>
        <Segment a={[x(1), 96]} b={[x(4), 96]} width={4} />
        <Dot p={[x(1), 96]} open />
        <Dot p={[x(4), 96]} />
      </g>
    </>
  );
}
function budget(t: number) {
  const scale = 0.225,
    limit = 32 + 1000 * scale,
    count = 6 + Math.round(t);
  return (
    <>
      <Word p={[limit, 31]}>予算 1000 円</Word>
      <Segment a={[limit, 48]} b={[limit, 109]} color={amber} dash />
      <rect
        x="32"
        y="69"
        width={200 * scale}
        height="26"
        fill={lightAmber}
        stroke={amber}
      />
      {Array.from({ length: 7 }, (_, i) => (
        <rect
          key={i}
          x={32 + scale * (200 + 120 * i)}
          y={69 - (i === 6 ? (1 - t) * 29 : 0)}
          width={120 * scale}
          height="26"
          fill={lightBlue}
          stroke={blue}
          opacity={i === 6 ? t : 1}
        />
      ))}
      <MathLabel
        p={[156, 125]}
        tex={`200+120\\times${count}=${200 + 120 * count}`}
        width={226}
      />
    </>
  );
}
export const algebraOperations = {
  "m1-real-numbers": scene(
    "小数点にそろえて引く",
    [
      m`$a=0.272727\ldots$ の並びを二段に置きます。`,
      m`下だけ $100$ 倍すると小数部が一致します。差は $100a-a=27$ です。`,
    ],
    decimalPlaces,
  ),
  "m1-substitution": scene(
    "負号も二乗に含める",
    [
      m`$x=-3$ を $x^2$ に入れます。`,
      m`二つの因数がどちらも $-3$ なので、積は $9$ です。`,
    ],
    scope,
  ),
  "m1-terms-degree": scene(
    "同じ文字を一方へ集める",
    [
      m`$-2x^3y^2$ を因数に分けます。`,
      m`$x$ が三つ。残った積 $-2y^2$ が、$x^3$ の係数です。`,
    ],
    groupPowers,
  ),
  "m1-like-terms": scene(
    "同じ文字部分を隣り合わせる",
    [
      m`$3x^2-2x+5x-x^2$ の各項を符号ごと動かします。`,
      m`二次の項と一次の項を別々にまとめると $2x^2+3x$ です。`,
    ],
    movingPairs,
  ),
  "m1-distributive-expansion": scene(
    "辺の切れ目で積を分ける",
    [
      m`$x>0$ とし、辺が $x+2$ と $x+3$ の長方形を考えます。`,
      m`縦横の切れ目で分けると、$x^2,2x,3x,6$ の四つの積が現れます。`,
    ],
    (t) =>
      productTiles(
        t,
        ["x", "2"],
        ["x", "3"],
        [64, 32],
        [64, 48],
        ["x^2", "2x", "3x", "6"],
        false,
      ),
  ),
  "m1-product-identities": scene(
    "逆符号の二つの積を合わせる",
    [
      m`$(a+b)(a-b)$ を展開すると四つの積ができます。`,
      m`二つの交差項は同じ大きさで逆符号なので、$a^2-b^2$ が残ります。`,
    ],
    opposingAreas,
  ),
  "m1-common-factors": scene(
    "高さが等しい二つの長方形",
    [
      m`$x>0$ の図で、面積 $6x^2$ と $9x$ の高さを $3x$ にそろえます。`,
      m`横に並べると幅は $2x+3$。分配法則から $6x^2+9x=3x(2x+3)$ は全ての実数で成り立ちます。`,
    ],
    (t) => sharedLength(t, false),
  ),
  "m1-quadratic-factorization": scene(
    "四つの積で長方形を組む",
    [
      m`$x>0$ の図で、$2x^2+7x+3$ の中の $7x$ を $6x+x$ に分けます。`,
      m`横と縦がそろうので $(x+3)(2x+1)$。展開すればどの実数 $x$ でも一致します。`,
    ],
    (t) =>
      productTiles(
        t,
        ["x", "3"],
        ["2x", "1"],
        [45, 45],
        [90, 15],
        ["2x^2", "6x", "x", "3"],
        true,
      ),
  ),
  "m1-grouping": scene(
    "同じ幅の二段を合わせる",
    [
      m`$x,y>0$ の図で $xy+2y+3x+6$ を二段に並べます。`,
      m`どちらの段も幅は $x+2$。合わせると $(x+2)(y+3)$ です。展開した恒等式は全ての実数で成り立ちます。`,
    ],
    (t) => sharedLength(t, true),
  ),
  "m1-square-roots": scene(
    "原点から同じ距離にある二数",
    [
      m`二乗して $9$ になる点を数直線で探します。`,
      m`原点から距離 $3$ にある点は $-3$ と $3$。記号 $\sqrt9$ は非負の方を表します。`,
    ],
    twoRoots,
  ),
  "m1-radical-calculation": scene(
    "四つの正方形から辺を読む",
    [
      m`面積 $3$ の正方形を四つ用意します。一辺は $\sqrt3$ です。`,
      m`二列二段に並べた正方形の面積は $12$、一辺は $\sqrt{12}=2\sqrt3$ です。`,
    ],
    (t) => squareTiles(t),
  ),
  "m1-rationalizing": scene(
    "共役を掛けて交差項を消す",
    [
      m`$\dfrac1{2+\sqrt3}$ の分母と分子に $2-\sqrt3$ を掛けます。図では $a=2,b=\sqrt3$ です。`,
      m`分母の交差項 $ab,-ab$ が消え、$a^2-b^2=4-3=1$ になります。`,
    ],
    opposingAreas,
  ),
  "m1-absolute-distance": scene(
    "中心から左右に測る",
    [
      m`$|x+2|<3$ を満たす点を探します。距離の基準は $-2$ です。`,
      m`左右に $3$ だけ測った境界は $-5$ と $1$。両端を除いた間が答えです。`,
    ],
    (t) => leftRight(t, "distance"),
  ),
  "m1-linear-inequalities": scene(
    "数直線を原点で折り返す",
    [
      m`$1<3$ の二点に、それぞれ $-1$ を掛けます。`,
      m`原点からの距離を保って反対側に移ると、左右の順序が入れ替わり $-1>-3$ です。`,
    ],
    (t) => leftRight(t, "reflect"),
  ),
  "m1-simultaneous-inequalities": scene(
    "二つの範囲を重ねる",
    [
      m`$x>1$ と $x\le4$ の範囲を上下に示します。`,
      m`重なった範囲は $1<x\le4$。左の端だけを除きます。`,
    ],
    (t) => leftRight(t, "intersect"),
  ),
  "m1-inequality-modeling": scene(
    "次の一個が予算内か確かめる",
    [
      m`送料 $200$ 円、商品一個 $120$ 円。六個で合計 $920$ 円です。`,
      m`もう一個足すと $1040$ 円。予算 $1000$ 円で買えるのは六個までです。`,
    ],
    budget,
  ),
  "m1-number-expression-check": scene(
    "広げた式を辺の積に戻す",
    [
      m`$x>0$ とし、$x^2+5x+6$ の $5x$ を $2x+3x$ に分けます。`,
      m`四つの部分が長方形を作るので $(x+2)(x+3)$。展開して全ての実数で確かめられます。`,
    ],
    (t) =>
      productTiles(
        t,
        ["x", "2"],
        ["x", "3"],
        [64, 32],
        [64, 48],
        ["x^2", "2x", "3x", "6"],
        true,
      ),
  ),
};
