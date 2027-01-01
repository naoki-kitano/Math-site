import {hypotenuseQuestion} from "./right-triangle-questions";
import type {Example,Exercise,Step} from "./lessons";
import {displacement,type Endpoints} from "../lib/point-gap";
import {root} from "../lib/exact-tex";

export type DistanceQuestion=Pick<Exercise,"id"|"stage"|"family"|"lesson"|"repair">&{distance:Endpoints};
const signed=(n:number)=>n<0?"("+n+")":String(n);
const subtract=(from:number,to:number)=>to+"-"+signed(from);
const m=String.raw;

function work(task:Endpoints,guided:boolean){
  const {a,b}=task;
  const {dx,dy,squared,axis}=displacement(task);
  const length=root(squared),radical=m`\sqrt{${squared}}`;
  const prompt=`二点 $A(${a}),B(${b})$ の距離を求めなさい。`+
    (guided?"横と縦の変化を二乗して足す方針で、途中式も書きなさい。":"");
  const drawing={kind:"displacement",task} as const;
  const steps:Step[]=axis?[
    {title:dx===0?"縦だけを見る":"横だけを見る",
     text:dx===0?"横の座標が同じなので、縦の変化の絶対値が距離です。":"縦の座標が同じなので、横の変化の絶対値が距離です。",
     tex:m`AB=\left|${dx===0?subtract(a[1],b[1]):subtract(a[0],b[0])}\right|=${length}`,
     drawing:{...drawing,workingTex:m`\Delta ${dx===0?"y":"x"}=${dx===0?subtract(a[1],b[1]):subtract(a[0],b[0])}=${dx||dy}`}}
  ]:[
    {title:"変化の向きをそろえる",
     text:"横も縦も $B$ の座標から $A$ の座標を引きます。",
     tex:m`\begin{aligned}\Delta x&=${subtract(a[0],b[0])}=${dx}\\\Delta y&=${subtract(a[1],b[1])}=${dy}\end{aligned}`,drawing},
    {title:"直角をはさむ二辺",
     text:(dx<0||dy<0?"負の変化も、二乗すればその絶対値の二乗と一致します。":"")+"三平方の定理で斜辺の二乗を求めます。",
     tex:`AB^2=${signed(dx)}^2+${signed(dy)}^2=${squared}`},
    {title:"距離に戻す",text:"二点が異なるので、正の平方根を取ります。",
     tex:"AB="+radical+(length===radical?"":"="+length)}
  ];
  return {prompt,steps,length,axis,dx,dy};
}

export function distanceExample({distance,...entry}:Pick<Example,"title"|"id"|"guidedIds">&{distance:Endpoints}):Example{
  const {prompt,steps}=work(distance,false);
  return {...entry,prompt,steps};
}

export function distanceQuestion({distance,...entry}:DistanceQuestion):Exercise{
  const {prompt,steps,length,axis,dx,dy}=work(distance,entry.stage==="guided");
  const hints=axis?["横と縦のうち、どちらが変わっていますか。"]:
    ["横も縦も、終点の座標から始点の座標を引きます。","横、縦の長さと求める距離のうち、直角三角形の斜辺はどれですか。"];
  // Do not pre-solve the same right triangle while the learner is deciding
  // how to convert the signed coordinate changes to lengths.
  const x=Math.abs(dx),y=Math.abs(dy);
  const reserveDuringRepair=axis?undefined:[...new Set([hypotenuseQuestion(x,y),hypotenuseQuestion(y,x)])];
  return {...entry,kind:"paper",prompt,hints,steps,...(reserveDuringRepair&&{reserveDuringRepair}),answer:"$"+length+"$。",answerInSteps:true};
}
