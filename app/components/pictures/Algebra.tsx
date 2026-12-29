import type {DrawingProps} from "../../lib/picture-groups";
import QuadraticModel from "../QuadraticModel";
import QuadraticRegion from "../QuadraticRegion";
import QuadraticTrace from "../QuadraticTrace";
import ParabolaMotion from "../ParabolaMotion";
import FiniteOutputs from "../FiniteOutputs";
import LogicPicture from "../LogicPicture";
import SetColumns from "../SetColumns";
import MeasureDistance from "../MeasureDistance";
import RangeComparison from "../RangeComparison";
import RootLengths from "../RootLengths";
import BinomialProduct from "../BinomialProduct";
import SquareCompletion from "../SquareCompletion";

export default function AlgebraPictures({drawing}:DrawingProps<"Algebra">){
  switch(drawing.kind){
    case "quadratic-model":return <QuadraticModel task={drawing.task}/>;
    case "quadratic-region":return <QuadraticRegion task={drawing.task}/>;
    case "quadratic-trace":return <QuadraticTrace task={drawing.task}/>;
    case "parabola-motion":return <ParabolaMotion task={drawing.task}/>;
    case "finite-outputs":return <FiniteOutputs task={drawing.task}/>;
    case "logic-picture":return <LogicPicture task={drawing.task}/>;
    case "set-columns":return <SetColumns task={drawing.task}/>;
    case "measure-distance":return <MeasureDistance task={drawing.task}/>;
    case "range-comparison":return <RangeComparison task={drawing.task}/>;
    case "root-lengths":return <RootLengths task={drawing.task}/>;
    case "binomial-product":return <BinomialProduct task={drawing.task}/>;
    case "complete":return <SquareCompletion task={drawing.task}/>;
  }
}
