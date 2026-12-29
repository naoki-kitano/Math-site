import type {FormulaLesson,FormulaStep} from './formula-correspondence';
import {comb,f} from "./matha-authoring";
import {initialBag,redDrawProbability,drawPaths,firstTree,drawFraction} from "../lib/draw-bag";
const m=String.raw;
const {red,blue}=initialBag,total=red+blue;
const allPairs=comb(total,2),redPairs=comb(red,2);
const bag=m`赤玉 $${red}$ 個と青玉 $${blue}$ 個`;
const fraction=(n:number,d:number)=>drawFraction(n,d,"frac");
const tree=drawPaths(firstTree);
const mixedSum=tree.selected.map(leaf=>fraction(leaf.ways,tree.denominator)).join("+");
const picture=(kind:string,stage:number):FormulaStep['diagram']=>({kind:'ma-probability-'+kind,stage,animated:kind==='posterior'||kind==='replacement'});
export const mathAProbabilityCorrespondence:Record<string,FormulaLesson>={
 'ma-events':{title:'全結果から、条件に合う結果を残す',goal:'試行と事象を対応させます。',check:'',steps:[
  {label:'一つの結果',text:m`結果が偶然に決まり、同じ条件で繰り返せる操作が試行です。硬貨を二回投げると、表裏と裏表は別の結果です。`,formulas:[],diagram:picture('events',0)},
  {label:'事象に含まれる結果',text:'「表がちょうど一回」という条件に合う二列を集めます。この結果の集まりが事象です。',formulas:[],diagram:picture('events',1)}
 ]},
 'ma-equally-likely':{title:'玉の色も同じ確率？',goal:'数える対象を確かめます。',check:'',steps:[
  {label:'等確率な結果',text:m`${bag}から一個を引きます。どの玉も、選ばれる確率は $${fraction(1,total)}$ です。`,formulas:[],diagram:picture('equal',0)},
  {label:'同じ色を集める',text:m`赤は $${red}$ 通り、青は $${blue}$ 通りです。${red===blue?"どちらも同じ確率です。":(red>blue?"赤":"青")+"の方が出やすくなります。"}`,formulas:[],diagram:picture('equal',1)},
  {label:'個数を割合へ',text:'分母も分子も、等確率で選ばれる玉の個数です。',formulas:[m`P(\text{赤})=${fraction(red,total)}`,m`P(\text{青})=${fraction(blue,total)}`]}
 ]},
 'ma-probability-count':{title:'二個の組で数える',goal:'場合の数を確率に対応させます。',check:'',steps:[
  {label:'全体の単位',text:m`${bag}から二個を同時に引きます。どの組も等確率です。両方とも赤の確率を求めます。`,formulas:[],diagram:picture('pairs',0)},
  {label:'条件に合う組',text:m`赤二個の組は $${redPairs}$ 通り。$R_1$ と $R_2$ は、順序を変えても同じ組です。`,formulas:[],diagram:picture('pairs',1)},
  {label:'同じ単位の比',text:'分母は全体から二個を選ぶ組数、分子は赤玉だけから二個を選ぶ組数です。',formulas:[m`P(\text{赤二個})=\frac{{}_{${red}}C_2}{{}_{${total}}C_2}=${fraction(redPairs,allPairs)}`]}
 ]},
 'ma-probability-complement':{title:'「少なくとも一回」の反対を除く',goal:'余事象を全体と対応させます。',check:'',steps:[
  {label:'確率の範囲',text:m`必ず起こる事象の確率は $1$、起こり得ない事象の確率は $0$ です。`,formulas:[m`0\leqq P(A)\leqq1`]},
  {label:'全体を決める',text:'公平な硬貨を $2$ 回投げます。初めにどちらが出ても次は表と裏が等確率なので、$4$ 列は等確率です。',formulas:[],diagram:picture('complement',0)},
  {label:'起こらない場合を除く',text:m`「少なくとも一回表」から外れるのは、裏裏の一列だけです。`,formulas:[],diagram:picture('complement',1)},
  {label:'残る確率',text:'求める事象とその余事象は重ならず、合わせると全体になります。',formulas:[m`P(\text{少なくとも一回表})`,m`=1-P(\text{全部裏})=1-\frac14=\frac34`]}
 ]},
 'ma-probability-union':{title:'重なりは一度だけ数える',goal:'和事象の式と重複を対応させます。',check:'',steps:[
  {label:'一方を数える',text:m`$1$～$12$ のカードを等確率で一枚引きます。$2$ または $3$ の倍数になる確率は？ まず $2$ の倍数は六枚です。`,formulas:[],diagram:picture('union',0)},
  {label:'もう一方も数える',text:m`$3$ の倍数は四枚。六枚に足すと、$6,12$ を二度ずつ数えます。`,formulas:[],diagram:picture('union',1)},
  {label:'共通部分を一度引く',text:m`両方に含まれる $6,12$ を一度ずつ引けば、条件に合う各カードを一度だけ数えられます。`,formulas:[m`P(A\cup B)=\frac{6+4-2}{12}=\frac23`],diagram:picture('union',2)},
  {label:'公式の各項',text:m`共通部分の確率を引けば、和事象の確率になります。排反なら引く項は $0$ です。`,formulas:[m`P(A\cup B)+P(A\cap B)`,m`=P(A)+P(B)`]}
 ]},
 'ma-probability-tree':{title:'掛ける枝と足す経路',goal:'枝と終点を確率の式に対応させます。',check:'',steps:[
  {label:'一つの経路',text:'袋から一個引き、戻してよく混ぜ、もう一個引きます。各玉は等確率です。違う色が出る確率を求めます。',formulas:[],diagram:picture('tree',0)},
  {label:'終点の確率',text:m`最初に赤を引く確率は $${fraction(firstTree.red,tree.total)}$。戻して混ぜるので、そのうち $${fraction(firstTree.blue,tree.total)}$ が次に青を引く経路です。`,formulas:[],diagram:picture('tree',1)},
  {label:'必要な経路を合わせる',text:'違う色になるのは赤・青と青・赤。二つは同時には起きないので、確率を足します。',formulas:[m`${mixedSum}=${f(tree.numerator,tree.denominator)}`],diagram:picture('tree',2)}
 ]},
 'ma-replacement':{title:'玉を戻すと、確率は？',goal:'戻す操作の有無を確率に対応させます。',check:'',steps:[
  {label:'引く前',text:m`${bag}から、一個ずつ二回引きます。毎回、袋の中のどの玉も等確率です。`,formulas:[redDrawProbability(0)],diagram:picture('replacement',0)},
  {label:'戻さない',text:'引いた赤玉を戻さないと、袋の中の赤玉と玉の総数が一個ずつ減ります。',formulas:[redDrawProbability(1)],diagram:picture('replacement',1)},
  {label:'戻す',text:'赤玉を戻してよく混ぜると、赤玉と玉の総数が元に戻ります。',formulas:[redDrawProbability(2)],diagram:picture('replacement',2)}
 ]},
 'ma-independent-trials':{title:'二つの条件が重なるマス',goal:'独立な試行の積を組の数で確かめます。',check:'',steps:[
  {label:'第一の条件',text:m`公平なさいころを独立に二回投げます。一回目が $4$ 以上で、二回目が $3$ の倍数になる確率は？ まず一回目の条件に合う三行を選びます。`,formulas:[],diagram:picture('independent',0)},
  {label:'第二の条件',text:m`二回目が $3$ の倍数になる二列を選びます。三行と二列が重なるのは $6$ マスです。`,formulas:[],diagram:picture('independent',1)},
  {label:'個数の積と確率の積',text:m`一回目に何が出ても、二回目のどの目も等確率です。全 $36$ マスが等確率なので、行と列の割合を掛けます。`,formulas:[m`\frac{3\times2}{6\times6}=\frac36\times\frac26=\frac16`]}
 ]},
 'ma-repeated-trials':{title:'並びの数と確率',goal:'反復試行の公式の二つの役割を分けます。',check:'',steps:[
  {label:'一つの並び',text:'公平な硬貨を独立に三回投げます。表が二回出る並びの一つは「表・表・裏」です。',formulas:[],diagram:picture('repeated',0)},
  {label:'表の位置を選ぶ',text:'表の位置が違えば別の結果です。三か所から表の二か所を選びます。',formulas:[m`{}_3C_2=3`],diagram:picture('repeated',1)},
  {label:'同じ確率を集める',text:'どの並びも表二回、裏一回で、確率は同じです。一つの並びの確率を三倍します。',formulas:[m`{}_3C_2\left(\frac12\right)^2\frac12=\frac38`],diagram:picture('repeated',2)},
  {label:'公式の役割',condition:m`$0<p<1$、$n$ は正の整数、$k$ は $0\leqq k\leqq n$ を満たす整数です。`,text:m`$n$ 回の独立な試行で、毎回の成功確率を $p$ とします。成功 $k$ 回、失敗 $n-k$ 回の確率を並び順に掛け、並びの数を掛けます。`,formulas:[m`\underbrace{\vphantom{(}{}_nC_k}_{\text{並びの数}}\times\underbrace{p^k(1-p)^{n-k}}_{\text{一通りの確率}}`]}
 ]},
 'ma-conditional-probability':{title:'条件で分母が変わる',goal:'条件付き確率の分母を見える形にします。',check:'',steps:[
  {label:'元の全体',text:m`$1$～$6$ のカードから一枚を等確率で引きます。番号が $3$ 以上と分かったとき、偶数である確率は？`,formulas:[],diagram:picture('conditional',0)},
  {label:'条件に合う全体',text:m`$3$ 以上なので $1,2$ は除きます。残る四枚を新しい全体とします。`,formulas:[],diagram:picture('conditional',1)},
  {label:'その中の事象',text:m`残った四枚のうち、偶数は $4,6$ の二枚。条件に合うものに絞って求めた確率を、条件付き確率といいます。`,formulas:[m`P_{\text{3以上}}(\text{偶数})=\frac24=\frac12`],diagram:picture('conditional',2)},
  {label:'公式と対応させる',text:m`条件を $A$、調べる事象を $B$ とします。$P(A)$ で割るので、条件が起こる確率は $0$ より大きい必要があります。`,formulas:[m`P_A(B)=\frac{P(A\cap B)}{P(A)}`,m`P(A)>0`]}
 ]},
 'ma-probability-multiplication':{title:'事象の確率と、その条件での確率',goal:'与えられた二つの確率を、乗法定理へ対応させます。',check:m`$P(A)>0$。独立である必要はありません。`,steps:[
  {label:'条件付き確率から',text:'条件付き確率の式で、分母の確率を両辺に掛けます。',formulas:[m`P_A(B)=\frac{P(A\cap B)}{P(A)}`,m`P(A\cap B)=P(A)P_A(B)`]},
  {label:'各確率の役割へ入れる',text:m`全体のうち $A$ が $\frac35$、その中で $B$ が $\frac12$。二つを掛けると共通部分の割合です。`,formulas:[],motion:{source:m`\overbrace{\color{#176c82}{\frac35}}^{P(A)}\quad\overbrace{\color{#936114}{\frac12}}^{P_A(B)}`,target:m`P(A\cap B)={\color{#176c82}{\frac35}}\cdot{\color{#936114}{\frac12}}`,parts:[{tex:m`\color{#176c82}{\frac35}`,color:'#176c82'},{tex:m`\color{#936114}{\frac12}`,color:'#936114'}]}},
  {label:'積を求める',text:m`二つ目に掛けたのは、$A$ が起きたと分かったときの $B$ の確率です。`,formulas:[m`P(A\cap B)=\frac3{10}`]}
 ]},
 'ma-independent-exclusive':{title:'排反と独立の違い',goal:'排反と独立を別々に判断します。',check:'',steps:[
  {label:'共通部分を見る',text:'公平なさいころを一回投げます。偶数と奇数に共通する目はないので、二つの事象は排反です。',formulas:[m`P(A\cap B)=0`],diagram:picture('exclusive',0)},
  {label:'確率の積と比べる',text:m`偶数と分かれば奇数の確率は $0$ になります。もとの確率と異なるので独立ではありません。`,formulas:[m`P(A)P(B)=\frac12\times\frac12=\frac14`,m`P(A\cap B)\ne P(A)P(B)`]},
  {label:'共通部分があっても独立',text:m`今度は $B$ を「$3$ の倍数」に替えます。共通する $6$ が出る確率は二つの確率の積と一致するので、$A$ と $B$ は独立です。`,formulas:[m`P(A\cap B)=\frac16=\frac12\times\frac13`],diagram:picture('exclusive',2)},
  {label:'条件を区別する',text:m`排反なら共通部分の確率は $0$。両方の確率が正なら、積と一致せず独立ではありません。一方の確率が $0$ なら積も $0$ で、独立です。`,formulas:[m`P(A),P(B)>0\Rightarrow{P(A)P(B)>0}`]}
 ]},
 'ma-posterior-probability':{title:'二つの箱に入った玉',goal:'引いた玉の色から、どちらの箱を選んだかを考えます。',check:'',steps:[
  {label:'箱と玉',text:m`友だちが箱 $A$ を $\frac13$、箱 $B$ を $\frac23$ の確率で選びます。その箱から、どの玉も同じ確率で一つ引きます。`,formulas:[],diagram:picture('posterior',0),
   question:m`選んだ箱は見えず、赤玉だけが見えました。この玉が箱 $A$ から出た確率は？`},
  {label:'選ばれやすさを丸の数で表す',text:m`どちらの箱も玉は $5$ 個。箱 $B$ は $A$ の $2$ 倍選ばれやすいので、$B$ の玉一つを丸二つで表します。`,formulas:[],diagram:picture('posterior',1)},
  {label:'赤だけを集める',text:m`見えたのは赤玉なので、青玉を除きます。残る赤は箱 $A$ から $3$ 個分、箱 $B$ から $4$ 個分です。`,formulas:[],diagram:picture('posterior',2)},
  {label:'赤の中で比べる',text:m`赤の $7$ 個分を全体とすると、そのうち箱 $A$ からは $3$ 個分です。`,formulas:[m`P_{\text{赤}}(A)=\frac{3}{3+4}=\frac37`],diagram:picture('posterior',3)}
 ]},
 'ma-expected-value':{title:'同じ値を集め、値と確率を一組にする',goal:'期待値を確率で重み付けした平均として読みます。',check:'',steps:[
  {label:'等確率な六つの結果',text:m`等確率な六つの結果に、得点 $0,0,0,2,2,5$ が一つずつ対応します。`,formulas:[],diagram:picture('mean',0)},
  {label:'同じ得点をまとめる',text:'同じ得点に属する確率を足します。得点の種類を三つ並べても、三分の一ずつではありません。',formulas:[],diagram:picture('mean',1)},
  {label:'重み付きの平均',text:'各得点にその確率を掛けて足すと、もとの六つの結果の平均と同じ量になります。',formulas:[m`0\times\frac12+2\times\frac13+5\times\frac16`,m`=\frac32`]},
  {label:'一回の値とは違う',text:m`期待値は $\frac32$ 点ですが、一回に出る得点は $0,2,5$ のいずれかです。`,formulas:[]}
 ]},
 'ma-expected-profit':{title:'費用は、当たりにも外れにも掛かる',goal:'受取額と利益を対応させます。',check:m`くじを一回引くたびに $100$ 円を払います。`,steps:[
  {label:'受取額',text:m`四本のくじはどれも同じ確率で引きます。一本は当たりで $600$ 円、残る三本は外れで $0$ 円です。`,formulas:[],diagram:picture('profit',0)},
  {label:'各結果から費用を引く',text:'利益は受取額から費用を引いた額です。外れたときにも参加費を引きます。',formulas:[],diagram:picture('profit',1)},
  {label:'利益の期待値',text:'各利益にその確率を掛けます。受取額の期待値から費用を引いても同じです。',formulas:[m`500\times\frac14+(-100)\times\frac34=50`,m`600\times\frac14-100=50`]},
  {label:'平均と損の確率',text:m`期待利益 $50$ 円は平均です。一回では $500$ 円か $-100$ 円になり、$\frac34$ の確率で損をします。`,formulas:[]}
 ]},
};
