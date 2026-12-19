import type {Example} from "./lessons";
import {polynomialTex,slopeAt,valueAt,type Cubic} from "../lib/polynomial-variation";

export type RateTask={curve:Cubic;at:number;end?:number};
const m=String.raw;
export const runColor="#936114",riseColor="#176c82";

// These examples keep the quadratic coefficient equal to 1. Then
// (f(a+h)-f(a))/h = f'(a)+h for h≠0, including negative increments.
export function rateValues({curve,at,end}:RateTask){
  if(curve.length!==4||curve[0]!==0||curve[1]!==1||![...curve,at,end??0].every(Number.isSafeInteger))
    throw Error("Use a monic quadratic and integer abscissae");
  const start=valueAt(curve,at);
  const slope=slopeAt(curve,at);
  if(end===undefined){
    if(!slope)throw Error("These two secants must approach a non-horizontal tangent");
    return {mode:"limit",at,start,slope} as const;
  }
  const finish=valueAt(curve,end),run=end-at,rise=finish-start;
  if(run<=0||!rise)throw Error("Use two distinct heights, read from left to right");
  return {mode:"average",at,start,end,finish,run,rise,mean:rise/run} as const;
}

export function rateExample({rate,...meta}:Pick<Example,"id"|"title"|"guidedIds">&{rate:RateTask}):Example{
  const data=rateValues(rate);
  const {at,start}=data,f=polynomialTex(rate.curve);
  const drawing={kind:"rate",task:rate} as const;
  if(data.mode==="average"){
    const {end,finish,run,rise,mean}=data;
    const first=at<0?`(${at})`:String(at);
    return {...meta,prompt:m`$f(x)=${f}$ で、$x$ が $${at}$ から $${end}$ まで変わるときの平均変化率を求めなさい。`,
      steps:[
        {title:"",text:"両端の高さを求めます。",tex:m`f(${at})=${start},\quad f(${end})=${finish}`},
        {title:"",text:`分子も分母も右端の値から左端の値を引きます。両端を結ぶ直線は右${rise>0?"上":"下"}がりです。`,
          tex:m`\frac{${finish}-${start}}{${end}-${first}}=\frac{\textcolor{${riseColor}}{${rise}}}{\textcolor{${runColor}}{${run}}}=${mean}`,drawing}
      ]};
  }
  const {slope}=data;
  const left=`${at}+h`;
  const diff=m`${slope}h+h^2`,rateTex=m`${slope}+h`;
  return {...meta,prompt:m`$f(x)=${f}$ の $x=${at}$ における微分係数を、定義から求めなさい。`,
    steps:[
      {title:"",text:m`$f(${left})=${f.replaceAll("x","("+left+")")}$ から、もとの高さ $f(${at})=${start}$ を引きます。`,
        tex:m`f(${left})-${start}=${diff}`},
      {title:"",text:m`二点が異なる間は $h\ne0$ なので、$h$ で割れます。`,
        tex:m`\frac{${diff}}{h}=${rateTex}`},
      {title:"",text:m`左右どちらから近づけても、割線の傾きは $${slope}$ に近づきます。`,
        tex:m`f'(${at})=\lim_{h\to0}(${rateTex})=${slope}`,drawing}
    ]};
}
