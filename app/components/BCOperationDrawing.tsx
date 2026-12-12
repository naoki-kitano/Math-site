import type { ReactNode } from "react";
import { MathText } from "./MathText";

export type Point = [number, number];
export type SpacePoint = [number, number, number];
export const ink = "#243d54",
  teal = "#08776f",
  gold = "#946018",
  grid = "#b3c2cd";
export const pale = "#dceeea";
export const clamp = (t: number) => Math.min(1, Math.max(0, t));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export function between(a: Point, b: Point, t: number): Point {
  return [mix(a[0], b[0], t), mix(a[1], b[1], t)];
}
export function add(a: Point, b: Point): Point {
  return [a[0] + b[0], a[1] + b[1]];
}
export function subtract(a: Point, b: Point): Point {
  return [a[0] - b[0], a[1] - b[1]];
}
export function mult(a: Point, k: number): Point {
  return [a[0] * k, a[1] * k];
}
export const origin: Point = [0, 0];

export function Scene({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <svg viewBox="0 0 320 170" role="img" aria-label={label}>
      {children}
    </svg>
  );
}
export function Label({
  at,
  text,
  width = 48,
  color = ink,
  clearLine = false,
}: {
  at: Point;
  text: string;
  clearLine?: boolean;
  width?: number;
  color?: string;
}) {
  return (
    <foreignObject
      x={at[0] - width / 2}
      y={at[1] - 11}
      width={width}
      height="24"
    >
      <div
        style={{ fontSize: 14, textAlign: "center", lineHeight: "22px", color }}
      >
        <span style={clearLine?{backgroundColor:"white",paddingInline:2}:undefined}><MathText text={text} /></span>
      </div>
    </foreignObject>
  );
}
export function Line({
  a,
  b,
  color = grid,
  dashed = false,
  weight = 1.5,
}: {
  a: Point;
  b: Point;
  color?: string;
  dashed?: boolean;
  weight?: number;
}) {
  return (
    <line
      x1={a[0]}
      y1={a[1]}
      x2={b[0]}
      y2={b[1]}
      stroke={color}
      strokeWidth={weight}
      strokeDasharray={dashed ? "4 4" : undefined}
    />
  );
}
export function Arrow({
  a,
  b,
  color = teal,
}: {
  a: Point;
  b: Point;
  color?: string;
}) {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    len = Math.hypot(dx, dy);
  if (len < 0.2) return null;
  const s = Math.min(8, len * 0.55),
    ux = dx / len,
    uy = dy / len;
  const left = [b[0] - s * ux + s * 0.46 * uy, b[1] - s * uy - s * 0.46 * ux];
  const right = [b[0] - s * ux - s * 0.46 * uy, b[1] - s * uy + s * 0.46 * ux];
  return (
    <g>
      <Line
        a={a}
        b={[b[0] - s * 0.6 * ux, b[1] - s * 0.6 * uy]}
        color={color}
        weight={2.6}
      />
      <polygon
        points={[left, b, right].map((p) => p.join(",")).join(" ")}
        fill={color}
      />
    </g>
  );
}
export function Dot({
  at,
  color = teal,
  r = 3.6,
}: {
  at: Point;
  color?: string;
  r?: number;
}) {
  return (
    <circle
      cx={at[0]}
      cy={at[1]}
      r={r}
      fill={color}
      stroke="white"
      strokeWidth="1"
    />
  );
}
export function Trace({
  points,
  color = teal,
  closed = false,
  fill = "none",
  dashed = false,
}: {
  points: Point[];
  color?: string;
  closed?: boolean;
  fill?: string;
  dashed?: boolean;
}) {
  return (
    <path
      d={
        points.map((p, i) => (i ? "L" : "M") + p.join(" ")).join(" ") +
        (closed ? "Z" : "")
      }
      stroke={color}
      strokeWidth="1.7"
      fill={fill}
      strokeDasharray={dashed ? "4 4" : undefined}
    />
  );
}
export function sample(
  a: number,
  b: number,
  point: (u: number) => Point,
  count = 65,
) {
  return Array.from({ length: count }, (_, i) =>
    point(mix(a, b, i / (count - 1))),
  );
}
// Equal scales on the two axes; angles, lengths and perpendiculars retain their meaning.
export function plane(ox: number, oy: number, unit: number) {
  return ([x, y]: Point): Point => [ox + x * unit, oy - y * unit];
}
export type Project = (p: Point) => Point;
export function Axes({
  plot,
  complex = false,
}: {
  plot: Project;
  complex?: boolean;
}) {
  const [x, y] = plot(origin);
  return (
    <g>
      <Line a={[9, y]} b={[305, y]} />
      <Line a={[x, 158]} b={[x, 11]} />
      <Label
        at={[300, y > 128 ? y - 12 : y + 13]}
        text={complex ? "$\\mathrm{Re}$" : "$x$"}
        width={36}
      />
      <Label
        at={[x - 16, 13]}
        text={complex ? "$\\mathrm{Im}$" : "$y$"}
        width={34}
      />
    </g>
  );
}
export function Tick({
  x,
  y = 114,
  value,
}: {
  x: number;
  y?: number;
  value: string;
}) {
  return (
    <g>
      <Line a={[x, y - 4]} b={[x, y + 4]} />
      <Label at={[x, y + 16]} text={"$" + value + "$"} />
    </g>
  );
}
