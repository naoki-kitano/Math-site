import LessonDiagrams from "./LessonDiagrams";
import MathCDiagrams from "./MathCDiagrams";
import JuniorDiagrams from "./JuniorDiagrams";

// Use the same drawing in the paced explanation and in the expanded solution.
// A diagram showing the answer can be held back until the relevant step.
type Props={slug:string;index:number;exampleId?:string;step?:number;complete?:boolean};
export default function ExampleDiagram({slug,index,exampleId}:Props) {
 const props={slug,index};
 if(slug.startsWith("jr-"))return <JuniorDiagrams {...props} exampleId={exampleId}/>;
 if(slug.startsWith("mc-"))return <MathCDiagrams {...props}/>;
 // Math I and A attach each diagram to the step that uses it.
 if(slug.startsWith("m1-")||slug.startsWith("ma-"))return null;
 return <LessonDiagrams {...props}/>;
}
