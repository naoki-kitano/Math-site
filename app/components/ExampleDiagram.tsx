import {PictureLoading} from "./PictureStatus";
import {Suspense} from "react";
import {panels} from "./pictures/library";
import {directory} from "../lib/directory";
import {examplePanel} from "../lib/lesson-pictures";
import Math3FunctionDiagrams from "./Math3FunctionDiagrams";

const chapters=new Map(directory.titles.map(({slug,chapter})=>[slug,chapter]));
// Use the same drawing in the paced explanation and in the expanded solution.
type Props={slug:string;index:number;exampleId?:string;step?:number;complete?:boolean};
export default function ExampleDiagram({slug,index}:Props) {
 const chapter=chapters.get(slug)??"";
 if(chapter==="関数を読むための基礎")return <Math3FunctionDiagrams slug={slug} index={index}/>;
 const group=examplePanel(chapter);
 if(!group)return null;
 const Illustration=panels[group];
 return <Suspense fallback={<PictureLoading/>}>
   <Illustration slug={slug} index={index}/>
 </Suspense>;
}
