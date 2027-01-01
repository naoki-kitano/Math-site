import {polynomialTex} from "./polynomial-variation";

// (ax+b)(cx+d). A comparison only exchanges b and d, so the x² and
// constant terms remain fixed and only the two linear terms change.
export type BinomialPair={factors:readonly [number,number,number,number];exchange?:true};
const linear=(n:number)=>polynomialTex([0,0,n,0]);

export function binomialProduct({factors:[a,b,c,d],exchange}:BinomialPair,swapped=false){
  if(![a,b,c,d].every(x=>Number.isInteger(x)&&x!==0&&Math.abs(x)<=9))
    throw Error("This multiplication table requires two nonzero terms in each binomial");
  if(exchange&&(a===c||b===d))throw Error("The exchange must change the linear coefficient");
  const [p,q]=swapped?[d,b]:[b,d];
  const u=a*q,v=p*c;
  const cells=[polynomialTex([0,a*c,0,0]),linear(u),linear(v),String(p*q)];
  const product=polynomialTex([0,a*c,u+v,p*q]);
  const sum=cells[1]+(v>0?"+":"")+cells[2]+"="+linear(u+v);
  const binomial=(m:number,n:number)=>"("+polynomialTex([0,0,m,n])+")";
  return {left:binomial(a,p),right:binomial(c,q),rows:[linear(a),String(p)],columns:[linear(c),String(q)],cells,sum,product};
}

const portion=(t:number)=>Math.max(0,Math.min(1,t));
export function productFrame(task:BinomialPair,t:number){
  // Hide both the old results and the new ones while the two headings
  // are moving. Only multiply once the headers are back in their slots.
  const phase=task.exchange?portion((t-.24)/.30):0;
  const move=phase*phase*(3-2*phase);
  const offset=Math.sin(Math.PI*move);
  const header=(s:number,direction:number)=>({x:45+212*s+direction*17*offset,y:127-102*s+direction*11*offset});
  const progress=task.exchange?portion((t-.59)/.34):portion((t-.045)/.82);
  const first=task.exchange&&t<.24;
  const visible=task.exchange?1-portion((t-.19)/.05)+portion((t-.54)/.05):1;
  const focus=first||progress>=1||visible<1?-1:Math.floor(progress*4);
  const before=binomialProduct(task,!!first);
  return {
    ...before,move,focus,visible,
    rowPoint:header(move,-1),columnPoint:header(1-move,1),
    strength:(i:number)=>visible*(first?1:portion((progress*4-i-.3)/.45)),
    sumStrength:first?visible:portion((progress-.96)/.04)
  };
}
