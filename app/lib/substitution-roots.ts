export type SubstitutionRoots={
  expression:"power"|"log";
  base:2|3;
  values:[number,number];
};

// A candidate for b^x must be positive. A candidate for log_b x
// can be any real number, even though x itself must be positive.
export function substitutionPlan({expression,base,values}:SubstitutionRoots){
  const [a,b]=values;
  if(a>=b||!values.every(Number.isSafeInteger))throw Error("Expected two increasing integer roots");
  const low=Math.min(a,0),high=Math.max(b,0);
  const at=(v:number)=>40+244*(v-low)/(high-low);
  const power=expression==="power";
  const heading=power?`t=${base}^x>0`:`t=\\log_{${base}}x\\quad(x>0)`;
  const entries=values.map((v,i)=>{
    const pos=at(v),center=81+i*179;
    const start={pos,center,v};
    if(!power){
      const result=v<0?`\\frac{1}{${base**-v}}`:String(base**v);
      return {...start,equation:`x=${base}^{${v}}`,result};
    }
    if(v<=0)return {...start,equation:`${base}^x\\ne ${v}`,result:null};
    const n=Math.round(Math.log(v)/Math.log(base));
    if(base**n!==v)throw Error("Use exact powers in this diagram");
    return {...start,equation:`${base}^x=${v}`,result:String(n)};
  });
  return {entries,heading,zero:at(0)};
}
