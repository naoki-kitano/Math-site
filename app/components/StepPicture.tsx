import type {Step,StepDrawing} from "../content/lessons";
import {distinctSteps} from "../lib/step-heading";
import RightTrianglePicture from "./RightTrianglePicture";
import ParametricStrip from "./ParametricStrip";
import SubstitutionPicture from "./SubstitutionPicture";
import SlopeGraph from "./SlopeGraph";
import RatePicture from "./RatePicture";
import DecadePicture from "./DecadePicture";
import LogIntervalPicture from "./LogIntervalPicture";
import PowerOrderPicture from "./PowerOrderPicture";
import ConstructionPicture from "./ConstructionPicture";
import ComplexPoint from "./ComplexPoint";
import WasherSlice from "./WasherSlice";
import RotationSlice from "./RotationSlice";
import ShiftedWasherSlice from "./ShiftedWasherSlice";
import DistributionCases from "./DistributionCases";
import ScoreCards from "./ScoreCards";
import RecurrenceSteps from "./RecurrenceSteps";
import SumPieces from "./SumPieces";
import SumColumns from "./SumColumns";
import SequenceSteps from "./SequenceSteps";
import IntegerActivity from "./IntegerActivity";
import CoordinatePlanes from "./CoordinatePlanes";
import BinaryPlaces from "./BinaryPlaces";
import DecimalShift from "./DecimalShift";
import LatticeSolutions from "./LatticeSolutions";
import EuclideanCut from "./EuclideanCut";
import ResidueSteps from "./ResidueSteps";
import RemainderShift from "./RemainderShift";
import CommonFactors from "./CommonFactors";
import FactorChoices from "./FactorChoices";
import SolidCounts from "./SolidCounts";
import TwoCircles from "./TwoCircles";
import PowerOfPoint from "./PowerOfPoint";
import TangentContact from "./TangentContact";
import AngleArcs from "./AngleArcs";
import TriangleSides from "./TriangleSides";
import ParallelCut from "./ParallelCut";
import FigureMatch from "./FigureMatch";
import ExpectedShare from "./ExpectedShare";
import Intersection from "./Intersection";
import TrialCases from "./TrialCases";
import DrawTree from "./DrawTree";
import EventComparison from "./EventComparison";
import OutcomeSpace from "./OutcomeSpace";
import GroupingCases from "./GroupingCases";
import CountingResults from "./CountingResults";
import OrderPatterns from "./OrderPatterns";
import CountingModels from "./CountingModels";
import ChoiceTable from "./ChoiceTable";
import InferenceCases from "./InferenceCases";
import PairedValues from "./PairedValues";
import DataChanges from "./DataChanges";
import DeviationShapes from "./DeviationShapes";
import BoxMeasures from "./BoxMeasures";
import CenterValues from "./CenterValues";
import ClassGroups from "./ClassGroups";
import PyramidSection from "./PyramidSection";
import Heights from "./Heights";
import CosineHinge from "./CosineHinge";
import SineModel from "./SineModel";
import UpperCircle from "./UpperCircle";
import SpecialRatio from "./SpecialRatio";
import TriangleFocus from "./TriangleFocus";
import QuadraticModel from "./QuadraticModel";
import QuadraticRegion from "./QuadraticRegion";
import QuadraticTrace from "./QuadraticTrace";
import ParabolaMotion from "./ParabolaMotion";
import FiniteOutputs from "./FiniteOutputs";
import LogicPicture from "./LogicPicture";
import SetColumns from "./SetColumns";
import MeasureDistance from "./MeasureDistance";
import RangeComparison from "./RangeComparison";
import RootLengths from "./RootLengths";
import BinomialProduct from "./BinomialProduct";
import FitConstant from "./FitConstant";
import PrimitiveChoice from "./PrimitiveChoice";
import SquareCompletion from "./SquareCompletion";
import TriangleMeasures from "./TriangleMeasures";
import TriangleCenters from "./TriangleCenters";
import TriangleRatios from "./TriangleRatios";
import TriangleChoice from "./TriangleChoice";
import {BoxSection} from "./CuboidPlanes";
import UnitPicture from "./UnitPicture";
import ChangePicture from "./ChangePicture";
import AffineRangePicture from "./AffineRangePicture";
import HolePicture from "./HolePicture";
import SignPicture from "./SignPicture";
import WavePicture from "./WavePicture";
import {ShiftPicture} from "./Math2TrigDiagram";
import PolesPicture from "./PolesPicture";
import SolutionsPicture from "./SolutionsPicture";
import BandPicture from "./BandPicture";
import AdditionPicture from "./AdditionPicture";
import ScaledPicture from "./ScaledPicture";
import HarmonicPicture from "./HarmonicPicture";
import BinomialPicture from "./BinomialPicture";
import {CoordinateWalk,StraightAngle} from "./CoordinateWalk";
import OrdinatePicture from "./OrdinatePicture";
import AnglePicture from "./AnglePicture";
import RegionPicture from "./RegionPicture";
import LocusPicture from "./LocusPicture";
import ChordPicture from "./ChordPicture";
import CirclePairPicture from "./CirclePairPicture";
import PivotPicture from "./PivotPicture";
import ContactPicture from "./ContactPicture";
import IntersectionPicture from "./IntersectionPicture";
import CirclePicture,{RadiusPicture} from "./CirclePicture";
import FootPicture from "./FootPicture";
import DirectionPicture from "./DirectionPicture";
import FixedLinePicture from "./FixedLinePicture";
import SectionPicture from "./SectionPicture";
import DeviationProducts from "./DeviationProducts";
import {CornerPicture,BisectorPicture} from "./ChapterGeometry";
import PlaneDistancePicture from "./PlaneDistancePicture";
import DisplacementPicture from "./DisplacementPicture";
import CancellationPicture from "./CancellationPicture";
import AreaPicture from "./AreaPicture";
import {BoxAnswer} from "./BoxPicture";
import BalancePicture from "./BalancePicture";
import DifferencePicture from "./DifferencePicture";
import MatrixPicture from "./MatrixPicture";
import PosteriorPicture from "./PosteriorPicture";
import ProbabilityPicture from "./ProbabilityPicture";
import TangentPicture from "./TangentPicture";
import CubicLevel from "./CubicLevel";
import IntervalValues from "./IntervalValues";
import VariationPicture from "./VariationPicture";
import ConfidencePicture from "./ConfidencePicture";

