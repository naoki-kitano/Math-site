import type {Step,StepDrawing} from "../content/lessons";
import {movesBox} from "../lib/box-geometry";
import {distinctSteps} from "../lib/step-heading";
import RegionPicture from "./RegionPicture";
import LocusPicture from "./LocusPicture";
import ChordPicture from "./ChordPicture";
import CirclePairPicture from "./CirclePairPicture";
import PivotPicture from "./PivotPicture";
import ContactPicture from "./ContactPicture";
import IntersectionPicture from "./IntersectionPicture";
import CirclePicture from "./CirclePicture";
import FootPicture from "./FootPicture";
import DirectionPicture from "./DirectionPicture";
import FixedLinePicture from "./FixedLinePicture";
import SectionPicture from "./SectionPicture";
import DisplacementPicture from "./DisplacementPicture";
import CancellationPicture from "./CancellationPicture";
import AreaPicture from "./AreaPicture";
import {BoxAnswer} from "./BoxPicture";
import ProbabilityPicture from "./ProbabilityPicture";
import TangentPicture from "./TangentPicture";
import VariationPicture from "./VariationPicture";
import ConfidencePicture from "./ConfidencePicture";

function picture(drawing:StepDrawing,key:string|number){
  switch(drawing.kind){
    case "region":return <RegionPicture key={key} task={drawing.task}/>;
    case "locus":return <LocusPicture key={key} task={drawing.task}/>;
    case "chord":return <ChordPicture key={key} task={drawing.task}/>;
    case "circles":return <CirclePairPicture key={key} task={drawing.task}/>;
    case "pivot":return <PivotPicture key={key} task={drawing.task}/>;
    case "contact":return <ContactPicture key={key} task={drawing.task}/>;
    case "crossing":return <IntersectionPicture key={key} task={drawing.task}/>;
    case "circle":return <CirclePicture key={key} task={drawing.task}/>;
    case "foot":return <FootPicture key={key} task={drawing.task}/>;
    case "direction":return <DirectionPicture key={key} task={drawing.task}/>;
    case "fixed":return <FixedLinePicture key={key} task={drawing.task}/>;
    case "slope":return <DisplacementPicture key={key} task={drawing.task} slope/>;
    case "section":return <SectionPicture key={key} task={drawing.task}/>;
    case "displacement":return <DisplacementPicture key={key} task={drawing.task}/>;
    case "cancel":return <CancellationPicture key={key} task={drawing.task}/>;
    case "gap":return <AreaPicture key={key} task={drawing.task}/>;
    case "variation":return <VariationPicture key={key} task={drawing.task}/>;
    case "box":return <BoxAnswer key={key} task={drawing.task}/>;
    case "tangent":return <TangentPicture key={key} target={drawing.task}/>;
    case "confidence":return <ConfidencePicture key={key} task={drawing.task}/>;
    case "probability":return <ProbabilityPicture key={key} area={drawing.task}/>;
  }
}

// Select once for examples, practice and review, using the same step order
// as ExampleSteps. A redundant answer may have been merged into its proof.
export function stepPicture(steps:Step[],key:string|number){
  const drawing=steps.find(s=>s.drawing)?.drawing;
  if(!drawing)return null;
  const after=distinctSteps(steps).findIndex(s=>s.drawing===drawing)+1;
  if(!after)throw Error("Lost drawing in "+key);
  return {
    after,
    node:picture(drawing,key),
    pair:drawing.workingTex!==undefined||drawing.kind==="region"||drawing.kind==="locus"||drawing.kind==="chord"||drawing.kind==="circles"||drawing.kind==="pivot"||drawing.kind==="crossing"||drawing.kind==="box"&&!movesBox(drawing.task)?"always":true,
  } as const;
}
