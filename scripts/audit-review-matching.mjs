// Run with node scripts/audit-review-matching.mjs. Audit the full set of
// selectable variants, including those used only to avoid a duplicate in a
// batch. This checks identity and attribution. Equivalence of the mathematical
// decisions, and paraphrases of an answer, still require editorial review.
import {mkdir,writeFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {loadContent} from "./content-module.mjs";
import {calculationKeys,requestedCalculations} from "./review-overlap.mjs";

const {lessons,exercises,questionBank,pairedReviews}=await loadContent("lessons");
const {sameReviewSkill,warmupRepairFor,reviewPromptKey}=await loadContent("foundation-links");
const {localRepairFor,focusedRepairById}=await loadContent("local-repair");
const {studyLibrary}=await loadContent("study-repair");
const {reviewDecision}=await loadContent("review-decisions");
const {repairForCheck}=await loadContent("targeted-repair");
const {diagnosticChecksFor}=await loadContent("diagnostic-paths");
const {prerequisiteById}=await loadContent("prerequisite-checks");
const {reviewCandidatesFor,reviewAlternateFor,makeAttempt,validAttempt,stateFor}=await loadContent("../lib/progress");
const {repairKey,proseLines,pendingStatements,repairPages,questionStatement}=await loadContent("../lib/repair-reading");
const out=process.env.MATHCANVAS_AUDIT_OUTPUT??"outputs/review-matching";
const errors=[],rows=[],covered=new Set(),probeIds=new Set();
// A different route can be appropriate, e.g. two applications of the same
// theorem with different prerequisite arithmetic. Surface both tasks for
// reading, including non-default candidates, without treating this as an error.
const candidateDifferences=[];
const profiles=new Map();
function profile(q){
 if(!profiles.has(q.id)){
   const source=q.pairedReviewOf??q.id;
   profiles.set(q.id,{
     id:q.id,stage:q.stage,family:q.family,decision:reviewDecision(source)?.label,
     prompt:questionStatement(q),answer:q.answer,repair:q.repair,
     focusedTitle:focusedRepairById.get(source)?.title??"",
     checks:diagnosticChecksFor(q).map(c=>c.id)
   });
 }
 return profiles.get(q.id);
}
function compareRoutes(q,alt,preferred){
 const original=profile(q),candidate=profile(alt);
 const differences=[];
 if(original.repair!==candidate.repair)differences.push("repair");
 if(original.focusedTitle!==candidate.focusedTitle)differences.push("focusedTitle");
 if(original.checks.length!==candidate.checks.length||
   original.checks.some((id,index)=>id!==candidate.checks[index]))differences.push("checks");
 if(differences.length)candidateDifferences.push({lesson:q.lesson,preferred,differences,original,candidate});
}
let pairs=0,visits=0,practiceChecks=0;
const problem=(path,issue,detail)=>errors.push({path,issue,detail});
// Distinguish advisory mathematical matches from broken links/attribution.
const requests=new Map(questionBank.map(q=>[q.id,requestedCalculations(questionStatement(q),q.answer)]));
// Protect the whole return lesson, including chapter copies and variants.
// Compute the inventory independently of the UI's study-repair filter.
const inventory=Map.groupBy(questionBank.filter(q=>q.stage==="practice"||q.stage==="review"),q=>q.lesson);
const protectedWork=new Map(),futureMatches=new Map();
for(const [slug,questions] of inventory){
 const calculations=new Map();
 for(const q of questions)for(const [key,formula] of requests.get(q.id)){
   if(!calculations.has(key))calculations.set(key,[]);
   calculations.get(key).push({id:q.id,formula});
 }
 protectedWork.set(slug,{statements:pendingStatements(questions),ids:new Set(questions.map(q=>q.id)),calculations});
}
const formulaCache=new Map(),matches=new Map();
let libraryCards=0;
function checkFuture(lines,slug,path,where,diagram){
 const work=protectedWork.get(slug);
 if(!work)return;
 if(diagram&&work.ids.has(diagram))problem(path,"future-diagram",diagram);
 for(const line of lines)if(line){
   for(const literal of proseLines(line)){
     if(work.statements.has(repairKey(literal)))problem(path,"future-statement",literal);
   }
   if(!work.calculations.size)continue;
   if(!formulaCache.has(line))formulaCache.set(line,calculationKeys(line));
   for(const [key,seen] of formulaCache.get(line)){
     const targets=work.calculations.get(key);
     if(!targets)continue;
     const id=JSON.stringify([slug,key,seen]);
     if(!futureMatches.has(id))futureMatches.set(id,{slug,key,seen,line,targets,firstPath:path,where});
   }
 }
}
function compareCalculations(pending,lines,path,where){
 for(const q of pending){
   const targets=requests.get(q.id);
   if(!targets?.size)continue;
   for(const line of lines){
     if(!line)continue;
     if(!formulaCache.has(line))formulaCache.set(line,calculationKeys(line));
     const seen=formulaCache.get(line);
     for(const [key,formula] of targets){
       if(!seen.has(key))continue;
       const id=[q.id,where,key,seen.get(key)].join("|");
       if(!matches.has(id))matches.set(id,{id:q.id,where,key,formula,seen:seen.get(key),firstPath:path});
     }
   }
 }
}
function checkReminder(reminder,pending,path,slug){
 const statements=pendingStatements(pending);
 const lines=[reminder.text,reminder.check,reminder.tex?"$"+reminder.tex+"$":"",reminder.answer];
 for(const example of reminder.additionalExamples??[]){
  lines.push(example.title,example.text);
  if(example.tex)lines.push(example.title+" $"+example.tex+"$");
 }
 checkFuture(lines,slug,path,"repair",reminder.answerExerciseId);
 compareCalculations(pending,lines,path,"repair");
 if(!reminder.title.trim()||!reminder.text.trim()&&!reminder.tex?.trim()||!repairPages(reminder).length)
  problem(path,"empty-repair",reminder.title);
 if(Boolean(reminder.check)!==Boolean(reminder.answer))problem(path,"partial-check",reminder.title);
 if(pending.some(q=>q.id===reminder.answerExerciseId))problem(path,"pending-diagram",reminder.answerExerciseId);
 for(const field of lines)if(field){
   for(const literal of proseLines(field)){
     if(statements.has(repairKey(literal)))problem(path,"pending-statement",literal);
   }
 }
}
function auditPath(question,source){
 const path=source?[source.id,question.id]:[question.id];
 const pending=source?[question,source]:[question];
 if(source)compareCalculations([source],[questionStatement(question)],path,"variant");
 const warmup=warmupRepairFor(question,source);
 checkReminder(warmup??localRepairFor(question,[source]),pending,path,question.lesson);
 if(warmup&&source)return;
 const queue=new Set(diagnosticChecksFor(question));
 const keys=new Set(pending.map(q=>reviewPromptKey(q)));
 for(const check of queue){
  visits++;
  probeIds.add(check.id);
  const here=[...path,check.id];
  const {repair,practice}=repairForCheck(check,pending);
  checkFuture([check.prompt,check.explanation],question.lesson,here,"prerequisite");
  compareCalculations(pending,[check.prompt,check.explanation],here,"prerequisite");
  for(const task of practice){
   practiceChecks++;
   compareCalculations(pending,[questionStatement(task)],here,"practice");
   if(keys.has(reviewPromptKey(task))||task.id===repair.answerExerciseId)
    problem(here,"practice-already-answered",task.id);
  }
  checkReminder(repair,[...pending,...practice],here,question.lesson);
  for(const child of [...check.requires,...Object.values(check.wrong??{}).flat()])queue.add(prerequisiteById.get(child));
 }
}
for(const {slug,supplements} of lessons){
 const library=studyLibrary(slug,supplements,[],new Set());
 if(library.length!==supplements.length)problem([slug],"incomplete-library",library.length);
 for(const card of library){
   libraryCards++;
   checkReminder(card,[],[slug,"library",card.id],slug);
 }
}
for(const exercise of questionBank)auditPath(exercise);
for(const q of exercises){
 const candidates=reviewCandidatesFor(q.id);
 const partner=pairedReviews.get(q.id);
 const chosen=reviewAlternateFor(q.id);
 const decision=reviewDecision(q.id)?.label;
 if(!chosen||chosen!==candidates[0])problem([q.id],"no-first-question");
 if(partner&&(chosen!==partner||candidates.length!==1))problem([q.id],"wrong-partner");
 if(new Set(candidates.map(c=>c.id)).size!==candidates.length)problem([q.id],"repeated-id");
 rows.push({id:q.id,lesson:q.lesson,decision,focused:focusedRepairById.has(q.id),paired:partner?.id,
   preferred:chosen?.id,candidates:candidates.map(x=>x.id)});
 for(const alt of candidates){
   pairs++;
   compareRoutes(q,alt,alt===chosen);
   if(alt.pairedReviewOf)covered.add(alt.id);
   if(!sameReviewSkill(q,alt)||reviewPromptKey(q)===reviewPromptKey(alt))problem([q.id,alt.id],"invalid-pair");
   const credited=makeAttempt(alt,"independent",{reviewOf:q.id,id:"review"});
   if(!validAttempt(credited)||stateFor(q.id,[credited]).label==="未回答"||stateFor(alt.id,[credited]).label!=="未回答")
    problem([q.id,alt.id],"wrong-credit");
   auditPath(alt,q);
 }
}
for(const q of pairedReviews.values())if(!covered.has(q.id))problem([q.id],"unused-pair");
const summary={lessons:lessons.length,total:questionBank.length,originals:exercises.length,paired:covered.size,
  routeDifferences:candidateDifferences.length,firstRouteDifferences:candidateDifferences.filter(item=>item.preferred).length,
  focused:focusedRepairById.size,candidates:pairs,uniqueChecks:probeIds.size,checkDestinations:visits,
  practiceSelections:practiceChecks,libraryCards,possibleFutureOverlaps:futureMatches.size,possibleOverlaps:matches.size,errors:errors.length};
await mkdir(out,{recursive:true});
await writeFile(out+"/future-overlap.json",JSON.stringify([...futureMatches.values()],null,2));
await writeFile(out+"/overlap.json",JSON.stringify([...matches.values()],null,2));
await writeFile(out+"/candidate-differences.json",JSON.stringify(candidateDifferences,null,2));
await writeFile(out+"/matching.json",JSON.stringify({summary,errors,rows}));
console.log(summary,errors.slice(0,3));
assert.equal(errors.length,0);
