/** The number of the worked step that the diagram explains, starting at 1.
 * A construction can motivate a calculation. A plot of a result must wait
 * until the corresponding calculation. Empty slots are text-only examples
 * or figures with their own multi-step sequence. */
const figures:Record<string,(number|null)[]>={
  // Compare the number line or graph with the conclusion just obtained.
  "m1-absolute-distance":[2,2,2],
  "m1-linear-inequalities":[2,2],
  "m1-simultaneous-inequalities":[2,2,2],
  "m1-graph-points":[2],
  "m1-domain-range":[2,3],
  "m1-basic-parabola":[2,2],
  // Calculate the vertex before plotting it. Derive the two symmetric
  // points first when the exercise explicitly asks for them.
  "m1-quadratic-graph":[3,6],
  "m1-parabola-extrema":[2,5],
  "m1-interval-extrema":[2,2],
  "m1-equation-graph":[4,4],
  "m1-quadratic-inequality":[3,3],
  "m1-quadratic-inequality-boundaries":[2,2],
  "m1-graph-intersections":[4],
  "m1-quadratic-model":[null,5],
  // A diagram that already contains the count or the requested length
  // belongs after the decision. Keep the givens for constructions in view.
  "ma-listing":[null,2],
  "ma-probability-tree":[null,3],
  "ma-triangle-sides-angles":[null,2],
  "ma-power-of-point":[1,1,2],
  "ma-two-circles":[2],
  "ma-coordinates-space":[2,2],
  "ma-mathematics-activities":[2],
  "mc-vector-components":[2],
  "mc-vector-sum":[2],
  "mc-vector-scalar":[2],
  "mc-vector-intersection":[2],
  "mc-space-coordinates":[2],
  "mc-complex-roots":[2],
  "mc-complex-rotation":[3],
  "mc-parabola":[2],
  "mc-ellipse":[3],
  "mc-hyperbola":[3],
  "mc-parametric-elimination":[null,2],
  "mc-parametric-ellipse":[2],
  "mc-polar-equation":[null,3],
  "mc-data-representation":[2],
  "jr-linear-function":[2],
  "jr-quadratic-function":[2],
  "coordinate-conditions":[2,2],
  // The legs are known here. AB remains an unknown on both plots.
  "point-distance":[1,1],
  "section-points":[5,3],
  "line-equations":[2,2],
  "parallel-perpendicular":[2,2],
  "point-line-distance":[3,2],
  "circle-equation":[2,null,null],
  "circle-completing-square":[2,2],
  // Pair each height or endpoint with the step that has established it.
  // The inequality 1/x > 1 keeps its two successive views.
  "m3-domain-range":[2,1],
  "m3-rational-functions":[3,3],
  "m3-radical-functions":[2,3],
  "m3-composition-domain":[2,2],
  "m3-inverse-functions":[3,3],
  "m3-graph-equations":[3],
  "m3-functions-check":[null,3],
  // Show the original point before the change to its height.
  "m3-limit-and-value":[2,1],
  "m3-one-sided-limits":[2,2],
  "m3-limits-at-infinity":[null,2],
  // After cancellation the original graph still has a hole. Fill it next.
  "m3-continuity":[1,2],
  "m3-intermediate-value":[1,1],
  "m3-derivative-meaning":[2,2],
  "m3-differentiability":[2,2],
  "m3-implicit-derivative":[3],
  "m3-inverse-derivative":[2],
  "m3-parametric-derivative":[null,3],
  "m3-tangent-at-point":[3],
  "m3-normal-line":[3,2],
  "m3-unknown-contact":[3],
  "m3-linear-approximation":[2],
  "m3-mean-value-theorem":[2],
  "m3-concavity-inflection":[2,2],
  "m3-curve-sketch":[3,2],
  "m3-roots-existence-count":[null,2],
  "m3-derivative-inequalities":[2],
  "m3-optimization-model":[1],
  "m3-antiderivative-constant":[2],
  "m3-trig-substitution":[1,1],
  // A strip or slice can supply the height, width or radius. A plot with
  // computed endpoints is shown after those endpoints are known.
  "m3-definite-meaning":[2],
  "m3-integral-symmetry":[1],
  "m3-integral-function":[1],
  "m3-riemann-sums":[1],
  "m3-integral-bounds":[2,2],
  "m3-signed-area":[1],
  "m3-between-curves":[2],
  "m3-area-splitting":[2],
  "m3-horizontal-area":[2],
  "m3-cross-section-volume":[1],
  "m3-disk-volume":[1,1],
  "m3-washer-volume":[1,1],
  "m3-rotation-direction":[1],
  "m3-graph-length":[1,2],
  "m3-parametric-length":[2],
  "m3-displacement-distance":[null,2],
  // Plots include computed endpoint angles, signed square roots or both.
  "average-rate":[2,2],
  "derivative-at-point":[null,3],
  "derivative-function":[4,4],
  "tangent-line":[3,3],
  "derivative-sign":[2,2],
  "local-extrema":[3,2],
  "graph-sketch":[2,2,2],
  "closed-interval-extrema":[2,2],
  "derivative-applications":[3,3,2],
  "chapter-six-check":[3,2],
  "antiderivatives":[2,1],
  "integral-constant":[2,2],
  "definite-integrals":[3],
  "chapter-seven-check":[2],
  "exponential-graph":[2,2],
  "logarithmic-graph":[2,3],
};

export function illustratedStep(slug:string,index:number) {
  return figures[slug]?.[index]??undefined;
}

// Compare secants before taking the limit. Area diagrams travel with their step.
export function calculusVisualAfter(slug:string,index:number) {
 if(slug==="derivative-at-point"&&index===0)return 2;
}

export const shortScreen="(max-width: 759px) and (max-height: 740px)";

/** Store a one-based position in the complete sequence, including figures.
 * Two adjacent positions can be displayed together. Rotating the screen
 * must not change which step the student is reading. */
export function exampleFrame(
  steps:number, diagrams:number, after:number, together:boolean, position:number,
) {
  const total=steps+diagrams;
  const join=together&&diagrams===1&&after>0;
  const current=join&&position===after+1?after:position;
  const paired=join&&current===after;
  const forward=current+(paired?2:1);
  const back=current-(join&&current===after+2?2:1);
  const diagram=!join&&current>after&&current<=after+diagrams?current-after-1:null;
  const step=Math.max(0,current-1-Math.min(diagrams,Math.max(0,current-after)));
  const before=current-1-(join&&current>after?1:0);
  const last=forward>total;
  const progress=last?1:before/Math.max(1,total-(join?2:1));
  return {current,paired,forward,back,diagram,step,last,progress};
}
