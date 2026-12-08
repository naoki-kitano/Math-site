import {
  Canvas,
  Dots,
  Label,
  Segment,
  between,
  gold,
  grid,
  indices,
  navy,
  paleTeal,
  step,
  teal,
} from "./Drawing";

export function CoordinateWalk({
  time,
  check = false,
}: {
  time: number;
  check?: boolean;
}) {
  const ox = check ? 117 : 96,
    oy = check ? 132 : 47,
    dx = check ? 15 : 37,
    dy = dx;
  const x = (v: number) => ox + v * dx,
    y = (v: number) => oy - v * dy;
  const xNow = 3 * step(time),
    yEnd = check ? 6 : -2,
    yNow = yEnd * step(time, 1);
  return (
    <Canvas
      label={
        check
          ? "入力3の縦線を追って直線と交わる高さ6を読む"
          : "原点から右に3、続いて下に2進んで点を取る"
      }
    >
      {indices(5).map((i) => (
        <Segment key={i} x1={x(i)} x2={x(i)} y1={17} y2={144} color={grid} />
      ))}
      <Segment x1={35} x2={292} y1={oy} y2={oy} />
      <Segment x1={ox} x2={ox} y1={11} y2={149} />
      <Label x={300} y={oy} tex="x" />
      <Label x={ox - 17} y={15} tex="y" />
      <Label x={ox - 14} y={oy + 15} tex="0" />
      {check && (
        <path
          d={`M${x(-0.4)} ${y(-0.8)} L${x(4)} ${y(8)}`}
          stroke={navy}
          strokeWidth="2"
        />
      )}
      <Segment
        x1={ox}
        x2={x(xNow)}
        y1={oy}
        y2={oy}
        color={gold}
        thickness={3}
      />
      <Segment
        x1={x(xNow)}
        x2={x(xNow)}
        y1={oy}
        y2={y(yNow)}
        color={teal}
        thickness={3}
      />
      <Dots x={x(xNow)} y={y(yNow)} />
      <Label x={x(3)} y={oy + (check ? 18 : -17)} tex="3" />
      <Label x={ox - 17} y={y(yEnd)} tex={String(yEnd)} />
      {time === 2 && (
        <Segment x1={ox} x2={x(3)} y1={y(yEnd)} y2={y(yEnd)} dashed />
      )}
    </Canvas>
  );
}

export function ConstantProduct({ time }: { time: number }) {
  const width = 2 + time,
    height = 12 / width,
    unit = 18;
  const left = 105,
    bottom = 132;
  return (
    <Canvas label="幅を広げるのに合わせて高さを下げ、面積12の長方形を保つ">
      {indices(7).map((i) => (
        <g key={i}>
          <Segment
            x1={left + i * unit}
            x2={left + i * unit}
            y1={bottom - 6 * unit}
            y2={bottom}
            color={grid}
          />
          <Segment
            x1={left}
            x2={left + 6 * unit}
            y1={bottom - i * unit}
            y2={bottom - i * unit}
            color={grid}
          />
        </g>
      ))}
      <rect
        x={left}
        y={bottom - height * unit}
        width={width * unit}
        height={height * unit}
        fill={paleTeal}
        fillOpacity=".65"
        stroke={teal}
        strokeWidth="2"
      />
      <Label x={left + (width * unit) / 2} y={bottom - (height * unit) / 2} tex="12" w={35} />
      {Number.isInteger(time) && (
        <>
          <Label x={left + (width * unit) / 2} y={148} tex={`x=${width}`} w={65} />
          <Label x={70} y={bottom - (height * unit) / 2} tex={`y=${height}`} w={65} />
        </>
      )}
    </Canvas>
  );
}

export function Slope({ time }: { time: number }) {
  const x = (n: number) => 150 + 22 * n,
    y = (n: number) => 139 - 22 * n;
  return (
    <Canvas label="切片の点から右に1、上に2進んで傾き2の直線上の次の点を取る">
      <Segment x1={51} x2={273} y1={139} y2={139} />
      <Segment x1={x(0)} x2={x(0)} y1={11} y2={147} />
      <Label x={284} y={139} tex="x" />
      <Label x={x(0) - 16} y={17} tex="y" />
      <path
        d={`M${x(-1.65)} ${y(-0.3)}L${x(1.35)} ${y(5.7)}`}
        stroke={navy}
        strokeWidth="2"
      />
      <Segment
        x1={x(0)}
        x2={x(step(time))}
        y1={y(3)}
        y2={y(3)}
        color={gold}
        thickness={3}
      />
      <Segment
        x1={x(step(time))}
        x2={x(step(time))}
        y1={y(3)}
        y2={y(3 + 2 * step(time, 1))}
        color={teal}
        thickness={3}
      />
      <Dots x={x(0)} y={y(3)} color={gold} />
      <Dots x={x(step(time))} y={y(3 + 2 * step(time, 1))} />
      <Label x={x(0) - 13} y={150} tex="0" />
      <Label x={x(0) - 15} y={y(3)} tex="3" />
      {time === 2 && <Label x={x(1) + 36} y={y(5) - 4} tex="(1,5)" w={60} />}
      {time >= 1 && <Label x={x(1)} y={y(3) + 19} tex="+1" />}
      {time === 2 && <Label x={x(1) + 20} y={y(4)} tex="+2" />}
    </Canvas>
  );
}

export function MirrorParabola({ time }: { time: number }) {
  const x = (v: number) => 160 + 39 * v,
    y = (v: number) => 134 - v * 5.9;
  const radius = between(1, 3, step(time)),
    height = 2 * radius * radius;
  const path = indices(65)
    .map((i) => {
      const v = -3.15 + (i * 6.3) / 64;
      return `${x(v)},${y(2 * v * v)}`;
    })
    .join(" ");
  return (
    <Canvas label="放物線上で正負の入力を同時に動かすと、二点が同じ高さのまま左右に開く">
      <Segment x1={19} x2={301} y1={134} y2={134} />
      <Segment x1={160} x2={160} y1={12} y2={146} />
      <Label x={304} y={148} tex="x" />
      <Label x={145} y={13} tex="y" />
      {Number.isInteger(time) && (
        <Label x={178} y={y(height) - 13} tex={String(height)} />
      )}
      <polyline points={path} stroke={navy} strokeWidth="2" />
      <Segment
        x1={x(-radius)}
        x2={x(radius)}
        y1={y(height)}
        y2={y(height)}
        dashed
        color={gold}
      />
      {[-1, 1].map((s) => (
        <g key={s}>
          <Segment
            x1={x(s * radius)}
            x2={x(s * radius)}
            y1={y(height)}
            y2={134}
            dashed
          />
          <Dots x={x(s * radius)} y={y(height)} />
          {Number.isInteger(time) && (
            <Label x={x(s * radius)} y={149} tex={String(s * radius)} />
          )}
        </g>
      ))}
    </Canvas>
  );
}
