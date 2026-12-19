import {m,w,skill,dataTopic,addDataCases,appendData,regroupData,sum,frac,staged} from "./math1-data-authoring";
import {pairedRecords} from "../lib/paired-records";
import type {Worked} from "./math1-topic";
export type Pair=[number,number];
export const scatterData:Pair[]=[[1,2],[2,1],[3,3],[4,3],[5,5]];
const pointList=(pairs:Pair[])=>pairs.map(([x,y])=>`(${x},${y})`).join(",");
const curvePairs:Pair[]=[[-1,1],[0,0],[1,1]];
function points(pairs:Pair[]):Worked{return w(m`各対象の測定値の組 $(x,y)$ は $${pointList(pairs)}$ です。散布図に表しなさい。`,m`$${pointList(pairs)}$ に一つずつ点を打ちます。`,"一つの対象の二つの値を、一つの点に対応させます。",m`最初の点は横 $${pairs[0][0]}$、縦 $${pairs[0][1]}$。$x$ と $y$ を別々に並べ替えると、元の対応が崩れます。`);}
const pairing=skill("paired-points","一組を一つの点にする","散布図は一つの対象から得た二つの値の対応を保って描きます。",points(scatterData),[
 points([[1,3],[2,1],[3,2]]),
 w("三人の記録は $(0,1),(1,3),(2,2)$ です。二列を別々に小さい順にして、$(0,1),(1,2),(2,3)$ としました。このまま散布図にできますか。元の三点を打ちなさい。",
   "できません。元の点は $(0,1),(1,3),(2,2)$ です。",
   "$x=1$ の人の $y$ を、並べ替えの前後で比べます。",
   "$x=1$ の人の値が $3$ から $2$ に変わっています。記録を並べ替えるときは、同じ人の二つの値を組のまま動かします。"),
 points([[1,4],[2,2],[3,1]]),points([[2,1],[3,3],[4,2]]),
 points([[1,1],[2,3],[4,2]]),points([[0,3],[2,2],[3,0]]),
]);
function trend(description:string,answer:string,reason:string):Worked{return w("散布図では"+description+"。二つの変量の関係をどのように表しますか。",answer,"一点ではなく、点の集まり全体の傾きを見ます。",reason);}
const directions=skill("scatter-direction","点の集まりの向きを読む","右上がりなら正の相関、右下がりなら負の相関が見られます。点を結ぶ折れ線ではなく、集まりの傾向を見ます。",trend("横の値が大きい対象ほど、縦の値もおおむね大きくなっています","正の相関が見られます。","全ての点が完全な直線上でなくても、右上がりの傾向があれば正の相関と表します。"),[
 trend("点が右上がりの直線の近くに集まっています","正の相関が見られます。","横の値の増加に伴い、縦の値も大きくなる傾向です。"),
 trend("点が右下がりの直線の近くに集まっています","負の相関が見られます。","横の値が大きい対象では、縦の値が小さくなる傾向です。"),
 trend("少しばらつきはありますが、右上がりの帯に集まっています","正の相関が見られます。","全ての隣り合う点で増加する必要はなく、全体としての右上がりを読みます。"),
 trend("少しばらつきはありますが、右下がりの帯に集まっています","負の相関が見られます。","全体としての右下がりを読みます。ばらつきがあっても負の相関と表せます。"),
 trend("左下と右上に多くの点があり、全体が右上がりです","正の相関が見られます。","横の値と縦の値が同じ方向に大きくなる傾向です。"),
 trend("左上と右下に多くの点があり、全体が右下がりです","負の相関が見られます。","横の値と縦の値が反対方向に変わる傾向です。")
]);
pairing.example={title:"一人分を一点にする",prompt:m`五人の記録 $(x,y)$ は $${pointList(scatterData)}$ です。散布図に表しなさい。`,steps:[
  {title:"",text:m`一人目は $x=1$ と $y=2$ の交点です。次も同じ人の二つの値で一点を決めます。`,drawing:{kind:"paired-values",task:{mode:"plot",pairs:scatterData}}},
]};
directions.example={title:"全体の傾向を読む",prompt:m`記録 $${pointList(scatterData)}$ のうち、初めの二点は右下がりです。全体ではどのような相関が見られますか。`,steps:[
  {title:"",text:m`左の二点の $y$ は順に $2,1$、右は $3,5$。一部で下がっても、全体は右上がりなので正の相関です。`,drawing:{kind:"paired-values",task:{mode:"trend",pairs:scatterData}}},
]};
export const scatterplots=dataTopic("m1-scatterplot","散布図と相関","一人分の二つの記録を一点にして、点の並びを読もう。",["学習時間と得点の関係を見るなら、一人の時間を横、同じ人の得点を縦にとります。人が違うと、その点は誰の記録も表しません。","散布図で右上がりに点が集まれば、一方が大きいほど他方も大きい傾向があります。その傾向から離れた点も探します。"],"横と縦の組を保ち、点の集まりとして関係を読みます。",[pairing,directions]);

