import {
  Canvas,
  Dots,
  Label,
  Segment,
  axis,
  between,
  gold,
  navy,
  paleGold,
  paleTeal,
  step,
  teal,
} from "./Drawing";

const degrees = (angle: number) => (angle * Math.PI) / 180;
function sector(cx: number, cy: number, r: number, from: number, to: number) {
  const delta = Math.atan2(Math.sin(to - from), Math.cos(to - from));
  const point = (v: number) =>
    `${cx + r * Math.cos(v)} ${cy + r * Math.sin(v)}`;
  return `M${cx} ${cy}L${point(from)}A${r} ${r} 0 0 ${delta > 0 ? 1 : 0} ${point(from + delta)}Z`;
}

export function ParallelAngles({ time }: { time: number }) {
  const s = step(time),
    x = between(88, 179, s),
    y = between(119, 51, s);
  const angle = Math.atan2(-68, 91);
  return (
    <Canvas label="平行な二直線の一方の角を交点に沿って移すと、もう一方の同位角に重なる">
      <Segment x1={28} x2={287} y1={119} y2={119} />
      <Segment x1={28} x2={287} y1={51} y2={51} />
      <Segment
        x1={48}
        x2={224}
        y1={119 + (40 * 68) / 91}
        y2={51 - (45 * 68) / 91}
      />
      <path d={sector(88, 119, 31, angle, 0)} fill={paleGold} stroke={gold} />
      <path
        d={sector(x, y, 31, angle, 0)}
        fill={paleTeal}
        stroke={teal}
        strokeWidth="2"
      />
    </Canvas>
  );
}

export function OverlayTriangles({
  time,
  clockwise = true,
}: {
  time: number;
  clockwise?: boolean;
}) {
  const start = [52, 100],
    stop = clockwise ? [217, 80] : [222, 100];
  const x = between(start[0], stop[0], step(time)),
    y = between(start[1], stop[1], step(time));
  const turn = clockwise ? 90 : -90;
  return (
    <Canvas label="三角形を形を保って平行移動し、対応する頂点のまわりに回して重ねる">
      <g transform={`translate(${stop[0]} ${stop[1]}) rotate(${turn})`}>
        <polygon
          points="0,0 60,0 18,-39"
          stroke={gold}
          strokeWidth="3"
          fill={paleGold}
        />
      </g>
      <g transform={`translate(${x} ${y}) rotate(${turn * step(time, 1)})`}>
        <polygon
          points="0,0 60,0 18,-39"
          fill={paleTeal}
          fillOpacity=".78"
          stroke={teal}
          strokeWidth="2"
        />
        <circle r="4.4" fill={teal} />
        <path d="M28 -3v6" stroke={navy} strokeWidth="2" />
      </g>
    </Canvas>
  );
}

export function Enlarge({ time }: { time: number }) {
  const factor = 1 + 2 * step(time);
  return (
    <Canvas label="一つの頂点を固定し、対応する二辺を同じ倍率で伸ばして相似な三角形を作る">
      <g transform="translate(65 119)">
        <path d="M0 0L195 0 0 -78Z" stroke={axis} strokeDasharray="4 4" />
        <path
          d={`M0 0H${65 * factor}L0 ${-26 * factor}Z`}
          stroke={teal}
          fill={paleTeal}
          strokeWidth="2"
        />
        <path
          d="M0 0H65L0 -26Z"
          stroke={gold}
          strokeWidth="2"
          fill={paleGold}
        />
        <circle r="3.8" fill={navy} />
      </g>
      {Number.isInteger(time) && (
        <>
          <Label x={65 + 32.5 * factor} y={140} tex={String(5 * factor)} />
          <Label x={47} y={119 - 13 * factor} tex={String(2 * factor)} />
        </>
      )}
    </Canvas>
  );
}

