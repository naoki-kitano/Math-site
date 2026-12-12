import LessonDiagrams from "./LessonDiagrams";
import MathOneDiagrams from "./MathOneDiagrams";
import MathACountingDiagrams from "./MathACountingDiagrams";
import MathAProbabilityDiagrams from "./MathAProbabilityDiagrams";
import MathAGeometryDiagrams from "./MathAGeometryDiagrams";
import MathASpaceDiagrams from "./MathASpaceDiagrams";
import MathAIntegerDiagrams from "./MathAIntegerDiagrams";
import MathCDiagrams from "./MathCDiagrams";
import JuniorDiagrams from "./JuniorDiagrams";

// Use the same drawing in the paced explanation and in the expanded solution.
// A diagram showing the answer can be held back until the relevant step.
type Props={slug:string;index:number;exampleId?:string;step?:number;complete?:boolean};
export default function ExampleDiagram({slug,index,exampleId,step,complete}:Props) {
 const props={slug,index};
 if(slug.startsWith("jr-"))return <JuniorDiagrams {...props} exampleId={exampleId}/>;
 if(slug.startsWith("mc-"))return <MathCDiagrams {...props}/>;
 if(slug.startsWith("ma-"))return <>
  <MathACountingDiagrams {...props}/>
  <MathAProbabilityDiagrams {...props}/>
  <MathAGeometryDiagrams {...props}/>
  <MathASpaceDiagrams {...props}/>
  <MathAIntegerDiagrams {...props}/>
 </>;
 if(slug.startsWith("m1-"))return <MathOneDiagrams {...props} step={step} complete={complete}/>;
 return <LessonDiagrams {...props}/>;
}
