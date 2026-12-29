import type {DrawingProps} from "../../lib/picture-groups";
import ExpectedShare from "../ExpectedShare";
import Intersection from "../Intersection";
import TrialCases from "../TrialCases";
import DrawTree from "../DrawTree";
import EventComparison from "../EventComparison";
import OutcomeSpace from "../OutcomeSpace";
import GroupingCases from "../GroupingCases";
import CountingResults from "../CountingResults";
import OrderPatterns from "../OrderPatterns";
import CountingModels from "../CountingModels";
import ChoiceTable from "../ChoiceTable";
import PosteriorPicture from "../PosteriorPicture";

export default function CountingPictures({drawing}:DrawingProps<"Counting">){
  switch(drawing.kind){
    case "expected-share":return <ExpectedShare task={drawing.task}/>;
    case "intersection-figure":return <Intersection task={drawing.task}/>;
    case "trial-cases":return <TrialCases task={drawing.task}/>;
    case "draw-tree":return <DrawTree task={drawing.task}/>;
    case "event-comparison":return <EventComparison task={drawing.task}/>;
    case "outcome-space":return <OutcomeSpace task={drawing.task}/>;
    case "grouping-cases":return <GroupingCases task={drawing.task}/>;
    case "counting-results":return <CountingResults task={drawing.task}/>;
    case "order-patterns":return <OrderPatterns task={drawing.task}/>;
    case "counting-models":return <CountingModels task={drawing.task}/>;
    case "choice-table":return <ChoiceTable task={drawing.task}/>;
    case "posterior":return <PosteriorPicture task={drawing.task}/>;
  }
}
