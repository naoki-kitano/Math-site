import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
import {fraction} from "../lib/exact-tex";
import {sectionPlan,type Division,type Section} from "../lib/segment-division";
import {displacement,type Pair} from "../lib/point-gap";

export type SectionQuestion=Pick<Exercise,"id"|"lesson"|"stage"|"family"|"repair">&{section:Section};
const math=String.raw;
const signed=(d:number)=>d<0?"("+d+")":String(d);
const showPair=(x:string,y:string)=>"("+x+","+y+")";
const lengthOf=(m:number,d:number)=>fraction(m,d).replace("\\frac","\\dfrac");

// The sign of the direction is separate from the ratio of the lengths.
// Arithmetic stays exact, even when the midpoint is half-integral.
function move(start:number,change:number,task:Division){
  const {p,ab}=sectionPlan(task);
  const end=fraction(start*ab+p*change,ab);
  if(change===0)return {end,work:String(start)};
  const magnitude=lengthOf(Math.abs(p),ab);
  const scale=magnitude==="1"?"":magnitude+"\\cdot ";
  return {end,work:start+(p<0?"-":"+")+scale+signed(change)+"="+end};
}
function midpoint(a:Pair,b:Pair){
  return showPair(fraction(a[0]+b[0],2),fraction(a[1]+b[1],2));
}

function split(task:Section):Step{
  const {ab,count,p}=sectionPlan(task);
  const {m,n,external}=task;
  const text=!external
    ?math`$P$ は $A,B$ の間です。$AB$ は $AP$ と $PB$ を合わせた $${count}=${ab}$ 区間分です。`
    :m>n
      ?math`$AP>PB$ なので、$P$ は $B$ の先です。$AP$ から $PB$ を引くと、$AB$ は $${count}=${ab}$ 区間分です。`
      :math`$AP<PB$ なので、$P$ は $A$ の外側です。$PB$ から $AP$ を引くと、$AB$ は $${count}=${ab}$ 区間分です。`;
  return {title:external?"重なる部分を引く":"二つの長さを足す",text,
    tex:math`\dfrac{AP}{AB}=${lengthOf(Math.abs(p),ab)}`,drawing:{kind:"section",task}};
}

function work(task:Section,guided:boolean){
  const {a,b,m,n,external}=task;
  const {p,ab}=sectionPlan(task);
  const ratio=math`$AP:PB=${m}:${n}$`;
  const mode=external?"外分":"内分";
  const steps=[split(task)];
  const hint=external?"$P$ に近いのはどちらの端ですか。外分点は近い方の端の外にあります。":
    "$A$ から $P$ を通って $B$ まで進むと、全部で何区間分ですか。";
  const extra=guided?(external?"点の並びと途中式も書きなさい。":"$A$ から進む割合と途中式も書きなさい。"):"";
  if(typeof a==="number"&&typeof b==="number"){
    if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||b<=a)throw Error("Expected a left endpoint and a right endpoint");
    const ask=external?"は、どちらの端の外側にあり、座標はいくつですか。":"の座標を求めなさい。";
    const prompt=math`数直線上の $A=${a},B=${b}$ を ${ratio} に${mode}する点 $P$ ${ask}`;
    const side=m>n?"$B$ の先":"$A$ の外側";
    const amount=fraction(m*(b-a),ab);
    const {end,work}=move(a,b-a,task);
    const answer=(external?side+"で、":"")+"$"+end+"$。";
    steps.push({title:"始点から測る",text:math`$AB=${b-a}$ なので $AP=${amount}$。$A$ から${p>0?"右":"左"}へ進みます。`,tex:"x_P="+work});
    return {prompt,hint,steps,answer};
  }
  if(typeof a==="number"||typeof b==="number")throw Error("Two endpoints required");
  const prompt=math`$A(${a}),B(${b})$ を ${ratio} に${mode}する点 $P$${external?"":" と中点 $M$"} を求めなさい。`+extra;
  const {dx,dy}=displacement({a,b});
  const x=move(a[0],dx,task),y=move(a[1],dy,task);
  const point="P="+showPair(x.end,y.end);
  const direction=p>0?"同じ向き":"逆向き";
  const factor=lengthOf(Math.abs(p),ab);
  const size=factor==="1"?"同じだけ":"$"+factor+"$ 倍だけ";
  const rows=["x_P&="+x.work,"y_P&="+y.work];
  if(external)rows.push("P&="+showPair(x.end,y.end));
  steps.push({
    title:"横と縦に同じ割合を使う",
    text:math`$A$ から $B$ への変化は横が $${dx}$、縦が $${dy}$。$A$ から${direction}に${size}進みます。`,
    tex:math`\begin{aligned}${rows.join("\\\\")}\end{aligned}`
  });
  const result=external?point:point+",\\quad M="+midpoint(a,b);
  if(!external){
    steps.push({title:"中点と比べる",text:"中点は全体の半分の位置なので、横と縦でそれぞれ両端の座標を平均します。",tex:result});
  }
  return {prompt,hint,steps,answer:"$"+result+"$。"};
}
export function sectionExample({section,...entry}:Pick<Example,"title"|"id"|"guidedIds">&{section:Section}):Example{
  const {prompt,steps}=work(section,false);
  return {...entry,prompt,steps};
}

export function sectionQuestion({section,...entry}:SectionQuestion):Exercise{
  const {hint,...body}=work(section,entry.stage==="guided");
  return {...entry,...body,hints:[hint],answerInSteps:true,kind:"paper"};
}
export function sectionReview(task:Section,guided=false):ReviewAlternate{
  return {...work(task,guided),kind:"paper"};
}