export const correlationCases:Pair[][]=[
 [[1,5],[2,2],[4,4],[5,1]], [[-1,1],[0,-1],[1,0]], [[1,2],[2,4],[3,6]],
 [[1,6],[2,4],[3,2]], [[1,2],[2,4],[4,4],[5,2]], [[0,2],[1,1],[3,5],[4,4]],
];
export function correlationParts(pairs:Pair[]){
 const n=pairs.length,sx=sum(pairs.map(p=>p[0])),sy=sum(pairs.map(p=>p[1]));
 const dx=pairs.map(p=>n*p[0]-sx),dy=pairs.map(p=>n*p[1]-sy);
 const xx=sum(dx.map(x=>x*x)),yy=sum(dy.map(y=>y*y)),xy=sum(dx.map((x,i)=>x*dy[i]));
 return {n,sx,sy,dx,dy,xx,yy,xy};
}
function correlation(pairs:Pair[], withTable=false):Worked{
 const {n,sx,sy,dx,dy,xx,yy,xy}=correlationParts(pairs),product=xx*yy;
 const productSum=!withTable
  ? "偏差の組は "+dx.map((x,i)=>m`$(${frac(x,n)},${frac(dy[i],n)})$`).join("、")+"。積の和は"
  : m`平均を引き、同じ組の偏差を掛けます。積の和は`;
 const factor=(x:number)=>x<0||x%n!==0?`(${frac(x,n)})`:frac(x,n);
 const products=dx.map((x,i)=>m`${factor(x)}\cdot${factor(dy[i])}`).join("+");
 const squares=(v:number[])=>v.map(x=>`${factor(x)}^2`).join("+");
 const r=xy===0?"0":Number.isInteger(Math.sqrt(product))?frac(xy,Math.sqrt(product)):m`\frac{${xy}}{\sqrt{${product}}}`;
 const steps=[
  {title:'それぞれの平均',text:m`$\bar x=${frac(sx,n)}$、$\bar y=${frac(sy,n)}$。この二つを基準にします。`},
  {title:'同じ組の偏差を掛ける',text:m`${productSum} $${products}=${frac(xy,n*n)}$。`},
  {title:'偏差の二乗和',text:m`$x$ は $${squares(dx)}=${frac(xx,n*n)}$。$y$ は $${squares(dy)}=${frac(yy,n*n)}$。`},
  {title:'相関係数',text:m`両方の二乗和が正なので、$r=\frac{${frac(xy,n*n)}}{\sqrt{${frac(xx,n*n)}\cdot${frac(yy,n*n)}}}=${r}$。`}
 ];
 return staged(w(m`対応する組 $(x,y)$ が ${pairs.map(p=>`$(${p[0]},${p[1]})$`).join('、')} です。相関係数を求めなさい。`,m`$r=${r}$。`,"同じ対象の偏差同士を掛けます。",steps.map(s=>s.text).join('\n')),steps);
}
const changeOnePair=staged(w(
 "三組 $(1,2),(2,4),(3,6)$ の相関係数を求めなさい。最後の組だけ $(3,0)$ に直すと、その組の偏差の積の符号はどう変わりますか。",
 "$r=1$。最後の組の偏差の積は正から負に変わります。",
 "最後の組を直すと、どちらの平均が変わりますか。",
 "修正前の平均は $(2,4)$。三点は右上がりの直線 $y=2x$ 上にあるので $r=1$。最後の組の偏差の積は $1\\cdot2=2$。修正後の平均は $(2,2)$ なので $1\\cdot(-2)=-2$ です。"),
 [
  {title:"元の相関",text:"三点は右上がりの直線 $y=2x$ 上にあるので、相関係数は $1$ です。"},
  {title:"変わる前",text:"平均は $(2,4)$ です。最後の組の偏差の積は $(3-2)(6-4)=2$ です。"},
  {title:"平均を求め直す",text:"横の平均はそのままで、縦の平均は $2$ に下がります。最後の組の偏差の積は $(3-2)(0-2)=-2$。正から負に変わります。"},
 ]);
