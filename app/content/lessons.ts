import {locusQuestion,locusSample,type LocusQuestion,type LocusSample} from "./locus-exercises";
import {chordQuestion,chordSample,type ChordQuestion,type ChordSample} from "./chord-exercises";
import {pairQuestion,pairSample,type PairQuestion,type PairSample} from "./two-circle-exercises";
import {pivotQuestion,pivotSample,type PivotQuestion,type PivotSample} from "./pivot-exercises";
import {contactQuestion,contactSample,type ContactQuestion,type ContactSample} from "./contact-exercises";
import {intersectionQuestion,intersectionSample,type IntersectionQuestion,type IntersectionSample} from "./intersection-exercises";
import {circleQuestion,circleExample,type CircleQuestion,type CircleExample} from "./circle-exercises";
import {lineGapQuestion,type LineGapQuestion} from "./line-gap-exercises";
import {directionQuestion,type DirectionQuestion} from "./direction-exercises";
import {lineQuestion,type LineQuestion} from "./line-exercises";
import {sectionQuestion,type SectionQuestion} from "./segment-exercises";
import {distanceQuestion,type DistanceQuestion} from "./point-distance";
import {reduceFraction} from "./rational-reduction";
import { chapterOneLessons, chapterOneExercises, chapterOneOrder } from "./chapter1";
import { chapterTwoLessons, chapterTwoExercises } from "./chapter2";
import { chapters } from "./chapters";
import { makeReviewBanks } from "./review-alternates";
import chapterThreeData from "./chapter3.json";
import chapterFourData from "./chapter4.json";
import chapterFiveData from "./chapter5.json";
import chapterSixData from "./chapter6.json";
import {variationSets} from "./variation-chapter";
import {variationExercise} from "./variation-exercises";
import {areaQuestion,areaExample,type AreaQuestion,type AreaExample} from "./area-exercises";
import chapterSevenData from "./chapter7.json";
import mathThreeChapterOneData from "./math3-chapter1.json";
// A drawing belongs to the mathematical step that needs it. The topic,
// chapter check and review all carry the same parameters and timing.
export type StepDrawing = {
  /** Initial calculation shown while the figure derives the rest. The full solution retains step.tex. */
  workingTex?: string;
} & (
  | {kind:"locus"; task: import("../lib/locus").Locus}
  | {kind:"chord"; task: import("../lib/common-chord").CommonLine}
  | {kind:"circles"; task: import("../lib/two-circles").TwoCircles}
  | {kind:"pivot"; task: import("../lib/circle-tangents").CircleTangent}
  | {kind:"contact"; task: import("../lib/circle-contact").Contact}
  | {kind:"crossing"; task: import("../lib/intersections").Intersection}
  | {kind:"circle"; task: import("../lib/circle-construction").CircleConstruction}
  | {kind:"foot"; task: import("../lib/line-gap").LineGap}
  | {kind:"direction"; task: import("../lib/line-direction").Direction}
  | {kind:"fixed"; task: import("../lib/fixed-line").FixedLine}
  | {kind:"slope"; task: import("../lib/point-gap").Endpoints}
  | {kind:"section"; task: import("../lib/segment-division").Section}
  | {kind:"displacement"; task: import("../lib/point-gap").Endpoints}
  | {kind:"cancel"; task: import("../lib/factor-division").Cancellation}
  | {kind:"gap"; task: import("../lib/area-gap").AreaTask}
  | {kind:"variation"; task: import("../lib/polynomial-variation").Variation}
  | {kind:"box"; task: import("../lib/box-geometry").BoxTask}
  | {kind:"confidence"; task: import("../lib/confidence").ConfidenceComparison}
  | {kind:"tangent"; task: import("../lib/tangent-height").TangentTarget}
  | {kind:"probability"; task: import("./probability-area").ProbabilityArea}
);
export type Step = {title:string; text:string; tex?:string; drawing?:StepDrawing};
export type Example = { id?:string; guidedIds?:string[]; title: string; prompt: string; tex?: string; steps: Step[] };
// Shared by the region exercise and its answer graph. The circle problems
// use radius 2 and include the vertical boundary wherever both tests hold.
export type Region =
  | {kind:"half-plane"; intercept:number; side:"above"|"below"; closed:boolean}
  | {kind:"circle-region"; h:number; k:number; side:"left"|"right"; closed:boolean; outside?:false}
  | {kind:"circle-region"; h:number; k:number; side:"right"; closed:false; outside:true};
