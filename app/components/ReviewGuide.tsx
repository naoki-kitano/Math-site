"use client";
import {useEffect,useId,useRef,useState} from "react";
import {exercises,lessons,exerciseById,type Exercise,type Lesson} from "../content/lessons";
import {type ReviewCheck} from "../content/review-checks";
import {prerequisitesOf,type PrerequisiteCheck} from "../content/prerequisite-checks";
import {diagnosticChecksFor} from "../content/diagnostic-paths";
import {knownExercise,knownReviewOf,warmupRepairFor} from "../content/foundation-links";
import {useQuery} from "../lib/use-query";
import {MathText,Formula} from "./MathText";
import Link from "./SiteLink";
import type {WarmupRepair} from "../content/warmup-repairs";
import {useStepAlignment} from "../lib/use-step-alignment";
import LearningStepControls from "./LearningStepControls";
import WarmupDiagram from "./WarmupDiagram";
import ExerciseAnswerDiagram from "./ExerciseAnswerDiagram";

export function CheckCard({check,onResult,initialResult,advance}:{check:ReviewCheck;onResult:(correct:boolean,choice:number|null)=>void;initialResult?:{choice:number|null};advance?:{label:string;run:()=>void}}){
 const [choice,setChoice]=useState<number|null>(initialResult?.choice??null),[done,setDone]=useState(!!initialResult);
 const id=useId();
 const answer=(selected:number|null)=>{setChoice(selected);setDone(true);onResult(selected===check.correct,selected);};
 return <div className="review-check" data-check-id={check.id}>
  <p id={id}><MathText text={check.prompt}/></p>
  <div className="options" role="group" aria-labelledby={id}>{check.options.map((o,i)=>done&&i!==choice&&i!==check.correct?null:<button className={"option"+(choice===i?" chosen":"")+(done?(i===check.correct?" correct-option":choice===i?" not-correct":""):"")} key={i} disabled={done} aria-pressed={choice===i} onClick={()=>setChoice(choice===i?null:i)}><MathText text={o}/>{done&&i===check.correct&&<span className="option-note">正しい答え</span>}{done&&choice===i&&i!==check.correct&&<span className="option-note">選んだ答え</span>}</button>)}</div>
  {advance?<div className="actions learning-step-controls"><button className="button step-next" onClick={done?advance.run:()=>answer(choice)}>{done?advance.label:choice===null?"解説を確かめる":"確かめる"}</button></div>:!done&&<div className="actions"><button className="button" onClick={()=>answer(choice)}>{choice===null?"まだ分からない":"確かめる"}</button></div>}
  {done&&<div className="note" role="status">{!advance&&<strong>{choice===check.correct?"この確認はできました":"ここから確かめよう"}</strong>}<p><MathText text={check.explanation}/></p></div>}
 </div>;
}
type Repair = Omit<Lesson["supplements"][number], "id"> & Pick<WarmupRepair, "diagram">;
export function RepairCard({repair}:{repair:Repair}){
 return <div className="repair-card">
  <h3><MathText text={repair.title}/></h3>
  <p className="math-paragraph"><MathText text={repair.text}/></p>
  {repair.diagram&&<WarmupDiagram kind={repair.diagram}/>}
  {repair.tex&&<Formula tex={repair.tex} display/>}
  <div className="repair-exercise">
   <p><MathText text={repair.check}/></p>
   <details>
    <summary>答えと途中式を確かめる</summary>
    <p className="math-paragraph"><MathText text={repair.answer}/></p>
    {repair.answerExerciseId&&exerciseById[repair.answerExerciseId]&&<ExerciseAnswerDiagram exercise={exerciseById[repair.answerExerciseId]}/>}
   </details>
  </div>
  {!!repair.additionalExamples?.length&&<details className="repair-additional">
   <summary>別の例を読む</summary>
   {repair.additionalExamples.map((example,i)=><details className="supplement" key={i}>
    <summary><MathText text={example.title}/></summary>
    <p className="math-paragraph"><MathText text={example.text}/></p>
    {example.tex&&<Formula tex={example.tex} display/>}
   </details>)}
  </details>}
 </div>;
}
export function ReviewLessonLink({slug,exercise,reviewOf,children,onClick,trail}:{slug:string;exercise:Exercise;reviewOf?:string;children:React.ReactNode;onClick?:()=>void;trail?:string[]}){
 const params=useQuery();
 const from=knownExercise(params.get("from"),exercises),origin=from??exercise;
 const attribution=knownReviewOf(from?params.get("fromReview"):reviewOf??null,origin,exercises);
 return <Link className="button teal" onClick={onClick} href={"/learn/"+slug+"?from="+encodeURIComponent(origin.id)+(attribution?"&fromReview="+encodeURIComponent(attribution):"")+(trail?.length?"&guide="+encodeURIComponent(exercise.id)+"&trail="+encodeURIComponent(trail.join(",")):"")+(trail?.length?"#targeted-review":"#basics")}>{children}</Link>;
}
export function RetryLink({exercise,reviewOf}:{exercise:Exercise;reviewOf?:string}){
 const params=useQuery(),origin=knownExercise(params.get("from"),exercises);
 const rootReview=knownReviewOf(params.get("fromReview"),origin,exercises);
 const attribution=knownReviewOf(reviewOf??null,exercise,exercises);
 return <Link className="button secondary" href={"/learn/"+exercise.lesson+"?exercise="+encodeURIComponent(exercise.id)+(attribution?"&reviewOf="+encodeURIComponent(attribution):"")+(origin&&origin.id!==exercise.id?"&from="+encodeURIComponent(origin.id)+(rootReview?"&fromReview="+encodeURIComponent(rootReview):""):"")+"#return-question"}>同じ問題を解き直す</Link>;
}
type CheckFrame={checks:PrerequisiteCheck[];index:number;result:boolean|null;choice:number|null;prefix:string[]};
export function DiagnosticSequence({checks,exercise,reviewOf,onDone,prefix=[]}:{checks:PrerequisiteCheck[];exercise:Exercise;reviewOf?:string;onDone:()=>void;prefix?:string[]}){
 const [frames,setFrames]=useState<CheckFrame[]>([{checks,index:0,result:null,choice:null,prefix}]);
 const frame=frames[frames.length-1],current=frame.checks[frame.index];
 const trail=[...frame.prefix,current.id],deeper=prerequisitesOf(current,frame.choice);
 const heading=useRef<HTMLHeadingElement>(null);
 const update=(patch:Partial<CheckFrame>)=>setFrames(old=>old.map((f,i)=>i===old.length-1?{...f,...patch}:f));
 const back=()=>setFrames(old=>old.slice(0,-1));
 useEffect(()=>{heading.current?.focus({preventScroll:true});},[current.id,frames.length]);
 return <div className="diagnostic-sequence" data-check-id={current.id}>
  {frames.length>1&&<button className="text-link" onClick={back}>← ひとつ前の確認へ</button>}
  <h3 ref={heading} tabIndex={-1}>{current.title}</h3>
  <CheckCard key={trail.join(",")} check={current} initialResult={frame.result===null?undefined:{choice:frame.choice}} onResult={(result,choice)=>update({result,choice})}/>
  {frame.result===false&&<div className="review-recommendation">
   <ReviewLessonLink slug={current.lesson} exercise={exercise} reviewOf={reviewOf} trail={trail}>{current.title}を復習する</ReviewLessonLink>
   {deeper.length>0&&<div className="actions"><button className="button secondary" onClick={()=>setFrames(old=>[...old,{checks:deeper,index:0,result:null,choice:null,prefix:trail}])}>先に必要なところを確かめる</button></div>}
  </div>}
  {frame.result===true&&<div className="actions">
   {frame.index+1<frame.checks.length?<button className="button" onClick={()=>update({index:frame.index+1,result:null,choice:null})}>次の確認へ</button>:frames.length>1?<button className="button" onClick={back}>ひとつ前の確認へ戻る</button>:<button className="button" onClick={onDone}>問題の考え方へ進む</button>}
  </div>}
  {frame.result!==true&&<button className="text-link" onClick={onDone}>問題の考え方を見る</button>}
 </div>;
}
type GuideProps = { exercise:Exercise; reviewOf?:string; onClose:()=>void; onReturn?:()=>void };
export default function ReviewGuide({exercise,reviewOf,onClose,onReturn}:GuideProps){
 const warmup=warmupRepairFor(exercise,knownExercise(reviewOf??null,exercises));
 const checks=warmup&&reviewOf?[]:diagnosticChecksFor(exercise);
 const [explain,setExplain]=useState(!checks.length);
 const repair=warmup??lessons.find(l=>l.slug===exercise.lesson)!.supplements.find(s=>s.id===exercise.repair)!;
 const panel=useRef<HTMLElement>(null);
 useStepAlignment(panel,exercise.id,!!onReturn&&!!warmup&&explain);
 useEffect(()=>{
  if(!explain)return;
  const heading=panel.current?.querySelector("h3");
  if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
 },[explain,exercise.id]);
 return <section ref={panel} className="review-guide" aria-label="問題に合わせた復習">
  {(!explain||!onReturn||!warmup)&&<div className="review-guide-head">
   <button className="text-link" onClick={onClose}>閉じる</button>
  </div>}
  {!explain?<DiagnosticSequence checks={checks} exercise={exercise} reviewOf={reviewOf} onDone={()=>setExplain(true)}/>:
   warmup?<div className="warmup-repair" data-step-content="">
    <RepairCard repair={repair}/>
    {onReturn?<LearningStepControls onNext={onReturn} nextLabel="元の問いに戻る"/>:<RetryLink exercise={exercise} reviewOf={reviewOf}/>}
   </div>:
   <>
    <RepairCard repair={repair}/>
    <div className="actions">
     <ReviewLessonLink slug={exercise.lesson} exercise={exercise} reviewOf={reviewOf}>この教材の例題から復習する</ReviewLessonLink>
     <RetryLink exercise={exercise} reviewOf={reviewOf}/>
    </div>
   </>}
 </section>;
}
