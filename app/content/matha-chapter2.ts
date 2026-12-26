import {mathAOpening} from "./matha-opening";
import {topic,chapterCheck,m,q,solved,skill,range,addRepairExample} from "./matha-authoring";
import type {Q} from "./matha-authoring";
import * as p from "./matha-probability-questions";
const S=(id:string,title:string,why:string,qs:Q[])=>skill(id,title,why,qs[0],qs.slice(1));
const T=(slug:string,title:string,description:string,intro:string[],rule:string,skills:ReturnType<typeof S>[],section:string)=>topic("確率","ma-"+slug,title,description,intro,rule,skills,p.prep,section);
const bags=[[3,2],[4,2],[3,3],[2,3],[4,3],[2,4],[5,2],[3,4],[4,4]];
// Compare one route with two disjoint routes in the same bag. With four
// red and two blue balls both computations happen to give 4/9.
const treeBags=[[3,2],[5,3],[3,3],[2,3],[4,3],[3,5],[5,2],[3,4],[4,4]];
// Vary the red counts independently of the bag problems. Swapping the
// first example's boxes would leave the same two conditional paths.
const boxCounts=[[3,2],[4,2],[3,3],[1,5],[4,3],[2,4],[5,2],[3,4],[4,4]];
const sections=["全体と事象","確率の計算","条件と独立","期待値"];
export const mathAProbabilityTopics=[
 T("events","試行と事象","起こり得る結果を書き、条件に合うものを集めます。",[
 "さいころを投げるように、同じ条件で繰り返せて結果が決まっていない行為を「試行」といいます。出た一つの目が一つの結果です。",
 m`「偶数が出る」という出来事は、結果 $2,4,6$ の集まり $\{2,4,6\}$ と表せます。このような結果の集まりを「事象」といいます。`,
 "硬貨を二回投げるときは順番も結果に含めます。表裏と裏表は、表の回数は同じでも別の結果です。「ちょうど一回」と「少なくとも一回」も区別します。"
 ],"何を一つの結果とするかを決めてから、条件に合う結果を残します。",[
 {...S("die-event","境界を含むか確かめる","以上は境界を含み、未満は含みません。",[p.event(4),p.event(2),p.event(3),p.event(6,true),p.event(5),p.event(6),p.event(4,true),p.event(5,true),p.event(3,true)]),
  example:{title:"境界の目を含めるか",steps:[
    {title:"",text:m`「以上」は $4$ も含みます。出る目は $1$ から $6$ なので、条件に合うのは次の三つです。`,tex:m`\{4,5,6\}`},
  ]}},
 {...S("coin-event","順番を区別して書き出す","硬貨の結果は、一回目から順に記録します。",[[2,1,0],[2,0,0],[2,2,0],[3,1,0],[3,2,0],[3,1,1],[3,2,1],[2,1,1],[2,0,1]].map(([n,k,a])=>p.coinEvent(n,k,!!a))),
  example:{title:"二回目を固定する",prompt:m`硬貨を三回投げます。二回目が裏になる結果を、投げた順に全て書きなさい。`,steps:[
    {title:"",text:m`真ん中を裏に固定します。初めが表でも裏でも、最後は二通りずつあります。`,drawing:{kind:"outcome-space",task:{mode:"toss"}}},
  ]}}
 ],sections[0]),
 T("equally-likely","同様に確からしい結果","数えた結果が、どれも同じ確率で起こるかを確かめます。",[
 "すべての結果が同じ確率で起こるとき、「同様に確からしい」といいます。「種類が同じ数ある」だけでは、この条件を満たしません。",
 "赤二個・青一個から各玉を等確率で選ぶとき、等確率なのは三個の玉です。二色ではありません。同色の玉にも仮の番号を付けて考えます。",
 m`公平な赤と白のさいころで、赤の目が白の出方に影響しなければ、出目の $36$ 組は等確率です。しかし和 $2$ は一組、和 $7$ は六組なので、和の種類を等確率として数えてはいけません。`
 ],"何が等確率なのかを、問題の選び方から確かめます。",[
 {...S("color-weight","玉の個数で重みを考える","色が同じでも、等確率で選ばれる玉は一個ずつ数えます。",bags.map(([r,b])=>p.color(r,b,true))),
  example:{title:"何が同じ確率で選ばれるか",prompt:m`赤玉四個と青玉一個から、どの玉も同じ確率で一個を選びます。二色だから赤が出る確率は半分ですか。`,steps:[
    {title:"",text:m`等確率なのは番号を付けた五個の玉です。赤は $1$ から $4$ の四個なので、半分より大きくなります。`,tex:m`P(\text{赤})=\dfrac45`,drawing:{kind:"outcome-space",task:{mode:"weight"}}},
  ]}},
 {...S("sum-weight","和になる組を数える","さいころを区別し、赤と白の順序付きの組を数えます。",range(9,2).map(p.diceSum)),
  example:{title:"出た目の組と和を比べる",prompt:m`公平な赤と白のさいころを一回ずつ投げます。赤の目は白の出方に影響しません。和が $2$ になる確率は？和はどれも等確率ですか。`,steps:[
    {title:"",text:m`赤がどの目でも白の六通りは等確率です。赤の六通りも等確率なので、出た目の組で数えます。`,tex:m`6\times6=36\ \text{組}`},
    {title:"",text:m`和 $2$ は一組、和 $11$ は二組。よって和は等確率ではありません。`,tex:m`P(\text{和が }2)=\dfrac1{36}`,drawing:{kind:"outcome-space",task:{mode:"sum"}}},
  ]}}
 ],sections[0]),
 T("probability-count","場合の数と確率","全体と求める場合を、同じ数え方で数えます。",[
 m`等確率の結果が全部で $N$ 通りあり、そのうち事象 $A$ に含まれる結果が $a$ 通りなら、$P(A)=\frac aN$ です。$N>0$ が必要です。`,
 "一枚ならカード一枚ずつ、同時に二個なら二個の組を数えます。分母を組合せ、分子を順列にすると、一つの結果の数え方がそろいません。",
 m`赤三個・青二個から、どの二個の組も等確率で選ぶと、全体は $ {}_5C_2=10$ 組、赤二個は $ {}_3C_2=3$ 組。順序を付けるなら両方二倍になり、$\frac6{20}=\frac3{10}$ で同じ確率になります。`
 ],"等確率の全体を決め、条件に合う個数を同じ単位で割ります。",[
 {...S("single-count","カードを一枚ずつ数える","分母は全カード、分子は条件に合うカードです。",[[6,3],[8,2],[9,3],[10,2],[12,3],[12,4],[15,5],[14,2],[16,4]].map(([n,k])=>p.card(n,k))),
  example:{title:"条件に合うカードを選ぶ",steps:[
    {title:"",text:m`どのカードも同じ確率で選ばれます。六枚のうち $3$ の倍数は $3,6$ の二枚です。`,tex:m`\frac26=\frac13`},
  ]}},
 {...S("pair-count","二個の組で数える","同色でも個体は区別し、二個の組は順序を区別しません。",bags.map(([r,b])=>p.drawPair(r,b))),
  example:{title:"二個の組を一度ずつ数える",prompt:m`赤玉四個と青玉一個から、どの組も等確率で二個を同時に選びます。両方とも赤の確率は？`,steps:[
    {title:"",text:m`赤を $1$ から $4$、青を $5$ とします。順を逆にしても同じ二個なので、全体も赤だけの組も組合せで数えます。`,tex:m`\dfrac{{}_4C_2}{{}_5C_2}=\dfrac6{10}=\dfrac35`,drawing:{kind:"outcome-space",task:{mode:"both"}}},
  ]}}
 ],sections[0]),
 T("probability-complement","確率の基本性質と余事象","求める出来事が起こらない場合から、確率を求めます。",[
 m`確率は $0$ 以上 $1$ 以下です。起こり得ない事象の確率は $0$、必ず起こる事象の確率は $1$ です。`,
 m`全体のうち $A$ に含まれない結果を集めた事象を、$A$ の余事象 $\overline A$ といいます。両者は重ならず全体を覆うので、$P(A)+P(\overline A)=1$。`,
 "「少なくとも一回表」の反対は「一度も表が出ない」です。「ちょうど一回」の反対は$0$回または二回以上なので、反対の条件を言葉にしてから計算します。"
 ],"求める条件の反対を書き、全体の1から引きます。",[
 {...S("no-heads","表が一度も出ない列を除く","前の結果にかかわらず、毎回表と裏が同じ確率で出るので、どの列も等確率です。",range(9,2).map(p.noHeads)),
  example:{title:"表も裏も出る確率",prompt:m`公平な硬貨を三回投げます。前の結果は次の出方に影響しません。表も裏も出る確率は？`,steps:[
    {title:"",text:m`八通りの列は等確率です。表も裏も出るのは、表だけの列と裏だけの列を除いたときです。`,tex:m`1-\dfrac28=\dfrac34`,drawing:{kind:"event-comparison",task:{mode:"both-sides"}}},
  ]}},
 {...S("zero-one","起こらない・必ず起こるを調べる","さいころの目は一から六であり、それ以外の目は出ません。",[
   p.dieBound(7,"以上"),p.dieBound(6,"以下"),p.dieBound(1,"未満"),p.dieBound(1,"以上"),
   p.dieBound(6,"以上"),p.dieBound(6,"より大きい"),p.dieBound(1,"以下"),
   p.dieBound(0,"より大きい"),p.dieBound(0,"以下")
  ]),
  example:{title:"目の範囲と確率",prompt:m`さいころを一回投げ、出た目を $X$ とします。$X$ が $7$ 以上の確率と $7$ 未満の確率を求めなさい。`,steps:[
    {title:"",text:m`どの目も $1$ から $6$ までです。$7$ 以上の目は一つもなく、どの目も $7$ 未満です。`,tex:m`P(X\geqq7)=0,\quad P(X<7)=1`},
  ]}}
 ],sections[1]),
 T("probability-union","「または」の確率","二つの出来事に共通する結果を、二度足さないようにします。",[
 m`$A$ または $B$ が起こる事象を $A\cup B$、両方起こる事象を $A\cap B$ と表します。「または」には両方の場合も含みます。`,
 m`$P(A)+P(B)$ では共通部分を二度数えるので、$P(A\cup B)=P(A)+P(B)-P(A\cap B)$。共通部分を一回だけ残します。`,
 m`同時に起こらない二事象を排反といいます。排反なら $P(A\cap B)=0$ なので足すだけでよいのですが、確認せずにそう決めてはいけません。`
 ],"共通する結果を調べ、二度足した分を一度引きます。",[
 {...S("union","共通部分を一度引く","二つの条件を満たす番号を先に確かめます。",[[6,2,3],[10,2,3],[14,2,3],[15,3,5],[16,2,4],[18,3,6],[20,4,5],[8,2,3],[9,2,3]].map(([n,a,b])=>p.union(n,a,b))),
  example:{title:"同じカードを一度だけ数える",prompt:m`$1$ から $12$ のカードが一枚ずつあります。等確率で一枚引くとき、$2$ または $5$ の倍数が出る確率は？`,steps:[
    {title:"",text:m`$2$ の倍数は六枚、$5$ の倍数は二枚です。両方に含まれる $10$ は一枚なので、重複した分を引きます。`,tex:m`\dfrac{6+2-1}{12}=\dfrac7{12}`,drawing:{kind:"event-comparison",task:{mode:"union"}}},
  ]}},
 {...S("disjoint","共通する結果があるか調べる","排反かどうかは、共通部分が空かどうかで決まります。",[[6,2,3],[5,2,3],[8,3,4],[15,3,5],[10,4,5],[12,3,4],[16,2,4],[8,3,5],[14,2,7]].map(([n,a,b])=>p.disjoint(n,a,b))),
  example:{title:"共通のカードはあるか",prompt:m`$1$ から $9$ までのカードから一枚引きます。「$2$ の倍数」と「$5$ の倍数」は排反ですか。`,steps:[
    {title:"",text:m`両方に入る最小の正の整数は $10$ です。$9$ までには共通のカードがなく、同時には起こらないので排反です。`,drawing:{kind:"event-comparison",task:{mode:"exclusive"}}},
  ]}}
 ],sections[1]),
 T("probability-tree","樹形図と確率","一つの経路の確率を求めてから、必要な経路を合わせます。",[
 "枝には、その時点までの結果が分かった後の確率を書きます。同じ分岐から出る枝の確率を全部足すと一になります。",
 "一つの終点へ至る経路では枝の確率を掛けます。別々の終点は同時に起こらないので、求める終点の確率を足します。",
 m`赤二個・青一個から、毎回各玉を等確率で選び、戻して二回引くと、赤赤は $\frac23\times\frac23=\frac49$、赤青・青赤は各 $\frac29$、青青は $\frac19$。経路の数だけでは確率を求められません。`
 ],"一つの経路では掛け、重ならない経路を合わせるときは足します。",[
 {...S("tree-path","一つの経路の確率を求める","戻して引く一つの経路では、最初と次の枝を掛けます。",treeBags.map(([r,b])=>p.successive(r,b,true))),
  example:{title:"赤から赤へ",prompt:m`赤玉 $3$ 個、青玉 $2$ 個から等確率で二回引きます。一個目を戻して混ぜるとき、二個とも赤の確率は？`,steps:[
    {title:"",text:m`最初の赤は全体の $\frac35$。戻すと、そのうち $\frac35$ がまた赤です。`,tex:m`\dfrac35\times\dfrac35=\dfrac9{25}`,drawing:{kind:"draw-tree",task:{mode:"red",red:3,blue:2}}},
  ]}},
 {...S("tree-union","必要な二経路を合わせる","赤青と青赤は別々の結果で、同時には起こりません。",treeBags.map(([r,b])=>p.successive(r,b,true,true))),
  example:{title:"色が異なる二つの経路",prompt:m`赤玉 $3$ 個、青玉 $2$ 個から等確率で二回引きます。一個目を戻して混ぜるとき、色が異なる確率は？`,steps:[
    {title:"",text:m`赤・青は $\frac35\times\frac25$。青・赤も同じ確率で、排反なので足します。`,tex:m`\dfrac6{25}+\dfrac6{25}=\frac{12}{25}`,drawing:{kind:"draw-tree",task:{mode:"mixed",red:3,blue:2}}},
  ]}}
 ],sections[1]),
 T("replacement","戻して引く・戻さずに引く","次に引くときの玉の数を、その都度確かめます。",[
 "各回、残っている玉を等確率で選びます。引いた玉を戻すと、次の袋の中身は元と同じです。戻さなければ、全体と引いた色の個数が一つ減ります。",
 m`赤三個・青二個で最初が赤なら、戻すと次の赤は $\frac35$、戻さないと $\frac24$。二回目の分母だけでなく分子も確かめます。`,
 "各枝の確率は、それまでの結果を仮定した後の割合です。二回目に初めの割合をそのまま掛けてよいか、袋の中身で確認しましょう。"
 ],"最初の結果の後で、全体と当たりの個数を書き直します。",[
 {...S("with-replacement","戻した袋の中身を見る","戻すと、全体も赤の個数も変わりません。",bags.map(([r,b])=>p.successive(r,b,true))),
  example:{title:"赤玉を戻す",prompt:m`袋の赤玉 $4$ 個、青玉 $1$ 個から一個ずつ二回引きます。毎回、袋の中のどの玉も等確率です。一個目を戻してよく混ぜるとき、二個とも赤の確率は？`,steps:[
    {title:"",text:m`赤玉を戻すと、再び五個のうち四個が赤です。`,tex:m`\dfrac45\times\dfrac45=\dfrac{16}{25}`,drawing:{kind:"draw-tree",task:{mode:"return",red:4,blue:1}}},
  ]}},
 {...S("without-replacement","戻さない袋の中身を見る","一回目が赤の枝では、全体と赤の両方が一つ減ります。",bags.map(([r,b])=>p.successive(r,b,false))),
  example:{title:"赤玉を戻さない",prompt:m`袋の赤玉 $4$ 個、青玉 $1$ 個から一個ずつ二回引きます。毎回、袋の中のどの玉も等確率です。一個目を戻さないとき、二個とも赤の確率は？`,steps:[
    {title:"",text:m`赤玉を一個取り出すと、赤も全体も一個減ります。残り四個のうち三個が赤です。`,tex:m`\dfrac45\times\dfrac34=\dfrac35`,drawing:{kind:"draw-tree",task:{mode:"keep-out",red:4,blue:1}}},
  ]}}
 ],sections[1]),
 T("independent-trials","独立な試行","一方の結果で、もう一方の確率が変わらない場合を考えます。",[
 "一方の結果を知っても他方の結果の確率が変わらないとき、二つの試行は独立です。問題に独立と書かれているか、操作がその条件を満たすか確かめます。",
 m`独立な試行で $A$ と $B$ が起こる確率は $P(A)P(B)$。一方が起こった後も、他方の確率が変わらないからです。`,
 "戻さずに引くと、最初の色によって次の袋の中身が変わります。経路で掛け算をすることと、独立であることは同じではありません。"
 ],"結果を知る前と知った後で、もう一方の確率が変わるかを確かめます。",[
 {...S("independent-product","独立な二つの条件を合わせる","独立が与えられているので、各確率を掛けられます。",[[4,3],[3,2],[2,3],[5,2],[4,2],[2,2],[6,3],[3,3],[5,3]].map(([a,b])=>p.independent(a,b))),
  example:{title:"両方の条件を満たす目",prompt:m`公平なさいころを独立に二回投げます。一回目が素数、二回目が $4$ 以下になる確率は？`,steps:[
    {title:"",text:m`素数は $2,3,5$。独立なので、どの行でも二回目が $4$ 以下の割合は同じです。`,tex:m`\dfrac36\times\dfrac46=\dfrac13`,drawing:{kind:"trial-cases",task:{mode:"dice"}}},
  ]}},
 {...S("dependence","前の結果による変化を調べる","赤の後と青の後を別々に調べます。",bags.map(([r,b],i)=>p.dependence(r,b,i%2===0))),
  example:{title:"最初の色で確率は変わるか",prompt:m`赤玉二個、青玉一個から等確率で一個引き、戻して混ぜ、同様にもう一個引きます。二回の色は独立ですか。`,steps:[
    {title:"",text:m`赤と青のどちらを引いても元の三個に戻ります。次に赤を引く確率はどちらも $\frac23$ なので、独立です。`,drawing:{kind:"trial-cases",task:{mode:"return"}}},
  ]}}
 ],sections[2]),
 T("repeated-trials","反復試行","一つの並びの確率と、その並び方の数を分けて考えます。",[
 m`正の整数 $n$ について、独立に同じ試行を $n$ 回繰り返し、毎回の成功確率が $p$ のとき、成功する $k$ 個の位置を $ {}_nC_k$ 通りに選べます。`,
 m`どの一列も成功 $k$ 回・失敗 $n-k$ 回なので、確率は $p^k(1-p)^{n-k}$。別々の列を足すと $ {}_nC_kp^k(1-p)^{n-k}$ です。ここでは $0<p<1$、$k$ は $0\leqq k\leqq n$ を満たす整数とします。`,
 "使う前に、各回が独立で成功確率が同じかを確かめます。戻さない抽出には、この条件を確認せずに使えません。"
 ],"成功位置の選び方に、一列の確率を掛けます。",[
 {...S("binomial-probability","成功する位置を選ぶ","同じ成功回数の列でも、成功する位置が違えば別の結果です。",[[3,2,2],[3,1,3],[4,2,3],[4,1,3],[3,0,2],[4,4,2],[5,2,2],[4,0,3],[3,3,3]].map(([n,k,d])=>p.repeated(n,k,d))),
  example:{title:"失敗の位置を選ぶ",prompt:m`成功確率 $\frac13$ の試行を独立に三回行います。ちょうど二回成功する確率は？`,steps:[
    {title:"",text:m`失敗の確率は $\frac23$。失敗がどの位置に来ても確率の積は同じなので、三倍します。`,tex:m`3\times\left(\dfrac13\right)^2\times\dfrac23=\dfrac29`,drawing:{kind:"trial-cases",task:{mode:"order"}}},
  ]}},
 {...S("binomial-condition","公式の条件を確かめる","独立と一定の成功確率を、袋の中身で確かめます。",[
    p.repeatAllowed(3,2,true),p.repeatAllowed(4,2,false),p.twoBags(1,2,2,3),
    p.repeatAllowed(2,3,false),p.twoBags(3,1,6,2),p.repeatAllowed(2,4,true),
    p.repeatAllowed(5,2,false),p.twoBags(2,3,4,6),p.twoBags(2,1,3,2)
  ]),
  example:{title:"反復試行の公式を使えるか",prompt:m`赤玉二個、青玉一個を戻さずに一個ずつ等確率で引きます。三回のうち赤が二回出る確率に、反復試行の公式を使えますか。`,steps:[
    {title:"",text:m`赤を引くと残り二個のうち一個が赤、青を引くと残りは両方とも赤です。独立でないので公式は使えません。`,drawing:{kind:"trial-cases",task:{mode:"keep-out"}}},
  ]}}
 ],sections[2]),
 T("conditional-probability","条件付き確率","条件に合う結果だけを残して、その中で割合を考えます。",[
 "集団から一人を等確率で選びます。選ばれた人が眼鏡をかけていると分かったなら、眼鏡をかけた人たちが新しい全体です。その中で自転車通学の人の割合を考えます。",
 m`事象 $A$ が起きた条件の下で $B$ が起こる確率を $P_A(B)$ と書きます。$A$ の中にある $B$ は $A\cap B$ なので、$P_A(B)=\frac{P(A\cap B)}{P(A)}$。`,
 m`この式は $P(A)>0$ のときに使います。起こらない条件では分母が$0$になり、定義できません。「条件付きの確率が$0$」とは区別します。`
 ],"条件に合うものを全体にし直してから、割合を求めます。",[
 {...S("conditional-denominator","条件後の全体を決める","全カードではなく、知らせてもらった条件に合うカードだけを残します。",[[6,2,1],[6,4,1],[6,5,0],[8,4,1],[8,6,0],[10,5,1],[10,7,0],[12,6,1],[12,9,0]].map(([n,k,l])=>p.conditional(n,k,!!l))),
  example:{title:"どのカードを分母にするか",prompt:m`番号 $1$ から $6$ のカードが一枚ずつあります。等確率で一枚引きます。番号が $2$ 以上と分かったとき、偶数の確率は？`,steps:[
    {title:"",text:m`残った五枚は等確率です。そのうち偶数は $2,4,6$ の三枚です。`,tex:m`\dfrac35`,drawing:{kind:"trial-cases",task:{mode:"six"}}},
  ]}},
 {...S("zero-condition","分母が0でないか調べる","条件に合う枚数を分母にします。分母が $0$ なら定義できず、分母が正で分子が $0$ なら確率は $0$ です。",[3,6,8,5,8,4,1,11,13].map((k,i)=>p.conditionCard(i+4,k))),
  example:{title:"条件に合うカードはあるか",prompt:m`番号 $1$ から $6$ のカードが一枚ずつあります。等確率で一枚引きます。番号が $1$ 未満という条件の下で、偶数の確率を定義できますか。`,steps:[
    {title:"",text:m`最小の番号は $1$ です。条件を満たす確率が $0$ で、分母が $0$ になるため定義できません。`,drawing:{kind:"trial-cases",task:{mode:"empty"}}},
  ]}}
 ],sections[2]),
 T("probability-multiplication","確率の乗法定理","事象の確率と、その条件の下での確率を掛けます。",[
 m`$P(A)>0$ のとき、条件付き確率の式 $P_A(B)=\frac{P(A\cap B)}{P(A)}$ の両辺に $P(A)$ を掛けると、$P(A\cap B)=P(A)P_A(B)$ です。`,
 "最初が赤、次が青という経路では、二つ目に使うのは「最初が赤だった後での青の割合」です。初めの袋での青の割合ではありません。",
 m`独立なら $P_A(B)=P(B)$ なので、乗法定理が $P(A\cap B)=P(A)P(B)$ に簡単になります。独立でなくても、条件付き確率なら掛けられます。`
 ],"二つ目の確率が、何を条件とした値かを確かめます。",[
 {...S("conditional-product","条件付き確率から積を作る","条件付き確率の定義式を変形して用います。",[[3,5,1,2],[2,5,3,4],[1,2,2,5],[2,3,1,4],[3,4,2,3],[1,3,3,5],[4,5,1,2],[2,7,3,4],[3,7,2,5]].map(([a,b,c,d])=>p.multiplication(a,b,c,d))),
  example:{title:"全体のうちの割合に戻す",prompt:m`$P(A)=\frac23$、$P_A(B)=\frac35$ です。$A$ と $B$ がともに起こる確率は？`,steps:[
    {title:"",text:m`全体のうち $A$ は左の二列。そのうち上の三行が $B$ にも入ります。`,tex:m`P(A\cap B)=\textcolor{#176c82}{\dfrac23}\times\textcolor{#936114}{\dfrac35}=\dfrac25`,drawing:{kind:"intersection-figure",task:{mode:"part"}}},
  ]}},
 {...S("conditional-path","袋の変化から経路を計算する","最初の色が決まった後の袋で、二つ目の確率を求めます。",bags.map(([r,b])=>p.successive(r,b,false,true))),
  example:{title:"最初の玉を戻さないとき",prompt:m`赤玉 $3$ 個、青玉 $2$ 個から戻さずに二回引きます。毎回どの玉も等確率です。色が異なる確率は？`,steps:[
    {title:"",text:m`赤・青は $\frac35\times\frac24$、青・赤は $\frac25\times\frac34$。排反なので足します。`,tex:m`\dfrac6{20}+\dfrac6{20}=\dfrac35`,drawing:{kind:"draw-tree",task:{mode:"mixed-out",red:3,blue:2}}},
  ]}}
 ],sections[2]),
 T("independent-exclusive","独立と排反","「同時には起こらない」と「確率が変わらない」を区別します。",[
 m`排反なら共通部分がなく $P(A\cap B)=0$。独立なら $P(A\cap B)=P(A)P(B)$。調べている条件が違います。`,
 m`両事象の確率が正なら、その積も正なので、排反と独立は同時には成り立ちません。一方、確率$0$の事象ではこの言い方はできないので、条件を残します。`,
 "公平なさいころの偶数と奇数は排反ですが、偶数だと分かれば奇数の確率は$0$になるため独立ではありません。偶数と三の倍数では、両方になる目もあり、独立かどうかは確率で調べます。"
 ],"共通部分が空かと、確率の積が一致するかを別々に確かめます。",[
 {...S("exclusive-dependent","排反と確率の積を調べる","両事象の確率が正なら排反と独立は両立しません。片方が確率$0$のときは、積も$0$になる例外を確かめます。",[2,3,4,5,6,7].map(a=>p.independenceEvents(a,1,true))),
  example:{title:"共通する目がないとき",prompt:m`公平なさいころで $A=\{1,2,3\}$、$B=\{4,6\}$ とします。排反ですか。独立ですか。`,steps:[
    {title:"",text:m`共通の目がないので排反です。共通部分の確率は積と異なるため、独立ではありません。`,tex:m`P(A\cap B)=0\ne\dfrac36\times\dfrac26`,drawing:{kind:"intersection-figure",task:{mode:"disjoint"}}},
  ]}},
 {...S("independence-identity","共通部分と積を比べる","共通部分があっても、独立な場合と独立でない場合があります。",[[2,3],[2,4],[3,4],[2,5],[3,5],[2,6],[3,6],[4,6],[5,6]].map(([a,b])=>p.independenceEvents(a,b))),
  example:{title:"共通する目が一つのとき",prompt:m`公平なさいころで $A=\{1,2,3\}$、$B=\{3,6\}$ とします。排反ですか。独立ですか。`,steps:[
    {title:"",text:m`$3$ が共通するので排反ではありません。共通部分の確率は積と等しいので独立です。`,tex:m`P(A\cap B)=\dfrac16=\dfrac36\times\dfrac26`,drawing:{kind:"intersection-figure",task:{mode:"independent"}}},
  ]}}
 ],sections[2]),
 T("posterior-probability","結果からさかのぼる確率","結果に合う経路を集め、その中で求める経路の割合を考えます。",[
 "赤が出たと分かってから箱を考えるとき、残すのは「箱から赤」へ至る経路だけです。その全体の中で、求める箱の経路が占める割合を求めます。",
 "箱を選ぶ確率と、その箱で赤を引く確率を掛けます。箱の中の赤の割合だけを比較すると、箱の選ばれ方を見落とします。",
 m`「$A$ を選んだとき赤」と「赤だったとき $A$」は、条件が逆です。どちらを全体にするかを最初に言葉で確かめましょう。`
 ],"結果に合う経路の確率を足し、求める経路の確率を、その合計で割ります。",[
 {...S("equal-boxes","等確率で選ぶ箱をさかのぼる","箱を選ぶ確率も含めて二経路を求めます。",boxCounts.map(([r,b])=>p.posterior(r,b,1,2))),
  example:{title:"箱を等確率で選ぶ",prompt:m`箱 $A$ には赤 $2$ 個・青 $1$ 個、箱 $B$ には赤 $1$ 個・青 $2$ 個があります。箱を等確率で選び、その箱から等確率で一個引くと赤でした。箱 $A$ から出た確率は？`,steps:[
    {title:"",text:m`箱は等確率で、どちらも三個入りなので、どの玉も確率は $\frac16$。赤三個のうち二個が箱 $A$ の玉です。`,tex:m`\dfrac{2}{2+1}=\frac{2}{3}`,drawing:{kind:"posterior",task:{redA:2,redB:1,weightA:1,weightB:1}}},
  ]}},
 {...S("weighted-boxes","箱の選ばれやすさも含める","箱の選択確率が異なるなら、その重みを先に掛けます。",boxCounts.map(([r,b],i)=>p.posterior(r,b,i%2+1,3))),
  example:{title:"箱を選ぶ確率が違うとき",prompt:m`箱 $A$ には赤 $2$ 個・青 $1$ 個、箱 $B$ には赤 $1$ 個・青 $2$ 個があります。箱 $A$ を $\frac13$、箱 $B$ を $\frac23$ の確率で選びます。その箱から等確率で一個引くと赤でした。箱 $A$ から出た確率は？`,steps:[
    {title:"",text:m`箱を選ぶ確率に、その箱で赤を引く確率を掛けます。`,tex:m`\begin{aligned}A\text{ から赤}\quad &\frac13\times\frac23=\frac29\\B\text{ から赤}\quad &\frac23\times\frac13=\frac29\end{aligned}`},
    {title:"",text:m`箱 $B$ は二倍選ばれやすいので、玉一個を丸二つで表します。丸一つが確率 $\frac19$ です。`,tex:m`\dfrac{2}{2+2}=\frac{1}{2}`,drawing:{kind:"posterior",task:{redA:2,redB:1,weightA:1,weightB:2}}},
  ]}}
 ],sections[2]),
 T("expected-value","期待値","それぞれの値に起こる確率を掛けて、足し合わせます。",[
 "同じ試行を多数回繰り返したときの値の平均を考えます。各値にその起こる確率を掛けて足したものを、期待値といいます。",
 m`六分の一で $600$ 円、残りが$0$円なら、期待値は $600\times\frac16+0\times\frac56=100$ 円。二つの金額を半々で平均するわけではありません。`,
 "確率の和が一になっているか、額と確率が対応しているかを確認します。期待値が、実際には出ない値になることもあります。"
 ],"値とその確率を一組ずつ掛け、全部足します。",[
 {...S("two-value-mean","値に確率を掛ける","同じ金額が出る結果をまとめても、確率を正しく足せば同じ平均になります。",[[600,1,6],[300,1,3],[400,1,4],[500,2,5],[300,2,3],[800,1,4],[600,1,3],[900,2,3],[500,1,2]].map(([amount,a,b])=>p.expectation(amount,a,b))),
  example:{title:"六本を同じ重みで見る",prompt:m`六本のくじを等確率で一本引きます。一本は $600$ 円、残りは $0$ 円。受取額の期待値は？`,steps:[
    {title:"",text:m`当たりは六本に一本です。合計 $600$ 円を六本に均等に分けた額が期待値です。`,tex:m`600\times\dfrac16+0\times\dfrac56=100\ \text{円}`,drawing:{kind:"expected-share",task:{mode:"cash"}}},
  ]}},
 {...S("three-value-mean","三つの値の平均を求める","それぞれの確率を、対応する値に掛けます。",[[2,5],[1,4],[3,7],[2,8],[4,9],[3,10],[5,11],[4,7],[5,8]].map(([a,b])=>p.threeValues(a,b))),
  example:{title:"確率に合わせて分ける",prompt:m`得点 $0,3,6$ の確率が順に $\frac12,\frac13,\frac16$ のとき、得点の期待値は？`,steps:[
    {title:"",text:m`確率を六分のいくつで表すと、六つの枠に $0$ 点が三つ、$3$ 点が二つ、$6$ 点が一つです。`,tex:m`0\times\dfrac12+3\times\dfrac13+6\times\dfrac16=2\ \text{点}`,drawing:{kind:"expected-share",task:{mode:"score"}}},
  ]}}
 ],sections[3]),
 T("expected-profit","期待値と利益の比較","費用を含む平均の利益と、一回ごとの結果を分けて考えます。",[
 "利益は受取額から費用を引いた額です。毎回同じ参加費を払うなら、利益の期待値は受取額の期待値からその費用を引いて求められます。",
 "期待利益が正でも、毎回もうかるという意味ではありません。当たるか外れるかによって実際の利益は変わります。",
 "期待値が等しい二つの方法でも、結果のばらつきは異なることがあります。平均だけから「常にこちらがよい」とは結論できません。ここでは比較のための仮想のくじを扱います。"
 ],"平均の利益と、実際に起こり得る損得を分けて答えます。",[
 {...S("net-profit","受取額から費用を引く","費用は当たりでも外れでも支払います。",[[600,1,4,100],[1000,1,5,100],[800,1,4,100],[300,1,4,100],[600,1,6,100],[900,1,3,100],[500,1,5,150],[1200,1,4,100],[400,1,3,100]].map(([amount,a,b,cost])=>p.expectation(amount,a,b,cost))),
  example:{title:"当たっても外れても払う",prompt:m`参加費は $80$ 円。受取額は確率 $\frac16$ で $600$ 円、残りは $0$ 円です。利益の期待値と損する確率は？実際の利益が期待値と同額になることはありますか。`,steps:[
    {title:"",text:m`受取額の期待値は $600\times\frac16=100$ 円。参加費は必ず払うので、そのまま引きます。`,tex:m`100-80=20\ \text{円}`},
    {title:"",text:m`損をするのは外れたときで、確率は $\frac56$。利益は $520$ 円か $-80$ 円で、期待値の $20$ 円は出ません。`,drawing:{kind:"expected-share",task:{mode:"fee"}}},
  ]}},
 {...S("mean-not-guarantee","平均と実際の結果を比べる","平均が同じでも、結果の種類が同じとは限りません。",[
    p.compare(75,150,true),p.compare(100,200,false),p.compare(150,400,true),
    p.compare(200,400,true),p.compare(250,400,false),p.compare(300,600,false),
    p.compare(350,800,false),p.compare(400,800,true),p.compare(450,800,false)
  ]),
  example:{title:"平均と実際の受取額",prompt:m`くじ $A$ は必ず $50$ 円、$B$ は $0$ 円か $100$ 円が等確率です。期待値と実際の受取額はどちらも同じですか。`,steps:[
    {title:"",text:m`$B$ の期待値は両端の中点で、$A$ と同じ $50$ 円です。実際に $50$ 円が出るのは $A$ だけです。`,tex:m`0\times\dfrac12+100\times\dfrac12=50\ \text{円}`,drawing:{kind:"expected-share",task:{mode:"risk"}}},
  ]}}
 ],sections[3])
];
addRepairExample(mathAProbabilityTopics,"ma-equally-likely","color-weight",p.color(3,3,true));
addRepairExample(mathAProbabilityTopics,"ma-probability-union","disjoint",p.disjoint(5,2,3));
addRepairExample(mathAProbabilityTopics,"ma-independent-trials","dependence",p.dependence(3,2,false));
addRepairExample(mathAProbabilityTopics,"ma-repeated-trials","binomial-condition",p.repeatAllowed(3,2,false));
addRepairExample(mathAProbabilityTopics,"ma-independent-exclusive","exclusive-dependent",p.independenceEvents(7,1,true));
// 今回使う分数操作だけを準備に出す。既存の問題・復習IDは保持する。
for(const bank of mathAProbabilityTopics){
 const slug=bank.lesson.slug;
 const family=slug==="ma-events"?null:slug==="ma-probability-complement"?"fraction-complement":"fraction";
 bank.lesson.warmupIds=family?[`${slug}-${family}-1-v1`]:[];
}
function countOverlap(n:10|12):Q{
 const one=n===10;
 return q(m`$1$ から $${n}$ の番号札を一枚ずつ用意し、等確率で一枚引きます。$2$ の倍数または $3$ の倍数を数えるとき、重複するのは $6$ だけですか。確率も求めなさい。`,
  one?m`はい。確率は $\frac{7}{10}$ です。`:m`$12$ も重複します。確率は $\frac{8}{12}=\frac23$ です。`,
  "二つの条件をどちらも満たす札を小さい方から探します。",
  one?m`$2$ の倍数は $5$ 枚、$3$ の倍数は $3$ 枚。両方に入るのは $6$ だけなので、$5+3-1=7$ 枚です。`:m`$2$ の倍数は $6$ 枚、$3$ の倍数は $4$ 枚。$6,12$ を二度ずつ数えたので、$6+4-2=8$ 枚です。`);
}
function secondEven(replace:boolean):Q{
 const decision=replace?
  m`最初の札を戻すので、偶数は $4$ 枚のうち $2$ 枚。確率は $\frac24=\frac12$ のままです。`:
  m`偶数が一枚減り、残る $3$ 枚のうち偶数は一枚。確率は $\frac12$ から $\frac13$ に変わります。`;
 return solved(m`$1,2,3,4$ の札を一枚ずつ袋に入れ、各回よく混ぜて一枚ずつ等確率で引きます。最初の札は${replace?"袋に戻します":"戻しません"}。最初の番号が偶数だと分かっても、次が偶数の確率は $\frac12$ ですか。理由も答えなさい。`,
  decision,"二度目に引く直前に、袋の中の札と偶数の札を数えます。",decision);
}
function netTicket(fee:number):Q{
 const decision=m`受取額の期待値は $200\times\frac14=50$ 円。毎回支払う参加費を引くと、利益の期待値は $50-${fee}=${50-fee}$ 円です。`;
 return solved(m`当たると $200$ 円、外れると $0$ 円を受け取るくじがあります。当たる確率は $\frac14$、参加費は $${fee}$ 円です。$1$ 回の利益の期待値は何円ですか。`,
  decision,"参加費は当たりと外れのどちらで支払いますか。",decision);
}
const check=chapterCheck("確率","ma-probability-check",mathAProbabilityTopics,sections,mathAOpening.probability,{
 "ma-repeated-trials-binomial-probability":[2,4,5,6,7,8],
 "ma-independent-exclusive-exclusive-dependent":[1,2,5,3,4],
 "ma-probability-complement-zero-one":[2,5,7,8],
 "ma-expected-profit-net-profit":[1,3,4,7,8]
},{
 "ma-events-coin-event":{...p.checkCoinList(true),review:p.checkCoinList(false)},
 "ma-probability-union-union":{...countOverlap(12),review:countOverlap(10)},
 "ma-independent-trials-dependence":{...secondEven(false),review:secondEven(true)},
 "ma-expected-profit-net-profit":{...netTicket(50),review:netTicket(30)}
},{
 "ma-events-die-event":p.event(2,true),
 "ma-events-coin-event":p.coinEvent(4,1)
});
export const mathAChapter2Lessons=[...mathAProbabilityTopics.map(b=>b.lesson),{
 ...check.lesson,
 basicsTitle:"確率を決める「全体」",
 description:"全体と、その中で条件に合う結果を選びます。",
 introduction:["全ての結果が等確率なら、当てはまる個数を全体の個数で割れます。","「赤だった」と分かったら、赤に至る経路だけが新しい全体です。"],
 rule:"条件付き確率の分母は、条件に合う結果の確率です。"
}];
export const mathAChapter2Exercises=[...mathAProbabilityTopics.flatMap(b=>b.exercises),...check.exercises];
