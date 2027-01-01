type FunctionData={x:number;intercept:number; slope?:number};
export type Ordinate=
  | FunctionData&{mode:"read"}
  | FunctionData&{mode:"compare";y:number;askValue?:boolean;fromY?:number}
  | {mode:"level";root:number}
  | {mode:"intercept";slope:number;x:number;y:number};

export function heightData(task:Ordinate){
  const reverse=task.mode==="level";
  const x=reverse?task.root:task.x;
  const slope=reverse?undefined:task.slope;
  const intercept=reverse?0:task.mode==="intercept"?task.y-task.slope*x:task.intercept;
  const f=(u:number)=>slope===undefined?u*u+intercept:slope*u+intercept;
  const h=f(x);
  const y=task.mode==="compare"?task.y:h;
  if(task.mode==="compare"&&task.fromY!==undefined&&(!Number.isSafeInteger(task.fromY)||task.fromY<Math.min(0,h,y)||task.fromY>Math.max(0,h,y)))throw Error("Outside fixed comparison axes");
  if(!x||!y||!h||reverse&&x<=0||slope!==undefined&&slope<=0||
     ![x,h,y,intercept].every(Number.isSafeInteger))throw Error("Invalid coordinate reading");
  return {x,y,h,slope,intercept,f};
}

// Preserve the same axes during a translation. At the end exactly one
// height is possible at x. A prescribed height can have two preimages.
export function ordinateFrame(task:Ordinate,t:number){
  const data=heightData(task);
  const {x,y,h,intercept,slope}=data;
  const shift=task.mode==="intercept";
  const bound=Math.abs(x)*1.5;
  const lo=Math.min(0,h,y,intercept,shift?task.slope*x:0);
  const hi=Math.max(0,h,y,intercept,shift?task.slope*x:0);
  const dx=150/bound,dy=125/(hi-lo);
  const X=(z:number)=>182+dx*z,Y=(v:number)=>54+(hi-v)*dy;
  const c=shift?intercept*t:intercept;
  // End the graph on the frame itself. Do not clip the labels or turn a
  // quadratic into a polyline as the point travels.
  const top=hi+22/dy,bottom=lo-22/dy;
  const start=Math.max(-bound,slope?(bottom-c)/slope:-Math.sqrt(top-c));
  const end=Math.min(bound,slope?(top-c)/slope:Math.sqrt(top-c));
  const path=slope
    ?`M${X(start)} ${Y(slope*start+c)}L${X(end)} ${Y(slope*end+c)}`
    :`M${X(start)} ${Y(start*start+c)}Q${X(0)} ${Y(c-start*start)} ${X(end)} ${Y(end*end+c)}`;
  return {...data,X,Y,bound,path,c,dx,dy};
}
export function functionName(task:Ordinate){
  const {intercept,slope}=heightData(task);
  const tail=intercept===0?"":(intercept>0?"+":"")+intercept;
  return "y="+(slope===undefined?"x^2":slope+"x")+tail;
}
