import type {DataFigure} from "../components/Math1DataPlot";
import {ordinateExample,ordinateQuestion,coordinateReading} from "./ordinate-exercises";
import {addChapterRepairs} from "./chapter-repairs-m2";
import {chapterThree} from "./chapter-three";
import {reduceFraction} from "./rational-reduction";
import { chapterOneLessons, chapterOneExercises, chapterOneOrder } from "./chapter1";
import { chapterTwoLessons, chapterTwoExercises } from "./chapter2";
import { chapters } from "./chapters";
import { makeReviewBanks } from "./review-alternates";
import {chapterFour} from "./chapter-four";
import chapterFiveData from "./chapter5.json";
import {reader,spec} from "./topic-items";
import {decadeExample} from "./decade";
import chapterSixData from "./chapter6.json";
import {derivativeExample} from "./derivative-read";
import {rateExample} from "./rate";
import {variationSets} from "./variation-chapter";
import {levelExample,rootQuestion,type RootQuestion} from "./cubic-level";
import {closedExample,closedQuestion,type ClosedQuestion} from "./interval-values";
import {variationExample,variationExercise} from "./variation-exercises";
import {initialExample} from "./constant-fit";
import {areaQuestion,areaExample,type AreaQuestion} from "./area-exercises";
import chapterSevenData from "./chapter7.json";
import mathThreeChapterOneData from "./math3-chapter1.json";
// A drawing belongs to the mathematical step that needs it. The topic,
// chapter check and review all carry the same parameters and timing.
export type StepDrawing = {
  /** Initial calculation shown while the figure derives the rest. The full solution retains step.tex. */
  workingTex?: string;
} & (
  | {kind:"unit"; task: import("../lib/trig-point").UnitTask}
  | {kind:"change"; task: import("../lib/point-change").Change}
  | {kind:"balance"; task: import("./balance").BalanceTask}
  | {kind:"difference-walk"; task: import("./difference-walk").DifferenceWalk}
  | {kind:"matrix"; task: import("../lib/matrix-task").MatrixTask}
  | {kind:"posterior"; task: import("../lib/posterior").BoxDraw}
  | {kind:"affine"; task: import("../lib/affine-range").AffineRange}
  | {kind:"hole"; task: import("../lib/missing-value").MissingValue}
  | {kind:"sign"; task: import("../lib/choose-sign").SignTask}
  | {kind:"shift"; task: import("../lib/wave-math").Shift}
  | {kind:"wave"; task: import("../lib/wave-math").Wave}
  | {kind:"poles"; task: import("../lib/pole-graph").Poles}
  | {kind:"solutions"; task: import("../lib/trig-equation").SolutionStage}
  | {kind:"band"; task: import("../lib/trig-band").Band}
  | {kind:"addition"; task: import("../lib/compound-angle").Compound}
  | {kind:"scaled"; task: import("../lib/scaled-angle").ScaledAngle}
  | {kind:"harmonic"; task: import("../lib/harmonic-angle").Harmonic}
  | {kind:"binomial";task:import("../lib/binomial-choice").BinomialChoice}
  | {kind:"straight-angle";task:{side:"left"|"right";angle:number}}
  | {kind:"coordinates";task:{tex:string;x:number;y:number;slope?:number}}
  | {kind:"point-read";task:import("../lib/ordinate").Ordinate}
  | {kind:"angle"; task: import("../lib/radians").Angle}
  | {kind:"region"; task: import("../lib/regions").Region}
  | {kind:"locus"; task: import("../lib/locus").Locus}
  | {kind:"chord"; task: import("../lib/common-chord").CommonLine}
  | {kind:"circles"; task: import("../lib/two-circles").TwoCircles}
  | {kind:"pivot"; task: import("../lib/circle-tangents").CircleTangent}
  | {kind:"contact"; task: import("../lib/circle-contact").Contact}
  | {kind:"crossing"; task: import("../lib/intersections").Intersection}
  | {kind:"slope-graph"; task:import("./derivative-read").DerivativeRead}
  | {kind:"rate"; task:import("./rate").RateTask}
  | {kind:"decade"; task:import("./decade").DecadeTask}
  | {kind:"radius"; task:import("../lib/circle-construction").ThroughPoint}
  | {kind:"circle"; task: import("../lib/circle-construction").CircleConstruction}
  | {kind:"foot"; task: import("../lib/line-gap").LineGap}
  | {kind:"direction"; task: import("../lib/line-direction").Direction}
  | {kind:"fixed"; task: import("../lib/fixed-line").FixedLine}
  | {kind:"slope"; task: import("../lib/point-gap").Endpoints & {numericChanges?:true}}
  | {kind:"section"; task: import("../lib/segment-division").Section}
  | {kind:"right-triangle";task:import("../lib/trig-sides").TrigSides}
  | {kind:"parametric-strip";task:import("../lib/parametric-strip").StripPath}
  | {kind:"arc-projection";task:import("../components/ArcProjection").ArcProjectionTask}
  | {kind:"area-bands";task:import("../components/AreaBands").AreaBandsTask}
  | {kind:"endpoint-change";task:import("../components/EndpointChange").EndpointChangeTask}
  | {kind:"odd-remainder";task:import("../components/OddRemainder").OddRemainderTask}
  | {kind:"opposite-areas";task:import("../components/OppositeAreas").OppositeAreasTask}
  | {kind:"fence-change";task:import("../components/FenceChange").FenceChangeTask}
  | {kind:"tangent-change";task:import("../components/TangentChange").TangentChangeTask}
  | {kind:"difference-quotient";task:import("../components/DifferenceQuotient").DifferenceQuotientTask}
  | {kind:"limit-value";task:import("../components/LimitValue").LimitValueTask}
  | {kind:"limit-branches";task:import("../components/LimitBranches").LimitBranchesTask}
  | {kind:"sequence-limits";task:import("../components/SequenceLimits").SequenceLimitTask}
  | {kind:"term-and-sum";task:import("../components/TermAndSum").TermAndSumTask}
  | {kind:"function-routes";task:import("../components/FunctionRoutes").FunctionRouteTask}
  | {kind:"root-graph";task:import("../components/RootGraph").RootGraphTask}
  | {kind:"count-shares";task:import("../components/CountShares").ShareTask}
  | {kind:"ordered-centers";task:import("../components/OrderedCenters").OrderedTask}
  | {kind:"height-change";task:import("../components/HeightChange").HeightChangeTask}
  | {kind:"pythagoras-use";task:import("../components/PythagorasUse").PythagorasTask}
  | {kind:"inscribed-angle";task:import("../components/InscribedAngle").InscribedTask}
  | {kind:"congruent-triangles";task:import("../components/CongruentTriangles").CongruentTask}
  | {kind:"reading-graphs";task:import("../components/ReadingGraphs").ReadingTask}
  | {kind:"ratio-table";task:import("../components/RatioTable").RatioTableTask}
  | {kind:"square-choices";task:import("../components/SquareChoices").SquareChoiceTask}
  | {kind:"equation-moves";task:import("../components/EquationMoves").EquationTask}
  | {kind:"factor-groups";task:import("../components/FactorGroups").FactorGroupTask}
  | {kind:"term-groups";task:import("../components/TermGroups").TermGroupTask}
  | {kind:"number-groups";task:import("../components/NumberGroups").NumberGroupTask}
  | {kind:"arithmetic-steps";task:import("../components/ArithmeticSteps").ArithmeticTask}
  | {kind:"signed-steps";task:import("../components/SignedSteps").SignedTask}
  | {kind:"chart-steps";task:import("../components/ChartSteps").ChartTask}
  | {kind:"parametric-steps";task:import("../components/ParametricSteps").TraceTask}
  | {kind:"conic-steps";task:import("../components/ConicSteps").ConicTask}
  | {kind:"complex-steps";task:import("../components/ComplexSteps").ComplexTask}
  | {kind:"space-steps";task:import("../components/SpaceSteps").SpaceTask}
  | {kind:"vector-routes";task:import("../components/VectorRoutes").RouteTask}
  | {kind:"vector-section";task:import("../components/VectorSection").SectionTask}
  | {kind:"vector-steps";task:import("../components/VectorSteps").VectorTask}
  | {kind:"water-readings";task:import("../components/WaterReadings").WaterTask}
  | {kind:"interest-basis";task:import("../components/InterestBasis").InterestBasisTask}
  | {kind:"test-region";task:import("../components/TestRegion").TestRegionTask}
  | {kind:"interval-estimate";task:import("../components/IntervalEstimate").IntervalEstimateTask}
  | {kind:"distribution-cases";task:import("../components/DistributionCases").DistributionCasesTask}
  | {kind:"score-cards";task:import("../components/ScoreCards").ScoreCardsTask}
  | {kind:"recurrence-steps";task:import("../components/RecurrenceSteps").RecurrenceStepsTask}
  | {kind:"sum-pieces";task:import("../components/SumPieces").SumPiecesTask}
  | {kind:"sum-columns";task:import("../components/SumColumns").SumColumnsTask}
  | {kind:"sequence-steps";task:import("../components/SequenceSteps").SequenceStepsTask}
  | {kind:"integer-activity";task:import("../components/IntegerActivity").IntegerActivityTask}
  | {kind:"coordinate-planes";task:import("../components/CoordinatePlanes").CoordinatePlaneTask}
  | {kind:"binary-places";task:import("../components/BinaryPlaces").BinaryPlaceTask}
  | {kind:"decimal-shift";task:import("../components/DecimalShift").DecimalShiftTask}
  | {kind:"lattice-solutions";task:import("../components/LatticeSolutions").LatticeTask}
  | {kind:"euclidean-cut";task:import("../components/EuclideanCut").EuclidTask}
  | {kind:"residue-steps";task:import("../components/ResidueSteps").ResidueTask}
  | {kind:"remainder-shift";task:import("../components/RemainderShift").RemainderTask}
  | {kind:"common-factors";task:import("../components/CommonFactors").CommonFactorTask}
  | {kind:"factor-choices";task:import("../components/FactorChoices").FactorTask}
  | {kind:"solid-counts";task:import("../components/SolidCounts").CountTask}
  | {kind:"two-circles";task:import("../components/TwoCircles").CirclesTask}
  | {kind:"power-of-point";task:import("../components/PowerOfPoint").PowerTask}
  | {kind:"tangent-contact";task:import("../components/TangentContact").ContactTask}
  | {kind:"angle-arcs";task:import("../components/AngleArcs").ArcTask}
  | {kind:"triangle-sides";task:import("../components/TriangleSides").SideTask}
  | {kind:"parallel-cut";task:import("../components/ParallelCut").CutTask}
  | {kind:"figure-match";task:import("../components/FigureMatch").MatchTask}
  | {kind:"expected-share";task:import("../components/ExpectedShare").ShareTask}
  | {kind:"intersection-figure";task:import("../components/Intersection").IntersectionTask}
  | {kind:"trial-cases";task:import("../components/TrialCases").TrialTask}
  | {kind:"draw-tree";task:import("../components/DrawTree").DrawTask}
  | {kind:"event-comparison";task:import("../components/EventComparison").EventTask}
  | {kind:"outcome-space";task:import("../components/OutcomeSpace").OutcomeTask}
  | {kind:"grouping-cases";task:import("../components/GroupingCases").GroupingTask}
  | {kind:"counting-results";task:import("../components/CountingResults").ResultTask}
  | {kind:"order-patterns";task:import("../components/OrderPatterns").OrderTask}
  | {kind:"counting-models";task:import("../components/CountingModels").CountingTask}
  | {kind:"choice-table";task:import("../components/ChoiceTable").ChoiceTableTask}
  | {kind:"inference-cases";task:import("../components/InferenceCases").InferenceTask}
  | {kind:"paired-values";task:import("../components/PairedValues").PairedTask}
  | {kind:"data-changes";task:import("../components/DataChanges").DataChangeTask}
  | {kind:"deviation-shapes";task:import("../components/DeviationShapes").DeviationTask}
  | {kind:"box-measures";task:import("../components/BoxMeasures").MeasureTask}
  | {kind:"center-values";task:import("../components/CenterValues").CenterTask}
  | {kind:"class-groups";task:import("../components/ClassGroups").ClassTask}
  | {kind:"pyramid-section";task:import("../components/PyramidSection").PyramidTask}
  | {kind:"heights";task:import("../components/Heights").HeightTask}
  | {kind:"cosine-hinge";task:import("../components/CosineHinge").HingeTask}
  | {kind:"sine-model";task:import("../components/SineModel").SineTask}
  | {kind:"upper-circle";task:import("../components/UpperCircle").UpperTask}
  | {kind:"special-ratio";task:import("../components/SpecialRatio").SpecialTask}
  | {kind:"triangle-focus";task:import("../components/TriangleFocus").FocusTask}
  | {kind:"quadratic-model";task:import("../components/QuadraticModel").ModelTask}
  | {kind:"quadratic-region";task:import("../components/QuadraticRegion").QuadraticTest}
  | {kind:"quadratic-trace";task:import("../components/QuadraticTrace").TraceTask}
  | {kind:"parabola-motion";task:import("../components/ParabolaMotion").ParabolaTask}
  | {kind:"finite-outputs";task:import("../components/FiniteOutputs").FiniteTask}
  | {kind:"logic-picture";task:import("../components/LogicPicture").LogicTask}
  | {kind:"set-columns"; task:import("../components/SetColumns").SetColumnsTask}
  | {kind:"measure-distance"; task:import("../components/MeasureDistance").DistanceTask}
  | {kind:"range-comparison"; task:import("../components/RangeComparison").RangeComparisonTask}
  | {kind:"root-lengths"; task:import("../components/RootLengths").RootLengthsTask}
  | {kind:"binomial-product"; task:import("../lib/binomial-product").BinomialPair}
  | {kind:"fit-constant"; task:import("./constant-fit").InitialValue}
  | {kind:"primitive";task:1|-1}
  | {kind:"substitution";task:import("../lib/substitution-roots").SubstitutionRoots}
  | {kind:"triangle-measure";task:import("../components/TriangleMeasures").Measures}
  | {kind:"triangle-center";task:import("../components/TriangleCenters").CenterTask}
  | {kind:"cevian";task:import("../lib/triangle-ratios").CevianTask}
  | {kind:"log-interval";task:import("../lib/log-interval").LogInterval}
  | {kind:"power-order";task:import("../lib/power-order").PowerOrder}
  | {kind:"compass";task:import("../lib/construction").ConstructionTask}
  | {kind:"complex-point";task:{a:number;b:number;conjugate:boolean}}
  | {kind:"rotation-slice";task:import("../lib/washer").RotationTask}
  | {kind:"washer";task:"diagonal"|"level"}
  | {kind:"shifted-washer";task:import("../lib/washer").ShiftedWasher}
  | {kind:"complete";task:{half:number;constant:number}}
  | {kind:"triangle-choice";task:"opposite"|"included"}
  | {kind:"box-section";task:{sides:import("../lib/section-geometry").CuboidSides;plane:number}}
  | {kind:"products"; task:import("../lib/deviation-products").Pairs}
  | {kind:"corner";task:import("../lib/chapter-geometry").Corner}
  | {kind:"bisector";task:import("../lib/chapter-geometry").Bisector}
  | {kind:"plane-distance";task:import("../lib/plane-distance").PlaneDistance}
  | {kind:"components"; task: import("../lib/point-gap").Endpoints}
  | {kind:"displacement"; task: import("../lib/point-gap").Endpoints}
  | {kind:"trig-cancel"; task: import("../lib/factor-division").TrigFactor}
  | {kind:"cancel"; task: import("../lib/factor-division").Cancellation}
  | {kind:"gap"; task: import("../lib/area-gap").AreaTask; keepWithText?:true}
  | {kind:"cubic-level"; task: import("./cubic-level").LevelTask}
  | {kind:"interval-values"; task: import("./interval-values").ClosedInterval}
  | {kind:"variation"; task: import("../lib/polynomial-variation").Variation}
  | {kind:"box"; task: import("../lib/box-geometry").BoxTask}
  | {kind:"confidence"; task: import("../lib/confidence").ConfidenceComparison}
  | {kind:"tangent"; task: import("../lib/tangent-height").TangentTarget}
  | {kind:"probability"; task: import("./probability-area").ProbabilityArea}
);
export type Step = {title:string; text:string; tex?:string; drawing?:StepDrawing; transfer?:import("../components/FormulaTransfer").Transfer};
export type Example = { id?:string; guidedIds?:string[]; title: string; prompt: string; tex?: string; steps: Step[] };
export type Exercise = {
  /** A review-only question can only count towards its original question. */
  pairedReviewOf?: string;
  // A past version of this review repeated the warm-up verbatim.
  // Keep its old attempts ineligible for independent warm-up credit.
  formerWarmupCopyOf?: string;
  /** Reserve this equivalent prerequisite too, without equating the skills or their records. */
  sameCalculation?: string;
  /** Prerequisite prompts giving away this result even though the skills differ. */
  reserveDuringRepair?: string[];
  id: string; lesson: string; stage: "ready" | "guided" | "practice" | "review";
  family: string; prompt: string; tex?: string; kind: "choice" | "number" | "paper";
  options?: string[]; correct?: number; answer: string; hints: string[]; steps: Step[];
  repair: string;
  /** A final answer drawing belongs to the calculation, including chapter copies. */
  answerPlot?: {kind:"quadratic";a:number;h:number;k:number};
  /** The complete proof is revealed in steps; keep answer for records and exports. */
  answerInSteps?: boolean;
};
export type Lesson = {
  subject?: "数学I" | "数学II" | "数学III" | "数学A" | "数学B" | "数学C" | "中学数学";
  section?:string;
  practiceGroups?:{id:string;title:string;exerciseIds:string[]}[];
  guidedAfterExamples?: boolean;
  // A construction can introduce one example, or test its reasoning before
  // the paired exercise. Keep the link stable when examples are reordered.
  operationAt?: { example: string; position: "before" | "after" };
  /** Existing ready-question IDs to show by default. An empty list skips warmup. */
  warmupIds?: string[];
  prerequisites?: {slug:string;label:string}[];
  slug: string; title: string; chapter: string; description: string; basicsTitle?: string;
  // Bind each figure to the passage it illustrates, even if the order changes.
  readingFigures?: {text:string;drawing:StepDrawing}[];
  introduction: string[]; rule: string; ruleTex?: string; examples: Example[];
  supplements: { id: string; title: string; text: string; tex: string; check: string; answer: string; answerExerciseId?:string; answerPlot?:DataFigure; additionalExamples?: {title:string;text:string;tex?:string}[] }[];
};

