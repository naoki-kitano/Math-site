import {countingOpening} from "./matha-opening";
import type {Exercise,Lesson} from "./lessons";
import {orderMathAPractice,paperFields,q} from "./matha-authoring";
import {m,skill,countingTopic,pairs,digits,menu,sets,perm,repeat,adjacent,ends,circle,choose,chooseOrArrange,identical,groups,complement,type Q,type Skill} from "./matha-counting-authoring";
const S=(id:string,title:string,why:string,qs:Q[])=>skill(id,title,why,qs[0],qs.slice(1));
const nums=[4,3,5,6,7,8,9,10,11];
const twos:[[number,number],...[number,number][]]=[[3,2],[2,2],[2,3],[3,3],[4,2],[2,4],[3,4],[4,3],[4,4]];
// Keep these choices distinct from the 3 + 2 / 3 × 2 introduction,
// the equal-count 2 + 2 / 2 × 2 operation and the 5,4 reminder.
const menus=[[4,3],[4,2],[2,6],[3,3],[5,2],[5,3],[4,4],[3,6],[6,4]];
const digitSets=[[1,2,3],[1,2,4],[2,3,5],[0,1,2],[0,2,3],[0,2,4],[1,3,4],[0,3,5],[0,4,6]];
const topic=(slug:string,title:string,description:string,intro:string[],rule:string,skills:Skill[],section:string)=>countingTopic("ma-"+slug,title,description,intro,rule,skills,section);
export const mathACountingTopics=[
 topic("listing","書き出し・表・樹形図","書く順序を決めて、すべての場合を調べます。",[
 "最初の選択を一つに固定し、その中を調べ終えてから次へ進むと、抜けや重複を防げます。",
 "二つのものを一つずつ選ぶ場合は、表の行を一つ目、列を二つ目にすると、一つの枠が一つの選び方になります。",
 "順番に選ぶ様子は樹形図でも表せます。枝を一つ進むたびに一つ選びます。カードを戻さないなら、使った数字は次の枝から除きます。",
 "二桁の整数では十の位に$0$を置けません。数字の順序を入れ替えると別の整数になることにも注意します。"
 ],"何を一通りとするかを決め、一つの条件を固定して順に書きます。",[
 {...S("list-pairs","表に沿って書き出す","最初の番号を固定して、次の番号をすべて調べます。",twos.map(([a,b])=>pairs(a,b))),
  example:{title:"一つの入口から出口をたどる",prompt:m`入口は $A,B,C$、出口は $1,2$ です。どの入口からも両方の出口に行けます。入口と出口の組を全て書きなさい。`,steps:[
    {title:"",text:m`入口 $A$ を固定して、出口を $1,2$ と替えます。$B,C$ でも同じ順に調べると、各組が一度ずつ現れます。`,drawing:{kind:"choice-table",task:{mode:"passage"}}},
  ]}},
 {...S("list-digits","十の位を固定する","十の位のカードを決めたら、残りのカードから一の位を選びます。",digitSets.map(ds=>digits(ds))),
  example:{title:"使ったカードを除く",steps:[
    {title:"",text:m`十の位を決めると、同じカードは一の位に使えません。表の斜めの三つを除くと、残るのは $6$ 個です。`,drawing:{kind:"choice-table",task:{mode:"digits",cards:[1,2,3]}}},
  ]}}
 ],"書き出して数える"),
 topic("sum-product","和の法則・積の法則","場合を分けて足すのか、選択を続けて掛けるのかを考えます。",[
 "パンか飲み物を一品だけ選びます。パンを選ぶ場合と飲み物を選ぶ場合は重ならないので、個数を足します。これが和の法則です。",
 "パンと飲み物を一つずつ選ぶなら、パンを選んだ後に飲み物を選びます。どのパンにも同じ数の飲み物を付けられるとき、パンの種類数と飲み物の種類数を掛けます。これが積の法則です。",
 "重ならない場合を合わせるなら足します。選択を続けるとき、どの選択にも同じ数の候補が続くなら、その個数を掛けます。"
 ],"足す前には場合の重なり、掛ける前には各選択の先にある個数を確かめます。",[
 {...S("sum","重ならない場合に分ける","どれか一つだけを選ぶので、場合ごとの個数を足します。",menus.map(([a,b])=>menu(a,b,"sum"))),repairExample:menu(5,4,"sum")},
 {...S("product","一つ決めてから次を選ぶ","最初に何を選んでも、次の候補の数は同じです。",menus.map(([a,b])=>menu(a,b,"product"))),repairExample:menu(5,4,"product")}
 ],"書き出して数える"),
 topic("changing-options","条件で変わる選び方","最初に選んだものによって、次に選べるものが変わる場合を数えます。",[
 "白パンには三種類、黒パンには二種類の飲み物を付けられるなら、どちらにも三種類付けられるわけではありません。パンごとに数え、その結果を足します。",
 "数字の条件がある問題では、条件を決める位から考えると整理しやすくなります。偶数なら一の位を先に決める方法が使えます。",
 "一の位を決めても、十の位の$0$や、使ったカードの再使用を除く必要があります。"
 ],"場合ごとに、実際に残る選択肢を確かめます。",[
 {...S("unequal-options","場合ごとの個数を足す","どの枝でも同じ数を選べるとは限りません。",[[3,2],[2,1],[2,7],[3,1],[4,2],[1,5],[4,3],[3,5],[5,2]].map(([a,b])=>menu(a,b,"unequal"))),repairExample:menu(6,4,"unequal"),
  example:{title:"行ごとに候補を数える",prompt:m`白パンには飲み物 $A,B,C$、黒パンには $A,B$ を付けられます。パンと飲み物を一つずつ選ぶセットは何通りですか。`,steps:[
    {title:"",text:m`黒パンには $C$ が付きません。どの行も同じ数とは限らないので、白パンの $3$ 通りと黒パンの $2$ 通りを足します。`,tex:m`3+2=5\ \text{通り}`,drawing:{kind:"choice-table",task:{mode:"drinks"}}},
  ]}},
 {...S("even-digits","偶数と先頭の条件を両方見る","一の位が偶数という条件に加えて、先頭の$0$と同じカードの再使用を除きます。",[[0,1,2,3],[0,1,2],[0,2,3],[0,2,4],[1,2,4],[0,4,5],[2,3,6],[0,2,6],[0,6,8]].map(ds=>digits(ds,true))),
  example:{title:"一の位で場合を分ける",prompt:m`カード $0,2,4,5$ が一枚ずつあります。二枚で作れる二桁の偶数を全て書き、個数も求めなさい。`,steps:[
    {title:"",text:m`一の位は $0,2,4$。十の位に $0$ は置けず、使ったカードは戻せません。列ごとに数えます。`,tex:m`3+2+2=7\ \text{個}`,drawing:{kind:"choice-table",task:{mode:"even",cards:[0,2,4,5]}}},
  ]}}
 ],"書き出して数える"),
 topic("set-count","集合の要素の個数","両方に含まれるものを確かめて、二度数えないようにします。",[
 "「犬または猫が好き」には、両方好きな人も含まれます。「どちらか一方だけ」とは違います。",
 "犬が好きな人数と猫が好きな人数を足すと、両方好きな人を二度数えます。その人数を一回分引けば、少なくとも一方が好きな人数になります。",
 "どちらも好きでない人は、全体の中で、少なくとも一方が好きな人に含まれない人です。最後に全体から引きます。"
 ],"共通する部分を一度だけ数え、必要なら全体から引きます。",[
 {...S("union","両方の人数を一度引く","足したときに同じ人を二度数えた分を除きます。",[[20,12,9,5],[30,18,14,6],[25,13,10,4],[20,8,7,0],[24,12,12,6],[30,20,15,10],[18,9,8,2],[22,11,10,3],[28,16,13,5]].map(([t,a,b,c])=>sets(t,a,b,c))),
  example:{title:"二度数えた人を重ねる",prompt:m`$15$ 人のうち、月曜に来られるのは $9$ 人、火曜は $7$ 人、両日は $4$ 人です。少なくとも一日は来られる人は何人ですか。`,steps:[
    {title:"",text:m`両日とも来られる $4$ 人は、月曜にも火曜にも数えています。重なった分を一度引きます。`,tex:m`9+7-4=12\ \text{人}`,drawing:{kind:"counting-models",task:{mode:"union"}}},
  ]}},
 {...S("outside","どちらでもない人数を求める","少なくとも一方に含まれる人数を先に求め、全体から引きます。",[[20,12,9,5],[30,18,14,6],[25,13,10,4],[20,8,7,0],[24,12,12,6],[30,20,15,10],[18,9,8,2],[22,11,10,3],[28,16,13,5]].map(([t,a,b,c])=>sets(t,a,b,c,true))),
  example:{title:"全体から引く",prompt:m`$15$ 人のうち、月曜に来られるのは $9$ 人、火曜は $7$ 人、両日は $4$ 人です。どちらの日も来られない人は何人ですか。`,steps:[
    {title:"",text:m`少なくとも一日は来られるのが $9+7-4=12$ 人。残りの人はどちらの日も来られません。`,tex:m`15-12=3\ \text{人}`,drawing:{kind:"counting-models",task:{mode:"outside"}}},
  ]}}
 ],"書き出して数える"),
 topic("permutation","順列と階乗","一つずつ場所を決め、残りの選択肢を数えます。",[
 "異なるものを並べるときは、左から順に場所を埋めて考えます。一つ使うと、次に選べるものは一つ減ります。",
 m`$4\times3\times2\times1$ のような積を $4!$ と書き、「四の階乗」と読みます。正の整数 $n$ について $n!=n(n-1)\cdots1$ です。`,
 m`異なる $n$ 個から $r$ 個を選んで並べる数は $ {}_nP_r$ と書きます。整数 $0\le r\le n$ について $ {}_nP_r=\frac{n!}{(n-r)!}$。分母は、並べない $n-r$ 個の順序を除いています。`,
 m`何も並べない並びを一通りと考え、$0!=1$ と約束します。すべて並べる場合にも式がつながります。`
 ],"順序が変われば別の並びです。使ったものを除きながら数えます。",[
 {...S("all-permutations","全員・全部を並べる","すべて使うと最後の選択肢は一つです。",nums.map(n=>perm(n,n,true))),
  example:{title:"置いた本を候補から外す",prompt:m`異なる本 $A,B,C,D$ を一列に並べます。並べ方は何通りですか。`,steps:[
    {title:"",text:m`例えば左から $A,B$ と置けば、次は $C,D$ の二択です。どの順でも、一冊置くたびに候補は一つ減ります。`,tex:m`4\times3\times2\times1=4!=24\ \text{通り}`,drawing:{kind:"counting-models",task:{mode:"books"}}},
  ]}},
 {...S("partial-permutations","一部を選んで並べる","決める場所の数だけ掛けます。選ばれた後の順序も区別します。",[[5,2],[4,2],[6,2],[5,4],[6,3],[7,3],[7,2],[8,3],[8,2]].map(([n,r])=>perm(n,r))),
  example:{title:"順番が必要な人数で止める",prompt:m`$A,B,C,D,E$ のうち二人が一度ずつ発表します。二人と発表順の決め方は何通りですか。`,steps:[
    {title:"",text:m`最初が $A$ なら次は $B,C,D,E$ の四人です。誰が最初でも四人が残り、発表しない三人の順は決めません。`,tex:m`5\times4=20\ \text{通り}`,drawing:{kind:"counting-models",task:{mode:"roles"}}},
  ]}}
 ],"並べ方を数える"),
 topic("repeated-choice","繰り返し使う並べ方","同じものをもう一度使えるかどうかを確かめます。",[
 "同じ数字を何度使ってもよいなら、一度選んでも次の選択肢は減りません。各桁に同じ数の候補があります。",
 "暗証番号は先頭が$0$でもよい場合があります。一方、三桁の整数の百の位は$0$にできません。問題文で先頭の扱いを確認します。",
 "繰り返し使えるかどうかと、先頭に$0$を置けるかどうかは別の条件です。両方を確かめてから各桁の個数を書きます。"
 ],"各桁で使える数字を数え、先頭だけ条件が違う場合は分けます。",[
 {...S("repeat-code","どの桁も同じ候補から選ぶ","数字を再使用でき、先頭にも$0$を置ける暗証番号です。",[[4,3],[3,3],[2,3],[3,4],[2,4],[4,2],[5,2],[5,3],[4,4]].map(([k,r])=>repeat(k,r))),
  example:{title:"同じ数字を繰り返し使う",prompt:m`$0$ から $5$ までの数字を使い、三桁の暗証番号を作ります。数字は繰り返し使え、先頭も $0$ でよいとき、何通りですか。`,steps:[
    {title:"",text:m`一桁使っても候補は減りません。先頭を含め、どの桁も $0$ から $5$ の $6$ 通りです。`,tex:m`6^3=216\ \text{通り}`,drawing:{kind:"counting-models",task:{mode:"code"}}},
  ]}},
 {...S("repeat-integer","先頭の0を除く","整数の桁数を保つため、先頭だけ$0$を使えません。",[[4,3],[3,3],[2,3],[3,4],[2,4],[4,2],[5,2],[5,3],[4,4]].map(([k,r])=>repeat(k,r,true))),
  example:{title:"百の位だけ0を外す",prompt:m`$0$ から $5$ までの数字を使い、三桁の正の整数を作ります。数字を繰り返し使えるとき、何個できますか。`,steps:[
    {title:"",text:m`先頭が $0$ では三桁にならないので、百の位は $1$ から $5$ まで。十の位と一の位には $0$ も使えます。`,tex:m`5\times6^2=180\ \text{個}`,drawing:{kind:"counting-models",task:{mode:"number"}}},
  ]}}
 ],"並べ方を数える"),
 topic("restricted-permutation","条件のある順列","場所が決まるものや、一緒に並べるものから考えます。",[
 "二人が隣り合うなら、その二人を一つのまとまりとして並べます。ただし、まとまりの中にも二つの順序があります。",
 "一人を左端に置くなら、その場所を決めた後に残りを並べます。二人を両端に置くなら、左右の担当も決めます。",
 "「隣り合う」「左端」「両端」では、先に決めるものが違います。"
 ],"条件のある場所やまとまりを先に決め、残りと内部の順序を数えます。",[
 {...S("adjacent","まとまりの内部も並べる","二人をまとめた後も、その中の順序を数える必要があります。",nums.map(n=>adjacent(n))),
  example:{title:"順の決まった二冊を束ねる",prompt:m`本 $A,B,C,D$ を一列に並べます。$A$ が $B$ のすぐ左にくる並べ方は何通りですか。`,steps:[
    {title:"",text:m`$AB$ を束ねると、並べるのは束と $C,D$ の三つ。$BA$ は条件を満たさないので、束の中の順は一通りです。`,tex:m`3!=6\ \text{通り}`,drawing:{kind:"order-patterns",task:{mode:"pair"}}},
  ]}},
 {...S("left-end","一人の場所を固定する","左端は決まっているので、残りの人だけを並べます。",nums.map(n=>ends(n))),
  example:{title:"左端を固定する",prompt:m`本 $A,B,C,D$ を一列に並べます。$A$ が左端の並べ方は何通りですか。`,steps:[
    {title:"",text:m`左端は毎回 $A$ です。その右に並ぶ $B,C,D$ の順だけで決まります。`,tex:m`3!=6\ \text{通り}`,drawing:{kind:"order-patterns",task:{mode:"left"}}},
  ]}},
 {...S("both-ends","左右の担当を決める","両端の二人の順序と、中央の人たちの順序を分けます。",nums.map(n=>ends(n,true))),
  example:{title:"両端を先に決める",prompt:m`本 $A,B,C,D$ を一列に並べます。$A,B$ が両端にくる並べ方は何通りですか。`,steps:[
    {title:"",text:m`左端が $A$ なら右端は $B$。逆もあるので両端は二通りです。どちらでも中央は $CD$ か $DC$ です。`,tex:m`2\times2!=4\ \text{通り}`,drawing:{kind:"order-patterns",task:{mode:"ends"}}},
  ]}}
 ],"並べ方を数える"),
 topic("circular-permutation","円順列","回転すると同じになる並びを、一つの並びとして数えます。",[
 "席に番号のない円卓では、全員が同じだけ回転しても、人どうしの並ぶ順序は変わりません。このページでは回転して一致する並びを同じとします。",
 "一人を基準の位置に固定し、その人から時計回りに残りの人を並べれば、回転による重複を除けます。裏返した並びまで同じとはしません。",
 "席に番号がある場合は、座る人の番号付きの場所が変われば別です。円形に置かれていても、番号付きなら普通の順列として数えます。"
 ],m`正の整数 $n$ に対して、異なる $n$ 人の円順列は $(n-1)!$ 通り。番号付きの $n$ 席への割当は $n!$ 通りです。`,[
 {...S("circle","一人を基準にする","回転で同じになる並びを一度ずつ数えます。",nums.map(n=>circle(n))),
  example:{title:"回して重なる並び",prompt:m`正方形の卓の四隅に $A,B,C,D$ が座ります。回して重なる並びだけを同じとすると、何通りですか。`,steps:[
    {title:"",text:m`回しても $A$ から時計回りに読む順は変わりません。$A$ を左上にそろえ、残り三人の順を決めます。`,tex:m`3!=6\ \text{通り}`,drawing:{kind:"order-patterns",task:{mode:"turn"}}},
  ]}},
 {...S("labelled-seats","番号付きの席を区別する","形が円でも、席番号があれば場所の違いを区別します。",nums.map(n=>circle(n,true))),
  example:{title:"席に番号があれば区別する",prompt:m`正方形の卓の四隅に、番号付きの $4$ 席があります。$4$ 人 $A,B,C,D$ の座り方は何通りですか。`,steps:[
    {title:"",text:m`一つずつずれると $A$ の席は $1$ 番から $2$ 番へ。席が変われば別の並びなので、$A$ の席も選びます。`,tex:m`4\times3!=24\ \text{通り}`,drawing:{kind:"order-patterns",task:{mode:"numbered"}}},
  ]}}
 ],"並べ方を数える"),
 topic("combination","組合せ","選ぶ順番が違っても、同じ組になる場合を数えます。",[
 m`四人 $A,B,C,D$ から二人を選ぶ組は $AB,AC,AD,BC,BD,CD$ の六つです。$AB$ と $BA$ は選ばれた人が同じなので、一つと数えます。`,
 m`順番付きで $r$ 人を選ぶと、同じ組をその $r$ 人の並べ方 $r!$ 回ずつ数えます。そこで $r!$ で割ります。`,
 m`整数 $0\le r\le n$ に対して、組合せの数は $ {}_nC_r=\frac{n!}{r!(n-r)!}$。分母は同じ組の重複を除くためにあります。`,
 "何も選ばない組は一つ、全部を選ぶ組も一つです。また、選ぶものを決めることと、選ばないものを決めることは一対一に対応します。"
 ],"同じ組の中の順序を入れ替えた分だけ、順番付きの数を割ります。",[
 {...S("combination","同じ組の重複を除く","順序を区別しないので、一つの組を何回数えたか考えます。",[[5,3],[4,2],[6,2],[6,4],[7,2],[7,5],[8,3],[8,5],[9,2]].map(([n,r])=>choose(n,r))),
  example:{title:"同じ三冊の並びをまとめる",prompt:m`異なる本 $A,B,C,D,E,F$ から三冊を持っていきます。選び方は何通りですか。`,steps:[
    {title:"",text:m`順に選ぶと $6\times5\times4$ 通り。例えば $A,B,C$ の三冊だけで $3!$ 通りの順があり、どの組もその分だけ重複します。`,tex:m`{}_6C_3=\dfrac{6\times5\times4}{3!}=20`,drawing:{kind:"counting-results",task:{mode:"set"}}},
  ]}},
 {...S("boundary-combination","何も選ばない・全部選ぶ","組を実際に考えると、何も選ばない組も全部を選ぶ組も一つです。",[[4,0],[3,0],[3,3],[5,0],[5,5],[6,0],[6,6],[7,0],[7,7]].map(([n,r])=>choose(n,r))),
  example:{prompt:m`四冊の本があります。一冊も持っていかない場合と、全部持っていく場合の選び方は、それぞれ何通りですか。`,steps:[
    {title:"",text:m`手ぶらなら空の組だけ、全部なら四冊をそろえた組だけです。どちらも一通りです。`,tex:m`{}_4C_0={}_4C_4=1`},
  ]}}
 ],"選び方を数える"),
 topic("order-or-selection","順列と組合せの使い分け","選ばれたものが同じでも、順番や役割が違えば別に数えます。",[
 "本を持っていくだけなら、同じ本の組は一つです。棚に並べるなら、同じ本でも左右の順序が変わると別になります。",
 "「選ぶ」という言葉だけで組合せとは決まりません。発表する順番や役職を決める場合は、選ばれた人が同じでも担当が違えば別です。",
 "一度具体的な二人や二冊を思い浮かべ、入れ替えたものが同じ答えかを確かめます。"
 ],"同じメンバーを入れ替えても同じなら組合せ、順序や役割が変われば別なら順列です。",[
 {...S("choose-method","持っていく組を決める","選んだ順序は、持っていく本の組を変えません。",[[6,2],[5,3],[6,4],[4,2],[7,3],[7,4],[8,2],[8,3],[9,3]].map(([n,r])=>choose(n,r,true))),
  example:{title:"順に取っても一組",prompt:m`カード $1,2,3,4,5$ が一枚ずつあります。二枚の選び方は何通りですか。理由も答えなさい。`,steps:[
    {title:"",text:m`$1$ の次に $2$ を取っても、逆でも同じ二枚です。順に取るとどの組も二度ずつ数えます。`,tex:m`\dfrac{5\times4}{2}=10\ \text{通り}`,drawing:{kind:"counting-results",task:{mode:"keep"}}},
  ]}},
 {...S("arrange-method","選んでから並べる","同じ本でも、左右の順序が変われば別の並びです。",[[6,2],[5,3],[6,4],[4,2],[7,3],[7,4],[8,2],[8,3],[9,3]].map(([n,r])=>chooseOrArrange(n,r))),
  example:{title:"数字の位置を区別する",prompt:m`カード $1,2,3,4,5$ が一枚ずつあります。二枚を並べてできる二桁の整数は何個ですか。理由も答えなさい。`,steps:[
    {title:"",text:m`同じ二枚でも、$12$ と $21$ は別の数です。十の位は五通り、一の位は残る四通りをそのまま数えます。`,tex:m`5\times4=20\ \text{個}`,drawing:{kind:"counting-results",task:{mode:"place"}}},
  ]}}
 ],"選び方を数える"),
 topic("identical-permutation","同じものを含む順列","同じものを入れ替えても変わらない並びを、重ねて数えないようにします。",[
 m`二つの $A$ に仮の番号を付けて $A_1,A_2$ とすると、区別して並べられます。しかし番号を消すと、二つの入れ替えは同じ並びになります。`,
 m`同じ $A$ が $a$ 個、同じ $B$ が $b$ 個あるなら、一つの並びを $a!b!$ 回ずつ数えています。全部を区別した順列を、この回数で割ります。`,
 "格子の最短経路も、一歩ごとに「右」「上」と書けば、同じ文字を含む並びに置き換えられます。一つの経路と一つの文字列が対応することを先に確かめます。"
 ],"同じものに仮の番号を付けて数え、番号を消したときの重複を除きます。",[
 {...S("identical","同じ文字どうしの入れ替えを除く","同じ文字に付けた仮番号の並べ方だけ重複しています。",[[2,1,1],[3,1,1],[2,2,1],[3,2,1],[2,3,0],[4,1,1],[3,3,0],[4,2,0],[2,2,2]].map(([a,b,c])=>identical(a,b,c))),
  example:{title:"二種類の仮番号を外す",prompt:m`$A$ と $B$ が二つずつあります。同じ文字を区別しないとき、四文字の並べ方は何通りですか。`,steps:[
    {title:"",text:m`番号を付けると $4!$ 通り。同じ並びに、$A$ の番号の付け方が二通り、$B$ も二通りあります。`,tex:m`\dfrac{4!}{2!\,2!}=6\ \text{通り}`,drawing:{kind:"counting-results",task:{mode:"letters"}}},
  ]}},
 {...S("paths","一歩ずつ文字に置き換える","経路と、右・上の並びは一対一に対応します。",[[3,2],[2,2],[4,1],[2,3],[3,3],[4,2],[2,4],[5,1],[3,4]].map(([a,b])=>identical(a,b,0,true))),repairExample:identical(5,2,0,true),
  example:{title:"道順を文字の列にする",prompt:m`格子の道は全て通れます。$S$ から右へ五区間、上へ三区間先の $G$ まで、最短経路は何通りですか。`,steps:[
    {title:"",text:m`最短なら右に五歩、上に三歩です。同じ向きの歩みは区別せず、八歩の順で道順が決まります。`,tex:m`\dfrac{8!}{5!\,3!}=56\ \text{通り}`,drawing:{kind:"counting-results",task:{mode:"grid"}}},
  ]}}
 ],"選び方を数える"),
 topic("grouping","組分け","組に名前があるかどうかを確かめて、分け方を数えます。",[
 "赤組と白組に分けるなら、赤組を選ぶと残りが白組になります。赤組と白組を交換すれば別の分け方です。",
 "名前のない同人数の二組では、どちらの組を先に選んでも同じ分割になります。そのままでは二度数えるので、二で割ります。",
 "名前がなくても二人組と三人組なら、人数でどちらの組かを区別できます。二人組を選ぶ方法を二で割ってはいけません。"
 ],"何を交換すると同じ分け方になるかを、組名と人数から確かめます。",[
 {...S("named-groups","組名を区別する","赤組を選ぶことが、一つの分け方と一対一に対応します。",[[2,2],[3,3],[4,4],[2,3],[3,4],[2,4],[4,3],[3,5],[4,5]].map(([a,b])=>groups(a,b,true))),
  example:{title:"時間も含めて決める",prompt:m`$A,B,C,D$ が一対一で、一人一回ずつ試合をします。午前と午後に一試合ずつ組む方法は何通りですか。`,steps:[
    {title:"",text:m`午前に出る二人を選べば、残りが午後です。対戦相手が同じでも、午前と午後が逆なら別の日程です。`,tex:m`{}_4C_2=6\ \text{通り}`,drawing:{kind:"grouping-cases",task:{mode:"times"}}},
  ]}},
 {...S("unnamed-equal","同人数の二組を区別しない","先に選ぶ組を交換しても同じ分割です。", [2,3,4,5,6,7,8,9,10].map(n=>groups(n,n))),
  example:{title:"対戦相手だけで数える",prompt:m`$A,B,C,D$ が一対一で、一人一回ずつ試合をします。試合の順を区別しないとき、対戦は何通りですか。`,steps:[
    {title:"",text:m`$AB$ と $CD$ のどちらを先に選んでも、対戦は同じです。最初の二人を選ぶと各対戦を二度ずつ数えます。`,tex:m`\dfrac{{}_4C_2}{2}=3\ \text{通り}`,drawing:{kind:"grouping-cases",task:{mode:"opponents"}}},
  ]}},
 {...S("unnamed-unequal","人数の違う組を区別する","組の人数が違うので、先に選んだ組は一意に決まります。",[[2,3],[2,4],[2,5],[3,4],[3,5],[2,6],[4,5],[3,6],[4,6]].map(([a,b])=>groups(a,b))),
  example:{title:"人数で組を見分ける",prompt:m`四人を一人組と三人組に分けます。組に名前を付けないとき、分け方は何通りですか。`,steps:[
    {title:"",text:m`一人組を決めると、残りは三人組です。どの分け方でも一人組は一つだけなので、二度数えていません。`,tex:m`{}_4C_1=4\ \text{通り}`},
  ]}}
 ],"選び方を数える"),
 topic("count-complement","全体から引く数え方","求める場合を直接数えにくいときは、含まれない場合を調べます。",[
 "「女子を少なくとも一人含む」の反対は、「女子が一人もいない」です。「男子を含む」ではありません。女子と男子を両方含む場合も求める側に入るからです。",
 m`女子三人・男子四人から三人選ぶなら、全体 $ {}_7C_3$ から男子だけ $ {}_4C_3$ を引いて $31$ 通りです。`,
 m`女子一人・二人・三人に分けても $ {}_3C_1{}_4C_2+{}_3C_2{}_4C_1+{}_3C_3=18+12+1=31$。同じ対象を、重ならない場合に分けて数えています。`,
 "二人が隣り合わない並びも、全体から隣り合う並びを引けば求められます。引く対象が、求める条件のちょうど反対になっているか確認します。"
 ],"全体を決め、求める条件に当てはまらない場合を引きます。",[
 {...S("at-least","一人も含まない場合を引く","女子が$0$人の場合だけを除けば、女子を含むすべての場合が残ります。",[[3,4,3],[2,4,3],[3,3,3],[2,5,3],[4,3,3],[3,5,3],[2,4,2],[4,4,3],[3,4,2]].map(([a,b,r])=>complement(a,b,r))),
  example:{title:"偶数が0枚の組を引く",prompt:m`$1$ から $8$ までのカードが一枚ずつあります。三枚を選ぶとき、偶数を少なくとも一枚含む選び方は何通りですか。`,steps:[
    {title:"",text:m`偶数がない組だけを除きます。奇数 $1,3,5,7$ だけから三枚を選ぶ組です。`,tex:m`{}_8C_3-{}_4C_3=56-4=52`,drawing:{kind:"grouping-cases",task:{mode:"exclude"}}},
  ]}},
 {...S("nonadjacent","隣り合う並びを引く","全体は順列で数え、隣り合う並びは二人をまとめて数えます。",nums.map(n=>adjacent(n,true))),
  example:{title:"隣り合う並びを引く",prompt:m`$A,B,C,D$ の四人が一列に並びます。$A$ と $B$ が隣り合わない並び方は何通りですか。`,steps:[
    {title:"",text:m`全体から二人が隣り合う並びを引きます。二人をまとめると、束と $C,D$ の並べ方は $3!$ 通り。束の中は $AB,BA$ の二通りです。`,tex:m`4!-3!\times2=24-12=12\ \text{通り}`},
  ]}}
 ],"選び方を数える")
];

