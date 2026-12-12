// Compass traces are the parts of an auxiliary circle used in a
// construction. Angles follow the usual counterclockwise convention.
export type ArcRange = [start:number,end:number];
export type CompassCircle = {center:[number,number];radius:number;arcs?:ArcRange[]};

export function compassPath(x:number,y:number,r:number,arcs:ArcRange[]){
  const at=(deg:number)=>{
    const t=deg*Math.PI/180;
    return [x+r*Math.cos(t),y-r*Math.sin(t)].map(v=>Number(v.toFixed(4))).join(" ");
  };
  return arcs.map(([a,b])=>`M${at(a)} A${r} ${r} 0 ${b-a>180?1:0} 0 ${at(b)}`).join(" ");
}

// Both arcs of each circle must pass through the same two intersections.
export function verticalBisectorTraces(): CompassCircle[] {
  return [
    {center:[-2,0],radius:3,arcs:[[33,64],[-64,-33]]},
    {center:[ 2,0],radius:3,arcs:[[116,147],[-147,-116]]},
  ];
}

export function angleBisectorTraces(): CompassCircle[] {
  return [
    {center:[0,0],radius:3,arcs:[[-10,70]]},
    {center:[3,0],radius:3,arcs:[[46,74]]},
    {center:[1.5,1.5*Math.sqrt(3)],radius:3,arcs:[[-14,14]]},
  ];
}
