import type { Example, Exercise, Lesson } from "../content/lessons";
import { subjectForChapter } from "../content/chapters";
import { lessonQuestionOrder } from "../content/lesson-question-order";
import { preparationIds } from "../content/entry-checks";
import { exercisePromptKey } from "./exercise-prompt";
import type { Attempt } from "./progress";
import { operationAnchor } from "./lesson-operation";

export { exercisePromptKey };

export function guidedForExample(example:Example,index:number,items:Exercise[]):Exercise[] {
  return example.guidedIds?example.guidedIds.map(id=>items.find(e=>e.id===id)).filter((e):e is Exercise=>!!e):items[index]?[items[index]]:[];
}

// Chapters without section groups use explicitly chosen decisions. A change
// of array order must not silently change the skills checked in a chapter.
export const chapterDecisions:Readonly<Record<string,readonly string[]>> = {
  "chapter-one-check": ["product","binomial","identity","amgm"],
  "chapter-two-check": ["complex-arithmetic","discriminant","root-relations","remainder-theorem","higher-equations"],
  "chapter-three-check": ["external-section","perpendicular-line","circle-line-position","tangents-from-point","distance-ratio-locus"],
  "chapter-four-check": ["sector","recover","transformed-equation","half-angle"],
  "chapter-five-check": ["rational-power","exp-decreasing-inequality","base-change-value","log-sum-equation","growth-count"],
  "chapter-six-check": ["derivative-at-point","tangent-line","closed-interval-extrema","equation-root-count"],
  "chapter-seven-check": ["initial-value","reverse-bounds","axis-split","between-split"],
  "m3-functions-check": ["domain","composite-domain","inverse","equation"],
  "m3-sequences-check": ["convergence","geometric","series","telescope","recurrence"],
  "m3-function-limits-check": ["side","factor","trig","continuous","intermediate"],
  "m3-derivatives-check": ["differentiability","product-derivative","chain-rule","implicit-derivative","choose-derivative"],
  "m3-applications-check": ["m3-normal-line-vertical-normal","m3-global-extrema-open-max","m3-curve-sketch-smooth-sketch","m3-optimization-model-rectangle"],
  "m3-indefinite-integrals-check": ["m3-power-integrals-reciprocal","m3-reverse-chain-integrals-applicability","m3-trig-substitution-angle-sign","m3-parts-log-trig-parts-log"],
  "m3-definite-integrals-check": ["endpoint-evaluation-domain","definite-substitution-sub-bounds","integral-symmetry-sym-condition","moving-endpoints-two-ends","riemann-sums-sum-setup"],
  "m3-integral-applications-check": ["area-splitting-split-setup","washer-volume-shifted-setup","parametric-length-param-length","parametric-area-param-area-direction","displacement-distance-distance"],
};

export function firstPracticeGroup(lesson: Lesson) {
  return lesson.practiceGroups?.length || Object.hasOwn(chapterDecisions,lesson.slug) ? "core" : "all";
}

export function practiceForGroup(lesson:Lesson,group:string,items:Exercise[]):Exercise[] {
  if(group==="all")return items;
  const order=group==="core"
    ? lesson.practiceGroups?.map(g=>g.exerciseIds[0]) ??
      chapterDecisions[lesson.slug]?.map(family=>items.find(q=>q.family===family)?.id)
    : lesson.practiceGroups?.find(g=>g.id===group)?.exerciseIds;
  if(!order)return items;
  const byId=new Map(items.map(q=>[q.id,q]));
  return order.map(id=>{
    const item=id&&byId.get(id);
    if(!item)throw Error("Missing chapter question "+lesson.slug+" "+(id??""));
    return item;
  });
}

/** Optional chapter practice keeps repetitions, but offers fresh problems
 * first. A review counts toward its parent; the words seen belong to the
 * variant. Seeing a copy never grants credit for an unattempted ID. */
export function chapterRemainder(
  practice:readonly Exercise[],
  attempts:readonly Pick<Attempt,"exerciseId"|"reviewOf">[],
  byId:Readonly<Record<string,Exercise>>,
  statement?:(id:string)=>number|undefined,
):Exercise[] {
  const answered=new Set(attempts.map(a=>a.reviewOf??a.exerciseId));
  const keyOf=(id:string)=>statement?statement(id):byId[id]?exercisePromptKey(byId[id]):undefined;
  const shown=new Set<number|string>();
  for(const id of new Set(attempts.map(a=>a.exerciseId))){
    const key=keyOf(id);
    if(key!==undefined)shown.add(key);
  }
  const fresh:Exercise[]=[],repeat:Exercise[]=[];
  for(const item of practice){
    if(answered.has(item.id))continue;
    const key=statement?.(item.id)??exercisePromptKey(item);
    if(shown.has(key))repeat.push(item);
    else fresh.push(item);
    shown.add(key);
  }
  return [...fresh,...repeat];
}

export type LessonTask={id:string;label:string;hash:string};

