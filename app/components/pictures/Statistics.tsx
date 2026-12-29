import type {DrawingProps} from "../../lib/picture-groups";
import WaterReadings from "../WaterReadings";
import InterestBasis from "../InterestBasis";
import TestRegion from "../TestRegion";
import IntervalEstimate from "../IntervalEstimate";
import DistributionCases from "../DistributionCases";
import ScoreCards from "../ScoreCards";
import BalancePicture from "../BalancePicture";
import DifferencePicture from "../DifferencePicture";
import MatrixPicture from "../MatrixPicture";
import ProbabilityPicture from "../ProbabilityPicture";
import ConfidencePicture from "../ConfidencePicture";

export default function StatisticsPictures({drawing}:DrawingProps<"Statistics">){
  switch(drawing.kind){
    case "water-readings":return <WaterReadings task={drawing.task}/>;
    case "interest-basis":return <InterestBasis task={drawing.task}/>;
    case "test-region":return <TestRegion task={drawing.task}/>;
    case "interval-estimate":return <IntervalEstimate task={drawing.task}/>;
    case "distribution-cases":return <DistributionCases task={drawing.task}/>;
    case "score-cards":return <ScoreCards task={drawing.task}/>;
    case "balance":return <BalancePicture task={drawing.task}/>;
    case "difference-walk":return <DifferencePicture task={drawing.task}/>;
    case "matrix":return <MatrixPicture task={drawing.task}/>;
    case "confidence":return <ConfidencePicture task={drawing.task}/>;
    case "probability":return <ProbabilityPicture area={drawing.task}/>;
  }
}
