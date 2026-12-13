import type {Pair} from "./point-gap";

export type FixedLine={point:Pair;normal?:{fixed:"x"|"y";value:number}};

export function fixedEquations({point:[x,y],normal}:FixedLine){
  if(![x,y,normal?.value??0].every(Number.isSafeInteger))throw Error("Expected lattice coordinates");
  return {vertical:"x="+x,horizontal:"y="+y,given:normal?normal.fixed+"="+normal.value:""};
}

// Both traces pass through P. In a perpendicular construction the line
// supplied in the question is stationary. The other trace crosses it.
export function fixedFrame(task:FixedLine,t:number){
  const {point:[a,b],normal}=task;
  const dx=normal?.fixed==="x"?normal.value-a:0;
  const dy=normal?.fixed==="y"?normal.value-b:0;
  const unit=Math.min(38,156/(Math.abs(dx)||1),78/(Math.abs(dy)||1));
  const x=175-dx*unit/2,y=84+dy*unit/2;
  const u=x+dx*unit,v=y-dy*unit;
  const move=(q:number)=>Math.min(1,Math.max(0,q));
  const vertical=normal?normal.fixed==="x"?1:move((t-.05)/.8):move((t-.04)/.39);
  const horizontal=normal?normal.fixed==="y"?1:move((t-.05)/.8):move((t-.50)/.39);
  return {
    ...fixedEquations(task),x,y,u,v,unit,
    verticalTip:151-134*vertical,horizontalTip:24+302*horizontal,
    verticalProgress:vertical,horizontalProgress:horizontal
  };
}
