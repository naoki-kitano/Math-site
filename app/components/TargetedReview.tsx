"use client";

import {LessonQueue} from "./LessonQueue";
import {useContext,useRef,useState} from "react";
import {questionBank,type Exercise} from "../content/lessons";
import {diagnosticTarget} from "../content/diagnostic-paths";
import {prerequisitesOf,type PrerequisiteCheck} from "../content/prerequisite-checks";
import {repairForCheck} from "../content/targeted-repair";
import {knownExercise,knownReviewOf} from "../content/foundation-links";
import {useQuery} from "../lib/use-query";
import {useStepAlignment} from "../lib/use-step-alignment";
import {returnToQuestion,reviewLesson} from "../lib/return-to-question";
import {sitePath} from "../lib/site-path";
import {DiagnosticSequence} from "./ReviewGuide";
import {answerGraph} from "./ExerciseAnswerDiagram";
import {repairPages} from "../lib/repair-reading";
import {RepairPassage,MoreExamples} from "./RepairPassage";
import {Practice} from "./Practice";
import Link from "./SiteLink";

type TargetProps={
  check:PrerequisiteCheck;
  trail:PrerequisiteCheck[];
  guide:Exercise;
  origin:Exercise;
  attribution?:string;
};

function Target({check,trail,guide,origin,attribution}:TargetProps){
  const [position,setPosition]=useState(0);
  const [view,setView]=useState<"read"|"deeper"|"practice">("read");
  const panel=useRef<HTMLElement>(null);
  const pending=[guide,origin,knownExercise(attribution??null,questionBank)];
  const {repair,practice,answerQuestion}=repairForCheck(check,pending);
  const diagram=answerQuestion?answerGraph(answerQuestion):null;
  const pages=repairPages(repair,!!diagram);
  const last=pages.length-1,page=pages[position];
  const prior=trail.at(-2);
  const deeper=prerequisitesOf(check,null);
  const prefix=trail.map(c=>c.id);
  const queue=useContext(LessonQueue);
  const rootURL=returnToQuestion(origin,attribution,undefined,undefined,queue);
  const backURL=prior
    ?reviewLesson(prior.lesson,guide,origin,attribution,prefix.slice(0,-1),queue)
    :returnToQuestion(guide,guide.id===origin.id?attribution:undefined,origin,attribution,queue);
  const label=prior?"ひとつ前へ":guide.id===origin.id?"元の問題に戻る":"前の問いに戻る";
  const backLink=(slot:string)=><Link href={backURL} className={`button ${slot}`}
    aria-label={prior?`ひとつ前へ：${prior.title}`:label}>{label}</Link>;
  useStepAlignment(panel,position,view==="read",true);
  const go=(step:number)=>{
    setPosition(step);
    setView("read");
    requestAnimationFrame(()=>panel.current?.querySelector<HTMLElement>("[data-step-content]")?.focus({preventScroll:true}));
  };

  return <section ref={panel} className="block targeted-review repair-reading" id="targeted-review"
    data-probe={check.id} data-view={view} data-stage={position} data-last={last} aria-label="いま必要な復習">
    {view==="read"&&<>
      <RepairPassage key={position} title={repair.title} check={answerQuestion} page={page} diagram={diagram}/>
      {position===0&&deeper.length>0&&<button className="text-link" onClick={()=>setView("deeper")}>必要な基礎を確かめる</button>}
      {position===last&&practice.length>0&&<button className="text-link" onClick={()=>setView("practice")}>別の問題で確かめる</button>}
      {position===last&&<MoreExamples repair={repair}/>}
      <div className="actions learning-step-controls">
        {position===0?backLink("secondary step-previous"):
          <button className="button secondary step-previous" onClick={()=>go(position-1)}>前へ</button>}
        {position===last?backLink("step-next"):
          <button className="button step-next" onClick={()=>go(position+1)}>{page.part==="check"?"答え合わせ":"次へ"}</button>}
      </div>
    </>}
    {view==="practice"&&<Practice items={practice.map(exercise=>({exercise,afterHelp:true}))} label="戻って確かめる練習"
      onBack={()=>go(last)} onComplete={()=>window.location.assign(sitePath(backURL))}/>}
    {view==="deeper"&&<DiagnosticSequence checks={deeper} exercise={guide}
      reviewOf={guide.id===origin.id?attribution:undefined} prefix={prefix} onDone={()=>go(0)}/>}
    {backURL!==rootURL&&<Link className="text-link return-origin" href={rootURL}>元の問題に戻る</Link>}
  </section>;
}

export default function TargetedReview({slug}:{slug:string}){
  const params=useQuery(),origin=knownExercise(params.get("from"),questionBank);
  const guide=knownExercise(params.get("guide"),questionBank)??origin;
  const target=diagnosticTarget(slug,params.get("trail"),guide);
  if(!target||!guide)return null;
  const attribution=knownReviewOf(params.get("fromReview"),origin,questionBank);
  return <Target key={guide.id+":"+target.trail.map(c=>c.id).join(",")} {...target}
    guide={guide} origin={origin??guide} attribution={attribution}/>;
}
