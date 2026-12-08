import {
  Arrow,
  Canvas,
  Dots,
  Label,
  NumberLine,
  Segment,
  Tile,
  between,
  gold,
  indices,
  navy,
  paleGold,
  paleTeal,
  step,
  teal,
} from "./Drawing";

export function SignedSum({ time }: { time: number }) {
  const x = (n: number) => 22 + ((n + 3) * 276) / 7;
  const n = 3 - 5 * step(time);
  return (
    <Canvas label="数直線で3から左へ5進み、マイナス2に着く">
      <NumberLine min={-3} max={4} ticks={[-3, -2, -1, 0, 1, 2, 3, 4]} />
      <Dots x={x(3)} y={99} color={gold} />
      <Arrow x1={x(3)} x2={x(n)} y={72} />
      <Segment x1={x(n)} x2={x(n)} y1={75} y2={94} dashed />
      <Dots x={x(n)} y={99} />
      {time >= 1 && <Label x={(x(3) + x(n)) / 2} y={51} tex="-5" />}
    </Canvas>
  );
}

export function SignedScale({
  time,
  power = false,
}: {
  time: number;
  power?: boolean;
}) {
  const limit = power ? 9 : 6,
    x = (n: number) => 160 + (138 * n) / limit;
  const source = power ? -3 : 3,
    scaled = source * between(1, power ? 3 : 2, step(time));
  const value = between(scaled, -scaled, step(time, 1));
  return (
    <Canvas label="数直線で移動の長さを整数倍にして、0を中心に向きを反転する">
      <NumberLine min={-limit} max={limit} ticks={[-limit, -3, 0, 3, limit]} />
      <Arrow x1={x(0)} x2={x(scaled)} y={68} color={gold} />
      {time > 1 && <Arrow x1={x(0)} x2={x(value)} y={87} />}
      <Dots x={x(value)} y={99} />
      <Label
        x={160}
        y={35}
        w={230}
        tex={
          time === 0
            ? String(source)
            : time <= 1
              ? power
                ? "(-3)\\times 3"
                : "3\\times2"
              : power
                ? "(-3)\\times(-3)"
                : "3\\times(-2)"
        }
      />
    </Canvas>
  );
}

export function ArrayAndTwo({ time }: { time: number }) {
  const first = step(time),
    second = step(time, 1);
  return (
    <Canvas label="3個ずつの3組を先にまとめ、別にある2個を合わせる">
      {indices(3).map((row) => (
        <rect
          key={row}
          x="81"
          y={35 + row * 31}
          width="113"
          height="26"
          rx="6"
          stroke={teal}
          opacity={1 - first}
        />
      ))}
      <rect
        x="78"
        y="28"
        width="118"
        height="107"
        stroke={teal}
        strokeDasharray="4 4"
        rx="8"
        opacity={first}
      />
      {indices(9).map((i) => (
        <Dots
          key={i}
          x={between(99 + (i % 3) * 37, 107 + (i % 3) * 27, first)}
          y={between(
            48 + Math.floor(i / 3) * 31,
            55 + Math.floor(i / 3) * 27,
            first,
          )}
          r={8}
        />
      ))}
      {[0, 1].map((i) => (
        <Dots
          key={i}
          x={between(241, 205, second)}
          y={60 + 33 * i}
          color={gold}
          r={8}
        />
      ))}
      <Label x={137} y={150} tex={first === 1 ? "9" : "3\\times3"} w={80} />
      <Label x={between(241, 205, second)} y={150} tex="2" />
      {second > 0 && (
        <rect
          x="73"
          y="23"
          width={between(132, 149, second)}
          height="117"
          rx="10"
          stroke={navy}
          strokeWidth="1.6"
          opacity={second}
        />
      )}
    </Canvas>
  );
}

export function Ratio({ time }: { time: number }) {
  const divide = step(time),
    separate = step(time, 1);
  return (
    <Canvas label="15個を3個ずつの五組に分け、二組と三組に分ける">
      {indices(5).map((i) => {
        const shift = (i < 2 ? -11 : 11) * separate,
          left = 36 + i * 50 + shift;
        return (
          <g key={i}>
            <rect
              x={left}
              y="20"
              width="42"
              height="120"
              rx="8"
              opacity={divide}
              stroke={i < 2 || !separate ? teal : gold}
              strokeWidth="2"
              fill={i < 2 || !separate ? paleTeal : paleGold}
            />
            {indices(3).map((j) => (
              <Dots
                key={j}
                x={left + 21}
                y={43 + 37 * j}
                r={7.5}
                color={i < 2 || !separate ? teal : gold}
              />
            ))}
          </g>
        );
      })}
      {separate > 0 && <g opacity={separate}>
        <Label x={71} y={151} tex="6" /><Label x={217} y={151} tex="9" />
      </g>}
    </Canvas>
  );
}

export function PrimeGroups({ time }: { time: number }) {
  const rows = step(time),
    pairs = step(time, 1);
  return (
    <Canvas label="12個を3組に分け、各組の4個を2個ずつ二組に分ける">
      {indices(3).map((row) => (
        <g key={row}>
          <rect
            x="69"
            y={11 + row * 47}
            width="182"
            height="40"
            rx="7"
            stroke={teal}
            opacity={rows}
          />
          {[0, 1].map((pair) => (
            <rect
              key={pair}
              x={75 + 92 * pair}
              y={16 + row * 47}
              width="77"
              height="30"
              rx="5"
              stroke={gold}
              fill={paleGold}
              opacity={pairs}
            />
          ))}
          {indices(4).map((col) => (
            <Dots
              key={col}
              x={between(
                113 + 23 * col,
                94 + 36 * col + (col >= 2 ? 20 * pairs : 0),
                rows,
              )}
              y={between(56 + 23 * row, 31 + 47 * row, rows)}
              r={6.5}
            />
          ))}
        </g>
      ))}
    </Canvas>
  );
}

