// The editorial goal is written once in CURRICULUM_LEARNING_REVIEW.md.
// Join it to the real routing functions, never to a second list of lesson
// stages. Optional browser reports are compared separately with that plan.
import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {loadContent} from './content-module.mjs';
import {loadOperations} from './test-display-module.mjs';
import {checkExampleReading} from './example-reading.mjs';
import {expectedIntroduction,observedIntroduction,checkIntroductionStep} from './lesson-introduction.mjs';

const {lessons,exercises}=await loadContent('lessons');
const {subjectForChapter}=await loadContent('chapters');
const {lessonPath,firstPracticeGroup,practiceForGroup,exercisePromptKey}=await loadContent('../lib/lesson-layout');
const {preparationChecks}=await loadContent('prerequisite-checks');
const {warmupRepairs}=await loadContent('warmup-repairs');
const {distinctSteps}=await loadContent('../lib/step-heading');
const {lessonOperations}=await loadOperations();
const out=process.env.MATHCANVAS_AUDIT_OUTPUT??'outputs/learning-paths';
const doc=await readFile(new URL('../CURRICULUM_LEARNING_REVIEW.md',import.meta.url),'utf8');
const goals=new Map();
for(const row of doc.split(/\r?\n/).filter(s=>s.startsWith('| ['))){
  const match=/^\| \[(.+?)\]\((https:\/\/naoki-kitano\.github\.io\/Math-site\/learn\/([\w-]+)\.html)\) \| (.+?) \| (.+) \|$/.exec(row);
  assert.ok(match,'Check curriculum row '+row);
  const [,title,url,slug,goal,clue]=match;
  assert.ok(!goals.has(slug),'Duplicate curriculum row '+slug);
  goals.set(slug,{title,url,goal,clue});
}
assert.equal(goals.size,lessons.length,'One curriculum row per lesson');
const ids=qs=>qs.map(q=>q.id);
const bySlug=new Map(lessons.map(l=>[l.slug,l]));
const questions=Map.groupBy(exercises,q=>q.lesson);
const entries=new Map();
const repeatedExamples=[];
for(const lesson of lessons){
  const {slug}=lesson;
  const goal=goals.get(slug);
  assert.equal(goal?.title,lesson.title,slug);
  const op=lessonOperations[slug];
  const bank=questions.get(slug);
  // An example is a written solution. Do not count a change of answer
  // format, options or attached diagram as a verbatim copy.
  for(const [index,example] of lesson.examples.entries()){
    const key=exercisePromptKey({...example,kind:'paper'});
    for(const exercise of bank){
      if(exercisePromptKey(exercise)===key){
        repeatedExamples.push({slug,example:index+1,id:exercise.id,stage:exercise.stage});
      }
    }
  }
  const path=lessonPath(lesson,bank,!!op&&op!=='existing');
  const {tasks,basicsEntry,warmup,practice,pairs}=path;
  const group=firstPracticeGroup(lesson);
  const selected=practiceForGroup(lesson,group,practice);
  const guided=lesson.guidedAfterExamples?pairs.flat():bank.filter(q=>q.stage==='guided');
  const prepare=preparationChecks(slug).map(q=>{
    const supplement=bySlug.get(q.lesson)?.supplements.find(s=>s.id===q.repair);
    assert.ok(supplement?.check&&supplement.answer,slug+' '+q.id+' preparation');
    return {...q,answer:q.options[q.correct],supplement};
  });
  const warm=warmup.map(q=>{
    const supplement=warmupRepairs.get(q.id);
    assert.ok(supplement?.check&&supplement.answer,slug+' '+q.id+' warm-up');
    return {...q,supplement};
  });
  const route={entry:tasks[0].id,prepare:ids(prepare),warmup:ids(warmup),afterEntry:basicsEntry,
    guided:ids(guided),practice:ids(selected),exampleCount:lesson.examples.length};
  const unused=bank.filter(q=>q.stage==='ready'&&!warmup.includes(q)&&!practice.includes(q));
  entries.set(slug,{
    slug,subject:subjectForChapter(lesson.chapter),chapter:lesson.chapter,...goal,route,
    tasks:tasks.map(t=>t.id),prepare,warm,intro:expectedIntroduction(lesson,basicsEntry),
    captions:tasks.some(t=>t.id==='operation')?op.frames:[],
    examples:lesson.examples.map((e,i)=>({id:e.id,title:e.title,prompt:e.prompt,tex:e.tex,steps:distinctSteps(e.steps),
      ...(lesson.guidedAfterExamples?{guided:ids(pairs[i])}:{})})),
    practice:practice.map(q=>({id:q.id,prompt:q.prompt,tex:q.tex,options:q.options,
      diagram:q.juniorDiagram,family:q.family,first:selected.includes(q)})),
    group,unusedReady:ids(unused),repeats:[],
  });
}

