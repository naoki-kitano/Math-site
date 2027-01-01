import type { Exercise } from "../content/lessons";
import type {PrerequisiteCheck} from "../content/prerequisite-checks";
import {exercisePromptKey} from "./exercise-prompt";
import {distinctSteps} from "./step-heading";
import {pendingStatements,questionStatement,repairKey, type Repair,reserveWork,holdsCheck} from "./repair-reading";
import type {StudyLibrary} from "./study-library";

const signature=(q:Exercise)=>JSON.stringify([q.prompt,q.tex??"",q.answer,q.kind]);
// Targeted practice uses the same repair and decision. A different family is never selected
// simply because it happens to be first on a destination page.
function repairExamples(exercises:readonly Exercise[],check:PrerequisiteCheck):Exercise[]{
 if(check.practice)return check.practice.map(id=>{
  const q=exercises.find(q=>q.id===id);
  if(!q)throw Error("Missing targeted practice "+check.id+":"+id);
  return q;
 });
 const qs=exercises.filter(q=>q.lesson===check.lesson&&q.repair===check.repair&&(q.stage==="practice"||q.stage==="review"));
 const seen=new Set<string>();
 return qs.filter(q=>{const k=signature(q);if(seen.has(k))return false;seen.add(k);return true;}).slice(0,3);
}

// The original question (or a chapter copy) is reserved for the retry.
// An explanation is sufficient if no distinct, reviewed example remains.
export function practiceForCheck(exercises:readonly Exercise[],check:PrerequisiteCheck, pending:readonly (Exercise|undefined)[]=[]):Exercise[]{
 const reserved=new Set(pending.flatMap(q=>q?[exercisePromptKey(q)]:[]));
 const held=pendingStatements(pending);
 return repairExamples(exercises,check).filter(q=>!reserved.has(exercisePromptKey(q)) &&
  !held.has(repairKey(questionStatement(q))) && !(q.sameCalculation && held.has(repairKey(q.sameCalculation))));
}

// A supplement can share its exercise with the ordinary lesson or a chapter
// copy. In that case, use a different, already reviewed example. Never use the
// question the pupil just left to assess whether they are ready to go back.
export function targetedRepair(
  check:PrerequisiteCheck, pending:readonly (Exercise|undefined)[],
  source:Repair, questions:readonly Exercise[], exerciseById:Readonly<Record<string,Exercise>>,
  {remainingWork,studyRepair}:StudyLibrary,
){
  const later=remainingWork(pending);
  const matches=holdsCheck(source,[reserveWork(pending),...later]);
  const exercises=practiceForCheck(questions,check,pending)
    .filter(q=>q.id!==source.answerExerciseId && repairKey(questionStatement(q))!==repairKey(source.check));
  const fresh=exercises.filter(q=>!later.some(w=>w.ids.has(q.id)||w.statements.has(repairKey(questionStatement(q)))||
    q.sameCalculation&&w.statements.has(repairKey(q.sameCalculation))));
  let repair:Repair=source;
  if(matches){
    const substitute=fresh.find(q=>q.kind==="paper" && !q.options);
    if(substitute){
      const lines=distinctSteps(substitute.steps).map(step=>step.text+(step.tex?` $${step.tex}$`:""));
      // A value can also occur as a given, bound or sign in the reasoning.
      if(!substitute.answerInSteps&&!lines.some(s=>repairKey(s)===repairKey(substitute.answer)))lines.push(substitute.answer);
      repair={...source,check:questionStatement(substitute),answer:lines.join("\n"),answerExerciseId:substitute.id};
    }
  }
  // Leave the next practice problem for its own turn, even if the supplement
  // also contains its complete solution under an optional example.
  // Prefer a new problem. If the only available exercise is also scheduled
  // later, it can still be *attempted* here with help, never shown solved.
  const choices=fresh.filter(q=>q.id!==repair.answerExerciseId);
  const practice=choices.length?choices:exercises.filter(q=>q.id!==repair.answerExerciseId);
  repair=studyRepair(check.lesson,repair,[...pending,...practice],later);
  const answerQuestion=repair.answerExerciseId?exerciseById[repair.answerExerciseId]:undefined;
  return {repair,answerQuestion,practice};
}
