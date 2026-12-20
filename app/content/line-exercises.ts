import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
import {displacement,slopeRule,type Endpoints} from "../lib/point-gap";
import {fraction} from "../lib/exact-tex";
import {fixedEquations,type FixedLine} from "../lib/fixed-line";

type Meta=Pick<Exercise,"id"|"lesson"|"family"|"stage"|"repair">;
export type LineData={mode:"slope"|"equation";points:Endpoints}|{mode:"fixed";fixed:FixedLine};
export type LineQuestion=Meta&{line:LineData};
const m=String.raw;
const signed=(x:number)=>x<0?"("+x+")":String(x);
const minus=(symbol:string,n:number)=>symbol+(n<0?"+"+-n:n>0?"-"+n:"");

function twoPoints({mode,points}:Exclude<LineData,{mode:"fixed"}>,guided:boolean){
  const {a,b}=points,{dx,dy}=displacement(points);
  const slopeOnly=mode==="slope";
  if(dx===0&&slopeOnly)throw Error("Slope undefined");
  const prompt=m`二点 $A(${a}),B(${b})$ を通る直線の${slopeOnly?"傾き":"式"}を求めなさい。`+
    (guided?"途中式も書きなさい。":"");
  const hint=slopeOnly?"同じ点から出発して、横と縦の変化を求めます。":
    "二点を比べ、横の座標が変わるかを先に見ます。";
  const labels=m`\Delta x=${b[0]}-${signed(a[0])}=${dx},\quad\Delta y=${b[1]}-${signed(a[1])}=${dy}`;
  const drawing={kind:"slope" as const,task:points,workingTex:""};
  if(!dx){
    const equation="x="+a[0];
    return {prompt,hint,answer:"$"+equation+"$。",steps:[{
      title:"一定の座標を読む",text:"横の変化が $0$ なので、傾きは定義できません。縦の直線では $x$ が一定です。",
      tex:m`\Delta x=${b[0]}-${signed(a[0])}=0,\quad ${equation}`,drawing
    }]};
  }
  const slope=fraction(dy,dx);
  const result=slopeRule(dx,dy);
  const steps:Step[]=[{
    title:"変化の割合",text:"$A$ から $B$ へ、縦の変化を横の変化で割ります。",
    tex:m`\begin{gathered}${labels.replace(",\\quad","\\\\")}\\${result}\end{gathered}`,drawing
  }];
  if(slopeOnly)return {prompt,hint,steps,answer:"$"+slope+"$。"};
  const deltaX=a[0]?"("+minus("x",a[0])+")":"x";
  const factor=slope==="1"?"":slope==="-1"?"-":slope;
  const equation=dy?minus("y",a[1])+"="+factor+deltaX:"y="+a[1];
  steps.push({
    title:dy?"点を通る条件":"一定の座標を読む",
    text:dy?m`直線上の点を $(x,y)$ とします。$A(${a})$ からの縦の変化は、横の変化の $${slope}$ 倍です。`:
      "傾きが $0$ なので、横に動いても $y$ は変わりません。点 $A$ の縦の座標を使います。",
    tex:equation,
  });
  return {prompt,hint,steps,answer:"$"+equation+"$。"};
}

function fixedLine(task:FixedLine,guided:boolean){
  const {point,normal}=task;
  const {vertical,horizontal,given}=fixedEquations(task);
  const both=!normal;
  const ask=both?"を通る縦と横の直線の式を求めなさい。":
    m`を通り、直線 $${given}$ に垂直な直線の式を求めなさい。`;
  const prompt=m`点 $P(${point})$ ${ask}`+(guided?"各直線上の点も文字で表しなさい。":"");
  const hint=both?"点を上下、左右に動かすと、どちらの座標が変わりませんか。":
    "もとの直線の向きと、直角に交わる向きを考えます。";
  const term=normal?.fixed==="x"?horizontal:vertical;
  const tex=both?m`\begin{aligned}(${point[0]},t)&:\quad ${vertical}\\(t,${point[1]})&:\quad ${horizontal}\end{aligned}`:term;
  const answer=both?m`縦の直線は $${vertical}$、横の直線は $${horizontal}$。`:"$"+term+"$。";
  const text=both?"縦の直線では $x$、横の直線では $y$ が一定です。動く座標を $t$ とします。":
    normal.fixed==="x"?m`$${given}$ は縦の直線です。これと直角に交わる横の直線では、$P$ の縦の座標が変わりません。`:
    m`$${given}$ は横の直線です。これと直角に交わる縦の直線では、$P$ の横の座標が変わりません。`;
  const steps:Step[]=[{title:"一定の座標",text,tex,drawing:{kind:"fixed",task,workingTex:""}}];
  return {prompt,hint,steps,answer};
}
function work(line:LineData,guided:boolean){
  return line.mode==="fixed"?fixedLine(line.fixed,guided):twoPoints(line,guided);
}
export function lineExample({line,...entry}:Pick<Example,"title"|"id"|"guidedIds">&{line:LineData}):Example{
  const {prompt,steps}:Pick<Example,"prompt"|"steps">=work(line,false);
  if(line.mode==="equation"){
    const {a,b}=line.points,{dx,dy}=displacement(line.points);
    if(dx&&dy&&a[0]){
      const slope=fraction(dy,dx),intercept=fraction(a[1]*dx-a[0]*dy,dx);
      const coefficient=slope==="1"?"":slope==="-1"?"-":slope;
      const tail=intercept==="0"?"":intercept.startsWith("-")?intercept:"+"+intercept;
      steps.push({title:"もう一方の点で確かめる",
        text:m`括弧を外して切片を求めます。$x=${b[0]}$ を入れると $y$ は $${b[1]}$ で、点 $B$ も通ります。`,
        tex:`y=${coefficient}x${tail}`});
    }
  }
  return {...entry,prompt,steps};
}

export function lineQuestion({line,...data}:LineQuestion):Exercise{
  const {hint,...question}=work(line,data.stage==="guided");
  return {...data,...question,kind:"paper",hints:[hint],answerInSteps:true};
}
export function lineReview(line:LineData):ReviewAlternate{
  return {...work(line,false),kind:"paper"};
}
