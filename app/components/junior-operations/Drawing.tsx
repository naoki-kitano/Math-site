import { memo, type ReactNode } from "react";
import { Formula } from "../MathText";

export const teal = "#08766d",
  paleTeal = "#ceebe4",
  gold = "#916018",
  paleGold = "#f7e5c7";
export const navy = "#17334a",
  axis = "#64788b",
  grid = "#cfdae3",
  paper = "#fff";
export const red = "#ac4143";
export const step = (time: number, start = 0) =>
  Math.max(0, Math.min(1, time - start));
export const between = (a: number, b: number, t: number) => a + (b - a) * t;
export const indices = (count: number) =>
  Array.from({ length: count }, (_, i) => i);

export function Canvas({
  label,
  children,
  viewBox = "0 0 320 164",
}: {
  label: string;
  viewBox?: string;
  children: ReactNode;
}) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} fill="none">
      {children}
    </svg>
  );
}

export const Label = memo(function Label({
  x,
  y,
  tex,
  w = 42,
  h = 27,
  fontSize = 15,
}: {
  x: number;
  y: number;
  tex: string;
  w?: number;
  h?: number;
  fontSize?: number;
}) {
  return (
    <foreignObject x={x - w / 2} y={y - h / 2 + 1.5} width={w} height={h}>
      <div
        style={{
          textAlign: "center",
          fontSize,
          lineHeight: 1.4,
          color: navy,
        }}
      >
        <Formula tex={tex} />
      </div>
    </foreignObject>
  );
});

export function Segment({
  x1,
  y1,
  x2,
  y2,
  color = axis,
  dashed = false,
  thickness = 1.5,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  dashed?: boolean;
  thickness?: number;
}) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth={thickness}
      strokeDasharray={dashed ? "4 4" : undefined}
    />
  );
}

export function Dots({
  x,
  y,
  color = teal,
  r = 4.7,
}: {
  x: number;
  y: number;
  color?: string;
  r?: number;
}) {
  return (
    <circle cx={x} cy={y} r={r} fill={color} stroke={paper} strokeWidth="1" />
  );
}

export function Tile({
  x,
  y,
  w,
  h,
  secondary = false,
  tex,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  secondary?: boolean;
  tex?: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="2"
        stroke={secondary ? gold : teal}
        fill={secondary ? paleGold : paleTeal}
        strokeWidth="1.6"
      />
      {tex && <Label x={x + w / 2} y={y + h / 2} tex={tex} w={w + 1} />}
    </g>
  );
}

export function NumberLine({
  min,
  max,
  ticks,
  y = 99,
}: {
  min: number;
  max: number;
  ticks: number[];
  y?: number;
}) {
  const pos = (v: number) => 22 + (276 * (v - min)) / (max - min);
  return (
    <g>
      <Segment x1={14} x2={307} y1={y} y2={y} />
      {ticks.map((v) => (
        <g key={v}>
          <Segment x1={pos(v)} x2={pos(v)} y1={y - 4} y2={y + 4} />
          <Label x={pos(v)} y={y + 20} tex={String(v)} />
        </g>
      ))}
    </g>
  );
}

export function Arrow({
  x1,
  x2,
  y,
  color = teal,
}: {
  x1: number;
  x2: number;
  y: number;
  color?: string;
}) {
  if (x1 === x2) return null;
  const width = Math.min(7, Math.abs(x2 - x1));
  const tail = x2 - Math.sign(x2 - x1) * width;
  return (
    <g fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round">
      <path d={`M${x1} ${y}H${x2}`} />
      <path
        d={`M${tail} ${y - width * 0.6}L${x2} ${y}L${tail} ${y + width * 0.6}`}
      />
    </g>
  );
}
