// Rotate the complete distance construction, including the foot of the
// perpendicular. The point (2,4) belongs to y^2=8x; both distances are 4.
export type PlanePoint=[number,number];
export function rotatedParabola(turn:number){
  const angle=Math.PI*turn/2;
  const c=turn===1?0:Math.cos(angle),s=turn===1?1:Math.sin(angle);
  const rotate=([x,y]:PlanePoint):PlanePoint=>[x*c-y*s,x*s+y*c];
  const onCurve=(u:number)=>rotate([u*u/8,u]);
  return {
    rotate,onCurve,
    focus:rotate([2,0]),point:onCurve(4),foot:rotate([-2,4]),
    start:rotate([-2,-4.65]),end:rotate([-2,4.65]),
  };
}
