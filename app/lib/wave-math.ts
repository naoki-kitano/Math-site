import {specialPoint} from "./trig-point";
import {piRatio} from "./radians";
const m=String.raw;
export type Wave={
  fn:"sin"|"cos"; a:number; b:.5|1|2|3; d:number;
  ask:"period"|"range"|"reflect"|"sketch"|"full";
};
const sign=(v:number)=>!v?"":(v>0?"+":"")+v;
const coefficient=(v:number)=>v===1?"":v===-1?"-":String(v);
export function waveData(task:Wave){
  const {fn,a,b,d,ask}=task;
  const valid=(fn==="sin"||fn==="cos")&&Number.isInteger(a)&&a!==0&&Math.abs(a)<=3&&
    [.5,1,2,3].includes(b)&&Number.isInteger(d)&&Math.abs(d)<=1;
  if(!valid||!(["period","range","reflect","sketch","full"].includes(ask))||
     (ask==="reflect"?a!==-1||d!==0||b!==1:a<1)||
     (ask==="period"||ask==="sketch"?a!==1||b===1||d!==0:b===3)||
     (a===1&&b===1&&d===0))throw Error("Expected a wave transformation");
  const input=b===.5?m`\frac{x}{2}`:coefficient(b)+"x";
  const source="\\"+fn+" x";
  const expr=coefficient(a)+(b===1?source:"\\"+fn+m`\left(${input}\right)`)+sign(d);
  const period=piRatio(360/b);
  const lo=d-Math.abs(a),hi=d+Math.abs(a);
  const landmarks=(fn==="sin"?[0,1,0,-1,0]:[1,0,-1,0,1]).map((v,i)=>({
    start:v,end:a*v+d,x:piRatio(i*90/b),u:piRatio(i*90),
  }));
  return {source,expr,input,period,lo,hi,landmarks};
}

// A point follows the same angle throughout. First find its new input,
// then change its height and finally the centre line. Keep the axes fixed.
export function waveMotion({a,b,d}:Wave,t:number){
  const changes=[b!==1,a!==1,d!==0];
  let time=t*changes.filter(Boolean).length;
  function phase(active:boolean){
    if(!active)return 0;
    const p=Math.max(0,Math.min(1,time--));
    return p*p*(3-2*p);
  }
  return {width:1+(1/b-1)*phase(changes[0]),factor:1+(a-1)*phase(changes[1]),offset:d*phase(changes[2])};
}

// Positive offsets move the graph to the right. All are strictly less
// than half a turn, so there is a unique shortest horizontal translation.
export type Shift={degrees:-90|90|135};
export function sineTranslation({degrees}:Shift){
  if(![-90,90,135].includes(degrees))throw Error("Unsupported sine displacement");
  const right=degrees>0,size=piRatio(Math.abs(degrees));
  const offset=degrees*Math.PI/180;
  const input="x"+(right?"-":"+")+size;
  const output="u"+(right?"+":"-")+size;
  const ticks=degrees===135?[0,90,135,225,360]:right?[0,90,180,270,360]:[-90,0,90,180,270];
  return {
    right,size,offset,input,output,origin:right?0:-Math.PI/2,
    direction:right?"右":"左",other:piRatio(360-Math.abs(degrees)),
    value:specialPoint(-degrees).s,argument:piRatio(-degrees),
    ticks:ticks.map(n=>({x:n*Math.PI/180,tex:piRatio(n)})),
  };
}
