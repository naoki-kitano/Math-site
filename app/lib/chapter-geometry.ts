export type Point=[number,number];
export type Corner={a:number;b:number;cross:boolean};
export type Bisector={mode:"segment"|"expand"}|{mode:"angle";angle:number;proof:boolean};
export const phase=(t:number,a:number,b:number)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
const rad=Math.PI/180;
export const offset=([x,y]:Point,r:number,degrees:number):Point=>
  [x+r*Math.cos(degrees*rad),y-r*Math.sin(degrees*rad)];

// Rigid half-turn about a side midpoint. The cap on the side lands at C
// with the other ray parallel to the base, keeping its measured angle.
function halfTurn([x,y]:Point,[u,v]:Point,angle:number):Point {
  const c=Math.cos(angle*rad),s=Math.sin(angle*rad);
  return [(x+u+c*(x-u)+s*(y-v))/2,(y+v+c*(y-v)-s*(x-u))/2];
}

export function cornerFrame({a,b,cross}:Corner,t:number){
  const c=180-a-b, height=cross?74:132;
  const C:Point=[164,cross?97:38];
  const point=(deg:number,side:number):Point=>[C[0]+side*height/Math.tan(deg*rad),C[1]+height];
  const A=point(a,-1), B=point(b,1);
  const extension=phase(t,0,.35);
  const opposite=([x]:Point):Point=>[C[0]+(C[0]-x)*extension,C[1]-height*extension];
  const left=-180*phase(t,.12,.63), right=180*phase(t,.42,.95);
  return {
    A,B,C,D:opposite(A),E:opposite(B),c,extension,
    left,right,translatedA:halfTurn(A,C,left),translatedB:halfTurn(B,C,right),
    turn:180*phase(t,.35,.85),
  };
}

// Orthogonal view of the point P folding around the common edge OR.
// The component along OR stays fixed. Only the perpendicular component
// turns out of the plane. Its projection changes by the cosine of the fold.
export function foldPoint(P:Readonly<Point>,Q:Readonly<Point>,fraction:number):Point {
  const w=(1-Math.cos(Math.PI*fraction))/2;
  return [P[0]+w*(Q[0]-P[0]),P[1]+w*(Q[1]-P[1])];
}

// Equal compass openings enforce equal distances. The lower and upper
// intersection coincide only at radius AB/2.
export function bisectorFrame(task:Bisector,t:number){
  if(task.mode==="angle"){
    const theta=task.angle,r=theta<90?103:83;
    const O:Point=theta<90?[42,148]:[61,158];
    const P=offset(O,r,0),Q=offset(O,r,theta);
    // Both circles have radius OP. The other intersection is P+Q-O.
    const R=offset(Q,r,0);
    const tip=offset(O,2*r*Math.cos(theta*rad/2)+35,theta/2);
    return {angle:true as const,O,P,Q,R,tip,r,theta,A:offset(O,r+42,0),B:offset(O,r+42,theta)};
  }
  const A:Point=[118,104],B:Point=[202,104],half=42;
  const r=task.mode==="segment"?2*half:half+28*phase(t,.16,.59);
  const h=Math.sqrt((r-half)*(r+half));
  return {angle:false as const,A,B,r,h,alpha:Math.atan2(h,half)/rad,P:[160,104-h] as Point,Q:[160,104+h] as Point};
}
