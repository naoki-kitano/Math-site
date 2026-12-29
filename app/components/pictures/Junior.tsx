import type {DrawingProps} from "../../lib/picture-groups";
import RightTrianglePicture from "../RightTrianglePicture";
import CountShares from "../CountShares";
import OrderedCenters from "../OrderedCenters";
import HeightChange from "../HeightChange";
import PythagorasUse from "../PythagorasUse";
import InscribedAngle from "../InscribedAngle";
import CongruentTriangles from "../CongruentTriangles";
import ReadingGraphs from "../ReadingGraphs";
import ChartSteps from "../ChartSteps";

export default function JuniorPictures({drawing}:DrawingProps<"Junior">){
  switch(drawing.kind){
    case "right-triangle":return <RightTrianglePicture task={drawing.task}/>;
    case "count-shares":return <CountShares task={drawing.task}/>;
    case "ordered-centers":return <OrderedCenters task={drawing.task}/>;
    case "height-change":return <HeightChange task={drawing.task}/>;
    case "pythagoras-use":return <PythagorasUse task={drawing.task}/>;
    case "inscribed-angle":return <InscribedAngle task={drawing.task}/>;
    case "congruent-triangles":return <CongruentTriangles task={drawing.task}/>;
    case "reading-graphs":return <ReadingGraphs task={drawing.task}/>;
    case "chart-steps":return <ChartSteps task={drawing.task}/>;
  }
}
