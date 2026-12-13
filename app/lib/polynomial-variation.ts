// School exercises with integer stationary points. Coefficients in descending
// order; the same polynomial supplies the algebra, table and moving tangent.
export type Cubic = readonly [number,number,number,number];
export type VariationGoal = "monotonicity"|"local-extrema"|"graph-sketch";
export type Variation = {curve:Cubic;goal:VariationGoal};

export function valueAt([a,b,c,d]:Cubic,x:number){
  return ((a*x+b)*x+c)*x+d;
}

export function slopeAt([a,b,c]:Cubic,x:number){
  return (3*a*x+2*b)*x+c;
}

// Never round a non-integral root onto a sign boundary.
export function variation(curve:Cubic){
  const [a,b,c]=curve;
  if(curve.length!==4||!curve.every(Number.isSafeInteger)||(!a&&!b))
    throw Error("Expected a quadratic or cubic with integer coefficients");
  const det=b*b-3*a*c;
  const roots=!a?[-c/(2*b)]:det<0?[]:det===0?[-b/(3*a)]:
    [(-b-Math.sqrt(det))/(3*a),(-b+Math.sqrt(det))/(3*a)].sort((x,y)=>x-y);
  if(!roots.every(Number.isSafeInteger))throw Error("The sign table requires exact integer roots");
  const leading=3*a||2*b;
  const kind=!a?"linear":roots.length===2?"turns":roots.length?"flat":"strict";
  // A polynomial has constant sign between its successive roots. Evaluating
  // a midpoint determines that sign, never the existence of the interval.
  const samples=roots.length?[roots[0]-1,...roots.slice(1).map((r,i)=>(roots[i]+r)/2),roots.at(-1)!+1]:[0];
  const signs=samples.map(x=>slopeAt(curve,x)>0?1:-1);
  const heights=roots.map(x=>valueAt(curve,x));
  return {kind,leading,roots,signs,heights} as const;
}

export function polynomialTex([a,b,c,d]:Cubic){
  let result="";
  for(const [i,v] of [a,b,c,d].entries()){
    if(!v)continue;
    const letter=["x^3","x^2","x",""][i];
    result+=(v<0?"-":result?"+":"")+(letter&&Math.abs(v)===1?"":Math.abs(v))+letter;
  }
  return result||"0";
}
