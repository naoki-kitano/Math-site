import type {DrawingProps} from "../../lib/picture-groups";
import InferenceCases from "../InferenceCases";
import PairedValues from "../PairedValues";
import DataChanges from "../DataChanges";
import DeviationShapes from "../DeviationShapes";
import BoxMeasures from "../BoxMeasures";
import CenterValues from "../CenterValues";
import ClassGroups from "../ClassGroups";
import DeviationProducts from "../DeviationProducts";

export default function DataPictures({drawing}:DrawingProps<"Data">){
  switch(drawing.kind){
    case "inference-cases":return <InferenceCases task={drawing.task}/>;
    case "paired-values":return <PairedValues task={drawing.task}/>;
    case "data-changes":return <DataChanges task={drawing.task}/>;
    case "deviation-shapes":return <DeviationShapes task={drawing.task}/>;
    case "box-measures":return <BoxMeasures task={drawing.task}/>;
    case "center-values":return <CenterValues task={drawing.task}/>;
    case "class-groups":return <ClassGroups task={drawing.task}/>;
    case "products":return <DeviationProducts pairs={drawing.task}/>;
  }
}
