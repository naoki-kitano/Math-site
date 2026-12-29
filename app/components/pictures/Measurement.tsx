import type {DrawingProps} from "../../lib/picture-groups";
import PyramidSection from "../PyramidSection";
import Heights from "../Heights";
import CosineHinge from "../CosineHinge";
import SineModel from "../SineModel";
import UpperCircle from "../UpperCircle";
import SpecialRatio from "../SpecialRatio";
import TriangleFocus from "../TriangleFocus";
import TriangleChoice from "../TriangleChoice";

export default function MeasurementPictures({drawing}:DrawingProps<"Measurement">){
  switch(drawing.kind){
    case "pyramid-section":return <PyramidSection task={drawing.task}/>;
    case "heights":return <Heights task={drawing.task}/>;
    case "cosine-hinge":return <CosineHinge task={drawing.task}/>;
    case "sine-model":return <SineModel task={drawing.task}/>;
    case "upper-circle":return <UpperCircle task={drawing.task}/>;
    case "special-ratio":return <SpecialRatio task={drawing.task}/>;
    case "triangle-focus":return <TriangleFocus task={drawing.task}/>;
    case "triangle-choice":return <TriangleChoice task={drawing.task}/>;
  }
}
