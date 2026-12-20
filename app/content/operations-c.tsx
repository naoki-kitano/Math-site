import {rotatedParabola} from "../lib/focus-frame";
import type { ReactNode } from "react";
import type { OperationMap } from "../lib/lesson-operation";
import {
  add,
  Arrow,
  Axes,
  between,
  clamp,
  Dot,
  gold,
  grid,
  ink,
  Label,
  Line,
  mix,
  mult,
  origin,
  pale,
  plane,
  sample,
  Scene,
  teal,
  Trace,
} from "../components/BCOperationDrawing";
import type { Point, SpacePoint } from "../components/BCOperationDrawing";

type Draw = (t: number) => ReactNode;
function scene(title: string, frames: string[], draw: Draw) {
  return {
    title,
    frames,
    draw: (t: number) => <Scene label={title}>{draw(t)}</Scene>,
  };
}
const m = String.raw;
const polar = (r: number, a: number): Point => [
  r * Math.cos(a),
  r * Math.sin(a),
];
const pi = Math.PI;
function vectorFrame(t: number, kind: "components" | "distance" | "point") {
  const complex = kind !== "components",
    p = plane(110, 119, 24);
  const a: Point = kind === "point" ? origin : [-2, 1],
    b: Point = kind === "point" ? [-3, 2] : [2, 2];
  const shift = mult(a, -clamp(t - 1)),
    start = add(a, shift),
    end = add(b, shift);
  const corner: Point = [b[0], a[1]];
  const tip = t < 1 ? between(a, b, t) : end;
  if (kind === "point") {
    const current = t <= 1 ? between(a, corner, t) : between(corner, b, t - 1);
    return (
      <>
        <Axes plot={p} complex />
        <Line a={p(a)} b={p(b)} dashed />
        {t > 1 && <Line a={p([0, 2])} b={p(b)} dashed />}
        <Arrow a={p(a)} b={p(between(a, corner, clamp(t)))} />
        <Arrow
          a={p(corner)}
          b={p(between(corner, b, clamp(t - 1)))}
          color={gold}
        />
        <Dot at={p(current)} />
        <Label at={add(p(a), [-12, 13])} text="$O$" />
        {t === 2 && <Label at={add(p(b), [11, -10])} text="$z$" />}
        <Label at={add(p(corner), [0, 15])} text="$-3$" />
        <Label at={add(p([0, 2]), [12, 0])} text="$2$" />
      </>
    );
  }
  return (
    <>
      <Axes plot={p} complex={complex} />
      <Trace points={[p(a), p(corner), p(b)]} dashed color={grid} />
      <Dot at={p(a)} color={ink} />
      <Dot at={p(b)} color={gold} />
      <Arrow a={p(start)} b={p(tip)} />
      {t > 1 && (
        <g opacity={clamp(t - 1)}>
          <Trace
            points={[p([end[0], 0]), p(end), p([0, end[1]])]}
            color={teal}
            dashed
          />
          {t === 2 && <>
            <Label at={add(p([4, 0]), [0, 15])} text="$4$" />
            <Label at={add(p([0, 1]), [-12, -11])} text="$1$" />
          </>}
          <Dot at={p(end)} />
        </g>
      )}
      <Label at={add(p(a), [-10, 15])} text={complex ? "$\\alpha$" : "$A$"} />
      <Label at={add(p(b), [12, -10])} text={complex ? "$\\beta$" : "$B$"} />
    </>
  );
}
function vectorComparison(t: number) {
  const p = plane(147, 106, 10);
  const direction: Point = [1, -4];
  const start = mult([1, 2], 1 - clamp(t));
  const tip = add(start, direction);
  const opposite = mult(direction, -2 * clamp(t - 1));
  const initial = Math.atan2(direction[1], direction[0]);
  const angle = initial + (pi / 2) * clamp(t - 2);
  const length = Math.hypot(...direction);
  const turned = polar(length, angle);
  const foot = mult(direction, 0.25), side = mult(turned, 0.25);
  return (
    <>
      <Axes plot={p} />
      <Arrow a={p(start)} b={p(tip)} color={ink} />
      <Dot at={p(start)} color={ink} />
      {t === 0 && (
        <>
          <Label at={add(p(start), [34, -5])} text="$B(1,2)$" width={70} />
          <Label at={add(p(tip), [43, 7])} text="$A(2,-2)$" width={85} />
        </>
      )}
      {t >= 1 && (
        <>
          <Label at={add(p(origin), [-14, 12])} text="$O$" />
          <Label at={add(p(tip), [-72, -1])} text={m`$\overrightarrow{BA}=(1,-4)$`} width={150} />
        </>
      )}
      {t > 1 && <Arrow a={p(origin)} b={p(opposite)} color={gold} />}
      {t >= 2 && <Label at={add(p(opposite), [-58, 0])} text={m`$\vec u=(-2,8)$`} color={gold} width={126} />}
      {t > 2 && (
        <>
          <Trace points={sample(initial, angle, a => p(polar(length, a)))} color={teal} dashed />
          <Arrow a={p(origin)} b={p(turned)} color={teal} />
        </>
      )}
      {t === 3 && (
        <>
          <Trace points={[foot, add(foot, side), side].map(p)} color={ink} />
          <Label at={add(p(turned), [53, -9])} text={m`$\vec v=(4,1)$`} color={teal} width={116} />
        </>
      )}
    </>
  );
}
function scaleVector(t: number, normalize: boolean) {
  const p = normalize ? plane(96, 108, 42) : plane(132, 122, 24),
    v: Point = [2, 1];
  const k = normalize ? mix(1, 1 / Math.hypot(...v), t) : mix(1, -1.5, t);
  return (
    <>
      <Axes plot={p} />
      <Arrow a={p(origin)} b={p(v)} color={grid} />
      <Arrow a={p(origin)} b={p(mult(v, k))} />
      {normalize && (
        <circle
          cx={p(origin)[0]}
          cy={p(origin)[1]}
          r={42}
          stroke={gold}
          fill="none"
          strokeDasharray="3 4"
        />
      )}
      <Dot at={p(mult(v, k))} />
      <Label
        at={add(p(v), [22, -12])}
        text="$(2,1)$"
        width={62}
      />
      {t > 0.85 && (
        <Label
          at={normalize ? [194,92] : add(p(mult(v, k)), [-13,-25])}
          width={83}
          text={normalize ? m`$|\vec u|=1$` : m`$(-3,-\frac32)$`}
        />
      )}
      {normalize && <Label at={add(p([-1, 0]), [-9, 15])} text="$-1$" />}
    </>
  );
}
function dotAngle(t: number, angle: boolean) {
  const p = plane(145, 127, angle ? 30 : 25),
    theta = angle ? ((30 + 60 * t) * pi) / 180 : pi / 3;
  const tip = polar(angle ? 3 : 4, theta),
    foot: Point = [tip[0], 0];
  return (
    <>
      <Axes plot={p} />
      <Arrow a={p(origin)} b={p([angle ? 3.8 : 1, 0])} color={ink} />
      <Arrow a={p(origin)} b={p(tip)} color={gold} />
      <Line
        a={p(tip)}
        b={p(between(tip, foot, angle ? 1 : t))}
        dashed
        color={gold}
      />
      <Arrow a={p(origin)} b={p(mult(foot, angle ? 1 : t))} />
      <Dot at={p(between(tip, foot, angle ? 1 : t))} />
      <Trace points={sample(0, theta, (a) => p(polar(0.55, a)))} color={gold} />
      <Label
        at={angle ? [243, 38] : [177, 108]}
        color={gold}
        width={54}
        text={`$${Math.round((theta * 180) / pi)}^\\circ$`}
      />
      {!angle && (
        <>
          <Line a={add(p([1, 0]), [0,-3])} b={add(p([1, 0]), [0,4])} color={ink} />
          <Label at={add(p([1, 0]), [-1, 15])} text="$1$" />
          {t === 1 && <Label at={add(p(foot), [0, 15])} text="$2$" color={teal} />}
        </>
      )}
    </>
  );
}
function centroid(t: number) {
  const p = plane(147, 115, 25),
    a: Point = [-3, 0],
    b: Point = [3, 0],
    c: Point = [0, 3],
    mid = between(a, b, 0.5),
    g = between(mid, c, 1 / 3);
  const tip = t <= 1 ? between(a, b, 0.5 * t) : between(mid, g, t - 1);
  return (
    <>
      <Trace points={[p(a), p(b), p(c)]} closed fill={pale} />
      <Line a={p(mid)} b={p(c)} dashed color={gold} />
      <Line a={p(a)} b={p(between(b, c, 0.5))} dashed />
      <Dot at={p(tip)} />
      {t >= 1 && <Label at={add(p(mid), [0, 15])} text="$M$" />}
      {t === 2 && <Label at={add(p(g), [14, 0])} text="$G$" />}
      {[a, b, c].map((v, i) => (
        <Label
          key={i}
          at={add(p(v), [i === 1 ? 10 : -10, i === 2 ? -12 : 13])}
          text={"$" + "ABC"[i] + "$"}
        />
      ))}
    </>
  );
}
function basis(t: number) {
  const p = plane(83, 137, 35),
    a: Point = [1, 0],
    b: Point = [0.5, 1],
    elbow = mult(a, 2),
    end = add(elbow, b);
  return (
    <>
      <Axes plot={p} />
      <Arrow a={p(origin)} b={p(a)} color={teal} />
      <Arrow a={p(origin)} b={p(b)} color={gold} />
      <Arrow a={p(origin)} b={p(mult(elbow, clamp(t)))} />
      <Arrow
        a={p(elbow)}
        b={p(add(elbow, mult(b, clamp(t - 1))))}
        color={gold}
      />
      <Line a={p(origin)} b={p(end)} dashed />
      <Dot at={p(end)} color={ink} />
      <Label at={add(p(origin), [-12, 12])} text="$O$" />
      <Label at={add(p(end), [13, -9])} text="$P$" />
      <Label at={add(p(a), [0, 15])} text={m`$\vec a$`} color={teal} />
      <Label at={add(p(b), [-12, -10])} text={m`$\vec b$`} color={gold} />
    </>
  );
}
function segmentIntersection(t: number) {
  const p = plane(102, 136, 17.5);
  const a: Point = [0, 0], b: Point = [6, 6], c: Point = [6, 0], end: Point = [0, 6];
  // Only the endpoint moves. The supporting line and its intersection stay fixed.
  const d = between(end, [5, 1], clamp(t - 1));
  const meeting = between(a, b, 0.5);
  const moving = t > 1 && t < 2;
  return (
    <>
      <Axes plot={p} />
      <Line a={p(a)} b={p(b)} color={teal} weight={3} />
      {t > 1 && <Line a={p(end)} b={p(d)} color={gold} dashed />}
      <Line a={p(c)} b={p(d)} color={gold} weight={3} />
      <Label at={add(p(a), [-31, 15])} text="$A(0,0)$" color={teal} width={70} />
      <Label at={add(p(b), [35, 0])} text="$B(6,6)$" color={teal} width={70} />
      <Label at={add(p(c), [24, 15])} text="$C(6,0)$" color={gold} width={70} />
      {!moving && <Label at={add(p(d), t < 2 ? [-36, 8] : [35, -6])} text={t < 2 ? "$D(0,6)$" : "$D(5,1)$"} color={gold} width={70} />}
      <Dot at={p(d)} color={gold} />
      {t < 1 ? (
        <>
          <Dot at={p(between(a, b, t / 2))} color={teal} />
          <Dot at={p(between(c, end, t / 2))} color={gold} />
        </>
      ) : (
        <>
          <Dot at={p(meeting)} color={ink} />
          <Label at={add(p(meeting), [-17, 0])} text="$P$" />
        </>
      )}
    </>
  );
}
function walkLine(t: number) {
  const p = plane(118, 129, 21),
    a: Point = [-2, 0],
    b: Point = [2, 2];
  const tip = between(a, b, 1.5 * t);
  return (
    <>
      <Axes plot={p} />
      <Line a={p(between(a, b, -0.4))} b={p(between(a, b, 2))} dashed />
      <Line a={p(a)} b={p(b)} color={teal} weight={3} />
      {[a, b].map((v, i) => (
        <g key={i}>
          <Dot at={p(v)} color={ink} />
          <Label at={add(p(v), [9, 13])} text={i ? "$B$" : "$A$"} />
        </g>
      ))}
      <Dot at={p(tip)} color={gold} />
      {t === 1 && <Label at={add(p(tip), [4, -18])} width={65} text={m`$t=\frac32$`} />}
    </>
  );
}
function midpointProof(t: number) {
  const p = plane(132, 130, 25),
    a: Point = [-3, 0],
    b: Point = [3, 0],
    c: Point = [-1, 4];
  const u = between(c, a, t * 0.5),
    v = between(c, b, t * 0.5);
  return (
    <>
      <Trace points={[p(a), p(b), p(c)]} closed />
      <Arrow a={p(a)} b={p(b)} color={ink} />
      <Arrow a={p(u)} b={p(v)} color={gold} />
      <Dot at={p(u)} />
      <Dot at={p(v)} />
      <Label at={add(p(c), [0, -13])} text="$C$" />
      <Label at={add(p(a), [-4, 15])} text="$A$" />
      <Label at={add(p(b), [5, 15])} text="$B$" />
      {t === 1 && <>
        <Label at={add(p(u), [-13, 0])} text="$M$" />
        <Label at={add(p(v), [14, 0])} text="$N$" />
      </>}
    </>
  );
}
function space(
  t: number,
  kind: "dot" | "division" | "plane" | "sphere" | "check",
) {
  // Oblique projection of a right-handed frame. Lengths are measured in space.
  const p = ([x, y, z]: SpacePoint): Point => [
    151 + 28 * x - 18 * y,
    126 + 7 * x - 10 * y - (kind === "plane" ? 17 : 23) * z,
  ];
  const o: SpacePoint = [0, 0, 0];
  if (kind === "sphere") {
    // Orthographic drawing of one meridian and the equator of a sphere.
    const cx = 160,
      cy = 83,
      r = 59,
      theta = t * pi * 1.5;
    const tip: Point = [
      cx + r * Math.cos(theta),
      cy - r * 0.32 * Math.sin(theta),
    ];
    return (
      <>
        <circle cx={cx} cy={cy} r={r} stroke={grid} fill={pale} />
        <ellipse
          cx={cx}
          cy={cy}
          rx={r}
          ry={r * 0.32}
          stroke={teal}
          fill="none"
        />
        <Line a={[cx, cy]} b={tip} color={gold} weight={2.5} />
        <Dot at={[cx, cy]} color={ink} />
        <Dot at={tip} color={gold} />
        <Label at={[cx, cy + 28]} text="$O$" />
      </>
    );
  }
  const x = 2 * clamp(t), y = 2 * clamp(t - 1);
  const slope = kind === "plane" ? clamp(t - 2) : 0;
  const base = kind === "plane" ? 3 : 1;
  const onPlane = (u: number, v: number) => p([u, v, base + slope * u]);
  const axes: SpacePoint[] = [
    [4.2, 0, 0],
    [0, 4.4, 0],
    [0, 0, kind === "plane" ? 6 : 4.2],
  ];
  return (
    <>
      {axes.map((v, i) => (
        <g key={i}>
          <Line a={p(o)} b={p(v)} />
          <Label at={add(p(v), [8, -6])} text={"$" + "xyz"[i] + "$"} />
        </g>
      ))}
      <Label at={add(p(o), [-10, 12])} text="$O$" />
      {kind === "division" && (
        <>
          <Line a={p([0, 0, 0])} b={p([3, 2, 3])} color={ink} />
          <Trace
            points={[
              p([0, 0, 0]),
              p([(3 * t) / 2, 0, 0]),
              p([(3 * t) / 2, t, 0]),
              p([(3 * t) / 2, t, (3 * t) / 2]),
            ]}
            color={gold}
            dashed
          />
          <Dot at={p([(3 * t) / 2, t, (3 * t) / 2])} />
          <Dot at={p([3, 2, 3])} color={ink} />
          <Label
            at={add(p([3, 2, 3]), [17, -11])}
            text="$(3,2,3)$"
            width={75}
          />
          {t === 1 && (
            <Label
              at={add(p([1.5, 1, 1.5]), [-30, -14])}
              text={m`$(\frac32,1,\frac32)$`}
              width={100}
            />
          )}
        </>
      )}
      {kind === "dot" && (
        <>
          <Arrow a={p(o)} b={p([2, 1, 3])} color={gold} />
          <Line
            a={p([2, 1, 3])}
            b={p([2, 1, 3 * (1 - t)])}
            color={gold}
            dashed
          />
          <Arrow a={p([2, 1, 0])} b={p([2, 1, 3 * t])} />
          <Label
            at={add(p([2, 1, 3]), [17, -11])}
            text="$(2,1,3)$"
            width={80}
          />
          {t === 1 && <Label at={add(p([2, 1, 1.5]), [15, 0])} text="$3$" />}
        </>
      )}
      {(kind === "plane" || kind === "check") && (
        <>
          <Trace
            points={[onPlane(0, 0), onPlane(x, 0), onPlane(x, y), onPlane(0, y)]}
            closed
            fill={pale}
          />
          <Line a={onPlane(0, 0)} b={onPlane(x, 0)} color={ink} weight={3} />
          <Line a={onPlane(0, y)} b={onPlane(x, y)} color={teal} weight={3} />
          {slope > 0 && <Line a={p([2, 2, base])} b={onPlane(x, y)} dashed color={gold} />}
          <Dot at={onPlane(x, y)} />
          {kind === "plane" ? (
            <>
              <Line a={onPlane(0, 0)} b={add(onPlane(0, 0), [18, 16])} />
              <Dot at={onPlane(0, 0)} color={ink} />
              <Label at={add(onPlane(0, 0), [36, 26])} text="$(0,0,3)$" width={74} />
            </>
          ) : (
            <Label at={add(onPlane(0, 0), [-19, -2])} text="$1$" />
          )}
          {t === 1 && <Label at={add(onPlane(x, y), [37, 0])} text={`$(2,0,${base})$`} width={74} />}
          {(t === 2 || t === 3) && <Label at={add(onPlane(x, y), [37, -9])} text={`$(2,2,${base + 2 * slope})$`} width={74} />}
        </>
      )}
    </>
  );
}
function complexAngle(t: number) {
  const p = plane(132, 115, 21);
  // Translate the actual example, then vary only the horizontal component
  // of gamma - alpha. The angle is measured from beta - alpha throughout.
  const offset = 1 - clamp(t), shift = 3 * clamp(t - 2);
  const vertex: Point = [offset, offset];
  const b = add(vertex, [3, 0]), c = add(vertex, [shift, 3]);
  const angle = Math.atan2(3, shift) * clamp(t - 1);
  const tip = t >= 2 ? c : add(vertex, polar(3, angle));
  return (
    <>
      <Axes plot={p} complex />
      <Arrow a={p(vertex)} b={p(b)} color={ink} />
      <Line a={p(vertex)} b={p(c)} dashed color={gold} />
      <Dot at={p(c)} color={gold} />
      {t > 1 && (
        <>
          <Trace points={sample(0, angle, v => p(polar(1.2, v)))} color={teal} />
          <Arrow a={p(vertex)} b={p(tip)} color={gold} />
        </>
      )}
      <Dot at={p(vertex)} color={ink} />
      {t === 0 && (
        <>
          <Label at={add(p(vertex), [12, -10])} text={m`$\alpha$`} />
          <Label at={add(p(b), [12, 0])} text={m`$\beta$`} />
          <Label at={add(p(c), [12, -2])} text={m`$\gamma$`} color={gold} />
        </>
      )}
      {t >= 1 && (
        <>
          <Label at={add(p(vertex), [-12, 13])} text="$O$" />
          <Label at={add(p(b), [12, 15])} text={m`$\beta-\alpha$`} width={70} />
          {(t <= 2 || t === 3) && <Label at={add(p(c), t === 3 ? [36, 0] : [-36, 0])} text={m`$\gamma-\alpha$`} width={70} color={gold} />}
        </>
      )}
    </>
  );
}
function complexTurn(
  t: number,
  kind: "polar" | "product" | "powers" | "check",
  complex = true,
) {
  const radius = kind === "powers" ? 1 : 2,
    unit = kind === "powers" ? 48 : 29;
  const p = plane(160, 86, unit);
  const offset: Point =
    kind === "check" ? [-1.2, -0.8] : origin;
  const initial =
    kind === "polar"
      ? 0
      : kind === "powers"
        ? pi / 6
        : pi / 7;
  const rotation =
    kind === "polar" ? (2 * pi) / 3 : kind === "powers" ? pi / 6 : pi / 2;
  const movingCenter = mult(
    offset,
    1 - clamp(t) + (kind === "check" ? clamp(t - 2) : 0),
  );
  const a =
    kind === "check"
      ? initial + rotation * clamp(t - 1)
      : initial + rotation * (kind === "product" ? clamp(t) : t);
  const clockwise = initial - rotation * clamp(t - 1);
  const end = add(movingCenter, polar(radius, a));
  return (
    <>
      <Axes plot={p} complex={complex} />
      <circle
        cx={p(movingCenter)[0]}
        cy={p(movingCenter)[1]}
        r={radius * unit}
        fill="none"
        stroke={grid}
        strokeDasharray="3 3"
      />
      <Arrow
        a={p(movingCenter)}
        b={p(add(movingCenter, polar(radius, initial)))}
        color={grid}
      />
      <Trace
        points={sample(initial, a, (v) =>
          p(
            add(
              movingCenter,
              polar(kind === "powers" ? radius : (kind === "polar" ? 0.45 : 0.75) * radius, v),
            ),
          ),
        )}
        color={kind === "product" ? teal : gold}
      />
      {(kind === "check") && (
        <Line
          a={p(movingCenter)}
          b={p(add(movingCenter, polar(radius, initial + rotation)))}
          dashed
          color={gold}
        />
      )}
      <Arrow a={p(movingCenter)} b={p(end)} />
      <Dot at={p(end)} />
      {kind === "product" && (
        <>
          <Label at={add(p(polar(radius, initial)), [14, 5])} text="$z$" />
          {t >= 1 && <Label at={add(p(end), [-15, -8])} text="$iz$" color={teal} />}
          {t > 1 && (
            <>
              <Trace points={sample(initial, clockwise, v => p(polar(radius * 0.75, v)))} color={gold} />
              <Arrow a={p(origin)} b={p(polar(radius, clockwise))} color={gold} />
              <Dot at={p(polar(radius, clockwise))} color={gold} />
              {t === 2 && <Label at={add(p(polar(radius, clockwise)), [21, 2])} text="$-iz$" color={gold} />}
            </>
          )}
        </>
      )}
      {(kind === "check") && (
        <>
          <Dot at={p(movingCenter)} color={ink} />
          {Number.isInteger(t) && <Label at={add(p(movingCenter), [-12, 12])}
            text={t === 0 || t === 3 ? m`$\alpha$` : "$O$"} />}
        </>
      )}
      {kind === "powers" && (
        <>
          <Label at={add(p([1, 0]), [2, 15])} text="$1$" />
          {Number.isInteger(t) && (
            <Label
              at={add(p(end), [15, -9])}
              text={t === 0 ? "$z$" : t === 1 ? "$z^2$" : "$z^3$"}
            />
          )}
          {t > 1 && <Line a={p(origin)} b={p(polar(1, pi / 3))} dashed />}
        </>
      )}
      {kind === "polar" && (
        <>
          <Trace
            points={[p([end[0], 0]), p(end), p([0, end[1]])]}
            color={gold}
            dashed
          />
          {t === 0 && <Label at={add(p([2, 0]), [4, 14])} text="$2$" />}
          {(t === 1 || t === 2) && (
            <>
              <Label at={add(p([-1, 0]), t === 1 ? [-2, 14] : [-14, -14])} text="$-1$" />
              <Label
                at={add(p([0, end[1]]), t === 1 ? [17, 8] : [19, -8])}
                width={58}
                text={t === 1 ? m`$\sqrt3$` : m`$-\sqrt3$`}
              />
            </>
          )}
        </>
      )}
    </>
  );
}
function turnParabola(t:number){
  const p=plane(160,86,13);
  const {rotate,onCurve,focus,point,foot,start,end}=rotatedParabola(t);
  const labelAt=(a:Point)=>p(rotate(a));
  return (
    <g data-parabola-turn={t}>
      <Axes plot={p}/>
      <g data-focus-line=""><Line a={p(start)} b={p(end)} color={ink} weight={2}/></g>
      <g data-trajectory=""><Trace points={sample(-4.25,4.25,u=>p(onCurve(u)),101)} color={ink}/></g>
      <g data-equal-lengths="">
        <Line a={p(focus)} b={p(point)} color={teal} weight={3}/>
        <Line a={p(foot)} b={p(point)} color={gold} weight={3}/>
        <Trace points={[labelAt([-2,3.5]),labelAt([-1.5,3.5]),labelAt([-1.5,4])]} color={gold}/>
      </g>
      <Dot at={p(focus)} color={teal}/>
      <Dot at={p(foot)} color={gold}/>
      <Dot at={p(point)} color={ink}/>
      <Label at={p([-.85,-.85])} text="$O$" width={20}/>
      <Label at={labelAt([3.25,2.98])} text="$P$" width={22} clearLine/>
      <Label at={labelAt([-3.08,4.37])} text="$H$" width={22} color={gold} clearLine/>
      {t===0||t===1?<Label at={t===0?[229,103]:[207,43]}
        text={t===0?"$F(2,0)$":"$F(0,2)$"} color={teal} width={66}/>:
        <Label at={labelAt([3.25,-1.15])} text="$F$" width={24} color={teal} clearLine/>}
      {t===0&&<Label at={[99,134]} text="$x=-2$" width={62}/>}
      {t===1&&<Label at={[207,130]} text="$y=-2$" width={62}/>}
    </g>
  );
}

