// Each dot is one equiprobable outcome. In the more likely box a
// physical ball can account for two such outcomes. The boxes have
// the same number of balls and their red and blue counts are swapped.
export type BoxDraw={redA:number;redB:number;weightA:number;weightB:number};
export const redInk="#a94442",blueInk="#336da6",blueFill="#dcebf9";
export function redPaths({redA,redB,weightA,weightB}:BoxDraw){
  const balls=redA+redB;
  const fromA=redA*weightA,fromB=redB*weightB;
  const red=fromA+fromB;
  const all=balls*(weightA+weightB);
  return {balls,fromA,fromB,red,all};
}

// First remove the blue outcomes, then line up the two groups before
// bringing the rows together. No token passes through another token.
export function posteriorFrame(task:BoxDraw,time:number){
  const {balls,fromA,fromB,red,all}=redPaths(task);
  const phase=(a:number,b:number)=>{
    const u=Math.min(1,Math.max(0,(time-a)/(b-a)));
    return u*u*(3-2*u);
  };
  const blue=1-phase(.08,.3),gather=phase(.3,.6),align=phase(.6,.82),mark=phase(.82,.97);
  const pitch=Math.min(46,276/(balls-1));
  const stride=Math.min(26,252/(red-1));
  const gap=16,first=(320-(red-1)*stride-gap)/2;
  const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
  const row=(name:"A"|"B",count:number,weight:number)=>{
    const start=name==="A"?first:first+fromA*stride+gap;
    const y=mix(name==="A"?44:108,60,align);
    const label={x:mix(160,start+(count-1)*stride/2,gather),y:y-28};
    const dots=Array.from({length:balls*weight},(_,index)=>{
      const i=Math.floor(index/weight);
      const home=160+(i-(balls-1)/2)*pitch+(index%weight-(weight-1)/2)*17;
      const isRed=index<count;
      return {isRed,x:isRed?mix(home,start+index*stride,gather):home,y,opacity:isRed?1:blue};
    });
    return {name,label,dots};
  };
  return {
    rows:[row("A",fromA,task.weightA),row("B",fromB,task.weightB)],
    all,fromA,red,mark,first,last:320-first,lastA:first+(fromA-1)*stride,
  };
}
