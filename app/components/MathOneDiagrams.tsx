import Math1LogicExampleDiagram from "./Math1LogicExampleDiagram";
import MathOneQuadraticDiagrams from "./MathOneQuadraticDiagrams";
import MathOneTrigDiagrams from "./MathOneTrigDiagrams";
import MathOneDataDiagrams from "./MathOneDataDiagrams";
export default function MathOneDiagrams({slug,index,step,complete}:{slug:string;index:number;step?:number;complete?:boolean}) {
  return <><Math1LogicExampleDiagram slug={slug} index={index} step={step} complete={complete}/><MathOneQuadraticDiagrams slug={slug} index={index} step={step} complete={complete}/><MathOneTrigDiagrams slug={slug} index={index} step={step} complete={complete}/><MathOneDataDiagrams slug={slug} index={index} step={step} complete={complete}/></>;
}