export type Exercise = {
  region?: Region;
  /** A review-only question can only count towards its original question. */
  pairedReviewOf?: string;
  /** Reserve this equivalent prerequisite too, without equating the skills or their records. */
  sameCalculation?: string;
  /** Prerequisite prompts giving away this result even though the skills differ. */
  reserveDuringRepair?: string[];
  id: string; lesson: string; stage: "ready" | "guided" | "practice" | "review";
  family: string; prompt: string; tex?: string; kind: "choice" | "number" | "paper";
  options?: string[]; correct?: number; answer: string; hints: string[]; steps: Step[];
  repair: string;
  /** The complete proof is revealed in steps; keep answer for records and exports. */
  answerInSteps?: boolean;
};
export type Lesson = {
  subject?: "数学I" | "数学II" | "数学III" | "数学A" | "数学B" | "数学C" | "中学数学";
  section?:string;
  practiceGroups?:{id:string;title:string;exerciseIds:string[]}[];
  guidedAfterExamples?: boolean;
  /** Existing ready-question IDs to show by default. An empty list skips warmup. */
  warmupIds?: string[];
  prerequisites?: {slug:string;label:string}[];
  slug: string; title: string; chapter: string; description: string; basicsTitle?: string;
  introduction: string[]; rule: string; ruleTex?: string; examples: Example[];
  supplements: { id: string; title: string; text: string; tex: string; check: string; answer: string; answerExerciseId?:string; additionalExamples?: {title:string;text:string;tex?:string}[] }[];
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
    description:"「グラフ上にある」を、式で確かめよう。",
    introduction:[
      "点の座標 $(a,b)$ は、横の座標が $a$、縦の座標が $b$ という意味です。",
      "$y=x^2+1$ では、横の座標 $x$ を決めると、縦の座標 $y$ は $x^2+1$ で決まります。",
      "$y=x^2+1$ に $x=2$ を入れると $y=5$。点 $(2,5)$ はこのグラフ上にありますが、点 $(2,4)$ はありません。",
    ],
    rule:"$a$ が関数 $f$ の定義域に入っているとき、点 $(a,b)$ が $y=f(x)$ 上にあることと、$b=f(a)$ が成り立つことは同じ条件です。",
    examples:[
      {title:"点がグラフ上にあるか確かめる",prompt:"点 $(2,5)$ は $y=x^2+1$ 上にありますか。",steps:[
        {title:"横と縦を読み取る",text:"点の横の座標は $2$、縦の座標は $5$ です。",tex:"x=2,\\quad y=5"},
        {title:"横の座標を式に入れる",text:"右辺の $x$ に $2$ を入れ、グラフが決める縦の座標を計算します。",tex:"2^2+1=5"},
        {title:"点の縦の座標と比べる",text:"計算結果と点の縦の座標が一致するので、この点はグラフ上にあります。"},
      ]},
      {title:"分からない座標を求める",prompt:"点 $(3,b)$ が直線 $y=2x+1$ 上にあるとき、$b$ を求めなさい。",steps:[
        {title:"分かっている座標を見る",text:"横の座標は $3$。縦の座標が $b$ です。"},
        {title:"点が式を満たすことを使う",text:"$x$ に $3$、$y$ に $b$ を入れます。",tex:"b=2\\cdot3+1"},
        {title:"計算して確かめる",text:"縦の座標は $7$。点 $(3,7)$ は直線の式を満たします。",tex:"b=7"},
      ]},
    ],
    supplements:[
      {id:"coordinates",title:"座標の順序を確かめる",text:"$(a,b)$ の最初が横、次が縦です。$y$ 軸上の点は、横の座標が$0$です。",tex:"(0,3)",check:"点 $(0,3)$ の $x$ 座標は？",answer:"最初の数が $x$ 座標なので、$0$ です。"},
      {id:"substitution",title:"負の数の代入を確かめる",text:"負の数は括弧を付けて代入します。$(-2)^2$ は $(-2)\\cdot(-2)$ なので $4$ です。",tex:"(-2)^2+1=5",check:"$f(x)=x^2+1$ のとき $f(-3)$ を求めなさい。",answer:"$(-3)^2+1=10$ です。"},
      {id:"reverse",title:"縦の座標から横の座標を求める",text:"$y=x^2$ で縦の座標が $25$ なら、$x^2=25$ を解きます。二乗が同じになる横の座標を両方探します。",tex:"x=5,\\quad x=-5",check:"$y=x^2$ 上で、縦の座標が $9$ の点をすべて挙げなさい。",answer:"$x^2=9$ の解は $x=\\pm3$ なので、点は $(3,9)$ と $(-3,9)$ です。"},
    ],
  },
];