export function picture(drawing:StepDrawing,key:string|number){
  switch(drawing.kind){
    case "substitution":return <SubstitutionPicture key={key} task={drawing.task}/>;
    case "slope-graph":return <SlopeGraph key={key} task={drawing.task}/>;
    case "rate":return <RatePicture key={key} task={drawing.task}/>;
    case "decade":return <DecadePicture key={key} task={drawing.task}/>;
    case "log-interval":return <LogIntervalPicture key={key} task={drawing.task}/>;
    case "power-order":return <PowerOrderPicture key={key} task={drawing.task}/>;
    case "compass":return <ConstructionPicture key={key} task={drawing.task}/>;
    case "triangle-measure":return <TriangleMeasures key={key} task={drawing.task}/>;
    case "triangle-center":return <TriangleCenters key={key} task={drawing.task}/>;
    case "cevian":return <TriangleRatios key={key} task={drawing.task}/>;
    case "complex-point":return <ComplexPoint key={key} task={drawing.task}/>;
    case "rotation-slice":return <RotationSlice key={key} task={drawing.task}/>;
    case "washer":return <WasherSlice key={key} task={drawing.task}/>;
    case "shifted-washer":return <ShiftedWasherSlice key={key} task={drawing.task}/>;
    case "right-triangle":return <RightTrianglePicture key={key} task={drawing.task}/>;
    case "parametric-strip":return <ParametricStrip key={key} task={drawing.task}/>;
    case "distribution-cases":return <DistributionCases key={key} task={drawing.task}/>;
    case "score-cards":return <ScoreCards key={key} task={drawing.task}/>;
    case "recurrence-steps":return <RecurrenceSteps key={key} task={drawing.task}/>;
    case "sum-pieces":return <SumPieces key={key} task={drawing.task}/>;
    case "sum-columns":return <SumColumns key={key} task={drawing.task}/>;
    case "sequence-steps":return <SequenceSteps key={key} task={drawing.task}/>;
    case "integer-activity":return <IntegerActivity key={key} task={drawing.task}/>;
    case "coordinate-planes":return <CoordinatePlanes key={key} task={drawing.task}/>;
    case "binary-places":return <BinaryPlaces key={key} task={drawing.task}/>;
    case "decimal-shift":return <DecimalShift key={key} task={drawing.task}/>;
    case "lattice-solutions":return <LatticeSolutions key={key} task={drawing.task}/>;
    case "euclidean-cut":return <EuclideanCut key={key} task={drawing.task}/>;
    case "residue-steps":return <ResidueSteps key={key} task={drawing.task}/>;
    case "remainder-shift":return <RemainderShift key={key} task={drawing.task}/>;
    case "common-factors":return <CommonFactors key={key} task={drawing.task}/>;
    case "factor-choices":return <FactorChoices key={key} task={drawing.task}/>;
    case "solid-counts":return <SolidCounts key={key} task={drawing.task}/>;
    case "two-circles":return <TwoCircles key={key} task={drawing.task}/>;
    case "power-of-point":return <PowerOfPoint key={key} task={drawing.task}/>;
    case "tangent-contact":return <TangentContact key={key} task={drawing.task}/>;
    case "angle-arcs":return <AngleArcs key={key} task={drawing.task}/>;
    case "triangle-sides":return <TriangleSides key={key} task={drawing.task}/>;
    case "parallel-cut":return <ParallelCut key={key} task={drawing.task}/>;
    case "figure-match":return <FigureMatch key={key} task={drawing.task}/>;
    case "expected-share":return <ExpectedShare key={key} task={drawing.task}/>;
    case "intersection-figure":return <Intersection key={key} task={drawing.task}/>;
    case "trial-cases":return <TrialCases key={key} task={drawing.task}/>;
    case "draw-tree":return <DrawTree key={key} task={drawing.task}/>;
    case "event-comparison":return <EventComparison key={key} task={drawing.task}/>;
    case "outcome-space":return <OutcomeSpace key={key} task={drawing.task}/>;
    case "grouping-cases":return <GroupingCases key={key} task={drawing.task}/>;
    case "counting-results":return <CountingResults key={key} task={drawing.task}/>;
    case "order-patterns":return <OrderPatterns key={key} task={drawing.task}/>;
    case "counting-models":return <CountingModels key={key} task={drawing.task}/>;
    case "choice-table":return <ChoiceTable key={key} task={drawing.task}/>;
    case "inference-cases":return <InferenceCases key={key} task={drawing.task}/>;
    case "paired-values":return <PairedValues key={key} task={drawing.task}/>;
    case "data-changes":return <DataChanges key={key} task={drawing.task}/>;
    case "deviation-shapes":return <DeviationShapes key={key} task={drawing.task}/>;
    case "box-measures":return <BoxMeasures key={key} task={drawing.task}/>;
    case "center-values":return <CenterValues key={key} task={drawing.task}/>;
    case "class-groups":return <ClassGroups key={key} task={drawing.task}/>;
    case "pyramid-section":return <PyramidSection key={key} task={drawing.task}/>;
    case "heights":return <Heights key={key} task={drawing.task}/>;
    case "cosine-hinge":return <CosineHinge key={key} task={drawing.task}/>;
    case "sine-model":return <SineModel key={key} task={drawing.task}/>;
    case "upper-circle":return <UpperCircle key={key} task={drawing.task}/>;
    case "special-ratio":return <SpecialRatio key={key} task={drawing.task}/>;
    case "triangle-focus":return <TriangleFocus key={key} task={drawing.task}/>;
    case "quadratic-model":return <QuadraticModel key={key} task={drawing.task}/>;
    case "quadratic-region":return <QuadraticRegion key={key} task={drawing.task}/>;
    case "quadratic-trace":return <QuadraticTrace key={key} task={drawing.task}/>;
    case "parabola-motion":return <ParabolaMotion key={key} task={drawing.task}/>;
    case "finite-outputs":return <FiniteOutputs key={key} task={drawing.task}/>;
    case "logic-picture":return <LogicPicture key={key} task={drawing.task}/>;
    case "set-columns":return <SetColumns key={key} task={drawing.task}/>;
    case "measure-distance":return <MeasureDistance key={key} task={drawing.task}/>;
    case "range-comparison":return <RangeComparison key={key} task={drawing.task}/>;
    case "root-lengths":return <RootLengths key={key} task={drawing.task}/>;
    case "binomial-product":return <BinomialProduct key={key} task={drawing.task}/>;
    case "fit-constant":return <FitConstant key={key} task={drawing.task}/>;
    case "primitive":return <PrimitiveChoice key={key} offset={drawing.task}/>;
    case "complete":return <SquareCompletion key={key} task={drawing.task}/>;
    case "triangle-choice":return <TriangleChoice key={key} task={drawing.task}/>;
    case "box-section":return <BoxSection key={key} {...drawing.task}/>;
    case "products":return <DeviationProducts key={key} pairs={drawing.task}/>;
    case "corner":return <CornerPicture key={key} task={drawing.task}/>;
    case "bisector":return <BisectorPicture key={key} task={drawing.task}/>;
    case "unit":return <UnitPicture key={key} task={drawing.task}/>;
    case "change":return <ChangePicture key={key} task={drawing.task}/>;
    case "balance":return <BalancePicture key={key} task={drawing.task}/>;
    case "difference-walk":return <DifferencePicture key={key} task={drawing.task}/>;
    case "matrix":return <MatrixPicture key={key} task={drawing.task}/>;
    case "posterior":return <PosteriorPicture key={key} task={drawing.task}/>;
    case "affine":return <AffineRangePicture key={key} task={drawing.task}/>;
    case "hole":return <HolePicture key={key} task={drawing.task}/>;
    case "sign":return <SignPicture key={key} task={drawing.task}/>;
    case "shift":return <ShiftPicture key={key} task={drawing.task}/>;
    case "wave":return <WavePicture key={key} task={drawing.task}/>;
    case "poles":return <PolesPicture key={key} task={drawing.task}/>;
    case "solutions":return <SolutionsPicture key={key} task={drawing.task}/>;
    case "band":return <BandPicture key={key} task={drawing.task}/>;
    case "addition":return <AdditionPicture key={key} task={drawing.task}/>;
    case "scaled":return <ScaledPicture key={key} task={drawing.task}/>;
    case "harmonic":return <HarmonicPicture key={key} task={drawing.task}/>;
    case "binomial":return <BinomialPicture key={key} task={drawing.task}/>;
    case "straight-angle":return <StraightAngle key={key} task={drawing.task}/>;
    case "coordinates":return <CoordinateWalk key={key} task={drawing.task}/>;
    case "point-read":return <OrdinatePicture key={key} task={drawing.task}/>;
    case "angle":return <AnglePicture key={key} task={drawing.task}/>;
    case "region":return <RegionPicture key={key} task={drawing.task}/>;
    case "locus":return <LocusPicture key={key} task={drawing.task}/>;
    case "chord":return <ChordPicture key={key} task={drawing.task}/>;
    case "circles":return <CirclePairPicture key={key} task={drawing.task}/>;
    case "pivot":return <PivotPicture key={key} task={drawing.task}/>;
    case "contact":return <ContactPicture key={key} task={drawing.task}/>;
    case "crossing":return <IntersectionPicture key={key} task={drawing.task}/>;
    case "radius":return <RadiusPicture key={key} task={drawing.task}/>;
    case "circle":return <CirclePicture key={key} task={drawing.task}/>;
    case "foot":return <FootPicture key={key} task={drawing.task}/>;
    case "direction":return <DirectionPicture key={key} task={drawing.task}/>;
    case "fixed":return <FixedLinePicture key={key} task={drawing.task}/>;
    case "slope":case "components":return <DisplacementPicture key={key} task={drawing.task} mode={drawing.kind}/>;
    case "section":return <SectionPicture key={key} task={drawing.task}/>;
    case "plane-distance":return <PlaneDistancePicture key={key} task={drawing.task}/>;
    case "displacement":return <DisplacementPicture key={key} task={drawing.task}/>;
    case "trig-cancel":case "cancel":return <CancellationPicture key={key} task={drawing.task}/>;
    case "gap":return <AreaPicture key={key} task={drawing.task}/>;
    case "cubic-level":return <CubicLevel key={key} task={drawing.task}/>;
    case "interval-values":return <IntervalValues key={key} task={drawing.task}/>;
    case "variation":return <VariationPicture key={key} task={drawing.task}/>;
    case "box":return <BoxAnswer key={key} task={drawing.task}/>;
    case "tangent":return <TangentPicture key={key} target={drawing.task}/>;
    case "confidence":return <ConfidencePicture key={key} task={drawing.task}/>;
    case "probability":return <ProbabilityPicture key={key} area={drawing.task}/>;
  }
}

