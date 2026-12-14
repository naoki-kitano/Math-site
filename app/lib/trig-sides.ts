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
