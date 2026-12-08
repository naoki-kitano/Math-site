import {
  Canvas,
  Label,
  Segment,
  axis,
  between,
  gold,
  grid,
  indices,
  navy,
  paleGold,
  paleTeal,
  paper,
  red,
  step,
  teal,
} from "./Drawing";

export function Quartiles({ time }: { time: number }) {
  const data = [9, 1, 7, 4, 6, 2, 8, 3],
    sorted = [...data].sort((a, b) => a - b);
  return (
    <Canvas label="八つの値を順に並べ、下半分と上半分のそれぞれの中央二つを取る">
      {data.map((v, i) => {
        const rank = sorted.indexOf(v),
          mid = [1, 2, 5, 6].includes(rank);
        const x = between(25 + i * 38, 25 + rank * 38, step(time));
        const y = 76 + Math.sin(Math.PI * step(time)) * (rank - i) * 7;
        const color = rank < 4 ? teal : gold;
        return (
          <g key={v}>
            <circle
              cx={x}
              cy={y}
              r={14}
              fill={time > 1 && mid ? (rank < 4 ? paleTeal : paleGold) : paper}
              stroke={time > 1 && mid ? color : axis}
              strokeWidth={time > 1 && mid ? 2.5 : 1.2}
            />
            <Label x={x} y={y} tex={String(v)} w={25} />
          </g>
        );
      })}
      <path d="M13 103v7h138v-7M165 103v7h138v-7" stroke={axis} opacity={step(time)} />
      {time > 1 && (
        <g opacity={step(time, 1)}>
          <Label x={82} y={135} tex="Q_1=2.5" w={100} />
          <Label x={234} y={135} tex="Q_3=7.5" w={100} />
        </g>
      )}
    </Canvas>
  );
}

export function ChooseBall({ time }: { time: number }) {
  const isRed = [true, false, true, false, true],
    target = [64, 220, 102, 258, 140];
  return (
    <Canvas label="同じ確率で選ぶ五つの玉を色でまとめ、赤に対応する三つの結果を数える">
      <rect
        x="30"
        y="32"
        width="260"
        height="95"
        rx="12"
        stroke={navy}
        strokeWidth="2"
      />
      {isRed.map((yes, i) => {
        const start = 52 + 53 * i,
          end = target[i];
        const x = between(start, end, step(time)),
          y = 80 + (yes ? -1 : 1) * 18 * Math.sin(Math.PI * step(time));
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={14}
            fill={yes ? red : paper}
            stroke={yes ? "#883234" : axis}
            strokeWidth="2"
          />
        );
      })}
      <rect
        x="44"
        y="57"
        width="116"
        height="46"
        rx="20"
        stroke={red}
        strokeWidth="2"
        opacity={step(time)}
      />
    </Canvas>
  );
}

export function TakeSample({ time }: { time: number }) {
  const sample = [1, 4, 7, 8, 12, 16, 19, 20, 26, 28];
  return (
    <Canvas label="中身を隠した集団から、無作為に選んだ十個の例を取り出して色を確かめる">
      <rect x="10" y="13" width="166" height="122" rx="9" stroke={axis} />
      <rect
        x="190"
        y="23"
        width="118"
        height="102"
        rx="9"
        stroke={teal}
        strokeDasharray="4 4"
      />
      <g fill={navy} textAnchor="middle" fontSize="15">
        <text x="93" y="155">{time === 0 ? "全体 30個" : time === 1 ? "残り 20個" : "残り"}</text>
        <text x="249" y="155">{time === 1 ? "標本 10個" : "標本"}</text>
      </g>
      {indices(30).map((i) => {
        const picked = sample.indexOf(i),
          startX = 30 + (i % 6) * 25,
          startY = 31 + Math.floor(i / 6) * 23;
        const t = picked < 0 ? 0 : step(time),
          x = between(startX, 205 + (picked % 5) * 22, t),
          y = between(startY, 64 + Math.floor(picked / 5) * 31, t);
        const reveal = picked >= 0 && time >= 1;
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={7}
            fill={reveal ? ([1, 8, 26].includes(i) ? red : paper) : grid}
            stroke={reveal ? axis : navy}
            strokeWidth="1.3"
          />
        );
      })}
    </Canvas>
  );
}

export function LevelBars({ time }: { time: number }) {
  const data = [8, 3, 5, 4],
    unit = 12,
    baseline = 132;
  return (
    <Canvas label="高い柱の余りを低い柱へ移すと、合計を保ったまま高さがすべて5になる">
      {data.map((v, i) => (
        <g key={i}>
          <rect
            x={57 + 55 * i}
            y={baseline - Math.min(5, v) * unit}
            width="36"
            height={Math.min(5, v) * unit}
            fill={paleTeal}
            stroke={teal}
            strokeWidth="1.6"
          />
          {Number.isInteger(time) && (
            <Label x={75 + 55 * i} y={149} tex={String(time === 0 ? v : 5)} />
          )}
        </g>
      ))}
      <Segment
        x1={37}
        x2={269}
        y1={baseline - 5 * unit}
        y2={baseline - 5 * unit}
        color={gold}
        dashed
      />
      <Label x={281} y={baseline - 5 * unit} tex="5" />
      {[
        { from: 7, to: 3, col: 1 },
        { from: 6, to: 4, col: 1 },
        { from: 5, to: 4, col: 3 },
      ].map(({ from, to, col }, i) => {
        const progress = step(time);
        const x = between(57, 57 + 55 * col, progress),
          height =
            between(from + 1, to + 1, progress) +
            Math.sin(progress * Math.PI) * (i === 2 ? 1 : 1.7);
        return (
          <rect
            key={i}
            x={x}
            y={baseline - height * unit}
            width="36"
            height={unit}
            fill="#efd8ab"
            stroke={gold}
          />
        );
      })}
    </Canvas>
  );
}
