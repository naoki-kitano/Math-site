import {panels} from "./pictures/library";
import {structurePanel} from "../lib/lesson-pictures";

export default function StructureDiagram(props:{kind:string;stage:number;reduce:boolean}){
 const Illustration=panels[structurePanel(props.kind)];
 return <Illustration {...props}/>;
}
