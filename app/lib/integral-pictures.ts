// The boundary coordinate is an input. Both ends of the slice are evaluated
// at that same input, even when the integration variable is y.
export type Slice = {variable:"x"|"y"; from:number; to:number; gap:number};
export const slices:Record<string,Slice>={
  "m3-between-curves-practice-5-v1": {variable:"x",from:0,to:2,gap:1},
  "m3-between-curves-practice-6-v1": {variable:"x",from:0,to:2,gap:1},
  "review-m3-between-curves-practice-5-v1": {variable:"x",from:-1,to:2,gap:3},
  "review-m3-between-curves-practice-6-v1": {variable:"x",from:0,to:3,gap:2},
  "m3-horizontal-area-practice-5-v1": {variable:"y",from:0,to:1,gap:2},
  "m3-horizontal-area-practice-6-v1": {variable:"y",from:0,to:1,gap:2},
  "review-m3-horizontal-area-practice-5-v1": {variable:"y",from:-1,to:1,gap:3},
  "review-m3-horizontal-area-practice-6-v1": {variable:"y",from:0,to:3,gap:2},
};

export function cut({variable,from,to,gap}:Slice,fraction:number) {
  const v=from+(to-from)*fraction;
  const point=(end:number):[number,number]=>variable==="x"?[v,end]:[end,v];
  return {low:point(v),high:point(v+gap)};
}

export type RoundTrip={x:number;y:number};
export const roundTrips:Record<string,RoundTrip>={
  "m3-integral-applications-check-practice-20-v1":{x:3,y:4},
  "review-m3-integral-applications-check-practice-20-v1":{x:5,y:12},
};

// Advance time uniformly. The point slows, stops at the origin and returns
// along the same segment. Only distance travelled keeps growing on the return.
export function trace({x,y}:RoundTrip,fraction:number){
  const t=2*fraction-1;
  const oneWay=Math.hypot(x,y);
  const covered=oneWay*(t<0?1-t*t:1);
  return {x:x*t*t,y:y*t*t,t,covered,travelled:covered+(t>0?oneWay*t*t:0)};
}
