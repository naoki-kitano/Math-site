import type { ReactNode } from "react";
import { MathText } from "./MathText";

const m = String.raw;
const ink = "#14243f";
const accent = "#247669";

function Label({ x, y, text, width = 60 }: { x: number; y: number; text: string; width?: number }) {
  return <foreignObject x={x - width / 2} y={y} width={width} height="38">
    <div style={{ textAlign: "center", fontSize: 20, lineHeight: 1.25 }}><MathText text={text} /></div>
  </foreignObject>;
}

function DataLine() {
  return <figure className="math-b-figure">
    <svg viewBox="0 0 360 218" role="img" aria-label="代表点を結ぶと、横に4進んで縦に8上がる">
      <path d="M57 16 V175 H340" fill="none" stroke={ink} />
      <path d="M57 120 H285 V32" fill="none" stroke={ink} strokeDasharray="5 4" />
      <path d="M57 120 L285 32" fill="none" stroke={accent} strokeWidth="3" />
      <circle cx="57" cy="120" r="4" fill={ink} /><circle cx="285" cy="32" r="4" fill={ink} />
      <Label x={30} y={105} text="$5$" width={40} /><Label x={30} y={17} text="$13$" width={46} />
      <path d="M57 32 H285 M285 120 V175" stroke={ink} strokeWidth="0.8" opacity=".45" strokeDasharray="2 4" />
      <Label x={57} y={180} text="$0$" width={36} /><Label x={285} y={180} text="$4$" width={36} />
      <Label x={170} y={124} text="$+4$" /><Label x={314} y={61} text="$+8$" />
      <Label x={70} y={0} text="$y$" width={30} /><Label x={339} y={146} text="$x$" width={30} />
    </svg><figcaption><MathText text={m`代表点を結ぶ直線の傾きは $\frac84=2$。横に $1$ 進むと、モデルの値は $2$ 増えます。`} /></figcaption>
  </figure>;
}

export function mathBExampleVisualSteps(slug: string, index: number): ReactNode[] {
  if (index !== 0) return [];
  switch (slug) {
    case "mb-data-function": return [<DataLine key="DataLine" />];
    default: return [];
  }
}