export const lessons: Lesson[] = [
  {
    slug: "rational", title: "分数式を約分する", chapter: "式と証明",
    description: "共通の因数を見つけて、分数式を簡単にしよう。",
    introduction: [
      "数の分数では、分子と分母に共通する因数を取り除いて約分します。",
      "$\\dfrac{3\\cdot5}{3\\cdot2}=\\dfrac52$ では、分子と分母を同じ数 $3$ で割っています。",
      "文字を含む式でも同じです。まず、分子と分母を掛け算の形にして、共通の因数を探します。",
    ],
    rule: "約分できるのは、分子と分母に共通する因数です。元の分母が$0$になる値は、約分後も使えません。",
    examples: [
      {title:"共通因数で割る",prompt:"分数式を簡単にし、使えない値も書きなさい。",tex:"\\frac{(x-2)(x+3)}{x-2}",steps:[
        {title:"元の分母の条件",text:"$x=2$ では分母が $0$ です。$x\\ne2$ の範囲で考えます。"},
        reduceFraction({shared:2,top:-3}),
      ]},
      {title:"分母も積に直す",prompt:"分数式を簡単にし、使えない値をすべて書きなさい。",tex:"\\frac{x^2-4}{x^2+3x+2}",steps:[
        {title:"使えない値を先に探す",text:"分母は $(x+2)(x+1)$。どちらの因数も $0$ にならないよう、$-2$ と $-1$ を除きます。"},
        {title:"分子と分母を比べる",text:"分子は二乗の差です。",tex:"\\frac{(x+2)(x-2)}{(x+2)(x+1)}"},
        reduceFraction({shared:-2,top:2,bottom:-1}),
      ]},
    ],
    supplements:[
      {id:"factors",title:"項と因数を確かめる",text:"$x+6$ の $x$ は和の中の項です。$x(x+6)$ の外側の $x$ は分子全体の因数なので、分母の $x$ と約分できます。",tex:"\\frac{x(x+6)}{x}=x+6\\quad (x\\ne0)",check:"$x\\ne0$ のとき、$\\dfrac{x-4}{x}$ から $x$ を消せますか。",answer:"消せません。分子の $x-4$ 全体が $x$ を因数にもつ形ではないからです。"},
      {id:"factorization",title:"因数分解を確かめる",text:"$x^2+px+q$ を $(x+a)(x+b)$ にするには、和が $p$、積が $q$ になる二つの数を探します。展開して戻るか確かめましょう。",tex:"(x+2)(x+3)=x^2+5x+6",check:"$x^2+4x-21$ を因数分解しなさい。",answer:"和が $4$、積が $-21$ になる二数は $7$ と $-3$ なので、$(x+7)(x-3)$ です。"},
      {id:"domain",title:"分母の条件を確かめる",text:"$0$で割ることはできません。約分前の分母を見て、$0$になる値を除きます。分母が積なら、それぞれの因数を確かめます。",tex:"(x-6)(x+5)\\ne0",check:"分母が $(x-6)(x+5)$ のとき、使えない $x$ の値は？",answer:"$x-6=0$ または $x+5=0$ で分母が $0$ になるので、$6$ と $-5$ を除きます。"},
    ],
  },
  {
    slug:"points",title:"座標とグラフ上の点",chapter:"図形と方程式",
    description:"同じ横の座標で、点とグラフの高さを比べます。",
    introduction:[
      "点 $(a,b)$ の横の座標は $a$、縦の座標は $b$ です。",
      ...coordinateReading.map(p=>p.text),
    ],
    readingFigures:coordinateReading,
    rule:"$a$ が関数 $f$ の定義域に入っているとき、点 $(a,b)$ が $y=f(x)$ 上にある条件は $b=f(a)$ です。",
    examples:[
      ordinateExample("点とグラフの高さを比べる",{mode:"compare",x:-2,y:7,intercept:3}),
      ordinateExample("縦の座標を求める",{mode:"read",x:3,slope:2,intercept:1}),
    ],
    supplements:[
      {id:"coordinates",title:"座標の順序を確かめる",text:"$(a,b)$ の最初が横、次が縦です。$y$ 軸上の点は、横の座標が $0$ です。",tex:"(0,3)",check:"点 $(0,3)$ の $x$ 座標は？",answer:"最初の数が $x$ 座標なので、$0$ です。"},
      {id:"substitution",title:"負の数の代入を確かめる",text:"負の数は括弧を付けて代入します。$(-2)^2$ は $(-2)\\cdot(-2)$ なので $4$ です。",tex:"(-2)^2+2=6",check:"$f(x)=x^2+1$ のとき $f(-3)$ を求めなさい。",answer:"$(-3)^2+1=10$ です。"},
      {id:"reverse",title:"縦の座標から横の座標を求める",text:"$y=x^2$ で縦の座標が $25$ なら、$x^2=25$ を解きます。二乗が同じになる横の座標を両方探します。",tex:"x=5,\\quad x=-5",check:"$y=x^2$ 上で、縦の座標が $9$ の点をすべて挙げなさい。",answer:"$x^2=9$ の解は $x=\\pm3$ なので、点は $(3,9)$ と $(-3,9)$ です。"},
    ],
  },
];