const ordinary=new Map();
for(const entry of entries.values()){
  if(entry.group==='core')continue;
  const key=entry.chapter;
  if(!ordinary.has(key))ordinary.set(key,new Map());
  const prompts=ordinary.get(key);
  const shown=new Set(entry.route.practice);
  for(const q of questions.get(entry.slug).filter(q=>shown.has(q.id)))
    prompts.set(exercisePromptKey(q),q.id);
}
for(const entry of entries.values()){
  if(entry.group!=='core')continue;
  const prompts=ordinary.get(entry.chapter);
  const items=new Set(entry.practice.map(q=>q.id));
  for(const q of questions.get(entry.slug).filter(q=>items.has(q.id))){
    const previous=prompts?.get(exercisePromptKey(q));
    if(previous)entry.repeats.push({id:q.id,previous,first:entry.route.practice.includes(q.id)});
  }
}

// Do not infer semantic correctness from the absence of a route mismatch.
// The report keeps prompts and repair text for a separate content review.
const observations=[];
for(const dir of process.argv.slice(2)){
  const run=JSON.parse(await readFile(join(dir,'report.json'),'utf8'));
  const seen=new Set();
  for(const row of run.lessons){
    assert.ok(!seen.has(row.slug),'Repeated browser record '+row.slug);
    seen.add(row.slug);
    const {route,intro,captions}=entries.get(row.slug);
    const frames=row.states.filter(s=>/^operation-\d+$/.test(s.kind));
    assert.deepEqual(frames.map(s=>s.caption),captions.map(t=>t.replace(/\s/g,'')),row.slug+' captions '+dir);
    assert.equal(observedIntroduction(row),intro.mode,row.slug+' introduction '+dir);
    const taught=row.states.filter(s=>s.reading||s.formulaStep);
    assert.equal(taught.length,intro.steps.length,row.slug+' explanation length '+dir);
    taught.forEach((s,i)=>{
      assert.equal(s.kind,'basics-'+i,row.slug+' explanation step '+dir);
      assert.deepEqual(checkIntroductionStep(intro,i,s.reading??s.formulaStep),[],row.slug+' '+s.kind+' '+dir);
    });
    if(run.workedSteps!==undefined){
      for(const [index,example]of entries.get(row.slug).examples.entries()){
        const read=row.states.filter(s=>s.kind.startsWith('example-'+index+'-')&&s.worked);
        assert.deepEqual(checkExampleReading(example,read.map(s=>s.worked)),[],row.slug+' example '+(index+1)+' '+dir);
      }
    }
    const keys=['entry','prepare','warmup','afterEntry','exampleCount'];
    if(run.fullWalk){
      keys.push('guided','practice');
      assert.equal(row.finish,'help',row.slug+' did not finish');
      const panes=[...row.states.map(s=>s.pane),row.finish];
      const actual=panes.filter((p,i)=>p!==panes[i-1]);
      assert.deepEqual(actual,entries.get(row.slug).tasks,row.slug+' task order '+dir);
    }
    for(const key of keys)assert.deepEqual(row[key],route[key],row.slug+' '+key+' '+dir);
  }
  assert.equal(seen.size,run.expectedLessons,dir);
  assert.equal(run.errorCount,0,dir);
  assert.equal(run.problemStates,0,dir);
  observations.push({engine:run.engine,version:run.version,viewport:run.viewport,lessons:seen.size,states:run.states,
    workedSteps:run.workedSteps,fullWalk:!!run.fullWalk,wholeSite:seen.size===entries.size});
}
const items=[...entries.values()];
const chapters=items.filter(e=>e.group==='core');
const firstRepeats=chapters.flatMap(c=>c.repeats).filter(r=>r.first);
const stats={
  lessons:items.length,examples:items.flatMap(l=>l.examples).length,exercises:exercises.length,
  introductions:Object.fromEntries(['formula','passage','visual','example'].map(k=>[k,items.filter(l=>l.intro.mode===k).length])),
  operationLessons:items.filter(l=>l.captions.length).length,operationFrames:items.flatMap(l=>l.captions).length,
  preparation:items.flatMap(l=>l.prepare).length,warmups:items.flatMap(l=>l.warm).length,
  guided:items.flatMap(l=>l.route.guided).length,practice:items.flatMap(l=>l.route.practice).length,
  legacyReadyOffRoute:items.flatMap(l=>l.unusedReady).length,
  chapters:chapters.length,chapterCore:chapters.flatMap(c=>c.route.practice).length,
  chapterBank:chapters.flatMap(c=>c.practice).length,chapterRepeats:chapters.flatMap(c=>c.repeats).length,
  chapterCoreRepeats:firstRepeats.length,exampleRepeats:repeatedExamples.length,
};
await mkdir(out,{recursive:true});
await writeFile(join(out,'paths.json'),JSON.stringify({stats,observations,repeatedExamples,lessons:items},null,2));
console.log({stats,observations});
assert.deepEqual(firstRepeats,[],'A chapter opener repeats an ordinary problem');
assert.deepEqual(repeatedExamples,[],'A written exercise repeats a worked example from the same lesson');
