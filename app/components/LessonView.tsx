"use client";
import type {OpeningPicture} from "../content/opening-pictures";
import {FirstPicture,PictureFrame,PictureLoading,PictureStep} from "./PictureStatus";
import type {Lesson} from "../content/lessons";
import {StudyLoading,StudyMaterials,useMaterials} from "./Materials";
import {directory} from "../lib/directory";
import type {StudyUnit} from "../lib/materials";
import LearningProgress from "./LearningProgress";
import {returnToQuestion,reviewLesson} from "../lib/return-to-question";
import ReturnQuestion from "./ReturnQuestion";
import TargetedReview from "./TargetedReview";
import LessonHelp from "./LessonHelp";
import Preparation from "./Preparation";
import {sitePath} from "../lib/site-path";
import {useQuery} from "../lib/use-query";
import {stepPicture,comparisonPictures} from "./StepPicture";
import MathBSimulation from "./MathBSimulation";
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Link from "./SiteLink";
import { chapters, subjectForChapter,subjectPath } from "../content/chapters";
import {operationAnchor,type OperationOpening} from "../lib/lesson-operation";
import {afterRepair,firstPracticeGroup,lessonPath,lessonQueue,practiceForGroup,type AfterRepair} from "../lib/lesson-layout";
import {useProgress} from "./Progress";
import {LessonQueue} from "./LessonQueue";
import {distinctSteps} from "../lib/step-heading";
import {openingFrame} from "./OpeningVisual";
import { Formula, MathText } from "./MathText";
import { Practice } from "./Practice";
import BasicReader from "./BasicReader";
import SubjectOperation, {preloadOperation} from "./SubjectOperation";
import LearningStepControls from "./LearningStepControls";
import ExampleSteps from "./ExampleSteps";
import FormulaCorrespondence from "./FormulaCorrespondence";
import type {MathTableData} from "./MathTable";
import type {FormulaLesson} from "../content/formula-correspondence";
import type { LessonStart } from "../content/lesson-starts";
import {relationStarts} from "../content/relation-lessons";
import ExampleDiagram from "./ExampleDiagram";
import LessonTables from "./LessonTables";
import {functionVisualSteps} from "./Math3FunctionDiagrams";

import {illustratedStep} from "../lib/example-diagram-order";
import {panels,preloadPanels} from "./pictures/library";
import {conceptKinds,visualExplorer,lessonPanels} from "../lib/lesson-pictures";

const {ConceptExplorer,VisualLessonExplorer,ParabolaExplorer,UnitCircleExplorer,UnitCircleCoordinates}=panels;
type LessonProps={lesson:Lesson;firstPicture?:OpeningPicture;operation?:OperationOpening;formula?:FormulaLesson;tables?:MathTableData[];start?:LessonStart};

// A static lesson file always contains its first task. A fragment may instead
// point to a later task or back from help. Mark only this script before paint,
// without copying URL text into the document or delaying the ordinary entry.
const markLessonLink='if(location.hash&&location.hash!=="#main")document.currentScript?.setAttribute("data-lesson-link","")';

export default function LessonView({unit,...props}:LessonProps&{unit:StudyUnit}) {
  const params=useQuery();
  const slugs=["from","guide"].flatMap(key=>{
    const source=directory.question(params.get(key)??"");
    return source?[source.lesson]:[];
  });
  return <>
    <script suppressHydrationWarning dangerouslySetInnerHTML={{__html:markLessonLink}}/>
    <StudyMaterials initial={unit} slugs={slugs}><LessonContent {...props}/></StudyMaterials>
  </>;
}

