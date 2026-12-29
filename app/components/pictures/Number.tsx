import type {DrawingProps} from "../../lib/picture-groups";
import RatioTable from "../RatioTable";
import SquareChoices from "../SquareChoices";
import EquationMoves from "../EquationMoves";
import FactorGroups from "../FactorGroups";
import TermGroups from "../TermGroups";
import NumberGroups from "../NumberGroups";
import ArithmeticSteps from "../ArithmeticSteps";
import SignedSteps from "../SignedSteps";

export default function NumberPictures({drawing}:DrawingProps<"Number">){
  switch(drawing.kind){
    case "ratio-table":return <RatioTable task={drawing.task}/>;
    case "square-choices":return <SquareChoices task={drawing.task}/>;
    case "equation-moves":return <EquationMoves task={drawing.task}/>;
    case "factor-groups":return <FactorGroups task={drawing.task}/>;
    case "term-groups":return <TermGroups task={drawing.task}/>;
    case "number-groups":return <NumberGroups task={drawing.task}/>;
    case "arithmetic-steps":return <ArithmeticSteps task={drawing.task}/>;
    case "signed-steps":return <SignedSteps task={drawing.task}/>;
  }
}
