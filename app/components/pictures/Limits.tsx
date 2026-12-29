import type {DrawingProps} from "../../lib/picture-groups";
import DifferenceQuotient from "../DifferenceQuotient";
import LimitValue from "../LimitValue";
import LimitBranches from "../LimitBranches";
import SequenceLimits from "../SequenceLimits";
import TermAndSum from "../TermAndSum";
import FunctionRoutes from "../FunctionRoutes";
import RootGraph from "../RootGraph";
import AffineRangePicture from "../AffineRangePicture";
import HolePicture from "../HolePicture";

export default function LimitsPictures({drawing}:DrawingProps<"Limits">){
  switch(drawing.kind){
    case "difference-quotient":return <DifferenceQuotient task={drawing.task}/>;
    case "limit-value":return <LimitValue task={drawing.task}/>;
    case "limit-branches":return <LimitBranches task={drawing.task}/>;
    case "sequence-limits":return <SequenceLimits task={drawing.task}/>;
    case "term-and-sum":return <TermAndSum task={drawing.task}/>;
    case "function-routes":return <FunctionRoutes task={drawing.task}/>;
    case "root-graph":return <RootGraph task={drawing.task}/>;
    case "affine":return <AffineRangePicture task={drawing.task}/>;
    case "hole":return <HolePicture task={drawing.task}/>;
  }
}