export function Substitute({ time }: { time: number }) {
  const x = (n: number) => 22 + ((n + 6) * 276) / 7;
  const a = step(time) * -3,
    b = step(time, 1) * -3,
    c = step(time, 2) * 3;
  return (
    <Canvas label="代入したマイナス3を二回足し、そこから右へ3戻る">
      <NumberLine
        min={-6}
        max={1}
        ticks={[-6, -5, -4, -3, -2, -1, 0, 1]}
        y={116}
      />
      <Arrow x1={x(0)} x2={x(a)} y={48} />
      <Arrow x1={x(a)} x2={x(a + b)} y={69} />
      {time > 2 && <Arrow x1={x(-6)} x2={x(a + b + c)} y={90} color={gold} />}
      {time >= 1 && <Label x={x(-1.5)} y={30} tex="x" />}
      {time >= 2 && <Label x={x(-4.5)} y={51} tex="x" />}
      {time === 3 && <Label x={x(-4.5)} y={104} tex="+3" />}
      <Dots x={x(a + b + c)} y={116} />
    </Canvas>
  );
}

export function LikeTerms({ time }: { time: number }) {
  return (
    <Canvas label="同じ文字を表す三本の帯と二本の帯を集め、数の項は別に置く">
      {indices(5).map((i) => (
        <Tile
          key={i}
          x={between(
            i < 3 ? 46 + i * 35 : 216 + (i - 3) * 35,
            56 + i * 38,
            step(time),
          )}
          y={35}
          w={25}
          h={62}
          tex="x"
        />
      ))}
      <Tile x={135} y={109} w={50} h={29} tex="-3" secondary />
    </Canvas>
  );
}

export function FactorBeads({ time }: { time: number }) {
  const join = step(time);
  const beadX = (i: number) => between(i < 2 ? 39 + 43 * i : 169 + 43 * (i - 2), 59 + 50 * i, join);
  return (
    <Canvas label="二つの積にある文字の因数をつないで五つの因数を数える">
      {indices(5).map((i) => {
        const x = beadX(i);
        return (
          <g key={i}>
            <circle
              cx={x}
              cy="80"
              r="17"
              fill={i < 2 ? paleTeal : paleGold}
              stroke={i < 2 ? teal : gold}
              strokeWidth="2"
            />
            <Label x={x} y={80} tex="x" />
            {i < 4 && (
              <Label x={(x + beadX(i + 1)) / 2} y={80} tex={"\\cdot"} w={13} />
            )}
          </g>
        );
      })}
      <g opacity={1 - join}>
        <Label x={60} y={45} tex="x^2" /><Label x={212} y={45} tex="x^3" />
      </g>
      {join > 0 && (
        <g opacity={join}>
          <path
            d="M40 102q0 6 7 6h102q8 0 10 6q2-6 10-6h102q7 0 7-6"
            stroke={teal}
            strokeWidth="1.5"
          />
          <Label x={159} y={134} tex="x^5" />
        </g>
      )}
    </Canvas>
  );
}

export function ProductArea({ time }: { time: number }) {
  const vertical = step(time),
    horizontal = step(time, 1);
  const left = 90,
    top = 19,
    w = 135,
    h = 108,
    splitX = 171,
    splitY = 100;
  return (
    <Canvas label="長方形の縦と横を分け、四つの面積に分割する">
      <rect
        x={left}
        y={top}
        width={w}
        height={h}
        stroke={teal}
        fill={paleTeal}
        strokeWidth="2"
      />
      <g opacity={1 - vertical}><Label x={157.5} y={146} tex="x+2" w={60} /></g>
      <g opacity={vertical}>
        <Label x={130.5} y={146} tex="x" /><Label x={198} y={146} tex="2" />
      </g>
      <g opacity={1 - horizontal}><Label x={59} y={73} tex="x+1" w={55} /></g>
      <g opacity={horizontal}>
        <Label x={72} y={59.5} tex="x" /><Label x={72} y={113.5} tex="1" />
      </g>
      <Segment
        x1={splitX}
        x2={splitX}
        y1={top}
        y2={top + h * vertical}
        color={teal}
        thickness={2}
      />
      <Segment
        x1={left}
        x2={left + w * horizontal}
        y1={splitY}
        y2={splitY}
        color={teal}
        thickness={2}
      />
      {time === 2 && (
        <>
          <Label x={130.5} y={59.5} tex="x^2" />
          <Label x={198} y={59.5} tex="2x" />
          <Label x={130.5} y={113.5} tex="x" />
          <Label x={198} y={113.5} tex="2" />
        </>
      )}
    </Canvas>
  );
}

export function FactorRows({
  time,
  reverse = false,
}: {
  time: number;
  reverse?: boolean;
}) {
  const arrange = reverse ? 1 - step(time) : step(time);
  return (
    <Canvas label="同じ長さの帯と単位の正方形を四つの等しい組に並べる">
      {indices(4).map((row) => (
        <g key={row}>
          <rect
            x="54"
            y={10 + 35 * row}
            width="203"
            height="31"
            rx="4"
            stroke={gold}
            strokeDasharray="3 3"
            opacity={arrange}
          />
          <Tile
            x={between(31, 64, arrange)}
            y={15 + row * 35}
            w={85}
            h={21}
            tex="x"
          />
          {indices(3).map((col) => (
            <Tile
              key={col}
              x={between(202 + 25 * col, 165 + 25 * col, arrange)}
              y={15 + row * 35}
              w={21}
              h={21}
              tex={row === 0 && col === 0 ? "1" : undefined}
              secondary
            />
          ))}
        </g>
      ))}
    </Canvas>
  );
}
