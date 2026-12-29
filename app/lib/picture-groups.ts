import type {StepDrawing} from "../content/lessons";

// Every drawing has exactly one renderer. Shared pictures (e.g. a median)
// follow the operation, not the subject in which it happens to appear.
export const pictureGroup={
  "ratio-table":"Number", "square-choices":"Number", "equation-moves":"Number", "factor-groups":"Number", "term-groups":"Number", "number-groups":"Number", "arithmetic-steps":"Number", "signed-steps":"Number",
  "right-triangle":"Junior", "count-shares":"Junior", "ordered-centers":"Junior", "height-change":"Junior", "pythagoras-use":"Junior", "inscribed-angle":"Junior", "congruent-triangles":"Junior", "reading-graphs":"Junior", "chart-steps":"Junior",
  "quadratic-model":"Algebra", "quadratic-region":"Algebra", "quadratic-trace":"Algebra", "parabola-motion":"Algebra", "finite-outputs":"Algebra", "logic-picture":"Algebra", "set-columns":"Algebra", "measure-distance":"Algebra", "range-comparison":"Algebra", "root-lengths":"Algebra", "binomial-product":"Algebra", "complete":"Algebra",
  "pyramid-section":"Measurement", "heights":"Measurement", "cosine-hinge":"Measurement", "sine-model":"Measurement", "upper-circle":"Measurement", "special-ratio":"Measurement", "triangle-focus":"Measurement", "triangle-choice":"Measurement",
  "inference-cases":"Data", "paired-values":"Data", "data-changes":"Data", "deviation-shapes":"Data", "box-measures":"Data", "center-values":"Data", "class-groups":"Data", "products":"Data",
  "compass":"Space", "triangle-measure":"Space", "triangle-center":"Space", "cevian":"Space", "solid-counts":"Space", "box-section":"Space", "corner":"Space", "bisector":"Space", "plane-distance":"Space", "displacement":"Space", "box":"Space",
  "two-circles":"Geometry", "power-of-point":"Geometry", "tangent-contact":"Geometry", "angle-arcs":"Geometry", "triangle-sides":"Geometry", "parallel-cut":"Geometry", "figure-match":"Geometry",
  "expected-share":"Counting", "intersection-figure":"Counting", "trial-cases":"Counting", "draw-tree":"Counting", "event-comparison":"Counting", "outcome-space":"Counting", "grouping-cases":"Counting", "counting-results":"Counting", "order-patterns":"Counting", "counting-models":"Counting", "choice-table":"Counting", "posterior":"Counting",
  "integer-activity":"Integer", "coordinate-planes":"Integer", "binary-places":"Integer", "decimal-shift":"Integer", "lattice-solutions":"Integer", "euclidean-cut":"Integer", "residue-steps":"Integer", "remainder-shift":"Integer", "common-factors":"Integer", "factor-choices":"Integer",
  "decade":"Powers", "log-interval":"Powers", "power-order":"Powers", "binomial":"Powers", "straight-angle":"Powers", "coordinates":"Powers", "point-read":"Powers", "angle":"Powers",
  "unit":"Trigonometry", "change":"Trigonometry", "sign":"Trigonometry", "shift":"Trigonometry", "wave":"Trigonometry", "poles":"Trigonometry", "solutions":"Trigonometry", "band":"Trigonometry", "addition":"Trigonometry", "scaled":"Trigonometry", "harmonic":"Trigonometry", "trig-cancel":"Trigonometry", "cancel":"Trigonometry",
  "region":"Coordinate", "locus":"Coordinate", "chord":"Coordinate", "circles":"Coordinate", "pivot":"Coordinate", "contact":"Coordinate", "crossing":"Coordinate", "radius":"Coordinate", "circle":"Coordinate", "foot":"Coordinate", "direction":"Coordinate", "fixed":"Coordinate", "slope":"Coordinate", "components":"Coordinate", "section":"Coordinate",
  "slope-graph":"Polynomials", "rate":"Polynomials", "fit-constant":"Polynomials", "primitive":"Polynomials", "gap":"Polynomials", "cubic-level":"Polynomials", "interval-values":"Polynomials", "variation":"Polynomials", "tangent":"Polynomials",
  "water-readings":"Statistics", "interest-basis":"Statistics", "test-region":"Statistics", "interval-estimate":"Statistics", "distribution-cases":"Statistics", "score-cards":"Statistics", "balance":"Statistics", "difference-walk":"Statistics", "matrix":"Statistics", "confidence":"Statistics", "probability":"Statistics",
  "recurrence-steps":"Sequences", "sum-pieces":"Sequences", "sum-columns":"Sequences", "sequence-steps":"Sequences",
  "difference-quotient":"Limits", "limit-value":"Limits", "limit-branches":"Limits", "sequence-limits":"Limits", "term-and-sum":"Limits", "function-routes":"Limits", "root-graph":"Limits", "affine":"Limits", "hole":"Limits",
  "substitution":"Calculus", "rotation-slice":"Calculus", "washer":"Calculus", "shifted-washer":"Calculus", "parametric-strip":"Calculus", "arc-projection":"Calculus", "area-bands":"Calculus", "endpoint-change":"Calculus", "odd-remainder":"Calculus", "opposite-areas":"Calculus", "fence-change":"Calculus", "tangent-change":"Calculus",
  "complex-point":"Conics", "parametric-steps":"Conics", "conic-steps":"Conics", "complex-steps":"Conics",
  "space-steps":"Vectors", "vector-routes":"Vectors", "vector-section":"Vectors", "vector-steps":"Vectors",
} as const satisfies Record<StepDrawing["kind"],string>;

export type PictureGroup=(typeof pictureGroup)[StepDrawing["kind"]];
type KindOf<G>={[K in StepDrawing["kind"]]:(typeof pictureGroup)[K] extends G?K:never}[StepDrawing["kind"]];
export type DrawingProps<G extends PictureGroup>={drawing:Extract<StepDrawing,{kind:KindOf<G>}>};
export type Renderers={ [G in PictureGroup]: React.ComponentType<DrawingProps<G>> };
