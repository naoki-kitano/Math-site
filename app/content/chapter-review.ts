import {coinAlternates} from "./decision-alternates";
import {reviewFamilies} from "./review-families";

const m=String.raw;
// The first two decisions use the same record IDs as the original chapter.
// A retry must test the part that made this case different from direct calculation.
function routine(chapter:string,slot:1|2,family:string):[string,string,...string[]] {
  const prefix=chapter+"-"+family;
  return [chapter+"-ready-"+slot+"-v1",prefix+"-2-v1",...[3,4,5,6,7].map(i=>prefix+"-"+i+"-v1")];
}

export const chapterReview=reviewFamilies(
  {
    "代入した数を二乗する":{
      ids:routine("jr-algebra-check",2,"jr-substitution-square"),useLessonRepair:true,
    },
    "二乗する範囲と負号":{
      id:"jr-algebra-check-guided-2-v1",
      text:m`$x=-2$ なら、$-x^2$ は $(-2)^2$ に負号を付けて $-4$。$(-x)^2$ は括弧の中の $-x=2$ を二乗して $4$ です。`,
      alternate:{
        kind:"paper",prompt:m`$x=-6$ のとき、$(-x)^2$ と $-x^2$ の値をそれぞれ求めなさい。`,
        hint:"指数はどのまとまりに付いていますか。",
        title:"括弧の中と外",
        reason:m`$(-x)^2$ は $-x=6$ を二乗して $36$。$-x^2$ は $x^2=36$ に負号を付けるので $-36$ です。`,
        answer:m`$(-x)^2=36$、$-x^2=-36$。`,
      },
    },
  },
  {
    "座標を横、縦の順に読む":{
      ids:routine("jr-functions-check",1,"jr-coordinates-read"),useLessonRepair:true,
    },
    "座標の符号から向きを読む":{
      id:"jr-functions-check-guided-1-v1",
      text:m`原点から横には正なら右、負なら左へ進みます。縦には正なら上、負なら下です。例えば $(-1,3)$ なら左に $1$、上に $3$ 進みます。`,
      alternate:{
        kind:"paper",prompt:m`原点から $R(3,-5)$ まで、横と縦の向きと距離は？`,
        hint:"横と縦のどちらが負の向きですか。",
        steps:[{title:"向きは符号、距離は絶対値",drawing:{kind:"coordinates",task:{tex:"R",x:3,y:-5}},
          text:m`横は正なので右に $3$、縦は負なので下に $5$ 進みます。` }],
        answer:m`右に $3$、下に $5$。`,
      },
    },
  },
  {
    "合計を個数で割る":{
      ids:routine("jr-data-check",1,"jr-averages-mean"),useLessonRepair:true,
    },
    "記録を直した後の平均値":{
      id:"jr-data-check-guided-1-v1",
      text:m`記録が $5$ 個あり、平均値が $7$ です。一つの記録を $10$ から $5$ に直すと、合計は $5$ 減ります。平均値は $5\div5=1$ 下がって $6$ です。`,
      alternate:{
        kind:"paper",prompt:m`$9,2,14,3$ の平均値は $7$ です。$14$ を $6$ に直した後の平均値を求めなさい。`,
        hint:"合計の変化を、何個の記録で分けますか。",
        title:"減った分を分ける",
        reason:m`合計は $14-6=8$ 減ります。記録は $4$ 個なので、平均値は $8\div4=2$ 下がって $5$ です。`,
        answer:m`$5$。`,
      },
    },
  },
  {
    "中央値を計算する":{
      ids:[
        "jr-data-check-jr-averages-median-2-v1","jr-data-check-jr-averages-median-3-v1",
        "jr-data-check-jr-averages-median-5-v1","jr-data-check-jr-averages-median-7-v1","jr-data-check-ready-2-v1",
      ],useLessonRepair:true,
    },
    "一つの値の変更が平均と中央値に及ぼす影響を比べる":{
      ids:["jr-data-check-jr-averages-median-4-v1","jr-data-check-jr-averages-median-6-v1"],useLessonRepair:true,
    },
    "並べ直した後の中央の二つ":{
      id:"jr-data-check-guided-2-v1",
      text:m`$1,3,7,9$ の $1$ を $6$ に直すと、小さい順に $3,6,7,9$。中央の二つが $3,7$ から $6,7$ に替わるので、新しい中央値は $(6+7)\div2=6.5$ です。`,
      alternate:{
        kind:"paper",prompt:m`$9,2,14,3$ の $14$ を $6$ に直した後の中央値を求めなさい。`,
        hint:"直した値を小さい順に並べると、何番目に入りますか。",
        title:"小さい順に並べ直す",
        reason:m`$6$ は $3$ と $9$ の間に入るので、小さい順に $2,3,6,9$。中央は $3$ と $6$ で、中央値は $(3+6)\div2=4.5$ です。`,
        answer:m`$4.5$。`,
      },
    },
  },
{
    "目が境界のどちら側か判定する":{
      ids:["ma-probability-check-ready-1-v1",
        "ma-probability-check-ma-events-die-event-2-v1","ma-probability-check-ma-events-die-event-3-v1",
        "ma-probability-check-ma-events-die-event-7-v1","ma-probability-check-ma-events-die-event-8-v1"],
      useLessonRepair:true,
    },
    "二つの条件をともに満たす目を残す":{
      id:"ma-probability-check-guided-1-v1",
      text:m`さいころの目が $4$ 以下で奇数なら、$1,2,3,4$ を残してから、奇数の $1,3$ に絞ります。`,
      alternate:{
        kind:"paper",prompt:m`さいころを $1$ 回投げます。$3$ より大きく、偶数でもある目をすべて書きなさい。`,
        hint:m`$3$ より大きい目の中に、偶数はいくつありますか。`,
        title:"二つの条件を順に使う",
        reason:m`$3$ より大きい目は $4,5,6$。このうち偶数は $4,6$ です。`,
        answer:m`$4,6$。`,
      },
    },
  },
  {
    "少なくとも指定回数を満たす結果の不足を調べる":{
      id:"ma-probability-check-ma-events-coin-event-2-v1", useLessonRepair:true,
      alternate:coinAlternates["ma-probability-check-ma-events-coin-event-2-v1"],
    },
    "ちょうど指定回数になる結果の過不足を調べる":{
      id:"ma-probability-check-ma-events-coin-event-7-v1", useLessonRepair:true,
      alternate:coinAlternates["ma-probability-check-ma-events-coin-event-7-v1"],
    },
    "表の回数をもとに結果を列挙する":{
      ids:["ma-probability-check-ma-events-coin-event-3-v1","ma-probability-check-ma-events-coin-event-8-v1"],
      useLessonRepair:true,
    },
    "決まった位置を固定して残りの表を数える":{
      id:"ma-probability-check-guided-2-v1",
      text:m`硬貨を $3$ 回投げ、最後が裏で表がちょうど $2$ 回なら、初めの $2$ 回を両方表にします。結果は表表裏だけです。`,
      alternate:{
        kind:"paper",prompt:m`硬貨を $3$ 回投げます。$2$ 回目が裏で、表がちょうど $1$ 回出る結果をすべて書きなさい。`,
        hint:m`真ん中に裏を置き、表を置ける位置を探します。`,
        title:"表を置けるのはどこ？",
        reason:m`真ん中は裏なので、表を $1$ 回だけ置く場所は最初か最後です。結果は表裏裏、裏裏表です。`,
        answer:"表裏裏、裏裏表。",
      },
    },
  },
);
