import type {DrawingProps} from "../../lib/picture-groups";
import SpaceSteps from "../SpaceSteps";
import VectorRoutes from "../VectorRoutes";
import VectorSection from "../VectorSection";
import VectorSteps from "../VectorSteps";

export default function VectorsPictures({drawing}:DrawingProps<"Vectors">){
  switch(drawing.kind){
    case "space-steps":return <SpaceSteps task={drawing.task}/>;
    case "vector-routes":return <VectorRoutes task={drawing.task}/>;
    case "vector-section":return <VectorSection task={drawing.task}/>;
    case "vector-steps":return <VectorSteps task={drawing.task}/>;
  }
}
