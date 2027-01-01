import {useContext} from "react";
import {DiagramLayoutContext} from "./DiagramLayout";
import {MathText} from "./MathText";
import type {CoordinateDiagramProps} from "./CoordinateDiagram";

type Props = Pick<CoordinateDiagramProps,"title"|"description"|"pairedDescription"|"integrated"> & {id:string};

export default function CoordinateCaption({id,title,description,pairedDescription,integrated}:Props){
  const paired=useContext(DiagramLayoutContext)==="paired";
  const brief=paired?pairedDescription:undefined;
  return <>
    {!integrated&&brief===undefined&&<h3>{title}</h3>}
    <p id={id} className={integrated||brief===""?"sr-only":undefined}>
      <MathText text={brief||description}/>
    </p>
  </>;
}
