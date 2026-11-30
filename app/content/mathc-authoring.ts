import {workedText} from "./worked-text";
import {topic,chapterCheck,skill,type Bank,type Q,type Skill,m,q,f,range} from "./matha-authoring";
export {m,q,f,range,skill};
export type {Bank,Q,Skill};
export const nums=[3,1,2,4,5,6,7,8];
export const S=(id:string,title:string,why:string,qs:Q[])=>{
 if(qs.length<8)throw Error("Need sample and seven questions: "+id);
 return skill(id,title,why,qs[0],qs.slice(1));
};
// Use when the working already gives every part of the requested answer.
export function calculationSkill(id:string,title:string,why:string,questions:Q[]){
 const complete=questions.map((x,i)=>({
  ...x,answerInSteps:true,
  steps:[...(i===0?[{title:"",text:x.hint}]:[]),{title,text:x.working}]
 }));
 return S(id,title,why,complete);
}
const solution=(x:Q)=>x.answerInSteps?x.working:workedText(x.working,x.answer);
export const pair=(a:number,b:number)=>`(${a},${b})`;
export const triple=(a:number,b:number,c:number)=>`(${a},${b},${c})`;
export const complex=(a:number,b:number)=>a===0?(b===0?"0":b===1?"i":b===-1?"-i":`${b}i`):b===0?`${a}`:`${a}${b>0?"+":"-"}${Math.abs(b)===1?"":Math.abs(b)}i`;
export const root=(n:number)=>Number.isInteger(Math.sqrt(n))?String(Math.sqrt(n)):m`\sqrt{${n}}`;
export const pi=(n:number,d=1)=>n===0?"0":n===d?m`\pi`:n===-d?m`-\pi`:m`${f(n,d)}\pi`;
const subtract=(n:number)=>q(m`$${n}-(-2)$ を計算しなさい。`,m`$${n+2}$。`,"負の数を引くと、その反対の数を足します。",m`$${n}-(-2)=${n}+2=${n+2}$。`);
const square=(n:number)=>q(m`$(-${n})^2+2^2$ を計算しなさい。`,m`$${n*n+4}$。`,"負号も含めて二乗します。",m`$(-${n})^2=${n*n}$、$2^2=4$ なので和は $${n*n+4}$。`);
export const prep=[
 skill("prep-sign","負の数を引く","引く数の符号を反対にします。",subtract(3),[subtract(1),subtract(4),subtract(5)]),
 skill("prep-square","二乗を計算する","括弧全体に指数がかかります。",square(3),[square(1),square(4),square(5)])
];
export function C(chapter:string,slug:string,title:string,description:string,introduction:string[],rule:string,skills:Skill[],section:string,ready=prep):Bank{
 const b=topic(chapter,"mc-"+slug,title,description,introduction,rule,skills,ready,section);
 b.lesson.subject="数学C";
 for(const s of skills){
  const help=b.lesson.supplements.find(h=>h.id===s.id)!;
  const alternatives=s.id==="purpose"?[s.items[2],s.items[0],s.items[1]]:
   ["dimensions","argument-condition"].includes(s.id)?[s.items[2],s.items[1]]:[s.items[2]];
  help.text=workedText(s.why,s.sample.prompt,solution(s.sample));
  help.answer=solution(s.items[0]);
  help.additionalExamples=alternatives.map(x=>({title:x.prompt,text:solution(x)}));
  help.answerExerciseId=`${b.lesson.slug}-${s.id}-1-v1`;
 }
 return b;
}
const chapterDecisions:Record<string,[string,string]>={
 vectors:["求めたいのは点の位置、移動、角度のどれでしょう。","位置は基準点から、移動は始点から測ります。角度を求めるには二本のベクトルの長さと内積を使います。"],
 space:["空間内の点を、一つの出発点と三方向の移動で表します。","直線では一方向、平面では平行でない二方向に動けます。球面では中心からの距離が一定です。"],
 complex:["原点からの長さと向きが、計算でどう変わるかを追います。","差は移動、積は拡大と回転を表します。原点以外を中心に回すときは、先に中心を引きます。"],
 conics:["点が動く間、どの距離の関係が保たれるでしょう。","放物線では焦点と準線への距離が等しく、楕円では二焦点への距離の和、双曲線では差の絶対値が一定です。"],
 curves:["同じ方程式の上でも、変数の範囲によって点の通る部分が変わります。","媒介変数を消したら、その範囲で実際に通る点を確認します。極方程式では原点が含まれるかも調べます。"],
 representation:["比べたい量やつながりを、図のどの部分で表すかを決めます。","行列の積では、左の列と右の行が表す対象をそろえます。経路を数える場合は中継点がその対応を決めます。"]
};
export function finish(chapter:string,slug:string,banks:Bank[],sections:string[]){
 const selection:Record<string,number[]>={};
 // Include every independent-practice decision, not just the first two.
 for(const b of banks)for(const s of b.skills)selection[b.lesson.slug+"-"+s.id]=s.items.map((_,i)=>i+1).filter(i=>i>=2);
 const check=chapterCheck(chapter,"mc-"+slug+"-check",banks,sections,selection);check.lesson.subject="数学C";
 const [question,decision]=chapterDecisions[slug];
 check.lesson.introduction=[question];
 check.lesson.rule=decision;
 check.lesson.basicsTitle=banks[0].lesson.chapter+"の見方";
 return {lessons:[...banks.map(b=>b.lesson),check.lesson],exercises:[...banks.flatMap(b=>b.exercises),...check.exercises]};
}
