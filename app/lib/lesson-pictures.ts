import type {FormulaLesson} from "../content/formula-correspondence";
import type {panels} from "../components/pictures/library";
import {relationStarts} from "../content/relation-lessons";
import {visualLessons} from "../content/visual-lessons";

type Panel=keyof typeof panels;

export function structurePanel(kind:string){
  if(kind.startsWith("jr-"))return "JuniorStructure" as const;
  if(kind.startsWith("mc-"))return "MathCStructure" as const;
  if(kind.startsWith("mb-sequence-"))return "MathBSequenceStructure" as const;
  if(kind.startsWith("mb-statistics-"))return "MathBStatisticsStructure" as const;
  if(kind.startsWith("mb-society-"))return "MathBSocietyStructure" as const;
  if(kind.startsWith("ma-counting-"))return "MathACountingStructure" as const;
  if(kind.startsWith("ma-probability-"))return "MathAProbabilityStructure" as const;
  if(kind.startsWith("ma-geometry-"))return "MathAGeometryStructure" as const;
  if(kind.startsWith("ma-space-"))return "MathASpaceStructure" as const;
  if(kind.startsWith("ma-integer-"))return "MathAIntegerStructure" as const;
  if(kind.startsWith("m1-data-"))return "Math1DataDiagram" as const;
  if(kind.startsWith("m1-trig-"))return "Math1TrigDiagram" as const;
  if(kind.startsWith("m1-quadratic-"))return "Math1QuadraticDiagram" as const;
  if(kind.startsWith("m1-logic-"))return "Math1LogicDiagram" as const;
  if(kind.startsWith("m1-algebra-"))return "Math1AlgebraDiagram" as const;
  if(kind.startsWith("m2-algebra-"))return "Math2AlgebraDiagram" as const;
  if(kind.startsWith("m2-geometry-"))return "Math2GeometryDiagram" as const;
  if(kind.startsWith("m2-trig-"))return "Math2TrigDiagram" as const;
  if(kind.startsWith("m2-explog-"))return "Math2ExplogDiagram" as const;
  if(kind.startsWith("m2-calculus-"))return "Math2CalculusDiagram" as const;
  return "Math3StructureDiagram" as const;
}

export type Kind = "equation" | "conditional" | "sum" | "vector";
export const conceptKinds: Record<string, Kind> = {
  "jr-linear-equation": "equation", "ma-conditional-probability": "conditional",
  "mb-arithmetic-sum": "sum", "mc-vector-sum": "vector",
};

export function visualExplorer(slug:string){
  return Object.hasOwn(relationStarts,slug)||slug==="mc-complex-rotation"||Object.hasOwn(visualLessons,slug);
}

// These renderers are used only by the older coordinate-diagram examples.
// In the opening functions chapter functionVisualSteps also supplies figures
// that need to be separated into two steps.
export function examplePanel(chapter:string){
  switch(chapter){
    case "図形と方程式":case "指数関数・対数関数":case "微分の考え":case "積分の考え":return "LessonDiagrams" as const;
    case "数列の極限と無限級数":case "関数の極限と連続性":return "Math3LimitDiagrams" as const;
    case "微分法":return "Math3DerivativeDiagrams" as const;
    case "微分の応用":return "Math3ApplicationDiagrams" as const;
    case "不定積分":return "Math3IntegralDiagrams" as const;
    case "定積分":return "Math3DefiniteDiagrams" as const;
    case "積分の応用":return "Math3IntegralApplicationDiagrams" as const;
  }
}

export function lessonPanels(slug:string,chapter:string,formula?:FormulaLesson){
  const needed=new Set<Panel>();
  const examples=examplePanel(chapter);
  if(examples)needed.add(examples);
  if(slug==="trig-unit-circle")needed.add("UnitCircleCoordinates");
  if(slug==="trig-angle-change")needed.add("UnitCircleExplorer");
  if(slug==="m1-parabola-translation")needed.add("ParabolaExplorer");
  if(slug==="logarithm-base-change")needed.add("BaseChangeDiagram");
  if(Object.hasOwn(conceptKinds,slug)&&!(formula&&(slug.startsWith("ma-")||slug.startsWith("mb-"))))needed.add("ConceptExplorer");
  if(!formula&&visualExplorer(slug))needed.add("VisualLessonExplorer");
  for(const step of formula?.steps??[])if(step.diagram)needed.add(structurePanel(step.diagram.kind));
  return [...needed];
}
