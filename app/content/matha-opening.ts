import {openingCase,type ChapterOpening} from "./chapter-opening";

const m=String.raw;
const team=m`午前の係に $3$ 人、午後の係に $5$ 人いて、兼任はいません。`;
const trip=m`目的地への直通バスは $6$ 路線、直通の電車は $5$ 路線あります。`;
const die=m`さいころを $1$ 回投げます。`;
const coin=m`硬貨を $3$ 回投げます。`;
const angleConstruction=(angle:number)=>[
  {kind:"bisector",task:{mode:"angle",angle,proof:false}},
  {kind:"bisector",task:{mode:"angle",angle,proof:true}},
] as const;
const tools="目盛りのない定規とコンパスを使い、円弧を残して理由も示しなさい。";

export const countingOpening=[
  openingCase("ma-sum-product-sum","全員の中から一人",
    [team+m`全体の代表を $1$ 人選びます。選び方は何通りですか。`,
     m`午前の係から選ぶ場合と午後の係から選ぶ場合に重なりはありません。足して $3+5=8$ 通りです。`],
    [trip+m`どれか $1$ 路線を選ぶ方法は何通りですか。理由も答えなさい。`,
     "一つの行き方に、バスと電車の両方を使いますか。",
     m`バスだけか電車だけで、同じ行き方を二度数えることはありません。$6+5=11$ 通りです。`]),
  openingCase("ma-sum-product-product","各組から一人ずつ",
    [team+m`各係から $1$ 人ずつ選ぶと、何通りですか。`,
     m`午前の誰を選んでも、午後の候補は $5$ 人ずつです。$5$ 通りの組が $3$ 人分あるので、$3\times5=15$ 通りです。`],
    [m`行きはバス $6$ 路線から、帰りは電車 $5$ 路線から $1$ 路線ずつ選びます。どの組も使えます。何通りですか。理由も答えなさい。`,
     "行きの路線を一つ決めると、帰りは何通りですか。",
     m`行きの $6$ 通りのどれにも、帰りの $5$ 通りを組み合わせられます。$6\times5=30$ 通りです。`]),
] as const;

