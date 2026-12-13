export type BinomialChoice={n:number;power:number;scale:number;constant:number};
const m=String.raw;
const times=(x:string,k:number)=>k===1?x:m`${x}^${k}`;
const variable=(a:number,k:number)=>(a===1?"":a===-1?"-":String(a))+times("x",k);

export function chooseFactors(task:BinomialChoice){
  const {n,power,scale,constant}=task;
  const r=n-power;
  if(![n,power,scale,constant].every(Number.isSafeInteger)||n<2||n>5||power<1||power>=n||
    scale<1||scale>3||!constant||Math.abs(constant)>4)throw Error("Expected a nonconstant term of a small binomial");
  // One bit for each bracket. Set bits select the constant, the
  // remaining positions must supply exactly the requested power of x.
  const rows:boolean[][]=[];
  for(let bits=0;bits<2**n;bits++){
    const row=Array.from({length:n},(_,i)=>!!(bits&(1<<i)));
    if(row.filter(Boolean).length===r)rows.push(row);
  }
  const count=rows.length;
  const one=scale**power*constant**r;
  const total=one*count;
  const xFactor=variable(scale,1);
  const xPower=times("x",power);
  const binomial=m`(${xFactor}${constant<0?"":"+"}${constant})^${n}`;
  const single=variable(one,power);
  const term=variable(total,power);
  const choose=m`{}_${n}C_${r}`;
  return {n,power,r,scale,constant,xFactor,xPower,binomial,choose,rows,count,one,total,single,term};
}