const r = "rational", p = "points";
export const exercises: Exercise[] = [
  {id:"r-ready-factor-v1",lesson:r,answerInSteps:true,stage:"ready",family:"factor",kind:"choice",prompt:"$x^2+x-6$ を因数分解した式を選びなさい。",options:["$(x+3)(x-2)$","$(x-3)(x+2)$","$(x+3)(x+2)$"],correct:0,answer:"$(x+3)(x-2)$",hints:["和が $1$、積が $-6$ になる二つの数を探します。"],steps:[{title:"和と積を確かめる",text:"$3+(-2)=1$、$3\\cdot(-2)=-6$ なので、$(x+3)(x-2)$ です。"}],repair:"factorization"},
  {id:"r-ready-structure-v1",lesson:r,answerInSteps:true,stage:"ready",family:"structure",kind:"choice",prompt:"$\\dfrac{x+3}{x}$ の分子と分母の $x$ を消してよいですか。",options:["消してよい","消してはいけない"],correct:1,answer:"消してはいけません。",hints:["分子全体は、掛け算の形になっていますか。"],steps:[{title:"分子の形を見る",text:"分子は $x$ と $3$ の和です。共通の因数を割る操作ではないので、$x$ だけを消せません。"}],repair:"factors"},
  {id:"r-guide-factor-v1",lesson:r,stage:"guided",family:"cancel",kind:"number",prompt:"空欄に入る数を答えなさい。",tex:"x^2-3x-4=(x-4)(x+\\square)",correct:1,answer:"$1$",hints:["右辺を展開すると、定数項はどの二数の積ですか。"],steps:[{title:"定数項を比べる",text:"空欄を $a$ とすると、右辺の定数項は $-4a$。左辺に合わせると $-4a=-4$ なので $a=1$ です。",tex:"(x-4)(x+1)=x^2-3x-4"}],answerInSteps:true,repair:"factorization"},
  {id:"r-guide-domain-v1",lesson:r,answerInSteps:true,stage:"guided",family:"domain",kind:"choice",prompt:"$\\dfrac{(x-4)(x+1)}{x-4}$ を約分した答えとして正しいものを選びなさい。",options:["$x+1$（すべての実数で使える）","$x+1$（$x\\ne4$）","$x-4$（$x\\ne-1$）"],correct:1,answer:"$x+1$、ただし $x\\ne4$。",hints:["元の分母が$0$になる値を確かめます。"],steps:[{title:"約分と条件",text:"元の分母が $0$ になる $x=4$ は除きます。$x-4$ で約分すると $x+1$、ただし $x\\ne4$ です。"}],repair:"domain"},
  {id:"r-practice-1-v1",lesson:r,stage:"practice",family:"cancel",kind:"paper",prompt:"次の式を簡単にし、使えない値も書きなさい。",tex:"\\frac{(x-3)(x+2)}{x-3}",answer:"$x+2$、ただし $x\\ne3$。",hints:["約分する前の分母が $0$ になるのはいつですか。","分子全体を積と見て、分母と共通の因数を探します。"],steps:[
    reduceFraction({shared:3,top:-2})
  ],answerInSteps:true,repair:"factors"},
  {id:"r-practice-2-v1",lesson:r,stage:"practice",family:"cancel",kind:"paper",prompt:"次の式を簡単にし、使えない値も書きなさい。",tex:"\\frac{x^2-5x+6}{x-2}",answer:"$x-3$、ただし $x\\ne2$。",hints:["分母が $0$ になる値を先に記録します。","分子を積に直すため、積が $6$、和が $-5$ になる二数を探します。"],steps:[
    {title:"分子を積に直す",text:"$x=2$ を除きます。$(-2)(-3)=6$、$-2-3=-5$ です。",tex:"x^2-5x+6=(x-2)(x-3)"},
    reduceFraction({shared:2,top:3})
  ],answerInSteps:true,repair:"factorization"},
  {id:"r-practice-3-v1",lesson:r,stage:"practice",family:"cancel",kind:"paper",prompt:"次の式を簡単にし、使えない値も書きなさい。",tex:"\\frac{x^2-9}{x+3}",answer:"$x-3$、ただし $x\\ne-3$。",hints:["分子はどんな二乗の差ですか。","$a^2-b^2=(a+b)(a-b)$ のどちらの因数が分母と共通ですか。"],steps:[
    {title:"平方の差を使う",text:"元の分母が $0$ になる $x=-3$ を除きます。",tex:"x^2-9=(x+3)(x-3)"},
    reduceFraction({shared:-3,top:3})
  ],answerInSteps:true,repair:"factorization"},
  {id:"r-practice-4-v1",lesson:r,stage:"practice",family:"domain",kind:"paper",prompt:"次の式を簡単にし、使えない値もすべて書きなさい。",tex:"\\frac{x^2-9}{x^2-x-6}",answer:"$\\dfrac{x+3}{x+2}$、ただし $x\\ne3,-2$。",hints:["分母を積に直すと、除く値はいくつありますか。","分子は二乗の差です。両方を積に直して、共通の因数を探します。"],steps:[
    {title:"元の分母の条件",text:"分母は $(x-3)(x+2)$。どちらの因数も $0$ にできないので、$3$ と $-2$ を除きます。"},
    {title:"分子も積に直す",text:"二乗の差を因数分解して比べます。",tex:"\\frac{(x-3)(x+3)}{(x-3)(x+2)}"},
    reduceFraction({shared:3,top:-3,bottom:-2})
  ],answerInSteps:true,repair:"domain"},
  {id:"r-practice-5-v1",lesson:r,answerInSteps:true,stage:"practice",family:"structure",kind:"choice",prompt:"$\\dfrac{x^2+3}{x}$ で、$x$ を消して $x+3$ としてよいですか。",options:["してよい","してはいけない"],correct:1,answer:"してはいけません。",hints:["分子のすべての項が $x$ を因数にもっていますか。"],steps:[{title:"分子全体を見る",text:"定数項 $3$ に因数 $x$ がないので、約分できません。分けて書くと $x+\\dfrac3x$（$x\\ne0$）です。"}],repair:"factors"},
  {id:"r-practice-6-v1",lesson:r,answerInSteps:true,stage:"practice",family:"domain",kind:"choice",prompt:"$\\dfrac{x^2-1}{x-1}=x+1$ と約分しました。元の式に $x=1$ を代入できますか。",options:["できる。値は $2$","できない。元の分母が$0$になる"],correct:1,answer:"代入できません。",hints:["約分前の分母を見ます。"],steps:[{title:"元の式の条件",text:"元の分母が $1-1=0$ になるので、$x=1$ は代入できません。"}],repair:"domain"},
  {id:"r-review-cancel-v1",lesson:r,stage:"review",family:"cancel",kind:"paper",prompt:"次の式を簡単にし、使えない値も書きなさい。",tex:"\\frac{x^2+x-12}{x-3}",answer:"$x+4$、ただし $x\\ne3$。",hints:["分母の条件を残してから分子を積に直します。","積が $-12$、和が $1$ になる二数を探します。"],steps:[
    {title:"分子を積に直す",text:"$x=3$ を除きます。$(-3)\\cdot4=-12$、$-3+4=1$ です。",tex:"x^2+x-12=(x-3)(x+4)"},
    reduceFraction({shared:3,top:-4})
  ],answerInSteps:true,repair:"factorization"},
  {id:"r-review-domain-v1",lesson:r,stage:"review",family:"domain",kind:"paper",prompt:"次の式を簡単にし、使えない値もすべて書きなさい。",tex:"\\frac{x^2-4}{x^2+x-6}",answer:"$\\dfrac{x+2}{x+3}$、ただし $x\\ne2,-3$。",hints:["分母を積に直すと、どの値が使えませんか。","分子は二乗の差です。分母と共通の因数を探します。"],steps:[
    {title:"元の分母の条件",text:"分母は $(x-2)(x+3)$ なので、$2$ と $-3$ を除きます。"},
    {title:"分子も積に直す",text:"分子は二乗の差です。",tex:"\\frac{(x-2)(x+2)}{(x-2)(x+3)}"},
    reduceFraction({shared:2,top:-2,bottom:-3})
  ],answerInSteps:true,repair:"domain"},
  {id:"p-ready-order-v1",lesson:p,stage:"ready",family:"coordinates",kind:"number",prompt:"点 $(2,-3)$ の横の座標はいくつですか。",correct:2,answer:"$2$",hints:["座標はどの順に書きますか。"],steps:[{title:"順序を読む",text:"$(x,y)$ の最初の数を読むと、$x=2$ です。"}],answerInSteps:true,repair:"coordinates"},
  {id:"p-ready-negative-v1",lesson:p,stage:"ready",family:"substitution",kind:"number",prompt:"$f(x)=x^2+1$ のとき、$f(-2)$ を求めなさい。",correct:5,answer:"$5$",hints:["負の数を括弧で囲んで代入します。"],steps:[{title:"代入",text:"$(-2)^2+1=4+1=5$ です。"}],answerInSteps:true,repair:"substitution"},
  ordinateQuestion("p-guide-1-v1","guided","membership","substitution",{mode:"compare",x:1,y:2,intercept:1,askValue:true}),
  {id:"p-guide-2-v1",lesson:p,stage:"guided",family:"coordinate",kind:"choice",
    prompt:"点 $(-4,b)$ が $y=3x+1$ 上にあります。条件を表す式を選びなさい。",
    options:["$-4=3b+1$","$b=3\\cdot(-4)+1$","$b=-4+1$"],correct:1,answer:"$b=3\\cdot(-4)+1$",
    hints:["点の二つの座標は、それぞれ式のどこに入りますか。"],
    steps:[{title:"点と式の対応",text:"最初の数が $x$、次の文字が $y$ です。",
      tex:"\\begin{aligned}({\\color{#176c82}x},{\\color{#936114}y})&=({\\color{#176c82}{-4}},{\\color{#936114}b})\\\\{\\color{#936114}b}&=3\\cdot({\\color{#176c82}{-4}})+1\\end{aligned}"}],
    answerInSteps:true,repair:"coordinates"},
  ordinateQuestion("p-practice-1-v1","practice","membership","substitution",{mode:"compare",x:1,y:3,slope:2,intercept:1}),
  ordinateQuestion("p-practice-2-v1","practice","membership","substitution",{mode:"compare",x:-1,y:3,intercept:1}),
  ordinateQuestion("p-practice-3-v1","practice","coordinate","substitution",{mode:"read",x:2,slope:3,intercept:-1}),
  ordinateQuestion("p-practice-4-v1","practice","substitution","substitution",{mode:"read",x:-2,intercept:-1}),
  ordinateQuestion("p-practice-5-v1","practice","reverse","reverse",{mode:"level",root:2}),
  ordinateQuestion("p-practice-6-v1","practice","coordinate","coordinates",{mode:"intercept",x:1,y:5,slope:2}),
  ordinateQuestion("p-review-membership-v1","review","membership","substitution",{mode:"compare",x:-1,y:2,intercept:1}),
  ordinateQuestion("p-review-coordinate-v1","review","coordinate","substitution",{mode:"read",x:-1,slope:3,intercept:2}),
];

