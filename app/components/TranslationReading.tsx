"use client";
import {memo} from "react";
import {Formula,MathText} from "./MathText";
import {translationStart} from "../content/first-visuals";

const {text,afterRight,afterUp,movingUp,equation,height,finalHeight}=translationStart;
const captions=[text,afterRight,afterUp,movingUp];
const equations=[equation,"y="+height,"y="+finalHeight];

// Size the row to the longest caption at the current width. The axes must
// stay put when the point moves, even if the explanation gains a line.
const TranslationReading = memo(function TranslationReading({stage, moving}: {stage: number; moving: boolean}) {
  // Keep the question on screen while x is changing. A paused point
  // between positions has not reached the final coordinates either.
  const caption=moving?(stage===2?3:0):stage;
  return <div className="translation-readout mathi-current-reading" aria-live="polite">
    <div className="operation-captions">
      {captions.map((text, i) => <p key={i} aria-hidden={i !== caption}><MathText text={text} /></p>)}
    </div>
    <div className="mathi-translation-formula" aria-hidden={moving}>
      <Formula tex={equations[stage]} display />
    </div>
  </div>;
});

export default TranslationReading;
