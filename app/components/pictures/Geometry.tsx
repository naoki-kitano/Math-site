import type {DrawingProps} from "../../lib/picture-groups";
import TwoCircles from "../TwoCircles";
import PowerOfPoint from "../PowerOfPoint";
import TangentContact from "../TangentContact";
import AngleArcs from "../AngleArcs";
import TriangleSides from "../TriangleSides";
import ParallelCut from "../ParallelCut";
import FigureMatch from "../FigureMatch";

export default function GeometryPictures({drawing}:DrawingProps<"Geometry">){
  switch(drawing.kind){
    case "two-circles":return <TwoCircles task={drawing.task}/>;
    case "power-of-point":return <PowerOfPoint task={drawing.task}/>;
    case "tangent-contact":return <TangentContact task={drawing.task}/>;
    case "angle-arcs":return <AngleArcs task={drawing.task}/>;
    case "triangle-sides":return <TriangleSides task={drawing.task}/>;
    case "parallel-cut":return <ParallelCut task={drawing.task}/>;
    case "figure-match":return <FigureMatch task={drawing.task}/>;
  }
}