lessons.push(...chapterOneLessons);
lessons.sort((a,b) => (chapterOneOrder.indexOf(a.slug)<0?99:chapterOneOrder.indexOf(a.slug))-(chapterOneOrder.indexOf(b.slug)<0?99:chapterOneOrder.indexOf(b.slug)));
exercises.push(...chapterOneExercises);
lessons.push(...chapterTwoLessons);
exercises.push(...chapterTwoExercises);
lessons.push(...chapterThree.lessons);
exercises.push(...chapterThree.exercises);
lessons.push(...chapterFour.lessons);
exercises.push(...chapterFour.exercises);
const chapterFiveExample=reader<Example>(["id","title","guidedIds"],[spec("decade",decadeExample)]);
lessons.push(...chapterFiveData.lessons.map(l=>({...l,examples:l.examples.map(chapterFiveExample)})) as Lesson[]);
exercises.push(...chapterFiveData.exercises as Exercise[]);
const chapterSixExample=reader<Example>(["id","title","guidedIds"],[
 spec("rate",rateExample),spec("derivative",derivativeExample),
 spec("variation",variationExample),spec("interval",closedExample),spec("comparison",levelExample)
]);
lessons.push(...chapterSixData.lessons.map(l=>({...l,examples:l.examples.map(chapterSixExample)})) as Lesson[]);
const chapterSixExercises=chapterSixData.exercises as (Exercise|ClosedQuestion|RootQuestion|{variationSet:keyof typeof variationSets})[];
const pendingSets=new Set(Object.keys(variationSets));
for(const q of chapterSixExercises){
 if("variationSet" in q){
  if(!pendingSets.delete(q.variationSet))throw Error("Invalid exercise set: "+q.variationSet);
  exercises.push(...variationSets[q.variationSet].map(variationExercise));
 }else if("countRoots" in q)exercises.push(rootQuestion(q));
 else exercises.push("interval" in q?closedQuestion(q):q);
}
if(pendingSets.size)throw Error("Missing exercise sets: "+[...pendingSets].join(", "));
const chapterSevenExample=reader<Example>(["id","title","guidedIds"],[
 spec("initial",initialExample),spec("area",areaExample)
]);
lessons.push(...chapterSevenData.lessons.map(l=>({...l,examples:l.examples.map(chapterSevenExample)})) as Lesson[]);
for(const q of chapterSevenData.exercises as (Exercise|AreaQuestion)[])
 exercises.push("area" in q?areaQuestion(q):q);
