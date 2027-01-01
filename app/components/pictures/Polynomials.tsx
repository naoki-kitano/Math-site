import type {DrawingProps} from "../../lib/picture-groups";
import SlopeGraph from "../SlopeGraph";
import RatePicture from "../RatePicture";
import FitConstant from "../FitConstant";
import PrimitiveChoice from "../PrimitiveChoice";
import AreaPicture from "../AreaPicture";
import TangentPicture from "../TangentPicture";
import CubicLevel from "../CubicLevel";
import IntervalValues from "../IntervalValues";
import VariationPicture from "../VariationPicture";

export default function PolynomialsPictures({drawing}:DrawingProps<"Polynomials">){
  switch(drawing.kind){
    case "slope-graph":return <SlopeGraph task={drawing.task}/>;
    case "rate":return <RatePicture task={drawing.task}/>;
    case "fit-constant":return <FitConstant task={drawing.task}/>;
    case "primitive":return <PrimitiveChoice offset={drawing.task}/>;
    case "gap":return <AreaPicture task={drawing.task}/>;
    case "cubic-level":return <CubicLevel task={drawing.task}/>;
    case "interval-values":return <IntervalValues task={drawing.task}/>;
    case "variation":return <VariationPicture task={drawing.task}/>;
    case "tangent":return <TangentPicture target={drawing.task}/>;
  }
}
