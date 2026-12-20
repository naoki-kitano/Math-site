import {distanceResult,ends,onAxis,type DistanceLocus,type MiddleLocus,type Locus} from "../lib/locus";
import {teal,amber} from "../lib/intersections";
import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";

export type LocusQuestion=Pick<Exercise,"id"|"lesson"|"family"|"stage"|"repair">&{locus:Locus};
export type LocusSample=Pick<Example,"id"|"title"|"guidedIds">&{locus:Locus};
const m=String.raw;
const plus=(v:number)=>v?(v>0?"+":"")+v:"";
const term=(k:number,x:string)=>(k===1?"":k===-1?"-":String(k))+x;
const square=(x:string,c:number)=>(c?"("+x+plus(-c)+")":x)+"^2";
const half=(n:number)=>n%2?(n<0?"-":"")+m`\frac{${Math.abs(n)}}{2}`:String(n/2);
const pair=(x:string,y:string)=>m`\left(${x},${y}\right)`;
const located=(task:DistanceLocus,v:number)=>"("+onAxis(task,v)+")";
function distances(task:DistanceLocus,guided:boolean){
  const {h,r}=distanceResult(task),{a,b,axis:x,ratio:k}=task;
  const y=x==="x"?"y":"x";
  const goal=k===1?"から等距離にある":m`に対して $PA=${k}PB$ を満たす`;
  const given=m`二点 $A${located(task,a)},B${located(task,b)}$`;
  const prompt=given+" "+goal+
    "点 $P(x,y)$ の軌跡を求め、その図形上の全点が条件を満たすことも示しなさい。"+
    (guided?"距離の等式を二乗し、平方完成する途中式も書きなさい。":"");
  const powers=(n:number)=>square(x,n)+"+"+y+"^2";
  const src=m`PA=${term(k,"PB")}`,squared=m`PA^2=${term(k*k,"PB^2")}`;
  const start=k===1?
    {title:"等距離を式にする",text:m`距離は $0$ 以上なので、$PA=PB$ は $PA^2=PB^2$ と同じ条件です。`,
     tex:m`${powers(a)}=${powers(b)}`}:
    {title:"長さの倍率も二乗する",text:m`$(${k}PB)^2=${k*k}PB^2$ です。$PB^2$ の全体に $${k*k}$ を掛けます。`,
     tex:m`${powers(a)}=${k*k}\{${powers(b)}\}`};
  const steps:Step[]=[start];
  const hint=k===1?m`二つの距離の二乗を比べます。どちらにも同じ形で現れる項はありますか。`:
    m`$PB$ の何倍かに注目し、右辺全体を二乗するとどうなりますか。`;
  const drawing={kind:"locus" as const,task};
  let answer:string;
  if(!r){
    const w=2*(b-a),line=x+"="+h;
    steps.push({title:"二乗の項が消える",text:m`両辺から同じ項を引くと、$${x}$ の一次方程式が残ります。`,
      tex:m`${term(w,x)}${plus(a*a-b*b)}=0\ \Rightarrow\ ${line}`});
    const distanceSquared=((a-b)/2)**2+"+"+y+"^2";
    steps.push({title:"直線のどの点でも",text:m`逆に $${line}$ なら、$${y}$ がどんな実数でも両方の距離の二乗は $${distanceSquared}$ です。よって $PA=PB$。軌跡は直線 $${line}$ 全体です。`,drawing});
    answer=m`直線 $${line}$。この直線上なら $PA^2=PB^2=${distanceSquared}$ で、距離は $0$ 以上なので等距離です。`;
  }else{
    const coefficient=h<0?"+"+term(-2*h,x):h>0?term(-2*h,x):"";
    const locus=m`${square(x,h)}+${y}^2=${r*r}`;
    steps.push({title:"二乗の項が残る",text:m`右辺から左辺を引き、$${k*k}-1=${k*k-1}$ で割ります。`,
      tex:m`${x}^2${coefficient}+${y}^2${plus(h*h-r*r)}=0`});
    steps.push({title:"平方完成",text:m`$${x}$ の係数の半分は $${-h}$。定数を右辺に移し、両辺に $${h*h}$ を加えます。`,
      tex:m`${locus}`});
    steps.push({title:"円のどの点でも",text:m`逆に、この円上なら式を戻して $${squared}$。両辺の非負の平方根を取ると $${src}$ です。軌跡は中心 $${located(task,h)}$、半径 $${r}$ の円全体です。`,drawing});
    answer=m`円 $${locus}$。円上なら $${squared}$ で、両辺の非負の平方根を取ると $${src}$ です。`;
  }
  return {prompt,hint,steps,answer};
}

