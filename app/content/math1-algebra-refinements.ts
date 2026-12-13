import type {defineMathOneLesson} from './math1-authoring';
const m=String.raw;
const warmups:Record<string,string[]>={
 'm1-common-factors':['m1-common-factors-expand-1-v1'],
 'm1-quadratic-factorization':['m1-quadratic-factorization-expand-1-v1'],
 'm1-grouping':[],
 'm1-square-roots':['m1-square-roots-number-square-1-v1'],
 'm1-radical-calculation':[],
 'm1-rationalizing':[],
 'm1-absolute-distance':[],
 'm1-linear-inequalities':['m1-linear-inequalities-endpoints-1-v1'],
 'm1-simultaneous-inequalities':['m1-simultaneous-inequalities-endpoints-1-v1'],
 'm1-inequality-modeling':['m1-inequality-modeling-words-1-v1'],
};
export function refineMath1Algebra(drafts:ReturnType<typeof defineMathOneLesson>[]){
 for(const {lesson,exercises} of drafts){
  if(Object.hasOwn(warmups,lesson.slug))lesson.warmupIds=warmups[lesson.slug];
  for(const supplement of lesson.supplements){
   const exact=exercises.find(q=>q.prompt===supplement.check);
   if(exact)supplement.answerExerciseId=exact.id;
  }
 }
 const substitution=drafts.find(d=>d.lesson.slug==='m1-substitution')!;
 substitution.lesson.examples[0].steps[0].text=m`二乗するのは $x$ だけで、係数 $2$ は外側です。二か所の $x$ に $(-3)$ を入れます。`;
 substitution.lesson.examples[0].steps=substitution.lesson.examples[0].steps.slice(0,2);
 substitution.lesson.examples[1].steps=substitution.lesson.examples[1].steps.slice(0,2);
 const roots=drafts.find(d=>d.lesson.slug==='m1-square-roots')!;
 roots.lesson.examples[1].steps=[{title:'二乗して確かめる',text:m`$3^2=(-3)^2=9$ なので、$9$ の平方根は $3,-3$ です。`}];
 const rootSupplement=roots.lesson.supplements.find(s=>s.id==='all-roots')!;
 rootSupplement.text=m`二乗して元の数になる値を探します。$3^2=(-3)^2=9$ なので、$9$ の平方根は $3,-3$ です。`;
}
