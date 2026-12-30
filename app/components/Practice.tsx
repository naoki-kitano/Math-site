"use client";
import { useEffect, useEffectEvent, useId, useRef, useState } from "react";
import { useStepAlignment } from "../lib/use-step-alignment";
import ReviewGuide from "./ReviewGuide";
import Link from "./SiteLink";
import { type Exercise } from "../content/lessons";
import { MathText, Formula } from "./MathText";
import ExampleSteps from "./ExampleSteps";
import {answerPicture,QuestionDiagram} from "./ExerciseAnswerDiagram";
import LearningStepControls from "./LearningStepControls";
export {Steps} from "./StepList";
import { useProgress } from "./Progress";
import { matchesNumber, historyFor, makeAttempt, type Outcome } from "../lib/records";

export type QueueItem={exercise:Exercise;reviewOf?:string;afterHelp?:boolean};
export function Practice({items,label,resume=false,startAt,active=true,onComplete,onExtra,onStop,onBack,onProgressChange}:{items:QueueItem[];label:string;resume?:boolean;startAt?:string;active?:boolean;onComplete?:()=>void;onExtra?:()=>void;onStop?:()=>void;onBack?:()=>void;onProgressChange?:(progress:number)=>void}) {
  const {attempts,ready}=useProgress();
  // Only a resumed queue needs local history to choose its first question.
  // The initial warm-up and its controls can render with the lesson itself.
  if(resume&&!ready)return <p role="status">練習を読み込んでいます。</p>;
  const requested=startAt?items.findIndex(item=>item.exercise.id===startAt):-1;
  const next=requested>=0?requested:resume?items.findIndex(item=>!historyFor(item.reviewOf??item.exercise.id,attempts).length):0;
  return <Session key={startAt} items={items} label={label} start={next<0?0:next} active={active} onComplete={onComplete} onExtra={onExtra} onStop={onStop} onBack={onBack} onProgressChange={onProgressChange}/>;
}
function Session({items,label,start,active,onComplete,onExtra,onStop,onBack,onProgressChange}:{items:QueueItem[];label:string;start:number;active:boolean;onComplete?:()=>void;onExtra?:()=>void;onStop?:()=>void;onBack?:()=>void;onProgressChange?:(progress:number)=>void}) {
  const [index,setIndex]=useState(start),[questionProgress,setQuestionProgress]=useState(0);
  // Keep the existing exit available after a successful self-assessment,
  // without making it necessary to acknowledge the same answer again.
  const [afterRating,setAfterRating]=useState(false);
  const reportProgress=useEffectEvent((value:number)=>onProgressChange?.(value));
  useEffect(()=>{if(active)reportProgress((index+questionProgress)/Math.max(1,items.length));},[active,index,questionProgress,items.length]);
  if(index>=items.length)return <div className="complete" role="status"><h3>ここまでの問題が終わりました</h3>{onComplete?<div className="actions"><button className="button" onClick={onComplete}>次へ</button>{onExtra&&<button className="button secondary" onClick={onExtra}>別の問題を解く</button>}<button className="button secondary" onClick={()=>setIndex(0)}>最初から解く</button></div>:<><p>もう一度確かめたい問題は、復習に残っています。</p><div className="actions"><Link className="button" href="/review">復習へ</Link><button className="button secondary" onClick={()=>setIndex(0)}>最初から解く</button></div></>}</div>;
  const advance=(rated=false)=>{
    onProgressChange?.((index+1)/items.length);
    if(index+1===items.length&&onComplete){onComplete();return;}
    setAfterRating(rated);
    setQuestionProgress(0);
    setIndex(index+1);
  };
  return <Question active={active} key={items[index].exercise.id+"-"+index} item={items[index]} label={label} index={index} afterRating={afterRating} next={advance} onStop={onStop} onBack={onBack} onProgressChange={setQuestionProgress}/>;
}
function Question({active,item,label,index,afterRating,next,onStop,onBack,onProgressChange}:{active:boolean;item:QueueItem;label:string;index:number;afterRating:boolean;next:(rated?:boolean)=>void;onStop?:()=>void;onBack?:()=>void;onProgressChange?:(progress:number)=>void}) {
  const {add}=useProgress(), q=item.exercise;
  const inputId=useId(),invalidId=useId();
  const answerInSteps=q.answerInSteps||q.steps.some(step=>step.text.trim()===q.answer.trim());
  const hints=q.hints;
  const [choice,setChoice]=useState<number|null>(null),[input,setInput]=useState(""),[hint,setHint]=useState(0);
  const [revealed,setRevealed]=useState(false),[paperDone,setPaperDone]=useState(false);
  const [helpOpen,setHelpOpen]=useState(false),[usedHelp,setUsedHelp]=useState(item.afterHelp??false);
  const [outcome,setOutcome]=useState<Outcome|null>(null),[invalid,setInvalid]=useState("");
  const illustration=revealed?answerPicture(q):null;
  const comparisons=illustration&&"comparisons" in illustration?illustration.comparisons:undefined;
  const graph=comparisons?null:illustration;
  const hasAnswer=q.kind==="choice"?choice!==null:q.kind==="number"?input.trim().length>0:true;
  const pause=afterRating?onStop:undefined;
  const heading=useRef<HTMLHeadingElement>(null),recorded=useRef(false),previewed=useRef(false);
  const panel=useRef<HTMLElement>(null);
  useStepAlignment(panel, hint, active&&!revealed&&!helpOpen);
  const attemptId=useRef<string|null>(null);
  const sessionId=()=>attemptId.current??(attemptId.current=crypto.randomUUID());
  useEffect(()=>{
    if(index>0&&heading.current){
      heading.current.focus({preventScroll:true});
      const card=heading.current.closest(".question")??heading.current;
      const topbar=document.querySelector<HTMLElement>(".topbar");
      window.scrollTo({top:Math.max(0,card.getBoundingClientRect().top+window.scrollY-(topbar?.offsetHeight??66)-12),behavior:"instant"});
    }
  },[index]);
  const record=(result:Outcome)=>{
    if(recorded.current)return;
    recorded.current=true;
    setOutcome(result);
    add(makeAttempt(q,result,{id:sessionId(),reviewOf:item.reviewOf}));
  };
  const solvedOnPaper=()=>{
    if(recorded.current)return;
    record(hint||usedHelp?"assisted":"independent");
    next(true);
  };
  const preview=()=>{
    if(previewed.current||recorded.current)return;
    previewed.current=true;
    add(makeAttempt(q,"seen",{id:sessionId(),reviewOf:item.reviewOf}));
  };
  const revealAnswer=()=>{setInvalid("");setRevealed(true);record("seen");};
  const check=()=>{
    if(!hasAnswer){revealAnswer();return;}
    if(q.kind==="number"&&!/^[+-]?\d+(?:\.\d+)?$/.test(input.normalize("NFKC").replace(/−/g,"-").trim())){setInvalid("数を入力してください。");return;}
    setInvalid("");setRevealed(true);
    const ok=q.kind==="choice"?choice===q.correct:matchesNumber(input,q.correct!);
    record(ok?(hint||usedHelp?"assisted":"independent"):"retry");
  };

  const closeHelp=()=>{
    setHelpOpen(false);
    requestAnimationFrame(()=>heading.current?.focus({preventScroll:true}));
  };
  const retry=()=>{
    // Keep a draft if the learner has not seen the answer yet. Once the
    // solution is open, keep the old attempt and start a new assisted try.
    if(revealed){
      recorded.current=false;previewed.current=false;attemptId.current=null;
      setChoice(null);setInput("");setOutcome(null);setInvalid("");setHint(0);
      setRevealed(false);setPaperDone(false);onProgressChange?.(0);
    }
    closeHelp();
  };
  const helpButton=<button className="text-link" aria-label="復習するところを探す" onClick={()=>{preview();setUsedHelp(true);setHelpOpen(true);}}>復習する</button>;

  return <article ref={panel} className="question" aria-label={label} data-question-id={q.id}>
    <div className="question-body" hidden={helpOpen} data-step-content={revealed?undefined:""}>
    <h3 tabIndex={-1} ref={heading}><MathText text={q.prompt}/>{q.tex&&<Formula tex={q.tex} display equations/>}</h3>
    <QuestionDiagram exercise={q} revealed={revealed}/>
    {q.kind==="choice"&&<div className="options" role="group" aria-label="答えを選ぶ">{q.options!.map((o,i)=><button key={i} className={"option"+(choice===i?" chosen":"")} aria-pressed={choice===i} disabled={revealed} onClick={()=>{setChoice(choice===i?null:i);setInvalid("");}}><MathText text={o}/></button>)}</div>}
    {q.kind==="number"&&(!revealed||hasAnswer)&&<form onSubmit={e=>{e.preventDefault();if(!revealed)check();}}><label className="input-label" htmlFor={inputId}>答え</label><input autoComplete="off" className="numeric" id={inputId} value={input} disabled={revealed} onChange={e=>{setInput(e.target.value);setInvalid("");}} aria-describedby={invalid?invalidId:undefined}/></form>}
    {invalid&&<p id={invalidId} className="error-text" role="alert">{invalid}</p>}
    {!revealed&&<><LearningStepControls onPrevious={onBack} onNext={q.kind==="paper"?()=>{preview();setPaperDone(true);setRevealed(true);}:check} nextLabel={hasAnswer?"答え合わせ":"解説を見る"}/>
    <div className={pause?"question-aids with-pause":"question-aids"}>
      {hint<hints.length&&<button className="text-link" onClick={()=>{preview();setHint(hint+1);}}>{hint?"次のヒント":"ヒント"}</button>}
      {hasAnswer&&<button className="text-link" onClick={revealAnswer}>解答を見る</button>}
      {helpButton}
      {pause&&<button className="practice-pause" aria-label="学習を中断" onClick={pause}>中断</button>}
    </div></>}
    {!revealed&&hint>0&&<div className="hint" role="status" aria-label="ヒント">{hints.slice(0,hint).map((h,i)=><p key={i}><MathText text={h}/></p>)}</div>}
    {revealed&&<div className="feedback" role="region" aria-label="解説" aria-live="polite">
      {outcome&&outcome!=="seen"&&<h4 data-review-saved={outcome==="retry"&&q.kind==="paper" ? true : undefined}>{outcome==="retry"?(q.kind==="paper"?"復習に残しました":"途中式を確かめよう"):outcome==="independent"?"自力でできました":"説明を使ってできました"}</h4>}
      <ExampleSteps steps={q.steps} comparisons={comparisons}
        reviewAction={outcome!=="independent"&&<div className="question-help">{helpButton}</div>}
        conclusion={!answerInSteps&&<p className="answer-result"><MathText text={q.answer}/></p>}
        visualSteps={graph?[graph.node]:[]} visualAfter={graph?.after} pairWithStep={graph?.pair}
        onContinue={outcome?()=>next():undefined} onBack={onBack} onProgressChange={onProgressChange}
        completionAction={q.kind==="paper"&&paperDone&&!outcome?{label:hint||usedHelp?"説明で解けた":"自力で解けた",onClick:solvedOnPaper,secondaryLabel:"復習に残す",onSecondary:()=>record("retry")}:undefined}/>
    </div>}
    {outcome&&onStop&&<button className="text-link" onClick={onStop}>ここまでにする</button>}
    </div>
    {helpOpen&&<ReviewGuide exercise={q} reviewOf={item.reviewOf} onClose={closeHelp} onReturn={retry}/>}
  </article>;
}
