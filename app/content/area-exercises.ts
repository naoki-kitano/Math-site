import type {Example,Exercise,Step} from "./lessons";
import {areaBands,curveFormula,fractionText as frac,type AreaTask} from "../lib/area-gap";

const m=String.raw;
type Input={area:AreaTask;why:string};
type Piece=ReturnType<typeof areaBands>["pieces"][number];
export type AreaQuestion=Input&Pick<Exercise,"id"|"lesson"|"stage"|"family"|"repair"|"hints">;
type AreaExample={area:AreaTask&{why:string}}&Pick<Example,"title"|"id"|"guidedIds">;
const bound=(x:number)=>frac(2*x,2);
const bracket=(x:string)=>x.startsWith("-")?"("+x+")":x;
// Keep the upper curve's terms first. In particular x - 2x² stays in
// that order in the diagram, the integral and the antiderivative.
function ordered(p:Piece,integrated=false){
  const power=integrated?["x^3","x^2","x"]:["x^2","x",""];
  const order=[0,1,2].sort((i,j)=>Number(!!p.upper[j])-Number(!!p.upper[i]));
  let expression="";
  for(const i of order){
    const value=p.height[i];
    if(!value)continue;
    const coefficient=frac(Math.abs(value),integrated?3-i:1);
    expression+=(value<0?"-":expression?"+":"")+(coefficient==="1"&&power[i]?"":coefficient)+power[i];
  }
  return expression;
}

function integral(p:Piece){
  const h=ordered(p);
  const integrand=h.startsWith("-")||/[+-]/.test(h.slice(1))?"("+h+")":h;
  return m`\int_{${bound(p.from)}}^{${bound(p.to)}}${integrand}\,dx`;
}

function evaluation(p:Piece){
  const total=frac(p.amount);
  const expression=m`\left[${ordered(p,true)}\right]_{${bound(p.from)}}^{${bound(p.to)}}`;
  const difference=frac(p.atRight)+"-"+bracket(frac(p.atLeft));
  return m`\begin{aligned}&${expression}\\&=${difference}=${total}\end{aligned}`;
}

function solution({area,why}:Input){
  const {first,second,left,right,pieces,area:total}=areaBands(area);
  const other=area.second?"$y="+curveFormula(second)+"$":"$x$ 軸";
  const boundaries="$y="+curveFormula(first)+"$ と "+other;
  const prompt=area.interval
    ?m`$${bound(left)}\le x\le ${bound(right)}$ で、${boundaries}の間の面積を求めなさい。`
    :boundaries+"で囲まれる部分の面積を求めなさい。";
  const steps:Step[]=[{title:area.interval?"縦の長さを考える":"囲まれる範囲を決める",
    text:why,drawing:{kind:"gap",task:area,keepWithText:true}}];
  const split=pieces.length>1;
  if(!split){
    const p=pieces[0];
    if(!p.height[0]&&!p.height[1]){
      const width=frac((right-left)*2,2);
      steps.push({title:"高さが一定の面積",text:m`どこでも高さは $${p.height[2]}$。幅は $${bound(right)}-${bracket(bound(left))}=${width}$ です。`,
        tex:m`S=${integral(p)}=${p.height[2]}\times ${width}=${frac(total)}`});
    }else{
      steps.push({title:"縦の長さを積分する",
        text:m`上から下を引くと、高さは $${ordered(p)}$ です。`,tex:"S="+integral(p)});
      steps.push({title:"上端の値から下端の値を引く",text:"",tex:evaluation(p)});
    }
  }else{
    steps.push({title:"上下が入れ替わる点で分ける",text:"上と下が入れ替わると、引く順も逆になります。",
      tex:m`\begin{aligned}S&=${pieces.map(integral).join(m`\\&\quad+`)}\end{aligned}`});
    for(const [i,p] of pieces.entries()){
      steps.push({title:(pieces.length===2?(i?"右":"左"):["左","中央","右"][i])+"の面積",
        text:"",tex:evaluation(p)});
    }
    steps.push({title:"面積を足す",text:"",tex:"S="+pieces.map(p=>frac(p.amount)).join("+")+"="+frac(total)});
  }
  return {prompt,steps,answer:"$S="+frac(total)+"$。"};
}

export function areaReview(area:AreaTask,why:string){
  const hint=area.interval
    ? "上のグラフの値から下のグラフの値を引くと、高さはいくつですか。"
    : m`$x$ 軸との交点はどこですか。その間で上にあるのはどちらですか。`;
  return {kind:"paper" as const,hint,...solution({area,why})};
}

export function areaQuestion({area,why,...fields}:AreaQuestion):Exercise{
  return {...fields,kind:"paper",...solution({area,why}),answerInSteps:true};
}
export function areaExample({area:{why,...area},...fields}:AreaExample):Example{
  const {prompt,steps}=solution({area,why});
  // The worked example already names the decision. Keep the interval
  // headings for subsequent calculations without repeating the opening.
  steps[0].title="";
  return {...fields,prompt,steps};
}
