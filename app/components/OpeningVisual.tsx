"use client";
import {useRef,type ReactNode} from "react";
import {intervalStart,rotationStart,translationStart} from "../content/first-visuals";
import {intervalReading} from "../lib/visual-models";
import {useStepAlignment} from "../lib/use-step-alignment";
import TranslationReading from "./TranslationReading";
import {MathText} from "./MathText";

// The question and its givens are part of the first HTML. Only the drawing
// needs to wait for the panel module. Keep the prompt even if it fails.
function OpeningVisual({slug,children}:{slug:string;children:ReactNode}){
  const panel=useRef<HTMLElement>(null);
  useStepAlignment(panel,slug,true,true);
  const translation=slug==="m1-parabola-translation";
  const rotation=slug==="mc-complex-rotation";
  const reading=translation?translationStart:rotation?rotationStart:intervalStart;
  const layout=translation?"parabola-explorer mathi-paced-visual":rotation?"visual-lesson complex-rotation":"visual-lesson mathi-paced-visual";
  return <section ref={panel} data-opening={slug} className={`panel opening-visual ${layout}`}>
    <h3>{reading.title}</h3>
    <div data-step-content="">
      {translation?<TranslationReading stage={0} moving={false}/>:
        rotation?<p className="rotation-instruction"><MathText text={rotationStart.text}/></p>:
        <div className="visual-readout">
          <p><MathText text={intervalStart.text}/></p>
          <p className="mathi-interval-domain"><MathText text={intervalReading(intervalStart.equation,0)}/></p>
        </div>}
      {children}
    </div>
    {/* Reserve the same space as the motion switch and closed options.
        No inactive controls appear in the tab order or accessibility tree. */}
    {(translation||rotation)&&<div className="unit-reduced" inert/>}
    {!rotation&&<details className="mathi-visual-options" inert><summary/></details>}
    {translation&&<details className="supplement mathi-visual-options" inert><summary/></details>}
  </section>;
}

export function openingFrame(slug:string){
  if(["m1-parabola-translation","m1-interval-extrema","mc-complex-rotation"].includes(slug)){
    return function renderOpening(body:ReactNode){
      return <OpeningVisual slug={slug}>{body}</OpeningVisual>;
    };
  }
}
