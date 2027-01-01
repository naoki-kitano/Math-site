import {circleRule,lineRule,regionPlot,type HalfPlane,type JointRegion,type Region} from "../lib/regions";
import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";

export type RegionQuestion=Pick<Exercise,"id"|"lesson"|"family"|"stage"|"repair">&{region:Region};
export type RegionSample=Pick<Example,"id"|"title"|"guidedIds">&{region:Region};
const m=String.raw;
function halfPlane(task:HalfPlane){
  const {op,sign,condition,side,fx}=lineRule(task);
  const {closed,intercept:b}=task;
  const edge=m`直線 $y=${fx}$`;
  const prompt=m`不等式 $${condition}$ の表す領域を図示し、境界を含むか答えなさい。`;
  const hint="横座標を一つ決めると、境界上の点と比べて、縦座標がどちらにある点を選びますか。";
  const stroke=closed?"実線":"破線",include=closed?"含む":"含まない";
  const steps:Step[]=[
    {title:"境界を調べる",text:m`等号にすると${edge}です。$${op}$ は等号を${include}ので、境界を${stroke}で描きます。`},
    {title:"同じ横座標で比べる",text:m`$x=0$ では $y${op}${b}$。例えば $P(0,${b+sign})$ は条件に合います。どの $x$ でも同様に、直線の${side}を塗ります。`,
     drawing:{kind:"region",task}},
  ];
  const answer=m`${edge}の${side}です。境界を${include}ので${stroke}で描きます。`;
  return {prompt,hint,steps,answer};
}
function circle(task:JointRegion){
  const {h,k,closed,cutClosed,outside}=task;
  const {condition,first,second,op,side}=circleRule(task);
  const prompt=m`連立不等式 $${condition}$ の表す領域を図示し、境界のどの部分を含むか答えなさい。`;
  const hint=outside?"中心からの距離を考えます。縦の境界上では、どこで距離の条件が変わりますか。":
    "円弧上、直径上、両端のそれぞれで、二つの条件を同時に満たすか考えます。";
  const arc=closed?(cutClosed?"円弧を含み":"円弧は両端を除いて含み"):"円弧を含まず";
  const conditionOnCut=outside?m`$y<${k-2}$ または $y>${k+2}$`:
     closed?m`$${k-2}\leqq y\leqq ${k+2}$`:m`$${k-2}<y<${k+2}$`;
  const straight=outside?m`直線 $x=${h}$ では${conditionOnCut}の部分を含みます。`:
    cutClosed?closed?"直径も両端まで含みます。":"直径は両端を除いて含みます。":"直径は含みません。";
  const half=outside?"外部":"内部";
  const interior=m`中心 $(${h},${k})$、半径 $2$ の円の${half}のうち、$x=${h}$ の${side}側`;
  if(outside&&(closed||!cutClosed))throw Error("The exterior exercises include the cut and exclude the circle");
  const ending=closed&&cutClosed?"両方の等号が使えるので、両端も含みます。":
    !closed?"円の不等式に等号がないので、両端は含みません。":"縦の境界を含まないため、両端も含みません。";
  const steps:Step[]=[
    {title:"円の内側か外側か",text:m`$${first}$ では、中心 $(${h},${k})$ からの距離を $d$ とすると $d${op}2$。円の${half}を塗り、円周は${closed?"実線":"破線"}で描きます。`},
    {title:"二つの条件の重なり",text:m`$${second}$ なので $x=${h}$ の${side}側を残します。`+
      (cutClosed?m`直線上でも円の条件が必要です。$x=${h}$ を代入すると${conditionOnCut}です。`:m`$x=${h}$ はこの条件を満たさないので、直径は破線です。`)},
    {title:"両端を含むか",text:m`円弧の両端 $(${h},${k-2}),(${h},${k+2})$ では $d=2$ かつ $x=${h}$。${ending}`,
      drawing:{kind:"region",task}},
  ];
  const answer=m`${interior}です。${arc}、${straight}`;
  return {prompt,hint,steps,answer};
}
function solve(task:Region){
  regionPlot(task);
  return task.kind==="half-plane"?halfPlane(task):circle(task);
}
export function regionQuestion({region,...meta}:RegionQuestion):Exercise{
  const {hint,...body}=solve(region);
  return {...meta,...body,hints:[hint],kind:"paper",answerInSteps:true};
}
export function regionSample({region,...meta}:RegionSample):Example{
  const {prompt,steps}=solve(region);
  return {...meta,prompt,steps};
}
export function regionReview(task:Region):ReviewAlternate{
  return {...solve(task),kind:"paper"};
}
