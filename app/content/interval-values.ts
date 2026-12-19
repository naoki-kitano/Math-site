import {polynomialTex,valueAt,variation,type Cubic} from "../lib/polynomial-variation";
import type {Example} from "./lessons";

export type ClosedInterval={curve:Cubic;bounds:readonly[number,number]};
const m=String.raw;
export const upperColor="#176c82",lowerColor="#936114";

export function intervalValues({curve,bounds:[lo,hi]}:ClosedInterval){
  const {roots}=variation(curve);
  if(!Number.isSafeInteger(lo)||!Number.isSafeInteger(hi)||lo>=hi||!curve[0]||roots.length!==2)
    throw Error("Use an increasing interval and a cubic with two distinct stationary points");
  const inner=roots.filter(x=>lo<x&&x<hi);
  const xs=[lo,...inner,hi];
  const heights=xs.map(x=>valueAt(curve,x));
  const bottom=Math.min(...heights),top=Math.max(...heights);
  const where=(v:number)=>xs.filter((_,i)=>heights[i]===v);
  return {lo,hi,roots,inner,xs,heights,bottom,top,lowAt:where(bottom),highAt:where(top)};
}

export function closedExample({interval,...meta}:Pick<Example,"id"|"title"|"guidedIds">&{interval:ClosedInterval}):Example{
  const {lo,hi,roots,inner,xs,heights,bottom,top,lowAt,highAt}=intervalValues(interval);
  const [a,b,c]=interval.curve;
  const df=polynomialTex([0,3*a,2*b,c]);
  const factors=roots.map(k=>k===0?"x":`(x${k<0?"+":""}${-k})`).join("");
  const prompt=m`$f(x)=${polynomialTex(interval.curve)}$ の $${lo}\le x\le ${hi}$ での最大値・最小値と、それぞれをとるすべての $x$ を求めなさい。`;
  const inside=inner.length===0?"区間の内部に候補はありません。":
    inner.length===roots.length?"どちらも区間の内部にあります。":`区間の内部にあるのは $x=${inner[0]}$ だけです。`;
  const plan=inside+"両端も加え、元の関数で高さを比べます。";
  const location=(x:number)=>x===lo?"左端":x===hi?"右端":"接線が水平な点";
  const last=highAt.length>1||lowAt.length>1?"同じ高さの点があれば、端点も含めてすべて残します。":
    `上下から水平線を近づけると、上は${location(highAt[0])}に、下は${location(lowAt[0])}に最初に触れます。`;
  return {...meta,prompt,steps:[
    {title:"",text:"多項式は閉区間で連続なので最大値・最小値をもちます。区間の内部で最大・最小なら、接線は水平です。",
      tex:m`\begin{aligned}f'(x)&=${df}\\&=${3*a}${factors}\\ f'(x)=0&\iff x=${roots.join(",")}\end{aligned}`},
    {title:"",text:plan,
      tex:m`\begin{array}{c|${"c".repeat(xs.length)}}x&${xs.join("&")}\\\hline f(x)&${heights.join("&")}\end{array}`},
    {title:"",text:last,
      tex:m`\begin{aligned}\max f(x)&=\textcolor{${upperColor}}{${top}}\ (x=${highAt.join(",")})\\\min f(x)&=\textcolor{${lowerColor}}{${bottom}}\ (x=${lowAt.join(",")})\end{aligned}`,
      drawing:{kind:"interval-values",task:interval}}
  ]};
}
