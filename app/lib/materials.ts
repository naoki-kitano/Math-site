import type {PictureGroup} from "./picture-groups";
import type { Exercise } from "../content/lessons";
import type { WarmupRepair } from "../content/warmup-repairs";
import type { independentChecks } from "../content/independent-checks";
import {preparationIds} from "../content/entry-checks";
import type { PrerequisiteCheck } from "../content/prerequisite-checks";
import { directory } from "./directory";
import { diagnosticRoutes, prerequisiteChildren } from "./diagnostic-routes";
import { localRepair } from "./repair-local";
import { targetedRepair } from "./repair-target";
import { studyLibraryFor } from "./study-library";
import type { Repair } from "./repair-reading";

export type StudyUnit={
  slug:string;
  pictures:PictureGroup[];
  questions:Exercise[];
  options:number[][];
  routes:string[][];
  probes:PrerequisiteCheck[];
  warmups:Record<string,WarmupRepair>;
  reminders:Record<string,Pick<Repair,"title"|"text">>;
  checks:Partial<Record<string,(typeof independentChecks)[string]>>;
  supplements:Repair[];
  preparation:Record<string,Repair>;
  // A card can illustrate a worked answer from another lesson. This does
  // not make the question assignable here, or a valid target for a URL.
  diagrams:Exercise[];
};

type Pending=readonly (Exercise|undefined)[];

// A scope is immutable for the duration of a task. It never mutates a module
// singleton when two tabs or concurrent server renders open different lessons.
export function materialsFor(units:readonly StudyUnit[]){
  const bySlug=new Map(units.map(unit=>[unit.slug,unit]));
  const questionBank=units.flatMap(unit=>unit.questions);
  const exercises=questionBank.filter(q=>!q.pairedReviewOf);
  const exerciseById=Object.fromEntries(questionBank.map(q=>[q.id,q]));
  const diagramById=Object.fromEntries(units.flatMap(unit=>unit.diagrams).map(q=>[q.id,q]));
  const options=new Map<string,Exercise[]>();
  const checks=new Map<string,string[]>();
  const prerequisiteById=new Map(units.flatMap(unit=>unit.probes).map(c=>[c.id,c]));
  for(const unit of units)unit.questions.forEach((q,i)=>{
    options.set(q.id,unit.options[i].map(at=>unit.questions[at]));
    checks.set(q.id,unit.routes[i]);
  });
  const library=studyLibraryFor(questionBank,Object.assign({},...units.map(u=>u.checks)));
  function knownExercise(id:string|null){
    return id&&Object.hasOwn(exerciseById,id)?exerciseById[id]:undefined;
  }
  function knownReviewOf(id:string|null,q?:Exercise){
    return id&&q&&directory.sameSkill(id,q.id)?id:undefined;
  }
  function answerFor(id?:string){
    return id?knownExercise(id)??diagramById[id]:undefined;
  }
  function diagnosticChecksFor(q:Exercise){
    return (checks.get(q.id)??[]).map(id=>prerequisiteById.get(id)!);
  }
  function warmupRepairFor(q:Exercise,target?:Exercise){
    const source=target&&directory.sameSkill(target.id,q.id)?target:q;
    return bySlug.get(source.lesson)?.warmups[source.pairedReviewOf??source.id];
  }
  function localRepairFor(q:Exercise,pending:Pending=[]){
    const unit=bySlug.get(q.lesson)!;
    return localRepair(q,pending,unit.reminders[q.pairedReviewOf??q.id],
      unit.supplements.find(s=>s.id===q.repair),library.studyRepair);
  }
  function repairForCheck(check:PrerequisiteCheck,pending:Pending){
    const unit=bySlug.get(check.lesson)!;
    const source=unit.supplements.find(card=>card.id===check.repair)!;
    return targetedRepair(check,pending,source,exercises,exerciseById,library);
  }
  function reviewOptions(id:string){
    return options.get(id)??[];
  }
  function alternateFor(id:string,lastId:string){
    const choices=reviewOptions(id);
    // Guided fallback sets use editorial order, even for the last question.
    return choices[0]?.id===lastId && choices[0].stage!=="guided" && choices.length>1?choices[1]:choices[0];
  }
  return {
    exercises,exerciseById,knownExercise,knownReviewOf,answerFor,
    ...diagnosticRoutes(prerequisiteById,diagnosticChecksFor),diagnosticChecksFor,warmupRepairFor,
    prerequisitesOf:prerequisiteChildren(prerequisiteById),
    preparationChecks:(slug:string)=>preparationIds(slug).map(id=>prerequisiteById.get(id)!),
    localRepairFor,repairForCheck,studyLibrary:library.studyLibrary,
    preparationFor:(slug:string,id:string)=>bySlug.get(slug)?.preparation[id],
    reviewOptions,alternateFor,
  };
}
