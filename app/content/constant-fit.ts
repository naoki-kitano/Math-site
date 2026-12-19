import {polynomialTex,valueAt,type Cubic} from "../lib/polynomial-variation";
import type {Example} from "./lessons";

export type InitialValue={linear:number;at:number;target:number};
const m=String.raw;

export function fitted({linear,at,target}:InitialValue){
  const curve:Cubic=[0,1,linear,0];
  const height=valueAt(curve,at);
  const shift=target-height;
  if(![linear,at,target].every(Number.isSafeInteger)||Math.abs(at)!==1||Math.abs(linear)>2||!linear||!shift)
    throw Error("Use a nonzero vertical shift and x = -1 or 1");
  const base=polynomialTex(curve);
  const derivative=polynomialTex([0,0,2,linear]);
  const result=polynomialTex([0,1,linear,shift]);
  return {curve,height,shift,derivative,base,result};
}

export function initialExample({initial,...meta}:Pick<Example,"id"|"title"|"guidedIds">&{initial:InitialValue}):Example{
  const {linear,at,target}=initial;
  const {height,shift,derivative,base,result}=fitted(initial);
  const x=at<0?"("+at+")":String(at);
  const product=(linear>0?"+":"-")+(Math.abs(linear)===1?"":Math.abs(linear)+m`\cdot `)+x;
  const prompt=m`実数全体で $F'(x)=${derivative}$、$F(${at})=${target}$ を満たす $F(x)$ を求めなさい。`;
  const equation=height===0?"":m`${height}+C&=${target}\\ `;
  const adjust=shift>0?"上":"下";
  return {...meta,prompt,steps:[
    {title:"",text:"微分すると定数は消えます。積分した式には $C$ を残します。",
      tex:m`F(x)=${base}+C`},
    {title:"",text:m`$C=0$ のとき、$x=${at}$ での高さは $${height}$ です。点 $(${at},${target})$ を通るように、曲線を $${Math.abs(shift)}$ だけ${adjust}に動かします。`,
      tex:m`\begin{aligned}${x}^2${product}+C&=${target}\\ ${equation}C&=${shift}\end{aligned}`,
      drawing:{kind:"fit-constant",task:initial}},
    {title:"",text:m`$C=${shift}$ とすると、微分して $${derivative}$、$x=${at}$ を入れて $${target}$ になります。`,
      tex:m`F(x)=${result}`}
  ]};
}
