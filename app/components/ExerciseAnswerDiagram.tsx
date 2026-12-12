import Math1QuadraticAnswerDiagram, {math1QuadraticAnswerIds} from "./Math1QuadraticAnswerDiagram";
import Math1AlgebraAnswerDiagram, {math1AlgebraAnswerCaseIds} from "./Math1AlgebraAnswerDiagram";
import Math1DataAnswerDiagram from "./Math1DataAnswerDiagram";
import {math1DataAnswerFigures} from "../content/math1-data-answer-figures";
import Math1LogicAnswerDiagram from "./Math1LogicAnswerDiagram";
import type {Exercise} from "../content/lessons";
import Math2GeometryAnswerDiagram, {geometryAnswerSpecs} from "./Math2GeometryAnswerDiagram";
import Math2TrigAnswerDiagram, {trigAnswerDiagramIds} from "./Math2TrigAnswerDiagram";
import Math2ExplogAnswerDiagram, {explogAnswerIds} from "./Math2ExplogAnswerDiagram";

// Only exact, authored matches. Keep a proof's optional lemma beside the
// reasoning. It is not a graph and must not become a blank navigation step.
const diagrams=new Map<string,typeof Math1DataAnswerDiagram>();
for(const [ids,diagram] of [
 [math1AlgebraAnswerCaseIds,Math1AlgebraAnswerDiagram],
 [Object.keys(math1DataAnswerFigures),Math1DataAnswerDiagram],
 [math1QuadraticAnswerIds,Math1QuadraticAnswerDiagram],
 [Object.keys(geometryAnswerSpecs),Math2GeometryAnswerDiagram],
 [trigAnswerDiagramIds,Math2TrigAnswerDiagram],
 [explogAnswerIds,Math2ExplogAnswerDiagram],
] as const){
 for(const id of ids){
  if(diagrams.has(id))throw Error("Duplicate answer figure "+id);
  diagrams.set(id,diagram);
 }
}

export function answerGraph(exercise:Exercise){
 const Graph=diagrams.get(exercise.id);
 return Graph?<Graph key={exercise.id} exercise={exercise}/>:null;
}

export default function ExerciseAnswerDiagram({exercise}:{exercise:Exercise}){
 return answerGraph(exercise)??<Math1LogicAnswerDiagram exercise={exercise}/>;
}
