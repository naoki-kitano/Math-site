import {coinDecision,coinSimulation,coinThreshold,upperCoinExample} from "./coin-simulation";
import {sameBox} from "../lib/box-samples";
import type {FormulaLesson} from './formula-correspondence';
import {affineRecords} from "../lib/data-motion";
const m=String.raw;
const {tosses}=coinSimulation;
const {observed,trials}=upperCoinExample;
const upperDecision=coinDecision(upperCoinExample);
export const math1DataCorrespondence:Record<string,FormulaLesson>={
 'm1-correlation-causality':{title:'気温ごとに同じ点を見る',goal:'',check:'',steps:[
  {label:'全体の傾向',text:m`架空の $6$ 日間の記録です。一点が一日を表します。全体では、アイスがよく売れた日ほどプールの来場者も多く見えます。`,formulas:[],diagram:{kind:'m1-data-weather',stage:0,animated:false}},
  {label:'気温で分ける',text:m`涼しい日だけを見ると、販売数が $1$ 個でも $3$ 個でも来場者は $2$ 人です。暑い日でも、販売数とともに来場者が増える傾向は見えません。`,formulas:[],diagram:{kind:'m1-data-weather',stage:1,animated:false}},
  {label:'別の説明',text:m`暑さが両方を増やした可能性があります。この記録だけで「アイスを売ると来場者が増える」とは言えません。`,formulas:[],diagram:{kind:'m1-data-weather',stage:2,animated:false}},
 ]},
 'm1-histogram':{
  title:'階級の人数と相対度数',goal:'階級に入る個数を数えます。',check:'各階級は下端を含み、上端を含みません。',
  steps:[
   {label:'元の記録',text:m`$12$ 人の所要時間から、$5$ 分以上 $10$ 分未満の人を調べます。同じ値も別の人の記録です。`,formulas:[],diagram:{kind:'m1-data-frequency',stage:0}},
   {label:'範囲で選ぶ',text:m`$5\le x<10$ に入るのは、二つの $5$ と一つの $8$。$10$ は次の階級に入ります。`,formulas:[],diagram:{kind:'m1-data-frequency',stage:1}},
   {label:'個数と割合',text:m`$5$ 分以上 $10$ 分未満は $3$ 人。この柱の高さを全体の $12$ 人で割ると、相対度数です。`,formulas:[],diagram:{kind:'m1-data-frequency',stage:2}}
  ]
 },
 'm1-boxplot':{
  title:'四分位数から箱ひげ図へ',goal:'四分位数から箱ひげ図を作ります。',check:'',
  steps:[
   {label:'小さい順',text:m`記録 $8$、$1$、$5$、$2$、$7$、$4$、$9$ を小さい順に並べます。`,formulas:[],diagram:{kind:'m1-data-quartiles',stage:0}},
   {label:'全体の中央',text:m`第 $4$ 番目の $5$ が中央値 $Q_2$ です。データが奇数個なので、中央値を除いて上下に分けます。`,formulas:[],diagram:{kind:'m1-data-quartiles',stage:1}},
   {label:'下半分の中央',text:m`第一四分位数 $Q_1$ は下半分の中央値です。下の三つの中央は $2$。`,formulas:[],diagram:{kind:'m1-data-quartiles',stage:2}},
   {label:'上半分の中央',text:m`第三四分位数 $Q_3$ は上半分の中央値です。上の三つの中央は $8$。`,formulas:[],diagram:{kind:'m1-data-quartiles',stage:3}},
   {label:'数直線の位置にする',text:m`$Q_1=2$ から $Q_3=8$ までが箱、$Q_2=5$ が中の線です。ひげは最小値 $1$ と最大値 $9$ まで伸ばします。`,formulas:[],diagram:{kind:'m1-data-quartiles',stage:4}}
  ]
 },
 'm1-data-variance':{
  title:'偏差の二乗を平均する',goal:'偏差と分散の意味を確かめます。',check:'',
  steps:[
   {label:'平均を基準にする',text:m`データは $2,4,4,6$。平均を $\bar x$ と書き、各記録のずれを測る基準にします。`,formulas:[],diagram:{kind:'m1-data-variance',stage:0}},
   {label:'各値から平均を引く',text:'各値から平均を引いた差が偏差です。そのまま足すと正負が打ち消し合います。',formulas:[],diagram:{kind:'m1-data-variance',stage:1}},
   {label:'ずれを二乗する',text:'二乗すると正負のずれをともに非負の量として数えられ、平均から離れるほど大きくなります。',formulas:[],diagram:{kind:'m1-data-variance',stage:2}},
   {label:'二乗した四つを平均する',text:m`分散 $s^2$ は偏差の二乗の平均です。右の列の合計を、記録の個数 $4$ で割ります。`,formulas:[],diagram:{kind:'m1-data-variance',stage:3}}
  ]
 },
 'm1-variance-calculation':{
  title:'二乗と平均の順序を分ける',goal:'二つの平均の違いから分散を求めます。',check:m`$x_i$ は各記録、$\bar x$ はその平均、$s^2$ は分散です。`,
  steps:[
   {label:'二乗してから平均',text:m`データ $1,2,4,5$ の分散を求めます。各値を二乗してから平均した量を、$\overline{x^2}$ と書きます。`,formulas:[],diagram:{kind:'m1-data-moments',stage:0}},
   {label:'平均してから二乗',text:m`$(\bar x)^2$ は先に平均 $3$ を求め、その一つの数を二乗した量です。操作の順序が違います。`,formulas:[],diagram:{kind:'m1-data-moments',stage:1}},
   {label:'二つの量の差',text:'二乗の平均から平均の二乗を引くと分散です。',formulas:[],diagram:{kind:'m1-data-moments',stage:2}},
   {label:'偏差の二乗を展開',text:'分散の定義にある偏差の二乗を、三つの項へ展開します。',formulas:[m`(x_i-\bar x)^2`,m`=x_i^2-2\bar x x_i+(\bar x)^2`]},
   {label:'各項を平均する',text:m`$x_i$ の平均は $\bar x$。同じ定数 $\bar x$ を使っているので、後ろの二項の平均は次のようになります。`,formulas:[m`-2\bar x\cdot\bar x+(\bar x)^2`,m`=-(\bar x)^2`]},
   {label:'定義と同じ量',text:'最初の項の平均は二乗の平均です。三項の平均を合わせると、もとの分散の定義と同じ量になります。',formulas:[m`s^2=\overline{x^2}-(\bar x)^2`]}
  ]
 },
 'm1-data-transformation':{
  title:'平均との差はどう変わる？',goal:'平均と散らばりの変化を比べます。',check:'',
  steps:[
   {label:'元の位置',text:m`記録 $${affineRecords.join(",")}$ の平均は $3$。各点から平均までの線が長いほど、偏差の絶対値は大きくなります。`,formulas:[],diagram:{kind:'m1-data-affine',stage:0}},
   {label:'同じだけ足す',text:m`元の記録 $${affineRecords.join(",")}$ にそれぞれ $4$ を足します。各点も平均も右へ $4$ 動くので、偏差は変わりません。`,formulas:[],diagram:{kind:'m1-data-affine',stage:1,animated:true}},
   {label:'倍率を変える',text:m`元の記録 $${affineRecords.join(",")}$ を $-2$ 倍します。平均も $-2$ 倍。偏差の向きが反転し、平均からの距離は $2$ 倍です。`,formulas:[],diagram:{kind:'m1-data-affine',stage:2,animated:true}},
   {label:'同じ値にする',text:m`$y=0x+6$ なら、元の値によらず記録も平均も $6$。偏差が全て $0$ なので、分散も標準偏差も $0$ です。`,formulas:[],diagram:{kind:'m1-data-affine',stage:3,animated:true}},
   {label:'変換の項を対応させる',text:m`元の各値を $x_i$、変換後を $y_i=ax_i+b$ とすると、平均は $\bar y=a\bar x+b$。各値と平均から同じ $b$ が消えます。`,formulas:[m`y_i-\bar y`,m`=(ax_i+b)-(a\bar x+b)`,m`=a(x_i-\bar x)`]},
   {label:'二乗と距離の倍率',text:m`元と変換後の標準偏差を $s_x,s_y$ とします。偏差を二乗して平均すれば分散、さらに非負の平方根を取れば標準偏差です。`,formulas:[m`s_y^2=a^2s_x^2`,m`s_y=|a|s_x`]}
  ]
 },
 'm1-correlation-coefficient':{
  title:'偏差の積と相関係数',goal:'',check:'',
  steps:[
   {label:'平均からの向き',text:m`同じ人の $x,y$ から、それぞれの平均を引きます。二つの偏差が同符号なら積は正、異符号なら負。どちらかが $0$ なら積も $0$ です。`,formulas:[],diagram:{kind:'m1-data-correlation',stage:0}},
   {label:'共分散から相関係数へ',text:m`同じ人の偏差の積を全員で平均した値が共分散 $s_{xy}$ です。標準偏差 $s_x,s_y$ がともに正なら、その積で割って相関係数 $r$ を求めます。`,formulas:[m`r=\frac{s_{xy}}{s_xs_y}`]},
   {label:'和を使って計算する',text:m`$n$ 組の偏差の積の和は $ns_{xy}$、偏差の二乗和は $ns_x^2$ と $ns_y^2$。和のまま計算しても、分子と分母の $n$ が消えます。`,formulas:[m`r=\frac{ns_{xy}}{\sqrt{ns_x^2\cdot ns_y^2}}`,m`=\frac{s_{xy}}{s_xs_y}`]},
   {label:'値の意味',text:m`$r$ が正なら右上がり、負なら右下がりの傾向があります。$|r|$ が大きいほど直線的な関係が強く、$r=0$ でも曲線的な関係はあり得ます。`,formulas:[m`-1\le r\le1`]}
 ]
 },
 'm1-distribution-comparison':{
  title:'箱ひげ図で平均は分かる？',goal:'箱ひげ図に残る情報を確かめます。',check:'',
  steps:[
   {label:'一つの記録だけ変える',text:m`$${sameBox.rank}$ 番目を $${sameBox.from}$ から $${sameBox.to}$ に変えても、全体と上下の組の中央値は変わりません。`,condition:'個数が奇数なら、中央の値を除いて上下に分けます。',formulas:[],diagram:{kind:'m1-data-box-limits',stage:0}},
   {label:'合計は変わる',text:m`合計は $${sameBox.change}$ ${sameBox.increases?"増え":"減り"}、個数は $${sameBox.count}$ のまま。平均は $${sameBox.meanChange}$ ${sameBox.increases?"上":"下"}がります。`,formulas:[],diagram:{kind:'m1-data-box-limits',stage:1}},
   {label:'図から決まる量を読む',text:'最小値、三つの四分位数、最大値が同じなら、箱ひげ図は同じです。平均は一つに決まりません。',condition:'ひげの端は最小値と最大値です。',formulas:[],diagram:{kind:'m1-data-box-limits',stage:2}}
  ]
 },
 'm1-hypothesis-thinking':{
  title:'表が出やすいと言えるか',goal:'仮定の下での珍しさを調べます。',check:m`各回は独立、表の確率は $\frac12$ と仮定。表が多い側の割合が $${coinThreshold}\%$ 以下なら仮定を疑うと先に決めます。`,
  steps:[
   {label:'仮定の下で繰り返す',text:m`コインを $${tosses}$ 回投げて表が $${observed}$ 回。$${tosses}$ 回を $1$ 組とし、計算機で $${trials}$ 組を試します。`,formulas:[],diagram:{kind:'m1-data-tail',stage:0}},
   {label:'観測以上を数える',text:m`表が出たのは $${observed}$ 回。表が多い側を調べるので、$${tosses}$ 回の組も数えます。`,formulas:[],diagram:{kind:'m1-data-tail',stage:1,animated:true}},
   {label:'全試行に占める割合',text:m`表が $${observed}$ 回以上の組数を全 $${trials}$ 組で割り、仮定の下での確率を推定します。`,formulas:[],diagram:{kind:'m1-data-tail',stage:2}},
   {label:'事前の基準で判断する',text:upperDecision.conclusion,formulas:[upperDecision.comparison]},
   {label:'結論の意味',text:m`推定したのは、公平なコインで表が $${observed}$ 回以上出る確率です。この割合から、コインが公平である確率は分かりません。`,formulas:[]}
  ]
 },
};