const mathThreeChapterOne=mathThreeChapterOneData as {lessons:Lesson[];exercises:Exercise[]};
lessons.push(...mathThreeChapterOne.lessons);
exercises.push(...mathThreeChapterOne.exercises);
const mathThreeChapterTwo=mathThreeChapterTwoData as {lessons:Lesson[];exercises:Exercise[]};
lessons.push(...mathThreeChapterTwo.lessons);
exercises.push(...mathThreeChapterTwo.exercises);
const mathThreeChapterThree=mathThreeChapterThreeData as {lessons:Lesson[];exercises:Exercise[]};
lessons.push(...mathThreeChapterThree.lessons);
exercises.push(...mathThreeChapterThree.exercises);
lessons.push(...math3Chapter4Lessons);
exercises.push(...math3Chapter4Exercises);
lessons.push(...math3Chapter5Lessons);
exercises.push(...math3Chapter5Exercises);
lessons.push(...math3Chapter6Lessons);
exercises.push(...math3Chapter6Exercises);
lessons.push(...math3Chapter7Lessons);
exercises.push(...math3Chapter7Exercises);
lessons.push(...math3Chapter8Lessons);
exercises.push(...math3Chapter8Exercises);
lessons.push(...math1Chapter1Drafts.map(d=>d.lesson),math1CheckLesson);
exercises.push(...math1Chapter1Drafts.flatMap(d=>d.exercises),...math1CheckExercises);
lessons.push(...math1Chapter2Lessons);
exercises.push(...math1Chapter2Exercises);
lessons.push(...math1Chapter3Lessons);
exercises.push(...math1Chapter3Exercises);
lessons.push(...math1Chapter4Lessons);
exercises.push(...math1Chapter4Exercises);
lessons.push(...math1Chapter5Lessons);
exercises.push(...math1Chapter5Exercises);
lessons.push(...mathAChapter1Lessons);
exercises.push(...mathAChapter1Exercises);
lessons.push(...mathAChapter2Lessons);
exercises.push(...mathAChapter2Exercises);
lessons.push(...mathAChapter3Lessons,...mathAChapter4Lessons,...mathAChapter5Lessons);
exercises.push(...mathAChapter3Exercises,...mathAChapter4Exercises,...mathAChapter5Exercises);
lessons.push(...mathBLessons);
lessons.push(...mathCLessons);
lessons.push(...juniorLessons);
exercises.push(...juniorExercises);
exercises.push(...mathCExercises);
exercises.push(...mathBExercises);
lessons.sort((a,b)=>chapters.findIndex(c=>c.name===a.chapter)-chapters.findIndex(c=>c.name===b.chapter));
addPrerequisiteScenarios(lessons,exercises);
refinePrerequisiteRepairs(lessons);
addChapterRepairs(lessons,exercises);
// Lesson and chapter selection use exercises. Links, history and display
// checks can resolve both regular items and the review-only collection.
export const { warmupReviews, pairedReviews } = makeReviewBanks(exercises);
export const questionBank = [...exercises, ...pairedReviews.values()];
export const exerciseById = Object.fromEntries(questionBank.map(e => [e.id, e]));
import {addPrerequisiteScenarios} from "./prerequisite-scenarios";
import {refinePrerequisiteRepairs} from "./prerequisite-repairs";
import mathThreeChapterTwoData from "./math3-chapter2.json";
import mathThreeChapterThreeData from "./math3-chapter3.json";
import {math3Chapter4Lessons,math3Chapter4Exercises} from "./math3-chapter4";
import {math3Chapter5Lessons,math3Chapter5Exercises} from "./math3-chapter5";
import {math3Chapter6Lessons,math3Chapter6Exercises} from "./math3-chapter6";
import {math3Chapter7Lessons,math3Chapter7Exercises} from "./math3-chapter7";
import {math3Chapter8Lessons,math3Chapter8Exercises} from "./math3-chapter8";
import {math1Chapter1Drafts} from "./math1-chapter1";
import {math1CheckLesson,math1CheckExercises} from "./math1-chapter-check";
import {math1Chapter2Lessons,math1Chapter2Exercises} from "./math1-chapter2";
import {math1Chapter3Lessons,math1Chapter3Exercises} from "./math1-chapter3";
import {math1Chapter4Lessons,math1Chapter4Exercises} from "./math1-chapter4";
import {math1Chapter5Lessons,math1Chapter5Exercises} from "./math1-chapter5";
import {mathAChapter1Lessons,mathAChapter1Exercises} from "./matha-chapter1";
import {mathAChapter2Lessons,mathAChapter2Exercises} from "./matha-chapter2";
import {mathAChapter3Lessons,mathAChapter3Exercises} from "./matha-chapter3";
import {mathAChapter4Lessons,mathAChapter4Exercises} from "./matha-chapter4";
import {mathAChapter5Lessons,mathAChapter5Exercises} from "./matha-chapter5";
import {mathBLessons,mathBExercises} from "./mathb";
import {mathCLessons,mathCExercises} from "./mathc";
import {juniorLessons,juniorExercises} from "./junior";