const r = "rational", p = "points";
export const exercises: Exercise[] = [
  {id:"r-ready-factor-v1",lesson:r,stage:"ready",family:"factor",kind:"choice",prompt:"$x^2+x-6$ を因数分解した式を選びなさい。",options:["$(x+3)(x-2)$","$(x-3)(x+2)$","$(x+3)(x+2)$"],correct:0,answer:"$(x+3)(x-2)$",hints:["和が $1$、積が $-6$ になる二つの数を探します。"],steps:[{title:"和と積を確かめる",text:"$3+(-2)=1$、$3\\cdot(-2)=-6$ なので、$(x+3)(x-2)$ です。"}],repair:"factorization"},
  {id:"r-ready-structure-v1",lesson:r,stage:"ready",family:"structure",kind:"choice",prompt:"$\\dfrac{x+3}{x}$ の分子と分母の $x$ を消してよいですか。",options:["消してよい","消してはいけない"],correct:1,answer:"消してはいけません。",hints:["分子全体は、掛け算の形になっていますか。"],steps:[{title:"分子の形を見る",text:"分子は $x$ と $3$ の和です。共通の因数を割る操作ではないので、$x$ だけを消せません。"}],repair:"factors"},
  {id:"r-guide-factor-v1",lesson:r,stage:"guided",family:"cancel",kind:"number",prompt:"空欄に入る数を答えなさい。",tex:"x^2-3x-4=(x-4)(x+\\square)",correct:1,answer:"$1$",hints:["右辺を展開すると、定数項はどの二数の積ですか。"],steps:[{title:"定数項を比べる",text:"空欄を $a$ とすると、右辺の定数項は $-4a$。左辺に合わせると $-4a=-4$ なので $a=1$ です。",tex:"(x-4)(x+1)=x^2-3x-4"}],answerInSteps:true,repair:"factorization"},
  {id:"r-guide-domain-v1",lesson:r,stage:"guided",family:"domain",kind:"choice",prompt:"$\\dfrac{(x-4)(x+1)}{x-4}$ を約分した答えとして正しいものを選びなさい。",options:["$x+1$（すべての実数で使える）","$x+1$（$x\\ne4$）","$x-4$（$x\\ne-1$）"],correct:1,answer:"$x+1$、ただし $x\\ne4$。",hints:["元の分母が$0$になる値を確かめます。"],steps:[{title:"約分と条件",text:"共通の因数 $x-4$ で約分します。元の式は $x=4$ で定義されないので、その条件を残します。"}],repair:"domain"},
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
  {id:"r-practice-5-v1",lesson:r,stage:"practice",family:"structure",kind:"choice",prompt:"$\\dfrac{x^2+3}{x}$ で、$x$ を消して $x+3$ としてよいですか。",options:["してよい","してはいけない"],correct:1,answer:"してはいけません。",hints:["分子のすべての項が $x$ を因数にもっていますか。"],steps:[{title:"分子全体を見る",text:"$3$ は $x$ を因数にもっていません。正しく分けると $x+\\dfrac3x$（$x\\ne0$）です。"}],repair:"factors"},
  {id:"r-practice-6-v1",lesson:r,stage:"practice",family:"domain",kind:"choice",prompt:"$\\dfrac{x^2-1}{x-1}=x+1$ と約分しました。元の式に $x=1$ を代入できますか。",options:["できる。値は $2$","できない。元の分母が$0$になる"],correct:1,answer:"代入できません。",hints:["約分前の分母を見ます。"],steps:[{title:"元の式の条件",text:"元の分母は $1-1=0$ です。約分後の式で計算できても、元の式が定義されるようにはなりません。"}],repair:"domain"},
  {id:"r-review-cancel-v1",lesson:r,stage:"review",family:"cancel",kind:"paper",prompt:"次の式を簡単にし、使えない値も書きなさい。",tex:"\\frac{x^2+x-12}{x-3}",answer:"$x+4$、ただし $x\\ne3$。",hints:["分母の条件を残してから分子を積に直します。","積が $-12$、和が $1$ になる二数を探します。"],steps:[
    {title:"分子を積に直す",text:"$x=3$ を除きます。$(-3)\\cdot4=-12$、$-3+4=1$ です。",tex:"x^2+x-12=(x-3)(x+4)"},
    reduceFraction({shared:3,top:-4})
  ],answerInSteps:true,repair:"factorization"},
  {id:"r-review-domain-v1",lesson:r,stage:"review",family:"domain",kind:"paper",prompt:"次の式を簡単にし、使えない値もすべて書きなさい。",tex:"\\frac{x^2-4}{x^2+x-6}",answer:"$\\dfrac{x+2}{x+3}$、ただし $x\\ne2,-3$。",hints:["分母を積に直すと、どの値が使えませんか。","分子は二乗の差です。分母と共通の因数を探します。"],steps:[
    {title:"元の分母の条件",text:"分母は $(x-2)(x+3)$ なので、$2$ と $-3$ を除きます。"},
    {title:"分子も積に直す",text:"分子は二乗の差です。",tex:"\\frac{(x-2)(x+2)}{(x-2)(x+3)}"},
    reduceFraction({shared:2,top:-2,bottom:-3})
  ],answerInSteps:true,repair:"domain"},
  {id:"p-ready-order-v1",lesson:p,stage:"ready",family:"coordinates",kind:"number",prompt:"点 $(2,-3)$ の横の座標はいくつですか。",correct:2,answer:"$2$",hints:["座標の最初が横、次が縦です。"],steps:[{title:"順序を読む",text:"横の座標が $2$、縦の座標が $-3$ です。"}],repair:"coordinates"},
  {id:"p-ready-negative-v1",lesson:p,stage:"ready",family:"substitution",kind:"number",prompt:"$f(x)=x^2+1$ のとき、$f(-2)$ を求めなさい。",correct:5,answer:"$5$",hints:["負の数を括弧で囲んで代入します。"],steps:[{title:"代入",text:"$(-2)^2+1=4+1=5$ です。"}],repair:"substitution"},
  {id:"p-guide-1-v1",lesson:p,stage:"guided",family:"membership",kind:"number",prompt:"点 $(2,5)$ が $y=x^2+1$ 上にあるか調べます。右辺に $x=2$ を入れた値はいくつですか。",correct:5,answer:"$5$",hints:["$2^2+1$ を計算します。"],steps:[{title:"縦の座標を計算",text:"$2^2+1=5$。点の縦の座標 $5$ と一致するので、グラフ上にあります。"}],repair:"substitution"},
  {id:"p-guide-2-v1",lesson:p,stage:"guided",family:"coordinate",kind:"choice",prompt:"点 $(3,b)$ が $y=2x+1$ 上にあります。条件を表す式を選びなさい。",options:["$3=2b+1$","$b=2\\cdot3+1$","$b=3+1$"],correct:1,answer:"$b=2\\cdot3+1$",hints:["横の座標を $x$、縦の座標を $y$ に入れます。"],steps:[{title:"座標を代入",text:"$x=3$、$y=b$ なので $b=2\\cdot3+1$。計算すると $b=7$ です。"}],repair:"coordinates"},
  {id:"p-practice-1-v1",lesson:p,stage:"practice",family:"membership",kind:"choice",prompt:"点 $(1,3)$ は $y=2x+1$ 上にありますか。",options:["ある","ない"],correct:0,answer:"あります。",hints:["$x=1$ のときの右辺を計算します。"],steps:[{title:"代入して比較",text:"$2\\cdot1+1=3$ で、縦の座標と一致します。"}],repair:"substitution"},
  {id:"p-practice-2-v1",lesson:p,stage:"practice",family:"membership",kind:"choice",prompt:"点 $(2,4)$ は $y=x^2+1$ 上にありますか。",options:["ある","ない"],correct:1,answer:"ありません。",hints:["横の座標 $2$ を式に入れます。"],steps:[{title:"縦の座標と比較",text:"$2^2+1=5$ ですが、点の縦の座標は $4$ です。一致しません。"}],repair:"substitution"},
  {id:"p-practice-3-v1",lesson:p,stage:"practice",family:"coordinate",kind:"number",prompt:"点 $(2,b)$ が $y=3x-1$ 上にあるとき、$b$ を求めなさい。",correct:5,answer:"$b=5$",hints:["$x=2$、$y=b$ を代入します。"],steps:[{title:"代入して計算",text:"$b=3\\cdot2-1=5$ です。"}],repair:"substitution"},
  {id:"p-practice-4-v1",lesson:p,stage:"practice",family:"substitution",kind:"number",prompt:"点 $(-2,b)$ が $y=x^2+1$ 上にあるとき、$b$ を求めなさい。",correct:5,answer:"$b=5$",hints:["負の数は括弧で囲んで代入します。"],steps:[{title:"負数を代入",text:"$b=(-2)^2+1=5$ です。"}],repair:"substitution"},
  {id:"p-practice-5-v1",lesson:p,stage:"practice",family:"reverse",kind:"choice",prompt:"$y=x^2$ 上で、縦の座標が $4$ の点をすべて挙げたものを選びなさい。",options:["$(2,4)$ だけ","$(4,2)$ と $(4,-2)$","$(2,4)$ と $(-2,4)$"],correct:2,answer:"$(2,4)$ と $(-2,4)$",hints:["$x^2=4$ を満たす $x$ をすべて求めます。"],steps:[{title:"横の座標を求める",text:"$x^2=4$ の解は $2$ と $-2$。縦の座標はいずれも $4$ です。"}],repair:"reverse"},
  {id:"p-practice-6-v1",lesson:p,stage:"practice",family:"coordinate",kind:"number",prompt:"直線 $y=2x+c$ が点 $(1,5)$ を通るとき、定数 $c$ を求めなさい。",correct:3,answer:"$c=3$",hints:["点の二つの座標を、直線の式のどこに入れますか。"],steps:[{title:"条件を式にする",text:"$5=2\\cdot1+c$ なので $c=3$。直線 $y=2x+3$ に点 $(1,5)$ を代入すると成立します。"}],repair:"coordinates"},
  {id:"p-review-membership-v1",lesson:p,stage:"review",family:"membership",kind:"choice",prompt:"点 $(-1,2)$ は $y=x^2+1$ 上にありますか。",options:["ある","ない"],correct:0,answer:"あります。",hints:["$(-1)^2+1$ を計算して、縦の座標と比べます。"],steps:[{title:"代入して比較",text:"$(-1)^2+1=2$ で、点の縦の座標と一致します。"}],repair:"substitution"},
  {id:"p-review-coordinate-v1",lesson:p,stage:"review",family:"coordinate",kind:"number",prompt:"点 $(-1,b)$ が $y=3x+2$ 上にあるとき、$b$ を求めなさい。",correct:-1,answer:"$b=-1$",hints:["$x=-1$ を代入します。"],steps:[{title:"代入して計算",text:"$b=3\\cdot(-1)+2=-1$ です。"}],repair:"substitution"},
];

