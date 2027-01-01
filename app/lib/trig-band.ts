import {piRatio} from "./radians";
import {circleSolutions,type Cut} from "./trig-equation";

// Angles are exact integral degrees. Convert to radians only for drawing
// and for picking one point in the interior of a continuous piece.
export type Band=Cut&{op:"lt"|"le"|"gt"|"ge";half?:boolean;twice?:boolean};
export type Span={lo:number;hi:number;left:boolean;right:boolean};
const radians=(d:number)=>d*Math.PI/180;
export function bandData(task:Band){
  const {fn,op,half,twice}=task;
  const tan=fn==="tan",wide=op==="ge"||op==="gt",closed=op==="le"||op==="ge";
  const end=half?180:360;
  if((half&&!tan)||(twice&&tan))throw Error("Unsupported angle interval");
  if(!["lt","le","gt","ge"].includes(op))throw Error("Expected an inequality");
  const rule={lt:"<",le:"\\le ",gt:">",ge:"\\ge "}[op];
  const circle=circleSolutions(task);
  const roots=circle.angles.filter(a=>a<end);
  const poles=tan?[90,270].filter(a=>a<end):[];
  const cuts=[...new Set([0,...roots,...poles,end])].sort((a,b)=>a-b);
  const matches=(x:number)=>wide?x>circle.coordinate:x<circle.coordinate;
  const contains=(d:number)=>d!==end&&!poles.includes(d)&&
    (roots.includes(d)?closed:matches(Math[fn](radians(d))));
  const spans:Span[]=[];
  for(const [i,hi] of cuts.entries()){
    if(!i)continue;
    const lo=cuts[i-1];
    // With every equality and asymptote removed, the sign cannot
    // change inside this interval. Endpoints follow their own rules.
    if(!contains((lo+hi)/2))continue;
    const last=spans.at(-1);
    if(last?.hi===lo&&last.right)Object.assign(last,{hi,right:contains(hi)});
    else spans.push({lo,hi,left:contains(lo),right:contains(hi)});
  }
  const singles=roots.filter(d=>closed&&!spans.some(s=>d>=s.lo&&d<=s.hi));
  const points=cuts.map(a=>({a,label:piRatio(a),included:contains(a),
    boundary:roots.includes(a),pole:poles.includes(a),adjacent:spans.some(s=>s.lo===a||s.hi===a)}));
  return {...circle,spans,singles,points,roots,poles,rule,end,closed,wide};
}
export function bandSpan({lo,hi,left,right}:Span){
  return piRatio(lo)+(left?"\\le":"<")+"\\theta"+(right?"\\le ":"<")+piRatio(hi);
}
export function bandAngle(points:{a:number}[],t:number){
  const end=points[points.length-1].a;
  const pause=.36/Math.max(1,points.length-2);
  const travel=points.length>2?.64:1;
  let time=t;
  // Pause at a boundary so the learner can see both the value and the
  // corresponding open or closed end before moving to the next piece.
  for(const {a} of points.slice(1,-1)){
    const start=travel*a/end;
    if(time<start)break;
    if(time<=start+pause)return a;
    time-=pause;
  }
  return t>=1?end:Math.max(0,Math.min(end,time*end/travel));
}
