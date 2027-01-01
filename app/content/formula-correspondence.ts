import type {Transfer} from "../components/FormulaTransfer";
import {juniorCorrespondence} from "./junior-correspondence";
import {mathCCorrespondence} from "./mathc-correspondence";
import {math3FormulaCorrespondence} from "./math3-formula-correspondence";
import {math3CalculusCorrespondence} from './math3-calculus-correspondence';
import {math3IntegralCorrespondence} from './math3-integral-correspondence';
import {math3RiemannCorrespondence} from './math3-riemann-correspondence';
import {math3FunctionLimitCorrespondence} from './math3-function-limit-correspondence';
import {math3SequenceCorrespondence} from './math3-sequence-correspondence';
import {math3GeometryCorrespondence} from './math3-geometry-correspondence';
import {math2AlgebraCorrespondence} from './math2-algebra-correspondence';
import {math2GeometryCorrespondence} from './math2-geometry-correspondence';
import {math2TrigCorrespondence} from './math2-trig-correspondence';
import {math2ExplogCorrespondence} from './math2-explog-correspondence';
import {math2CalculusCorrespondence} from './math2-calculus-correspondence';
import {math1AlgebraCorrespondence} from "./math1-algebra-correspondence";
import {math1LogicCorrespondence} from "./math1-logic-correspondence";
import {math1QuadraticCorrespondence} from "./math1-quadratic-correspondence";
import {math1TrigCorrespondence} from "./math1-trig-correspondence";
import {math1DataCorrespondence} from "./math1-data-correspondence";
import {mathACountingCorrespondence} from "./matha-counting-correspondence";
import {mathAProbabilityCorrespondence} from "./matha-probability-correspondence";
import {mathAGeometryCorrespondence} from "./matha-geometry-correspondence";
import {mathASpaceCorrespondence} from "./matha-space-correspondence";
import {mathAIntegerCorrespondence} from "./matha-integer-correspondence";
import {mathBSequenceCorrespondence} from "./mathb-sequence-correspondence";
import {mathBStatisticsCorrespondence} from "./mathb-statistics-correspondence";
import {mathBSocietyCorrespondence} from "./mathb-society-correspondence";
const m=String.raw;

export type FormulaStep={label:string; text:string; formulas:string[];condition?:string;question?:string;motion?:Transfer;diagram?:{kind:string;stage:number;animated?:boolean;beforeText?:boolean}};
export type FormulaLesson={title:string; goal:string; check:string; steps:FormulaStep[]};

// Each displayed line remains a true equation. Color identifies the particular
// part being followed, not a general rule for every appearance of a symbol.
export const formulaCorrespondence:Record<string,FormulaLesson>={
 "logarithm-base-change":{
  title:"真数と底の行き先",goal:m`$\log_a b$ を、別の底 $c$ を使って表します。`,
  check:m`$a,c>0$、$a,c\ne1$、$b>0$。`,
  steps:[
   {label:"元の式",text:m`底 $a$ の対数を、底 $c$ の対数で表します。$b$ は真数です。`,formulas:[]},
   {label:"真数を分子へ",text:m`真数 $b$ は、分子の対数でも真数になります。`,formulas:[]},
   {label:"底を分母へ",text:m`底 $a$ は、分母の真数になります。`,formulas:[]},
   {label:"新しい底をそろえる",text:m`$p=\log_a b$ なら $a^p=b$。両辺の対数を底 $c$ でとると $p\log_c a=\log_c b$。$\log_c a$ で割ります。`,formulas:[]},
  ],
 },
 "logarithm-laws":{
  title:"真数の積と対数の和",goal:m`真数を掛けた式と、二つの対数の和を見比べます。`,
  check:m`$a>0$、$a\ne1$、$M,N>0$ です。`,
  steps:[
   {label:"真数を分けて見る",text:m`一つの対数で、真数が $M$ と $N$ の積になっています。`,formulas:[m`\log_a({\color{#176c82}{M}}\,{\color{#936114}{N}})`]},
   {label:"それぞれの対数",text:m`積を二つに分けると、同じ底の対数の和になります。真数が和 $M+N$ の場合には、この公式は使えません。`,formulas:[m`\log_a({\color{#176c82}{M}}\,{\color{#936114}{N}})=\log_a{\color{#176c82}{M}}+\log_a{\color{#936114}{N}}`]},
   {label:"指数で理由を確かめる",text:m`$M=a^p$、$N=a^q$ なら、積では指数が $p+q$ になります。`,formulas:[m`MN=a^p a^q=a^{p+q}`,m`\log_a(MN)=p+q={\log_a M+\log_a N}`]},
  ],
 },
 ...juniorCorrespondence,
 ...mathCCorrespondence,
 ...math3FormulaCorrespondence,
 ...math3CalculusCorrespondence,
 ...math3IntegralCorrespondence,
 ...math3RiemannCorrespondence,
 ...math3SequenceCorrespondence,
 ...math3FunctionLimitCorrespondence,
 ...math3GeometryCorrespondence,
 ...math1QuadraticCorrespondence,
 ...math1TrigCorrespondence,
 ...math1DataCorrespondence,
 ...math1AlgebraCorrespondence,
 ...math1LogicCorrespondence,
 ...math2AlgebraCorrespondence,
 ...math2GeometryCorrespondence,
 ...math2TrigCorrespondence,
 ...math2ExplogCorrespondence,
 ...math2CalculusCorrespondence,
 ...mathACountingCorrespondence,
 ...mathAProbabilityCorrespondence,
 ...mathAGeometryCorrespondence,
 ...mathASpaceCorrespondence,
 ...mathAIntegerCorrespondence,
 ...mathBSocietyCorrespondence,
 ...mathBStatisticsCorrespondence,
 ...mathBSequenceCorrespondence,
};
formulaCorrespondence['logarithm-laws'].steps[1].motion={
 source:m`\log_a({\color{#176c82}{M}}{\color{#936114}{N}})`,target:m`=\log_a{\color{#176c82}{M}}+\log_a{\color{#936114}{N}}`,
 parts:[{tex:m`\color{#176c82}{M}`,color:'#176c82'},{tex:m`\color{#936114}{N}`,color:'#936114'}]
};
