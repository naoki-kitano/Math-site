import { Canvas, Label, Segment, navy, paleTeal, teal } from "./junior-operations/Drawing";

const m = String.raw;

export default function JuniorDiagrams({ slug, index, exampleId }: { slug: string; index: number; exampleId?: string }) {
  const matches = (id: string) => exampleId === undefined ? index === 0 : exampleId === id;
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
