import {PictureLoading} from "./PictureStatus";
import type {Step,StepDrawing} from "../content/lessons";
import {distinctSteps} from "../lib/step-heading";
import {Suspense,type ComponentType} from "react";
import {renderers} from "./pictures/library";
import {pictureGroup} from "../lib/picture-groups";

export function picture(drawing:StepDrawing,key:string|number){
  // The group is selected from this very drawing's discriminant.
  const Panel=renderers[pictureGroup[drawing.kind]] as ComponentType<{drawing:StepDrawing}>;
  return <Suspense key={key} fallback={<PictureLoading/>}>
    <Panel drawing={drawing}/>
  </Suspense>;
}

// A diagram that contains part of the calculation or is needed to read
// the text must stay with that step, even on a short screen.
function pairing(drawing:StepDrawing){
  if(drawing.workingTex!==undefined||drawing.kind==="gap"&&drawing.keepWithText)return "always";
  if(drawing.kind==="cubic-level"&&drawing.task.goal==="roots")return "always";
  switch(drawing.kind){
    case "right-triangle":case "parametric-strip":case "triangle-center":case "triangle-measure":case "cevian":case "log-interval":case "substitution":case "power-order":case "compass":case "complex-point":case "rotation-slice":case "cubic-level":case "interval-values":case "slope-graph":case "rate":case "decade":case "radius":case "washer":case "shifted-washer":case "arc-projection":case "area-bands":case "endpoint-change":case "odd-remainder":case "opposite-areas":case "fence-change":case "tangent-change":case "difference-quotient":case "limit-value":case "limit-branches":case "sequence-limits":case "term-and-sum":case "function-routes":case "root-graph":case "count-shares":case "ordered-centers":case "height-change":case "pythagoras-use":case "inscribed-angle":case "congruent-triangles":case "reading-graphs":case "ratio-table":case "square-choices":case "equation-moves":case "factor-groups":case "term-groups":case "number-groups":case "arithmetic-steps":case "signed-steps":case "chart-steps":case "parametric-steps":case "conic-steps":case "complex-steps":case "space-steps":case "vector-routes":case "vector-section":case "vector-steps":case "water-readings":case "interest-basis":case "test-region":case "interval-estimate":case "distribution-cases":case "score-cards":case "recurrence-steps":case "sum-pieces":case "sum-columns":case "sequence-steps":case "integer-activity":case "coordinate-planes":case "binary-places":case "decimal-shift":case "lattice-solutions":case "euclidean-cut":case "residue-steps":case "remainder-shift":case "common-factors":case "factor-choices":case "solid-counts":case "two-circles":case "power-of-point":case "tangent-contact":case "angle-arcs":case "triangle-sides":case "parallel-cut":case "figure-match":case "expected-share":case "intersection-figure":case "trial-cases":case "draw-tree":case "event-comparison":case "outcome-space":case "grouping-cases":case "counting-results":case "order-patterns":case "counting-models":case "choice-table":case "inference-cases":case "paired-values":case "data-changes":case "deviation-shapes":case "box-measures":case "center-values":case "class-groups":case "pyramid-section":case "heights":case "cosine-hinge":case "sine-model":case "upper-circle":case "special-ratio":case "triangle-focus":case "quadratic-model":case "quadratic-region":case "quadratic-trace":case "parabola-motion":case "finite-outputs":case "logic-picture":case "set-columns":case "measure-distance":case "range-comparison":case "root-lengths":case "binomial-product":case "fit-constant":case "primitive":case "complete":case "triangle-choice":case "box-section":
    case "balance":case "difference-walk":case "matrix":case "posterior":case "affine":case "unit":case "change":case "hole":case "sign":case "wave":case "shift":case "poles":case "solutions":case "band":case "addition":case "scaled":case "harmonic":case "binomial":case "straight-angle":case "coordinates":case "plane-distance":case "bisector":case "corner":case "products":case "components":case "point-read":case "angle":case "region":case "locus":case "chord":case "circles":case "pivot":case "crossing":
      return "always";
    case "box":return "always";
    default:return true;
  }
}

// Select once for examples, practice and review, using the same step order
// as ExampleSteps. A redundant answer may have been merged into its proof.
export function stepPicture(steps:Step[],key:string|number){
  const illustrated=steps.filter(s=>s.drawing);
  if(illustrated.length>1)throw Error("Multiple diagrams would hide a step in "+key);
  const drawing=illustrated[0]?.drawing;
  if(!drawing)return null;
  const after=distinctSteps(steps).findIndex(s=>s.drawing===drawing)+1;
  if(!after)throw Error("Lost drawing in "+key);
  return {
    after,
    node:picture(drawing,key),
    pair:pairing(drawing),
  } as const;
}
// A comparison may need a different construction for each decision. These
// are always shown WITH their step, so they never add a navigation stop.
// A single standalone drawing still follows the original responsive path.
export function comparisonPictures(steps:Step[],key:string|number){
  const entries=steps.filter(s=>s.drawing);
  if(entries.length<2)return;
  const placements=distinctSteps(steps).flatMap((s,i)=>{
    if(!s.drawing)return [];
    if(pairing(s.drawing)!=="always")throw Error("Unpaired comparison in "+key);
    return [[i,picture(s.drawing,key+"-"+i)] as const];
  });
  if(placements.length!==entries.length||new Set(entries.map(s=>s.drawing)).size!==entries.length)
    throw Error("Lost or repeated comparison in "+key);
  return new Map(placements);
}