export const mathAOpening:Record<string,ChapterOpening>={
 probability:[
  openingCase("ma-events-die-event","両方の条件に合う目",
    [die+m`$3$ 以上で奇数の目をすべて書きなさい。`,
     m`$3$ 以上には $3$ も入るので候補は $3,4,5,6$。この中の奇数は $3,5$ です。`],
    [die+m`$5$ 未満で偶数の目をすべて書きなさい。`,
     m`まず $5$ 未満の目を並べます。`,
     m`$5$ 未満の目 $1,2,3,4$ のうち、偶数は $2,4$ です。`]),
  openingCase("ma-events-coin-event","決まった位置を固定する",
    [coin+m`最初が裏で、表が少なくとも $1$ 回出る並びをすべて書きなさい。`,
     m`最初が裏の四通りから、表が出ない裏裏裏を除きます。残るのは裏表表、裏表裏、裏裏表です。`],
    [coin+m`最後が表で、表がちょうど $2$ 回出る結果を順にすべて書きなさい。`,
     m`最後が表なら、初めの $2$ 回で表は何回必要ですか。`,
     m`初めの $2$ 回に表が $1$ 回必要です。表裏と裏表に最後の表を付けると、表裏表、裏表表の $2$ 通りです。`],
    {sample:{kind:"event-comparison",task:{mode:"first-tail"}}}),
 ],
 plane:[
  openingCase("ma-figure-angles-triangle-angle","三つの角を一列に並べる",
    [m`三角形 $ABC$ で $\angle A=46^\circ$、$\angle B=59^\circ$。$\angle C$ と理由を答えなさい。`,
     m`$C$ を通る $AB$ の平行線を引くと、錯角が等しいので三つの角が一直線に並びます。$\angle C=180^\circ-46^\circ-59^\circ=75^\circ$ です。`],
    [m`三角形 $ABC$ で $\angle A=52^\circ$、$\angle B=63^\circ$。$\angle C$ と理由を答えなさい。`,
     "三つの内角を合わせると何度ですか。",
     m`三角形の内角の和は $180^\circ$ です。$\angle C=180^\circ-52^\circ-63^\circ=65^\circ$ です。`],{
      sample:{kind:"corner",task:{a:46,b:59,cross:false}},guided:{kind:"corner",task:{a:52,b:63,cross:false}},
    }),
  openingCase("ma-figure-angles-crossing-angles","向かい合う角と隣り合う角",
    [m`三角形 $ABC$ の辺 $AC,BC$ を $C$ の先に延ばし、それぞれ $D,E$ を取ります。$\angle ACB=75^\circ$ のとき、$\angle DCE$ と $\angle BCD$ は何度ですか。`,
     m`対頂角なので $\angle DCE=75^\circ$。$A,C,D$ は一直線上にあるので $\angle BCD=180^\circ-75^\circ=105^\circ$ です。`],
    [m`$A,C,D$ と $B,C,E$ はそれぞれこの順に一直線上にあります。$\angle ACB=65^\circ$ のとき、$\angle BCD$ と $\angle DCE$ を理由とともに求めなさい。`,
     m`$\angle ACB$ と辺を共有する角はどちらですか。`,
     m`$CA$ と $CD$ は反対向きなので、$\angle BCD=180^\circ-65^\circ=115^\circ$。対頂角より $\angle DCE=65^\circ$ です。`],{
      sample:{kind:"corner",task:{a:46,b:59,cross:true}},guided:{kind:"corner",task:{a:52,b:63,cross:true}},
    }),
 ],
 construction:[
  openingCase("ma-construction-bisectors-construct-segment","両端から同じ距離にある二点",
    [m`線分 $AB$ の垂直二等分線を作図しなさい。`+tools,
     m`両端を中心に、半径 $AB$ の円弧を描きます。交点 $P,Q$ はどちらも $A,B$ から等距離なので、直線 $PQ$ が垂直二等分線です。`],
    [m`線分 $AB$ の両端を中心に、半径を $AB$ の半分にすると円は一点で接します。半径を変えて垂直二等分線を作図しなさい。`+tools,
     m`交点を二つ作るには、同じ半径をどこまで広げますか。`,
     m`半径を $AB$ の半分より大きくそろえ、両端から円弧を描きます。交点 $P,Q$ はともに両端から等距離なので、直線 $PQ$ が答えです。`],{
      sample:{kind:"bisector",task:{mode:"segment"}},guided:{kind:"bisector",task:{mode:"expand"}},
    }),
  openingCase("ma-construction-bisectors-construct-angle","頂点も等距離の一点",
    [m`鋭角 $\angle AOB$ の二等分線を作図しなさい。`+tools,
     m`$O$ を中心とする円で辺上に $P,Q$ を取ります。$P,Q$ を中心に半径 $OP$ の円弧を描き、$O$ 以外の交点 $R$ へ半直線 $OR$ を引きます。`,
     m`$OP=OQ$、$PR=QR$、$OR$ は共通です。三辺が等しく $\triangle OPR\equiv\triangle OQR$。$OR$ で折ると二つの角が重なります。`],
    [m`鈍角 $\angle AOB$ の二等分線を作図しなさい。`+tools,
     m`辺上に $OP=OQ$ となる $P,Q$ を取ると、すでに一つ、$P,Q$ から等距離の点があります。`,
     m`$O$ を中心とする円と両辺の交点を $P,Q$ とします。そこから半径 $OP$ の円弧を描き、$O$ でない交点 $R$ へ半直線 $OR$ を引きます。`,
     m`$OP=OQ$、$PR=QR$、$OR$ は共通です。三辺が等しく $\triangle OPR\equiv\triangle OQR$。$OR$ で折ると二つの角が重なります。`],{
      sample:angleConstruction(70),guided:angleConstruction(110),
    }),
 ],
 integers:[
  openingCase("ma-divisors-primes-positive-divisors","同じ数が対になるとき",
    [m`$49$ の正の約数をすべて求めなさい。`,
     m`両方の因数が $7$ を超えると、積が $49$ を超えます。$7$ まで調べて $49=1\times49=7\times7$。重なりを除くと $1,7,49$ です。`],
    [m`$64$ の正の約数をすべて求めなさい。`,
     m`小さい方の因数を $\sqrt{64}$ まで試すと、相手はどう決まりますか。`,
     m`$64=1\times64=2\times32=4\times16=8\times8$。$8$ の重なりを除くと、$1,2,4,8,16,32,64$ です。`]),
  openingCase("ma-divisors-primes-prime-judgment","割ってみるのはどこまで？",
    [m`$47$ は素数ですか。理由も答えなさい。`,
     m`合成数なら $\sqrt{47}$ 以下の素因数があります。$\sqrt{47}<7$ です。$2,3,5$ のどれでも割り切れないので $47$ は素数です。`],
    [m`$77$ は素数ですか。理由も答えなさい。`,
     m`$2,3,5$ の次の素数も試す必要がありますか。`,
     m`$7^2=49<77$ なので $7$ も試します。$77=7\times11$ と分けられるので素数ではありません。`]),
 ],
};
