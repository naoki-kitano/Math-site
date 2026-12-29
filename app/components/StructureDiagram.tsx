import {Suspense} from "react";
import {panels} from "./pictures/library";
import {structurePanel} from "../lib/lesson-pictures";

export default function StructureDiagram(props:{kind:string;stage:number;reduce:boolean}){
 const Illustration=panels[structurePanel(props.kind)];
 return <Suspense fallback={<p role="status">図を読み込んでいます。</p>}>
   <Illustration {...props}/>
 </Suspense>;
}
