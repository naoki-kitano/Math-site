import {valueAt,slopeAt,variation,type Cubic} from "./polynomial-variation";

// The centres of the columns below the graph are coordinates in the same
// x-scale. Hold the tangent exactly horizontal at each stationary point.
export function variationPlot(curve:Cubic){
  const {kind,roots,heights,signs}=variation(curve);
  const centre=roots.length?(roots[0]+roots.at(-1)!)/2:0;
  const radius=kind==="turns"?Math.max(Math.abs(centre)+1,(roots[1]-roots[0])*1.07):Math.max(1.8,Math.abs(centre)+1);
  const from=centre-radius,to=centre+radius;
  const edges=[from,...roots,to],left=56,right=342;
  const values=[0,valueAt(curve,from),valueAt(curve,to),...heights];
  const low=Math.min(...values),high=Math.max(...values);
  const sx=(right-left)/(to-from),sy=105/(high-low);
  const x=(t:number)=>left+(t-from)*sx;
  const y=(v:number)=>32+(high-v)*sy;
  const point=(t:number)=>y(valueAt(curve,t));
  const slope=(t:number)=>-slopeAt(curve,t)*sy/sx;
  // The cubic Hermite interpolant is exact here, including for a quadratic.
  function path(a:number,b:number){
    const dx=(x(b)-x(a))/3;
    return `M${x(a)} ${point(a)} C${x(a)+dx} ${point(a)+dx*slope(a)} ${x(b)-dx} ${point(b)-dx*slope(b)} ${x(b)} ${point(b)}`;
  }
  return {kind,roots,heights,signs,from,to,left,right,edges,x,y,point,slope,path};
}

export function variationSweep(plot:ReturnType<typeof variationPlot>,time:number){
  const {from,to,roots}=plot;
  const margin=(to-from)*.027;
  // Even a curve with no horizontal tangent has a useful point of comparison.
  const stops=roots.length?roots:[0];
  const pauses=stops.length===1?[[.42,.58]]:[[.23,.35],[.65,.77]];
  let a=from+margin,at=0;
  for(const [i,stop] of stops.entries()){
    const [arrive,leave]=pauses[i];
    if(time<arrive)return a+(stop-a)*(time-at)/(arrive-at);
    if(time<=leave)return stop;
    a=stop;
    at=leave;
  }
  return a+(to-margin-a)*(time-at)/(1-at);
}
