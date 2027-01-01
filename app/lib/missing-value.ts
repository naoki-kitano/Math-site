export type MissingValue={form:"square"|"reciprocal";excluded:number};

// A difference of squares leaves x+a. Composing the reciprocals restores
// x-a. In both cases it is the original expression that excludes x=a.
export function missingPoint({form,excluded:a}:MissingValue){
  if(!Number.isInteger(a)||Math.abs(a)>2)throw Error("Missing input must be in the drawing window");
  const b=form==="square"?a:-a;
  return {a,b,height:a+b,line:"x"+(b===0?"":b>0?"+"+b:String(b))};
}

export function traceDomain(task:MissingValue,t:number){
  const {a,b,height}=missingPoint(task);
  const reach=4.8*Math.max(0,Math.min(1,(t-.14)/.81));
  return {
    a,b,height,
    ends:[a-reach,a+reach].map(x=>({x,y:x+b})),
    moving:reach>.86&&reach<4.8
  };
}
