export type Curve={a:number;h:number;k:number};

// The tangents through the endpoints of this quadratic meet at the
// horizontal midpoint. This keeps every intermediate arc on the graph.
export function plane(task:Curve,X:(x:number)=>number,Y:(y:number)=>number){
  const {a,h,k}=task;
  const f=(x:number)=>a*(x-h)**2+k;
  function arc(p:number,q:number){
    const b=a*(p-h)*(q-h)+k;
    return `M${X(p)} ${Y(f(p))} Q${X((p+q)/2)} ${Y(b)} ${X(q)} ${Y(f(q))}`;
  }
  return {f,arc};
}
