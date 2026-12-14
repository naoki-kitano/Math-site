import {questionBank,type Exercise} from "./lessons";
import {independentChecks} from "./independent-checks";
import {repairForStudent,reserveWork,type Repair,type ReservedWork} from "../lib/repair-reading";

// Index by the lesson the student will return to. A supplement can belong to
// an earlier lesson yet contain a verbatim copy of an upcoming chapter task.
const byLesson=new Map<string,Exercise[]>();
const index=new Map<string,ReservedWork>();
for(const q of questionBank){
  if(q.stage!=="practice"&&q.stage!=="review")continue;
  const bank=byLesson.get(q.lesson)??[];
  bank.push(q);
  byLesson.set(q.lesson,bank);
}
function workFor(slug:string){
  let saved=index.get(slug);
  if(!saved){
    saved=reserveWork(byLesson.get(slug)??[]);
    index.set(slug,saved);
  }
  return saved;
}

type Pending=readonly (Exercise|undefined)[];
export function remainingWork(pending:Pending){
  const slugs=new Set(pending.flatMap(q=>q?[q.lesson]:[]));
  return Array.from(slugs,workFor);
}

export function studyRepair(slug:string,source:Repair,pending:Pending,later=remainingWork(pending)):Repair{
  const safe=repairForStudent(source,pending,later);
  if(safe.check||!source.check)return safe;

  // A separate worked check is particularly important when both the example
  // and its follow-up came from the same pair of scored tasks.
  const key=slug.endsWith("-check")?source.id:slug+"-"+source.id;
  const example=independentChecks[key];
  if(!example)return safe;
  const text=example.text??safe.text;
  const tex=example.text?"":safe.tex;
  const replacement=repairForStudent({...safe,...example,text,tex,answerExerciseId:undefined},pending,later);
  return replacement.check?replacement:safe;
}

// In the optional library, release worked solutions only for questions the
// pupil actually answered. A variant credited to the original is still a
// distinct prompt. An unfinished preview is not a completed answer.
export function studyLibrary(slug:string,cards:Repair[],pending:Pending,answered:ReadonlySet<string>){
  const open=reserveWork((byLesson.get(slug)??[]).filter(q=>!answered.has(q.id)));
  const later=[open,...remainingWork(pending)];
  return cards.map(card=>studyRepair(slug,card,pending,later));
}
