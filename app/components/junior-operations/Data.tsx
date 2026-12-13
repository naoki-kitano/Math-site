import {shareIncrease,sortingPositions} from "../../lib/data-motion";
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
  const positions = sortingPositions([9,1,7,4,6,2,8,3], time, {
    left:25,step:38,startY:76,endY:76,centerY:76,gap:34,
  });
  return (
    <Canvas label="八つの値を順に並べ、下半分と上半分のそれぞれの中央二つを取る">
      {positions.map(({value:v,rank,x,y}) => {
        const mid = [1,2,5,6].includes(rank);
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
      <path d="M13 103v7h138v-7M165 103v7h138v-7" stroke={axis} opacity={step((time-.96)/.04)} />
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
  const data = [8, 3, 5, 4];
  const {unit,baseline,width,x,y,first,extra,reveal} = shareIncrease(time);
  const height=time===3?8:5;
  const captions = [
    "四本の柱は8、3、5、4。高さ5を超える部分は3。",
    "最初の柱から二本目に2、四本目に1を移すと、全て5になる。",
    "四本を5にそろえたまま、別に増加分の12を四つに分ける。",
    "どの柱も3ずつ増えて、高さが8になる。",
  ];
  return (
    <Canvas label={captions[Math.round(time)]}>
      {data.map((v, i) => (
        <g key={i}>
          <rect data-start={i} x={x(i)} y={y(Math.min(5, v))} width={width}
            height={Math.min(5,v)*unit} fill={paleTeal} stroke={teal} strokeWidth={1.4}/>
          {Number.isInteger(time) &&
            <Label x={x(i)+width/2} y={151} tex={String(time===0?v:height)} w={34}/>}
        </g>
      ))}
      {first.map((block,i)=>
        <rect key={i} data-surplus={i} {...block} width={width}
          fill={time>=1?paleTeal:"#efd8ab"} stroke={time>=1?teal:gold}/>)}
      {time>1&&<g opacity={reveal}>
        {extra.map((block,i)=><g key={i}>
          <rect data-increase={i} {...block} width={width} fill="#efd8ab" stroke={gold}/>
          {(time===2||time===3)&&<Label x={block.x+width/2} y={block.y+block.height/2} w={32} tex="3"/>}
        </g>)}
        {time===2&&<>
          <path d={`M86 ${extra[3].y}h5v${unit*12}h-5`} stroke={gold} strokeWidth={1.6}/>
          <Label tex="+12" x={115} y={extra[3].y+unit*6} w={39}/>
        </>}
      </g>}
      <Segment x1={33} x2={268} y1={y(height)} y2={y(height)} color={gold} dashed/>
      <Label x={282} y={y(height)} tex={String(height)} w={22}/>
    </Canvas>
  );
}
