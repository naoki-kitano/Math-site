import Math1QuadraticAnswerDiagram, {math1QuadraticAnswerIds} from "./Math1QuadraticAnswerDiagram";
import Math1AlgebraAnswerDiagram, {math1AlgebraAnswerCaseIds} from "./Math1AlgebraAnswerDiagram";
import Math1DataAnswerDiagram from "./Math1DataAnswerDiagram";
import {math1DataAnswerFigures} from "../content/math1-data-answer-figures";
import Math1LogicAnswerDiagram from "./Math1LogicAnswerDiagram";
import type {Exercise} from "../content/lessons";
import Math2ExplogAnswerDiagram, {explogAnswerIds} from "./Math2ExplogAnswerDiagram";

import {StraightAngle} from "./CoordinateWalk";
import JuniorQuestionDiagram from "./JuniorQuestionDiagram";
import {BoxGivens} from "./BoxPicture";
import {comparisonPictures,stepPicture} from "./StepPicture";
import {StillIllustrations} from "./DiagramLayout";
import IntegralAnswerPicture, {integralAnswerIds} from "./IntegralAnswerPicture";
import Math3AnswerDiagram, {limitAndRangeFigures} from "./Math3AnswerDiagram";

// Only exact, authored matches. Keep a proof's optional lemma beside the
// reasoning. It is not a graph and must not become a blank navigation step.
const diagrams=new Map<string,typeof Math1DataAnswerDiagram>();
for(const [ids,diagram] of [
 [math1AlgebraAnswerCaseIds,Math1AlgebraAnswerDiagram],
 [Object.keys(math1DataAnswerFigures),Math1DataAnswerDiagram],
 [math1QuadraticAnswerIds,Math1QuadraticAnswerDiagram],
 [explogAnswerIds,Math2ExplogAnswerDiagram],
 [Object.keys(limitAndRangeFigures),Math3AnswerDiagram],
 [integralAnswerIds,IntegralAnswerPicture],
] as const){
 for(const id of ids){
  if(diagrams.has(id))throw Error("Duplicate answer figure "+id);
  diagrams.set(id,diagram);
 }
}

export function QuestionDiagram({exercise,revealed=false}:{exercise:Exercise;revealed?:boolean}){
 const picture=exercise.steps.find(s=>s.drawing)?.drawing;
 if(picture?.kind==="straight-angle")return revealed?null:<StraightAngle task={picture.task} hideAnswer/>;
 if(picture?.kind==="box")return revealed?null:<BoxGivens task={picture.task}/>;
 return <JuniorQuestionDiagram exercise={exercise}/>;
}

export function answerPicture(exercise:Exercise){
 const comparisons=comparisonPictures(exercise.steps,exercise.id);
 if(comparisons){
   // A single cumulative construction retains the compass traces in its
   // last frame. Distinct examples still need both sides of the comparison.
   const drawings=[...comparisons.values()];
   const node=<StillIllustrations.Provider value={true}>
     {exercise.steps.every(s=>s.drawing?.kind==="compass")?drawings.at(-1):
       <div className="comparison-steps">{drawings}</div>}
   </StillIllustrations.Provider>;
   return {node,comparisons,after:undefined,pair:false} as const;
 }
 const picture=stepPicture(exercise.steps,exercise.id);
 if(picture)return picture;
 const Graph=diagrams.get(exercise.id);
 if(!Graph)return null;
 // For a moving boundary or a retraced segment, see the setup first.
 return {
   after:integralAnswerIds.includes(exercise.id)?1:undefined,
   node:<Graph key={exercise.id} exercise={exercise}/>,
   pair:true,
 } as const;
}

export function answerGraph(exercise:Exercise){
 return answerPicture(exercise)?.node??null;
}

export default function ExerciseAnswerDiagram({exercise}:{exercise:Exercise}){
 return answerGraph(exercise)??<Math1LogicAnswerDiagram exercise={exercise}/>;
}
