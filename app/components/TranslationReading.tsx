"use client";
import {memo} from "react";
import {Formula,MathText} from "./MathText";
import {translationStart} from "../content/first-visuals";

const captions = [
  translationStart.text,
  "移動後の横座標は $x=u+2$。これを $u=x-2$ と解いて、高さ $u^2$ に代入します。",
  "さらに上へ $1$ 移すと、どの点の高さにも $1$ が加わります。",
];
// Size the row to the longest caption at the current width. The axes must
// stay put when the point moves, even if the explanation gains a line.
const TranslationReading = memo(function TranslationReading({stage, moving}: {stage: number; moving: boolean}) {
  return <div className="translation-readout mathi-current-reading" aria-live="polite">
    <div className="operation-captions">
      {captions.map((text, i) => <p key={i} aria-hidden={i !== stage}><MathText text={text} /></p>)}
    </div>
    <div className="mathi-translation-formula" aria-hidden={moving}>
      <Formula tex={[translationStart.equation, "y=(x-2)^2", "y=(x-2)^2+1"][stage]} display />
    </div>
  </div>;
});

export default TranslationReading;
