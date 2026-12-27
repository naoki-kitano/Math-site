"use client";
import {usePosition} from "../lib/use-position";
import {root} from "../lib/exact-tex";
import {useSweep} from "../lib/use-figure-motion";
import {MovingFigure} from "./MovingFigure";
import {cuboidPlanes,clamp,type CuboidSides} from "../lib/section-geometry";
import {MathLabel,Segment,Polygon,lightBlue,ink,line,m,type Point} from "./math-one-operations/drawing";

const base="#176c82",height="#936114";
const titles=[
  "G の真下の C と A を結んだ直方体",
  "上から見ると AC が底面の直角三角形の斜辺",
  "正面から見ると AC と CG が断面の直角をはさむ",
  "AG を底面に垂直に写すと AC に重なる",
];
function Name({p,tex,x=0,y=0,color=ink}:{p:Point;tex:string;x?:number;y?:number;color?:string}){
  return <MathLabel p={[p[0]+x,p[1]+y]} tex={tex} color={color} width={tex.includes("=")?94:tex.length===1?26:68} size={16}/>;
}
const mid=(a:Point,b:Point):Point=>[(a[0]+b[0])/2,(a[1]+b[1])/2];

export function CuboidView({t,stage,sides,time}:{t:number;stage:number;sides?:CuboidSides;time?:number}){
  const [w,d,h]=sides??[9,12,8];
  const r=Math.hypot(w,d);
  const unit=r/15;
  const ac="AC="+root(w*w+d*d),ag="AG="+root(w*w+d*d+h*h);
  const {a,b,c,g,points,project,foot,shadow}=cuboidPlanes(t,sides);
  const {D,E,F,H}=points;
  const context=clamp(1-t/.28),floor=clamp((1.62-t)/.32);
  const upright=Math.max(clamp((.5-t)/.32),clamp((t-1.2)/.46));
  const plan=clamp(1-Math.abs(t-1)/.14),section=clamp((t-1.82)/.18);
  const angle=Math.atan2(h,r);
  return <svg viewBox="0 0 320 192" role="img" aria-label={titles[stage]} data-cuboid-plane={t} data-time={time}>
    <title>{titles[stage]}</title>
    {context>0&&<g opacity={context}>
      <polyline points={[a,D,c].join(" ")} fill="none" stroke={line} strokeWidth="1.6" strokeDasharray="5 4"/>
      <Segment a={D} b={H} color={line} dash/>
      <polyline points={[a,E,H,g,F,b].join(" ")} strokeWidth="1.7" fill="none" stroke={line}/>
      <Segment a={E} b={F} color={line}/>
    </g>}
    {floor>0&&<g opacity={floor}>
      <Polygon points={[a,b,c]} fill={lightBlue} color={ink}/>
      <Name p={b} tex="B" y={17}/>
      <Name p={mid(a,b)} tex={String(w)} x={-12} y={14}/>
      <Name p={mid(b,c)} tex={String(d)} x={11} y={14}/>
    </g>}
    {upright>0&&<g opacity={upright}>
      <polygon points={[a,c,g].join(" ")} fill="#dceff1" fillOpacity={clamp(t-1)}/>
      <Segment a={a} b={g} color={ink} dash={t<1} width={2.5}/>
      <Segment a={c} b={g} color={height} width={3}/>
      <Name p={g} tex="G" x={16} y={-9}/>
      {(!sides||Math.abs(g[1]-c[1])>44)&&<Name p={mid(c,g)} tex={String(h)} x={19} color={height}/>}
    </g>}
    <Segment a={a} b={c} color={base} width={3.5}/>
    <Name p={a} tex="A" x={-16}/>
    <Name p={c} tex="C" x={16}/>
    {plan>0&&<g opacity={plan}>
      <Name p={mid(a,c)} tex={ac} y={-18} color={base}/>
      <polyline stroke={ink} fill="none" strokeWidth="1.7"
        points={[project([w-unit,0,0]),project([w-unit,unit,0]),project([w,unit,0])].join(" ")}/>
    </g>}
    {section>0&&<g opacity={section}>
      <Name p={mid(a,c)} tex={ac} y={18} color={base}/>
      <Name p={mid(a,g)} tex={ag} x={-15} y={-(23+Math.max(0,12*(h/r-.4)))}/>
      <polyline stroke={ink} fill="none" strokeWidth="1.7"
        points={[project([14*w/15,14*d/15,0]),project([14*w/15,14*d/15,unit]),project([w,d,unit])].join(" ")}/>
    </g>}
    {shadow>0&&shadow<1&&<g>
      <Segment a={a} b={foot} color={base} dash/>
      <circle cx={foot[0]} cy={foot[1]} r={4} fill={base}/>
    </g>}
    {shadow>.72&&<g opacity={clamp((shadow-.72)/.28)}>
      <path d={`M${a[0]+40} ${a[1]} a40 40 0 0 0 ${40*(Math.cos(angle)-1)} ${-40*Math.sin(angle)}`}
        stroke={height} strokeWidth="2.2" fill="none"/>
      <Name p={a} tex={m`\theta`} x={66} y={-16} color={height}/>
    </g>}
  </svg>;
}

// Keep the same AC in view, with a short pause on the bottom face.
type View={sides:CuboidSides;plane:number};
function Turn({sides,plane,reduced}:View&{reduced:boolean}){
  const time=useSweep(reduced,2400);
  const t=plane+clamp((time-.09)/.82);
  return <CuboidView t={t} stage={Math.round(t)} sides={sides} time={time}/>;
}
export function BoxSection({sides,plane}:View){
  return <MovingFigure className="box-section">{reduced=><Turn sides={sides} plane={plane} reduced={reduced}/>}</MovingFigure>;
}

export default function CuboidPlanes({stage,reduce}:{stage:number;reduce:boolean}){
  const t=usePosition(stage,reduce,1150);
  return <figure className="math1-trig-figure"><CuboidView t={reduce?stage:t} stage={stage}/></figure>;
}