function LessonReference({title,children}:{title:string;children:ReactNode}) {
  const saved=useRef<number|null>(null);
  return <details className="supplement original-explanation" onToggle={event=>{
    const notes=event.currentTarget;
    if (event.target!==notes) return;
    if (!notes.getClientRects().length) return;
    // On a short screen the entire passage can open below the controls.
    // Move only on a toggle. Leave subsequent reading and scrolling alone.
    if (!notes.open) {
      if (saved.current!==null) window.scrollTo({top:saved.current,behavior:"instant"});
      saved.current=null;
      return;
    }
    saved.current=window.scrollY;
    const controls=notes.parentElement?.querySelector(".learning-step-controls");
    const top=(document.querySelector(".topbar")?.getBoundingClientRect().bottom??0)+8;
    const bottom=(controls&&getComputedStyle(controls).position==="fixed"
      ? controls.getBoundingClientRect().top : window.innerHeight)-8;
    const box=notes.getBoundingClientRect();
    if (box.top>=top && box.bottom<=bottom) return;
    // Keep a whole drawing or formula with its explanation if both fit.
    let start=box.top;
    const steps=notes.previousElementSibling?.querySelectorAll(
      ":scope > h3,:scope > [data-step-content],.formula-correspondence-readout > .structure-diagram,"+
      ".formula-correspondence-readout > .formula-correspondence-lines,:scope > [data-step-content] > .start-check"
    );
    for (const step of Array.from(steps??[])) {
      const part=step.getBoundingClientRect();
      if (part.height && box.bottom-part.top<=bottom-top) {
        start=part.top;
        break;
      }
    }
    window.scrollBy({top:start-top,behavior:"instant"});
  }}>
    <summary>{title}</summary>
    {children}
  </details>;
}

