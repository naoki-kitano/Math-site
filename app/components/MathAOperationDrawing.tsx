import type { ReactNode } from "react";
import { Formula } from "./MathText";

export type Point = [number, number];
export const ink = "#19374d",
  teal = "#087b78",
  gold = "#946416",
  gray = "#a6b7c3",
  red = "#ad4744",
  blue = "#286ba5";
export const clamp = (n: number) => Math.max(0, Math.min(1, n));
export const mix = (a: number, b: number, t: number) => a + (b - a) * clamp(t);
export const between = (a: Point, b: Point, t: number): Point => [
  mix(a[0], b[0], t),
  mix(a[1], b[1], t),
];
export const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
export function line(
  a: Point,
  b: Point,
  color = ink,
  width = 2,
  dashed = false,
) {
  return (
    <line
      x1={a[0]}
      y1={a[1]}
      x2={b[0]}
      y2={b[1]}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "4 4" : undefined}
      strokeLinecap="round"
    />
  );
}
export function polygon(points: Point[], fill = "none", stroke = ink) {
  return (
    <polygon
      points={points.map((p) => p.join(",")).join(" ")}
      fill={fill}
      stroke={stroke}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  );
}
export function dot(p: Point, r = 3.5, color = teal) {
  return <circle cx={p[0]} cy={p[1]} r={r} fill={color} />;
}
export function ring(p: Point, r: number, color = ink) {
  return (
    <circle
      cx={p[0]}
      cy={p[1]}
      r={r}
      stroke={color}
      strokeWidth="1.6"
      fill="none"
    />
  );
}
export function polar(center: Point, r: number, a: number): Point {
  return [center[0] + r * Math.cos(a), center[1] + r * Math.sin(a)];
}
export function arc(
  center: Point,
  r: number,
  from: number,
  to: number,
  color = teal,
  width = 3,
) {
  if (Math.abs(to - from) < 0.0001) return null;
  const end =
    from +
    Math.sign(to - from) * Math.min(2 * Math.PI - 0.00001, Math.abs(to - from));
  const start = polar(center, r, from),
    finish = polar(center, r, end);
  return (
    <path
      d={`M${start}A${r} ${r} 0 ${Math.abs(end - from) > Math.PI ? 1 : 0} ${end > from ? 1 : 0} ${finish}`}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
    />
  );
}
export function label(p: Point, tex: string, width = 48) {
  return (
    <foreignObject x={p[0] - width / 2} y={p[1] - 13} width={width} height="27">
      <div
        style={{
          textAlign: "center",
          color: ink,
          fontSize: 14,
          lineHeight: "24px",
        }}
      >
        <Formula tex={tex} />
      </div>
    </foreignObject>
  );
}
export function words(p: Point, text: string, color = ink) {
  return (
    <text
      x={p[0]}
      y={p[1]}
      textAnchor="middle"
      dominantBaseline="middle"
      fill={color}
      fontSize="13"
    >
      {text}
    </text>
  );
}
export function tag(p: Point, tex: string, color = teal, width = 34) {
  return (
    <g>
      <rect
        x={p[0] - width / 2}
        y={p[1] - 13}
        width={width}
        height="26"
        rx="5"
        fill="white"
        stroke={color}
        strokeWidth="1.6"
      />
      {label(p, tex, width)}
    </g>
  );
}
export function view(
  title: string,
  frames: string[],
  draw: (t: number) => ReactNode,
  height = 174,
) {
  return {
    title,
    frames,
    draw: (t: number) => (
      <svg
        viewBox={`0 0 320 ${height}`}
        width="100%"
        role="img"
        aria-label={title}
        style={{ display: "block", maxWidth: 480, margin: "auto" }}
      >
        {draw(t)}
      </svg>
    ),
  };
}
