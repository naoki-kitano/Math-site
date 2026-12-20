import { MathText } from "./MathText";
import { Canvas, Label, Segment, navy, paleTeal, teal } from "./junior-operations/Drawing";

const m = String.raw;

export default function JuniorDiagrams({ slug, index, exampleId }: { slug: string; index: number; exampleId?: string }) {
  const matches = (id: string) => exampleId === undefined ? index === 0 : exampleId === id;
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