lessons.push(...chapterOneLessons);
lessons.sort((a,b) => (chapterOneOrder.indexOf(a.slug)<0?99:chapterOneOrder.indexOf(a.slug))-(chapterOneOrder.indexOf(b.slug)<0?99:chapterOneOrder.indexOf(b.slug)));
exercises.push(...chapterOneExercises);
lessons.push(...chapterTwoLessons);
exercises.push(...chapterTwoExercises);
const chapterThree=chapterThreeData as {
 lessons:(Omit<Lesson,"examples">&{examples:(Example|CircleExample|IntersectionSample|ContactSample|PivotSample|PairSample|ChordSample|LocusSample)[]})[];
 exercises:(Exercise|DistanceQuestion|SectionQuestion|LineQuestion|DirectionQuestion|LineGapQuestion|CircleQuestion|IntersectionQuestion|ContactQuestion|PivotQuestion|PairQuestion|ChordQuestion|LocusQuestion)[];
};
for(const l of chapterThree.lessons){
  lessons.push({...l,examples:l.examples.map(e=>"locus" in e?locusSample(e):"chord" in e?chordSample(e):"pair" in e?pairSample(e):"pivot" in e?pivotSample(e):"contact" in e?contactSample(e):"intersection" in e?intersectionSample(e):"circle" in e?circleExample(e):e)});
}
for(const q of chapterThree.exercises){
  if("locus" in q)exercises.push(locusQuestion(q));
  else if("chord" in q)exercises.push(chordQuestion(q));
  else if("pair" in q)exercises.push(pairQuestion(q));
  else if("pivot" in q)exercises.push(pivotQuestion(q));
  else if("contact" in q)exercises.push(contactQuestion(q));
  else if("intersection" in q)exercises.push(intersectionQuestion(q));
  else if("circle" in q)exercises.push(circleQuestion(q));
  else if("gap" in q)exercises.push(lineGapQuestion(q));
  else if("direction" in q)exercises.push(directionQuestion(q));
  else if("line" in q)exercises.push(lineQuestion(q));
  else if("section" in q)exercises.push(sectionQuestion(q));
  else if("distance" in q)exercises.push(distanceQuestion(q));
  else exercises.push(q);
}
const chapterFour=chapterFourData as {lessons:Lesson[];exercises:Exercise[]};
lessons.push(...chapterFour.lessons);
exercises.push(...chapterFour.exercises);
const chapterFive=chapterFiveData as {lessons:Lesson[];exercises:Exercise[]};
lessons.push(...chapterFive.lessons);
exercises.push(...chapterFive.exercises);
const chapterSix=chapterSixData as {
 lessons:Lesson[];exercises:(Exercise|{variationSet:keyof typeof variationSets})[];
};
lessons.push(...chapterSix.lessons);
const pendingSets=new Set(Object.keys(variationSets));
for(const q of chapterSix.exercises){
 if("variationSet" in q){
  if(!pendingSets.delete(q.variationSet))throw Error("Invalid exercise set: "+q.variationSet);
  exercises.push(...variationSets[q.variationSet].map(variationExercise));
 }else exercises.push(q);
}
if(pendingSets.size)throw Error("Missing exercise sets: "+[...pendingSets].join(", "));
const chapterSeven=chapterSevenData as {
 lessons:(Omit<Lesson,"examples">&{examples:(Example|AreaExample)[]})[];
 exercises:(Exercise|AreaQuestion)[];
};
for(const l of chapterSeven.lessons){
 lessons.push({...l,examples:l.examples.map(e=>"area" in e?areaExample(e):e)});
}
for(const q of chapterSeven.exercises)exercises.push("area" in q?areaQuestion(q):q);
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
