"use client";
import {returnToQuestion,reviewLesson} from "../lib/return-to-question";
import {LessonQueue} from "./LessonQueue";
import {useContext,useEffect,useId,useRef,useState} from "react";
import {questionBank,lessons,exerciseById,type Exercise,type Lesson} from "../content/lessons";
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
import {localRepairFor} from "../content/local-repair";
import {GuidedRepair,MoreExamples} from "./RepairPassage";
import Math1DataPlot from "./Math1DataPlot";
import ExerciseAnswerDiagram,{QuestionDiagram} from "./ExerciseAnswerDiagram";

type CheckProps={
 check:ReviewCheck;
 onResult:(correct:boolean,choice:number|null)=>void;
 initialResult?:{choice:number|null};
 advance?:{label:string;run:()=>void};
 followUp?:React.ReactNode;
 previous?:()=>void;
 onClose?:()=>void;
};
export function CheckCard({check,onResult,initialResult,advance,followUp,previous,onClose}:CheckProps){
 const [choice,setChoice]=useState<number|null>(initialResult?.choice??null),[done,setDone]=useState(!!initialResult);
 const id=useId();
 const answer=(selected:number|null)=>{setChoice(selected);setDone(true);onResult(selected===check.correct,selected);};
 const outcome=!done?undefined:choice===null?"unknown":choice===check.correct?"correct":"incorrect";
 return <div className="review-check" data-check-id={check.id} data-result={outcome}>
  <p id={id}><MathText text={check.prompt}/></p>
  <div className="options" role="group" aria-labelledby={id}>{check.options.map((o,i)=>done&&i!==choice&&i!==check.correct?null:<button className={"option"+(choice===i?" chosen":"")+(done?(i===check.correct?" correct-option":choice===i?" not-correct":""):"")} key={i} disabled={done} aria-pressed={choice===i} onClick={()=>setChoice(choice===i?null:i)}><span><MathText text={o}/></span>{done&&i===check.correct&&<span className="option-note">正しい答え</span>}{done&&choice===i&&i!==check.correct&&<span className="option-note">選んだ答え</span>}</button>)}</div>
  <div className={"actions learning-step-controls"+(done&&choice!==check.correct&&!advance?" review-recommendation":"")}>
   {previous&&<button className="button secondary step-previous" onClick={previous} aria-label="ひとつ前の確認へ">前へ</button>}
   {onClose&&<button className="button secondary step-previous" onClick={onClose}>閉じる</button>}
   {!done?<button className="button step-next" onClick={()=>answer(choice)}>{choice===null?(advance?"解説を確かめる":"解説を見る"):"確かめる"}</button>:
    advance?<button className="button step-next" onClick={advance.run}>{advance.label}</button>:followUp}
  </div>
  {done&&<div className="note" role="status">{!advance&&<span className="sr-only">{outcome==="correct"?"正解です。":outcome==="incorrect"?"選んだ答えと正解を比べましょう。":""}</span>}<p><MathText text={check.explanation}/></p></div>}
 </div>;
}
type Repair = Omit<Lesson["supplements"][number], "id"> & Pick<WarmupRepair, "diagram">;
export function RepairCard({repair}:{repair:Repair}){
 return <div className="repair-card">
  <h3><MathText text={repair.title}/></h3>
  {repair.text&&<p className="math-paragraph"><MathText text={repair.text}/></p>}
  {repair.diagram&&<WarmupDiagram kind={repair.diagram}/>}
  {repair.tex&&<Formula tex={repair.tex} display equations/>}
  {repair.check&&<div className="repair-exercise">
   <p><MathText text={repair.check}/></p>
   {repair.answerExerciseId&&exerciseById[repair.answerExerciseId]&&<QuestionDiagram exercise={exerciseById[repair.answerExerciseId]}/>}
   <details>
    <summary>答えと途中式を確かめる</summary>
    <p className="math-paragraph"><MathText text={repair.answer}/></p>
    {repair.answerPlot&&<Math1DataPlot figure={repair.answerPlot}/>}
    {repair.answerExerciseId&&exerciseById[repair.answerExerciseId]&&<ExerciseAnswerDiagram exercise={exerciseById[repair.answerExerciseId]}/>}
   </details>
  </div>}
  <MoreExamples repair={repair}/>
 </div>;
}
export function ReviewLessonLink({slug,exercise,reviewOf,children,onClick,trail,quiet,primary}:{quiet?:boolean;primary?:boolean;slug:string;exercise:Exercise;reviewOf?:string;children:React.ReactNode;onClick?:()=>void;trail?:string[]}){
 const params=useQuery(),queue=useContext(LessonQueue);
 const from=knownExercise(params.get("from"),questionBank),origin=from??exercise;
 const attribution=knownReviewOf(from?params.get("fromReview"):reviewOf??null,origin,questionBank);
 return <Link className={quiet?"text-link":primary?"button step-next":"button teal"} onClick={onClick} href={reviewLesson(slug,exercise,origin,attribution,trail,queue)}>{children}</Link>;
}
export function RetryLink({exercise,reviewOf,primary}:{exercise:Exercise;reviewOf?:string;primary?:boolean}){
 const params=useQuery(),queue=useContext(LessonQueue),origin=knownExercise(params.get("from"),questionBank);
 const rootReview=knownReviewOf(params.get("fromReview"),origin,questionBank);
 const attribution=knownReviewOf(reviewOf??null,exercise,questionBank);
 return <Link className={primary?"button step-next":"button secondary"} href={returnToQuestion(exercise,attribution,origin,rootReview,queue)}>同じ問題を解き直す</Link>;
}
type CheckFrame={checks:PrerequisiteCheck[];index:number;result:boolean|null;choice:number|null;prefix:string[]};
export function DiagnosticSequence({checks,exercise,reviewOf,onDone,onClose,prefix=[]}:{checks:PrerequisiteCheck[];exercise:Exercise;reviewOf?:string;onDone:()=>void;onClose?:()=>void;prefix?:string[]}){
 const [frames,setFrames]=useState<CheckFrame[]>([{checks,index:0,result:null,choice:null,prefix}]);
 const frame=frames[frames.length-1],current=frame.checks[frame.index];
 const trail=[...frame.prefix,current.id],deeper=prerequisitesOf(current,frame.choice);
 const panel=useRef<HTMLDivElement>(null);
 const heading=useRef<HTMLHeadingElement>(null);
 const update=(patch:Partial<CheckFrame>)=>setFrames(old=>old.map((f,i)=>i===old.length-1?{...f,...patch}:f));
 const back=()=>setFrames(old=>old.slice(0,-1));
 const hasNext=frame.index+1<frame.checks.length;
 const nested=frames.length>1;
 useStepAlignment(panel,trail.join(",")+":"+frame.result,true,true);
 useEffect(()=>{heading.current?.focus({preventScroll:true});},[current.id,frames.length]);
 const nextCheck=()=>update({index:frame.index+1,result:null,choice:null});
 const followUp=frame.result===false?
  <ReviewLessonLink slug={current.lesson} exercise={exercise} reviewOf={reviewOf} trail={trail} primary>ここを復習する</ReviewLessonLink>:
  <button className="button step-next" onClick={hasNext?nextCheck:nested?back:onDone}>
    {hasNext?"次の確認へ":nested?"前の確認に戻る":"考え方を読む"}
  </button>;
 return <div ref={panel} className="diagnostic-sequence" data-check-id={current.id}>
  <div data-step-content="" data-answer-feedback={frame.result===null?undefined:""}>
   <h3 ref={heading} tabIndex={-1}>{current.title}</h3>
   <CheckCard key={trail.join(",")} check={current}
    initialResult={frame.result===null?undefined:{choice:frame.choice}}
    onResult={(result,choice)=>update({result,choice})}
    onClose={nested?undefined:onClose} previous={nested&&(hasNext||frame.result!==true)?back:undefined} followUp={followUp}/>
   {frame.result===false&&deeper.length>0?<button className="text-link"
     onClick={()=>setFrames(old=>[...old,{checks:deeper,index:0,result:null,choice:null,prefix:trail}])}>
     先に必要なところを確かめる
   </button>:frame.result!==true&&<button className="text-link" onClick={onDone}>問題の考え方を見る</button>}
  </div>
 </div>;
}
type GuideProps = { exercise:Exercise; reviewOf?:string; onClose:()=>void; onReturn?:()=>void };
export default function ReviewGuide({exercise,reviewOf,onClose,onReturn}:GuideProps){
 const warmup=warmupRepairFor(exercise,knownExercise(reviewOf??null,questionBank));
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
  {explain&&warmup&&!onReturn&&<div className="review-guide-head">
   <button className="text-link" onClick={onClose}>閉じる</button>
  </div>}
  {!explain?<DiagnosticSequence checks={checks} exercise={exercise} reviewOf={reviewOf} onDone={()=>setExplain(true)} onClose={onClose}/>:
   warmup?<div className="warmup-repair" data-step-content="">
    <RepairCard repair={repair}/>
    {onReturn?<LearningStepControls onNext={onReturn} nextLabel="元の問いに戻る"/>:<RetryLink exercise={exercise} reviewOf={reviewOf}/>}
   </div>:
   <LocalRepair onClose={onClose} exercise={exercise} reviewOf={reviewOf} onReturn={onReturn}/>}
 </section>;
}

function LocalRepair({exercise,reviewOf,onReturn,onClose}:GuideProps){
 const params=useQuery();
 const pending=[knownExercise(reviewOf??null,questionBank),knownExercise(params.get("from"),questionBank),
   knownExercise(params.get("fromReview"),questionBank)];
 return <GuidedRepair onClose={onClose} repair={localRepairFor(exercise,pending)}
   next={onReturn?<button className="button step-next" onClick={onReturn}>元の問いに戻る</button>:
     <RetryLink exercise={exercise} reviewOf={reviewOf} primary/>}>
   <ReviewLessonLink slug={exercise.lesson} exercise={exercise} reviewOf={reviewOf} quiet>基本の説明を読み直す</ReviewLessonLink>
 </GuidedRepair>;
}
