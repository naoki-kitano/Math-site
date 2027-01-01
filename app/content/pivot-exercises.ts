import {tangentData,type CircleTangent} from "../lib/circle-tangents";
import {fraction} from "../lib/exact-tex";
import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";

type Given=CircleTangent & {setup?:boolean;perpendicular?:boolean};
export type PivotQuestion=Pick<Exercise,"id"|"lesson"|"family"|"stage"|"repair">&{pivot:Given};
export type PivotSample=Pick<Example,"title"|"id"|"guidedIds">&{pivot:Given};
const m=String.raw;
const plus=(v:number)=>v?(v>0?"+":"")+v:"";
const delta=(x:string,v:number)=>x+plus(-v);
const bracket=(x:string,b:number)=>b?"("+delta(x,b)+")":x;
const coefficient=(n:number)=>n===1?"":n===-1?"-":String(n);
const lhs=(a:number,x:string,b:number,y:string)=>coefficient(a)+x+(b>0?"+":"")+coefficient(b)+y;
const signed=(v:number)=>v<0?"("+v+")":String(v);
const picture=(task:CircleTangent)=>({kind:"pivot" as const,task});
const distance=(term:string,r:number)=>m`\dfrac{${term}}{\sqrt{m^2+1}}=${r}`;

function atPoint(task:Given,eq:string){
  const {center:[x,y],point:[u,v],perpendicular:given}=task;
  const {a,b}=tangentData(task);
  const prompt=m`円 $${eq}$ 上の点 $T(${u},${v})$ における接線を求めなさい。`+
    (given?"半径に垂直であることを使い、途中式も書きなさい。":"");
  const hint="中心から接点に向かう半径と、接線の向きはどういう関係ですか。";
  const center=m`中心は $C(${x},${y})$ です。`;
  if(!a||!b){
    const answer=a?"x="+u:"y="+v;
    const reason=a?"半径 $CT$ は横向きです。接線は縦向きなので、$x$ 座標は接点と同じです。":
      "半径 $CT$ は縦向きです。接線は横向きなので、$y$ 座標は接点と同じです。";
    return {prompt,hint,steps:[{title:"半径に垂直な直線",text:center+reason,tex:answer,drawing:picture(task)}],answer:"$"+answer+"$。"};
  }
  const normal=lhs(a,bracket("x",u),b,bracket("y",v))+"=0";
  const answer=lhs(a,"x",b,"y")+"="+(a*u+b*v);
  const steps:Step[]=[
    {title:"半径の向き",text:center+m`$C$ から $T$ への横、縦の変化は $(${u}-${signed(x)},${v}-${signed(y)})=(${a},${b})$ です。`},
    {title:"接点を通る垂線",text:m`半径の傾きは $${fraction(b,a)}$。垂直な接線の傾きは $${fraction(-a,b)}$ です。`,
      tex:m`${delta("y",v)}=${fraction(-a,b)}${bracket("x",u)}`},
    {title:"接線の式",text:m`分母を払って整理すると $${normal}$。かっこを開きます。`,
      tex:answer,drawing:picture(task)}
  ];
  return {prompt,hint,steps,answer:"$"+answer+"$。"};
}

