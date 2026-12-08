import { Fragment, memo, type ReactNode } from "react";
import { Formula } from "../../components/MathText";

export const teal = "#176c82",
  gold = "#936114",
  navy = "#213c56",
  grey = "#82939f";
export const pale = "#d9eeeb",
  sand = "#f6e8ca";
export type Point = readonly [number, number];
export type Bounds = readonly [number, number, number, number];
export const part = (t: number, start = 0) =>
  Math.min(1, Math.max(0, t - start));
export const between = (a: number, b: number, t: number) => a + (b - a) * t;
export function along(stops: number[], t: number) {
  const i = Math.min(stops.length - 2, Math.max(0, Math.floor(t)));
  return between(stops[i], stops[i + 1], part(t, i));
}

const MathLabel = memo(function MathLabel({
  x,
  y,
  tex,
  width,
}: {
  x: number;
  y: number;
  tex: string;
  width: number;
}) {
  return (
    <foreignObject x={x - width / 2} y={y - 11} width={width} height={24}>
      <div
        style={{
          fontSize: 13,
          lineHeight: "20px",
          color: navy,
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        <Formula tex={tex} />
      </div>
    </foreignObject>
  );
});

export function makePlot(bounds: Bounds) {
  const [left, right, bottom, top] = bounds;
  const scale = Math.min(264 / (right - left), 145 / (top - bottom));
  const X = (x: number) => 150 + (x - (left + right) / 2) * scale;
  const Y = (y: number) => 87 - (y - (top + bottom) / 2) * scale;
  const points = (vertices: Point[]) =>
    vertices.map(([x, y]) => X(x) + "," + Y(y)).join(" ");
  const line = (
    a: Point,
    b: Point,
    color = navy,
    width = 2,
    dashed = false,
  ) => (
    <line
      x1={X(a[0])}
      y1={Y(a[1])}
      x2={X(b[0])}
      y2={Y(b[1])}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "4 3" : undefined}
      strokeLinecap="round"
    />
  );
  const poly = (vertices: Point[], color = navy, width = 2, fill = "none") => (
    <polyline
      points={points(vertices)}
      stroke={color}
      strokeWidth={width}
      fill={fill}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  );
  const area = (vertices: Point[], fill = pale, stroke = teal) => (
    <polygon
      points={points(vertices)}
      fill={fill}
      stroke={stroke}
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
  );
  const box = (
    x: number,
    y: number,
    w: number,
    h: number,
    fill = pale,
    stroke = teal,
  ) =>
    area(
      [
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h],
      ],
      fill,
      stroke,
    );
  const circle = (c: Point, r: number, stroke = teal, fill = "none") => (
    <circle
      cx={X(c[0])}
      cy={Y(c[1])}
      r={r * scale}
      stroke={stroke}
      strokeWidth="2"
      fill={fill}
    />
  );
  const dot = (p: Point, color = teal, r = 4, open = false) => (
    <circle
      cx={X(p[0])}
      cy={Y(p[1])}
      r={r}
      fill={open ? "#fff" : color}
      stroke={color}
      strokeWidth="1.8"
    />
  );
  const label = (p: Point, tex: string, dx = 0, dy = 0, width = 40) => (
    <MathLabel x={X(p[0]) + dx} y={Y(p[1]) + dy} tex={tex} width={width} />
  );
  const curve = (
    f: (x: number) => number,
    from: number,
    to: number,
    color = teal,
    width = 2.4,
  ) => {
    const count = 64;
    return poly(
      Array.from({ length: count + 1 }, (_, i): Point => {
        const x = between(from, to, i / count);
        return [x, f(x)];
      }),
      color,
      width,
    );
  };
  const arrow = (a: Point, b: Point, color = teal) => {
    const angle = Math.atan2(Y(b[1]) - Y(a[1]), X(b[0]) - X(a[0]));
    const length = Math.min(
      7,
      Math.hypot(X(b[0]) - X(a[0]), Y(b[1]) - Y(a[1])) / 2,
    );
    const vertices = [angle - 0.48, angle + 0.48].map((d) =>
      [X(b[0]) - length * Math.cos(d), Y(b[1]) - length * Math.sin(d)].join(
        ",",
      ),
    );
    return (
      <>
        {line(a, b, color, 2.5)}
        <polygon
          points={
            vertices[0] + " " + X(b[0]) + "," + Y(b[1]) + " " + vertices[1]
          }
          fill={color}
        />
      </>
    );
  };
  const arc = (center: Point, r: number, a: number, b: number, color = gold) =>
    poly(
      Array.from({ length: 51 }, (_, i): Point => {
        const theta = between(a, b, i / 50);
        return [
          center[0] + r * Math.cos(theta),
          center[1] + r * Math.sin(theta),
        ];
      }),
      color,
      3,
    );
  const axes = (xName = "x", yName = "y") => (
    <>
      {bottom <= 0 && top >= 0 && (
        <>
          {line([left, 0], [right, 0], grey, 1.1)}
          {label([right, 0], xName, 9, 0, 22)}
        </>
      )}
      {left <= 0 && right >= 0 && (
        <>
          {line([0, bottom], [0, top], grey, 1.1)}
          {label([0, top], yName, -10, -3, 35)}
        </>
      )}
    </>
  );
  return {
    X,
    Y,
    scale,
    line,
    poly,
    area,
    box,
    circle,
    dot,
    label,
    curve,
    arrow,
    arc,
    axes,
  };
}
export type Plot = ReturnType<typeof makePlot>;
export const indexed = (items: ReactNode[]) =>
  items.map((item, i) => <Fragment key={i}>{item}</Fragment>);
export function graph(
  title: string,
  bounds: Bounds,
  draw: (p: Plot) => ReactNode,
) {
  return (
    <svg viewBox="0 0 300 180" role="img" aria-label={title}>
      {draw(makePlot(bounds))}
    </svg>
  );
}
export function scene(
  title: string,
  frames: string[],
  bounds: Bounds,
  draw: (p: Plot, t: number) => ReactNode,
) {
  return {
    title,
    frames,
    draw: (t: number) => graph(title, bounds, (p) => draw(p, t)),
  };
}
