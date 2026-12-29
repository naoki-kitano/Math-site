import type {DrawingProps} from "../../lib/picture-groups";
import ComplexPoint from "../ComplexPoint";
import ParametricSteps from "../ParametricSteps";
import ConicSteps from "../ConicSteps";
import ComplexSteps from "../ComplexSteps";

export default function ConicsPictures({drawing}:DrawingProps<"Conics">){
  switch(drawing.kind){
    case "complex-point":return <ComplexPoint task={drawing.task}/>;
    case "parametric-steps":return <ParametricSteps task={drawing.task}/>;
    case "conic-steps":return <ConicSteps task={drawing.task}/>;
    case "complex-steps":return <ComplexSteps task={drawing.task}/>;
  }
}