// Here P lies on the vertical through a point of tangency. Use a
// different normal form to recover the other tangent, not a second slope.
function oneVertical(task:Given,eq:string){
  const {center:[x,y],point:[u,v],radius:r}=task;
  if(x||y||r!==1||v<2)throw Error("Expected a unit circle and P=(±1,b) with b≥2");
  const prompt=m`円 $${eq}$ に、点 $P(${u},${v})$ から引ける接線をすべて求めなさい。`;
  const hint="傾きを使って直線を表すと、どの向きの直線が抜けますか。";
  const point=m`${delta("y",v)}=m${bracket("x",u)}`;
  const slope=fraction((v*v-1)*u,2*v);
  const answer=m`y=${slope}x+${fraction(v*v+1,2*v)}`;
  const k=v+(u>0?"-":"+")+"m";
  const steps:Step[]=[
    {title:"縦の直線",text:m`$P$ を通る縦の直線は $x=${u}$。原点からの距離が半径 $1$ と等しいので、これが一本目です。`},
    {title:"傾きのある直線",text:m`$${point}$ とおきます。接する条件は、原点からの距離が $1$ になることです。`,
      tex:distance("|"+k+"|",1)},
    {title:"もう一つの傾き",text:m`両辺が $0$ 以上なので二乗できます。展開すると $m^2$ が消え、$${2*u*v}m=${v*v-1}$ です。`,
      tex:m`(${k})^2=m^2+1\ \Rightarrow\ m=${slope}`},
    {title:"二本の接線",text:m`$m=${slope}$ を $${point}$ に戻し、縦の直線と合わせます。`,
      tex:m`x=${u},\quad ${answer}`,drawing:picture(task)}
  ];
  return {prompt,hint,steps,answer:m`$x=${u}$ と $${answer}$。`};
}

function outside(task:Given,eq:string,guided:boolean){
  const {point:[u,v],radius:r,setup}=task;
  const {a,b,vertical}=tangentData(task);
  if(vertical&&!setup)return oneVertical(task,eq);
  if(b!==0)throw Error("Expected P and C at the same height");
  const n=Math.abs(a);
  const prompt=setup?
    m`点 $P(${u},${v})$ を通る縦線以外の直線を傾き $m$ で表し、円 $${eq}$ に接するための距離の等式を書きなさい。`:
    m`円 $${eq}$ に、点 $P(${u},${v})$ から引ける接線をすべて求めなさい。`+(guided?"途中式も書きなさい。":"");
  const hint=setup?"直線の式を左辺にまとめ、中心からの距離を求めます。":
    "接するとき、中心から直線までの距離は半径とどんな関係にありますか。";
  const line=delta("y",v)+"=m"+bracket("x",u);
  const condition=distance(n+"|m|",r);
  const convert=m`mx-y${u?(u>0?"-":"+")+coefficient(Math.abs(u))+"m":""}${plus(v)}=0`;
  const steps:Step[]=[
    {title:"点を通る直線",text:m`縦の直線以外は $${line}$ と書けます。距離を求めるため、左辺にまとめます。`,tex:convert},
    {title:"接する条件",text:m`中心 $C(${task.center})$ を左辺に代入すると $${coefficient(-a)}m$。中心からの距離を半径 $${r}$ と等しくします。`,
      tex:condition}
  ];
  if(setup)return {prompt,hint,steps,answer:m`$${line}$、$${condition}$。`};
  const d=n*n-r*r;
  const rate=fraction(r,Math.sqrt(d));
  const answer=delta("y",v)+m`=\pm${rate}${bracket("x",u)}`;
  steps.push(
    {title:"二つの傾き",text:m`両辺は $0$ 以上なので二乗できます。$${n*n}m^2=${r*r}(m^2+1)$ を整理します。`,
      tex:m`${d}m^2=${r*r}\ \Rightarrow\ m=\pm${rate}`},
    {title:"縦の直線も調べる",text:m`$x=${u}$ は中心からの距離が $${n}>${r}$ で接しません。接線は次の二本です。`,
      tex:answer,drawing:picture(task)}
  );
  return {prompt,hint,steps,answer:m`$${answer}$ の二本。`};
}

function solve(task:Given,guided=false){
  const {center:[x,y],radius:r}=task;
  const eq=bracket("x",x)+"^2+"+bracket("y",y)+"^2="+r*r;
  return tangentData(task).external?outside(task,eq,guided):atPoint(task,eq);
}
export function pivotQuestion({pivot,...meta}:PivotQuestion):Exercise{
  const {hint,...body}=solve(pivot,meta.stage==="guided");
  return {...meta,...body,kind:"paper",hints:[hint],answerInSteps:true};
}
export function pivotSample({pivot,...meta}:PivotSample):Example{
  const {prompt,steps}=solve(pivot);
  return {...meta,prompt,steps};
}
export function pivotReview(pivot:Given):ReviewAlternate{
  return {...solve(pivot),kind:"paper"};
}