export function Inscribed({ time }: { time: number }) {
  const cx = 160,
    cy = 80,
    r = 61;
  const onCircle = (deg: number) => [
    cx + r * Math.cos(degrees(deg)),
    cy + r * Math.sin(degrees(deg)),
  ];
  const a = onCircle(50),
    b = onCircle(130),
    p = onCircle(between(203, 328, step(time)));
  return (
    <Canvas label="同じ弧の両端を固定し、反対側の円周上を頂点が動いても円周角は変わらない">
      <circle cx={cx} cy={cy} r={r} stroke={axis} strokeWidth="1.8" />
      <path d={`M${a}A${r} ${r} 0 0 1 ${b}`} stroke={gold} strokeWidth="4.2" />
      <path d={`M${a}L${cx} ${cy}L${b}`} stroke={gold} strokeWidth="1.8" />
      <path
        d={sector(cx, cy, 16, degrees(50), degrees(130))}
        fill={paleGold}
        stroke={gold}
      />
      <path d={`M${a}L${p}L${b}`} stroke={teal} strokeWidth="2" />
      <path
        d={sector(
          p[0],
          p[1],
          20,
          Math.atan2(a[1] - p[1], a[0] - p[0]),
          Math.atan2(b[1] - p[1], b[0] - p[0]),
        )}
        fill={paleTeal}
        stroke={teal}
      />
      <Dots x={p[0]} y={p[1]} />
      <Dots x={cx} y={cy} color={gold} />
    </Canvas>
  );
}

export function FourTriangles({ time }: { time: number }) {
  const unit = 19,
    side = 7 * unit;
  const locations = [
    [0, 0, 0, 3],
    [7, 0, 7, 0],
    [7, 7, 3, 7],
    [0, 7, 3, 3],
  ];
  return (
    <Canvas label="正方形の中で四つの合同な直角三角形を並べ替え、残る面積が等しいことを確かめる">
      <g transform="translate(93 15)">
        <rect
          width={side}
          height={side}
          fill="#f9f3e6"
          stroke={navy}
          strokeWidth="2"
        />
        {locations.map(([sx, sy, ex, ey], i) => (
          <g
            key={i}
            transform={`translate(${unit * between(sx, ex, step(time))} ${unit * between(sy, ey, step(time))}) rotate(${90 * i})`}
          >
            <path
              d={`M0 0h${3 * unit}L0 ${4 * unit}Z`}
              stroke={teal}
              fill={paleTeal}
              fillOpacity=".9"
              strokeWidth="1.6"
            />
          </g>
        ))}
        {time === 0 && <Label x={side / 2} y={side / 2} tex="c^2" />}
        {time === 1 && (
          <>
            <Label x={1.5 * unit} y={1.5 * unit} tex="3^2" />
            <Label x={5 * unit} y={5 * unit} tex="4^2" />
          </>
        )}
      </g>
    </Canvas>
  );
}

export function TriangleArea({ time }: { time: number }) {
  const left = 94,
    right = 226,
    top = 48,
    bottom = 114,
    peakX = between(145, left, step(time));
  const vertices = `${left},${bottom} ${right},${bottom} ${peakX},${top}`;
  return (
    <Canvas label="底辺と高さを保って頂点を横に動かし、同じ直角三角形を合わせて長方形を作る">
      <Segment x1={63} x2={259} y1={top} y2={top} dashed />
      <polygon
        points={vertices}
        stroke={teal}
        fill={paleTeal}
        strokeWidth="2"
      />
      <Segment x1={peakX} x2={peakX} y1={top} y2={bottom} color={gold} dashed />
      {time > 1 && (
        <polygon
          points={vertices}
          transform={`rotate(${180 * step(time, 1)} 160 81)`}
          stroke={gold}
          fill={paleGold}
          fillOpacity=".85"
          strokeWidth="1.7"
        />
      )}
      <Label x={160} y={136} tex="6" />
      <Label x={74} y={82} tex="3" />
    </Canvas>
  );
}
