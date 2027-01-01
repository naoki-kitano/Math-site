import type {DrawingProps} from "../../lib/picture-groups";
import ConstructionPicture from "../ConstructionPicture";
import SolidCounts from "../SolidCounts";
import TriangleMeasures from "../TriangleMeasures";
import TriangleCenters from "../TriangleCenters";
import TriangleRatios from "../TriangleRatios";
import {BoxSection} from "../CuboidPlanes";
import {BisectorPicture,CornerPicture} from "../ChapterGeometry";
import PlaneDistancePicture from "../PlaneDistancePicture";
import DisplacementPicture from "../DisplacementPicture";
import {BoxAnswer} from "../BoxPicture";

export default function SpacePictures({drawing}:DrawingProps<"Space">){
  switch(drawing.kind){
    case "compass":return <ConstructionPicture task={drawing.task}/>;
    case "triangle-measure":return <TriangleMeasures task={drawing.task}/>;
    case "triangle-center":return <TriangleCenters task={drawing.task}/>;
    case "cevian":return <TriangleRatios task={drawing.task}/>;
    case "solid-counts":return <SolidCounts task={drawing.task}/>;
    case "box-section":return <BoxSection {...drawing.task}/>;
    case "corner":return <CornerPicture task={drawing.task}/>;
    case "bisector":return <BisectorPicture task={drawing.task}/>;
    case "plane-distance":return <PlaneDistancePicture task={drawing.task}/>;
    case "displacement":return <DisplacementPicture task={drawing.task}/>;
    case "box":return <BoxAnswer task={drawing.task}/>;
  }
}