export function midpointRule(task:MiddleLocus){
  ends(task);
  const {slope:a,intercept:b,lo,hi,exclude}=task;
  const op=(side:string)=>exclude===side?"<":m`\leqq `;
  const interval=(u:string,x:string,v:string)=>m`${u}${op("left")}${x}${op("right")}${v}`;
  const range=(x:string)=>interval(String(lo),x,String(hi));
  const limit=interval(half(lo),"x",half(hi));
  const line="y="+term(a,"x")+plus(b/2);
  return {range,limit,line,tex:m`${line},\quad ${limit}`};
}
function middle(task:MiddleLocus,guided:boolean){
  const {range,limit,line,tex}=midpointRule(task);
  const {slope:a,intercept:b,exclude}=task;
  const f=(t:string)=>term(a,t)+plus(b);
  const prompt=m`点 $Q$ が直線 $y=${f("x")}$ 上を $${range("x")}$ の範囲で動きます。原点 $O$ と $Q$ の中点 $P(x,y)$ の軌跡を求め、逆も確かめなさい。`+
    (guided?"途中式も書きなさい。":"");
  const hint="点 $Q$ の横座標を $t$ とします。中点では二つの座標とその範囲がどう変わりますか。";
  const where=pair(m`\dfrac t2`,a===2?"t"+plus(b/2):m`\dfrac{${f("t")}}{2}`);
  const tie=m`Q=${pair("2x",term(2*a,"x")+plus(b))}`;
  const steps:Step[]=[
    {title:"動く点を文字で表す",text:m`$Q$ の横座標を $t$ とすると $${range("t")}$。中点では横と縦をそれぞれ半分にします。`,
      tex:m`\begin{gathered}{\color{${amber}}{Q=(t,${f("t")})}}\\ {\color{${teal}}{P=${where}}}\end{gathered}`},
    {title:"端も対応させる",text:m`$x=\frac t2$ から $t=2x$。これを $P$ の縦座標と $t$ の範囲に入れます。`+
      (exclude?(exclude==="left"?"左":"右")+"端の等号はありません。":"両端とも含みます。"),
      tex},
    {title:"逆に点を選ぶ",text:m`求めた範囲から $P$ を選び、両座標を倍にすると $${tie}$。$${range("2x")}$ なので $Q$ は元の範囲にあり、$P$ は確かに $OQ$ の中点です。`,
      drawing:{kind:"locus",task}},
  ];
  const answer=m`$${line}$、$${limit}$。逆に $t=2x$ とすれば $${range("t")}$ で、$${tie}$ が対応します。`;
  return {prompt,hint,steps,answer};
}

function solve(task:Locus,guided=false){
  return task.kind==="middle"?middle(task,guided):distances(task,guided);
}
export function locusQuestion({locus,...meta}:LocusQuestion):Exercise{
  const {hint,...body}=solve(locus,meta.stage==="guided");
  return {...meta,...body,hints:[hint],kind:"paper",answerInSteps:true};
}
export function locusSample({locus,...meta}:LocusSample):Example{
  const {prompt,steps:source}=solve(locus);
  const steps=source.map(step=>step.drawing?{...step,title:""}:step);
  return {...meta,prompt,steps};
}
export function locusReview(task:DistanceLocus):ReviewAlternate{
  return {...solve(task,true),kind:"paper"};
}
