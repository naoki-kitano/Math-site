import {
  Canvas,
  Label,
  between,
  gold,
  navy,
  paleGold,
  paleTeal,
  step,
  teal,
} from "./Drawing";

// Drawing lengths only. The same construction works for any two positive legs.
const a = 54,
  b = 72,
  side = a + b;
const triangle = `M0 0H${a}L0 ${b}Z`;
const shift = (x: number, y: number) => `translate(${x} ${y})`;

function Board({ move }: { move: number }) {
  // Slide the lower-left piece along the two facing hypotenuses first.
  // The other two pieces then slide into the space it has vacated.
  const first = step(2 * move),
    last = step(2 * move - 1);
  const corners = [
    [0, a * last],
    [side, 0],
    [side - b * last, side],
    [a * first, side - b * first],
  ];
  return (
    <>
      <rect
        width={side}
        height={side}
        fill={paleGold}
        stroke={navy}
        strokeWidth="2"
      />
      {corners.map(([x, y], i) => (
        <path
          key={i}
          d={triangle}
          transform={`${shift(x, y)} rotate(${90 * i})`}
          fill={paleTeal}
          stroke={teal}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      ))}
    </>
  );
}

function AcuteAngles({ progress }: { progress: number }) {
  // The marked angles are the two different acute angles of a single tile.
  const length = Math.hypot(a, b);
  const u = a / length,
    v = b / length;
  const original = (r: number) =>
    `M0 ${b - r}A${r} ${r} 0 0 1 ${u * r} ${b - v * r}`;
  const copy = (r: number) =>
    `M${a + r} 0A${r} ${r} 0 0 1 ${a + v * r} ${u * r}`;
  return (
    <>
      <path
        d={`M${a - 15} 0A15 15 0 0 0 ${a - u * 15} ${v * 15}`}
        stroke={teal}
        strokeWidth="2"
        fill="none"
      />
      <path
        opacity={1 - progress}
        d={original(14) + " " + original(18)}
        stroke={teal}
        strokeWidth="1.8"
        fill="none"
      />
      <path
        opacity={progress}
        d={copy(14) + " " + copy(18)}
        stroke={teal}
        strokeWidth="1.8"
        fill="none"
      />
      <path
        d={`M${a - u * 11} ${v * 11}l${v * 11} ${u * 11}l${u * 11} ${-v * 11}`}
        opacity={progress}
        stroke={gold}
        strokeWidth="2"
        fill="none"
      />
    </>
  );
}

// Position math labels in the outer viewBox. In WebKit a transformed SVG
// group does not move the HTML inside foreignObject consistently.
// Keep lengths outside the frame and areas inside the two squares.
function SquareAreas({x,y}:{x:number;y:number}) {
  return (
    <>
      <path d={`M${x} ${y}h${a}M${x+side} ${y+a}v${b}`} stroke={gold} strokeWidth="2" />
      <Label x={x+a/2} y={y-10} tex="a" w={22} />
      <Label x={x+side+13} y={y+a+b/2} tex="b" w={22} />
      <Label x={x+a/2} y={y+a/2} tex="a^2" />
      <Label x={x+a+b/2} y={y+a+b/2} tex="b^2" />
    </>
  );
}

export function FourTriangles({ time }: { time: number }) {
  const angles = time <= 1 ? step(time) : 0;
  const move = step(time, 1);
  const compare = step(time, 2);
  const x = between(97, 166, compare), y = 22;
  return (
    <Canvas label="一辺がa+bの正方形から同じ直角三角形4枚を除き、残りの面積を二通りに表す">
      {compare > 0 && (
        <g transform={shift(14, 22)} opacity={step(2.5 * compare - 1.5)}>
          <Board move={0} />
        </g>
      )}
      <g transform={shift(x, y)}>
        <Board move={move} />
        {time < 1 && (
          <g opacity={1 - step(time)}>
            <path d="M8 0v8H0" stroke={teal} strokeWidth="1.6" fill="none" />
          </g>
        )}
        {angles > 0 && (
          <g opacity={angles}>
            <polygon
              points={`${a},0 ${side},${a} ${b},${side} 0,${b}`}
              fill="none"
              stroke={gold}
              strokeWidth="2"
            />
          </g>
        )}
        {time <= 1 && <AcuteAngles progress={step(time)} />}
      </g>
      {time<1&&<>
        <Label x={x+a/2} y={y-10} tex="a" w={24}/>
        <Label x={x-13} y={y+b/2} tex="b" w={24}/>
        <Label x={x+a/2-8} y={y+b/2-9} tex="c" w={22}/>
      </>}
      {time===1&&<Label x={x+side/2} y={y+side/2} tex="c^2"/>}
      {compare===1&&<Label x={14+side/2} y={y+side/2} tex="c^2"/>}
      {move===1&&<SquareAreas x={x} y={y}/>}
    </Canvas>
  );
}
