/**
 * Compare b^(mx + k) with b^n. The same four numbers determine the
 * displayed curve, threshold, boundary and which way to read the x-axis.
 */
export type PowerOrder={
  base:2|3|5|{reciprocalOf:2|3};
  coefficient:-1|1|2|3;
  offset:number;
  power:number;
  relation:"="|">"|"<"|">="|"<=";
};

function fraction(n:number,d:number){
  if(n%d===0)return String(n/d);
  const sign=n*d<0?"-":"";
  let a=Math.abs(n),b=Math.abs(d);
  while(b)[a,b]=[b,a%b];
  return sign+`\\frac{${Math.abs(n)/a}}{${Math.abs(d)/a}}`;
}

export function powerGraph({base,coefficient:m,offset:k,power:n,relation}:PowerOrder){
  const reciprocal=typeof base==="object",den=reciprocal?base.reciprocalOf:base;
  const b=reciprocal?1/den:den;
  const exponent=(m===1?"":m===-1?"-":m)+"x"+(k===0?"":k>0?"+"+k:String(k));
  const lhs=(reciprocal?`(\\tfrac{1}{${den}})`:String(base))+"^{"+exponent+"}";
  const q=den**Math.abs(n);
  const rhs=(reciprocal?-n:n)<0?`\\tfrac{1}{${q}}`:String(q);
  const cut=(n-k)/m, label=fraction(n-k,m);
  const increasing=m*Math.log(b)>0;
  const side=relation==="="?0:(relation.startsWith(">")===increasing?1:-1);
  const closed=relation.endsWith("=");
  // Plot a local view centred on the unique intersection. Use a linear
  // x scale and a linear height scale so the curve stays exponential.
  // Never omit a y-axis inside this window.
  const span=Math.min(1/Math.abs(m*Math.log(b)),cut===0?Infinity:.88*Math.abs(cut));
  const height=b**n;
  function point(relative:number){
    const x=cut+span*relative;
    return {x:166+relative*135,y:167-53*b**(m*x+k)/height};
  }
  return {lhs,rhs,cut,label,closed,increasing,side,span,point,height};
}
