// Coordinates in the problem's units. The parameter runs from 0 to 1
// for powers, and from 0 to pi/2 for a quarter ellipse.
export type StripPath = {width:number;height:number;left:boolean}&(
  | {kind:"power";xPower:1|2|3;yPower:1|2}
  | {kind:"ellipse"}
);

export function pointAlong(task:StripPath,fraction:number){
  const {width,height,left}=task;
  if(task.kind==="power"){
    const u=fraction**task.xPower;
    return {x:width*(left?1-u:u),y:height*fraction**task.yPower};
  }
  const a=Math.PI/2*(left?1-fraction:fraction);
  return {x:width*Math.sin(a),y:height*Math.cos(a)};
}

// Project a fixed vertical strip to the x axis. The directed change in
// x reverses for a leftward path, the physical width does not.
export function stripInterval(task:StripPath){
  function at(done:number){
    const argument=task.left?1-done:done;
    if(task.kind==="power")return done**(1/task.xPower);
    return (task.left?Math.acos(argument):Math.asin(argument))/(Math.PI/2);
  }
  return {enter:at(.39),exit:at(.61)};
}
