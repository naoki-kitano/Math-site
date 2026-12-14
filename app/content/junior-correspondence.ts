import type {FormulaLesson} from "./formula-correspondence";

const m=String.raw;
export const juniorCorrespondence:Record<string,FormulaLesson>={
 "jr-fractions":{
  title:"一切れの大きさをそろえる",goal:"同じ長さの帯で二つの分数を表します。",check:"",
  steps:[
   {label:"同じ全体",text:m`同じ長さの帯の $\frac12$ と $\frac13$ を足します。一切れの大きさが違います。`,formulas:[],diagram:{kind:"jr-fractions",stage:0}},
   {label:"六等分",text:m`$2$ と $3$ の最小公倍数は $6$。どちらの帯も $6$ 等分すると、一切れの大きさがそろいます。`,formulas:[],diagram:{kind:"jr-fractions",stage:1}},
   {label:"合わせる",text:m`同じ大きさになったので、上の $3$ 切れに下の $2$ 切れをつなげます。`,formulas:[],diagram:{kind:"jr-fractions",stage:2}},
  ],
 },
 "jr-averages":{
  title:"一つの値を動かすと",goal:"",check:"",
  steps:[
   {label:"中央の位置",text:m`五つの値は $1,2,3,4,5$ です。中央の値は $3$。平均値も $15\div5=3$ です。`,formulas:[],diagram:{kind:"jr-averages",stage:0,beforeText:true}},
   {label:"最大値を動かす",text:m`$5$ を $10$ に替えます。平均値は $5\div5=1$ 増えて $4$。中央は変わらないので、中央値は $3$ のままです。`,formulas:[],diagram:{kind:"jr-averages",stage:1,beforeText:true}},
   {label:"中央を越える",text:m`今度は $1$ を $6$ に替えます。平均値はまた $1$ 増えて $5$。並べ直すと $2,3,4,6,10$ なので、中央値も $4$ に変わります。`,formulas:[],diagram:{kind:"jr-averages",stage:2,beforeText:true}},
  ],
 },
};
