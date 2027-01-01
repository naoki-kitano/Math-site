import {root} from "./exact-tex";

export type SquarePyramid = {side:number; height:number};
export const pyramidExample:SquarePyramid = {side:6,height:4};

// V is over the centre O of the base. M is the midpoint of AB.
// The authored exercises use integer half-sides and heights.
export function pyramidLengths({side,height}:SquarePyramid){
  const half=side/2;
  const radiusSquared=2*half**2;
  return {
    half,
    radius:root(radiusSquared),
    faceHeight:root(height**2+half**2),
    edge:root(height**2+radiusSquared),
  };
}

// Rotate each vertical section about VO until it faces the viewer.
// P travels along MA, so the horizontal leg OP is the hypotenuse of OMP.
export function pyramidSection({side,height}:SquarePyramid,travel:number){
  const half=side/2;
  const run=Math.hypot(half,half*travel);
  // Reserve the second line below M for the entire base length.
  const scale=Math.min(133/height,170/(half*Math.SQRT2));
  return {run,scale};
}
