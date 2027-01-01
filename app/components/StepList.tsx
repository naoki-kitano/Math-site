"use client";
import {useContext} from "react";
import type {Step} from "../content/lessons";
import {MathText,Formula} from "./MathText";
import FormulaTransfer from "./FormulaTransfer";
import {StillIllustrations} from "./DiagramLayout";
import {useFigureMotion} from "../lib/use-figure-motion";
import {stepHeading,distinctSteps} from "../lib/step-heading";

function Cancellation({tex}:{tex:string}){
  const {reduced}=useFigureMotion();
  const still=useContext(StillIllustrations);
  return <div className={!reduced&&!still?"step-cancellation":undefined}>
    <Formula tex={tex} display/>
  </div>;
}

function WorkedFormula({step}:{step:Step}){
  const still=useContext(StillIllustrations);
  if(step.transfer&&!still)return <FormulaTransfer motion={step.transfer} reduce={false}/>;
  if(!step.tex)return null;
  if(step.tex.includes("\\cancel{"))return <Cancellation tex={step.tex}/>;
  return <Formula tex={step.tex} display equations/>;
}

export function Steps({steps,showNumbers=true,contextTitle}:{steps:Step[];showNumbers?:boolean;contextTitle?:string}) {
  // Single-step views keep index 0. Key each worked formula separately
  // so the next one can move even after the first one has settled.
  return <ol className={"steps"+(showNumbers?"":" steps-unnumbered")}>
    {distinctSteps(steps).map((s,i)=><li className="step" key={i} data-step-figure={s.drawing?.kind}>
      {showNumbers&&<span className="step-num" aria-hidden="true">{i+1}</span>}
      <div>
        {s.title!==contextTitle&&stepHeading(s.title)&&<strong><MathText text={stepHeading(s.title)}/></strong>}
        <p><MathText text={s.text}/></p>
        <WorkedFormula key={s.tex??s.text} step={s}/>
      </div>
    </li>)}
  </ol>;
}
