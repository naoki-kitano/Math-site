import {polynomialTex,valueAt,variation,type Cubic} from "../lib/polynomial-variation";
import type {Example,Exercise} from "./lessons";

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

function closedWork(interval:ClosedInterval):Pick<Example,"prompt"|"steps">&{answer:string}{
  const {lo,hi,roots,inner,xs,heights,bottom,top,lowAt,highAt}=intervalValues(interval);
  const [a,b,c]=interval.curve;
  const df=polynomialTex([0,3*a,2*b,c]);
  const factors=roots.map(k=>k===0?"x":`(x${k<0?"+":""}${-k})`).join("");
  const prompt=m`$f(x)=${polynomialTex(interval.curve)}$ の $${lo}\le x\le ${hi}$ での最大値・最小値と、それぞれをとるすべての $x$ を求めなさい。`;
  const inside=inner.length===0?"区間の内部に候補はありません。":
    inner.length===roots.length?"どちらも区間の内部にあります。":`区間の内部にあるのは $x=${inner[0]}$ だけです。`;
  const plan=inside+(inner.length?"両端も加え、元の関数で高さを比べます。":"両端で元の関数の値を比べます。");
  const location=(x:number)=>x===lo?"左端":x===hi?"右端":"接線が水平な点";
  const last=highAt.length>1||lowAt.length>1?"同じ高さの点があれば、端点も含めてすべて残します。":
    `水平線を下げると${location(highAt[0])}、上げると${location(lowAt[0])}に最初に触れます。`;
  const answer=m`最大値 $${top}$（$x=${highAt.join(",")}$）、最小値 $${bottom}$（$x=${lowAt.join(",")}$）。`;
  return {prompt,answer,steps:[
    {title:"",text:"多項式は閉区間で連続なので最大値・最小値をもちます。区間の内部で最大・最小なら、接線は水平です。",
      tex:m`\begin{aligned}f'(x)&=${df}\\&=${3*a}${factors}\\ f'(x)=0&\iff x=${roots.join(",")}\end{aligned}`},
    {title:"",text:plan,
      tex:m`\begin{array}{c|${"c".repeat(xs.length)}}x&${xs.join("&")}\\\hline f(x)&${heights.join("&")}\end{array}`},
    {title:"",text:last,
      tex:m`\begin{aligned}\max f(x)&=\textcolor{${upperColor}}{${top}}\ (x=${highAt.join(",")})\\\min f(x)&=\textcolor{${lowerColor}}{${bottom}}\ (x=${lowAt.join(",")})\end{aligned}`,
      drawing:{kind:"interval-values",task:interval}}
  ]};
}

export function closedExample({interval,...meta}:Pick<Example,"id"|"title"|"guidedIds">&{interval:ClosedInterval}):Example{
  const {prompt,steps}=closedWork(interval);
  return {...meta,prompt,steps};
}
export type ClosedQuestion=Pick<Exercise,"id"|"lesson"|"stage"|"family"|"repair">&{interval:ClosedInterval};
export function intervalReview(interval:ClosedInterval){
  const solution=closedWork(interval);
  const names=["区間の内部で候補を探す","両端も加えて比べる","水平線が最初に触れる点"];
  const steps=solution.steps.map((step,i)=>({...step,title:names[i]}));
  return {...solution,kind:"paper" as const,steps,hint:"区間の内部で接線が水平な点のほかに、どこを調べますか。"};
}
export function closedQuestion({interval,...fields}:ClosedQuestion):Exercise{
  const {hint,...work}=intervalReview(interval);
  return {...fields,...work,answerInSteps:true,hints:[hint,"両端と内部の候補に同じ高さの点がないか確かめます。"]};
}