// A diagram that contains part of the calculation or is needed to read
// the text must stay with that step, even on a short screen.
function pairing(drawing:StepDrawing){
  if(drawing.workingTex!==undefined||drawing.kind==="gap"&&drawing.keepWithText)return "always";
  switch(drawing.kind){
    case "right-triangle":case "parametric-strip":case "triangle-center":case "triangle-measure":case "cevian":case "log-interval":case "substitution":case "power-order":case "compass":case "complex-point":case "rotation-slice":case "cubic-level":case "interval-values":case "slope-graph":case "rate":case "decade":case "radius":case "washer":case "shifted-washer":case "distribution-cases":case "score-cards":case "recurrence-steps":case "sum-pieces":case "sum-columns":case "sequence-steps":case "integer-activity":case "coordinate-planes":case "binary-places":case "decimal-shift":case "lattice-solutions":case "euclidean-cut":case "residue-steps":case "remainder-shift":case "common-factors":case "factor-choices":case "solid-counts":case "two-circles":case "power-of-point":case "tangent-contact":case "angle-arcs":case "triangle-sides":case "parallel-cut":case "figure-match":case "expected-share":case "intersection-figure":case "trial-cases":case "draw-tree":case "event-comparison":case "outcome-space":case "grouping-cases":case "counting-results":case "order-patterns":case "counting-models":case "choice-table":case "inference-cases":case "paired-values":case "data-changes":case "deviation-shapes":case "box-measures":case "center-values":case "class-groups":case "pyramid-section":case "heights":case "cosine-hinge":case "sine-model":case "upper-circle":case "special-ratio":case "triangle-focus":case "quadratic-model":case "quadratic-region":case "quadratic-trace":case "parabola-motion":case "finite-outputs":case "logic-picture":case "set-columns":case "measure-distance":case "range-comparison":case "root-lengths":case "binomial-product":case "fit-constant":case "primitive":case "complete":case "triangle-choice":case "box-section":
    case "balance":case "difference-walk":case "matrix":case "posterior":case "affine":case "unit":case "change":case "hole":case "sign":case "wave":case "shift":case "poles":case "solutions":case "band":case "addition":case "scaled":case "harmonic":case "binomial":case "straight-angle":case "coordinates":case "plane-distance":case "bisector":case "corner":case "products":case "components":case "point-read":case "angle":case "region":case "locus":case "chord":case "circles":case "pivot":case "crossing":
      return "always";
    case "box":return "always";
    default:return true;
  }
}