function LessonContent({lesson,operation,formula,tables,start,firstPicture}:LessonProps) {
  const hasOperation=!!operation;
  const {knownExercise,knownReviewOf,exerciseById,exercises,diagnosticTarget,validDiagnosticTrail}=useMaterials();
  const subject=subjectForChapter(lesson.chapter),hasFormula=!!formula;
  useEffect(()=>{
    void preloadPanels(lessonPanels(lesson.slug,lesson.chapter,formula)).catch(()=>{});
  },[lesson,formula]);
  const collectFormulaNotes=hasFormula;
  const hasPacedVisual=Object.hasOwn(relationStarts,lesson.slug)||["jr-linear-equation","mc-vector-sum","mc-complex-rotation","rational","trig-unit-circle","trig-angle-change","m1-parabola-translation","m1-linear-inequalities","m1-interval-extrema"].includes(lesson.slug);
  // The page already names the lesson. Only keep a second visible heading
  // when it introduces a distinct idea in the passage.
  const useLessonTitle=!hasFormula&&!hasPacedVisual&&(!lesson.basicsTitle||lesson.basicsTitle===lesson.title);
  const pacedBasics=!start;
  const defaultGroup=firstPracticeGroup(lesson);
  const {attempts}=useProgress();
  const [rejoined,setRejoined]=useState<AfterRepair>();
  const startAt=(id:string,group?:string)=>rejoined?.task===id&&rejoined.group===group?rejoined.startAt:undefined;
  const [practiceGroup,setPracticeGroup]=useState<string>(defaultGroup);
  const [visitedGroups,setVisitedGroups]=useState<Set<string>>(()=>new Set([defaultGroup]));
  const [remaining,setRemaining]=useState<string[]>([]);
  const selectGroup=(group:string)=>{
    setVisitedGroups(old=>old.has(group)?old:new Set([...old,group]));
    setPracticeGroup(group);
  };
  const [taskProgress,setTaskProgress]=useState<Record<string,number>>({});
  const hasReader=pacedBasics&&!hasFormula&&!hasPacedVisual;
  const reportProgress=(id:string,value:number)=>{const progress=Math.max(0,Math.min(1,value));setTaskProgress(old=>old[id]===progress?old:{...old,[id]:progress});};
  const [exampleProgress,setExampleProgress]=useState<Record<number,{step:number;complete:boolean}>>({});
  const params=useQuery(),queryKey=params.toString();
  const origin=knownExercise(params.get("from"));
  const targetQuestion=knownExercise(params.get("exercise"));
  const guide=knownExercise(params.get("guide"))??origin;
  const target=diagnosticTarget(lesson.slug,params.get("trail"),guide);
  const originReview=knownReviewOf(params.get("fromReview"),origin);
  const lessonItems=exercises.filter(e=>e.lesson===lesson.slug);
  const list=(stage:string)=>lessonItems.filter(e=>e.stage===stage).map(exercise=>({exercise}));
  const path=lessonPath(lesson,lessonItems,hasOperation);
  const {tasks,warmup,practice,hasPrep,hasWarmup,basicsEntry,pairs}=path;
  const guided=(i:number)=>pairs[i].map(exercise=>({exercise}));
  const hasExtra=subject!=="数学II"&&list("review").length>0;
  const groups=[{id:"core",title:"章の要点"},...lesson.practiceGroups??[],{id:"all",title:"すべて"}];
  const groupItems=(id:string)=>id==="remaining"
    ? remaining.map(id=>exerciseById[id])
    : practiceForGroup(lesson,id,practice);
  const initial=tasks[0].id;
  const [selected,setTask]=useState<string>(),[visited,setVisited]=useState<Set<string>>(()=>new Set([initial]));
  const task=selected??initial;
  const operationNext=tasks[tasks.findIndex(t=>t.id===task)+1]?.id==="operation";
  useEffect(()=>{
    if(operationNext)preloadOperation(subject);
  },[operationNext,subject]);
  const [lastTask,setLastTask]=useState<string|null>(null);
  const chapterLessons=directory.titles.filter(l=>l.chapter===lesson.chapter),position=chapterLessons.findIndex(l=>l.slug===lesson.slug);
  const previous=chapterLessons[position-1],next=chapterLessons[position+1];
  const visit=(id:string)=>{setVisited(old=>old.has(id)?old:new Set([...old,id]));setTask(id);};
  const go=(id:string,rejoin=false)=>{
    const item=tasks.find(t=>t.id===id)??(id==="practice-extra"&&hasExtra?{id,hash:"practice-extra"}:id==="return"&&targetQuestion?.lesson===lesson.slug?{id,hash:"return-question"}:id==="target"&&target?{id,hash:"targeted-review"}:undefined);
    if(!item)return;
    // A repaired exercise has rejoined the lesson. Remove only the detour
    // from the new history entry, so browser Back still reaches the retry.
    const url=new URL(window.location.href);
    if(rejoin)for(const name of ["exercise","afterHelp","queue"])url.searchParams.delete(name);
    url.hash=item.hash;
    window.history.pushState({...window.history.state,mathcanvasFrom:task},"",url);
    setLastTask(task);visit(id);
    requestAnimationFrame(()=>{const pane=document.querySelector<HTMLElement>('.task-pane:not([hidden])'),heading=Array.from(pane?.querySelectorAll<HTMLElement>("h2,h3")??[]).find(element=>element.getClientRects().length>0)??pane;if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}});
  };
  useLayoutEffect(()=>{
    const sync=()=>{
      // useQuery first returns its server snapshot. Only select a task once
      // its question, review owner and queue refer to this URL together.
      if(queryKey!==new URLSearchParams(window.location.search).toString())return;
      let hash="";try{hash=decodeURIComponent(window.location.hash.slice(1));}catch{/* Invalid fragments fall back to the first task. */}
      let id=tasks.find(t=>t.hash===hash)?.id;
      if(hash==="ready")id=hasPrep?"prepare":hasWarmup?"warmup":basicsEntry;
      if(hash==="basics"||(hash===operationAnchor&&!hasOperation)||(hash==="warmup"&&!hasWarmup))id=basicsEntry;
      if(hash==="examples")id="example-0";
      if(hash==="guided")id=tasks.find(t=>t.id.startsWith("guided"))?.id;
      if(hash==="practice-extra"&&hasExtra)id="practice-extra";
      if(hash==="return-question"&&targetQuestion?.lesson===lesson.slug)id="return";
      if(hash==="targeted-review"&&target)id="target";
      // A saved help link can outlive a change of prerequisite. Follow a
      // still valid trail to its new lesson. For a retired trail restore
      // the pending question, never the first task of an unrelated lesson.
      if(hash==="targeted-review"&&!target&&origin&&params.has("trail")){
        const trail=validDiagnosticTrail(params.get("trail"),guide);
        const destination=trail.at(-1)?.lesson;
        const queueId=params.get("queue")?.slice(0,80);
        const href=destination&&guide
          ?reviewLesson(destination,guide,origin,originReview,trail.map(c=>c.id),queueId)
          :returnToQuestion(origin,originReview,undefined,undefined,queueId);
        window.location.replace(sitePath(href));
        return;
      }
      if(lesson.supplements.some(s=>s.id===hash))id="help";
      setLastTask(typeof window.history.state?.mathcanvasFrom==="string"?window.history.state.mathcanvasFrom:null);
      visit(id??initial);
    };
    sync();window.addEventListener("hashchange",sync);window.addEventListener("popstate",sync);
    return()=>{window.removeEventListener("hashchange",sync);window.removeEventListener("popstate",sync);};
    // The task list is derived from the current lesson; query changes may select a review route.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[lesson.slug,queryKey]);
  // Position the pane before each reader measures its step. A later parent
  // scroll would push the foot of a tall first step back under the controls.
  useLayoutEffect(()=>{
    if(!selected)return;
    const isOpeningTask=task===initial&&!window.location.hash;
    if(isOpeningTask&&task!=="prepare"&&task!=="warmup")return;
    const pane=document.querySelector<HTMLElement>(".task-pane:not([hidden])");
    const bar=pane?.querySelector<HTMLElement>(".learning-step-controls");
    if(isOpeningTask&&pane&&pane.getBoundingClientRect().bottom<=(bar?.getBoundingClientRect().top??window.innerHeight))return;
    const anchor=document.querySelector<HTMLElement>(".focused-layout .lesson-body")??pane;
    const topbar=document.querySelector<HTMLElement>(".topbar");
    if(anchor)window.scrollTo({top:Math.max(0,anchor.getBoundingClientRect().top+window.scrollY-(topbar?.offsetHeight??66)-12),behavior:"instant"});
  },[task,initial,selected]);
  const show=(id:string)=>visited.has(id)||task===id;
  const index=tasks.findIndex(t=>t.id===task),before=task==="help"&&lastTask==="practice-extra"?{id:"practice-extra",label:"別の問題",hash:"practice-extra"}:tasks[index-1];
  const exampleIndex=task.startsWith("example-")?Number(task.slice("example-".length)):-1;
  const flowFor=(id:string)=>{const at=tasks.findIndex(t=>t.id===id);return {onContinue:tasks[at+1]?()=>go(tasks[at+1].id):undefined,onBack:at>0?()=>go(tasks[at-1].id):undefined,onProgressChange:(value:number)=>reportProgress(id,value)};};
  const basicsFlow=flowFor("basics");
  const frame=initial==="basics"?openingFrame(lesson.slug):undefined;
  const opening=!selected&&initial==="basics";
  const pending=opening&&!!(frame||formula?.steps[0]?.diagram||lesson.slug==="logarithm-base-change");
  const preview=frame?.(<PictureLoading/>,<LearningStepControls onNext={basicsFlow.onContinue}/>);
  const fraction=taskProgress[task]??(exampleIndex>=0&&distinctSteps(lesson.examples[exampleIndex]?.steps??[]).length<=1?1:0);
  const progress=index<0?0:Math.min(100,Math.round(100*(index+fraction)/Math.max(1,tasks.length-1)));
  const afterPrep=hasWarmup?"warmup":basicsEntry;
  const queue=origin||task==="return"||task==="target"
    ?params.get("queue")?.slice(0,80):lessonQueue(task,practiceGroup);
  const originHref=origin?returnToQuestion(origin,originReview,undefined,undefined,queue):null;
  const continuation=task==="return"&&targetQuestion&&!origin&&!params.has("reviewOf")&&params.get("afterHelp")==="1"
    ?afterRepair(lesson,lessonItems,path,queue,targetQuestion,attempts,exerciseById,directory.statement):undefined;
  const rejoin=continuation?()=>{
    if(continuation.remaining)setRemaining(continuation.remaining);
    if(continuation.group)selectGroup(continuation.group);
    setRejoined(continuation);
    go(continuation.task,true);
  }:undefined;
  return <LessonQueue value={queue}><main id="main" data-resolving-lesson={!selected||undefined} data-learning={task!=="help"||undefined} data-preparing={task==="warmup"||task==="prepare"||undefined}>
  {!selected&&<StudyLoading/>}
  <section className="hero focused-hero"><div className="breadcrumb"><Link href={subjectPath(subject)}>{subject}</Link> / {lesson.chapter}</div><h1 id="lesson-title">{lesson.title}</h1><p><MathText text={lesson.description}/></p></section>
  <div className="wrap focused-layout"><div className="lesson-body">
    {index>=0&&<LearningProgress percent={progress} label="この教材の進み具合" description={tasks[index].label}/>}
    {originHref&&task!=="return"&&task!=="target"&&<div className="actions"><Link className="button secondary" href={originHref}>元の問題に戻る</Link></div>}
    {!originHref&&targetQuestion?.lesson===lesson.slug&&task!=="return"&&<div className="actions"><button className="button secondary" onClick={()=>go("return")}>元の問題に戻る</button></div>}
    {show("return")&&<div className="task-pane" data-task-pane="return" hidden={task!=="return"}><ReturnQuestion slug={lesson.slug} onComplete={rejoin}/></div>}
    {show("target")&&<div className="task-pane" data-task-pane="target" hidden={task!=="target"}><TargetedReview slug={lesson.slug}/></div>}
    {hasPrep&&show("prepare")&&<section className="block task-pane" id="ready" data-task-pane="prepare" hidden={task!=="prepare"}><Preparation slug={lesson.slug} onComplete={()=>go(afterPrep)} onProgressChange={value=>reportProgress("prepare",value)}/></section>}
    {hasWarmup&&show("warmup")&&<section className="block task-pane" id="warmup" data-task-pane="warmup" hidden={task!=="warmup"}><h2>ウォームアップ</h2><Practice startAt={startAt("warmup")} active={task==="warmup"} label="ウォームアップ" items={warmup.map(exercise=>({exercise}))} onComplete={()=>go(basicsEntry)} onBack={flowFor("warmup").onBack} onProgressChange={flowFor("warmup").onProgressChange}/></section>}
    {show("basics")&&<section className="block task-pane" id="basics" data-task-pane="basics" aria-labelledby={useLessonTitle?"lesson-title":undefined} hidden={task!=="basics"}><PictureStep opening={pending}>
      {!hasFormula&&!hasPacedVisual&&!useLessonTitle&&<h2>{lesson.basicsTitle}</h2>}
      {start?(!hasFormula&&!hasPacedVisual&&<div className="lesson-start"><p><MathText text={start.goal}/></p>{start.steps.length>0&&<ol>{start.steps.map((step,i)=><li key={i}><MathText text={step}/></li>)}</ol>}</div>):hasReader?<BasicReader key={lesson.slug} figures={lesson.readingFigures} slug={lesson.slug} introduction={lesson.introduction} rule={lesson.rule} {...basicsFlow}/>:!hasFormula&&!hasPacedVisual&&lesson.introduction.map((p,i)=><p key={i}><MathText text={p}/></p>)}
      <FirstPicture.Provider value={frame?firstPicture:undefined}>
      {opening&&preview?preview:<PictureFrame.Provider value={frame}>
      {lesson.slug==="trig-unit-circle"&&<UnitCircleCoordinates {...basicsFlow}/>}{lesson.slug==="trig-angle-change"&&<UnitCircleExplorer {...basicsFlow}/>}{lesson.slug==="m1-parabola-translation"&&<ParabolaExplorer {...basicsFlow}/>}
      {Object.hasOwn(conceptKinds,lesson.slug)&&!((subject==="数学A"||subject==="数学B")&&hasFormula)&&<ConceptExplorer slug={lesson.slug} {...basicsFlow}/>}{!hasFormula&&visualExplorer(lesson.slug)&&<VisualLessonExplorer slug={lesson.slug} {...(hasPacedVisual?basicsFlow:{})}/>}
      </PictureFrame.Provider>}
      </FirstPicture.Provider>
      {hasFormula&&<FormulaCorrespondence firstPicture={firstPicture} opening={opening} data={formula} key={lesson.slug} slug={lesson.slug} {...basicsFlow}/>}
      {!hasFormula&&!hasPacedVisual&&!hasReader&&<LearningStepControls onPrevious={basicsFlow.onBack} onNext={basicsFlow.onContinue}/>}
      {collectFormulaNotes?(taskProgress.basics===1&&<LessonReference title={lesson.slug==="mb-survey-simulation"?"硬貨を投げて確かめる":"公式と資料"}>
        {subject==="数学B"&&<MathBSimulation slug={lesson.slug}/>}
        {lesson.introduction.map((text,i)=><p key={i}><MathText text={text}/></p>)}
        <p><MathText text={lesson.rule}/></p>
        <LessonTables tables={tables}/>
      </LessonReference>):start&&<>{!hasFormula&&!hasPacedVisual&&<p className="start-check"><MathText text={start.check}/></p>}<LessonReference title="定義・公式とその根拠を読む">{lesson.introduction.map((p,i)=><p key={i}><MathText text={p}/></p>)}<p><MathText text={lesson.rule}/></p></LessonReference></>}
      {!collectFormulaNotes&&subject!=="数学B"&&<LessonTables tables={tables} folded/>}
    </PictureStep></section>}
    {operation&&show("operation")&&<section className="block task-pane" id={operationAnchor} data-task-pane="operation" hidden={task!=="operation"}>
      <SubjectOperation opening={operation} key={lesson.slug} slug={lesson.slug} subject={subject} {...flowFor("operation")}/>
    </section>}
    {lesson.examples.map((e,i)=>{
      const figure={slug:lesson.slug,index:i,exampleId:e.id};
      const comparisons=comparisonPictures(e.steps,e.id??i);
      const picture=comparisons?null:stepPicture(e.steps,e.id??i);
      const visualAfter=picture?.after??illustratedStep(lesson.slug,i);
      const visualSteps=comparisons?[]:picture?[picture.node]:visualAfter!==undefined
        ? [<ExampleDiagram key={e.id??i} {...figure}/>]
        : functionVisualSteps(lesson.slug,i);
      const id=`example-${i}`,guidedId=`guided-${i}`,pair=guided(i),afterExample=tasks[tasks.findIndex(t=>t.id===id)+1];
      return <Fragment key={e.id??i}>
        {show(id)&&<section className="block task-pane" id={i===0?"examples":`example-${i+1}`} data-task-pane={id} hidden={task!==id}><article className="example" id={i===0?"first-example":undefined}><h2>{e.title}</h2><p><MathText text={e.prompt}/></p>{e.tex&&<Formula tex={e.tex} display equations/>}<ExampleSteps contextTitle={e.title} steps={e.steps} comparisons={comparisons} visualSteps={visualSteps} visualAfter={visualAfter} pairWithStep={picture?.pair??(visualAfter!==undefined)} {...flowFor(id)} onStepChange={(step,complete)=>setExampleProgress(old=>({...old,[i]:{step,complete}}))}>
          {!visualSteps.length&&!comparisons&&<ExampleDiagram {...figure} step={exampleProgress[i]?.step??0}
            complete={exampleProgress[i]?.complete??(distinctSteps(e.steps).length<=1)}/>}
        </ExampleSteps></article></section>}
        {lesson.guidedAfterExamples&&pair.length>0&&show(guidedId)&&<section className="block task-pane" id={i===0?"guided":`guided-${i+1}`} data-task-pane={guidedId} hidden={task!==guidedId}><h2>一緒に解く</h2><Practice startAt={startAt(guidedId)} active={task===guidedId} items={pair} label="一緒に解く" onBack={flowFor(guidedId).onBack} onProgressChange={flowFor(guidedId).onProgressChange} onComplete={afterExample&&tasks[tasks.findIndex(t=>t.id===guidedId)+1]?()=>go(tasks[tasks.findIndex(t=>t.id===guidedId)+1].id):undefined}/></section>}
      </Fragment>;
    })}
    {!lesson.guidedAfterExamples&&list("guided").length>0&&show("guided-all")&&<section className="block task-pane" id="guided" data-task-pane="guided-all" hidden={task!=="guided-all"}><h2>一緒に解く</h2><Practice startAt={startAt("guided-all")} active={task==="guided-all"} items={list("guided")} label="一緒に解く" onBack={flowFor("guided-all").onBack} onProgressChange={flowFor("guided-all").onProgressChange} onComplete={()=>go(tasks.some(t=>t.id==="practice")?"practice":"help")}/></section>}
    {practice.length>0&&show("practice")&&<section className="block task-pane" id="practice" data-task-pane="practice" hidden={task!=="practice"}>
      <h2>{practiceGroup==="core"?"章の要点を確かめる":"自分で解く"}</h2>
      {defaultGroup==="core"&&<details className="supplement"><summary>練習する内容を選ぶ</summary>
        <div className="page-tools" role="group" aria-label="確認する内容">{groups.map(g=>
          <button className={"button "+(practiceGroup===g.id?"":"secondary")} aria-pressed={practiceGroup===g.id} key={g.id} onClick={e=>{
            selectGroup(g.id);
            e.currentTarget.closest("details")?.removeAttribute("open");
            requestAnimationFrame(()=>document.querySelector<HTMLElement>("#practice [data-practice-group]:not([hidden]) h3")?.focus({preventScroll:true}));
          }}><MathText text={g.title}/></button>
        )}</div>
      </details>}
      {[...visitedGroups].map(group=>
        <div key={group} data-practice-group={group} hidden={practiceGroup!==group}>
          <Practice startAt={startAt("practice",group)} key={group==="remaining"?remaining.join(","):group} items={groupItems(group).map(exercise=>({exercise}))}
            label="自分で解く" resume={group!=="remaining"} active={practiceGroup===group&&task==="practice"}
            onBack={flowFor("practice").onBack} onProgressChange={flowFor("practice").onProgressChange}
            onComplete={()=>go("help")} onExtra={hasExtra?()=>go("practice-extra"):undefined} onStop={()=>go("help")}/>
        </div>)}
    </section>}
    {hasExtra&&show("practice-extra")&&<section className="block task-pane" id="practice-extra" data-task-pane="practice-extra" hidden={task!=="practice-extra"}><h2>別の問題</h2><Practice startAt={startAt("practice-extra")} active={task==="practice-extra"} items={list("review")} label="追加練習" onBack={()=>go("practice")} onComplete={()=>go("help")}/></section>}
    {show("help")&&<div className="task-pane" data-task-pane="help" hidden={task!=="help"}><LessonHelp
      key={lesson.slug+":"+practiceGroup} lesson={lesson} items={lessonItems}
      pending={[origin,guide,targetQuestion,originReview?exerciseById[originReview]:undefined,
        knownExercise(targetQuestion?.pairedReviewOf??params.get("reviewOf"))]}
      chapterPractice={defaultGroup==="core"?practice:undefined}
      onContinue={ids=>{
        // Freeze the unanswered set on entry. A preview or answer must never
        // remove the current question while its solution is being read.
        setRemaining(ids);selectGroup("remaining");go("practice");
      }}/>{hasExtra&&<button className="text-link" onClick={()=>go("practice-extra")}>別の問題を解く</button>}<nav className="actions" aria-label="学習ページの移動">{previous&&<Link className="button secondary" href={"/learn/"+previous.slug}>← {previous.title}</Link>}{next&&<Link className="button" href={"/learn/"+next.slug}>{next.title} →</Link>}</nav><Link className="text-link" href={subjectPath(subject)+"#"+chapters.find(c=>c.name===lesson.chapter)?.id}>{subject}の学習一覧へ戻る</Link></div>}
    {task==="help"&&before&&<LearningStepControls onPrevious={()=>go(before.id)}/>}
  </div></div></main></LessonQueue>;
}
