import type {DrawingProps} from "../../lib/picture-groups";
import ParametricStrip from "../ParametricStrip";
import SubstitutionPicture from "../SubstitutionPicture";
import WasherSlice from "../WasherSlice";
import RotationSlice from "../RotationSlice";
import ShiftedWasherSlice from "../ShiftedWasherSlice";
import ArcProjection from "../ArcProjection";
import AreaBands from "../AreaBands";
import EndpointChange from "../EndpointChange";
import OddRemainder from "../OddRemainder";
import OppositeAreas from "../OppositeAreas";
import FenceChange from "../FenceChange";
import TangentChange from "../TangentChange";

export default function CalculusPictures({drawing}:DrawingProps<"Calculus">){
  switch(drawing.kind){
    case "substitution":return <SubstitutionPicture task={drawing.task}/>;
    case "rotation-slice":return <RotationSlice task={drawing.task}/>;
    case "washer":return <WasherSlice task={drawing.task}/>;
    case "shifted-washer":return <ShiftedWasherSlice task={drawing.task}/>;
    case "parametric-strip":return <ParametricStrip task={drawing.task}/>;
    case "arc-projection":return <ArcProjection task={drawing.task}/>;
    case "area-bands":return <AreaBands task={drawing.task}/>;
    case "endpoint-change":return <EndpointChange task={drawing.task}/>;
    case "odd-remainder":return <OddRemainder task={drawing.task}/>;
    case "opposite-areas":return <OppositeAreas task={drawing.task}/>;
    case "fence-change":return <FenceChange task={drawing.task}/>;
    case "tangent-change":return <TangentChange task={drawing.task}/>;
  }
}
