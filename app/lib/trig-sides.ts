// The hypotenuse stays horizontal, as on the page defining the three ratios.
// Exchanging the focus from A to B reflects the construction. The opposite
// side is BC at A, AC at B. The right angle always belongs to C.
export type TrigSides = {opposite:number;adjacent:number;hypotenuse:number}&(
 | {focus:"A"|"B";scale:1}
 | {focus:"A"|"theta";scale:2|3}
);

export function triangleAt(task:TrigSides,t:number){
 const {opposite,adjacent,hypotenuse,scale,focus}=task;
 const reverse=focus==="B",dir=reverse?-1:1;
 const fraction=Math.max(0,Math.min(1,(t-.19)/.61));
 const k=1+(scale-1)*fraction;
 const width=240*k/scale,x=reverse?284:44,y=152;
 const sin=opposite/hypotenuse,cos=adjacent/hypotenuse;
 return {x,y,dir,sin,cos,k,width,other:x+dir*width,topX:x+dir*width*cos*cos,topY:y-width*sin*cos};
}

// When the dilation finishes, a side shows both lengths. Project the
// extra width of that label on the normal to the side. A short leg can
// use the region above C, but only for the expanded two-value label.
export function sideLabels(task:TrigSides,frame:ReturnType<typeof triangleAt>){
 const {x,y,other,dir,topX,topY,k,sin,cos}=frame;
 const expanded=task.scale>1&&k===task.scale;
 function label(start:number,nx:number,ny:number,value:number){
  const middle=(start+topX)/2;
  if(!expanded){
   const gap=k===1?21:25;
   return {x:middle+nx*gap,y:(y+topY)/2-ny*gap};
  }
  if(ny<.51)return {x:nx<0?46:282,y:topY-21};
  const digits=String(value).length+String(value*task.scale).length;
  const halfWidth=19+5.5*digits;
  const gap=halfWidth*Math.abs(nx)+14*ny+6;
  return {x:middle+nx*gap,y:(y+topY)/2-ny*gap};
 }
 return {
  adjacent:label(x,-dir*sin,cos,task.adjacent),
  opposite:label(other,dir*cos,sin,task.opposite)
 };
}
