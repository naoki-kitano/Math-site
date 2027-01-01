import { useId, type ReactNode } from "react";
import { Formula } from "../../components/MathText";

export const ink = "#176c82",
  gold = "#925d16",
  slate = "#465a72",
  grid = "#aebccb";
export const m = String.raw;
export type Scene = {
  title: string;
  frames: string[];
  draw: (position: number) => ReactNode;
};
type Point = readonly [number, number];
type Domain = readonly [number, number];
export type Window = readonly [number, number, number, number];
export type Rule = (x: number) => number;
const left = 41,
  right = 294,
  top = 17,
  bottom = 149;
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (x: number) => Math.max(0, Math.min(1, x));

export function MathLabel({
  x,
  y,
  tex,
  width = 60,
  size = 14,
}: {
  x: number;
  y: number;
  tex: string;
  width?: number;
  size?: number;
}) {
  const height = size > 18 ? 40 : 24;
  return (
    <foreignObject x={x - width / 2} y={y - height / 2} width={width} height={height + 4}>
      <div
        style={{
          textAlign: "center",
          fontSize: size,
          lineHeight: height + "px",
          whiteSpace: "nowrap",
        }}
      >
        <Formula tex={tex} />
      </div>
    </foreignObject>
  );
}
export function Picture({
  label,
  children,
  height = 181,
}: {
  label: string;
  children: ReactNode;
  height?: number;
}) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={"0 0 324 " + height}
      style={{
        display: "block",
        width: "100%",
        maxWidth: 460,
        maxHeight: "min(32vh, 240px)",
        margin: "0 auto",
      }}
    >
      {children}
    </svg>
  );
}
function sampled(f: (x: number) => Point, from: number, to: number) {
  return Array.from({ length: 85 }, (_, i) => f(mix(from, to, i / 84)));
}
export function drawing(w: Window) {
  const [xmin, xmax, ymin, ymax] = w;
  const X = (x: number) => mix(left, right, (x - xmin) / (xmax - xmin)),
    Y = (y: number) => mix(bottom, top, (y - ymin) / (ymax - ymin));
  const points = (data: readonly Point[]) =>
    data.map(([x, y]) => X(x).toFixed(2) + "," + Y(y).toFixed(2)).join(" ");
  const path = (data: readonly Point[], color = ink, dash = false) => (
    <polyline
      points={points(data)}
      fill="none"
      stroke={color}
      strokeWidth="2.1"
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeDasharray={dash ? "4 4" : undefined}
    />
  );
  const line = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    color = gold,
    dash = false,
  ) =>
    path(
      [
        [x1, y1],
        [x2, y2],
      ],
      color,
      dash,
    );
  const curve = (f: Rule, range: Domain = [xmin, xmax], color = ink) =>
    path(
      sampled((x) => [x, f(x)], ...range),
      color,
    );
  const dot = (x: number, y: number, color = gold, open = false) => (
    <circle
      cx={X(x)}
      cy={Y(y)}
      r="4.2"
      fill={open ? "white" : color}
      stroke={open ? color : "white"}
      strokeWidth="1.7"
    />
  );
  const area = (f: Rule, g: Rule, a: number, b: number, color = ink) => (
    <polygon
      points={points([
        ...sampled((x) => [x, f(x)], a, b),
        ...sampled((x) => [x, g(x)], b, a),
      ])}
      fill={color}
      fillOpacity=".20"
    />
  );
  const mark = (x: number, y: number, color = gold) => (
    <>
      {line(x, 0, x, y, color, true)}
      {line(0, y, x, y, color, true)}
      {dot(x, y, color)}
    </>
  );
  return { X, Y, points, path, line, curve, dot, area, mark };
}
export type Draw = ReturnType<typeof drawing>;
type Axes = {
  xs?: Array<number | {value: number; tex: string}>;
  ys?: number[];
  // Reserve this space even before the first fraction appears, so
  // the curve and its endpoints stay still as its tick labels change.
  fractionTicks?: boolean;
  showZeroY?: boolean;
  xLabel?: string;
  yLabel?: string;
  yLabelOffset?: number;
  equal?: boolean;
};
const tickTex = (n: number) => (n === Math.E ? "e" : String(n));
type GraphProps = {
  label: string;
  w: Window;
  draw: (d: Draw) => ReactNode;
  axes?: Axes;
};
export function Graph({ label, w, draw, axes = {} }: GraphProps) {
  const id = useId();
  // Equal units are essential for reflection, circles and perpendicular tangents.
  if (axes.equal) {
    const unit = Math.max(
      (w[1] - w[0]) / (right - left),
      (w[3] - w[2]) / (bottom - top),
    );
    const cx = (w[0] + w[1]) / 2,
      cy = (w[2] + w[3]) / 2;
    w = [
      cx - (unit * (right - left)) / 2,
      cx + (unit * (right - left)) / 2,
      cy - (unit * (bottom - top)) / 2,
      cy + (unit * (bottom - top)) / 2,
    ];
  }
  const tickSize = axes.fractionTicks ? 17 : 14;
  const d = drawing(w);
  const H = d.Y(Math.min(w[3], Math.max(w[2], 0))),
    V = d.X(Math.min(w[1], Math.max(w[0], 0)));
  return (
    <Picture label={label} height={axes.fractionTicks ? 198 : 181}>
      <defs>
        <clipPath id={id}>
          <rect x={left} y={top} width={right - left} height={bottom - top} />
        </clipPath>
      </defs>
      {(axes.xs ?? []).map((tick) => {
        const x = typeof tick === "number" ? tick : tick.value;
        const tex = typeof tick === "number" ? tickTex(tick) : tick.tex;
        return (
          <g key={x}>
            {x !== 0 && (
              <path d={`M${d.X(x)} ${top}V${bottom}`} stroke="#e7edf0" />
            )}
            <path d={`M${d.X(x)} ${bottom}v3`} stroke={grid} />
            <MathLabel x={d.X(x)} y={bottom + (axes.fractionTicks ? 23 : 15)}
              tex={tex} width={38} size={typeof tick === "number" ? tickSize : 22} />
          </g>
        );
      })}
      {(axes.ys ?? [])
        .filter((y) => y !== 0 || axes.showZeroY)
        .map((y) => (
          <g key={y}>
            <path d={`M${left - 3} ${d.Y(y)}H${right}`} stroke="#e7edf0" />
            <MathLabel size={tickSize} x={left - 18} y={d.Y(y)} tex={tickTex(y)} width={36} />
          </g>
        ))}
      <path
        d={`M${left} ${H}H${right + 4} M${V} ${bottom}V${top - 4}`}
        fill="none"
        stroke={grid}
        strokeWidth="1.3"
      />
      <MathLabel size={tickSize} tex={axes.xLabel ?? "x"} x={310} y={H} width={28} />
      <MathLabel size={tickSize} tex={axes.yLabel ?? "y"} x={V + 10} y={9 + (axes.yLabelOffset ?? 0)} width={36} />
      <g clipPath={`url(#${id})`}>{draw(d)}</g>
    </Picture>
  );
}
export function graph(
  title: string,
  frames: string[],
  w: Window,
  paint: (d: Draw, t: number) => ReactNode,
  axes: Axes = {},
): Scene {
  return {
    title,
    frames,
    draw: (t) => (
      <Graph label={title} w={w} draw={(d) => paint(d, t)} axes={axes} />
    ),
  };
}
export function sweep(
  title: string,
  frames: string[],
  w: Window,
  f: Rule,
  range: Domain,
  from: number,
  to: number,
  axes: Axes = {},
): Scene {
  return graph(
    title,
    frames,
    w,
    (d, t) => {
      const x = mix(from, to, t);
      return (
        <>
          {d.curve(f, range)}
          {d.mark(x, f(x))}
        </>
      );
    },
    axes,
  );
}
export function tangent(
  title: string,
  frames: string[],
  w: Window,
  f: Rule,
  df: Rule,
  range: Domain,
  from: number,
  to: number,
  axes: Axes = {},
  extra?: (d: Draw, x: number) => ReactNode,
): Scene {
  return graph(
    title,
    frames,
    w,
    (d, t) => {
      const x = mix(from, to, t),
        y = f(x),
        slope = df(x);
      return (
        <>
          {extra?.(d, x)}
          {d.curve(f, range)}
          {d.line(
            w[0],
            y + slope * (w[0] - x),
            w[1],
            y + slope * (w[1] - x),
            gold,
          )}
          {d.dot(x, y)}
        </>
      );
    },
    axes,
  );
}
export function between(
  title: string,
  frames: string[],
  w: Window,
  f: Rule,
  g: Rule,
  a: number,
  b: number,
  axes: Axes = {},
): Scene {
  return graph(
    title,
    frames,
    w,
    (d, t) => {
      const edge = mix(a, b, t / (frames.length - 1));
      return (
        <>
          {d.area(f, g, a, edge)}
          {d.curve(f, [a, b])}
          {d.curve(g, [a, b], slate)}
          {d.line(edge, g(edge), edge, f(edge), gold)}
          {d.dot(edge, f(edge))}
          {d.dot(edge, g(edge))}
        </>
      );
    },
    axes,
  );
}
