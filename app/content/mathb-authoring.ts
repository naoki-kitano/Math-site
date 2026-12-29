import {mathBOpening} from "./mathb-opening";
import {worked} from "./mathb-worked";
import type {ProbabilityArea} from "./probability-area";
import {topic,chapterCheck,type Bank,type Q,type Skill,m,q,skill,f,range,comb} from "./matha-authoring";
export {m,q,f,range,comb};
export type {Q,Skill,Bank};
export const audit:{kind:string;args:number[];value:number}[]=[];
export function checked(kind:string,args:number[],value:number,prompt:string,answer:string,hint:string,working:string):Q{
 audit.push({kind,args,value});return q(prompt,answer,hint,working,value);
}
export function areaQuestion(area:ProbabilityArea,calculation:Q,conclusion:string){
 const task=worked(calculation,calculation.working,conclusion);
 task.steps![0].drawing={kind:"probability",task:area};
 return task;
}
export const S=(id:string,title:string,why:string,qs:Q[])=>{
 if(qs.length<8)throw Error("Need sample and practice "+id);
 return skill(id,title,why,qs[0],qs.slice(1));
};
const substitution=(n:number)=>q(m`$x=${n}$ のとき、$2x+1$ の値を求めなさい。`,m`$${2*n+1}$。`,"文字の場所に数を入れ、掛け算から計算します。",m`$2\times(${n})+1=${2*n+1}$。`);
const fraction=(n:number)=>q(m`$\frac{1}{${n}}+\frac{1}{${n}}$ を計算しなさい。`,m`$${f(2,n)}$。`,"分母が同じなら分子を足します。",m`$\frac{1+1}{${n}}=${f(2,n)}$。`);
export const algebraPrep=[
 skill("prep-substitute","代入を確かめる","文字の表す数を式に入れます。",substitution(3),[substitution(2),substitution(-1),substitution(4)]),
 skill("prep-fraction","分数の計算を確かめる","同じ大きさの部分を合わせます。",fraction(3),[fraction(4),fraction(5),fraction(6)])
];
export const B=(chapter:string,slug:string,title:string,description:string,intro:string[],rule:string,skills:Skill[],section:string,prep=algebraPrep):Bank=>{
 const bank=topic(chapter,"mb-"+slug,title,description,intro,rule,skills,prep,section);
 bank.lesson.subject="数学B";return bank;
};
const reviewDecisions = {
 sequences: {
  title: "項の変わり方と、和のそろえ方",
  description: "隣り合う項の関係から、一般項や和の求め方を選びます。",
  text: m`隣り合う項の差が一定なら等差、倍率が一定なら等比です。和では、逆順に重ねるか、公比倍して同じべきをそろえるかを選びます。`,
  rule: m`差の和では、符号が逆で添字が同じ項が消え、端の項が残ります。`,
 },
 recurrence: {
  title: "前の項から何が引き継がれるか",
  description: "一項進んだときの変化から、一般項の求め方や証明の方針を選びます。",
  text: m`差が分かれば初項から足し、倍率が分かれば初項から掛けます。$a_{n+1}=pa_n+q$ で $p\ne1$ なら、固定点からの差を見ると倍率が一定になります。`,
  rule: m`帰納法では最初の成立を示し、ある $k$ での仮定を使って次の成立を導きます。`,
 },
 distributions: {
  title: "値と確率を結び付ける",
  description: "何を確率変数にするかを決め、確率や散らばりを求めます。",
  text: "離散分布では、条件に合う値の確率を足します。連続分布では、条件に合う区間の面積が確率です。",
  rule: "期待値は確率を重みにした平均です。分散は平均との差を二乗してから同じ重みで平均します。",
 },
 inference: {
  title: "何のばらつきで測るか",
  description: "標本のばらつきを使って、母集団の値を推定したり仮説を検定したりします。",
  text: "個々の値の散らばりは標準偏差、標本平均や標本比率の散らばりは標準誤差で測ります。",
  rule: "推定では標本の値を中心に区間を作ります。検定では帰無仮説の値を基準に、対立仮説の向きのずれを測ります。",
 },
 society: {
  title: "モデルの予測を、観測と比べる",
  description: "残高や観測データをモデルで表し、予測が成り立つ条件を読みます。",
  text: "残高の変化では利率を掛ける時点を、観測データでは同じ条件に対する予測と実測の差を読みます。",
  rule: "同じモデルで繰り返しても、実際の集団を代表するデータが得られるとは限りません。",
 },
};
type Decision = Q | {prompt:string; hint:string; answer:string|string[]};
type ChapterChallenges = Record<string, Decision & {review:Decision;checks?:[Decision,Decision]}>;
function decision(item:Decision) {
 if("working" in item)return item;
 const {prompt,hint,answer}=item;
 const parts=Array.isArray(answer)?answer:[answer], solution=parts.join(" ");
 return worked(q(prompt,solution,hint,solution),...parts);
}
export function finish(chapter:string,slug:keyof typeof reviewDecisions,banks:Bank[],sections:string[],challenges:ChapterChallenges,selection:Record<string,number[]>={}){
 const transfer=Object.fromEntries(Object.entries(challenges).map(([family,challenge])=>[
  family,{...decision(challenge),review:decision(challenge.review),
   checks:challenge.checks&&[decision(challenge.checks[0]),decision(challenge.checks[1])] satisfies [Q,Q]},
 ]));
 const check=chapterCheck(chapter,"mb-"+slug+"-check",banks,sections,mathBOpening[slug],selection,transfer);
 // The two-rule and two-interest comparisons use the result of the
 // second example. Keep them with that example, before its new problem.
 if(slug==="recurrence")check.lesson.operationAt={example:"multiply-add",position:"after"};
 if(slug==="society")check.lesson.operationAt={example:"compound",position:"after"};
 const focus=reviewDecisions[slug];
 Object.assign(check.lesson,{subject:"数学B",description:focus.description,basicsTitle:focus.title,introduction:[focus.text],rule:focus.rule});
 return {lessons:[...banks.map(b=>b.lesson),check.lesson],exercises:[...banks.flatMap(b=>b.exercises),...check.exercises]};
}
export const nums=[5,2,3,4,6,7,8,9];
