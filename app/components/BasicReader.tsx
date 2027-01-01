"use client";
import {Fragment,useRef,useState} from "react";
import type {Lesson} from "../content/lessons";
import {readingPassages} from "../content/reading-passages";
import {useStepAlignment} from "../lib/use-step-alignment";
import {StillIllustrations} from "./DiagramLayout";
import LearningStepControls from "./LearningStepControls";
import {MathText} from "./MathText";
import {picture} from "./StepPicture";

type Props=Pick<Lesson,"slug"|"introduction"|"rule"> & {
  figures?:Lesson["readingFigures"];
  onCompletionChange?:(complete:boolean)=>void;
  onProgressChange?:(progress:number)=>void;
  onContinue?:()=>void;
  onBack?:()=>void;
};

export default function BasicReader({
  slug,figures,introduction,rule,onCompletionChange,onProgressChange,onContinue,onBack,
}:Props){
  const passages=readingPassages(slug,introduction,rule);
  const [position,setPosition]=useState(0);
  const [expanded,setExpanded]=useState(false);
  const panel=useRef<HTMLDivElement>(null);
  const {context,text}=passages[position];
  const last=passages.length-1;
  useStepAlignment(panel,expanded?"overview":position,true);

  function show(next:number,all:boolean){
    setPosition(next);
    setExpanded(all);
    onCompletionChange?.(all||next===last);
    onProgressChange?.(all?1:next/Math.max(1,last));
  }
  function illustration(passage:string,key:number){
    const drawing=figures?.find(entry=>entry.text===passage)?.drawing;
    return drawing&&picture(drawing,key);
  }

  return <div className="basics-reader" ref={panel} data-lesson={slug}>
    <div className="basic-passage" aria-live="polite" aria-atomic="true">
      {context&&<p className="basic-context"><MathText text={context}/></p>}
      <p><MathText text={text}/></p>
      {!expanded&&illustration(text,position)}
    </div>
    <LearningStepControls
      onPrevious={position>0?()=>show(position-1,expanded):onBack}
      onNext={expanded||position===last?onContinue:()=>show(position+1,false)}
    />
    {last>0&&<details className="supplement" onToggle={e=>show(position,e.currentTarget.open)}>
      <summary>説明をまとめて読む</summary>
      <StillIllustrations.Provider value={true}>
        {passages.map(({text},i)=><Fragment key={i}>
          <p><MathText text={text}/></p>
          {expanded&&illustration(text,i)}
        </Fragment>)}
      </StillIllustrations.Provider>
    </details>}
  </div>;
}
