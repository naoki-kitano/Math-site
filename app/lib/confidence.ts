// Positive standard normal quantiles. Keep the unrounded z for both the
// shaded region and the interval; only round labels at the end.
export const criticalValue={90:1.6448536269514722,95:1.959963984540054,99:2.5758293035489004} as const;
export type ConfidenceLevel=keyof typeof criticalValue;
export type ConfidenceComparison={from:ConfidenceLevel; to:ConfidenceLevel};
export const exampleMean=50,exampleError=1;
export const rounded=(value:number)=>String(Number(value.toFixed(3)));

export function intervalAt(k:number){
  const margin=k*exampleError;
  return {k,left:exampleMean-margin,right:exampleMean+margin};
}

export function confidenceSweep({from,to}:ConfidenceComparison,time:number){
  const u=Math.max(0,Math.min(1,(time-.24)/.55)),progress=u*u*(3-2*u);
  const before=intervalAt(criticalValue[from]);
  const current=intervalAt(before.k+(criticalValue[to]-before.k)*progress);
  return {before,current,level:u===0?from:u===1?to:null,progress};
}
