"use client";
import { useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Step } from "../content/lessons";
import { Steps } from "./StepList";
import {exampleFrame} from "../lib/example-diagram-order";
import {distinctSteps} from "../lib/step-heading";
import LearningStepControls from "./LearningStepControls";
import {DiagramLayoutContext} from "./DiagramLayout";
import {useStepAlignment} from "../lib/use-step-alignment";

const shortScreen="(max-width: 759px) and (max-height: 740px)";

function subscribeToSize(callback:()=>void) {
 const query=window.matchMedia(shortScreen);
 query.addEventListener("change",callback);
 return ()=>query.removeEventListener("change",callback);
}

export type CompletionAction={label:string;onClick:()=>void;secondaryLabel?:string;onSecondary?:()=>void};
/** One control continues the explanation, then the next learning task. */
export default function ExampleSteps({contextTitle,conclusion,steps:sourceSteps,onCompletionChange,onStepChange,onProgressChange,onContinue,onBack,completionAction,children,visualSteps=[],visualAfter,pairWithStep=false}:{contextTitle?:string;conclusion?:ReactNode;steps:Step[];onCompletionChange?:(complete:boolean)=>void;onStepChange?:(step:number,complete:boolean)=>void;onProgressChange?:(progress:number)=>void;onContinue?:()=>void;onBack?:()=>void;completionAction?:CompletionAction;children?:ReactNode;visualSteps?:ReactNode[];visualAfter?:number;pairWithStep?:boolean|"always"}){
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
 const currentStep=paired&&!expanded&&working!==undefined?{...entry,tex:working}:entry;
 const action=complete?completionAction:undefined;
 useStepAlignment(panel,`${current}-${together}`,!expanded);
 return <div ref={panel} className="example-walkthrough" data-step={current-1} data-visual-step={diagram!==null&&!expanded||undefined}>
  {!!total&&<div className="walkthrough-current" id={id} aria-live="polite" aria-atomic="true">{diagram!==null?<DiagramLayoutContext.Provider value={true}>{visualSteps[diagram]}</DiagramLayoutContext.Provider>:<><Steps contextTitle={contextTitle} steps={[currentStep]} showNumbers={false}/>{step===steps.length-1&&conclusion}</>}</div>}
  <DiagramLayoutContext.Provider value={!expanded}><div className="walkthrough-visuals">{paired&&!expanded&&visualSteps[0]}{children}</div></DiagramLayoutContext.Provider>
  <LearningStepControls className="walkthrough-actions" onPrevious={action?action.onSecondary:current>1?()=>go(back):onBack} previousLabel={action?.secondaryLabel} onNext={action?action.onClick:complete?onContinue:()=>go(forward)} nextLabel={action?.label}/>
  {canExpand&&<details ref={details} className="supplement" onToggle={e=>{setExpanded(e.currentTarget.open);report(current,e.currentTarget.open);}}><summary>解説をまとめて読む</summary>{after>0&&<Steps contextTitle={contextTitle} steps={steps.slice(0,after)} showNumbers={false}/>}{after===steps.length&&conclusion}{expanded&&visualSteps}{after<steps.length&&<Steps contextTitle={contextTitle} steps={steps.slice(after)} showNumbers={false}/>}{after<steps.length&&conclusion}</details>}
 </div>;
}
