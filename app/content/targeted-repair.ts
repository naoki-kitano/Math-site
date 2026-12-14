import {exerciseById, lessons, type Exercise} from "./lessons";
import type {PrerequisiteCheck} from "./prerequisite-checks";
import {targetPractice} from "./diagnostic-paths";
import {distinctSteps} from "../lib/step-heading";

import {type Repair,repairKey as key,questionStatement as statement,reserveWork,holdsCheck} from "../lib/repair-reading";
import {remainingWork,studyRepair} from "./study-repair";

// A supplement can share its exercise with the ordinary lesson or a chapter
// copy. In that case, use a different, already reviewed example. Never use the
// question the pupil just left to assess whether they are ready to go back.
export function repairForCheck(check:PrerequisiteCheck, pending:readonly (Exercise|undefined)[]){
  const source=lessons.find(l=>l.slug===check.lesson)!.supplements.find(s=>s.id===check.repair)!;
  const later=remainingWork(pending);
  const matches=holdsCheck(source,[reserveWork(pending),...later]);
  const exercises=targetPractice(check,pending)
    .filter(q=>q.id!==source.answerExerciseId && key(statement(q))!==key(source.check));
  const fresh=exercises.filter(q=>!later.some(w=>w.ids.has(q.id)||w.statements.has(key(statement(q)))||
    q.sameCalculation&&w.statements.has(key(q.sameCalculation))));
  let repair:Repair=source;
  if(matches){
    const substitute=fresh.find(q=>q.kind==="paper" && !q.options);
    if(substitute){
      const lines=distinctSteps(substitute.steps).map(step=>step.text+(step.tex?` $${step.tex}$`:""));
      // A value can also occur as a given, bound or sign in the reasoning.
      if(!substitute.answerInSteps&&!lines.some(s=>key(s)===key(substitute.answer)))lines.push(substitute.answer);
      repair={...source,check:statement(substitute),answer:lines.join("\n"),answerExerciseId:substitute.id};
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