const coefficients=skill("correlation-calculation","同じ組の偏差を掛ける",m`同じ組の偏差の積を全組について平均した値を $s_{xy}$ と書くと、相関係数は $r=\frac{s_{xy}}{s_xs_y}$。$s_x,s_y$ はそれぞれの標準偏差で、両方が正のときだけ定義します。分子と分母を同じ個数倍すると、「偏差の積の和」を「二つの偏差の二乗和の積の平方根」で割っても同じ値になります。`,correlation(pairedRecords,true),correlationCases.map((pairs,i)=>i===2?changeOnePair:correlation(pairs)));
function applicability(sx:number,sy:number):Worked{return w(m`二つの変量の標準偏差は $s_x=${sx},s_y=${sy}$ です。相関係数は定義できますか。理由も述べなさい。`,sx*sy===0?"定義できません。分母が$0$になります。":"定義できます。両方の標準偏差が正です。","公式の分母を確かめます。",m`分母は $s_xs_y=${sx*sy}$。${sx*sy===0?`$0$ で割れないので、相関係数を $0$ と置くこともできません。`:"正なので相関係数を定義できます。数値を計算するには偏差の積の情報も必要です。"}`);}
// In a short judgement, give the decisive comparison and the conclusion together.
function judgement(sample:Worked,title:string,text:string){
 return staged(sample,[{title,text}]);
}
const defined=skill("correlation-domain","定義できる条件",m`片方が全て同じ値なら、その標準偏差は $0$。相関係数は分母が $0$ となり、定義できません。「相関係数が$0$」とは違います。`,judgement(applicability(0,2),"分母を確かめる",m`$s_xs_y=0\cdot2=0$ で割れないため、相関係数は定義できません。$r=0$ とは違います。`),[applicability(2,0),applicability(3,2),applicability(0,0),applicability(1,4),applicability(0,5),applicability(2,3)]);
const interpretation=skill("correlation-strength","符号と直線的な強さ",m`$-1\le r\le1$。符号が傾向の向き、$|r|$ が直線的な関係の強さを表します。`,judgement(w(m`$A$ の相関係数は $-0.9$、$B$ は $0.4$。直線的な関係が強いのはどちらですか。`,m`$A$。負でも絶対値が大きいからです。`,"符号ではなく絶対値を比べます。",m`$|-0.9|=0.9>0.4$。$A$ は強い右下がり、$B$ はそれより弱い右上がりです。`),"強さは絶対値で比べる",m`$|-0.9|=0.9>0.4$ なので、直線的な関係は $A$ の方が強く、向きは右下がりです。`),[
 w(m`相関係数 $0.8$ と $-0.3$ では、直線的な関係が強いのはどちらですか。`,m`$0.8$ の方。`,"絶対値を比べます。",m`$|0.8|=0.8>|-0.3|=0.3$。正負では強さを決めません。`),
 w(m`相関係数 $-0.7$ と $0.7$ の直線的な関係の強さと向きを比べなさい。`,"強さは同じで、向きは反対です。","強さには絶対値、向きには符号を使います。",m`絶対値はどちらも $0.7$。前者は右下がり、後者は右上がりの傾向です。`),
 w(m`相関係数 $-0.95$ と $0.6$ では、直線的な関係が強いのはどちらですか。`,m`$-0.95$ の方。`,"負の数であっても絶対値を見ます。",m`$0.95>0.6$ なので、右下がりの関係の方が直線的には強いです。`),
 w(m`相関係数 $-0.2$ と $-0.8$ の直線的な関係の強さを比べなさい。`,m`$-0.8$ の方が強い。`,"負の数の大小ではなく、$0$からの距離を比べます。",m`$|-0.8|=0.8>|-0.2|=0.2$。両方とも右下がりですが、強さは異なります。`),
 w(m`相関係数 $0.5$ と $-0.9$ ではどちらの直線的な関係が強いですか。`,m`$-0.9$ の方。`,"二つの絶対値を比べます。",m`$0.9>0.5$。符号は向きであって、負だから弱いわけではありません。`),
 w(m`相関係数 $0.6$ と $-0.6$ の強さと向きを比べなさい。`,"直線的な強さは同じ、向きは反対です。","同じ絶対値かどうかを確かめます。",m`絶対値はともに $0.6$。正は右上がり、負は右下がりです。`)
]);
const nonlinear=skill("zero-correlation-limits","相関係数が0のとき","相関係数が測るのは直線的な関係です。散布図も併せて見ます。",judgement(w(m`組 $(-1,1),(0,0),(1,1)$ の相関係数は $0$。二つの変量には何の関係もないといえますか。`,m`いえません。$y=x^2$ という曲線的な関係があります。`,"点が曲線上に並ぶ可能性を考えます。",m`左側と右側で偏差の積が打ち消し合い、$r=0$。しかし三点は全て $y=x^2$ を満たします。`),"直線以外の関係を探す",m`左右で偏差の積が打ち消し合っても、三点は全て $y=x^2$ 上にあります。無関係とはいえません。`),[
 w(m`$r=0$ でした。「二つの量は無関係」と断言してよいですか。`,"断言できません。曲線的な関係が残る可能性があります。","直線的な関係と、あらゆる関係を区別します。","相関係数が$0$でも、散布図が曲線状になる例があります。まず散布図を確かめます。"),
 w(m`組 $(-2,4),(0,0),(2,4)$ で $r=0$ です。関係を確かめるには何を見ますか。`,"散布図を見ます。放物線上に並んでいます。","各点が同じ式を満たすか調べます。",m`三点はいずれも $y=x^2$。相関係数だけでなく、曲線状の並びを読みます。`),
 w("散布図が左右対称な谷形で、相関係数が$0$でした。矛盾していますか。","矛盾しません。直線的な傾向が打ち消し合っても曲線的な関係はあり得ます。","谷の左右で、増減の方向が違うことを考えます。","左側の右下がりと右側の右上がりが打ち消し合うことがあります。相関係数だけでは谷形を説明しきれません。"),
 w(m`$r=0$ を見て散布図を描かずに「関係なし」と報告しました。どう直しますか。`,"直線的な相関は見られないと範囲を限定し、散布図で曲線的な関係や外れた点を確認します。","一つの指標で見落とす形を考えます。","相関係数は直線的な傾向の要約です。曲線的な関係まで否定する報告は強すぎます。"),
 w(m`組 $(-3,9),(0,0),(3,9)$ の相関係数は$0$です。曲線的な関係はありますか。`,m`あります。三点は $y=x^2$ 上にあります。`,"各横の値を二乗してみます。",m`$(-3)^2=9,0^2=0,3^2=9$。$0$の相関係数と曲線的な関係は両立します。`),
 w("谷形に並ぶ点の相関係数が$0$でした。相関係数だけで分布を説明するのは十分ですか。","十分ではありません。谷形という曲線的な関係も示す必要があります。","一つの直線の傾きで谷形を表せるか考えます。","相関係数は曲線の形を伝えません。散布図と併せて説明します。")
]);
coefficients.example={title:"偏差の積が残る点を探す",prompt:m`記録 $(x,y)$ が $${pointList(pairedRecords)}$ のとき、相関係数 $r$ を求めなさい。`,steps:[
  {title:"",text:m`平均は $\bar x=\bar y=2$。破線上の二点は片方の偏差が $0$ です。積が残るのは左下の $(1,1)$ だけです。`,tex:m`(-1)\cdot(-1)+0+0=\textcolor{#176c82}{1}`,drawing:{kind:"paired-values",task:{mode:"product",pairs:pairedRecords}}},
  {title:"",text:m`三人の偏差は $x$ で $-1,0,1$、$y$ で $-1,1,0$。それぞれの二乗和は $2$ で、どちらも正です。`,tex:m`(-1)^2+0^2+1^2=2`},
  {title:"",text:m`偏差の積の和 $1$ を、二つの二乗和の積の平方根で割ります。`,tex:m`r=\frac{\textcolor{#176c82}{1}}{\sqrt{2\cdot2}}=\frac12`},
]};
defined.example={title:"分母を確かめる",prompt:m`二つの変量の標準偏差は $s_x=0,s_y=2$ です。相関係数は定義できますか。理由も述べなさい。`,steps:[
  {title:"",text:m`分母 $s_xs_y=0\cdot2=0$ で割れないので、相関係数は定義できません。$r=0$ とは区別します。`},
]};
interpretation.example={title:"強さは0からの距離",prompt:m`$A$ の相関係数は $-0.9$、$B$ は $0.4$。直線的な関係が強いのはどちらですか。`,steps:[
  {title:"",text:m`符号は傾きの向き、絶対値は直線的な関係の強さを表します。$0$ から遠い $A$ の方が強く、右下がりです。`,tex:m`\textcolor{#176c82}{|-0.9|}=0.9>\textcolor{#936114}{|0.4|}`,drawing:{kind:"paired-values",task:{mode:"magnitude",coefficients:[-0.9,0.4]}}},
]};
nonlinear.example={title:"相関係数が0でも",prompt:m`三点 $${pointList(curvePairs)}$ の相関係数は $0$ です。二つの変量に何の関係もないと言えますか。`,steps:[
  {title:"",text:m`平均は $\bar x=0,\ \bar y=\frac23$。偏差の積は左右で打ち消し合います。それでも三点は全て $y=x^2$ 上にあり、無関係とは言えません。`,tex:m`\textcolor{#936114}{-\frac13}+0+\textcolor{#176c82}{\frac13}=0`,drawing:{kind:"paired-values",task:{mode:"curve",pairs:curvePairs}}},
]};
export const correlationCoefficient=dataTopic("m1-correlation-coefficient","相関係数","平均からの二つのずれは、同じ向きに出やすいだろうか？",["同じ対象の偏差同士を掛けると、同じ方向にずれる組は正、反対方向にずれる組は負になります。","同じ組の偏差の積を全組について平均し、それを二つの標準偏差の積で割ったものが相関係数です。両方の標準偏差が正であることを確かめます。"],"組を崩さず計算し、定義の条件・向き・直線的な強さを区別します。",[coefficients,defined,interpretation,nonlinear]);
correlationCoefficient.lesson.operationAt={example:"correlation-calculation",position:"after"};

