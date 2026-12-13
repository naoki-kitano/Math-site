import {position,type TwoCircles} from "../lib/two-circles";
import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";

type Given=TwoCircles&{distancesGiven?:boolean;scale?:number};
export type PairQuestion=Pick<Exercise,"id"|"lesson"|"family"|"stage"|"repair">&{pair:Given};
export type PairSample=Pick<Example,"id"|"title"|"guidedIds">&{pair:Given};
const m=String.raw;
const square=(x:number)=>!x?"x^2":m`(x${x<0?"+":""}${-x})^2`;
const equation=(x:number,r:number)=>square(x)+"+y^2="+r*r;
const cases={
  apart:"外側で離れ、共有点はありません。",
  outside:"外接し、共有点は $1$ 個です。",
  cross:"二点で交わり、共有点は $2$ 個です。",
  within:"内接し、共有点は $1$ 個です。",
  inside:"一方が他方の内側にあり、共有点はありません。",
  concentric:"同心で半径が異なり、共有点はありません。",
  same:"同じ円で、共有点は無数にあります。"
} as const;

function solve(given:Given,guided=false){
  const {a,b,r,s,distancesGiven,scale}=given;
  if(b<a||![a,b,r,s].every(Number.isSafeInteger))throw Error("Invalid pair of circles");
  if(scale&&(b!==0||!Number.isSafeInteger(scale)||scale<2))throw Error("Expected a scaled origin-centered circle");
  const d=b-a,which=position(r,s,d);
  const second=scale?m`${scale}x^2+${scale}y^2=${scale*s*s}`:equation(b,s);
  const subject=distancesGiven?m`半径が $${r}$ と $${s}$、中心間の距離が $${d}$ の二円`:
    m`二円 $${equation(a,r)}$ と $${second}$`;
  const prompt=subject+"の位置関係と共有点の個数を答えなさい。"+(guided?"途中式も書きなさい。":"");
  const hint=d?"二つの半径の和と差の絶対値は、それぞれどの接し方に対応しますか。":
    "二つの中心はどこですか。半径はどうなっていますか。";
  const steps:Step[]=[];
  const drawing={kind:"circles" as const,task:{a,b,r,s}};
  const answer=cases[which];
  if(!d){
    const change=scale?m`二つ目の式を $${scale}$ で割ると $${equation(b,s)}$ です。`:"";
    steps.push({title:"中心と半径",text:change+m`中心はどちらも $C(${a},0)$ です。`+
      (r===s?m`半径もともに $${r}$ です。`:m`半径は $${r}$ と $${s}$ で異なります。`)});
    steps.push({title:r===s?"円周が重なる場合":"同心の二円",
      text:r===s?"どの向きでも半径の先端が重なるので、円周全体が一致します。共有点は無数にあります。":"同じ中心からどの向きに半径を引いても、先端は重なりません。共有点はありません。",drawing});
    return {prompt,hint,answer,steps};
  }
  if(!distancesGiven){
    const x=a<0?"("+a+")":String(a);
    steps.push({title:"中心間の距離",text:m`中心は $A(${a},0)$ と $B(${b},0)$、半径は $${r}$ と $${s}$ です。中心の高さが等しいので、横の差の絶対値を求めます。`,
      tex:m`d=|${b}-${x}|=${d}`});
  }
  const upper=r+s,lower=Math.abs(r-s);
  const comparison={
    outside:m`d=${d}=${r}+${s}`,within:m`d=${d}=|${r}-${s}|`,
    apart:m`d=${d}>${r}+${s}=${upper}`,inside:m`d=${d}<|${r}-${s}|=${lower}`,
    cross:m`|${r}-${s}|<${d}<${r}+${s}`,same:"",concentric:""
  }[which];
  const summary=which==="cross"?"中心を結ぶ直線の両側で交わり、共有点は $2$ 個です。":
    which==="apart"?"半径を向かい合わせても届きません。"+answer:
    which==="inside"?"小さい円のいちばん遠い点も内側です。共有点はありません。":
    which==="outside"?"二つの半径は向かい合い、中心の間で先端が重なります。"+answer:
    "同じ向きに伸ばした二つの半径の先端が重なります。"+answer;
  if(which==="cross")steps.push({title:"三角形を作れる条件",text:m`半径の差の絶対値は $${lower}$、和は $${upper}$ です。$d$ がその間にあるので、三辺が $${r},${s},${d}$ の三角形を作れます。`,tex:comparison});
  steps.push({title:which==="cross"?"二つの三角形":"半径と距離",text:summary,
    ...(which==="cross"?{}:{tex:comparison}),drawing});
  return {prompt,hint,answer,steps};
}

export function pairQuestion({pair,...meta}:PairQuestion):Exercise{
  const {hint,...body}=solve(pair,meta.stage==="guided");
  return {...meta,...body,hints:[hint],kind:"paper",answerInSteps:true};
}
export function pairSample({pair,...meta}:PairSample):Example{
  const {prompt,steps}=solve(pair);
  return {...meta,prompt,steps};
}
export function pairReview(pair:Given):ReviewAlternate{
  return {...solve(pair),kind:"paper"};
}
