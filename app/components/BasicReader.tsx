"use client";
import {useRef,useState} from "react";
import {readingPassages} from "../content/reading-passages";
import {MathText} from "./MathText";
import LearningStepControls from "./LearningStepControls";
import {useStepAlignment} from "../lib/use-step-alignment";
export default function BasicReader({slug,introduction,rule,onCompletionChange,onProgressChange,onContinue,onBack}:{slug:string;introduction:string[];rule:string;onCompletionChange?:(complete:boolean)=>void;onProgressChange?:(progress:number)=>void;onContinue?:()=>void;onBack?:()=>void}){
 const passages=readingPassages(slug,introduction,rule);
 const [position,setPosition]=useState(0),[expanded,setExpanded]=useState(false);const full=useRef<HTMLDetailsElement>(null);
 const {context,text}=passages[position];
 const panel=useRef<HTMLDivElement>(null);
 useStepAlignment(panel,position,!expanded);
 const go=(next:number)=>{setPosition(next);onCompletionChange?.(next===passages.length-1||!!full.current?.open);onProgressChange?.(full.current?.open?1:next/Math.max(1,passages.length-1));};
 return <div className="basics-reader" ref={panel} data-lesson={slug}>
  <div className="basic-passage" aria-live="polite" aria-atomic="true">
   {context&&<p className="basic-context"><MathText text={context}/></p>}
   <p><MathText text={text}/></p>
  </div>
  <LearningStepControls onPrevious={position>0?()=>go(position-1):onBack} onNext={expanded||position===passages.length-1?onContinue:()=>go(position+1)}/>
  {passages.length>1&&<details ref={full} className="supplement" onToggle={e=>{setExpanded(e.currentTarget.open);onCompletionChange?.(e.currentTarget.open||position===passages.length-1);onProgressChange?.(e.currentTarget.open?1:position/Math.max(1,passages.length-1));}}><summary>説明をまとめて読む</summary>{passages.map(({text},i)=><p key={i}><MathText text={text}/></p>)}</details>}
 </div>;
}
