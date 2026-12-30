import {fraction} from "./exact-tex";

// On the upper unit semicircle the height fixes two abscissas.
// Keep a rational example so the drawing and every fraction agree.
export function pointsAtSine(rise:number,radius:number){
  const run=Math.sqrt(radius**2-rise**2);
  if(rise<=0||rise>=radius||![rise,radius,run].every(Number.isSafeInteger))
    throw Error("Expected an integer right triangle with two distinct projections");
  return {
    y:rise/radius,left:-run/radius,right:run/radius,
    sine:fraction(rise,radius),sineSquare:fraction(rise**2,radius**2),
    cosineSquare:fraction(run**2,radius**2),magnitude:fraction(run,radius),
  };
}

export const sineHeight=pointsAtSine(4,5);
