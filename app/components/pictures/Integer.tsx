import type {DrawingProps} from "../../lib/picture-groups";
import IntegerActivity from "../IntegerActivity";
import CoordinatePlanes from "../CoordinatePlanes";
import BinaryPlaces from "../BinaryPlaces";
import DecimalShift from "../DecimalShift";
import LatticeSolutions from "../LatticeSolutions";
import EuclideanCut from "../EuclideanCut";
import ResidueSteps from "../ResidueSteps";
import RemainderShift from "../RemainderShift";
import CommonFactors from "../CommonFactors";
import FactorChoices from "../FactorChoices";

export default function IntegerPictures({drawing}:DrawingProps<"Integer">){
  switch(drawing.kind){
    case "integer-activity":return <IntegerActivity task={drawing.task}/>;
    case "coordinate-planes":return <CoordinatePlanes task={drawing.task}/>;
    case "binary-places":return <BinaryPlaces task={drawing.task}/>;
    case "decimal-shift":return <DecimalShift task={drawing.task}/>;
    case "lattice-solutions":return <LatticeSolutions task={drawing.task}/>;
    case "euclidean-cut":return <EuclideanCut task={drawing.task}/>;
    case "residue-steps":return <ResidueSteps task={drawing.task}/>;
    case "remainder-shift":return <RemainderShift task={drawing.task}/>;
    case "common-factors":return <CommonFactors task={drawing.task}/>;
    case "factor-choices":return <FactorChoices task={drawing.task}/>;
  }
}
