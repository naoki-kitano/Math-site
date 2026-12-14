import { warmupRepairs } from "./warmup-repairs";
import type { Exercise } from "./lessons";
import { reviewDecision } from "./review-decisions";

// Explicitly selected prerequisite lessons; this is not an automatic diagnosis.
export const foundationMap: Record<string, string[]> = {
 "rational":["jr-fractions","jr-factorization"],
 "points":["jr-coordinates","jr-substitution"],
 "complex-numbers":["jr-square-roots"],
 "complex-arithmetic":["jr-expansion","jr-signed-product"],
 "m1-substitution":["jr-substitution","jr-order-powers"],
 "m1-like-terms":["jr-like-terms"],
 "m1-distributive-expansion":["jr-expansion"],
 "m1-product-identities":["jr-expansion"],
 "m1-function-values":["jr-substitution","jr-coordinates"],
 "m1-graph-points":["jr-coordinates"],
 "m1-basic-parabola":["jr-quadratic-function"],
 "m1-completing-square":["jr-expansion","jr-quadratic-equation"],
 "ma-independent-trials":["jr-probability","jr-order-powers"],
 "ma-expected-value":["jr-probability","jr-averages"],
 "mb-sequence-terms":["jr-substitution"],
 "mb-arithmetic":["jr-linear-function"],
 "mb-geometric":["jr-order-powers"],
 "mb-partial-fractions":["jr-fractions","jr-factorization"],
 "mb-sample-mean":["jr-averages","jr-sampling"],
 "m3-limit-and-value":["jr-coordinates","jr-substitution"],
 "m3-normal-line":["jr-linear-function"],
 "mc-vector-components":["jr-coordinates","jr-signed-add"],
 "mc-vector-length":["jr-pythagoras","jr-root-calculation"],
 "mc-complex-point":["jr-coordinates"],
 "mc-data-representation":["jr-frequency-quartiles"],
 "jr-signed-product":["jr-signed-add"],
 "jr-order-powers":["jr-signed-product"],
 "jr-fractions":["jr-prime-factors"],
 "jr-ratio-percent":["jr-fractions"],
 "jr-substitution":["jr-order-powers"],
 "jr-like-terms":["jr-signed-add","jr-signed-product"],
 "jr-monomials":["jr-order-powers","jr-fractions"],
 "jr-expansion":["jr-like-terms","jr-signed-product"],
 "jr-factorization":["jr-expansion"],
 "jr-linear-equation":["jr-like-terms","jr-fractions"],
 "jr-simultaneous":["jr-linear-equation","jr-substitution"],
 "jr-formula-quantities":["jr-linear-equation"],
 "jr-square-roots":["jr-order-powers"],
 "jr-root-calculation":["jr-square-roots","jr-prime-factors"],
 "jr-quadratic-equation":["jr-square-roots","jr-factorization"],
 "jr-coordinates":["jr-substitution"],
 "jr-proportion":["jr-ratio-percent","jr-coordinates"],
 "jr-linear-function":["jr-coordinates","jr-linear-equation"],
 "jr-quadratic-function":["jr-coordinates","jr-order-powers"],
 "jr-congruence":["jr-angles"],
 "jr-similarity":["jr-ratio-percent"],
 "jr-circle-angles":["jr-angles"],
 "jr-pythagoras":["jr-square-roots","jr-quadratic-equation"],
 "jr-area-volume":["jr-fractions"],
 "jr-averages":["jr-fractions"],
 "jr-frequency-quartiles":["jr-averages","jr-ratio-percent"],
 "jr-probability":["jr-fractions"],
 "jr-sampling":["jr-ratio-percent","jr-frequency-quartiles"],
};

export function foundationsFor(q: Pick<Exercise,"lesson"|"family"|"stage"|"pairedReviewOf">): string[] {
 // Preparation and dedicated reviews use their own, narrower repair.
 if(q.stage==="ready"||q.pairedReviewOf) return [];
 const source=Object.keys(foundationMap).sort((a,b)=>b.length-a.length)
   .find(slug=>q.lesson===slug || q.family.startsWith(slug+"-"));
 return source ? foundationMap[source].filter(slug=>slug!==q.lesson).slice(0,2) : [];
}

export function knownExercise(id:string|null, all:readonly Exercise[]):Exercise|undefined {
 return id ? all.find(q=>q.id===id) : undefined;
}
// A new ID or a change of option order is not a second problem.
export function reviewPromptKey(q:Exercise){
 const clean=(s:string)=>s.replace(/\\[dt]frac/g,"\\frac").replace(/\s+/g,"");
 return JSON.stringify([clean(q.sameCalculation??q.prompt),clean(q.tex??""),(q.options??[]).map(clean).sort()]);
}

// Older banks sometimes use one family for both an elementary prerequisite
// and the application taught later. Only the audited prerequisite banks have
// interchangeable variants. Keep old records readable, but never assign or
// credit an application as an independent attempt on its prerequisite.
export function sameReviewSkill(target:Exercise, candidate:Exercise):boolean {
 if(target.id===candidate.id||target.lesson!==candidate.lesson||target.family!==candidate.family||target.kind!==candidate.kind)return false;
 if(candidate.formerWarmupCopyOf===target.id||reviewPromptKey(target)===reviewPromptKey(candidate))return false;
 if(target.pairedReviewOf)return false;
 if(candidate.pairedReviewOf)return candidate.stage==="review"&&candidate.pairedReviewOf===target.id;
 if(warmupRepairs.has(target.id)){
  return (target.lesson.startsWith("m1-")||target.lesson.startsWith("ma-"))&&candidate.stage==="review"&&
    reviewDecision(target.id)===reviewDecision(candidate.id);
 }
 if(warmupRepairs.has(candidate.id))return false;
 // Match the actual decision even in older families that mix direct and
 // inverse questions, supplied setups and questions that require a setup.
 return reviewDecision(target.id)===reviewDecision(candidate.id);
}

// When trying a different problem from a warm-up record, keep the repair
// as narrow as that warm-up. The retry and its attribution stay on the variant.
export function warmupRepairFor(q:Exercise, target?:Exercise){
 const source=target && sameReviewSkill(target,q)?target:q;
 return warmupRepairs.get(source.pairedReviewOf??source.id);
}

export function knownReviewOf(id:string|null,q:Exercise|undefined,all:readonly Exercise[]):string|undefined {
 const target=knownExercise(id,all);
 return q&&target&&sameReviewSkill(target,q)?target.id:undefined;
}
