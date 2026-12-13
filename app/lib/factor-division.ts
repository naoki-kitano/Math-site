// Divide one common monic factor from a product. A pole or missing
// value is determined by the original denominator, before cancellation.
export type Cancellation={shared:number;top:number;bottom?:number};
const factor=(root:number)=>"x"+(root>0?"-"+root:root<0?"+"+(-root):"");
export function divisionParts({shared,top,bottom}:Cancellation){
  const roots=bottom===undefined?[shared]:[shared,bottom];
  if(roots.some(v=>!Number.isSafeInteger(v))||!Number.isSafeInteger(top)||new Set(roots).size!==roots.length)
    throw Error("Expected distinct integer zeros in the denominator");
  const common=factor(shared),upper=factor(top),lower=bottom===undefined?null:factor(bottom);
  const result=lower?"\\dfrac{"+upper+"}{"+lower+"}":upper;
  const domain="x\\ne"+roots.join(",");
  return {common,upper,lower,result,domain};
}

// Separate the common quotient, then justify its value before simplifying.
export function divisionFrame(task:Cancellation,t:number){
  const both=task.bottom!==undefined;
  const smooth=(a:number,b:number)=>{
    const v=Math.min(1,Math.max(0,(t-a)/(b-a)));
    return v*v*(3-2*v);
  };
  const split=smooth(.1,.56);
  const move=(a:number,b:number)=>a+(b-a)*split;
  return {common:move(134,48),denominator:move(both?134:176,48),remaining:move(218,162),
    y:both?24:24+23*smooth(.47,.63),
    tail:both?0:82*(1-smooth(.1,.47)),right:move(176,88),left:move(176,122),
    times:smooth(.47,.58),unit:smooth(.61,.73),done:smooth(.79,.95)};
}
