"use client";
import {useRef,type ReactNode} from "react";
import {equationStart,intervalStart,rotationStart,translationStart} from "../content/first-visuals";
import {intervalReading} from "../lib/visual-models";
import {useStepAlignment} from "../lib/use-step-alignment";
import TranslationReading from "./TranslationReading";
import {Formula,MathText} from "./MathText";

const openings={
  "jr-linear-equation":{title:equationStart.title,layout:"concept-explorer"},
  "m1-parabola-translation":{title:translationStart.title,layout:"parabola-explorer mathi-paced-visual"},
  "m1-interval-extrema":{title:intervalStart.title,layout:"visual-lesson mathi-paced-visual"},
  "mc-complex-rotation":{title:rotationStart.title,layout:"visual-lesson complex-rotation"},
};
type Opening=keyof typeof openings;

// The initial HTML includes the question, its givens and a still drawing.
// Keep them visible until the panel can take over, even if its script fails.
function OpeningVisual({slug,status,controls}:{slug:Opening;status:ReactNode;controls:ReactNode}){
  const panel=useRef<HTMLElement>(null);
  const equation=slug==="jr-linear-equation";
  const translation=slug==="m1-parabola-translation";
  const rotation=slug==="mc-complex-rotation";
  useStepAlignment(panel,slug,true,!equation);
  const {title,layout}=openings[slug];
  return <section ref={panel} data-opening={slug} className={`panel opening-visual ${layout}`}>
    <h3>{title}</h3>
    {equation?<div className="formula-correspondence-readout">
      <p><MathText text={equationStart.text}/></p>
      {status}
      <Formula tex={equationStart.equation} display/>
    </div>:<div data-step-content="">
      {translation?<TranslationReading stage={0} moving={false}/>:
        rotation?<p className="rotation-instruction"><MathText text={rotationStart.text}/></p>:
        <div className="visual-readout">
          <p><MathText text={intervalStart.text}/></p>
          <p className="mathi-interval-domain"><MathText text={intervalReading(intervalStart.equation,0)}/></p>
        </div>}
      {status}
      {controls}
    </div>}
    {equation&&controls}
    {/* Reserve the same space as the motion switch and closed options.
        No inactive controls appear in the tab order or accessibility tree. */}
    {(equation||translation||rotation)&&<div className="unit-reduced" inert/>}
    {!equation&&!rotation&&<details className="mathi-visual-options" inert><summary/></details>}
    {translation&&<details className="supplement mathi-visual-options" inert><summary/></details>}
  </section>;
}

function hasOpening(slug:string):slug is Opening{
  return Object.hasOwn(openings,slug);
}

export function openingFrame(slug:string){
  if(hasOpening(slug)){
    const renderOpening=(status:ReactNode,controls:ReactNode)=>
      <OpeningVisual slug={slug} status={status} controls={controls}/>;
    return renderOpening;
  }
}
