import type {Exercise,Lesson} from './lessons';
import {logicWorking} from './math1-logic-authoring';
import {transformations} from './math1-logic-negation';
const m=String.raw;
type Bank={lesson:Lesson;exercises:Exercise[]};

export const rootLemmas={
 2:{title:'平方が偶数なら、元の整数も偶数',text:m`奇数は $n=2k+1$（$k$ は整数）と表せます。$n^2=2(2k^2+2k)+1$ も奇数です。したがって対偶により、平方が偶数の整数は偶数です。`},
 3:{title:'平方が三の倍数なら、元の整数も三の倍数',text:m`三の倍数でない整数は、整数 $k$ を使って $3k+1$ または $3k+2$ と表せます。平方はそれぞれ $3(3k^2+2k)+1$、$3(3k^2+4k+1)+1$。どちらも三で割った余りが一です。対偶により、平方が三の倍数の整数は三の倍数です。`},
};
export function rootProofSteps(d:2|3):Exercise['steps']{
 return [
  {title:'既約分数として表す',text:m`$\sqrt${d}$ が有理数だと仮定します。互いに素な正の整数 $a,b$ を用いて $\sqrt${d}=\frac ab$ と書くと、$a^2=${d}b^2$ です。`},
  {title:'平方の性質を確かめる',text:rootLemmas[d].text},
  {title:'分子に性質を使う',text:m`$a^2=${d}b^2$ なので $a^2$ は ${d===2?'偶数':'三の倍数'}。先ほどの性質から、$a=${d}k$（$k$ は整数）と書けます。`},
  {title:'分母にも性質を使う',text:m`$a=${d}k$ を代入すると $${d*d}k^2=${d}b^2$、すなわち $b^2=${d}k^2$。同じ性質から $b=${d}\ell$（$\ell$ は整数）です。`},
  {title:'互いに素という条件と照合する',text:m`$a=${d}k$、$b=${d}\ell$ は共通因数 $${d}$ をもちます。これは $a,b$ が互いに素な正の整数であることに矛盾します。よって $\sqrt${d}$ は無理数です。`},
 ];
}
const fullProofFamilies=new Set(['parity-algebra','consecutive','parity-contra','compound-contra','nonzero-contra','contradiction','integer-extreme','open-domain-extreme','irrational-root','irrational-expression','irrational-reciprocal']);
const warmupKeys:Record<string,string[]>={
 'm1-sets-elements':['compare-1','integer-recognition-1'],
 'm1-set-operations':['member-ready-1'],
 'm1-statements-counterexamples':['compare-1','substitute-1'],
 'm1-condition-inclusion':['member-ready-1','compare-1'],
 'm1-necessary-sufficient':[],
 'm1-condition-negation':['compare-1'],
 'm1-converse-contrapositive':[],
 'm1-proof-contrapositive':['integer-form-1','expand-square-1'],
 'm1-proof-contradiction':[],
};
function transformSteps(c:typeof transformations[number]):Exercise['steps']{
 return [
  {title:'逆',text:'仮定と結論の順序を交換します。',tex:`${c.q}\\Rightarrow ${c.p}`},
  {title:'裏',text:'元の順序を保ち、両方の条件を否定します。',tex:`${c.np}\\Rightarrow ${c.nq}`},
  {title:'対偶',text:'順序を交換し、両方の条件を否定します。',tex:`${c.nq}\\Rightarrow ${c.np}`},
 ];
}
export function applyLogicPresentation(banks:Bank[]){
 for(const {lesson,exercises} of banks){
  lesson.warmupIds=warmupKeys[lesson.slug]?.map(key=>`${lesson.slug}-${key}-v1`);
  for(const e of exercises){
   const isProof=lesson.slug.includes('proof')&&fullProofFamilies.has(e.family);
   e.steps=[{title:'',text:isProof?e.answer:logicWorking(...e.steps.map(s=>s.text),e.answer)}];
   e.answerInSteps=true;
   if(e.family==='irrational-root'){
    const d=e.prompt.includes('{3}')?3:2;
    e.steps=rootProofSteps(d);
    if(d===2)e.steps[0].text+=m`例えば $\frac24$ は分子も分母も偶数です。既約分数を選んだので、両方が偶数だと示せば矛盾になります。`;
   }
   if(lesson.slug==='m1-converse-contrapositive'&&e.family==='transform'){
    const number=Number(e.id.match(/-transform-(\d+)-v1$/)?.[1]);
    e.steps=transformSteps(transformations[number]);
   }
  }
  if(lesson.slug==='m1-proof-contradiction'){
   const s=lesson.supplements.find(s=>s.id==='irrational-root')!;
   s.text=m`$n$ を $2$ または $3$ とします。$\sqrt n$ が有理数なら、互いに素な正の整数 $a,b$ で $\sqrt n=\frac ab$ と書けます。$a^2=nb^2$ から、まず $a$ が $n$ の倍数だと示します。$a=nk$ を代入し、$b$ にも同じ因数が現れるかを調べます。`;
   s.additionalExamples=[{title:rootLemmas[2].title,text:rootLemmas[2].text},{title:rootLemmas[3].title,text:rootLemmas[3].text}];
  }
 }
}
