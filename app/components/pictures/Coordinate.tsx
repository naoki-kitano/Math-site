import type {DrawingProps} from "../../lib/picture-groups";
import RegionPicture from "../RegionPicture";
import LocusPicture from "../LocusPicture";
import ChordPicture from "../ChordPicture";
import CirclePairPicture from "../CirclePairPicture";
import PivotPicture from "../PivotPicture";
import ContactPicture from "../ContactPicture";
import IntersectionPicture from "../IntersectionPicture";
import CirclePicture,{RadiusPicture} from "../CirclePicture";
import FootPicture from "../FootPicture";
import DirectionPicture from "../DirectionPicture";
import FixedLinePicture from "../FixedLinePicture";
import SectionPicture from "../SectionPicture";
import DisplacementPicture from "../DisplacementPicture";

export default function CoordinatePictures({drawing}:DrawingProps<"Coordinate">){
  switch(drawing.kind){
    case "region":return <RegionPicture task={drawing.task}/>;
    case "locus":return <LocusPicture task={drawing.task}/>;
    case "chord":return <ChordPicture task={drawing.task}/>;
    case "circles":return <CirclePairPicture task={drawing.task}/>;
    case "pivot":return <PivotPicture task={drawing.task}/>;
    case "contact":return <ContactPicture task={drawing.task}/>;
    case "crossing":return <IntersectionPicture task={drawing.task}/>;
    case "radius":return <RadiusPicture task={drawing.task}/>;
    case "circle":return <CirclePicture task={drawing.task}/>;
    case "foot":return <FootPicture task={drawing.task}/>;
    case "direction":return <DirectionPicture task={drawing.task}/>;
    case "fixed":return <FixedLinePicture task={drawing.task}/>;
    case "slope":case "components":return <DisplacementPicture task={drawing.task} mode={drawing.kind}/>;
    case "section":return <SectionPicture task={drawing.task}/>;
  }
}
