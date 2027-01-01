import type {DrawingProps} from "../../lib/picture-groups";
import RecurrenceSteps from "../RecurrenceSteps";
import SumPieces from "../SumPieces";
import SumColumns from "../SumColumns";
import SequenceSteps from "../SequenceSteps";

export default function SequencesPictures({drawing}:DrawingProps<"Sequences">){
  switch(drawing.kind){
    case "recurrence-steps":return <RecurrenceSteps task={drawing.task}/>;
    case "sum-pieces":return <SumPieces task={drawing.task}/>;
    case "sum-columns":return <SumColumns task={drawing.task}/>;
    case "sequence-steps":return <SequenceSteps task={drawing.task}/>;
  }
}
