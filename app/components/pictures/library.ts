// The server and the mathematical display tests render the same JSX
// synchronously. The client entry for this module is ./deferred.
import type {PictureGroup,Renderers} from "../../lib/picture-groups";
import Number from "./Number";
import Junior from "./Junior";
import Algebra from "./Algebra";
import Measurement from "./Measurement";
import Data from "./Data";
import Space from "./Space";
import Geometry from "./Geometry";
import Counting from "./Counting";
import Integer from "./Integer";
import Powers from "./Powers";
import Trigonometry from "./Trigonometry";
import Coordinate from "./Coordinate";
import Polynomials from "./Polynomials";
import Statistics from "./Statistics";
import Sequences from "./Sequences";
import Limits from "./Limits";
import Calculus from "./Calculus";
import Conics from "./Conics";
import Vectors from "./Vectors";
export const renderers:Renderers={
  Number, Junior, Algebra, Measurement, Data, Space, Geometry, Counting, Integer, Powers, Trigonometry, Coordinate, Polynomials, Statistics, Sequences, Limits, Calculus, Conics, Vectors,
};

export function preloadPictures(groups:readonly PictureGroup[]){
  return Promise.resolve(groups);
}

import JuniorStructure from "../JuniorStructure";
import MathCStructure from "../MathCStructure";
import MathBSequenceStructure from "../MathBSequenceStructure";
import MathBStatisticsStructure from "../MathBStatisticsStructure";
import MathBSocietyStructure from "../MathBSocietyStructure";
import MathACountingStructure from "../MathACountingStructure";
import MathAProbabilityStructure from "../MathAProbabilityStructure";
import MathAGeometryStructure from "../MathAGeometryStructure";
import MathASpaceStructure from "../MathASpaceStructure";
import MathAIntegerStructure from "../MathAIntegerStructure";
import Math1DataDiagram from "../Math1DataDiagram";
import Math1TrigDiagram from "../Math1TrigDiagram";
import Math1QuadraticDiagram from "../Math1QuadraticDiagram";
import Math1LogicDiagram from "../Math1LogicDiagram";
import Math1AlgebraDiagram from "../Math1AlgebraDiagram";
import Math2AlgebraDiagram from "../Math2AlgebraDiagram";
import Math2GeometryDiagram from "../Math2GeometryDiagram";
import Math2TrigDiagram from "../Math2TrigDiagram";
import Math2ExplogDiagram from "../Math2ExplogDiagram";
import Math2CalculusDiagram from "../Math2CalculusDiagram";
import Math3StructureDiagram from "../Math3StructureDiagram";
import ConceptExplorer from "../ConceptExplorer";
import VisualLessonExplorer from "../VisualLessonExplorer";
import ParabolaExplorer from "../ParabolaExplorer";
import UnitCircleExplorer from "../UnitCircleExplorer";
import UnitCircleCoordinates from "../UnitCircleCoordinates";
import BaseChangeDiagram from "../BaseChangeDiagram";
import LessonDiagrams from "../LessonDiagrams";
import Math3LimitDiagrams from "../Math3LimitDiagrams";
import Math3DefiniteDiagrams from "../Math3DefiniteDiagrams";
import Math3DerivativeDiagrams from "../Math3DerivativeDiagrams";
import Math3ApplicationDiagrams from "../Math3ApplicationDiagrams";
import Math3IntegralDiagrams from "../Math3IntegralDiagrams";
import Math3IntegralApplicationDiagrams from "../Math3IntegralApplicationDiagrams";

export const panels={
  JuniorStructure,
  MathCStructure,
  MathBSequenceStructure,
  MathBStatisticsStructure,
  MathBSocietyStructure,
  MathACountingStructure,
  MathAProbabilityStructure,
  MathAGeometryStructure,
  MathASpaceStructure,
  MathAIntegerStructure,
  Math1DataDiagram,
  Math1TrigDiagram,
  Math1QuadraticDiagram,
  Math1LogicDiagram,
  Math1AlgebraDiagram,
  Math2AlgebraDiagram,
  Math2GeometryDiagram,
  Math2TrigDiagram,
  Math2ExplogDiagram,
  Math2CalculusDiagram,
  Math3StructureDiagram,
  ConceptExplorer,
  VisualLessonExplorer,
  ParabolaExplorer,
  UnitCircleExplorer,
  UnitCircleCoordinates,
  BaseChangeDiagram,
  LessonDiagrams,
  Math3LimitDiagrams,
  Math3DefiniteDiagrams,
  Math3DerivativeDiagrams,
  Math3ApplicationDiagrams,
  Math3IntegralDiagrams,
  Math3IntegralApplicationDiagrams,
};

export function preloadPanels(names:readonly (keyof typeof panels)[]){
  return Promise.resolve(names);
}