function locus(t: number, kind: "circle" | "parabola" | "hyperbola") {
  const p = plane(152, 95, 21);
  if (kind === "circle") {
    const center: Point = [1, 0],
      at = (u: number) => p(add(center, polar(2, u))),
      s = t * 2 * pi;
    // Place the length beside its radius, well clear of the centre's axis label.
    const lengthLabel = add(p(add(center, polar(1.25, s))), [
      -14 * Math.sin(s),
      6 - 14 * Math.cos(s),
    ]);
    return (
      <>
        <Axes plot={p} complex />
        <Trace points={sample(0, s, at, 90)} />
        <Line a={p(center)} b={at(s)} color={gold} />
        <Dot at={p(center)} color={ink} />
        <Dot at={at(s)} />
        <Label at={add(p(center), [0, 19])} text="$1$" clearLine />
        <Label at={lengthLabel} text="$2$" color={gold} />
      </>
    );
  }
  if (kind === "parabola") {
    const at = (u: number): Point => [u, (u * u) / 4],
      x = mix(-3, 3, t),
      pt = at(x);
    return (
      <>
        <Axes plot={p} />
        <Trace points={sample(-3.6, 3.6, (u) => p(at(u)))} />
        <Line a={p([-5, -1])} b={p([5, -1])} color={ink} />
        <Line a={p([0, 1])} b={p(pt)} color={teal} weight={2.5} />
        <Line a={p([x, -1])} b={p(pt)} color={gold} weight={2.5} />
        <Dot at={p([0, 1])} color={ink} />
        <Label at={add(p([0, 1]), [-13, -24])} text="$F$" />
        <Dot at={p(pt)} />
        <Label at={add(p([4.75, -1]), [3, 15])} text="$y=-1$" width={59} />
        <Trace
          points={[
            [x, -0.72],
            [x + 0.28, -0.72],
            [x + 0.28, -1],
          ].map((v) => p(v as Point))}
          color={gold}
        />
      </>
    );
  }
  const at = (s: number): Point => [2 * Math.cosh(s), Math.sinh(s)],
    s = mix(0, 1.55, t);
  return (
    <>
      <Axes plot={p} />
      {[-1, 1].map((sign) => (
        <g key={sign}>
          <Line a={p([-5, -2.5 * sign])} b={p([5, 2.5 * sign])} dashed />
          <Trace
            points={sample(-1.7, 1.7, (u) => {
              const [x, y] = at(u);
              return p([sign * x, y]);
            })}
          />
        </g>
      ))}
      <Line
        a={p(at(s))}
        b={p([at(s)[0], at(s)[0] / 2])}
        color={gold}
        weight={2.1}
      />
      <Dot at={p(at(s))} />
      <Label at={add(p([2, 0]), [-12, 11])} text="$2$" clearLine />
      <Label
        at={add(p([4.3, 2.15]), [0, -30])}
        text={m`$y=\frac{x}{2}$`}
        width={70}
      />
    </>
  );
}
function conicShift(t: number) {
  const p = plane(130, 105, 24),
    curve = (u: number) => p([2 * Math.cos(u) + 2 * t, Math.sin(u) + t]);
  return (
    <>
      <Axes plot={p} />
      <Trace
        points={sample(0, 2 * pi, (u) => p([2 * Math.cos(u), Math.sin(u)]))}
        dashed
        color={grid}
      />
      <Trace points={sample(0, 2 * pi, curve)} />
      <Arrow a={p(origin)} b={p([2 * t, t])} color={gold} />
      <Dot at={curve(pi / 2)} />
      <Dot at={p([2 * t, t])} color={gold} />
      {t === 1 && (
        <>
          <Trace
            points={[p([2, 0]), p([2, 1]), p([0, 1])]}
            color={gold}
            dashed
          />
          <Label at={add(p([2, 0]), [0, 15])} text="$2$" />
          <Label at={add(p([0, 1]), [-11, 0])} text="$1$" />
        </>
      )}
    </>
  );
}
function intersections(t: number, tangent: boolean) {
  const p = plane(155, 103, 27),
    r = 2,
    h = tangent ? mix(0, 2, t) : mix(2.8, 1, t);
  const x = Math.sqrt(Math.max(0, r * r - h * h));
  return (
    <>
      <Axes plot={p} />
      <circle
        cx={155}
        cy={103}
        r={54}
        stroke={teal}
        strokeWidth="2"
        fill="none"
      />
      <Line a={p([-3.8, h])} b={p([3.8, h])} color={gold} weight={2.1} />
      {Number.isInteger(t) && (
        <Label
          at={add(p([-3, h]), [-4, h > 2.5 ? 13 : -13])}
          width={82}
          text={`$y=${h}$`}
        />
      )}
      {h <= r &&
        [-1, 1].map((sign) => (
          <Dot key={sign} at={p([sign * x, h])} color={ink} />
        ))}
      {t === 1 && (tangent
        ? <Label at={add(p([0, 2]), [35, -13])} text="$(0,2)$" width={62} />
        : [-1, 1].map((sign) => (
          <g key={sign}>
            <Line a={p([sign * x, h])} b={p([sign * x, 0])} dashed />
            <Line a={add(p([sign * x, 0]), [0, -3])} b={add(p([sign * x, 0]), [0, 3])} color={ink} />
            <Label at={add(p([sign * x, 0]), [sign < 0 ? 17 : -12, 15])}
              text={sign < 0 ? m`$-\sqrt3$` : m`$\sqrt3$`} />
          </g>
        )))}
    </>
  );
}
function traceCurve(t: number, kind: "eliminate" | "polar" | "range") {
  const p = plane(131, 129, 25);
  const end = kind === "polar" ? pi * t : 2 * t - 1;
  const pt = (u: number): Point =>
    kind === "polar" ? polar(2 * Math.cos(u), u) : [u, u * u];
  return (
    <>
      <Axes plot={p} />
      {kind !== "polar" && (
        <Trace
          points={sample(-2.1, 2.1, (u) => p(pt(u)))}
          dashed
          color={grid}
        />
      )}
      <Trace
        points={sample(kind === "polar" ? 0 : -1, end, (u) => p(pt(u)))}
        color={teal}
      />
      {kind === "polar" && <Line a={p(origin)} b={p(pt(end))} color={gold} />}
      <Dot at={p(pt(end))} />
      {kind === "polar" ? (
        <>
          <Label at={add(p([2, 0]), [0, 15])} text="$2$" />
          <Label at={add(p(origin), [-12, 13])} text="$O$" />
        </>
      ) : (
        <>
          {[-1, 1].map((x) => (
            <g key={x}>
              <Line a={p([x, 0])} b={p([x, 1])} dashed />
              <Label at={add(p([x, 0]), [0, 14])} text={"$" + x + "$"} />
            </g>
          ))}
        </>
      )}
    </>
  );
}
function representation(t: number, kind: "bars" | "table" | "route" | "links") {
  if (kind === "bars") {
    // Taller bars stay behind shorter ones when their paths cross.
    const bars = [
      { label: "蔵書", count: 15, from: 1, to: 0, fill: teal },
      { label: "開室時間", count: 9, from: 2, to: 1, fill: pale },
      { label: "座席", count: 6, from: 0, to: 2, fill: "white" },
    ].map(bar => ({ ...bar, x: 60 + 97 * mix(bar.from, bar.to, clamp(t)) }));
    const headingOpacity = clamp(1 - 6 * t) + clamp(6 * t - 5);
    const through = 2 * clamp(t - 1);
    const total = bars.reduce((n, bar) => n + bar.count, 0);
    let sum = 0;
    const shares = bars.map(bar => {
      sum += bar.count;
      const fraction = sum / total;
      return { at: [bar.x, 126 - 96 * fraction] as Point, percent: 100 * fraction };
    });
    const line = [shares[0].at, between(shares[0].at, shares[1].at, clamp(through))];
    if (through > 1) line.push(between(shares[1].at, shares[2].at, through - 1));
    return (
      <>
        {bars.map(({ count, fill, x }) => (
          <rect key={count} x={x - 18} y={126 - 5 * count} width={36}
            height={5 * count} fill={fill} stroke={teal} />
        ))}
        <Line a={[23, 127]} b={[292, 127]} />
        {bars.map(({ count, label, x }) => (
          <g key={label}>
            <rect x={x - 10} y={100 - 5 * count} width={20} height={19} rx={3} fill="white" />
            <Label at={[x, 112 - 5 * count]} text={`$${count}$`} />
            {headingOpacity > 0 && <g opacity={headingOpacity}><Label at={[x, 143]} text={label} width={78} /></g>}
          </g>
        ))}
        {t > 1 && (
          <>
            <Trace points={line} color={ink} />
            {shares.map(({ at, percent }, i) => through >= i && (
              <g key={percent}>
                <Dot at={at} color={ink} />
                <Label at={add(at, i === 0 ? [-37, 0] : i === 1 ? [0, -16] : [20, -15])}
                  width={i === 0 ? 46 : 68} text={m`$${percent}\%$`} />
              </g>
            ))}
          </>
        )}
      </>
    );
  }
  if (kind === "table") {
    const p = (row: number, col: number): Point => [
      121 + 80 * col,
      73 + 49 * row,
    ];
    const at = p(clamp(t), 1 - clamp(t - 1));
    return (
      <>
        {["食パン", "菓子パン"].map((s, i) => (
          <Label key={s} at={[121 + 80 * i, 35]} text={s} width={76} />
        ))}
        {["店舗一", "店舗二"].map((s, i) => (
          <Label key={s} at={[56, 73 + 49 * i]} text={s} width={62} />
        ))}
        <rect
          x={at[0] - 28}
          y={at[1] - 19}
          width={56}
          height={38}
          rx="6"
          stroke={teal}
          fill={pale}
        />
        {[3, 2, 3, 4].map((n, i) => (
          <Label
            key={i}
            at={p(Math.floor(i / 2), i % 2)}
            text={"$" + n + "$"}
          />
        ))}
      </>
    );
  }
  const a: Point = [48, 116], b: Point = [158, 39], c: Point = [270, 116], d: Point = [158, 138];
  const changed = kind === "route" && t > 3;
  const secondPath = kind === "links" && t > 2;
  const path = kind === "route" ? [a, c, b, a, c] : [a, b, c];
  const step = Math.min(Math.floor(t), path.length - 2);
  const v = secondPath
    ? (t <= 2.5 ? between(a, d, 2 * (t - 2)) : between(d, c, 2 * (t - 2.5)))
    : between(path[step], path[step+1], clamp(t - step));
  return (
    <>
      <Trace points={[a, b, c]} color={ink} />
      <Line a={a} b={c} color={changed ? teal : grid} weight={changed ? 3 : 1.5} />
      {secondPath && (
        <>
          <Trace points={[a, d, c]} color={teal} />
          <Dot at={d} color={teal} />
          <Label at={add(d, [0, 15])} text="$D$" />
        </>
      )}
      {[a, b, c].map((pt, i) => (
        <g key={i}>
          <Dot at={pt} color={ink} />
          <Label
            at={add(pt, [0, i === 1 ? -15 : 15])}
            text={"$" + "ABC"[i] + "$"}
          />
        </g>
      ))}
      {kind === "route" && (
        <>
          <Label at={[90, 60]} text="$3$ 分" />
          <Label at={[224, 60]} text="$2$ 分" />
          <Label at={[158, 132]} text={changed ? "$4$ 分" : "$6$ 分"} />
        </>
      )}
      <Dot at={v} color={gold} r={6} />
    </>
  );
}

