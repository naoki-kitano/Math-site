import {
  Canvas,
  Dots,
  Label,
  NumberLine,
  Segment,
  Tile,
  axis,
  between,
  gold,
  indices,
  navy,
  paleGold,
  paleTeal,
  step,
  teal,
} from "./Drawing";

export function Eliminate({ time }: { time: number }) {
  const meet = step(time),
    divide = step(time, 1);
  return (
    <Canvas label="二式を足すとプラスとマイナスの同じ未知数が打ち消し合い、単位六個を二等分できる">
      {[0, 1].map((row) => (
        <g key={row}>
          <Tile
            x={between(23, 54, meet)}
            y={35 + 66 * row}
            w={57}
            h={28}
            tex="x"
          />
          <g opacity={1 - meet}>
            <Tile
              x={between(89, 115, meet)}
              y={between(35 + 66 * row, 68, meet)}
              w={52}
              h={28}
              tex={row === 0 ? "+y" : "-y"}
              secondary
            />
          </g>
          <g opacity={Math.max(1 - meet, divide)}>
            <Label x={161} y={50 + row * 66} tex="=" />
          </g>
        </g>
      ))}
      {indices(6).map((i) => {
        const oldX = i < 5 ? 185 + 25 * i : 185,
          oldY = i < 5 ? 50 : 116;
        const stackX = 194 + (i % 3) * 35,
          stackY = 65 + Math.floor(i / 3) * 32;
        const finalY = i < 3 ? 50 : 116;
        return (
          <Dots
            key={i}
            x={between(oldX, stackX, meet)}
            y={between(between(oldY, stackY, meet), finalY, divide)}
            color={teal}
            r={7.5}
          />
        );
      })}
      {time === 1 && <Label x={160} y={82} tex="=" />}
    </Canvas>
  );
}

export function Isolate({
  time,
  numeric = false,
}: {
  time: number;
  numeric?: boolean;
}) {
  const count = numeric ? 3 : 4,
    part = numeric ? 39 : 43,
    unit = 13,
    start = (320 - (count * part + unit * 2)) / 2;
  const remove = step(time),
    spread = step(time, 1);
  return (
    <Canvas label="全体の帯から単位二個を取り、残りを等しい長さの帯に分ける">
      <path d={`M${start - (count - 1) * 3.5 * spread} 53v-6h${count * part + unit * 2 * (1 - remove) + (count - 1) * 7 * spread}v6`} stroke={axis} />
      {Number.isInteger(time) && <Label x={160 - unit * remove} y={28}
        tex={remove === 0 ? (numeric ? "11" : "y") : (numeric ? "9" : "y-2")} w={74} />}
      {indices(count).map((i) => (
        <Tile
          key={i}
          x={start + part * i + (i - (count - 1) / 2) * 7 * spread}
          y={67}
          w={part}
          h={33}
          tex="x"
        />
      ))}
      {[0, 1].map((i) => (
        <Tile
          key={i}
          x={start + part * count + unit * i + 12 * remove}
          y={67 + 53 * remove}
          w={unit}
          h={33}
          secondary
        />
      ))}
      <Label x={start + count * part + unit * 2 + 16 + 12 * remove} y={84 + 53 * remove} tex="2" w={24} />
      {spread > 0 && (
        <g opacity={spread}>
          <Label
            x={160}
            y={130}
            w={150}
            h={44}
            tex={numeric ? "x=3" : "x=\\dfrac{y-2}{4}"}
          />
        </g>
      )}
    </Canvas>
  );
}

export function TwoRoots({ time }: { time: number }) {
  const x = (n: number) => 160 + 34.5 * n;
  const extent = 3 * step(time);
  return (
    <Canvas label="数直線の0から同じ距離だけ両側に進むと、3とマイナス3が現れる">
      <NumberLine min={-4} max={4} ticks={[-4, -3, -2, -1, 0, 1, 2, 3, 4]} />
      <Segment
        x1={x(0)}
        x2={x(extent)}
        y1={79}
        y2={79}
        color={teal}
        thickness={3}
      />
      <Segment
        x1={x(0)}
        x2={x(-extent)}
        y1={79}
        y2={79}
        color={gold}
        thickness={3}
      />
      <Dots x={x(extent)} y={99} />
      <Dots x={x(-extent)} y={99} color={gold} />
      {time === 1 && (
        <>
          <Label x={x(-2.7)} y={44} w={105} tex="(-3)^2=9" />
          <Label x={x(2.7)} y={44} w={80} tex="3^2=9" />
        </>
      )}
    </Canvas>
  );
}

export function RadicalSquares({ time }: { time: number }) {
  const side = 51,
    close = step(time);
  return (
    <Canvas label="面積3の同じ正方形を縦横に二つずつ並べ、面積12の正方形を作る">
      {indices(4).map((i) => {
        const x = between(65 + (i % 2) * 128, 109 + (i % 2) * side, close);
        const y = between(
          14 + Math.floor(i / 2) * 88,
          22 + Math.floor(i / 2) * side,
          close,
        );
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={side}
              height={side}
              stroke={teal}
              fill={paleTeal}
              strokeWidth="1.7"
            />
            <Label x={x + side / 2} y={y + side / 2} tex="3" />
          </g>
        );
      })}
      <g opacity={1 - close} transform={`translate(${44 * close} ${8 * close})`}>
        <path d="M65 70v4h51v-4" stroke={gold} />
        <Label x={90.5} y={88} tex={"\\sqrt{3}"} />
      </g>
      {close === 1 && (
        <>
          <path d="M109 130v5h102v-5" stroke={gold} />
          <Label x={160} y={150} tex={"2\\sqrt{3}"} w={94} />
        </>
      )}
    </Canvas>
  );
}

export function ZeroProduct({ time }: { time: number }) {
  const input =
    time <= 1 ? between(0, -1, time) : between(-1, 3, step(time, 1));
  const origin = 179,
    scale = 23;
  return (
    <Canvas label="入力を動かして、二つの因数のそれぞれが0になる位置を探す">
      {[
        [input + 1, "x+1", teal, paleTeal],
        [input - 3, "x-3", gold, paleGold],
      ].map(([value, tex, color, fill], i) => {
        const y = 48 + i * 61,
          end = origin + Number(value) * scale;
        return (
          <g key={String(tex)}>
            <Label x={37} y={y} tex={String(tex)} w={68} />
            <Segment x1={76} x2={295} y1={y} y2={y} color={axis} />
            <rect
              x={Math.min(origin, end)}
              y={y - 6}
              width={Math.abs(origin - end)}
              height="12"
              fill={String(fill)}
              stroke={String(color)}
            />
            <Dots x={end} y={y} color={String(color)} />
          </g>
        );
      })}
      {Number.isInteger(time) && <Label x={origin} y={14} tex={`x=${input}`} w={80} />}
      <Segment x1={origin} x2={origin} y1={30} y2={130} color={navy} dashed />
      <Label x={origin} y={145} tex="0" />
    </Canvas>
  );
}
