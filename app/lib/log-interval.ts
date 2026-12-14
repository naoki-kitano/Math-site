/**
 * log_a(x - left) compared with either an integer or log_a(end - x).
 * Keep the original domain separate from the comparison of arguments.
 */
export type LogInterval={
  base:2|3|{reciprocalOf:2|3};
  left:number;
  relation:"<"|"<="|">"|">=";
  right:{power:number}|{end:number};
};

export function logIntervals({left,relation,right,base}:LogInterval){
  const increasing=typeof base==="number",magnitude=increasing?base:base.reciprocalOf;
  const end="end" in right?right.end:null;
  const exponent="power" in right?right.power*(increasing?1:-1):0;
  const denominator=end!==null?2:exponent<0?magnitude**-exponent:1;
  const numerator=end!==null?left+end:left*denominator+(exponent<0?1:magnitude**exponent);
  const cut=numerator/denominator;
  if(!Number.isSafeInteger(left)||!Number.isSafeInteger(denominator)||!Number.isSafeInteger(numerator)||
    !(cut>left&&cut<(end??Infinity)))throw Error("Invalid argument interval");
  const label=Number.isInteger(cut)?String(cut):
    (cut<0?"-":"")+`\\frac{${Math.abs(numerator)}}{${denominator}}`;
  const below=relation.startsWith("<")===increasing;
  const closed=relation.endsWith("=");
  const less=closed?"\\le":"<",more=closed?"\\ge":">";
  const domain=end===null?"x>"+left:left+"<x<"+end;
  const comparison="x"+(below?less:more)+label;
  const solution=below?left+"<"+comparison:end===null?comparison:label+less+" x<"+end;
  // All three rows use a single linear scale, including the end that
  // becomes redundant when two variable arguments are compared.
  const lower=151,upper=end===null&&!below?239:300;
  const mark=lower+(upper-lower)*(cut-left)/((end??cut)-left);
  return {lower,upper,mark,cut,label,end,below,closed,domain,comparison,solution};
}
