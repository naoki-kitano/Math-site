// Rehearsal can be intentional. Flag candidates for editorial review, never
// reject a question, alter its order or award a learner credit from a match.
import {mkdir,readFile,writeFile} from "node:fs/promises";
import {checkExampleDecisions,exampleReference,precedingGuided} from "./example-decisions.mjs";
import {loadContent} from "./content-module.mjs";
import {catalogue,loadOperations} from "./test-display-module.mjs";
import {calculationKeys,requestedCalculations} from "./review-overlap.mjs";
import {expectedIntroduction} from "./lesson-introduction.mjs";
import {medianLengths,relativeCuts,givenExpressions,sharedGivens} from "./example-keys.mjs";

const out=process.env.MATHCANVAS_AUDIT_OUTPUT??"outputs/example-reuse";
const {lessons,questionBank,exercises}=catalogue;
const {lessonOperations}=await loadOperations();
const {lessonPath,practiceForGroup,firstPracticeGroup,exercisePromptKey}=await loadContent("../lib/lesson-layout");
const {questionStatement,repairKey,proseLines}=await loadContent("../lib/repair-reading");
const {distinctSteps}=await loadContent("../lib/step-heading");
const {subjectForChapter}=await loadContent("chapters");
const {lessonStarts}=await loadContent("lesson-starts");
const byLesson=Map.groupBy(questionBank,q=>q.lesson);
const originals=Map.groupBy(exercises,q=>q.lesson);
const words=xs=>xs.filter(Boolean).join("\n");
const math=tex=>tex?"$"+tex+"$":"";
const lines=steps=>words(distinctSteps(steps).map(s=>words([s.text,math(s.tex)])));
const chapter=l=>firstPracticeGroup(l)==="core";
const records=JSON.parse(await readFile(new URL("./reviewed-example-reuse.json",import.meta.url),"utf8"));
const sources=new Map(),all=[],retained=[],route=new Map();
for(const l of lessons){
  const {slug}=l,operation=lessonOperations[slug];
  const path=lessonPath(l,originals.get(slug),!!operation&&operation!=="existing");
  route.set(slug,path);
  const intro=expectedIntroduction(l,path.basicsEntry);
  const list=[];
  function add(stage,id,text,exercise){
    if(!text)return;
    const cleaned=text.replace(/\\(?:text)?color\{[^}]+\}/g,"").replace(/\\[,;!]/g," ");
    const keys=calculationKeys(cleaned);
    if(slug==="ma-centroid")medianLengths(keys,text);
    if(exercise)relativeCuts(keys,exercise.steps);
    const inputs=exercise?[questionStatement(exercise)]:proseLines(cleaned);
    list.push({slug,stage,id,keys,text,givens:inputs.map(line=>givenExpressions(line,repairKey)),
      prompt:exercise&&repairKey(questionStatement(exercise)),
      complete:exercise?.kind&&exercisePromptKey(exercise)});
  }
  if(intro.mode==="formula"||intro.mode==="passage"){
    add(intro.mode,slug,words(intro.steps.map(s=>
      words([s.context,s.text,s.question,...(s.formulas??[]).map(math)]))));
  }else if(intro.mode==="visual"){
    const start=lessonStarts[slug];
    add("visual",slug,words([start.goal,...start.steps,start.check]));
  }
  if(intro.mode!=="passage"&&path.basicsEntry==="basics")add("notes",slug,words([...l.introduction,l.rule,math(l.ruleTex)]));
  if(path.tasks.some(t=>t.id==="operation"))add("operation",slug,words(operation.frames.map(f=>typeof f==="string"?f:f.text)));
  for(const [i,e] of l.examples.entries())add("example",e.id??String(i+1),words([questionStatement(e),lines(e.steps)]),e);
  const guided=l.guidedAfterExamples?path.pairs.flat():originals.get(slug).filter(q=>q.stage==="guided");
  for(const q of [...path.warmup,...guided]){
    add(q.stage==="guided"?"guided":"warmup",q.id,words([questionStatement(q),lines(q.steps),q.answer]),q);
  }
  sources.set(slug,list);
}

