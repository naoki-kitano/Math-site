import {loadPicture} from "./load-picture";
import {useState,type ComponentType} from "react";
import type {Renderers} from "../../lib/picture-groups";
import type {panels as authored} from "./library";

type Loaders<T>={ [G in keyof T]:()=>Promise<{default:T[G]}> };
const loaders:Loaders<Renderers>={
  Number:()=>import("./Number"),
  Junior:()=>import("./Junior"),
  Algebra:()=>import("./Algebra"),
  Measurement:()=>import("./Measurement"),
  Data:()=>import("./Data"),
  Space:()=>import("./Space"),
  Geometry:()=>import("./Geometry"),
  Counting:()=>import("./Counting"),
  Integer:()=>import("./Integer"),
  Powers:()=>import("./Powers"),
  Trigonometry:()=>import("./Trigonometry"),
  Coordinate:()=>import("./Coordinate"),
  Polynomials:()=>import("./Polynomials"),
  Statistics:()=>import("./Statistics"),
  Sequences:()=>import("./Sequences"),
  Limits:()=>import("./Limits"),
  Calculus:()=>import("./Calculus"),
  Conics:()=>import("./Conics"),
  Vectors:()=>import("./Vectors"),
};

const panelLoaders:Loaders<typeof authored>={
  JuniorStructure:()=>import("../JuniorStructure"),
  MathCStructure:()=>import("../MathCStructure"),
  MathBSequenceStructure:()=>import("../MathBSequenceStructure"),
  MathBStatisticsStructure:()=>import("../MathBStatisticsStructure"),
  MathBSocietyStructure:()=>import("../MathBSocietyStructure"),
  MathACountingStructure:()=>import("../MathACountingStructure"),
  MathAProbabilityStructure:()=>import("../MathAProbabilityStructure"),
  MathAGeometryStructure:()=>import("../MathAGeometryStructure"),
  MathASpaceStructure:()=>import("../MathASpaceStructure"),
  MathAIntegerStructure:()=>import("../MathAIntegerStructure"),
  Math1DataDiagram:()=>import("../Math1DataDiagram"),
  Math1TrigDiagram:()=>import("../Math1TrigDiagram"),
  Math1QuadraticDiagram:()=>import("../Math1QuadraticDiagram"),
  Math1LogicDiagram:()=>import("../Math1LogicDiagram"),
  Math1AlgebraDiagram:()=>import("../Math1AlgebraDiagram"),
  Math2AlgebraDiagram:()=>import("../Math2AlgebraDiagram"),
  Math2GeometryDiagram:()=>import("../Math2GeometryDiagram"),
  Math2TrigDiagram:()=>import("../Math2TrigDiagram"),
  Math2ExplogDiagram:()=>import("../Math2ExplogDiagram"),
  Math2CalculusDiagram:()=>import("../Math2CalculusDiagram"),
  Math3StructureDiagram:()=>import("../Math3StructureDiagram"),
  ConceptExplorer:()=>import("../ConceptExplorer"),
  VisualLessonExplorer:()=>import("../VisualLessonExplorer"),
  ParabolaExplorer:()=>import("../ParabolaExplorer"),
  UnitCircleExplorer:()=>import("../UnitCircleExplorer"),
  UnitCircleCoordinates:()=>import("../UnitCircleCoordinates"),
  BaseChangeDiagram:()=>import("../BaseChangeDiagram"),
  LessonDiagrams:()=>import("../LessonDiagrams"),
  Math3LimitDiagrams:()=>import("../Math3LimitDiagrams"),
  Math3DefiniteDiagrams:()=>import("../Math3DefiniteDiagrams"),
  Math3DerivativeDiagrams:()=>import("../Math3DerivativeDiagrams"),
  Math3ApplicationDiagrams:()=>import("../Math3ApplicationDiagrams"),
  Math3IntegralDiagrams:()=>import("../Math3IntegralDiagrams"),
  Math3IntegralApplicationDiagrams:()=>import("../Math3IntegralApplicationDiagrams"),
};

// Resolve a single component whether it is needed on opening, on the next
// step or via a direct link. Once mounted, don't restart its animation just
// because a background request finished in the meantime.
function gallery<T>(files:Loaders<T>){
  type Key=keyof T;
  type Panel=ComponentType<Record<string,unknown>>;
  const loaded=new Map<Key,Panel>();
  const entries=(Object.keys(files) as Key[]).map(name=>{
    const load=files[name] as ()=>Promise<{default:Panel}>;
    const Deferred=loadPicture(String(name),load,module=>module.default);
    function Picture(props:Record<string,unknown>){
      const [View]=useState(()=>loaded.get(name)??Deferred);
      return <View {...props}/>;
    }
    return [name,Picture];
  });
  async function preload(names:readonly Key[]){
    await Promise.all(names.map(async name=>{
      if(loaded.has(name))return;
      const picture=await files[name]();
      loaded.set(name,picture.default as Panel);
    }));
    return names;
  }
  return {components:Object.fromEntries(entries) as T,preload};
}

export const {components:renderers,preload:preloadPictures}=gallery(loaders);
export const {components:panels,preload:preloadPanels}=gallery(panelLoaders);
