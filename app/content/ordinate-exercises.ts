import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
import {functionName,heightData,type Ordinate} from "../lib/ordinate";

const m=String.raw;
const drawing=(task:Ordinate)=>({kind:"point-read" as const,task});
const value=(x:number)=>x<0?`(${x})`:String(x);
const point=(x:number,y:number|string)=>`$(${x},${y})$`;
const sign=(v:number)=>v===0?"":(v<0?"":"+")+v;

// Keep the axes fixed. Only the proposed point changes.
export const coordinateReading=[4,5].map(y=>{
  const task={mode:"compare",x:2,y,intercept:1,...(y===5?{fromY:4}:{})} as const;
  const {x,h}=heightData(task);
  return {
    drawing:drawing(task),
    text:y===h
      ? m`$${functionName(task)}$ で横座標を $${x}$ に保ち、点を ${point(x,h)} に移します。高さが一致し、グラフに重なります。`
      : m`$${functionName(task)}$ で $x=${x}$ なら、高さは $${x}^2+1=${h}$。点 ${point(x,y)} はグラフより $${h-y}$ だけ下です。`,
  };
});

export function readGraph(task:Ordinate):Extract<ReviewAlternate,{steps:Step[]}>{
  const {x,y,h,slope,intercept}=heightData(task);
  const graph=functionName(task);
  if(task.mode==="level"){
    const pair=point(x,h)+" と "+point(-x,h);
    return {
      kind:"choice",correct:2,options:[point(x,h)+" だけ", point(h,x)+" と "+point(h,-x),pair],
      prompt:m`$y=x^2$ 上で、$y$ 座標が $${h}$ の点をすべて挙げたものはどれですか。`,
      hint:"同じ高さに、放物線上の点はいくつありますか。",
      steps:[
        {title:"高さを固定する",text:m`$y=${h}$ の水平線は、放物線の左右で交わります。`,drawing:drawing(task)},
        {title:"両方の交点を取る",text:m`$x^2=${h}$ を満たすのは $x=\pm${x}$。求める点は ${pair} です。`},
      ],answer:pair,
    };
  }
  if(task.mode==="intercept"){
    return {
      kind:"number",correct:intercept,prompt:m`直線 $y=${slope}x+c$ が点 ${point(x,y)} を通るとき、定数 $c$ を求めなさい。`,
      hint:"傾きを変えずに直線を上下に動かすと、式のどこが変わりますか。",
      steps:[
        {title:"直線を点に合わせる",text:m`$x=${x}$ のときの高さが $${y}$ になるように、切片 $c$ を変えます。`,drawing:drawing(task)},
        {title:"高さの差が切片",text:m`$y=${slope}x$ では高さが $${task.slope*x}$。$${y}$ からこの値を引きます。`,
          tex:m`c=${y}-${task.slope*x}=${intercept}`},
      ],answer:m`$${intercept}$`,
    };
  }
  const f=slope?m`${slope}\cdot ${value(x)}${sign(intercept)}`:m`${value(x)}^2${sign(intercept)}`;
  if(task.mode==="compare"){
    const yes=h===y;
    const start=m`点 ${point(x,y)} は $${graph}$ 上にありますか。`;
    const steps:Step[]=[{
      title:"同じ横の座標で比べる",
      text:m`$x=${x}$ でのグラフの高さと、丸で囲んだ点の高さを比べます。`,
      drawing:drawing(task),
    },{
      title:"式が決める高さ",
      text:yes?m`$${f}=${h}$。点の $y$ 座標と一致するので、グラフ上にあります。`:
        m`$${f}=${h}$。点の $y$ 座標 $${y}$ とは違うので、グラフ上にありません。`,
    }];
    if(task.askValue)return {
      kind:"number",correct:h,
      prompt:m`点 ${point(x,y)} が $${graph}$ 上にあるか調べます。右辺に $x=${x}$ を入れた値は？`,
      hint:"横の座標を使って、式が決める高さを求めます。",steps,answer:m`$${h}$`,
    };
    return {
      kind:"choice",options:["ある","ない"],correct:yes?0:1,prompt:start,
      hint:"点の横の座標を入れて計算したら、何と比べますか。",steps,answer:yes?"あります。":"ありません。",
    };
  }
  return {
    kind:"number",correct:h,prompt:m`点 ${point(x,"b")} が $${graph}$ 上にあるとき、$b$ を求めなさい。`,
    hint:"式に入れられる座標はどちらですか。",
    steps:[
      {title:"横の座標から高さを読む",text:m`$x=${x}$ のところでグラフに当たる高さが $b$ です。`,drawing:drawing(task)},
      {title:"式で高さを求める",text:slope||x>0?m`横の座標を $x$ に入れると、$b$ が決まります。`:
        m`負の数は括弧で囲み、符号も含めて二乗します。`,tex:m`b=${f}=${h}`},
    ],answer:m`$${h}$`,
  };
}
export function ordinateExample(title:string,task:Ordinate):Example{
  const {prompt,steps}=readGraph(task);
  return {title,prompt,steps};
}
export function ordinateQuestion(id:string,stage:Exercise["stage"],family:string,repair:string,task:Ordinate):Exercise{
  const {hint,...entry}=readGraph(task);
  return {id,lesson:"points",stage,family,repair,...entry,hints:[hint],answerInSteps:true};
}