const summary={lessons:lessons.length,sources:[...sources.values()].flat().length,
  groups:Object.fromEntries(["guided","practice","optional","review"].map(group=>
    [group,{targets:0,recognizedCalculations:0,withExpressions:0,flags:0,questions:0}]))};
for(const l of lessons){
  const {practice}=route.get(l.slug);
  const first=new Set(practiceForGroup(l,firstPracticeGroup(l),practice));
  const priorLessons=[];
  if(chapter(l)){
    for(const earlier of lessons){
      if(earlier.chapter===l.chapter&&!chapter(earlier))priorLessons.push(...sources.get(earlier.slug));
    }
  }
  const here=sources.get(l.slug);
  const after=[...here,...priorLessons];
  const guided=precedingGuided(l,route.get(l.slug),here,originals.get(l.slug));
  const guidedIds=new Set(guided.map(row=>row.question.id));
  const expected=originals.get(l.slug).filter(q=>q.stage==="guided");
  if(guided.length!==expected.length||expected.some(q=>!guidedIds.has(q.id))){
    throw Error("Guided question missing or repeated in lesson order: "+l.slug);
  }
  const targets=[
    ...guided.map(({question,earlier})=>({q:question,group:"guided",compare:[...earlier,...priorLessons]})),
    ...[...practice,...byLesson.get(l.slug).filter(q=>q.stage==="review")].map(q=>({
      q,group:first.has(q)?"practice":q.stage==="review"?"review":"optional",compare:after,
    })),
  ];
  for(const {q,group,compare} of targets){
    const stats=summary.groups[group];
    stats.targets++;
    const prompt=questionStatement(q),key=repairKey(prompt);
    const request=requestedCalculations(prompt,q.answer);
    if(l.slug==="ma-centroid"||q.family.startsWith("ma-centroid-"))medianLengths(request,prompt);
    relativeCuts(request,q.steps);
    const givens=givenExpressions(prompt,repairKey);
    if(request.size)stats.recognizedCalculations++;
    if(sharedGivens(givens,givens))stats.withExpressions++;
    // Keep editorially important comparisons even after a rewrite changes
    // the shared numbers. They do not count as automatic matches.
    const watch=records[q.id]?.watch;
    const start=all.length;
    for(const row of compare){
      const common=[];
      if(row.prompt===key)common.push({
        key:row.complete===exercisePromptKey(q)?"same-task":"same-wording",shown:prompt,asked:prompt});
      for(const [k,asked] of request)if(row.keys.has(k))common.push({key:k,shown:row.keys.get(k),asked});
      if(common.length===0){
        const inputs=row.givens.find(line=>sharedGivens(line,givens));
        if(inputs)common.push({key:"same-inputs",shown:inputs.map(v=>v[1]),asked:givens.map(v=>v[1])});
      }
      if(!common.length&&!watch)continue;
      const entry={subject:subjectForChapter(l.chapter),lesson:l.slug,question:q.id,group,
        from:row.slug,stage:row.stage,source:row.id,common,prompt,answer:q.answer,earlier:row.text};
      if(common.length)all.push(entry);
      else if(watch.includes(exampleReference(entry)))retained.push(entry);
    }
    stats.flags+=all.length-start;
    if(all.length>start)stats.questions++;
  }
}
const review=checkExampleDecisions(all,retained,records,new Map(questionBank.map(q=>[q.id,q])));
summary.decisions={total:review.rows.length,retained:review.rows.filter(r=>!r.detected).length,
  pending:review.pending.length,removed:review.removed.length};
await mkdir(out,{recursive:true});
await writeFile(out+"/retained.json",JSON.stringify(retained,null,2));
await writeFile(out+"/decisions.json",JSON.stringify(review,null,2));
await writeFile(out+"/candidates.json",JSON.stringify(all,null,2));
await writeFile(out+"/summary.json",JSON.stringify(summary,null,2));
console.log(summary);
if(process.argv.includes("--check")&&(review.pending.length||review.removed.length)){
  console.error("Review these comparisons in decisions.json",review.pending,review.removed);
  process.exitCode=1;
}