// Select once for examples, practice and review, using the same step order
// as ExampleSteps. A redundant answer may have been merged into its proof.
export function stepPicture(steps:Step[],key:string|number){
  const illustrated=steps.filter(s=>s.drawing);
  if(illustrated.length>1)throw Error("Multiple diagrams would hide a step in "+key);
  const drawing=illustrated[0]?.drawing;
  if(!drawing)return null;
  const after=distinctSteps(steps).findIndex(s=>s.drawing===drawing)+1;
  if(!after)throw Error("Lost drawing in "+key);
  return {
    after,
    node:picture(drawing,key),
    pair:pairing(drawing),
  } as const;
}
// A comparison may need a different construction for each decision. These
// are always shown WITH their step, so they never add a navigation stop.
// A single standalone drawing still follows the original responsive path.
export function comparisonPictures(steps:Step[],key:string|number){
  const entries=steps.filter(s=>s.drawing);
  if(entries.length<2)return;
  const placements=distinctSteps(steps).flatMap((s,i)=>{
    if(!s.drawing)return [];
    if(pairing(s.drawing)!=="always")throw Error("Unpaired comparison in "+key);
    return [[i,picture(s.drawing,key+"-"+i)] as const];
  });
  if(placements.length!==entries.length||new Set(entries.map(s=>s.drawing)).size!==entries.length)
    throw Error("Lost or repeated comparison in "+key);
  return new Map(placements);
}
