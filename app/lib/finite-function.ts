export type FiniteTask={pairs:[number,number][]};

export const inputColor="#176c82",outputColor="#97590d";

export function finiteValues({pairs}:FiniteTask){
  const xs=pairs.map(([x])=>x);
  if(!pairs.length||new Set(xs).size!==xs.length||pairs.some(pair=>!pair.every(Number.isSafeInteger)))
    throw Error("Each input needs exactly one integer output");
  const ys=[...new Set(pairs.map(([,y])=>y))].sort((u,v)=>u-v);
  const shared=ys.map(y=>({y,xs:pairs.filter(p=>p[1]===y).map(p=>p[0])})).find(g=>g.xs.length>1);
  return {xs,ys,shared};
}

// Leave room for the outermost tick labels, even if the origin is an
// endpoint. Equal heights have the same projection throughout the sweep.
export function finitePlot(task:FiniteTask){
  const {xs,ys}=finiteValues(task);
  const axis=(values:number[],start:number,end:number)=>{
    const low=Math.min(0,...values),high=Math.max(0,...values);
    return (n:number)=>start+(end-start)*(n-low)/(high-low||1);
  };
  return {xs,ys,X:axis(xs,48,266),Y:axis(ys,169,45)};
}
