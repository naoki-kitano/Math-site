const m=String.raw;
export const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
export const fraction=(n:number,d:number):string=>{
 if(!Number.isInteger(n)||!Number.isInteger(d)||d===0)throw new Error("Invalid rational");
 const g=gcd(Math.abs(n),Math.abs(d));n=n/g*Math.sign(d);d=Math.abs(d)/g;
 return d===1?String(n):m`${n<0?"-":""}\frac{${Math.abs(n)}}{${d}}`;
};
export function root(n:number):string{
 if(!Number.isInteger(n)||n<0)throw new Error("Invalid radicand");
 if(!n)return "0";
 let k=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)k=i;
 return n===k*k?String(k):m`${k===1?"":k}\sqrt{${n/(k*k)}}`;
}
