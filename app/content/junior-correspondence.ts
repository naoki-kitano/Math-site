import type {FormulaLesson} from "./formula-correspondence";

const m=String.raw;
export const juniorCorrespondence:Record<string,FormulaLesson>={
 "jr-fractions":{
  title:"一切れの大きさをそろえる",goal:"同じ長さの帯で二つの分数を表します。",check:"",
  steps:[
   {label:"同じ全体",text:m`同じ長さの帯の $\frac12$ と $\frac13$ です。一切れの大きさが違います。`,formulas:[],diagram:{kind:"jr-fractions",stage:0}},
   {label:"六等分",text:m`どちらも $6$ 等分すると、長さはそのままで、色の部分は $3$ 切れと $2$ 切れです。`,formulas:[],diagram:{kind:"jr-fractions",stage:1}},
   {label:"合わせる",text:m`同じ大きさの切れを合わせると、全部で $5$ 切れです。`,formulas:[],diagram:{kind:"jr-fractions",stage:2}},
  ],
 },
 "jr-averages":{
  title:"一つの値を動かすと",goal:"一番大きい値が変わるとき、平均値と中央値を比べます。",check:"",
  steps:[
   {label:"中央の位置",text:m`小さい順に並ぶ五つの値です。中央は $3$。合計は $15$ なので、平均値も $3$ です。`,formulas:[],diagram:{kind:"jr-averages",stage:0}},
   {label:"最大値を動かす",text:m`$5$ を $10$ に変えます。右端が動いても、中央の点は同じ位置です。`,formulas:[],diagram:{kind:"jr-averages",stage:1}},
   {label:"合計の変化",text:m`増えた $5$ を五つに均すと、一つにつき $1$。平均値は $3$ から $4$ になります。`,formulas:[],diagram:{kind:"jr-averages",stage:2}},
  ],
 },
};
