import { memo, type ReactNode } from "react";
import { Formula } from "../MathText";

const DiagramFormula = memo(Formula);

export const blue = "#146a7c",
  amber = "#936018",
  ink = "#233d55",
  line = "#8599aa";
export const lightBlue = "#dceff1",
  lightAmber = "#faead1";
export const m = String.raw;
export const phase = (t: number, from = 0) =>
  Math.min(1, Math.max(0, t - from));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export type Point = [number, number];
export function point(a: Point, b: Point, t: number): Point {
  return [mix(a[0], b[0], t), mix(a[1], b[1], t)];
}

export function scene(
  title: string,
  frames: string[],
  draw: (t: number) => ReactNode,
) {
  return {
    title,
    frames,
    draw: (t: number) => (
      <svg
        viewBox="0 0 320 164"
        role="img"
        aria-label={title}
        style={{
          display: "block",
          width: "100%",
          maxWidth: 520,
          maxHeight: 240,
          margin: "0 auto",
          overflow: "visible",
        }}
      >
        {draw(t)}
      </svg>
    ),
  };
}

export function Segment({
  a,
  b,
  color = blue,
  dash,
  width = 2,
}: {
  a: Point;
  b: Point;
  color?: string;
  dash?: boolean;
  width?: number;
}) {
  return (
    <line
      x1={a[0]}
      y1={a[1]}
      x2={b[0]}
      y2={b[1]}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dash ? "4 4" : undefined}
      strokeLinecap="round"
    />
  );
}
export function Dot({
  p,
  color = blue,
  open = false,
  r = 4,
}: {
  p: Point;
  color?: string;
  open?: boolean;
  r?: number;
}) {
  return (
    <circle
      cx={p[0]}
      cy={p[1]}
      r={r}
      fill={open ? "white" : color}
      stroke={color}
      strokeWidth="1.7"
    />
  );
}
// The surrounding SVG handles positioning, while KaTeX keeps the same math typography as the lesson text.
export function MathLabel({
  p,
  tex,
  width = 64,
  size = 13,
  color = ink,
}: {
  p: Point;
  tex: string;
  width?: number;
  size?: number;
  color?: string;
}) {
  return (
    <foreignObject x={p[0] - width / 2} y={p[1] - 15} width={width} height="30">
      <div
        style={{
          display: "flex",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          whiteSpace: "nowrap",
          fontSize: size,
          color,
        }}
      >
        <DiagramFormula tex={tex} />
      </div>
    </foreignObject>
  );
}
export function Word({
  p,
  children,
  color = ink,
}: {
  p: Point;
  children: ReactNode;
  color?: string;
}) {
  return (
    <text
      x={p[0]}
      y={p[1]}
      fill={color}
      fontSize="13"
      textAnchor="middle"
      dominantBaseline="middle"
    >
      {children}
    </text>
  );
}
export function Polygon({
  points,
  color = blue,
  fill = lightBlue,
}: {
  points: Point[];
  color?: string;
  fill?: string;
}) {
  return (
    <polygon
      points={points.map((p) => p.join(",")).join(" ")}
      stroke={color}
      fill={fill}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  );
}
export function NumberLine({
  min,
  max,
  ticks,
  y = 93,
}: {
  min: number;
  max: number;
  ticks: number[];
  y?: number;
}) {
  const x = (n: number) => lineX(n, min, max);
  return (
    <g>
      <Segment a={[19, y]} b={[301, y]} color={line} />
      <path d={`M296 ${y - 3}l6 3-6 3`} fill="none" stroke={line} />
      {ticks.map((n) => (
        <g key={n}>
          <Segment a={[x(n), y - 3]} b={[x(n), y + 4]} color={line} />
          <MathLabel p={[x(n), y + 18]} tex={String(n)} width={31} />
        </g>
      ))}
    </g>
  );
}
export const lineX = (n: number, min: number, max: number) =>
  27 + (266 * (n - min)) / (max - min);
export function Card({
  p,
  value,
  color = blue,
  fill = lightBlue,
  width = 37,
  size,
}: {
  p: Point;
  value: string;
  color?: string;
  fill?: string;
  width?: number;
  size?: number;
}) {
  return (
    <g>
      <rect
        x={p[0] - width / 2}
        y={p[1] - 14}
        width={width}
        height="28"
        rx="5"
        fill={fill}
        stroke={color}
      />
      <MathLabel p={p} tex={value} color={color} width={width} size={size} />
    </g>
  );
}
