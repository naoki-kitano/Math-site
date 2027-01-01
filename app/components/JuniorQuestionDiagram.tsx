import { SquareGapQuestion } from "./junior-operations/PythagorasProof";
import type { Exercise } from "../content/lessons";
import type { JuniorDrawing, JuniorIllustration } from "../content/junior-authoring";
import { Canvas, Dots, Label, Segment, navy, teal, axis } from "./junior-operations/Drawing";

function ParallelLines({ angle }: Extract<JuniorDrawing, {kind:"parallel"}>) {
  const obtuse = angle > 90;
  const theta = (obtuse ? 180 - angle : angle) * Math.PI / 180;
  const crossing = (y:number) => 160 + (82-y) / Math.tan(theta);
  const upper = crossing(48), lower = crossing(116);
  function mark(y:number, left:boolean) {
    const x = crossing(y), r = left ? 17 : 21;
    return <path stroke={teal} strokeWidth="2"
      d={`M${x+(left?-r:r)} ${y} A${r} ${r} 0 0 ${left?1:0} ${x+r*Math.cos(theta)} ${y-r*Math.sin(theta)}`} />;
  }
  return (
    <Canvas viewBox="15 0 290 164" label={`二本の平行線を右上がりの直線が横切る。上の交点の${obtuse?"左":"右"}上の角は ${angle} 度。下の交点で、右上の角が x、左上の角が y。`}>
      {[48,116].map(y=><g key={y}>
        <Segment x1={24} x2={296} y1={y} y2={y} color={navy} thickness={2}/>
        <path d={`M53 ${y-6}l8 6-8 6`} stroke={navy} strokeWidth={2}/>
      </g>)}
      <Segment x1={crossing(6)} x2={crossing(158)} y1={6} y2={158} color={navy} thickness={2}/>
      {mark(48,obtuse)}{mark(116,false)}{mark(116,true)}
      <Label x={upper+(obtuse?-25:42)} y={obtuse?22:29} tex={`${angle}^\\circ`}/>
      <Label x={lower+34} y={98} tex="x" w={20}/>
      <Label x={lower-19} y={88} tex="y" w={20}/>
    </Canvas>
  );
}

function CircleAngles({ angle, side }: Extract<JuniorDrawing, {kind:"circle"}>) {
  const cx=160, cy=86, r=58;
  const half=angle*Math.PI/360;
  const dx=r*Math.sin(half), dy=r*Math.cos(half);
  const left=side==="left";
  const points=[
    {name:"A",x:cx-dx,y:cy+dy,tx:-9,ty:15},
    {name:"B",x:cx+dx,y:cy+dy,tx:9,ty:15},
    {name:"C",x:cx+(left?-r:r),y:cy,tx:left?-15:15,ty:0},
  ];
  return (
    <Canvas viewBox="44 0 232 164" label={`中心 O の円周上に P、${left?"C、A、B":"A、B、C"} の順に点が並び、中心角 AOB は ${angle} 度。P と A、B、C を結んでいる。`}>
      <circle cx={cx} cy={cy} r={r} stroke={axis} strokeWidth="1.6"/>
      {points.map(({name,x,y,tx,ty})=><g key={name}>
        <Segment x1={cx} y1={cy-r} x2={x} y2={y} color={navy}/>
        {name!=="C"&&<Segment x1={cx} y1={cy} x2={x} y2={y} color={teal} thickness={2}/>}
        <Dots x={x} y={y} color={navy} r={3.5}/>
        <Label x={x+tx} y={y+ty} tex={name} w={24}/>
      </g>)}
      <path d={`M${cx-dx/4} ${cy+dy/4} A${r/4} ${r/4} 0 0 0 ${cx+dx/4} ${cy+dy/4}`} stroke={teal} strokeWidth={2}/>
      <Dots x={cx} y={cy-r} color={navy} r={3.5}/>
      <Dots x={cx} y={cy} color={teal} r={3.5}/>
      <Label x={cx} y={14} tex="P" w={24}/>
      <Label x={cx} y={cy-12} tex="O" w={24}/>
      <Label x={cx} y={cy+32} tex={`${angle}^\\circ`}/>
    </Canvas>
  );
}

function Altitude({ base, height, slant }: Extract<JuniorDrawing, {kind:"altitude"}>) {
  const scale=Math.min(216/base,90/height);
  const left=160-base*scale/2, right=160+base*scale/2;
  const bottom=127, top=bottom-height*scale;
  const foot=right-Math.sqrt(slant**2-height**2)*scale;
  return (
    <Canvas viewBox="24 13 272 147" label={`三角形の下の辺は ${base} cm、右の斜めの辺は ${slant} cm。頂点と下の辺を結ぶ破線は ${height} cm で、下の辺との交点に直角の印がある。`}>
      <path d={`M${left} ${bottom} H${right} L${foot} ${top} Z`} stroke={navy} strokeWidth={2}/>
      <Segment x1={foot} x2={foot} y1={top} y2={bottom} color={navy} dashed/>
      <path d={`M${foot} ${bottom-10} h10 v10`} stroke={navy} strokeWidth={1.7}/>
      <Label x={160} y={145} tex={String(base)}/>
      <Label x={foot-15} y={bottom-0.42*(bottom-top)} tex={String(height)} w={24}/>
      <Label x={(foot+right)/2+15} y={(top+bottom)/2-11} tex={String(slant)}/>
    </Canvas>
  );
}

export default function JuniorQuestionDiagram({ exercise }: {exercise:Exercise & JuniorIllustration}) {
  const d=exercise.juniorDiagram;
  if (!d) return null;
  return <div data-junior-diagram={d.kind} style={{width:d.kind==="circle"?"min(100%, 19rem)":"min(100%, 22rem)",marginInline:"auto",lineHeight:0}}>
    {(d.kind==="square-gap"||d.kind==="square-areas")?<SquareGapQuestion task={d}/>:d.kind==="parallel"?<ParallelLines {...d}/>:d.kind==="circle"?<CircleAngles {...d}/>:<Altitude {...d}/>}
  </div>;
}
