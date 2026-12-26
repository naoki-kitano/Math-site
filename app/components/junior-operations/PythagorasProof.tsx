import type { JuniorDrawing } from "../../content/junior-authoring";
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
const shift = (x: number, y: number) => `translate(${x} ${y})`;

function Board({ move, firstLeg=a }: { move: number; firstLeg?: number }) {
  const secondLeg = side - firstLeg;
  const triangle = `M0 0H${firstLeg}L0 ${secondLeg}Z`;
  // Slide the lower-left piece along the two facing hypotenuses first.
  // The other two pieces then slide into the space it has vacated.
  const first = step(2 * move),
    last = step(2 * move - 1);
  const corners = [
    [0, firstLeg * last],
    [side, 0],
    [side - secondLeg * last, side],
    [firstLeg * first, side - secondLeg * first],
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

function AcuteAngles({ progress, question=false }: { progress: number; question?:boolean }) {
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
        opacity={question?1:1 - progress}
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
      {!question&&<path
        d={`M${a - u * 11} ${v * 11}l${v * 11} ${u * 11}l${u * 11} ${-v * 11}`}
        opacity={progress}
        stroke={gold}
        strokeWidth="2"
        fill="none"
      />}
    </>
  );
}

// The same tiles as the demonstration. A single arc and a double arc
// identify the two acute angles. The middle angle is for the learner.
function GapLabel({x,y,tex,w}:{x:number;y:number;tex:string;w:number}){
 return <Label x={x} y={y} tex={tex} w={w} h={31} fontSize={18}/>;
}
type SquareTask=Extract<JuniorDrawing,{kind:"square-gap"|"square-areas"}>;
export function SquareGapQuestion({task}:{task:SquareTask}){
 const proof=task.kind==="square-gap";
 const given=task.kind==="square-areas"?task.lengths:undefined;
 const x=22,y=25,right=171;
 // With numerical givens, preserve the real ratio of the perpendicular sides.
 const first=given?side*given.a/(given.a+Math.sqrt(given.c**2-given.a**2)):a;
 const second=side-first;
 const leg=given?String(given.a):"a",hyp=given?String(given.c):"c";
 const angles=proof?"上辺の分点で、三角形の二つの鋭角αとβが余白の角を挟む。":"";
 const description=`同じ正方形に同じ直角三角形4枚を並べる。左は斜辺${hyp}が中央の余白を囲む。${angles}右の余白は一辺${leg}の正方形と一辺bの正方形。`;
 // Move each c in from the midpoint of the corresponding edge.
 const labels=[[first/2,second/2],[first+second/2,first/2],
   [side-first/2,side-second/2],[second/2,second+first/2]];
 const inset=(v:number)=>v+(side/2-v)*(proof ? .4 : .24);
 return <Canvas viewBox="0 0 320 160" label={description}>
   <g transform={shift(x,y)}>
     <Board move={0} firstLeg={first}/>
     <path d="M8 0v8H0" stroke={teal} strokeWidth="1.6"/>
     {proof&&<AcuteAngles progress={1} question/>}
   </g>
   <g transform={shift(right,y)}><Board move={1} firstLeg={first}/></g>
   {[x,right].map(left=><rect key={left} x={left} y={y} width={side} height={side} stroke={navy} strokeWidth={2}/>)}
   <GapLabel x={x+first/2} y={y-13} tex={leg} w={22}/>
   <GapLabel x={x-12} y={y+second/2} tex="b" w={22}/>
   {proof&&<>
     <GapLabel x={x+a-27} y={y+12} tex="\alpha" w={20}/>
     <GapLabel x={x+a+36} y={y+12} tex="\beta" w={20}/>
     <GapLabel x={x+12} y={y+b-33} tex="\beta" w={20}/>
   </>}
   {labels.slice(0,proof?4:1).map(([dx,dy],i)=>
     <GapLabel key={i} x={x+inset(dx)} y={y+inset(dy)} tex={hyp} w={18}/>
   )}
   <GapLabel x={right+first/2} y={y-13} tex={leg} w={22}/>
   <GapLabel x={right+side+12} y={y+first+second/2} tex="b" w={22}/>
 </Canvas>;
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
