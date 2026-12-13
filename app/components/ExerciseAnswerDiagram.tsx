import Math1QuadraticAnswerDiagram, {math1QuadraticAnswerIds} from "./Math1QuadraticAnswerDiagram";
import Math1AlgebraAnswerDiagram, {math1AlgebraAnswerCaseIds} from "./Math1AlgebraAnswerDiagram";
import Math1DataAnswerDiagram from "./Math1DataAnswerDiagram";
import {math1DataAnswerFigures} from "../content/math1-data-answer-figures";
import Math1LogicAnswerDiagram from "./Math1LogicAnswerDiagram";
import type {Exercise} from "../content/lessons";
import Math2GeometryAnswerDiagram from "./Math2GeometryAnswerDiagram";
import Math2TrigAnswerDiagram, {trigAnswerDiagramIds} from "./Math2TrigAnswerDiagram";
import Math2ExplogAnswerDiagram, {explogAnswerIds} from "./Math2ExplogAnswerDiagram";

import JuniorQuestionDiagram from "./JuniorQuestionDiagram";
import {BoxAnswer,BoxGivens} from "./BoxPicture";
import ProbabilityPicture from "./ProbabilityPicture";
import IntegralAnswerPicture, {integralAnswerIds} from "./IntegralAnswerPicture";
import Math3AnswerDiagram, {limitAndRangeFigures} from "./Math3AnswerDiagram";

// Only exact, authored matches. Keep a proof's optional lemma beside the
// reasoning. It is not a graph and must not become a blank navigation step.
const diagrams=new Map<string,typeof Math1DataAnswerDiagram>();
for(const [ids,diagram] of [
 [math1AlgebraAnswerCaseIds,Math1AlgebraAnswerDiagram],
 [Object.keys(math1DataAnswerFigures),Math1DataAnswerDiagram],
 [math1QuadraticAnswerIds,Math1QuadraticAnswerDiagram],
 [trigAnswerDiagramIds,Math2TrigAnswerDiagram],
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
 const box=exercise.steps[0]?.box;
 if(box)return revealed?null:<BoxGivens task={box}/>;
 return <JuniorQuestionDiagram exercise={exercise}/>;
}

// The moving boundary (or retraced segment) explains the setup before
// the learner evaluates the integral or compares the two final lengths.
export function answerVisualAfter(exercise:Exercise){
 return exercise.steps[0]?.box||exercise.steps[0]?.probabilityArea||integralAnswerIds.includes(exercise.id)?1:undefined;
}

export function answerGraph(exercise:Exercise){
 const box=exercise.steps[0]?.box;
 if(box)return <BoxAnswer key={exercise.id} task={box}/>;
 const area=exercise.steps[0]?.probabilityArea;
 if(area)return <ProbabilityPicture key={exercise.id} area={area}/>;
 const Graph=exercise.region?Math2GeometryAnswerDiagram:diagrams.get(exercise.id);
 return Graph?<Graph key={exercise.id} exercise={exercise}/>:null;
}

export default function ExerciseAnswerDiagram({exercise}:{exercise:Exercise}){
 return answerGraph(exercise)??<Math1LogicAnswerDiagram exercise={exercise}/>;
}
