import type {Exercise,Example,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
import {isAcute,pointFromParts,poleAngles,quadrant,specialPoint,triangle,type UnitTask} from "../lib/trig-point";
import {piRatio} from "../lib/radians";
type Question=Pick<Exercise,"id"|"lesson"|"family"|"stage"|"repair">&{unit:UnitTask};
type Sample=Pick<Example,"id"|"title"|"guidedIds">&{unit:UnitTask};
const m=String.raw;
const sign=(s:string)=>s==="-"?"負":"正";
const drawing=(task:UnitTask)=>{
  const pairs=task.kind==="signs"||task.kind==="given"&&task.ask!=="tan"||task.kind==="poles"||
    task.kind==="special"&&!isAcute(task.degrees);
  return {kind:"unit" as const,task,...(pairs?{workingTex:""}:{})};
};
function read(task:Extract<UnitTask,{kind:"given"|"special"}>){
  const {s,c,tan}=task.kind==="given"?pointFromParts(task.point):specialPoint(task.degrees);
  const ask=task.kind==="given"?task.ask:"all";
  const origin=task.kind==="given"?m`角 $\theta$ に対応する単位円上の点は $P\left(${c},${s}\right)$ です。`:
    m`$\theta=${piRatio(task.degrees)}$ のとき、`;
  const prompt=origin+(ask==="cos"?"余弦を求めなさい。":ask==="tan"?"座標の商から正接を求めなさい。":"正弦・余弦・正接を求めなさい。");
  const steps:Step[]=[];
  const values=m`\cos\theta=${c},\quad\sin\theta=${s}`;
  let hint="単位円上の点を二つの軸に投影すると、どの値が分かりますか。";
  if(task.kind==="given"){
    if(ask==="cos")return {prompt,steps:[{title:"横の座標を読む",
      text:m`単位円では $P$ の $x$ 座標が余弦です。`,tex:m`\cos\theta=${c}`,drawing:drawing(task)}],
      hint:"余弦は横と縦のどちらの座標に対応しますか。",answer:m`$${c}$。`};
    if(ask==="tan")hint=m`原点から $P$ までの傾きを考えます。どちらの座標で割りますか。`;
    else steps.push({title:"座標を読む",text:m`$P$ の横が余弦、縦が正弦です。`,tex:values,drawing:drawing(task)});
  }else{
    const d=task.degrees;
    if(isAcute(d)){
      hint=d===45?"直角二等辺三角形の斜辺を半径に合わせます。辺を何倍しますか。":
        "正三角形を高さで二つに分けます。短い辺は斜辺の何倍ですか。";
      const {u,v,w}=triangle(d);
      const shape=d===45?m`正方形を対角線で分けると、斜辺は一辺の $\sqrt{2}$ 倍です。`:
        m`正三角形を高さで二等分します。$${piRatio(d)}$ の${d===30?"向かい":"隣"}が短い辺です。`;
      steps.push({title:"斜辺を半径に合わせる",text:shape+m`斜辺を $1$ にするため、三辺を $${w}$ で割ります。`,
        tex:d===45?m`\cos\theta=\sin\theta=\frac{1}{\sqrt{2}}=${c}`:
          m`\cos\theta=\frac{${u}}{${w}},\quad\sin\theta=\frac{${v}}{${w}}`,drawing:drawing(task)});
    }else{
      hint=d<0?"負の角は時計回りです。右端からどこまで進みますか。":
        d===0?"角を測り始める点はどこですか。":d===360?m`半回転が $\pi$ です。$2\pi$ はどの点まで進みますか。`:
        "一周のどこまで進みますか。終わりの点の座標を読みます。";
      const turn=d===0?"回転する前の点は右端":d===90?m`一周の $\frac14$ で上端`:
        d===360?"反時計回りに一周して右端":d===180?"半回転で左端":
        d===-270?m`時計回りに一周の $\frac34$ で上端`:m`一周の $\frac34$ で下端`;
      steps.push({title:"軸上の点を読む",text:turn+m` $P(${c},${s})$ です。`,tex:values,drawing:drawing(task)});
    }
  }
  const last=ask==="tan"?{drawing:drawing(task)}:{};
  if(tan===null){
    steps.push({title:"分母を確かめる",text:m`$\tan\theta$ は縦を横で割った値です。横が $0$ なので、正接は定義されません。`,...last});
  }else{
    const div=(n:string)=>n.startsWith("-")?m`\left(${n}\right)`:n;
    steps.push({title:"縦を横で割る",text:m`横の座標が $0$ でないので、直線 $OP$ の傾きが正接です。`,
      tex:m`\tan\theta=${s}\div ${div(c)}=${tan}`,...last});
  }
  const answer=ask==="tan"?m`$${tan}$。`:m`正弦 $${s}$、余弦 $${c}$、正接`+(tan===null?"は定義されません。":m` $${tan}$。`);
  return {prompt,hint,steps,answer};
}
function unitBody(task:UnitTask){
  if(task.kind==="poles"){
    const range=task.symmetric?m`-\pi\le\theta<\pi`:m`0\le\theta<2\pi`;
    const angles=poleAngles(task.symmetric).map(n=>piRatio(n)).join(m`,\ `);
    const steps:Step[]=[{title:"分母が0になる点",text:m`$\tan\theta$ は $y$ を $x$ で割った値です。$x=0$ になるのは単位円の上端と下端です。`+
      (task.symmetric?"下端には時計回りで進みます。":"下端には反時計回りで進みます。"),tex:m`\theta=${angles}`,drawing:drawing(task)}];
    return {prompt:m`$${range}$ で、$\tan\theta$ が定義されない角をすべて求めなさい。`,
      hint:"正接を座標の商で表すと、どの座標に制限がありますか。",answer:m`$\theta=${angles}$。`,steps};
  }
  if(task.kind==="signs"){
    const {s,c,tan,range,left,below}=quadrant(task.quadrant);
    const step={title:"座標と商の符号",text:m`第${task.quadrant}象限なので、点は原点の`+
      (left?"左":"右")+(below?"下":"上")+"にあります。"+(c===s?"縦と横が同符号なので、正接は正です。":"縦と横が異符号なので、正接は負です。"),
      tex:m`\sin\theta${s==="+"?">":"<"}0,\ \cos\theta${c==="+"?">":"<"}0,\ \tan\theta${tan==="+"?">":"<"}0`,drawing:drawing(task)};
    return {prompt:m`$${range}$ のとき、正弦・余弦・正接の符号を答えなさい。`,
      hint:"単位円上の点は原点から見てどの方向にありますか。",answer:m`正弦は${sign(s)}、余弦は${sign(c)}、正接は${sign(tan)}。`,steps:[step]};
  }
  return read(task);
}
export function unitQuestion({unit,...meta}:Question):Exercise{
  const {hint,...body}=unitBody(unit);
  return {...meta,...body,kind:"paper",hints:[hint],answerInSteps:true};
}
export function unitSample({unit,...meta}:Sample):Example{
  const {prompt,steps}=unitBody(unit);
  return {...meta,prompt,steps};
}
export function unitReview(task:UnitTask):ReviewAlternate{
  return {...unitBody(task),kind:"paper"};
}
