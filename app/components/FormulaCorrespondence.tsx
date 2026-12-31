"use client";
import type {OpeningPicture} from "../content/opening-pictures";
import {FirstPicture,PictureLoading} from "./PictureStatus";
import {useFigureMotion} from "../lib/use-figure-motion";
import {useRef,useState} from "react";
import {Formula,MathText} from "./MathText";
import type {FormulaLesson} from "../content/formula-correspondence";

import {panels} from "./pictures/library";
import FormulaTransfer from "./FormulaTransfer";
import StructureDiagram from "./StructureDiagram";
import LearningStepControls from "./LearningStepControls";
import {useStepAlignment} from "../lib/use-step-alignment";

export default function FormulaCorrespondence({firstPicture,opening,slug,data,onCompletionChange,onProgressChange,onContinue,onBack}:{firstPicture?:OpeningPicture;opening?:boolean;slug:string;data:FormulaLesson;onCompletionChange?:(complete:boolean)=>void;onProgressChange?:(progress:number)=>void;onContinue?:()=>void;onBack?:()=>void}){
 const [stage,setStage]=useState(0);
 const {reduced:reduce,setManual:setReduce,system}=useFigureMotion();
 const panel=useRef<HTMLElement>(null);
 useStepAlignment(panel,stage,true,true);
 const current=data.steps[stage];
 // Conditions for a particular formula belong beside that formula.
 const condition=current.condition??data.check;
 const figure=current.diagram;
 // Compare the same five balls before, during and after a draw. Only
 // the current sentence is visible and announced.
 const sameBag=figure?.kind==="ma-probability-replacement";
 // For two drawings being compared, keep the origin independent of the
 // amount of commentary below the figure.
 const drawing=figure&&<div className="structure-diagram">{opening?<PictureLoading/>:<StructureDiagram kind={figure.kind} stage={figure.stage} reduce={reduce}/>}</div>;
 const moving=slug==="logarithm-base-change"||!!current.motion||
   (figure&&(figure.animated??!/^m[12]-/.test(figure.kind)));
 const go=(next:number)=>{setStage(next);onCompletionChange?.(next===data.steps.length-1);onProgressChange?.(next/Math.max(1,data.steps.length-1));};
 return <section ref={panel} className="panel formula-correspondence" data-formula-lesson={slug} data-stage={stage} data-reduced={reduce}>
  <h3><MathText text={data.title}/></h3>
  <div data-step-content="">
  <div className="formula-correspondence-readout" aria-live="polite" aria-atomic="true">
   <FirstPicture.Provider value={stage===0?firstPicture:undefined}>
   {figure?.beforeText&&drawing}
   {sameBag?<div className="operation-captions">{data.steps.map((s,i)=>
    <p key={i} aria-hidden={i!==stage}><MathText text={s.text}/></p>
   )}</div>:<p><MathText text={current.text}/></p>}
   {!figure?.beforeText&&drawing}
   {slug==="logarithm-base-change"?(opening?<PictureLoading/>:<panels.BaseChangeDiagram stage={stage} reduce={reduce}/>):current.motion?<FormulaTransfer key={stage} motion={current.motion} reduce={reduce}/>:current.formulas.length>0?<div className="formula-correspondence-lines">{current.formulas.map((tex,i)=><Formula key={i} tex={tex} display/>)}</div>:null}
   </FirstPicture.Provider>
   {current.question&&<p><MathText text={current.question}/></p>}
  </div>
  {condition&&<p className="start-check"><MathText text={condition}/></p>}
  </div>
  <LearningStepControls className="formula-correspondence-controls" onPrevious={stage>0?()=>go(stage-1):onBack} onNext={stage<data.steps.length-1?()=>go(stage+1):onContinue}/>
  {moving&&(!system||sameBag)&&<label className="formula-reduced" inert={system}>
   <input type="checkbox" disabled={system} checked={reduce} onChange={e=>setReduce(e.target.checked)}/>動きを減らす
  </label>}
 </section>;
}