// Only arithmetic used immediately in the lesson remains in the entry sequence.
// Other readiness questions stay in the exercise bank and review families.
const warmupFamilies:Record<string,string[]>={
 "ma-sum-product":["prep-add","prep-multiply"],
 "ma-changing-options":["prep-add"],"ma-set-count":["prep-add"],
 "ma-permutation":["prep-multiply"],"ma-repeated-choice":["prep-multiply"],
 "ma-restricted-permutation":["prep-multiply"]
};
for(const bank of mathACountingTopics)bank.lesson.warmupIds=(warmupFamilies[bank.lesson.slug]??[]).map(family=>`${bank.lesson.slug}-${family}-1-v1`);

// Chapter check uses explicit family coverage and selected question IDs.
const slug="ma-counting-check";
const sections=["書き出しと数え方","並べ方","選び方と組分け"];
const practiceGroups=sections.map((title,i)=>({id:`part-${i+1}`,title,exerciseIds:[] as string[]}));
const supplements:Lesson["supplements"]=[];
export const mathACheckExercises:Exercise[]=[];
export const mathACheckCoverage:{lesson:string;family:string;sourceIds:string[]}[]=[];
const transfer:Record<string,Q & {review:Q}>={
 "ma-changing-options-unequal-options":{
  ...q("白パンには水かお茶、黒パンには水、お茶、牛乳のどれかを付けます。パンと飲み物を一つずつ選ぶとき、水を付けるセットをパンごとに別々に数えてよいですか。全体の数も答えなさい。",
   "よいです。パンが違えば別のセットなので、$2+3=5$ 通りです。",
   "一つのセットを決めるには、飲み物のほかに何が必要ですか。",
   "白パンと水、黒パンと水は別のセットです。白パンには $2$ 種類、黒パンには $3$ 種類の飲み物が付きます。"),
  review:q("白パンには水だけ、黒パンには水、お茶、牛乳のどれかを付けます。パンと飲み物を一つずつ選ぶとき、「飲み物は $3$ 種類だから、セットも $3$ 通り」でよいですか。理由と全体の数を答えなさい。",
   "いいえ。水のときはパンが $2$ 通りあるので、全部で $2+1+1=4$ 通りです。",
   "飲み物を一つ決めると、パンも決まりますか。",
   "お茶と牛乳は黒パンだけです。水は白パンにも黒パンにも付きます。")
 },
 "ma-circular-permutation-circle":{
  ...q(m`$4$ 人が番号のない円卓を囲み、回転して重なるものだけを同じとします。一人を固定した後、左右を反転した分も除いて $3!\div2$ 通りと考えてよいですか。理由も答えなさい。`,
   "いいえ。一人を固定すれば回転の重複がなくなるので、$3!=6$ 通りです。",
   "固定した人の右隣は、円卓全体を回す場合と左右を反転する場合でどう変わりますか。",
   "回転では右隣の人は同じです。反転では左隣の人が右隣になるので別の配置です。"),
  review:q(m`$5$ 人が番号のない円卓を囲み、回転して重なるものだけを同じとします。一列に並べてから両端をつなぐと考え、$5!\div5$ 通りとしてよいですか。理由も答えなさい。`,
   m`よいです。どの配置も $5$ 回ずつ数えるので、$5!\div5=24$ 通りです。`,
   "円卓の並びを一つ決め、誰から時計回りに読むかを変えてみましょう。",
   "同じ円卓の並びでも、先頭にする人を $5$ 通りから選べるので、一列の並びが $5$ 通りできます。")
 },
 "ma-order-or-selection-arrange-method":{
  ...q(m`異なる本 $5$ 冊から $2$ 冊を選び、棚の左から並べます。「左右を入れ替えると同じ組なので、$5\times4$ を $2$ で割る」という考えは正しいですか。理由と並べ方の数を答えなさい。`,
   m`誤りです。左右の位置で区別するので $5\times4=20$ 通りです。`,
   "左から一冊置くたびに、次に置ける本は一冊減ります。二冊の左右を入れ替えて比べましょう。",
   "左に置く本は $5$ 通り、右は残り $4$ 通りです。例えば $A,B$ の順と $B,A$ の順は、棚の左端の本が違うので別に数えます。"),
  review:q("異なる本 $4$ 冊から $2$ 冊を選び、棚の左から並べます。二冊の組は $6$ 通りです。これを $2$ 倍すれば並べ方の数になりますか。理由も答えなさい。",
   m`なります。どの組にも左右の順が $2$ 通りあるので、$6\times2=12$ 通りです。`,
   "選んだ二冊のうち、一冊を左に置くと、残りは一冊に減ります。左に選べるのは何冊ですか。",
   "一組を $A,B$ とすると、左から $A,B$ と並べる場合と $B,A$ と並べる場合があります。")
 }
};
mathACountingTopics.forEach((bank,i)=>{
 const group=i<4?0:i<8?1:2;
 for(const s of bank.skills){
  const family=`${bank.lesson.slug}-${s.id}`;
  const keys=s.id==="boundary-combination"?[1,2,3,4]:["union","outside"].includes(s.id)?[2,3,4,8]:[2,4,6,8];
  const selected=keys.map(k=>{
   const e=bank.exercises.find(e=>e.id===`${bank.lesson.slug}-${s.id}-${k}-v1`);
   if(!e)throw new Error("Missing chapter decision "+family);return e;
  });
  mathACheckCoverage.push({lesson:bank.lesson.slug,family:s.id,sourceIds:selected.map(e=>e.id)});
  const help=bank.lesson.supplements.find(h=>h.id===s.id)!;
  supplements.push({...help,id:family,title:bank.lesson.title+"："+help.title});
  selected.forEach((e,j)=>{
   const id=`${slug}-${family}-${j+1}-v1`;
   const variant=j===0?transfer[family]:j===3?transfer[family]?.review:undefined;
   mathACheckExercises.push({...(variant?paperFields(s.title,variant):e),id,lesson:slug,family,repair:family,stage:j===3?"review":"practice"});
   if(j!==3)practiceGroups[group].exerciseIds.push(id);
  });
 }
});
orderMathAPractice(practiceGroups,mathACheckExercises,transfer);
// Readiness and guided checks use existing, matched families; no new scoring scheme.
const source=mathACountingTopics.find(b=>b.lesson.slug==="ma-sum-product")!;
const examples=countingOpening.map((entry,i)=>{
 const {family}=entry;
 const skill=source.skills.find(s=>`${source.lesson.slug}-${s.id}`===family);
 if(!skill||"fromChapterBank" in entry)throw Error("Missing counting decision "+family);
 const ready=source.exercises.find(e=>e.id===`${family}-1-v1`);
 if(!ready)throw Error("Missing preparation "+family);
 const id=`${slug}-${skill.id}-guided-v1`;
 mathACheckExercises.push({...ready,id:`${slug}-${skill.id}-ready-v1`,lesson:slug,family,repair:family,stage:"ready"});
 mathACheckExercises.push({...paperFields(entry.title,entry.guided),id,lesson:slug,family,repair:family,stage:"guided"});
 return {id:`example-${i+1}`,title:entry.title,prompt:entry.sample.prompt,steps:entry.sample.steps!,guidedIds:[id]};
});
export const mathACheckLesson:Lesson={slug,title:"場合の数の章末確認",subject:"数学A",chapter:"場合の数",section:"章末確認",description:"何を一通りと数えるかを決め、条件に合う方法で数えます。",basicsTitle:"数える対象と条件を確かめる",
 introduction:["同じ人や物でも、順番・役割・席番号が変われば別に数える場合があります。何を一通りとするかを決めます。","重ならない場合に分けた個数は足します。選択を続けるときは、どの選択にも同じ数の候補が続くことを確かめて掛けます。同じ結果を何度も数えたときは、その重複を除きます。"],
 rule:"入れ替えても同じ結果なら、一つの結果を何回ずつ数えたかで割ります。",guidedAfterExamples:true,
 examples,practiceGroups,supplements};
export const mathAChapter1Lessons=[...mathACountingTopics.map(t=>t.lesson),mathACheckLesson];
export const mathAChapter1Exercises=[...mathACountingTopics.flatMap(t=>t.exercises),...mathACheckExercises];
