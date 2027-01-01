import type {Pair} from "./point-gap";

export type ThroughPoint={method:"through";center:Pair;point:Pair};
export type Diameter={method:"diameter";a:Pair;b:Pair};
export type Triple={method:"triple";base:number;b:Pair};
export type CircleConstruction=Diameter|Triple;
export const middle=([x,y]:Pair,[u,v]:Pair):Pair=>[(x+u)/2,(y+v)/2];
const length2=([x,y]:Pair,[u,v]:Pair)=>(x-u)**2+(y-v)**2;
const part=(t:number,u:number,v:number)=>Math.min(1,Math.max(0,(t-u)/(v-u)));

// The given point stays fixed. A second ray of the same length traces
// every other point that is exactly this distance from the centre.
export function throughFrame({center:[a,b],point:[x,y]}:ThroughPoint,t:number){
  const dx=x-a,dy=y-b;
  const length=Math.hypot(dx,dy);
  if(!length)throw Error("The point and centre must be distinct");
  const start=Math.atan2(dy,dx);
  const at=(angle:number,r=81):Pair=>[170+r*Math.cos(angle),118-r*Math.sin(angle)];
  const sweep=part(t,.33,.93),turn=2*Math.PI*sweep;
  const p=at(start),c:Pair=[170,118];
  return {dx,dy,c,p,turn,tip:at(start+turn),start,label:at(start,105),along:part(t,0,.16),rise:part(t,.16,.32)};
}

// The chapter uses a chord OA on the x-axis. Solve OC²=AC² and OC²=BC²
// independently of the general-form coefficients used in the worked solution.
export function construction(task:CircleConstruction){
  let C:Pair,O:Pair,A:Pair,B:Pair;
  if(task.method==="triple"){
    const {base,b:[u,v]}=task;
    if(base<=0||v<=0)throw Error("Expected a base to the right and a third point above the line");
    O=[0,0];A=[base,0];B=task.b;
    C=[base/2,(u*u+v*v-base*u)/(2*v)];
    if(C[1]<=0)throw Error("This construction moves up from the midpoint");
    if(u===base)throw Error("OB would be a diameter. Use the diameter construction instead");
  }else{
    A=task.a;B=task.b;
    C=middle(A,B);
    O=C;
  }
  const square=length2(A,C);
  if(!square||![...C,...A,...B].every(Number.isSafeInteger))throw Error("Expected an integral center and distinct endpoints");
  return {O,A,B,C,square,radius:Math.sqrt(square)};
}

export function circleFrame(task:CircleConstruction,time:number){
  const {A,B,C,O,radius}=construction(task);
  // Keep the final scale and center throughout the construction. In particular
  // the first two points of a three-point circle must not shift as its center moves.
  const k=94/radius;
  const paper=([x,y]:Pair):Pair=>[175+(x-C[0])*k,134-(y-C[1])*k];
  const [x,y]=paper(C);
  if(task.method==="diameter"){
    const a=paper(A),b=paper(B);
    const spread=part(time,0,.26);
    const along=([u,v]:Pair):Pair=>[u+(x-u)*spread,v+(y-v)*spread];
    const turn=part(time,.32,.97)*2*Math.PI;
    const vx=b[0]-x,vy=b[1]-y;
    const tip:Pair=[x+vx*Math.cos(turn)+vy*Math.sin(turn),y-vx*Math.sin(turn)+vy*Math.cos(turn)];
    return {method:"diameter",a,b,c:paper(C),tip,turn,start:along(a),end:along(b),spread,r:94} as const;
  }
  const ratio=part(time,.055,.83);
  const center:Pair=[C[0],C[1]*ratio];
  const c=paper(center),o=paper(O),a=paper(A),b=paper(B);
  const r=Math.hypot(o[0]-c[0],o[1]-c[1]);
  const n=paper(middle(O,B));
  const end:Pair=[n[0]+(x-n[0])*1.36,n[1]+(y-n[1])*1.36];
  return {method:"triple",a,b,c,o,n,end,r,ratio,reveal:part(time,.83,.97)} as const;
}