type CausalCase={association:string;claim:string;other:string};
export const causalCases:CausalCase[]=[
 {association:"気温が高い日に、冷たい飲料の販売数と日傘の利用数がともに多かった",claim:"飲料を多く売れば日傘利用が増える",other:"気温"},
 {association:"学年が上の児童ほど、身長と読める漢字の数がともに大きかった",claim:"背を伸ばせば読める漢字が増える",other:"年齢や学年"},
 {association:"人通りの多い日に、案内所の利用数と売店の販売数がともに多かった",claim:"案内所の利用を増やせば販売が増える",other:"訪問者数"},
 {association:"規模の大きな行事ほど、スタッフ数と忘れ物の数がともに多かった",claim:"スタッフを増やすと忘れ物が増える",other:"参加者数"},
 {association:"寒い日に、暖房の使用時間と温かい飲料の販売数がともに多かった",claim:"暖房を長く使えば飲料が売れる",other:"気温"},
 {association:"規模の大きな施設ほど、部屋数と電気使用量がともに多かった",claim:"部屋数を増やせば電気使用量が増える",other:"施設の規模や利用者数"},
];
function causal(c:CausalCase):Worked{
 return w(`${c.association}とします。「${c.claim}」と結論できますか。ほかに何をそろえて比べるとよいですか。`,
  `結論できません。例えば${c.other}が近い場合を比べます。`,
  "二つの量を同時に変えそうなものを探します。",
  `${c.other}が両方に影響したかもしれません。${c.other}をそろえても、ほかの要因が残れば原因は断定できません。`);
}
const direction=w(
 "欠席が多い生徒ほど、補習を受けた日数も多くなっていました。補習が欠席を増やしたといえますか。",
 "いえません。欠席が多いために補習を受けた可能性もあります。",
 "原因と結果を入れ替えた説明も考えます。",
 "授業を休んだ分を補うために、補習を受けたのかもしれません。相関だけでは原因の向きは分かりません。"
);
const causality=skill("correlation-not-cause","関連と原因を区別する",
 "二つの量が一緒に変わったら、第三の要因や、因果の逆方向も考えます。",
 judgement(direction,"逆向きの説明もできる","そうとはいえません。"+direction[3]),
 causalCases.map(causal));
