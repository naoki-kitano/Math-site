import { CubePyramids } from "./CubePyramids";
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
      {[51, 119].map(lineY => <path key={lineY} d={`M250 ${lineY - 4}l5 4-5 4`} stroke={axis} strokeWidth="1.8" />)}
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
  // The chapter example has angles A=60°, B=45°, C=75°.
  const cx = clockwise ? 18 : 60 / (1 + Math.sqrt(3));
  const cy = clockwise ? -39 : cx - 60;
  const triangle = `0,0 60,0 ${cx},${cy}`;
  const rotation = degrees(turn * step(time, 1));
  // As C passes E, keep the label clear of the fixed triangle.
  const movingX=x+cx*Math.cos(rotation)-cy*Math.sin(rotation);
  const movingY=y+cx*Math.sin(rotation)+cy*Math.cos(rotation);
  const labelY=Math.min(movingY-15,22+0.8*Math.abs(movingX-stop[0]));
  const labelAt = (u:number,v:number,tex:string) => (
    <Label x={x+u*Math.cos(rotation)-v*Math.sin(rotation)}
      y={y+u*Math.sin(rotation)+v*Math.cos(rotation)} tex={tex} w={22}/>
  );
  return (
    <Canvas label={clockwise?"形を保って平行移動し、対応する頂点のまわりに回して重ねる":"三角形 ABC を平行移動し、頂点 A のまわりに回して三角形 DEF に重ねる"}>
      <g transform={`translate(${stop[0]} ${stop[1]}) rotate(${turn})`}>
        <polygon
          points={triangle}
          stroke={gold}
          strokeWidth="3"
          fill={paleGold}
        />
        <circle r="4.4" fill={gold} />
      </g>
      <g transform={`translate(${x} ${y}) rotate(${turn * step(time, 1)})`}>
        <polygon
          points={triangle}
          fill={paleTeal}
          fillOpacity=".78"
          stroke={teal}
          strokeWidth="2"
        />
        <circle r="4.4" fill={teal} />
        <path d="M30 -4v8" stroke={navy} strokeWidth="2" />
      </g>
      {!clockwise&&<>
        {time<0.4&&<g>
          <Label x={231} y={115} tex="D" w={22}/>
          <Label x={222} y={25} tex="E" w={22}/>
          <Label x={169} y={78} tex="F" w={22}/>
        </g>}
        {time<1&&labelAt(-8,16,"A")}
        {time>=1&&<Label x={225} y={117} tex="A,D" w={50}/>}
        {time<2?<>{labelAt(69,13,"B")}<Label x={movingX} y={labelY} tex="C" w={22}/></>:<>
          <Label x={224} y={24} tex="B,E" w={50}/>
          <Label x={161} y={75} tex="C,F" w={50}/>
        </>}
      </>}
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
          <Label x={65 + 32.5 * factor} y={140} w={90} tex={time === 0 ? "5" : "5\\to15"} />
          <Label x={35} y={119 - 13 * factor} w={64} tex={time === 0 ? "2" : "2\\to6"} />
        </>
      )}
    </Canvas>
  );
}

export function Inscribed({ time }: { time: number }) {
  const cx = 160,
    cy = 83,
    r = 56;
  const onCircle = (deg: number) => [
    cx + r * Math.cos(degrees(deg)),
    cy + r * Math.sin(degrees(deg)),
  ];
  const a = onCircle(130),
    b = onCircle(50),
    p = onCircle(between(203, 328, step(time)));
  return (
    <Canvas label="弧 AB の両端を固定し、反対側の円周上で頂点 P を動かしても、円周角 APB は変わらない">
      <circle cx={cx} cy={cy} r={r} stroke={axis} strokeWidth="1.8" />
      <path d={`M${b}A${r} ${r} 0 0 1 ${a}`} stroke={gold} strokeWidth="4.2" />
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
      <Label x={a[0]-10} y={a[1]+13} tex="A" w={24}/>
      <Label x={b[0]+10} y={b[1]+13} tex="B" w={24}/>
      {Number.isInteger(time)&&<Label x={cx} y={cy-13} tex="O" w={24}/>}
      <Label x={p[0]+(p[0]-cx)*.25} y={p[1]+(p[1]-cy)*.25} tex="P" w={24}/>
      <Label x={cx} y={cy+37} tex={"80^\\circ"} w={38}/>
      {time===1&&<Label x={p[0]+38} y={p[1]+3} tex={"40^\\circ"} w={38}/>}
    </Canvas>
  );
}


export function AreaAndVolume({time}:{time:number}) {
  const start=step(time,2);
  return (
    <Canvas label={time<2.5
      ?"合同な三角形2枚を合わせ、左端を右へ移すと、底辺と高さを二辺とする長方形になる"
      :"立方体の頂点 O を共有する合同な角錐三つを取り出し、向きをそろえてから立方体に戻す"}>
      {start<1&&<g opacity={1-start}>
        <TriangleArea time={Math.min(2,time)} showLabels={start===0}/>
      </g>}
      {start>0&&<g opacity={start}>
        <CubePyramids time={time-3}/>
      </g>}
    </Canvas>
  );
}

function TriangleArea({ time, showLabels }: { time: number; showLabels:boolean }) {
  const left = 103, base = 112, overhang = 32;
  const bottom = 121, top = 63, foot = left + overhang, right = left + base;
  const triangle = `${left},${bottom} ${right},${bottom} ${foot},${top}`;
  const pivotX = (right + foot) / 2, pivotY = (bottom + top) / 2;
  const turn = step(time), slide = step(time, 1);
  return (
    <g>
      <Segment x1={80} x2={foot} y1={top} y2={top} dashed />
      <Segment x1={80} x2={foot} y1={bottom} y2={bottom} dashed />
      <Segment x1={83} x2={83} y1={top} y2={bottom} />
      {showLabels&&<Label x={69} y={pivotY} tex="h" w={22} />}
      {slide === 0 ? (
        <polygon points={triangle} fill={paleTeal} stroke={teal} strokeWidth="2" />
      ) : (
        <polygon points={`${foot},${top} ${right},${bottom} ${foot},${bottom}`}
          fill={paleTeal} stroke={teal} strokeWidth="2" />
      )}
      {time > 0 && (
        <g transform={`rotate(${180 * turn} ${pivotX} ${pivotY})`}
          opacity={Math.min(1, 4 * turn)}>
          <polygon points={triangle} fill={paleGold} stroke={gold} strokeWidth="2" />
        </g>
      )}
      <g opacity={Math.min(1, 4 * turn) * (1 - slide)}>
        <Dots x={pivotX} y={pivotY} color={navy} r={3.3} />
      </g>
      {slide === 0 ? (
        <g stroke={navy} strokeWidth="1.5">
          <path d={`M${foot} ${top}V${bottom}`} strokeDasharray="4 4" />
          <path d={`M${foot} ${bottom - 7}h7v7`} />
        </g>
      ) : (
        <polygon points={`${left},${bottom} ${foot},${bottom} ${foot},${top}`}
          transform={`translate(${base * slide} 0)`}
          fill={paleTeal} stroke={teal} strokeWidth="2" />
      )}
      {showLabels&&(turn<1
        ?<Label x={left + base / 2} y={bottom + 16} tex="b" w={22} />
        :<Label x={foot + base / 2} y={top - 16} tex="b" w={22} />
      )}
    </g>
  );
}
