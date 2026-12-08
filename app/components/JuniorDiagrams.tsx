import { MathText } from "./MathText";
import { Canvas, Dots, Label, NumberLine, Segment, Arrow, gold, navy, paleTeal, teal } from "./junior-operations/Drawing";

const m = String.raw;
type GraphKind = "read" | "on-graph" | "linear" | "quadratic";

const graphText: Record<GraphKind, { description: string; caption: string }> = {
  read: { description: "点Pは原点から右に3、下に2の位置にある", caption: m`$P(3,-2)$ は、原点から右に $3$、下に $2$ の位置です。` },
  "on-graph": { description: "点Pの高さ7と、同じ横座標での直線の高さ6を比較する", caption: m`$x=3$ のとき直線の高さは $6$。点 $P$ の高さは $7$ です。` },
  linear: { description: "切片3から、右に1、上に2進む直線", caption: m`$y=2x+3$ は $(0,3)$ を通り、横に $1$ 進むと縦に $2$ 上がります。` },
  quadratic: { description: "放物線上の横の座標が−3と3の二点が同じ高さ18にある", caption: m`$y=2x^2$ では、$x=-3,3$ の二点はともに高さ $18$ です。` },
};

function Graph({ kind }: { kind: GraphKind }) {
  const reading = kind === "read", onGraph = kind === "on-graph", quadratic = kind === "quadratic";
  const ox = reading ? 99 : quadratic ? 160 : 114;
  const oy = reading ? 50 : 139;
  const dx = reading || quadratic ? 33 : 23;
  const dy = reading ? 34 : quadratic ? 5.4 : 15;
  const x = (v: number) => ox + v * dx;
  const y = (v: number) => oy - v * dy;
  const { description, caption } = graphText[kind];
  return <figure className="panel junior-figure">
    <Canvas label={description}>
      <Segment x1={23} x2={288} y1={oy} y2={oy} />
      <Segment x1={ox} x2={ox} y1={12} y2={151} />
      <Label x={301} y={oy} tex="x" w={26} /><Label x={ox - 15} y={14} tex="y" w={24} />
      <Label x={ox - 13} y={oy + 12} tex="0" w={24} />
      {reading ? <>
        <Segment x1={x(3)} x2={x(3)} y1={oy} y2={y(-2)} dashed />
        <Segment x1={ox} x2={x(3)} y1={y(-2)} y2={y(-2)} dashed />
        <Label x={x(3)} y={oy - 13} tex="3" /><Label x={ox - 22} y={y(-2)} tex="-2" />
        <Dots x={x(3)} y={y(-2)} /><Label x={x(3) + 15} y={y(-2)} tex="P" />
      </> : quadratic ? <>
        <polyline points={Array.from({ length: 81 }, (_, i) => {
          const v = (i - 40) * 3.32 / 40;
          return `${x(v)},${y(2 * v * v)}`;
        }).join(" ")} fill="none" stroke={teal} strokeWidth="2" />
        <Segment x1={x(-3)} x2={x(3)} y1={y(18)} y2={y(18)} dashed />
        <Label x={ox + 19} y={y(18) - 13} tex="18" />
        {[-3, 3].map(v => <g key={v}>
          <Segment x1={x(v)} x2={x(v)} y1={oy} y2={y(18)} dashed />
          <Dots x={x(v)} y={y(18)} /><Label x={x(v)} y={oy + 13} tex={String(v)} />
        </g>)}
      </> : <>
        <Segment x1={x(onGraph ? -0.38 : -1.9)} y1={y(onGraph ? -0.76 : -0.8)}
          x2={x(onGraph ? 4 : 2.5)} y2={y(8)} color={teal} thickness={2} />
        {onGraph ? <>
          <Segment x1={x(3)} x2={x(3)} y1={oy} y2={y(7)} dashed />
          <Label x={x(3)} y={oy + 13} tex="3" />
          <Dots x={x(3)} y={y(6)} />
          <Label x={x(3) + 30} y={y(6) + 9} w={62} tex="(3,6)" />
          <Dots x={x(3)} y={y(7)} color={gold} />
          <Label x={x(3) - 37} y={y(7) - 12} w={75} tex="P(3,7)" />
        </> : <>
          <Segment x1={ox} x2={x(1)} y1={y(3)} y2={y(3)} color={gold} />
          <Segment x1={x(1)} x2={x(1)} y1={y(3)} y2={y(5)} color={gold} />
          <Dots x={ox} y={y(3)} /><Dots x={x(1)} y={y(5)} />
          <Label x={ox - 35} y={y(3)} w={60} tex="(0,3)" />
          <Label x={x(1) + 37} y={y(5)} w={60} tex="(1,5)" />
        </>}
      </>}
    </Canvas>
    <figcaption><MathText text={caption} /></figcaption>
  </figure>;
}

export default function JuniorDiagrams({ slug, index, exampleId }: { slug: string; index: number; exampleId?: string }) {
  const matches = (id: string) => exampleId === undefined ? index === 0 : exampleId === id;
  if (slug === "jr-coordinates") {
    if (matches("read")) return <Graph kind="read" />;
    if (exampleId === "on-graph") return <Graph kind="on-graph" />;
  }
  if (slug === "jr-linear-function" && matches("read")) return <Graph kind="linear" />;
  if (slug === "jr-quadratic-function" && matches("symmetry")) return <Graph kind="quadratic" />;
  if (slug === "jr-signed-add" && matches("add")) {
    const x = (v: number) => 22 + (v + 3) * 276 / 7;
    return <figure className="panel junior-figure">
      <svg viewBox="0 15 320 126" role="img" aria-label="数直線上で3から左へ5進むとマイナス2">
        <NumberLine min={-3} max={4} ticks={[-3,-2,-1,0,1,2,3,4]} />
        <Arrow x1={x(3)} x2={x(-2)} y={74} /><Label x={x(0.5)} y={55} tex="-5" />
        <Dots x={x(3)} y={99} color={gold} /><Dots x={x(-2)} y={99} />
      </svg>
      <figcaption>負の数を足すと、左へ進みます。</figcaption>
    </figure>;
  }
  if (slug === "jr-pythagoras" && exampleId === "hypotenuse") return <figure className="panel junior-figure">
    <Canvas label="直角を挟む辺は9と12、向かいの斜辺はc">
      <path d="M98 130V28L234 130Z" fill={paleTeal} stroke={teal} strokeWidth="2" />
      <path d="M98 121h9v9" fill="none" stroke={navy} />
      <Label x={80} y={81} tex="9" /><Label x={166} y={147} tex="12" /><Label x={180} y={73} tex="c" />
    </Canvas>
    <figcaption><MathText text={m`直角の向かいが斜辺です。$9^2+12^2=c^2$ と置きます。`} /></figcaption>
  </figure>;
  if (slug === "jr-area-volume" && matches("area")) return <figure className="panel junior-figure">
    <Canvas label="底辺が6 cmの三角形で、向かいの頂点から下ろした垂線が高さ3 cm">
      <path d="M59 119H249L123 24Z" fill={paleTeal} stroke={teal} strokeWidth="2" />
      <Segment x1={123} x2={123} y1={24} y2={119} dashed />
      <path d="M123 111h8v8" fill="none" stroke={navy} />
      <Label x={153} y={86} tex={m`3\,\mathrm{cm}`} w={59} />
      <Label x={154} y={140} tex={m`6\,\mathrm{cm}`} w={74} />
    </Canvas>
    <figcaption>高さは、底辺に垂直な長さです。</figcaption>
  </figure>;
  return null;
}
