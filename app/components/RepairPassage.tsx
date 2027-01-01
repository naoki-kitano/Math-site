"use client";
import {PictureStep,RepairAction} from "./PictureStatus";
import type {Exercise} from "../content/lessons";
import {useMaterials} from "./Materials";
import {useRef,useState,type ReactNode} from "react";
import {useStepAlignment} from "../lib/use-step-alignment";
import {picture} from "./StepPicture";
import {answerGraph,QuestionDiagram} from "./ExerciseAnswerDiagram";
import {DiagramLayoutContext} from "./DiagramLayout";
import Math1DataPlot from "./Math1DataPlot";
import Math1LogicAnswerDiagram from "./Math1LogicAnswerDiagram";
import {repairPages,type Repair,type RepairPage} from "../lib/repair-reading";
import {Formula,MathText} from "./MathText";

export function RepairPassage({title,page,diagram,check}:{title:string;check?:Exercise;page:RepairPage;diagram?:ReactNode}){
 // The figure already labels its objects and their values. Reuse the
 // same focused presentation as the last step of a worked solution.
 if(page.part==="diagram")return <div className="repair-card example-walkthrough" data-visual-step="" data-step-content="" data-part="diagram" tabIndex={-1} aria-label="解答の図">
   <div className="walkthrough-current"><DiagramLayoutContext.Provider value="separate">{diagram}</DiagramLayoutContext.Provider></div>
 </div>;
 if(page.part==="solution"&&page.drawing)return <div className="repair-card" data-step-content="" data-part="solution" tabIndex={-1}>
   {page.heading&&<h3><MathText text={page.heading}/></h3>}
   <p className="math-paragraph repair-solution"><MathText text={page.text}/></p>
   {picture(page.drawing,page.text)}
 </div>;
 const showPrompt=page.part==="check"||page.part==="solution"&&page.showPrompt;
 return <div className="repair-card" data-step-content="" data-part={page.part} tabIndex={-1}>
   <h3><MathText text={title}/></h3>
   {page.part==="idea"?<>
     {page.text&&<p className="math-paragraph"><MathText text={page.text}/></p>}
     {page.tex&&<Formula tex={page.tex} display equations/>}
   </>:<div className="repair-exercise">
     {showPrompt&&<p><MathText text={page.prompt}/></p>}
     {page.part==="check"&&check&&<QuestionDiagram exercise={check}/>}
     {page.part==="solution"&&<p className="math-paragraph repair-solution"><MathText text={page.text}/></p>}
   </div>}
 </div>;
}

export function MoreExamples({repair}:{repair:Pick<Repair,"additionalExamples">}){
 const extras=repair.additionalExamples;
 if(!extras?.length)return null;
 return <details className="repair-additional">
   <summary>別の例を読む</summary>
   {extras.map((example,i)=><details className="supplement" key={i}>
     <summary><MathText text={example.title}/></summary>
     <p className="math-paragraph"><MathText text={example.text}/></p>
     {example.tex&&<Formula tex={example.tex} display equations/>}
   </details>)}
 </details>;
}

export function repairDiagram(repair:Repair,q?:Exercise){
  if(repair.answerPlot)return <Math1DataPlot figure={repair.answerPlot}/>;
  return q?answerGraph(q):null;
}

export function GuidedRepair({repair,next,children,onClose}:{repair:Repair;next:ReactNode;children?:ReactNode;onClose?:()=>void}){
 const [position,setPosition]=useState(0);
 const panel=useRef<HTMLDivElement>(null);
 const {answerFor}=useMaterials();
 const q=answerFor(repair.answerExerciseId);
 const diagram=repairDiagram(repair,q);
 const pages=repairPages(repair,!!diagram,q),page=pages[position],last=pages.length-1;
 useStepAlignment(panel,position,true,true);
 const go=(step:number)=>{
   setPosition(step);
   requestAnimationFrame(()=>panel.current?.querySelector<HTMLElement>("[data-step-content]")?.focus({preventScroll:true}));
 };
 return <PictureStep><div ref={panel} className="repair-reading local-repair" data-stage={position} data-last={last}>
   <RepairPassage key={position} title={repair.title} check={q} page={page} diagram={diagram}/>
   {position===last&&<>
     {q&&!diagram&&<Math1LogicAnswerDiagram exercise={q}/>}
     <MoreExamples repair={repair}/>
     {children}
   </>}
   <div className="actions learning-step-controls">
     {position===0&&onClose&&<button className="button secondary step-previous" onClick={onClose}>閉じる</button>}
     {position>0&&<button className="button secondary step-previous" onClick={()=>go(position-1)}>前へ</button>}
     <RepairAction>{position<last?<button className="button step-next" onClick={()=>go(position+1)}>{page.part==="check"?"答え合わせ":"次へ"}</button>:next}</RepairAction>
   </div>
 </div></PictureStep>;
}
