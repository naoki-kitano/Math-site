// The parabola is y=x²+c. A tangent at x=t has the height below at x=p.
// Keeping the special point separate from the point of tangency is essential.
export type TangentTarget={p:number;q:number;c:number};
export const tangentValue=(target:TangentTarget,t:number,x:number)=>2*t*x-t*t+target.c;
export const tangentHeight=(target:TangentTarget,t:number)=>tangentValue(target,t,target.p);
export function contactValues({p,q,c}:TangentTarget){
 const gap=p*p+c-q;
 return gap<0?[]:gap===0?[p]:[p-Math.sqrt(gap),p+Math.sqrt(gap)];
}

const shifted=(value:number)=>value>0?"+"+value:value<0?String(value):"";
export const lineTex=({c}:TangentTarget)=>"2tx-t^2"+shifted(c);
export const heightTex=({p,c}:TangentTarget)=>(p===0?"":p===.5?"t":p===-.5?"-t":2*p+"t")+"-t^2"+shifted(c);

// Walk past the possible contacts in increasing order. Stop at each actual
// solution. If the point is above the parabola, pause at the maximum height.
export function contactSweep(target:TangentTarget,time:number){
 const {p,c,q}=target;
 const roots=contactValues(target);
 const spread=Math.sqrt(Math.max(1,p*p+c-q)),r=1.24*spread;
 const stops=roots.length===2?[[0,p-r],[.14,roots[0]],[.29,roots[0]],[.69,roots[1]],[.84,roots[1]],[1,p+r]]
  :[[0,p-r],[.38,p],[.62,p],[1,p+r]];
 let t=p+r;
 for(let i=1;i<stops.length;i++){
  const [start,from]=stops[i-1],[end,to]=stops[i];
  if(time>end)continue;
  const x=Math.max(0,(time-start)/(end-start));
  t=from+(to-from)*(x*x*(3-2*x));break;
 }
 // Both views have *identical* vertical units and height. This keeps
 // h(t) on the same horizontal as the point of the tangent above x=p.
 const span=r+.25*spread;
 const low=Math.min(q,0,tangentHeight(target,p-r));
 const high=Math.max(q,(Math.abs(p)+r)**2+c);
 const pad=(high-low)*.095;
 return {t:time===1?p+r:t,r,roots,span,low:low-pad,high:high+pad,
  saved:roots.filter(contact=>t>=contact-1e-9)};
}
