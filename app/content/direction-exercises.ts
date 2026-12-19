import {directions,type Direction} from "../lib/line-direction";
import {fraction} from "../lib/exact-tex";
import type {Pair} from "../lib/point-gap";
import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";

type Given=Direction & {point?:Pair;intercept?:number;standard?:boolean;product?:boolean};
export type DirectionQuestion=Pick<Exercise,"id"|"lesson"|"family"|"stage"|"repair">&{direction:Given};
const m=String.raw;
const add=(n:number)=>n?(n>0?"+":"")+n:"";
const coeff=(k:string)=>k==="1"?"":k==="-1"?"-":k;
const mul=(k:string)=>k.startsWith("-")?"\\left("+k+"\\right)":k;

function work(task:Given,guided:boolean){
  const {run,rise,turn,point,intercept,standard,product}=task;
  const {slope,dx,dy,result}=directions(task);
  if((point||standard)&&intercept===undefined||product&&(!turn||!point))
    throw Error("Missing original line for the requested construction");
  const original="y="+coeff(slope)+"x"+add(intercept??0);
  const condition=standard?coeff(String(-rise))+"x+"+coeff(String(run))+"y"+add(-(intercept??0)*run)+"=0":original;
  const given=intercept===undefined?m`傾きが $${slope}$ の直線`:m`直線 $${condition}$`;
  const how=turn?"垂直":"平行";
  const head=point?m`$(${point})$ を通り、`:"";
  const extra=product?"傾きの積と通る点を使いなさい。":guided?"途中式も書きなさい。":"";
  const prompt=head+given+"に"+how+"な直線の"+(point?"式":"傾き")+"は？"+extra;
  const steps:Step[]=[];
  if(standard)steps.push({title:"傾きを読み取る",text:"$y$ について解くと、$x$ の係数が傾きです。",tex:original});
  const hint=standard?"$y$ について解いてから、二直線の方向を考えます。":product?
    "はじめに、もとの直線の傾きと求める傾きを掛けた式を作ります。":turn?
    "横と縦の変化を、直角に回すとどうなりますか。":
    "横に同じだけ進むときの、縦の変化を比べます。";
  const text=turn?"横の変化は縦へ、縦の変化は符号を変えて横へ移ります。":
    "平行移動しても、横と縦の変化はどちらも同じです。";
  const tex=turn?m`\begin{gathered}(${run},${rise})\longrightarrow(${dx},${dy})\\m'=${result}\end{gathered}`:m`m'=m=${slope}`;
  if(product)steps.push({
    title:"傾きの積を使う",text:"二直線には傾きがあり、垂直なので積は $-1$ です。",
    tex:m`${mul(slope)}m'=-1,\quad m'=${result}`
  });
  else steps.push({title:turn?"左に直角に回す":"向きを保つ",text,tex,
    drawing:{kind:"direction",task:{run,rise,turn},workingTex:""}});
  if(!point)return {prompt,hint,steps,answer:"$"+result+"$。"};
  const [a,b]=point;
  if(intercept===undefined)throw Error("Expected an intercept");
  if(!turn&&a*rise+(intercept-b)*run===0)throw Error("A distinct parallel through the point does not exist");
  const mx=coeff(result);
  const baseX=a?"(x"+add(-a)+")":"x";
  const through="y"+add(-b)+"="+mx+baseX;
  const c=fraction(b*dx-dy*a,dx);
  const final="y="+mx+"x"+(c==="0"?"":(c.startsWith("-")?"":"+")+c);
  const conditionText=product?"":turn?m`傾きの積は $${mul(slope)}\cdot ${mul(result)}=-1$ です。`:
    m`切片は $${c}$ で、元の $${intercept}$ と異なります。`;
  const lines=[through,...(final===through?[]:[final])];
  steps.push({
    title:"点を通る条件",
    text:m`点 $(${a},${b})$ からの縦の変化は、横の変化の $${result}$ 倍です。`+conditionText,
    tex:lines.length===1?final:"\\begin{gathered}"+lines.join("\\\\")+"\\end{gathered}"
  });
  return {prompt,hint,steps,answer:"$"+final+"$。"};
}
export function directionExample({direction,...entry}:Pick<Example,"title"|"id"|"guidedIds">&{direction:Given}):Example{
  const {prompt,steps}=work(direction,false);
  const step=steps.find(s=>s.drawing?.kind==="direction");
  if(step&&direction.turn){
    const {run,rise}=direction;
    const {slope}=directions(direction);
    step.text=m`傾きは $${slope}$ なので、横に $${run}$、縦に $${rise}$ 進む向きを取ります。`+step.text;
  }
  return {...entry,prompt,steps};
}

export function directionQuestion({direction,...entry}:DirectionQuestion):Exercise{
  const {hint,...body}=work(direction,entry.stage==="guided");
  return {...entry,...body,hints:[hint],kind:"paper",answerInSteps:true};
}
export function directionReview(task:Given):ReviewAlternate{
  return {...work(task,false),kind:"paper"};
}
