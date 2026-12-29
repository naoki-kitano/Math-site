import {exerciseById, exercises, lessons, type Exercise} from "./lessons";
import type {PrerequisiteCheck} from "./prerequisite-checks";
import {targetedRepair} from "../lib/repair-target";
import {library} from "./study-repair";

export function repairForCheck(check:PrerequisiteCheck, pending:readonly (Exercise|undefined)[]){
  const source=lessons.find(l=>l.slug===check.lesson)!.supplements.find(s=>s.id===check.repair)!;
  return targetedRepair(check,pending,source,exercises,exerciseById,library);
}
