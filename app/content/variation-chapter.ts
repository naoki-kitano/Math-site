import type {Exercise} from "./lessons";
import type {FocusedRepair} from "./local-repair";
import type {VariationQuestion} from "./variation-exercises";
import {variation,type Cubic,type VariationGoal} from "../lib/polynomial-variation";

// Stage order and the per-stage positions are persistent exercise IDs.
// The lesson JSON only inserts each named set once in the original queue.
function questions(lesson:string,family:VariationGoal,repair:string,stage:Exercise["stage"],curves:Cubic[]):VariationQuestion[]{
  return curves.map((curve,i)=>({
    id:`${lesson}-${stage}-${family}-${i+1}-v1`,lesson,stage,repair,family,kind:"paper",curve,
  }));
}

function lessonSet(lesson:string,family:VariationGoal,repair:string,stages:Record<Exercise["stage"],Cubic[]>){
  return (["ready","guided","practice","review"] as const)
    .flatMap(stage=>questions(lesson,family,repair,stage,stages[stage]));
}
function check(stage:"practice"|"review",[sign,extrema,sketch]:[Cubic,Cubic,Cubic]){
  return [
    ...questions("chapter-six-check","monotonicity","signs-and-range",stage,[sign]),
    ...questions("chapter-six-check","local-extrema","signs-and-range",stage,[extrema]),
    ...questions("chapter-six-check","graph-sketch","signs-and-range",stage,[sketch]),
  ];
}
export const variationSets={
  "derivative-sign":lessonSet("derivative-sign","monotonicity","factor-sign",{
    ready:[[0,1,0,0],[0,-1,0,1]],
    guided:[[1,0,-12,1],[-1,3,0,2]],
    practice:[[0,1,-2,0],[0,-1,-2,0],[-1,-3,0,-1],[1,-3,0,2],[1,-3,3,0],[1,0,1,0]],
    review:[[0,1,2,2],[-1,0,12,3]],
  }),
  "local-extrema":lessonSet("local-extrema","local-extrema","sign-change",{
    ready:[[0,1,0,1],[0,-1,0,2]],
    guided:[[1,-3,0,1],[1,-3,3,0]],
    practice:[[0,1,-2,0],[-1,-3,0,1],[0,-1,-2,1],[-1,0,0,0],[1,3,3,2],[-1,3,0,-1]],
    review:[[1,3,0,2],[-1,3,-3,1]],
  }),
  "graph-sketch":lessonSet("graph-sketch","graph-sketch","table-to-curve",{
    ready:[[1,0,0,1],[-1,0,0,0]],
    guided:[[1,-3,0,1],[-1,-3,0,0]],
    practice:[[1,0,-3,-1],[-1,0,3,2],[2,0,-6,0],[1,3,3,2],[-1,-3,-3,-1],[-1,3,0,-1]],
    review:[[1,3,0,2],[-1,0,0,1]],
  }),
  "chapter-six-check-practice":check("practice",[[1,3,-9,1],[1,-3,0,2],[-1,0,3,0]]),
  "chapter-six-check-review":check("review",[[-1,3,9,2],[-1,3,0,1],[1,0,-3,1]]),
};
const m=String.raw;

const decisions={
  linear:"導関数が一次式のときに左右の符号を読む",
  turns:"二つの境目で導関数の符号が変わる",
  flat:"導関数が0でも符号が変わらない",
  strict:"導関数が0にならず符号が一定",
};
const examples={
  linear:["一次式の符号を読む",m`例えば $f'(x)=-2(x-4)$ なら、$x<4$ では負の数どうしの積で正、$x>4$ では負です。左で増加し、右で減少します。`],
  turns:["積の符号を区間ごとに読む",m`例えば $f'(x)=3(x+4)(x-1)$。$-4<x<1$ では二因数が異符号なので減少し、その外側では同符号なので増加します。`],
  flat:["水平な接線の前後を比べる",m`$f(x)=(x-2)^3-1$ なら $f'(x)=3(x-2)^2$。$x=2$ の前後でともに正です。$(2,-1)$ で接線が水平になっても、左右で増加が続きます。`],
  strict:["0にならない導関数",m`例えば $f'(x)=2x^2+5$ では $x^2\ge0$ なので $f'(x)\ge5>0$。導関数が常に正なら、実数全体で増加します。`],
};
const extremum="極値を調べるときは、増減が切り替わる点で元の関数の値を求めます。";
const sketch=m`縦軸との交点は $x=0$ を元の式に代入して求め、両端の向きは最高次の項で判断します。`;

// Partition by the actual sign test, not the common word "monotonicity".
// Groups never cross lesson or family boundaries. Only families that mix
// decisions need to be registered as splits in review-decisions.
const groups=new Map<string,Record<string,string[]>>();
const reminders=new Map<string,FocusedRepair>();
export const variationChecks:Record<string,string[]>={};

for(const q of Object.values(variationSets).flat()){
  const {kind}=variation(q.curve);
  const family=q.lesson+":"+q.family;
  const group=groups.get(family)??{};
  (group[decisions[kind]]??=[]).push(q.id);
  groups.set(family,group);

  const graph=q.family==="graph-sketch";
  const [title,example]=examples[kind];
  const key=q.family+":"+kind;
  const extra=graph?sketch:q.family==="local-extrema"?extremum:"";
  const ids=[...(reminders.get(key)?.ids??[]),q.id];
  reminders.set(key,{ids,title,text:example+extra});
  variationChecks[q.id]=q.family==="monotonicity"
    ? kind==="turns"?["zero","signed-product"]:["power-derivative"]
    : graph?["derivative-sign","point"]:["derivative-sign"];
}

export const variationGroups=Array.from(groups.values()).filter(group=>Object.keys(group).length>1);
export const variationRepairs=Array.from(reminders.values());
