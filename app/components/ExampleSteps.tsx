"use client";
import {PictureStep} from "./PictureStatus";
import { useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Step } from "../content/lessons";
import { Steps } from "./StepList";
import {exampleFrame,shortScreen} from "../lib/example-diagram-order";
import {distinctSteps} from "../lib/step-heading";
import LearningStepControls from "./LearningStepControls";
import {DiagramLayoutContext,StillIllustrations} from "./DiagramLayout";
import {useStepAlignment} from "../lib/use-step-alignment";

function subscribeToSize(callback:()=>void) {
 const query=window.matchMedia(shortScreen);
 query.addEventListener("change",callback);
 return ()=>query.removeEventListener("change",callback);
}

export type CompletionAction={label:string;onClick:()=>void;secondaryLabel?:string;onSecondary?:()=>void};
/** One control continues the explanation, then the next learning task. */
export default function ExampleSteps({contextTitle,conclusion,steps:sourceSteps,comparisons,onCompletionChange,onStepChange,onProgressChange,onContinue,onBack,completionAction,reviewAction,children,visualSteps=[],visualAfter,pairWithStep=false}:{contextTitle?:string;conclusion?:ReactNode;steps:Step[];comparisons?:ReadonlyMap<number,ReactNode>;onCompletionChange?:(complete:boolean)=>void;onStepChange?:(step:number,complete:boolean)=>void;onProgressChange?:(progress:number)=>void;onContinue?:()=>void;onBack?:()=>void;completionAction?:CompletionAction;reviewAction?:ReactNode;children?:ReactNode;visualSteps?:ReactNode[];visualAfter?:number;pairWithStep?:boolean|"always"}){
 const steps=distinctSteps(sourceSteps),[count,setCount]=useState(1),[expanded,setExpanded]=useState(false);
 const id=useId(),details=useRef<HTMLDetailsElement>(null),panel=useRef<HTMLDivElement>(null);
 // A diagram can be the reason to choose the next calculation. Keep it
 // at that decision in both the paced path and the complete explanation.
 const after=Math.max(0,Math.min(steps.length,visualAfter??steps.length));
 // Keep a stable logical order when the screen rotates. When a figure
 // fits next to the working, a single press advances past both of them.
 const short=useSyncExternalStore(subscribeToSize,()=>window.matchMedia(shortScreen).matches,()=>false);
 const together=!!pairWithStep&&(!short||pairWithStep==="always")&&after>0&&visualSteps.length===1;
 const total=steps.length+visualSteps.length;
 const frame=(n:number)=>exampleFrame(steps.length,visualSteps.length,after,together,n);
 const {current,paired,diagram,step,last,back,forward}=frame(count);
 // One explanation and one figure can already be fully visible together.
 // Keep the open panel across a resize until the learner closes it.
 const canExpand=total>1&&(!together||total>2||expanded);
 const complete=last||expanded;
 const report=(next:number,open:boolean)=>{
  const f=frame(next),done=f.last||open;
  onCompletionChange?.(done);
  onStepChange?.(f.step,done);
  onProgressChange?.(open?1:f.progress);
 };
 const go=(next:number)=>{setCount(next);report(next,!!details.current?.open);};
 // Keep the full, accessible solution in the expanded view. A paired
 // picture can supply the result after showing how to reach it.
 const entry=steps[step];
 const working=entry?.drawing?.workingTex;
 const comparison=comparisons?.get(step);
 const currentStep=(paired||comparison)&&!expanded&&working!==undefined?{...entry,tex:working}:entry;
 const action=complete?completionAction:undefined;
 // Keeping a paper question for review adds a heading above this step.
 // Its contents keep their size, so ResizeObserver alone cannot detect the move.
 useStepAlignment(panel,expanded?"overview":`${current}-${together}-${!!action}`,true);
 return <PictureStep><div ref={panel} className="example-walkthrough" data-step={current-1} data-visual-step={diagram!==null&&!expanded||undefined}>
  {!!total&&!expanded&&<div className="walkthrough-current" id={id} aria-live="polite" aria-atomic="true">{diagram!==null?<DiagramLayoutContext.Provider value="separate">{visualSteps[diagram]}</DiagramLayoutContext.Provider>:<><Steps contextTitle={contextTitle} steps={[currentStep]} showNumbers={false}/>{step===steps.length-1&&conclusion}</>}</div>}
  {!expanded&&<DiagramLayoutContext.Provider value={paired?"paired":"separate"}>
    <div className="walkthrough-visuals">{comparison??(paired&&visualSteps[0])}{children}</div>
  </DiagramLayoutContext.Provider>}
  <LearningStepControls className="walkthrough-actions" onPrevious={action?action.onSecondary:current>1?()=>go(back):onBack} previousLabel={action?.secondaryLabel} onNext={action?action.onClick:complete?onContinue:()=>go(forward)} nextLabel={action?.label}/>
  {canExpand&&<StillIllustrations.Provider value={true}><details ref={details} className="supplement" onToggle={e=>{setExpanded(e.currentTarget.open);report(current,e.currentTarget.open);}}><summary aria-label="解説をまとめて読む"><span>解説を</span>まとめて読む</summary>
    {comparisons?<><div className="comparison-steps">{steps.map((s,i)=><div key={i} data-step-content={expanded&&i===0?"":undefined}>
      <Steps contextTitle={contextTitle} steps={[s]} showNumbers={false}/>
      {expanded&&comparisons.get(i)}
    </div>)}</div>{conclusion}</>:<>
      {after>0&&<Steps contextTitle={contextTitle} steps={steps.slice(0,after)} showNumbers={false}/>}
      {after===steps.length&&conclusion}
      {expanded&&visualSteps}
      {after<steps.length&&<Steps contextTitle={contextTitle} steps={steps.slice(after)} showNumbers={false}/>}
      {after<steps.length&&conclusion}
    </>}
    {expanded&&children}
  </details></StillIllustrations.Provider>}
  {reviewAction}
 </div></PictureStep>;
}
