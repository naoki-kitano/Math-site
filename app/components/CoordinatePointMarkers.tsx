import { MathText } from "./MathText";
import type { Dot } from "./CoordinateDiagram";

const shapes = ["circle", "diamond", "square", "triangle", "cross"] as const;
type Shape = typeof shapes[number] | "open";
type Entry = { point: Dot; shape: Shape; showKey: boolean };

export function pointMarkers(points: Dot[]): Entry[] {
  const hasOpenEndpoint = points.some(point => point.open);
  const unnamed = points.filter(point => point.label && !point.symbol);
  const distinguish = !hasOpenEndpoint && unnamed.length > 1 && unnamed.length <= shapes.length;
  return points.map(point => {
    const index = unnamed.indexOf(point);
    const shape = point.open ? "open" : distinguish && index >= 0 ? shapes[index] : "circle";
    return { point, shape, showKey: hasOpenEndpoint || (distinguish && index >= 0) };
  });
}

const paths = {
  diamond: "M0 -6.1 6.1 0 0 6.1 -6.1 0Z",
  square: "M-4.4 -4.4H4.4V4.4H-4.4Z",
  triangle: "M0 -6.2 5.6 4.5H-5.6Z",
  cross: "M-2 -5.6H2V-2H5.6V2H2V5.6H-2V2H-5.6V-2H-2Z",
};

export function PointMark({ shape }: { shape: Shape }) {
  const ink = "#0b1f3a";
  if (shape === "open" || shape === "circle") {
    const open = shape === "open";
    return <circle r="4.5" fill={open ? "white" : ink} stroke={open ? ink : "white"} strokeWidth="1.5"/>;
  }
  return <path d={paths[shape]} fill={ink} stroke="white" strokeWidth="1.15" strokeLinejoin="round"/>;
}

export function PointCaption({ entries }: { entries: Entry[] }) {
  const groups = new Map<Shape | "text", string[]>();
  for (const { point, shape, showKey } of entries) {
    if (!point.label) continue;
    const key = showKey ? shape : "text";
    const labels = groups.get(key) ?? [];
    if (!labels.includes(point.label)) labels.push(point.label);
    groups.set(key, labels);
  }
  return Array.from(groups, ([key, labels]) => <p key={key}>
    {key !== "text" && <svg className="figure-point-key" data-point-shape={key} viewBox="-7 -7 14 14" aria-hidden="true">
      <PointMark shape={key}/>
    </svg>}
    <MathText text={labels.join("、")}/>
  </p>);
}