// Shared by the actual student page and the curriculum audit. Only the
// tasks on the normal route count towards lesson progress. Deep links to
// a particular retry or section remain available outside that route.
export function lessonPath(lesson:Lesson,items:Exercise[],hasOperation:boolean){
  const {warmup,practice}=lessonQuestionOrder(lesson,items);
  const hasPrep=preparationIds(lesson.slug).length>0;
  const hasWarmup=warmup.length>0;
  const mathBCheckpoint=lesson.subject==="数学B"&&lesson.section==="章末確認"&&lesson.examples.length>0;
  const basicsEntry=mathBCheckpoint?"example-0":"basics";
  const operation:LessonTask={id:"operation",label:"図で確かめる",hash:operationAnchor};
  const guidedItems=items.filter(e=>e.stage==="guided");
  const pairs=lesson.examples.map((example,i)=>guidedForExample(example,i,guidedItems));
  const tasks:LessonTask[]=[];
  if(hasPrep)tasks.push({id:"prepare",label:"必要な基礎",hash:"ready"});
  if(hasWarmup)tasks.push({id:"warmup",label:"ウォームアップ",hash:"warmup"});
  if(!mathBCheckpoint)tasks.push({id:"basics",label:"基本の説明",hash:"basics"});
  const anchor=lesson.operationAt;
  if(anchor&&lesson.examples.filter(e=>e.id===anchor.example).length!==1)
    throw Error("Operation must refer to exactly one example in "+lesson.slug);
  if(hasOperation&&!mathBCheckpoint&&!anchor)tasks.push(operation);
  lesson.examples.forEach((example,i)=>{
    const at=anchor?.example===example.id?anchor?.position:undefined;
    if(hasOperation&&at==="before")tasks.push(operation);
    tasks.push({id:`example-${i}`,label:lesson.examples.length>1?`例題 ${i+1}`:"例題",hash:i===0?"first-example":`example-${i+1}`});
    if(hasOperation&&(at==="after"||(!anchor&&i===0&&mathBCheckpoint)))tasks.push(operation);
    if(lesson.guidedAfterExamples&&pairs[i].length)tasks.push({id:`guided-${i}`,label:"一緒に解く",hash:i===0?"guided":`guided-${i+1}`});
  });
  if(!lesson.guidedAfterExamples&&guidedItems.length)tasks.push({id:"guided-all",label:"一緒に解く",hash:"guided"});
  if(practice.length)tasks.push({id:"practice",label:"自分で解く",hash:"practice"});
  tasks.push({id:"help",label:"復習",hash:"help"});
  return {tasks,warmup,practice,hasPrep,hasWarmup,mathBCheckpoint,basicsEntry,pairs};
}

// A detour into a prerequisite can leave the current page. Carry only the
// name of the queue, never an arbitrary destination or an earned result.
// Recompute the next question from today's lesson, including reordered warmups.
export function lessonQueue(task:string,group:string):string|undefined {
  if(task==="practice")return "practice:"+group;
  if(/^(warmup|guided-(all|\d+)|practice-extra)$/.test(task))return task;
}

export type AfterRepair={
  task:string;
  group?:string;
  startAt?:string;
  remaining?:string[];
};

export function afterRepair(
  lesson:Lesson,
  items:Exercise[],
  path:ReturnType<typeof lessonPath>,
  source:string|undefined,
  question:Exercise,
  history:readonly Pick<Attempt,"exerciseId"|"reviewOf">[],
  byId:Readonly<Record<string,Exercise>>,
  statement?:(id:string)=>number|undefined,
):AfterRepair|undefined {
  if(!source||question.lesson!==lesson.slug||question.pairedReviewOf)return;
  const [task,group,...rest]=source.split(":");
  if(rest.length||task!=="practice"&&group!==undefined)return;
  const pos=path.tasks.findIndex(t=>t.id===task);
  if(pos<0&&task!=="practice-extra")return;
  let queue:Exercise[];
  if(task==="warmup")queue=path.warmup;
  else if(task==="guided-all")queue=items.filter(q=>q.stage==="guided");
  else if(task.startsWith("guided-"))queue=path.pairs[Number(task.slice(7))]??[];
  else if(task==="practice-extra"&&subjectForChapter(lesson.chapter)!=="数学II")queue=items.filter(q=>q.stage==="review");
  else if(task==="practice"){
    const grouped=firstPracticeGroup(lesson)==="core";
    if(grouped&&group==="remaining"){
      if(!path.practice.some(q=>q.id===question.id))return;
      // The original has just been retried. Freeze the still-unanswered
      // chapter tasks before presenting the next one.
      const remaining=chapterRemainder(path.practice,history,byId,statement)
        .filter(q=>q.id!==question.id).map(q=>q.id);
      return remaining.length?{task,group,remaining,startAt:remaining[0]}:{task:"help"};
    }
    if(!group||!(group==="all"||grouped&&(group==="core"||lesson.practiceGroups?.some(g=>g.id===group))))return;
    queue=practiceForGroup(lesson,group,path.practice);
  }else return;
  const index=queue.findIndex(q=>q.id===question.id);
  if(index<0)return;
  if(index+1<queue.length)return {task,group,startAt:queue[index+1].id};
  const next=task==="practice-extra"?"help":path.tasks[pos+1]?.id;
  return next?{task:next}:undefined;
}
