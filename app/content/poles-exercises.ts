import type {Exercise,Example,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
import {piRatio} from "../lib/radians";
import {poleData,type Poles} from "../lib/pole-graph";
type Question=Pick<Exercise,"id"|"lesson"|"stage"|"family"|"repair">&{poles:Poles};
type Sample=Pick<Example,"id"|"title"|"guidedIds">&{poles:Poles};
const m=String.raw;
function solve(task:Poles){
  const {lo,hi,b,ask}=task;
  const {angle,expr,input,limits,poles,points,period,mid,odd}=poleData(task);
  const drawing={kind:"poles",task} as const;
  const steps:Step[]=[];
  const eq=m`$y=${expr}$`;
  if(ask==="branch"){
    const prompt=m`${eq} の $${limits}$ のグラフを、三点と漸近線を示してかきなさい。`;
    const hint="正接が $0$ になる角の両側で、余弦が $0$ になる角を探します。";
    const places=points.map(p=>m`$(${angle(p.k)},${p.value})$`).join("、");
    const sides=m`x=${angle(lo)},\ ${angle(hi)}`;
    steps.push({title:"高さが 0 になる点の両隣",text:m`$x=${angle(mid)}$ で正接は $0$ です。左右に $\dfrac{\pi}4$ ずつ離れると傾きは $-1$ と $1$。${places} を通ります。`});
    steps.push({title:"両端が漸近線",text:"角が増すと傾きも増します。両端で余弦が $0$ に近づき、左端では下へ、右端では上へ限りなく伸びます。",tex:sides,drawing});
    return {prompt,hint,steps,answer:places+" を通る増加曲線。漸近線は $"+sides+"$。"};
  }
  const alone=ask==="poles",where=ask==="domain"?"値が定まらない $x$":"縦の漸近線";
  const prompt=m`${eq} ${alone?"について、":"の周期と、"}$${limits}$ にある${where}をすべて求めなさい。`;
  const hint=m`正接を正弦と余弦の商で表すと、どの角で分母が $0$ になりますか。`;
  const width=b===.5?m`\dfrac{T}2`:b+"T";
  const angleList=poles.map(k=>piRatio(k*90)).join(",\\ ");
  const result="x="+poles.map(k=>angle(k)).join(",\\ ");
  const change=m`${input}=${angleList}`;
  const gap=m`周期 $${period}$`;
  if(!alone){
    steps.push({title:"半回転に必要な幅",text:m`正接は半回転で元の傾きに戻ります。$x$ が周期 $T$ だけ増えると、中の角は $\pi$ 増えます。`,
      tex:m`${width}=\pi\quad\Rightarrow\quad T=${period}`});
    const range=m`${piRatio(lo*90)}${task.open?"<":m`\le `}${input}<${piRatio(hi*90)}`;
    steps.push({title:"中の角の範囲",text:m`$x$ の範囲の両端も${b===.5?"半分に":m` $${b}$ 倍`}します。`,tex:range});
    steps.push({title:"余弦が 0 になる角",text:m`単位円の真上と真下では、正接の分母が $0$ になります。${odd(hi)&&odd(lo)&&task.open?"範囲の両端は含みません。":""}`,tex:change});
  }
  const why=alone?"余弦が $0$ に近づき、正弦が $1$ か $-1$ に近づくと、正接の絶対値は限りなく大きくなります。":
    b===.5?m`中の角を $2$ 倍して $x$ に戻します。`:m`中の角を $${b}$ で割って $x$ に戻します。`;
  const relation=ask==="domain"?"余弦が $0$ になる位置で正接のグラフは途切れます。":"分母だけが $0$ に近づくので、ここが縦の漸近線です。";
  steps.push({title:alone?"分母だけが 0 に近づく位置":"元の角に戻す",text:why+(alone?"":relation),tex:result,drawing});
  const answer=(alone?"":gap+"。")+(ask==="domain"?"値が定まらないのは":"漸近線は")+" $"+result+"$。";
  return {prompt,hint,steps,answer};
}
export function polesQuestion({poles,...meta}:Question):Exercise{
  const {hint,...fields}=solve(poles);
  return {...meta,...fields,hints:[hint],answerInSteps:true,kind:"paper"};
}
export function polesReview(task:Poles):ReviewAlternate{
  return {...solve(task),kind:"paper"};
}
export function polesSample({poles,...meta}:Sample):Example{
  const {prompt,steps:source}=solve(poles);
  const steps=source.map(step=>step.drawing?{...step,title:""}:step);
  return {...meta,prompt,steps};
}
