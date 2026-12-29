import { exerciseById, exercises, pairedReviews, type Exercise } from "./lessons";
import { reviewDecision } from "./review-decisions";
import { sameReviewSkill } from "./foundation-links";
import { preferredReviewIds } from "./review-family-refinement";

type Last={exerciseId:string};

// Authored banks also use family neighbours when checking total coverage.
// A learner's review additionally requires the same operation and answer mode.
const sameLesson = new Map<string,typeof exercises>();
for(const exercise of exercises){
  const entries=sameLesson.get(exercise.lesson);
  if(entries)entries.push(exercise);
  else sameLesson.set(exercise.lesson,[exercise]);
}
function familyCandidates(id:string, last:Last|undefined, review:boolean):Exercise[] {
  const source=exerciseById[id];
  if(!source||source.pairedReviewOf)return [];
  const paired=review&&pairedReviews.get(id);
  if(paired)return sameReviewSkill(source,paired)?[paired]:[];
  const family=(sameLesson.get(source.lesson)??[]).filter(e=>e.id!==id&&e.family===source.family);
  const compatible=family.filter(e=>(e.stage==="review"||e.stage==="practice")&&(!review||sameReviewSkill(source,e)));
  // A guided exercise can be tried without the worked example on a later
  // day, only where both questions explicitly test the same decision.
  if(review&&!compatible.length&&reviewDecision(id)){
    return family.filter(e=>e.stage==="guided"&&sameReviewSkill(source,e));
  }
  const preferred=compatible.filter(e=>preferredReviewIds.has(e.id));
  const candidates=preferred.length?preferred:compatible;
  const priority=(q:Exercise)=>q.id===last?.exerciseId?2:q.stage==="review"?0:1;
  return candidates.sort((a,b)=>priority(a)-priority(b));
}
export function firstAlternative(id:string,last?:Last){
  return familyCandidates(id,last,false).at(0);
}

// The review list, session builder and content audit use the same pool.
export function reviewCandidatesFor(id:string,last?:Last){
  return familyCandidates(id,last,true);
}
