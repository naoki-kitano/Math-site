import { useContext, useId } from "react";
import { DiagramLayoutContext } from "./DiagramLayout";
import type { CoordinateDiagramProps } from "./CoordinateDiagram";
import CoordinateCaption from "./CoordinateCaption";
import { MathText } from "./MathText";

export type Measurements =
  | {shape:"rectangle"; along:string; across:string}
  | {shape:"disk"; outer:string; inner?:string};

// For a face perpendicular to the x axis, x selects the slice. It is not
// one of the directions on that face. Put lengths on the figure itself.
export default function SectionDiagram({figure,measurements}:{
  figure:CoordinateDiagramProps;measurements:Measurements;
}) {
  const focused=useContext(DiagramLayoutContext);
  const id=useId();
  const {title,circles=[],segments=[]}=figure;
  const text=(x:number,y:number,value:string,width:number)=>
    <foreignObject x={x-width/2} y={y-21} width={width} height="42">
      <div className="section-length"><MathText text={value}/></div>
    </foreignObject>;
  const outer=circles[0]?.color??"#087c70";
  const inner=circles[1]?.color??"#42648b";
  const radius=96;
  const hole=circles.length>1?radius*circles[1].r/circles[0].r:0;
  const length=(i:number)=>Math.hypot(
    segments[i].to[0]-segments[i].from[0],segments[i].to[1]-segments[i].from[1]);
  function rectangle(along:string,across:string){
    const scale=Math.min(192/length(0),146/length(1));
    const w=length(0)*scale,h=length(1)*scale;
    return <>
      <rect x={125-w/2} y={92-h/2} width={w} height={h} fill="#ddf3ef" stroke={outer} strokeWidth="2.5"/>
      {text(125,121+h/2,along,225)}
      {text(125+w/2+45,92,across,88)}
    </>;
  }
  return <figure className={`math-figure panel section-diagram${focused?" focused-coordinate":""}`}>
    <CoordinateCaption id={id} title={title} description={figure.description}
      integrated={figure.integrated} pairedDescription={figure.pairedDescription}/>
    <svg className="coordinate-diagram" viewBox="0 0 320 216" role="img" aria-label={title} aria-describedby={id}>
      <title>{title}</title>
      {measurements.shape==="rectangle" ? rectangle(measurements.along,measurements.across) : <>
        <circle cx="160" cy="108" r={radius} fill="#ddf3ef" stroke={outer} strokeWidth="2.5"/>
        {hole>0&&<circle cx="160" cy="108" r={hole} fill="white" stroke={inner} strokeWidth="2.5"/>}
        <line x1="160" y1="108" x2={160+radius} y2="108" stroke={outer} strokeWidth="3"/>
        {text(hole?228:208,92,measurements.outer,52)}
        {hole>0&&measurements.inner&&<>
          <line x1="160" y1="108" x2={160-hole} y2="108" stroke={inner} strokeWidth="3"/>
          {text(143,87,measurements.inner,46)}
        </>}
        <circle cx="160" cy="108" r="3.5" fill="#102f43"/>
      </>}
    </svg>
  </figure>;
}
