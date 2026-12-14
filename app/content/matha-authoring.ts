import type {ChapterOpening} from "./chapter-opening";
import {workedText} from "./worked-text";
import type {Exercise,Lesson} from "./lessons";
import {skillRepair,solutionText,type Q,type Skill} from "./matha-counting-authoring";
export {m,q,solved,solutionText,skill,comb} from "./matha-counting-authoring";
export type {Q,Skill};
// A short explanation can include the conclusion in the same reveal.
export function explained(prompt:string,hint:string,argument:string):Q{
 return {prompt,hint,working:argument,answer:argument,steps:[{title:"",text:argument}],answerInSteps:true};
}
export const gcd=(a:number,b:number):number=>b?gcd(b,a%b):Math.abs(a);
export const f=(a:number,b=1)=>{if(!b)throw new Error("zero denominator");if(b<0){a=-a;b=-b;}const d=gcd(a,b);a/=d;b/=d;return b===1?String(a):`${a<0?"-":""}\\frac{${Math.abs(a)}}{${b}}`;};
export const range=(n:number,start=0)=>Array.from({length:n},(_,i)=>i+start);
export type Bank={lesson:Lesson;exercises:Exercise[];skills:Skill[]};
export function addRepairExample(banks:Bank[],slug:string,family:string,example:Q){
 const help=banks.find(b=>b.lesson.slug===slug)?.lesson.supplements.find(h=>h.id===family);
 if(!help)throw Error("Missing repair example "+slug+family);
 if(!slug.startsWith("ma-")){
  (help.additionalExamples??=[]).push({title:example.prompt,text:solutionText(example)});
 }else{
  (help.additionalExamples??=[]).push({title:"別の条件でも確かめる",text:workedText(example.prompt,solutionText(example))});
 }
}
// Generate the complete paper task together. A new question must never inherit
// the previous prompt's hints, answer, or answerInSteps setting.
function explanation(title:string,x:Q,answerTitle="答え"){
 return x.steps??[{title,text:x.working},...(x.answerInSteps?[]:[{title:answerTitle,text:x.answer}])];
}
export function paperFields(title:string,x:Q,answerTitle="答え") {
 return {kind:"paper" as const,prompt:x.prompt,...(x.sameCalculation&&{sameCalculation:x.sameCalculation}),...(x.reserveDuringRepair&&{reserveDuringRepair:x.reserveDuringRepair}),answer:x.answer,hints:[x.hint],steps:explanation(title,x,answerTitle),...(x.answerInSteps?{answerInSteps:true}:{})};
}
export function topic(chapter:string,slug:string,title:string,description:string,introduction:string[],rule:string,skills:Skill[],prep:Skill[],section:string):Bank{
 const exercises:Exercise[]=[];
 const add=(s:Skill,x:Q,i:number,stage:Exercise["stage"])=>{
  exercises.push({id:`${slug}-${s.id}-${i+1}-v1`,lesson:slug,family:s.id,repair:s.id,stage,...paperFields(s.title,x)});
 };
 for(const s of skills){if(s.items.length<4)throw Error("Missing practice "+slug+s.id);s.items.forEach((x,i)=>add(s,x,i,i===0?"guided":i>=s.items.length-2?"review":"practice"));}
 for(const s of prep)s.items.forEach((x,i)=>add(s,x,i,i===0?"ready":"review"));
 // Interleave independent practice so adjacent questions do not give away the method.
 // IDs and all explicit example-to-guided mappings remain unchanged.
 const queues=skills.map(s=>exercises.filter(e=>e.stage==="practice"&&e.family===s.id));
 const mixed:Exercise[]=[];
 for(let i=0;i<Math.max(...queues.map(q=>q.length));i++)for(const queue of queues)if(queue[i])mixed.push(queue[i]);
 const firstPractice=exercises.findIndex(e=>e.stage==="practice");
 const other=exercises.filter(e=>e.stage!=="practice");
 if(firstPractice>=0){other.splice(Math.min(firstPractice,other.length),0,...mixed);exercises.splice(0,exercises.length,...other);}
 return {skills,exercises,lesson:{slug,title,subject:"数学A",chapter,section,description,introduction,rule,basicsTitle:title,guidedAfterExamples:true,
  examples:skills.map(s=>({id:s.id,title:s.title,prompt:s.sample.prompt,guidedIds:[`${slug}-${s.id}-1-v1`],steps:s.sample.steps??[{title:"",text:s.sample.hint},...explanation(s.title,s.sample)]})),
  supplements:[...skills,...prep].map(s=>skillRepair(slug,s))}};
}
// Keep the item order and the group IDs in sync: group selection filters the
// original exercise list. The first new decision leads its group; subsequent
// questions alternate families without renumbering practice or review records.
export function orderMathAPractice(groups:NonNullable<Lesson["practiceGroups"]>,exercises:Exercise[],transfer:Record<string,Q>){
 const byId=new Map(exercises.map(item=>[item.id,item]));
 const practice:Exercise[]=[];
 for(const group of groups){
  const families=new Map<string,Exercise[]>();
  for(const id of group.exerciseIds){
   const item=byId.get(id)!;
   if(!families.has(item.family))families.set(item.family,[]);
   families.get(item.family)!.push(item);
  }
  const first=Object.keys(transfer).find(family=>families.has(family));
  if(!first)throw Error("Missing transfer problem for "+group.title);
  const queues=Array.from(families.values());
  const ordered:Exercise[]=[families.get(first)!.shift()!];
  while(ordered.length<group.exerciseIds.length){
   const remaining=queues.filter(queue=>queue.length&&queue[0].family!==ordered.at(-1)!.family);
   const next=remaining.sort((a,b)=>b.length-a.length)[0]??queues.find(queue=>queue.length)!;
   ordered.push(next.shift()!);
  }
  group.exerciseIds=ordered.map(q=>q.id);
  practice.push(...ordered);
 }
 const other=exercises.filter(e=>e.stage!=="practice");
 if(practice.length+other.length!==exercises.length)throw Error("Incomplete chapter groups");
 exercises.splice(0,exercises.length,...practice,...other);
}
// Explicit family coverage: one practice and two distinct review questions per decision.
// All supplied selections are IDs within that family, not the order of lesson cards.
// Each transfer pair occupies the first practice slot and optionally the first review slot.
export function chapterCheck(chapter:string,slug:string,banks:Bank[],sections:string[],opening:ChapterOpening,selection:Record<string,number[]>={},transfer:Record<string,Q & {review?:Q;checks?:[Q,Q]}>={},
 finalReviews:Readonly<Record<string,Q>>={},
):Bank{
 const exercises:Exercise[]=[],supplements:Lesson["supplements"]=[];
 const practiceGroups=sections.map((title,i)=>({id:`part-${i+1}`,title,exerciseIds:[] as string[]}));
 for(const b of banks)for(const s of b.skills){
  const family=`${b.lesson.slug}-${s.id}`,keys=selection[family]??[2,3,s.items.length-1,s.items.length];
  const unique=[...new Set(keys)];
  if(unique.length<3)throw Error("Insufficient chapter alternates "+family);
  const source=b.lesson.supplements.find(h=>h.id===s.id)!;
  supplements.push({...source,id:family,title:b.lesson.title+"："+source.title});
  unique.forEach((key,i)=>{
   const e=b.exercises.find(e=>e.id===`${b.lesson.slug}-${s.id}-${key}-v1`)!;
   if(!e)throw Error("Missing selected item "+family+key);
   const id=`${slug}-${family}-${key}-v1`,stage=i<unique.length-2?"practice":"review";
   const chosen=transfer[family];
   const variant=i===0?chosen:i===unique.length-2?chosen?.review:
     i===unique.length-1?chosen?.checks?.[0]:undefined;
   exercises.push({...(variant?paperFields(s.title,variant):e),id,lesson:slug,family,repair:family,stage});
   if(stage==="practice")practiceGroups[sections.indexOf(b.lesson.section!)].exerciseIds.push(id);
  });
 }
 for(const family of Object.keys(transfer)){
  if(!supplements.some(s=>s.id===family))throw Error("Missing chapter transfer family "+family);
 }
 if(slug.startsWith("ma-")&&Object.keys(transfer).length)orderMathAPractice(practiceGroups,exercises,transfer);
 // Bind both questions by skill, never by the order of examples or lessons.
 if(new Set(opening.map(c=>c.family)).size!==2)throw Error("Expected two distinct chapter decisions "+slug);
 const examples=opening.map((entry,i)=>{
  const {family}=entry;
  const source=banks.find(b=>b.skills.some(s=>`${b.lesson.slug}-${s.id}`===family));
  const skill=source?.skills.find(s=>`${source.lesson.slug}-${s.id}`===family);
  const ready=source?.exercises.find(e=>e.id===`${family}-${skill?.items.length}-v1`);
  if(!source||!skill||!ready)throw Error("Missing chapter skill "+family);
  const sample=source.lesson.examples.find(e=>e.id===skill.id);
  const question=source.exercises.find(e=>e.id===sample?.guidedIds?.[0]&&e.stage==="guided"&&e.family===skill.id);
  if(!sample||!question)throw Error("Unpaired chapter example "+family);
  const copied="fromChapterBank" in entry;
  const guided=copied?question:paperFields(entry.title,entry.guided);
  const example=copied?sample:{
   id:skill.id,title:entry.title,prompt:entry.sample.prompt,steps:explanation(entry.title,entry.sample),
  };
  const id=`${slug}-guided-${i+1}-v1`;
  // A chapter can ask for a comparison where its source skill asked for
  // one value. Keep the reserved check and the final review on that decision.
  const reserve=transfer[family]?.checks?.[1];
  const warmupId=`${slug}-ready-${i+1}-v1`;
  const replacement=finalReviews[family];
  if(replacement){
   // Retain the IDs and group membership. Replace the prompt together
   // with its solution and drawing, so none belong to the old problem.
   const last=exercises.findLastIndex(q=>q.family===family&&q.stage==="review");
   const old=exercises[last];
   if(reserve||!old||old.prompt!==ready.prompt||replacement.prompt===ready.prompt)
    throw Error("Unexpected warm-up and review pair "+family);
   exercises[last]={...paperFields(skill.title,replacement),id:old.id,lesson:slug,
     family,repair:family,stage:"review",formerWarmupCopyOf:warmupId};
  }
  exercises.push({...(reserve?paperFields(skill.title,reserve):ready),id:warmupId,lesson:slug,family,repair:family,stage:"ready"});
  exercises.push({...guided,id,lesson:slug,family,repair:family,stage:"guided"});
  return {...example,guidedIds:[id]};
 });
 return {skills:[],exercises,lesson:{slug,chapter,subject:"数学A",title:chapter+"の章末確認",description:"条件を読み取り、使う考え方と途中式を自分で書きます。",section:"章末確認",basicsTitle:"条件と理由を確かめる",introduction:["何が分かっているか、何を求めるかを先に整理します。","答えだけでなく、使った性質とその条件も確かめましょう。"],rule:"図や式に条件を書き込み、選んだ方法の理由を説明します。",guidedAfterExamples:true,
 examples,supplements,practiceGroups}};
}
