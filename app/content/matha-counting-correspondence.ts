import type {FormulaLesson,FormulaStep} from './formula-correspondence';
const m=String.raw;
const view=(kind:string,stage:number):FormulaStep['diagram']=>({kind:'ma-counting-'+kind,stage,animated:kind==='circle'||kind==='combination'});
export const mathACountingCorrespondence:Record<string,FormulaLesson>={
 'ma-listing':{
  title:'一つの枠が、一つの組',goal:'行と列に沿って、すべての組を調べます。',check:'',
  steps:[
   {label:'行を一つ固定',text:m`シャツ $3$ 枚と帽子 $2$ 個から一つずつ選びます。まずシャツ $1$ に帽子を一つずつ組み合わせます。`,formulas:[],diagram:view('listing',0)},
   {label:'残りの行を埋める',text:'一つの行ではシャツの番号を固定し、帽子の番号だけを変えます。表の一枠が一組です。',formulas:[],diagram:view('listing',1)},
   {label:'一組ずつ数えた全体',text:m`各行に $2$ 組ずつ、全部で $3$ 行あります。すべての枠を一度ずつ数えます。`,formulas:[],diagram:view('listing',2)}
  ]
 },
 'ma-sum-product':{
  title:'単品とセット',goal:'足す場合と掛ける場合の違いを見ます。',check:'',
  steps:[
   {label:'別々の場合を合わせる',text:m`パン $3$ 種類と飲み物 $2$ 種類。一品だけなら、選び方が重ならないので足します。`,formulas:[],diagram:view('sum-product',0)},
   {label:'一つずつ組にする',text:m`同じ品物から、一つずつ選びます。パン $1$ と組み合わせられる飲み物は $2$ 種類です。`,formulas:[],diagram:view('sum-product',1)},
   {label:'同じ個数ずつある',text:m`どのパンにも飲み物が $2$ 通りずつ。各行の組の数が同じなので、掛け算で数えられます。`,formulas:[],diagram:view('sum-product',2)}
  ]
 },
 'ma-changing-options':{
  title:'一の位で場合分け',goal:'二桁の偶数を、重ならない場合に分けます。',check:'',
  steps:[
   {label:'一の位が0',text:m`$0,1,2,3$ のカードから異なる二枚で二桁の偶数を作ります。一の位が $0$ なら、十の位は $1,2,3$ です。`,formulas:[],diagram:view('changing',0)},
   {label:'一の位が2',text:m`一の位が $2$ なら、十の位は $1,3$。$0$ は先頭に置けず、$2$ はもう使っています。`,formulas:[],diagram:view('changing',1)},
   {label:'場合ごとの個数を足す',text:m`偶数の一の位は $0$ か $2$。この二通りは重ならないので、個数を足します。`,formulas:[],diagram:view('changing',2)}
  ]
 },
 'ma-set-count':{
  title:'重なりを一度だけ数える',goal:'共通部分を一度だけ数えます。',check:m`全体 $20$ 人。犬好き $12$ 人、猫好き $9$ 人、両方好き $5$ 人です。`,
  steps:[
   {label:'重ならない部分に分ける',text:m`全体 $20$ 人のうち、犬好きは $12$ 人、猫好きは $9$ 人、両方好きな人は $5$ 人です。それぞれから $5$ 人を引くと、犬だけは $12-5=7$ 人、猫だけは $9-5=4$ 人です。`,condition:"",formulas:[],diagram:view('sets',0)},
   {label:'二つの人数を足す',text:m`$12+9$ には、共通する $5$ 人が二回含まれます。`,formulas:[],diagram:view('sets',1)},
   {label:'一回分を引く',text:'共通部分の一回分を引くと、少なくとも一方が好きな人を一人ずつ数えたことになります。',formulas:[],diagram:view('sets',2)},
   {label:'どちらも好きでない人',text:m`どちらも好きでない人は、全体から犬か猫の少なくとも一方が好きな $16$ 人を除いた残りです。`,formulas:[],diagram:view('sets',3)}
  ]
 },
 'ma-permutation':{
  title:'場所ごとの候補数',goal:'積の各因子が何を数えているか見ます。',check:'',
  steps:[
   {label:'一番目の人',text:m`$5$ 人から $3$ 人を選び、発表順を決めます。一人一度だけ発表します。最初は $5$ 人の誰でも選べます。`,formulas:[],diagram:view('permutation',0)},
   {label:'使った人を除く',text:m`一番目が誰でも、二番目の候補は残る $4$ 人。その二人を除くと三番目は $3$ 人です。`,formulas:[],diagram:view('permutation',1)},
   {label:'三つの場所を決める',text:m`一番目から順に候補の数を掛けます。選ばれなかった $2$ 人の順序は決めません。`,formulas:[],diagram:view('permutation',2)},
   {label:'階乗の式とつなぐ',text:m`最初の $3$ 人が同じでも、残り $2$ 人を入れ替えると $5!$ では別に数えます。この $2!$ で割ります。`,formulas:[m`{}_5P_3=5\times4\times3`,m`=\frac{5!}{2!}=60`]}
  ]
 },
 'ma-repeated-choice':{
  title:'先頭と再使用の条件',goal:'各桁の候補を別々に確かめます。',check:'',
  steps:[
   {label:'先頭も0にできる',text:m`数字 $0,1,2,3$ を繰り返し使って、三桁の暗証番号を作ります。先頭も $0$ でよいので、各桁の候補は四つです。`,formulas:[],diagram:view('repeated',0)},
   {label:'候補は減らない',text:m`先頭がどの数字でも、残りの二桁はそれぞれ $4$ 通り。三つの桁の候補数を掛けます。`,formulas:[],diagram:view('repeated',1)},
   {label:'三桁の整数に変える',text:m`同じ数字で三桁の正の整数を作るときも、繰り返し使えます。ただし先頭に $0$ は置けないので、先頭だけ $3$ 通りです。`,formulas:[],diagram:view('repeated',2)}
  ]
 },
 'ma-restricted-permutation':{
  title:'隣り合う二人をまとめる',goal:'隣り合う二人を一つの対象として数えます。',check:m`異なる $4$ 人 $A,B,C,D$ を一列に並べ、$A,B$ が隣り合う場合です。`,
  steps:[
   {label:'二人を一つにまとめる',text:m`$4$ 人 $A,B,C,D$ を一列に並べます。$A,B$ を隣り合わせるには、二人をまとめて $C,D$ と並べます。`,condition:"",formulas:[],diagram:view('adjacent',0)},
   {label:'外側の並び',text:m`三つの対象は異なるので、外側の並びは $3!=6$ 通りです。`,formulas:[],diagram:view('adjacent',1)},
   {label:'それぞれに内部の二通り',text:m`まとまりの位置ごとに、中の順序は $AB$ と $BA$ の二通り。どの並びも一度ずつできます。`,formulas:[],diagram:view('adjacent',2)}
  ]
 },
 'ma-circular-permutation':{
  title:'回転の重複を除く',goal:'一人を基準にして、回転による重複を除きます。',check:'',
  steps:[
   {label:'一人から順に読む',text:m`$A,B,C,D$ の四人が、席に番号のない円卓に座ります。回転で重なる並びは同じとし、裏返しは区別します。`,formulas:[],diagram:view('circle',0)},
   {label:'全員を同じだけ回す',text:m`全員を回しても、$A$ から時計回りに読めば、$B,C,D$ の順は変わりません。`,formulas:[],diagram:view('circle',1)},
   {label:'基準の人を固定',text:m`$A$ を基準に固定し、残る $3$ 人の時計回りの順序だけを決めます。`,formulas:[],diagram:view('circle',2)},
   {label:'席に番号がある場合',text:m`番号付きの席では、回すと座る席が変わります。$A$ の席も選ぶ必要があります。`,formulas:[],diagram:view('circle',3)}
  ]
 },
 'ma-combination':{
  title:'同じ組の並びをまとめる',goal:'組合せで割る理由を確かめます。',check:'',
  steps:[
   {label:'順番を付けて選ぶ',text:m`異なる $4$ 人から二人組を作ります。まず順に選ぶと、一人目は $4$ 通り、二人目は $3$ 通りです。`,formulas:[],diagram:view('combination',0)},
   {label:'同じ二人をまとめる',text:m`$AB$ と $BA$ は同じ組です。各枠に $2!$ 通りずつ並びが入ります。`,formulas:[],diagram:view('combination',1)},
   {label:'一組につき一回にする',text:m`並びの総数を、一組に入る並びの数で割ります。`,formulas:[],diagram:view('combination',2)},
   {label:'選ぶ人数をrに広げる',text:m`同じ $r$ 人を並べる順序は $r!$ 通り。$0\le r\le n$ の整数なら、順列の数を $r!$ で割れます。`,formulas:[m`{}_nC_r=\frac{{}_nP_r}{r!}`,m`=\frac{n!}{r!(n-r)!}`]}
  ]
 },
 'ma-order-or-selection':{
  title:'入れ替えると別か',goal:'順序を区別するか、実際の二つを比べます。',check:'',
  steps:[
   {label:'持っていく本の組',text:m`異なる四冊 $A,B,C,D$ から二冊を持っていきます。$A,B$ の順に選んでも、$B,A$ の順に選んでも、持っていく本は同じです。`,formulas:[],diagram:view('order',0)},
   {label:'棚に置いた並び',text:m`今度は二冊を本棚に並べます。左に $A$、右に $B$ と、左に $B$、右に $A$ は別の並びです。`,formulas:[],diagram:view('order',1)},
   {label:'一組の内部を数えるか',text:m`$4$ 冊から選ぶ二冊組は $6$ 通り。どの組にも左右を入れ替えた二つの並びがあります。`,formulas:[m`{}_4C_2=6`,m`{}_4P_2={}_4C_2\times2!=12`]}
  ]
 },
 'ma-identical-permutation':{
  title:'仮番号を消すと同じ',goal:'同じものの入れ替えによる重複を除きます。',check:'同じ文字どうしは区別しません。',
  steps:[
   {label:'仮番号を付ける',text:m`二つの $A$ に番号を付けると、$A_1,A_2,B,C$ は区別でき、並びは $4!$ 通りです。`,formulas:[],diagram:view('identical',0)},
   {label:'仮番号を消す',text:m`$A_1,A_2$ だけを入れ替えた二列は、番号を消すと同じです。どの並びも $2!$ 回ずつ数えています。`,formulas:[],diagram:view('identical',1)},
   {label:'重複を割る',text:'一つの並びに対応する仮番号の付け方で割ります。',formulas:[],diagram:view('identical',2)},
   {label:'経路を歩く順序へ',text:m`右へ $3$ 回、上へ $2$ 回進む最短経路は、五つの歩く向きの順序と一対一に対応します。`,formulas:[],diagram:view('path',0)},
   {label:'同じ向きどうしの入れ替え',text:m`右の三歩に付けた仮番号の $3!$ 通りと、上の二歩の仮番号の $2!$ 通りが、同じ経路に対応します。`,formulas:[],diagram:view('path',1)}
  ]
 },
 'ma-grouping':{
  title:'同じ分割をまとめる',goal:'組分けで割る必要があるか確かめます。',check:'',
  steps:[
   {label:'先に選ぶペア',text:m`$A,B,C,D$ を二人ずつに分けます。左が先に選んだ二人、右が残りの二人です。`,formulas:[],diagram:view('grouping',0)},
   {label:'名前がない二組',text:m`組名がなければ、先に $AB$ を選んでも $CD$ を選んでも同じ分け方です。二つずつまとめます。`,formulas:[],diagram:view('grouping',1)},
   {label:'組名がある場合',text:m`赤組と白組を交換すると別の結果です。赤組の二人を選べば白組も決まります。`,formulas:[],diagram:view('grouping',2)},
   {label:'人数が違う場合',text:m`五人を二人組と三人組に分けます。人数で区別でき、二人組を選べば残りが決まるので、$2$ で割りません。`,formulas:[m`{}_5C_2=10`]}
  ]
 },
 'ma-count-complement':{
  title:m`女子が少なくとも一人いる組を数える`,goal:'求める条件とその反対で、全体を分けます。',check:m`女子 $3$ 人・男子 $4$ 人から $3$ 人を選びます。`,
  steps:[
   {label:'全体を分ける',text:m`女子 $3$ 人、男子 $4$ 人から $3$ 人を選びます。組に入る女子の人数は $0,1,2,3$ のいずれかです。`,condition:"",formulas:[],diagram:view('complement',0)},
   {label:'少なくとも一人',text:m`求めるのは女子が $1,2,3$ 人の組。除くのは女子が $0$ 人、つまり全員男子の組だけです。`,formulas:[],diagram:view('complement',1)},
   {label:'全体から反対を引く',text:m`七人から三人を選ぶ全ての組から、男子四人だけで作れる組を引きます。`,formulas:[],diagram:view('complement',2)},
   {label:'分けて足す方法と比べる',text:m`直接数えるなら、女子と男子の選び方を掛け、女子の人数ごとに足します。`,formulas:[],diagram:view('complement',3)}
  ]
 }
};