const experience=w(
 "二つの学習方法を同じ人数で比べます。一方は全員が経験者、もう一方は全員が初めてです。成績の差は方法の効果といえますか。",
 "いえません。どちらの方法にも経験者と初めての人を同じ割合で入れると、経験の差を小さくできます。",
 "方法以外に違う条件を探します。",
 "人数は同じでも、経験の差が成績に影響したかもしれません。方法だけの効果とはいえません。"
);
const comparisons=skill("fair-comparison","比較する条件をそろえる",
 "方法の効果を調べるには、方法以外の条件も確認します。無作為な割付で偏りを減らしても、偶然の差は残ります。",
 judgement(experience,"人数以外の違い",experience[3]),[
 w("肥料の有無を比べたいのに、肥料ありの鉢だけ日当たりがよい場所でした。何を直しますか。","日当たりなど肥料以外の条件をそろえます。","比べたい要因以外の違いを探します。","成長の差に日当たりの効果が混ざります。場所の割付などを工夫して、肥料以外の条件の偏りを減らします。"),
 w("二つの練習方法を比べたら、一方だけ練習時間が長くなりました。方法だけの効果といえますか。","いえません。練習時間をそろえて比較します。","結果に影響しそうな別の違いを探します。","練習時間の差が結果に影響した可能性があります。同じ時間で比べるなど条件をそろえます。"),
 w("自分で選んだ方法の利用者ほど結果がよかった場合、その方法が原因だと即断できますか。","できません。もともとの意欲や経験の差も考えます。","その方法を選んだ人の特徴を考えます。","選択した人の特徴が結果にも関係した可能性があります。事前の状態や割付方法を確認します。"),
 w("新旧の案内板を別々の時間帯で試したところ、混雑度も違いました。どう改善しますか。","混雑度や時間帯の偏りを減らして比較します。","案内板以外に変わった条件を見つけます。","混雑の違いで所要時間が変わる可能性があります。複数の時間帯で条件をそろえて比較します。"),
 w("二種類の種を比較したいのに、一方だけ水を多く与えました。どうしますか。","水の量など、種以外の条件をそろえます。","比べたい対象と変えてはいけない条件を分けます。","成長の差が種によるのか水によるのか分かりません。水・光などをそろえて比較します。"),
 w("方法を無作為に割り付けた一回の比較で差が出ました。方法の効果が確実に証明されたといえますか。","確実とまではいえません。偶然のばらつきや人数、実施条件も検討します。","偏りを減らすことと、偶然をなくすことを区別します。","無作為割付は系統的な偏りを減らしますが、偶然の差まで消すわけではありません。差の大きさや不確かさを調べます。")
]);
comparisons.example={title:"人数以外の違いを探す",prompt:m`学習方法 $A,B$ を四人ずつで比べました。$A$ は全員が経験者、$B$ は全員が初めてです。成績の差は方法の効果と言えますか。`,steps:[
  {title:"",text:m`経験の違いでも差がつきます。方法と経験の両方が違うので、方法だけの効果とは言えません。`},
]};
export const causalReasoning=dataTopic("m1-correlation-causality","相関と因果関係","二つの量が一緒に変わるとき、両方に関わる別の要因はあるだろうか？",["相関を見つけることは、理由を考え始めるきっかけです。結論を急がず、ほかに関係している条件を確かめます。"],"観察された関連だけでは、原因の向きや効果は決まりません。",[causality,comparisons]);
causalReasoning.lesson.operationAt={example:"fair-comparison",position:"after"};
export const dataRelationshipTopics=[scatterplots,correlationCoefficient,causalReasoning];
for(const bank of dataRelationshipTopics)for(const family of new Set(bank.exercises.filter(e=>e.stage==="guided").map(e=>e.family)))addDataCases(bank,family,[2,3,4]);
appendData(causalReasoning,"randomized-uncertainty","extra",w("無作為に分けた二群の実験で平均に差が出ました。無作為だから偶然の差はないといえますか。","いえません。無作為な割付でも偶然のばらつきは残ります。","偏りを減らす工夫と、結果のばらつきの消失を区別します。","割付の系統的な偏りを減らせても、一回ごとの偶然の差は残ります。人数や差の大きさ、不確かさを確かめます。"),"practice");
regroupData(causalReasoning,["fair-comparison-6","randomized-uncertainty-extra"],"randomized-uncertainty","無作為でも偶然の差は残る","無作為な割付をしても、偶然の結果のばらつきがなくなるわけではありません。");
correlationCoefficient.lesson.prerequisites=[{slug:scatterplots.lesson.slug,label:"散布図と相関"},{slug:"m1-standard-deviation",label:"標準偏差"}];
causalReasoning.lesson.prerequisites=[{slug:scatterplots.lesson.slug,label:"散布図と相関"}];