export const operationsC: OperationMap = {
  "mc-vector-components": scene(
    "始点を原点へ移す",
    [
      "点 $A(-2,1)$ から $B(2,2)$ への移動を考えます。",
      "右へ $4$、上へ $1$ 進む矢印です。",
      "矢印全体を動かしても向きと長さは同じ。始点が原点なら終点で成分 $(4,1)$ を読めます。",
    ],
    (t) => vectorFrame(t, "components"),
  ),
  "mc-vector-sum": "existing",
  "mc-vector-scalar": scene(
    "同じ直線上で矢印を伸ばす",
    [
      "矢印の成分は $(2,1)$ です。始点を固定し、倍率を $1$ から負の値へ変えます。",
      m`$-\frac32$ 倍で矢印は反対向き。横も縦も同じ倍率で、成分は $(-3,-\frac32)$ です。`,
    ],
    (t) => scaleVector(t, false),
  ),
  "mc-vector-length": scene(
    "向きを保って単位円まで縮める",
    [
      m`原点から $(2,1)$ までの長さは $\sqrt{2^2+1^2}=\sqrt5$。円の半径は $1$ です。`,
      m`長さを $\sqrt5$ で割ると、先端が円に届きます。単位ベクトルは $\vec u=(\frac2{\sqrt5},\frac1{\sqrt5})$ です。`,
    ],
    (t) => scaleVector(t, true),
  ),
  "mc-vector-dot": scene(
    "一方を他方の向きへ射影する",
    [
      m`なす角 $60^\circ$ の例で、横向きのベクトルの長さだけを $1$ にします。もう一方の長さは $4$ です。`,
      m`横向きの成分は $4\cos60^\circ=2$。単位ベクトルとの内積は $1\times 2=2$ です。`,
    ],
    (t) => dotAngle(t, false),
  ),
  "mc-vector-angle": scene(
    "垂直を境に射影の向きが変わる",
    [
      "金色の矢印を横軸の正の向きから回します。鋭角では射影の足は原点の右です。",
      "直角で足が原点に重なり、内積が $0$ になります。",
      "鈍角では足が左に移り、水平右向きのベクトルとの内積は負です。",
    ],
    (t) => dotAngle(t, true),
  ),
  "mc-vector-division": "existing",
  "mc-vector-centroid": scene(
    "二頂点の中点から、三つ目へ進む",
    [
      "三角形の頂点 $A,B,C$ に等しい重みを置きます。",
      "まず $A,B$ の中点へ集めると、そこに二頂点分の重みがあります。",
      m`中点から $C$ に向かって $\frac13$ 進むと重心。ほかの中線も同じ点を通ります。`,
    ],
    centroid,
  ),
  "mc-vector-basis": scene(
    "二方向の移動を順につなぐ",
    [
      m`点 $P$ に向かいます。一歩分のベクトルを $\vec a=(1,0)$、$\vec b=(\frac12,1)$ とします。`,
      m`まず $\vec a$ の向きに二歩進みます。`,
      m`さらに $\vec b$ の向きに一歩。二つの方向は平行でないので、$\overrightarrow{OP}=2\vec a+\vec b$ の係数は一組に決まります。`,
    ],
    basis,
  ),
  "mc-vector-intersection": scene(
    "交点が二つの線分に含まれるか",
    [
      "線分 $AB$ と $CD$ を、それぞれ始点から進む割合 $t,s$ で表します。始点で $0$、終点で $1$ です。",
      m`交点 $P(3,3)$ では $t=s=\frac12$。どちらの線分にも含まれます。`,
      m`$D$ を $(5,1)$ まで戻すと、交点 $P$ は同じでも $s=3$。$D$ の先になるので、線分どうしは交わりません。`,
    ],
    segmentIntersection,
  ),
  "mc-vector-line": scene(
    "線分の終点を越えて進む",
    [
      m`$P=A+t\overrightarrow{AB}$。$t=0$ のとき、点 $P$ は始点 $A$ にあります。`,
      m`$t=1$ で $B$ に着き、$t=\frac32$ では $B$ の先です。同じ式でも線分に限るには $0\le t\le1$ が必要です。`,
    ],
    walkLine,
  ),
  "mc-vector-proof": scene(
    "二辺を同じ割合で進む",
    [
      "頂点 $C$ から、二辺 $CA,CB$ の上を同じ割合で進みます。",
      m`中点 $M,N$ を結ぶと、$\overrightarrow{MN}=\frac12(\overrightarrow{CB}-\overrightarrow{CA})=\frac12\overrightarrow{AB}$。辺 $AB$ と同じ向きで、長さは半分です。`,
    ],
    midpointProof,
  ),
  "mc-vectors-check": scene(
    "平行と垂直を見分ける",
    [
      m`始点は $B(1,2)$、終点は $A(2,-2)$ です。`,
      m`始点を原点に移しても、移動は $\overrightarrow{BA}=(1,-4)$ のままです。`,
      m`反対向きに長さを $2$ 倍すると $\vec u=(-2,8)$。負の実数倍でも同じ直線上にあります。`,
      m`元の矢印を直角だけ回すと $\vec v=(4,1)$。垂直な二本の内積は $1\cdot4+(-4)\cdot1=0$ です。`,
    ],
    vectorComparison,
  ),
  "mc-space-coordinates": "existing",
  "mc-space-dot": scene(
    "鉛直方向の成分を取り出す",
    [
      "矢印は原点から $(2,1,3)$ へ向かいます。鉛直上向きの単位ベクトルとの内積を考えます。",
      "床へ垂線を下ろすと、高さの差は $3$。単位ベクトル $(0,0,1)$ との内積にはこの成分だけが残ります。",
    ],
    (t) => space(t, "dot"),
  ),
  "mc-space-division": scene(
    "三方向とも同じ割合だけ進む",
    [
      "原点と $(3,2,3)$ を結びます。線分の中点を探しましょう。",
      m`三方向の移動をそれぞれ半分にすると、点は線分の中点 $(\frac32,1,\frac32)$ に着きます。`,
    ],
    (t) => space(t, "division"),
  ),
  "mc-space-line-plane": scene(
    "直線をもう一つの方向へ動かす",
    [
      "高さが $3$ の点 $(0,0,3)$ から出発します。",
      "横の向きに動くと、同じ高さの直線上を進みます。",
      "奥へ平行移動すると、平面の一部ができます。どの点も $z=3$ です。",
      "横の向きを $(1,0,1)$ に変えます。$x$ が $1$ 増すと $z$ も $1$ 増し、平面は $z=3+x$ に変わります。",
    ],
    (t) => space(t, "plane"),
  ),
  "mc-space-normal-sphere": scene(
    "中心からの距離を保って点を動かす",
    [
      "球の中心 $O$ と、球面上の一点を結びます。横長の輪は赤道を斜めから見た形です。",
      "赤道上を回ると、見取り図の線は伸び縮みして見えても、空間での半径は一定です。球面では中心からの距離を一定にします。",
    ],
    (t) => space(t, "sphere"),
  ),
  "mc-space-check": scene(
    "一方向の軌跡を、もう一方向へ広げる",
    [
      "高さ $1$ の面上に出発点を取ります。",
      "横にだけ動けるとき、届く点は一本の直線上にあります。",
      "横と奥へ独立に動けると、同じ高さの平面上に届きます。図はその一部分です。",
    ],
    (t) => space(t, "check"),
  ),
  "mc-complex-point": scene(
    "実部と虚部から点を置く",
    [
      "複素数 $z=-3+2i$ の横の座標は $-3$、縦の座標は $2$ です。",
      "まず左へ $3$ 進みます。ここから縦の向きに移動します。",
      m`上に $2$ 進んで点に着きます。横と縦の長さから、原点との距離は $|z|=\sqrt{13}$ です。`,
    ],
    (t) => vectorFrame(t, "point"),
  ),
  "mc-complex-distance": scene(
    "二点間の移動を原点で測る",
    [
      m`$\alpha=-2+i$ と $\beta=2+2i$ を点にします。`,
      m`$\alpha$ から $\beta$ へは右に $4$、上に $1$ 進みます。`,
      m`両方から $\alpha$ を引くと、始点が原点になります。矢印の長さは変わらず、距離は $|4+i|=\sqrt{17}$ です。`,
    ],
    (t) => vectorFrame(t, "distance"),
  ),
  "mc-complex-polar": scene(
    "長さを決めて、偏角だけ回す",
    [
      "実軸の正の向きに、長さ $2$ の矢印を置きます。",
      m`反時計回りに $\frac{2\pi}{3}$ 回すと第2象限です。横の成分は $-1$、縦の成分は $\sqrt3$ です。`,
    ],
    (t) => complexTurn(t, "polar"),
  ),
  "mc-complex-product": scene(
    "長さを保って四分の一回転する",
    [
      "原点から点 $z$ への矢印を考えます。",
      m`$i$ を掛けると、絶対値はそのまま、反時計回りに $\frac\pi2$ 回ります。`,
      m`同じ $z$ を $i$ で割ると、時計回りに $\frac\pi2$ 回ります。$\frac zi=-iz$ です。`,
    ],
    (t) => complexTurn(t, "product"),
  ),
  "mc-complex-powers": scene(
    "同じ角を重ねる",
    [
      m`絶対値 $1$、偏角 $\frac\pi6$ の複素数 $z$ を円上に置きます。`,
      m`もう一度 $z$ を掛けると、$z^2$ の偏角は $\frac\pi3$ です。`,
      m`同じ角をもう一つ足すと $z^3$。偏角は $\frac\pi2$、絶対値は $1$ のままです。`,
    ],
    (t) => complexTurn(t, "powers"),
  ),
  "mc-complex-roots": "existing",
  "mc-complex-rotation": "existing",
  "mc-complex-locus": scene(
    "距離を固定して軌跡を描く",
    [
      "複素数 $1$ を表す点から、長さ $2$ の線分を伸ばします。",
      "線分を一周させた先端が $|z-1|=2$ のすべての点です。中心 $1$、半径 $2$ の円になります。",
    ],
    (t) => locus(t, "circle"),
  ),
  "mc-complex-angle": scene(
    "同じ頂点からの二方向を比べる",
    [
      m`$\alpha=1+i$ から $\beta=4+i$ と $\gamma=1+4i$ へ向かう二方向を比べます。`,
      m`全体から $\alpha$ を引くと、頂点が原点に移ります。二つの移動は $3$ と $3i$ です。`,
      m`商は $\frac{3i}{3}=i$。実軸から反時計回りに $90^\circ$ の向きです。`,
      m`$\gamma$ だけを右へ $3$ 動かすと、商は $\frac{3+3i}{3}=1+i$。角は $45^\circ$ に変わります。`,
    ],
    complexAngle,
  ),
  "mc-complex-check": scene(
    "中心の位置と回転を順に扱う",
    [
      m`原点以外の点 $\alpha$ を中心に、破線の方向まで点を回します。`,
      "中心と点を一緒に移し、中心を原点に合わせます。",
      "原点を中心に、点を反時計回りに直角だけ回します。",
      "中心と点を一緒に戻せば、最初の中心のまわりで回した点になります。",
    ],
    (t) => complexTurn(t, "check"),
  ),
  "mc-parabola": scene(
    "焦点と準線までの距離を比べる",
    [
      m`$y=\frac{x^2}{4}$ の焦点は $F(0,1)$、準線は $y=-1$。点から準線には垂線を下ろします。`,
      "点を放物線に沿って動かすと、焦点までの長さと準線までの垂直な長さが一緒に変わり、常に等しくなります。",
    ],
    (t) => locus(t, "parabola"),
  ),
  "mc-ellipse": "existing",
  "mc-hyperbola": scene(
    "漸近線との高さの差を比べる",
    [
      m`双曲線 $\frac{x^2}{4}-y^2=1$ の右の頂点 $(2,0)$ から出発します。破線は $y=\pm\frac x2$ です。`,
      m`右上に進むと、同じ $x$ での直線 $y=\frac x2$ との高さの差が縮みます。有限の $x$ では重なりません。`,
    ],
    (t) => locus(t, "hyperbola"),
  ),
  "mc-conic-shift": scene(
    "楕円上の全点を同じだけ移す",
    [
      m`中心が原点の楕円 $\frac{x^2}{4}+y^2=1$ を、右へ $2$、上へ $1$ 移します。`,
      m`移動後の点から $(2,1)$ を引けば元の点です。新しい式は $\frac{(x-2)^2}{4}+(y-1)^2=1$ です。`,
    ],
    conicShift,
  ),
  "mc-conic-intersection": scene(
    "横線の上にある円の点を探す",
    [
      "半径 $2$ の円 $x^2+y^2=4$ に向けて、横線を上から下ろします。",
      m`$y=1$ の線では左右の二点を通ります。円の式にも $y=1$ を入れると、$x=\pm\sqrt3$ が残ります。`,
    ],
    (t) => intersections(t, false),
  ),
  "mc-conic-tangent": scene(
    "二つの交点を一つに重ねる",
    [
      "原点中心、半径 $2$ の円を横線 $y=0$ が横切っています。交点は二つです。",
      "線を $y=2$ まで上げると二点が $(0,2)$ に重なります。代入後の式も $x^2=0$ となります。",
    ],
    (t) => intersections(t, true),
  ),
  "mc-conics-check": {
    ...scene("焦点と準線も一緒に回す",[
      m`$y^2=8x$ 上の点 $P(2,4)$ から準線に下ろした垂線の足を $H$ とすると、$PF=PH=4$ です。`,
      m`原点のまわりに反時計回りに $90^\circ$ 回すと、焦点は $y$ 軸上に移ります。$PF=PH$ は変わらず、今度は $x^2=8y$ です。`,
    ],turnParabola),
    duration:1600,
  },
  "mc-parametric-elimination": scene(
    "変数の範囲で通れる部分をたどる",
    [
      m`$x=t,\ y=t^2$ で $-1\le t\le1$。出発点は $(-1,1)$ です。`,
      m`$(1,1)$ で終わります。$t$ を消した $y=x^2$ のうち、$-1\le x\le1$ の部分だけを通ります。`,
    ],
    (t) => traceCurve(t, "eliminate"),
  ),
  "mc-parametric-ellipse": "existing",
  "mc-polar-coordinates": scene(
    "偏角を取って直交座標を読む",
    [
      "原点から距離 $2$ の点を正の横軸上に置きます。",
      m`偏角を $\frac{2\pi}{3}$ にすると、横は $2\cos\frac{2\pi}{3}=-1$、縦は $2\sin\frac{2\pi}{3}=\sqrt3$ です。`,
      m`$\frac{4\pi}{3}$ まで回すと、横は同じ $-1$ で縦は $-\sqrt3$。角を選ぶには、正弦の符号も必要です。`,
    ],
    (t) => complexTurn(t, "polar", false),
  ),
  "mc-polar-equation": scene(
    "半径が変わる点をたどる",
    [
      m`$r=2\cos\theta$ で $0\le\theta\le\frac\pi2$。角が $0$ のとき、点は $(2,0)$ です。`,
      m`角を増やすと半径は短くなり、$\theta=\frac\pi2$ で原点に着きます。元の式が $r=0$ を許すためです。`,
    ],
    (t) => traceCurve(t * 0.5, "polar"),
  ),
  "mc-curves-check": scene(
    "式を消去したあとで両端を戻す",
    [
      m`$x=t,\ y=t^2$、$-1\le t\le1$。端の値 $t=-1$ から動かします。`,
      "点は原点を通って $(1,1)$ で止まります。破線の続きにある点には、この範囲の $t$ が対応しません。",
    ],
    (t) => traceCurve(t, "range"),
  ),
  "mc-data-representation": scene(
    "多い順に並べて累積比率を読む",
    [
      "図書室への要望は座席 $6$ 件、蔵書 $15$ 件、開室時間 $9$ 件です。棒の高さが件数です。",
      "多い順に並べると、蔵書と開室時間で $15+9=24$ 件です。",
      m`折れ線は上位からの累積比率です。初めの二項目で $\frac{24}{30}=80\%$ になります。`,
    ],
    (t) => representation(t, "bars"),
  ),
  "mc-matrix-table": scene(
    "店舗の行と商品の列を合わせる",
    [
      "行は店舗、列は商品です。店舗一の菓子パンは $2$ 個です。",
      "同じ列で行を移ると、店舗二の菓子パンは $4$ 個です。",
      "店舗二のまま食パンの列へ移ると、第 $2$ 行第 $1$ 列の $3$ 個が読めます。",
    ],
    (t) => representation(t, "table"),
  ),
  "mc-matrix-product": "existing",
  "mc-discrete-graph": scene(
    "通った辺の所要時間を足す",
    [
      "三地点間の道はすべて双方向。辺に付いた数が所要時間です。",
      "$A$ から直接 $C$ へは $6$ 分です。帰りは $B$ を通る道と比べます。",
      "$C$ から $B$ へは $2$ 分です。",
      "$B$ から $A$ へさらに $3$ 分。合わせて $5$ 分なので、$B$ 経由の方が短くなります。",
      "直通だけが $4$ 分に変わると、同じ三地点でも直通が最短になります。",
    ],
    (t) => representation(t, "route"),
  ),
  "mc-representation-check": scene(
    "中継点をそろえて二本の辺をつなぐ",
    [
      "どの辺も双方向です。$A$ からちょうど二本の辺を使って $C$ に行きます。",
      "$A$ から $B$ へ。二本目は同じ中継点 $B$ から出発します。",
      "$B$ から $C$ へ。直接の道は辺が一本なので、条件に合うのは $B$ 経由だけです。",
      "中継点 $D$ を通る道を加えると、$B$ 経由と $D$ 経由の二通りです。行列の積でも、中継点ごとに数えて足します。",
    ],
    (t) => representation(t, "links"),
  ),
};
