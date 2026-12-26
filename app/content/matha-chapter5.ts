import {mathAOpening} from "./matha-opening";
import {topic,chapterCheck,m,skill,q,addRepairExample} from "./matha-authoring";
import type {Q} from "./matha-authoring";
import * as i from "./matha-integer-questions";
const S=(id:string,title:string,why:string,qs:Q[])=>skill(id,title,why,qs[0],qs.slice(1));
const sections=["約数・倍数・余り","互除法と整数解","数の表し方と位置","数学の活用"];
const T=(slug:string,title:string,description:string,intro:string[],rule:string,skills:ReturnType<typeof S>[],section:string,prep=i.integerPrep)=>topic("整数と数学の活用","ma-"+slug,title,description,intro,rule,skills,prep,section);
const pairs=[[18,24],[20,30],[12,18],[16,24],[15,25],[14,21],[24,36],[18,30],[21,35]];
const euclidPairs=[[84,30],[91,35],[119,51],[72,30],[96,36],[105,42],[78,30],[99,36],[130,55]];
const parityPairs=[[0,1],[1,1],[1,0],[0,0],[1,3],[2,1],[3,1],[2,3],[3,3]];
const coprimeReason=m`互いに素な正の整数 $a,b$ と整数 $c$ について、$a$ が $bc$ を割るなら $a$ は $c$ を割ります。理由は、互除法を逆にたどると $au+bv=1$（$u,v$ は整数）と表せることです。両辺に $c$ を掛けると $auc+bvc=c$。左辺の二項はともに $a$ の倍数なので、$c$ も $a$ の倍数です。`;
export const mathAIntegerTopics=[
 T("divisors-primes","約数・倍数・素数","割り切れる関係から、整数の性質を調べます。",[
 m`整数 $a$ が整数 $b$ の倍数とは、ある整数 $k$ で $a=bk$ と書けることです。$b\ne0$ なら、$b$ で割り切れるともいえます。ここでは主に正の約数を扱います。`,
 "約数を探すときは、積になる二数を一組で記録すると抜けを防げます。$0$で割る操作は行いません。負の約数もありますが、「正の約数」を問うときは含めません。",
 "素数は正の約数が一と自分自身の二つだけである、二以上の整数です。一は素数ではありません。この章で自然数という場合は正の整数を指します。"
 ],"何の約数・倍数か、正の範囲かを確かめます。",[
 {...S("positive-divisors","積になる組を探す","片方の因数を見つけたら、相手も記録します。",[12,18,20,24,28,30,36,42,48].map(i.divisors)),
  example:{title:"約数を対にする",prompt:m`$16$ の正の約数をすべて求めましょう。`,steps:[
    {title:"",text:m`両方が $4$ より大きいと積は $16$ を超えます。小さい方を $4$ まで調べ、$4\times4$ の $4$ は一度だけ数えます。`,drawing:{kind:"factor-choices",task:{mode:"pairs"}}},
  ]}},
 {...S("prime-judgment","約数が二つだけか調べる","一を特別に扱い、二以上は小さい素数から試します。",[13,17,21,1,2,25,19,27,29].map(i.prime)),
  example:{title:"平方根も試す理由",prompt:m`$121$ は $2,3,5,7$ のどれでも割り切れません。素数だと言えますか。`,steps:[
    {title:"",text:m`合成数なら平方根以下に素因数があります。$\sqrt{121}=11$ も試すと割り切れるので、素数ではありません。`,tex:m`121=11\times11`},
  ]}}
 ],sections[0]),
 T("prime-factorization","素因数分解と約数・平方数","素数の指数から、約数の数や平方数になる条件を調べます。",[
 "素因数分解は、2以上の整数を素数だけの積に分けることです。分解した積を掛けて元に戻るかも確かめます。",
 m`$72=2^3 3^2$ の正の約数は $2$ の指数を$0$から三、$3$ の指数を$0$から二で選びます。異なる指数の組が異なる約数になるので、個数は $(3+1)(2+1)=12$ です。`,
 "平方数では同じ素因数を二つずつ組にできるため、指数がすべて偶数になります。掛けて平方数にする最小の正の整数を求めるなら、奇数の指数を一つずつ補います。"
 ],"指数の選択には$0$も含め、平方数では偶数にそろえます。",[
 {...S("divisor-count","各指数の選び方を数える","素因数ごとに選んだ指数の組と、約数が一対一に対応します。",[72,60,90,48,36,100,84,54,80].map(n=>i.factorCount(n))),
  example:{title:"指数が0の場合も数える",prompt:m`$675$ を素因数分解し、正の約数がいくつあるか求めましょう。`,steps:[
    {title:"",text:m`まず $675$ を $5$ で二回割ると $27=3^3$ です。`,tex:m`675=3^3\times5^2`},
    {title:"",text:m`指数 $0$ も選べるので、$3$ の累乗は $4$ 通り、$5$ の累乗は $3$ 通りです。表の一マスに約数が一つずつ入り、$4\times3=12$ 個です。`,drawing:{kind:"factor-choices",task:{mode:"choices"}}},
  ]}},
 {...S("square-completion","指数を偶数にそろえる","掛ける数を最小にするには、足りない素因数だけを補います。",[72,48,75,12,18,45,50,108,36].map(n=>i.factorCount(n,true))),
  example:{title:"平方数に足りない因数",prompt:m`$675=3^3\times5^2$ にどんな正の整数を掛けると平方数になりますか。最小のものを求めましょう。`,steps:[
    {title:"",text:m`同じ積を二組作ると、$3$ が一つ余ります。平方数ではどの指数も偶数なので、$3$ を一つ補うのが最小です。`,drawing:{kind:"factor-choices",task:{mode:"square"}}},
  ]}}
 ],sections[0]),
 T("gcd-lcm","最大公約数と最小公倍数","両方を割る数と、両方の倍数になる数を区別します。",[
 "二つの正の整数について、最大公約数は両方を割り切る正の整数のうち最大、最小公倍数は両方の倍数になる正の整数のうち最小です。",
 "素因数の指数を比べると、公約数では両方に含まれる小さい方まで使えます。公倍数では両方を含む必要があるので、大きい方の指数を使います。",
 m`正の二整数では、小さい指数と大きい指数の和は元の二指数の和と同じです。素因数ごとに考えると、最大公約数と最小公倍数の積は、元の二数の積に等しくなります。`
 ],"等分なら両方を割る数、周期の一致なら両方の倍数を探します。",[
 {...S("gcd-lcm-calculation","小さい指数と大きい指数を使う","両方の素因数分解を同じ素数の順にそろえます。",pairs.map(([a,b])=>i.gcdLcm(a,b))),
  example:{title:"素因数をそろえる",prompt:m`$28$ と $42$ の最大公約数と最小公倍数を求めましょう。`,steps:[
    {title:"",text:m`$28$ は $3$ を含まないので $3^0=1$ を入れて比べます。両方を割り切るには、指数は小さい方が上限です。最大公約数は $14$ です。`,drawing:{kind:"common-factors",task:{mode:"minimum"}}},
    {title:"",text:m`両方の倍数にするには、指数は大きい方が下限です。最小公倍数は $84$ です。`,drawing:{kind:"common-factors",task:{mode:"maximum"}}},
  ]}},
 {...S("common-length","余りなく等分する長さを求める","同じ一片の長さが、元の両方の長さを割り切ります。",pairs.map(([a,b])=>i.gcdLcm(a,b,"cut"))),
  example:{title:"切り分ける長さを選ぶ",prompt:m`$28\,\mathrm{cm}$ と $42\,\mathrm{cm}$ の棒を、余りなく同じ長さに切ります。切り口の厚さを無視すると、最長で何 $\mathrm{cm}$ ですか。`,steps:[
    {title:"",text:m`両方を割り切る最大の長さは、最大公約数の $14\,\mathrm{cm}$。それぞれ $2$ 本と $3$ 本に分かれます。`,drawing:{kind:"common-factors",task:{mode:"rods"}}},
  ]}},
 {...S("common-period","次に一致する時刻を求める","同時に始まった時点から、両周期の倍数を探します。",pairs.map(([a,b])=>i.gcdLcm(a,b,"period"))),
  example:{title:"次の同時点灯を探す",prompt:m`$28$ 分おきと $42$ 分おきに光る二つの信号が、今、同時に光りました。次にそろうのは何分後ですか。`,steps:[
    {title:"",text:m`次にそろうまでの時間は、両方の周期の正の公倍数です。最小公倍数の $84$ 分後にそろいます。`,drawing:{kind:"common-factors",task:{mode:"signals"}}},
  ]}}
 ],sections[0]),
 T("quotient-remainder","整数の商と余り","割られる数を、割る数・商・余りで表します。",[
 m`整数 $a$ を正の整数 $b$ で割ると、整数 $q,r$ を用いて $a=bq+r,\ 0\leqq r<b$ と書けます。この $q$ が商、$r$ が余りです。`,
 m`負の数も同じ約束です。$-7=3\times(-3)+2$ なので、三で割る商は負の三、余りは二です。$-7=3\times(-2)-1$ は等式として正しくても、余りが$0$以上という条件に合いません。`,
 "割られる数を超えない最大の倍数と、その次の倍数を考えます。下側の倍数からの差を取ると、余りは$0$以上、割る数未満になります。"
 ],"元の数に戻ることと、余りの範囲の両方を確かめます。",[
 {...S("positive-remainder","正の数の商と余りを求める","割る数の倍数を取り、残りが小さくなるまで調べます。",[[23,5],[29,4],[31,6],[24,4],[37,5],[42,8],[35,6],[47,7],[50,9]].map(([a,b])=>i.division(a,b))),
  example:{title:"余りが大きすぎるとき",prompt:m`$17=5\times2+7$ です。$17$ を $5$ で割るとき、商は $2$、余りは $7$ でよいですか。`,steps:[
    {title:"",text:m`余りは $0$ 以上 $5$ 未満です。$7$ から $5$ を一組分けると、$15$ からの差は $2$。商は $3$、余りは $2$ です。`,drawing:{kind:"remainder-shift",task:{mode:"positive"}}},
  ]}},
 {...S("negative-remainder","負の数でも余りを0以上にする","商を一つ小さくすると、余りは割る数の分だけ増えます。",[[-7,3],[-11,4],[-14,5],[-12,4],[-17,6],[-20,7],[-9,5],[-23,6],[-25,4]].map(([a,b])=>i.division(a,b))),
  example:{title:"余りが負になるとき",prompt:m`$-17=5\times(-3)-2$ です。$-17$ を $5$ で割るとき、余りを $0$ 以上 $5$ 未満にするには？`,steps:[
    {title:"",text:m`$-15$ からだと左へ $2$。一つ手前の倍数 $-20$ から測ると右へ $3$ です。商は $-4$、余りは $3$ です。`,drawing:{kind:"remainder-shift",task:{mode:"negative"}}},
  ]}}
 ],sections[0]),
 T("parity-proofs","偶数・奇数の式による説明","整数を文字で表し、いつでも成り立つ理由を説明します。",[
 m`偶数は $2m$、奇数は $2m+1$（$m$ は整数）と表します。別々の整数を扱うなら、$m,n$ のように別の文字を使います。同じ文字を使うと、その二数の関係まで限定してしまいます。`,
 m`例えば偶数と奇数の和は $2m+(2n+1)=2(m+n)+1$。$m+n$ が整数だから奇数です。「二倍の何か」に直すだけでなく、その中が整数だと説明します。`,
 "いくつかの数を試すことは確認にはなりますが、すべての整数についての証明にはなりません。文字の式で同じ形になることを示します。"
 ],"結論に合う、二倍の整数またはそれに一を足した形を作ります。",[
 {...S("parity-sum","和を偶数・奇数の形にする","二つの整数の文字を混同せず、括弧内の整数性まで書きます。",[...parityPairs.slice(0,2),[3,4],...parityPairs.slice(3)].map(([a,b])=>i.parity(a,b))),
  example:{title:"二つの奇数の置き方",prompt:m`二つの奇数の和を表すとき、どちらも同じ整数 $m$ を使って $2m+1$ と置いてよいですか。`,steps:[
    {title:"",text:m`同じ $m$ では $3$ と $5$ のように異なる組を表せません。整数 $m,n$ を別々に選べば、同じ数の組も異なる数の組も表せます。`,tex:m`(2m+1)+(2n+1)`},
  ]}},
 {...S("parity-product","積を展開して二でまとめる","積のすべての項を展開してから、偶数部分をまとめます。",[parityPairs[0],[1,5],...parityPairs.slice(2)].map(([a,b])=>i.parity(a,b,true))),
  example:{title:"展開する必要はあるか",prompt:m`$m,n$ は整数です。$(2m)(2n+3)$ は偶数ですか。展開せずに説明しましょう。`,steps:[
    {title:"",text:m`初めの因数に $2$ があるので、残りが整数かを見ます。$m(2n+3)$ は整数だから、積は偶数です。`,tex:m`(2m)(2n+3)=2\{m(2n+3)\}`},
  ]}}
 ],sections[0]),
 T("remainder-classification","余りによる整数の分類","割った余りで整数を分け、すべての場合を調べます。",[
 m`整数を三で割る余りは $0,1,2$ のいずれかです。したがって整数は $3k,3k+1,3k+2$（$k$ は整数）に分類できます。負の整数も含まれます。`,
 "平方の余りを調べるなら、各形を二乗して割る数の倍数を取り出します。元の余りを全部調べたことが、場合分けを尽くした理由です。",
 m`奇数の平方と八の関係には、さらに連続整数の積を使います。$(2k+1)^2-1=4k(k+1)$ で、$k,k+1$ の一方は偶数なので、この差は八の倍数です。`
 ],"どの整数も入る分類を作り、各場合を式で確かめます。",[
 {...S("given-remainder-square","余りの形を代入して二乗する","割る数の倍数の部分と、範囲内の余りを分けます。",[[1,3],[3,5],[0,5],[1,4],[2,4],[3,4],[0,4],[1,5],[2,5]].map(([r,d])=>i.squareRemainder(r,d))),
  example:{title:"余りの範囲まで戻す",prompt:m`整数 $n$ を $6$ で割ると $5$ 余ります。$n^2$ を $6$ で割った余りは？`,steps:[
    {title:"",text:m`整数 $k$ を使って $n=6k+5$ と置きます。二乗すると、最後の $25$ 以外は $6$ の倍数です。`,tex:m`n^2=6(6k^2+10k)+25`},
    {title:"",text:m`$25$ は余りには大きすぎます。$6$ を四回引くと $1$。$0\leqq 1<6$ なので、余りは $1$ です。`,drawing:{kind:"residue-steps",task:{mode:"subtract"}}},
  ]}},
 {...S("all-square-remainders","元の余りを全部調べる","各場合を展開し、可能な余りに実例もあるか確認します。",[i.squareClassification(3),i.squareClassification(4),i.squareClassification(5),
  q("整数の平方を四で割った余りが二になることはありますか。理由を説明しなさい。","ありません。平方の余りは$0$か一です。","元の整数の偶奇に分けます。",m`$k$ を整数とすると、偶数 $2k$ の平方は $4k^2$。奇数 $2k+1$ の平方は $4(k^2+k)+1$。どちらも余りは二になりません。`),
  q("整数の平方を四で割った余りが三になることはありますか。理由を説明しなさい。","ありません。平方の余りは$0$か一です。","偶数と奇数を二乗した式で、四の倍数を取り出します。",m`$k$ を整数とすると、$(2k)^2=4k^2$、$(2k+1)^2=4(k^2+k)+1$。すべての整数を二分類したので、余りが三になる場合はありません。`),
  i.squareClassification(2)]),
  example:{title:"平方の余りを絞る",prompt:m`整数の平方を $6$ で割った余りは何通りですか。すべて挙げましょう。`,steps:[
    {title:"",text:m`整数 $n$ を $6$ で割った商を $k$、余りを $r$ とします。$n=6k+r$ を二乗すると、$r^2$ だけ調べればよいと分かります。`,tex:m`n^2=6(6k^2+2kr)+r^2`},
    {title:"",text:m`$r$ は $0$ から $5$ まで。$r^2$ を $6$ で割ると、余りは $0,1,3,4$ の $4$ 通りです。$n=r$ とすれば、どれも実際に現れます。`,drawing:{kind:"residue-steps",task:{mode:"classify"}}},
  ]}},
 {...S("consecutive-product","連続する二整数の積を使う","連続する二つの整数のうち、一方は偶数です。",[1,3,5,7,9].map(i.oddSquare)),
  repairExample:q(m`整数 $k$ に対して $3k(k+1)$ はなぜ $6$ の倍数ですか。`,m`$3k(k+1)=6v$ と書けるからです。`,
   m`$k$ と $k+1$ の偶奇に注目します。`,m`$k,k+1$ の一方が偶数なので、整数 $v$ を使って $k(k+1)=2v$ と書けます。`),
  repairCheckNumber:3,
  example:{title:"足りない因数を探す",prompt:m`$u$ は整数です。$6u^2+6u+5$ を $12$ で割った余りは、いつも $5$ ですか。`,steps:[
    {title:"",text:m`先頭の二項をくくると $6u(u+1)$ です。$12$ の倍数と示すには、あと一つ $2$ が必要です。`,tex:m`6u^2+6u+5=6u(u+1)+5`},
    {title:"",text:m`連続する $u,u+1$ の一方は偶数です。整数 $v$ を使って $u(u+1)=2v$ と書けるので、余りはいつも $5$ です。`,tex:m`6\times 2v+5=12v+5`},
  ]}}
 ],sections[0]),
 T("divisibility-digits","桁を使った倍数の判定","位ごとに数を分け、倍数を見分ける理由を考えます。",[
 m`三桁の正の整数なら $100a+10b+c=3(33a+3b)+(a+b+c)$。したがって三で割った余りは各桁の和と同じです。$a$ は一から九、$b,c$ は$0$から九です。`,
 m`九についても、$0$以上の整数 $k$ に対して $10^k-1$ が九の倍数なので、各桁の和と余りが同じです。桁が増えても同じ理由が使えます。`,
 "四の倍数の判定は別です。百の位以上の部分が四で割り切れるため、下二桁だけを調べます。各桁の和で判定してはいけません。"
 ],"大きい位の項から、割る数の倍数の部分を取り出します。",[
 {...S("digit-sum-rule","各桁の和で三・九を調べる","十の累乗が、一と同じ余りをもつことを使います。",[[534,3],[725,3],[432,9],[728,9],[123,3],[819,9],[504,9],[247,3],[1008,9]].map(([n,d])=>i.digitRule(n,d))),
  example:{title:"各桁の和が残る理由",prompt:m`$756$ は $9$ の倍数ですか。各桁の和を使える理由も考えましょう。`,steps:[
    {title:"",text:m`$100=9\times11+1$、$10=9+1$。$9$ の倍数を引くと各桁の和 $7+5+6=18$。これも $9$ の倍数なので割り切れます。`,transfer:{"source":"\\textcolor{#176c82}{7}\\cdot100+\\textcolor{#936114}{5}\\cdot10+\\textcolor{#6851a0}{6}","target":"9(7\\cdot11+5)+\\textcolor{#176c82}{7}+\\textcolor{#936114}{5}+\\textcolor{#6851a0}{6}","parts":[{"tex":"7","color":"#176c82"},{"tex":"5","color":"#936114"},{"tex":"6","color":"#6851a0"}]}},
  ]}},
 {...S("last-two-rule","下二桁で四を調べる","百の位以上は四の倍数なので、残る二桁だけを見ます。",[1316,1422,2024,1234,2512,1800,1736,2026,1012].map(n=>i.digitRule(n,4))),
  example:{title:"下二桁を見る理由",prompt:m`$756$ の各桁の和は $18$ です。$18$ が $4$ の倍数でないので、$756$ も $4$ の倍数でないと言えますか。`,steps:[
    {title:"",text:m`言えません。$100$ が $4$ の倍数なので、百の位を除いて下二桁を調べます。$56=4\times14$ だから、$756$ は $4$ の倍数です。`,tex:m`756=4\times175+56`},
  ]}}
 ],sections[0]),
 T("euclidean-algorithm","ユークリッドの互除法","割る数と余りに置き換え、最大公約数を求めます。",[
 m`正の整数 $a,b$ について、整数 $q,r$ を用いて $a=bq+r,\ 0\leqq r<b$ と表します。$a,b$ の公約数は $r=a-bq$ も割ります。逆に $b,r$ の公約数は $a=bq+r$ も割ります。公約数が同じなので、最大公約数も変わりません。`,
 "大きい二数を、割る数と余りという小さい組に置き換えて繰り返します。余りは$0$以上の整数で、割り算を繰り返すたびに小さくなるので、いつか$0$になります。",
 "余りが $0$ なら割る数が割られる数を割り切るので、この二数の最大公約数は割る数です。公約数は途中で変わらないため、元の二数でも同じ最大公約数です。"
 ],"公約数を変えずに、小さい二数へ置き換えます。",[
 {...S("euclid-calculation","割り算を繰り返す","前の割る数を次に割られる数へ、余りを次の割る数へ移します。",euclidPairs.map(([a,b])=>i.euclid(a,b))),
  example:{title:"残った長方形に移る",prompt:m`$64$ と $24$ の最大公約数を、互除法で求めましょう。`,steps:[
    {title:"",text:m`$64=24\times2+16$。一辺 $24$ の正方形を二つ取ると、残る長方形の辺は $24$ と $16$ です。`,drawing:{kind:"euclidean-cut",task:{mode:"cut"}}},
    {title:"",text:m`$24=16\times1+8$。さらに $16=8\times2$ で余りは $0$。最後に割った数 $8$ が最大公約数です。`,drawing:{kind:"euclidean-cut",task:{mode:"finish"}}},
  ]}},
 {...S("euclid-reason","公約数が変わらない理由を示す","元から余りへ、余りから元へという二方向を説明します。",euclidPairs.map(([a,b])=>i.invariant(a,b))),
  example:{title:"元に戻して確かめる",prompt:m`$64,24$ の公約数は $16=64-24\times2$ も割ります。これだけで $24,16$ と公約数が同じと言えますか。`,steps:[
    {title:"",text:m`逆向きも必要です。$24,16$ を割り切る数は、正方形を戻した長さ $64=24\times2+16$ も割ります。これで両方の公約数が一致します。`,drawing:{kind:"euclidean-cut",task:{mode:"restore"}}},
  ]}}
 ],sections[1]),
 T("linear-diophantine","一次不定方程式の整数解","一組の整数解から、ほかの解をすべて表します。",[
 m`最大公約数が1である二整数を、互いに素といいます。$3x+5y=1$ の一解は $(2,-1)$。差を取ると $3(x-2)=-5(y+1)$。三と五が互いに素なので、$x-2$ は五の倍数です。$x=2+5t,y=-1-3t$（$t$ は整数）と表せます。`,
 coprimeReason,
 m`一解が見つけにくいときは互除法を逆にたどります。$5=3+2,\ 3=2+1$ から $1=3-(5-3)=2\cdot3-5$ です。共通因数がある式は先に割ります。ただし右辺がその因数で割り切れないなら解はありません。`,
 "式へ代入して確かめるだけでなく、任意の解がこの形になる理由も必要です。一つの解とすべての解を区別します。"
 ],"一解との差を取り、互いに素という条件を使って全解を表します。",[
 {...S("all-integer-solutions","一解との差から全解を表す","まず一組の解を探します。その解の式を引くと、残りの解がどれだけずつ変わるかを調べられます。",[[3,5,1],[2,3,1],[3,4,1],[2,5,1],[4,5,1],[3,5,2],[9,15,12],[6,14,2],[5,7,1]].map(([a,b,c])=>i.integerSolutions(a,b,c))),
  example:{title:"解が動く幅を求める",prompt:m`$6x+10y=80$ の整数解をすべて求めましょう。`,steps:[
    {title:"",text:m`$2$ で割ると $3x+5y=40$。$x=0$ と置いて一組 $(0,8)$ が見つかります。この組の式を引きます。`,tex:m`3x=-5(y-8)`},
    {title:"",text:m`$3$ と $5$ は互いに素です。$3x$ が $5$ の倍数なので、$x$ は $5$ の倍数です。整数 $t$ で表します。`,tex:m`x=5t,\qquad y=8-3t`},
    {title:"",text:m`$x$ を $5$ 増やすたびに $y$ を $3$ 減らすと、元の式の左辺の増減は $30-30=0$。逆向きにも進めて、どの整数 $t$ でも解になります。`,drawing:{kind:"lattice-solutions",task:{mode:"step"}}},
  ]}},
 {...S("no-integer-solutions","共通因数から解なしを示す","左辺全体を割る数は右辺も割らなければなりません。",[[6,9,4],[4,6,3],[6,10,5],[8,12,6],[9,15,7],[10,15,8],[8,14,3],[12,18,5],[14,21,8]].map(([a,b,c])=>i.integerSolutions(a,b,c,true))),
  example:{title:"右辺だけを変える",prompt:m`$6x+10y=81$ に整数解はありますか。`,steps:[
    {title:"",text:m`$x,y$ が整数なら、左辺は必ず偶数です。右辺の $81$ は奇数なので、整数解はありません。`,tex:m`6x+10y=2(3x+5y)`},
  ]}}
 ],sections[1]),
 T("integer-count-conditions","整数解と個数の条件","整数解のうち、個数として使えるものを選びます。",[
 "個数を表す文字では、整数という条件に加え、$0$を認めるか、両方一以上かを確認します。無制限の整数解をそのまま個数の答えにはできません。",
 m`$2x+3y=12$ では $y$ は偶数なので、整数 $t$ を用いて $y=2t,x=6-3t$ と表せます。非負なら $0\leqq t\leqq2$ なので三組。両方正なら $0<t<2$ で一組です。`,
 "値が小さいときは、一方の個数の範囲を決めて順に調べる方法も確実です。調べた範囲が全候補を含む理由を残します。"
 ],"整数の条件と、$0$を含むかどうかを両方確かめます。",[
 {...S("nonnegative-solutions","0も含めて個数を調べる","一方の個数の上限を先に求めれば、すべてを調べられます。",[12,10,14,15,16,18,20,11,13].map(c=>i.countSolutions(2,3,c))),
  example:{title:"使わない種類も認める",prompt:m`$6\,\mathrm{g}$ のおもり $x$ 個と $10\,\mathrm{g}$ のおもり $y$ 個で $80\,\mathrm{g}$ にします。$0$ 個も認めると、組 $(x,y)$ は？`,steps:[
    {title:"",text:m`$6x+10y=80$ を $2$ で割ると $3x+5y=40$。$3x$ は $5$ の倍数なので、$x$ は $5$ の倍数です。`,tex:m`x=5t,\quad y=8-3t\quad(t\in\mathbb Z)`},
    {title:"",text:m`$x=5t\geqq0$、$y=8-3t\geqq0$ より、整数 $t$ は $0,1,2$。軸上の $(0,8)$ も含む $3$ 通りです。`,drawing:{kind:"lattice-solutions",task:{mode:"nonnegative"}}},
  ]}},
 {...S("positive-solutions","両方正という条件を残す","$0$を含む解を、最後に紛れ込ませないようにします。",[12,10,14,15,16,18,20,11,13].map(c=>i.countSolutions(2,3,c,true))),
  example:{title:"両方を使うとき",prompt:m`$6\,\mathrm{g}$ のおもり $x$ 個と $10\,\mathrm{g}$ のおもり $y$ 個で $80\,\mathrm{g}$ にします。両方使うと何通りですか。`,steps:[
    {title:"",text:m`$6x+10y=80$ より $x=5t,\ y=8-3t$。$x>0,\ y>0$ なら整数 $t$ は $1,2$ だけで、$2$ 通りです。`,drawing:{kind:"lattice-solutions",task:{mode:"positive"}}},
  ]}}
 ],sections[1]),
 T("terminating-recurring","有限小数と循環小数","約分後の分母に注目して、小数表示を調べます。",[
 m`分数を有限小数で表せるなら、分母を $10^n=2^n5^n$ にできます。既約で正の分母に二・五以外の素因数がなければ、逆にこの形へそろえられます。`,
 "必ず先に約分します。約分前に分母に三が見えても、消えるなら有限小数になることがあります。",
 "割り算の余りは分母未満の整数で有限種類です。$0$で終わらなければ、同じ余りから同じ計算が繰り返され、循環小数になります。循環小数は無理数ではありません。"
 ],"まず既約分数にし、分母を十の累乗にできるか調べます。",[
 {...S("finite-criterion","約分した分母を調べる","既約であることが判定の前提です。",[[7,40],[21,60],[14,35],[7,12],[5,18],[9,24],[8,30],[3,6],[11,25]].map(([a,b])=>i.decimal(a,b))),
  example:{title:"分母が同じでも",prompt:m`$\frac{14}{56}$ と $\frac{12}{56}$ のうち、有限小数で表せるのはどちらですか。`,steps:[
    {title:"",text:m`約分後の分母を比べます。$\frac14$ は分母を $100$ にできるので、有限小数 $0.25$ です。`,tex:m`\frac{14}{56}=\frac14=\frac{25}{100}`},
    {title:"",text:m`有限小数なら、分母を $10$ の累乗にできます。約分しても分母に $7$ が残ると、$10$ の累乗を割り切れないので有限小数になりません。`,tex:m`\frac{12}{56}=\frac3{14},\qquad14=2\times7`},
  ]}},
 {...S("recurring-to-fraction","循環部分をそろえて引く","同じ小数部分が引き算で消えるように桁を動かします。",[3,6,12,27,45,81,18,24,36].map(i.recurring)),
  example:{title:"何倍するとそろうか",prompt:m`$x=0.373737\ldots$ は $37$ の繰り返しです。何倍してから $x$ を引けば、小数部分が消えますか。`,steps:[
    {title:"",text:m`$10$ 倍では小数部分は $73$ の繰り返しです。二桁分ずらして $100$ 倍すると、$37$ の繰り返しがそろいます。`,drawing:{kind:"decimal-shift",task:{mode:"hundreds",pair:37}}},
    {title:"",text:m`小数部分が等しいので、差は整数部分の差 $37$ です。両辺を $99$ で割ると分数で表せます。`,tex:m`99x=37\quad\Longrightarrow\quad x=\frac{37}{99}`},
  ]}}
 ],sections[2],i.decimalPrep),
 T("binary-notation","位取りと二進法","各桁が表す数を確かめ、数の表し方を変えます。",[
 "十進法では右から一・十・百の位、二進法では一・二・四・八の位です。位が左へ移るたび、その位の一個が表す量が二倍になります。二進法で使う数字は$0$と一です。",
 "十進法から二進法へは、二で割った余りで一の位が決まり、商に残りの上位桁が入ります。繰り返し割り、余りを最後から読む理由はここにあります。",
 "二進法の足し算では、同じ位が二個になると上の位の一個に繰り上がります。$0$は値がないだけでなく、桁の位置を保つ役割も持ちます。"
 ],"桁の重みを確かめ、割り算の余りと下位桁を対応させます。",[
 {...S("binary-read","各桁の重みを足す","$0$の桁を飛ばしても、残る桁の位置は詰めません。",[11,6,9,8,12,21,14,17,18].map(n=>i.binary(n))),
  example:{title:"途中の0が表すもの",prompt:m`$11001_{(2)}$ を十進法で表しましょう。`,steps:[
    {title:"",text:m`右端から位の重みは $1,2,4,8,16$。$0$ の列も飛ばさず、$1$ がある位の重みだけを足します。`,drawing:{kind:"binary-places",task:{mode:"read"}}},
  ]}},
 {...S("binary-write","余りを逆順に読む","最初の余りが、最も右の桁です。",[13,10,12,11,14,15,18,19,20].map(n=>i.binary(n,true))),
  example:{title:"最初の余りは右端へ",prompt:m`十進法の $22$ を二進法で表しましょう。`,steps:[
    {title:"",text:m`$2$ で割ると、余りが一の位、商が残りの部分です。商をさらに $2$ で割り、余りを右から並べます。`,drawing:{kind:"binary-places",task:{mode:"write"}}},
  ]}},
 {...S("binary-add","二になったら繰り上げる","繰り上がってきた一も、次の位で足します。",[[5,3],[3,1],[7,1],[5,5],[6,3],[9,3],[7,3],[6,6],[9,5]].map(([a,b])=>i.binaryAdd(a,b))),
  example:{title:"次の位でも二つそろう",prompt:m`$1011_{(2)}+101_{(2)}$ を二進法で計算しましょう。`,steps:[
    {title:"",text:m`同じ位の $1$ が二つで、左隣の $1$ 一つ分です。その位に $0$ を書き、繰り上げた $1$ も次の列で足します。`,drawing:{kind:"binary-places",task:{mode:"carry"}}},
  ]}}
 ],sections[2]),
 T("coordinates-space","平面・空間の座標","原点・軸・順序を決め、数の組で点の位置を表します。",[
 m`平面の点 $(2,-1)$ は、原点から $x$ 方向に二、$y$ 方向に負の一の位置です。順序を逆にすると別の点になります。軸の向きと単位を先に決めます。`,
 m`空間では三つの互いに垂直な軸を使い、$(x,y,z)$ と表します。$z=0$ なら $xy$ 平面、$y=0$ なら $xz$ 平面、$x=0$ なら $yz$ 平面上です。`,
 "軸上では二つの成分が$0$です。原点は三成分とも$0$なので、三つの座標軸と三つの座標平面のすべてに属します。一つだけと決めつけません。"
 ],"$0$になっている成分を見て、軸と平面を区別します。",[
 {...S("coordinate-plane","0になる成分を探す","例えば $x=0$ なら、点は $yz$ 平面上にあります。",[[3,0,-2],[0,2,4],[2,-1,0],[0,0,0],[1,2,3],[-3,0,2],[0,-2,3],[4,1,0],[0,0,2]].map(([x,y,z])=>i.coordinate(x,y,z))),
  example:{title:"動かない方向を探す",prompt:m`空間の直交座標で、点 $P(3,2,0)$ がある座標平面をすべて答えましょう。`,steps:[
    {title:"",text:m`原点から $x$ 方向に $3$、$y$ 方向に $2$ 進みます。$0$ なのは $z$ 座標だけなので、$xy$ 平面だけにあります。`,drawing:{kind:"coordinate-planes",task:{mode:"plane"}}},
  ]}},
 {...S("coordinate-axis","二成分が0かを確かめる","軸では、残る一方向だけに動けます。",[[2,0,0],[0,-3,0],[0,0,4],[0,0,0],[2,3,0],[-4,0,0],[0,5,0],[0,0,-2],[1,0,3]].map(([x,y,z])=>i.coordinate(x,y,z,true))),
  example:{title:"二つの平面が交わる所",prompt:m`点 $P(3,2,0)$ の $x$ 座標を $0$ にします。移った点 $Q$ がある座標軸と座標平面をすべて答えましょう。`,steps:[
    {title:"",text:m`$Q(0,2,0)$ は $y$ 軸上です。$z=0$ なので $xy$ 平面、$x=0$ なので $yz$ 平面にもあります。`,drawing:{kind:"coordinate-planes",task:{mode:"axis"}}},
  ]}}
 ],sections[2]),
 T("mathematics-activities","等分とゲームに使う整数","簡単な場合を調べ、見つけた規則が成り立つ理由を考えます。",[
 "長方形を同じ正方形で敷き詰めるには、一辺が縦横の両方を割り切る必要があります。最大公約数は、実際の等分に使える量です。",
 "一回に一個か二個取り、最後を取った人が勝つ石取りでは、小さい個数から双方の手を調べます。一個・二個なら今取って勝ち、三個ならどちらを取っても相手が残りを取ります。",
 "三の倍数個を相手へ渡し、相手が一個なら二個、二個なら一個と返せば、再び三の倍数個を渡せます。偶然勝った実験ではなく、相手のどちらの手にも対応できる理由で説明します。"
 ],"数を調べて見つけた規則が、次の一手でも保たれるか確かめます。",[
 {...S("square-tiling","同じ正方形で敷き詰める","一辺の最大値を求めてから、縦横の枚数を掛けます。",pairs.map(([a,b])=>i.tiling(a,b))),
  example:{title:"最も大きな正方形で敷く",prompt:m`縦 $30$、横 $42$ の長方形を、辺に沿って同じ正方形で敷き詰めます。一辺を最大の整数にすると何枚必要ですか。`,steps:[
    {title:"",text:m`一辺は縦も横も割り切るので、最大で $6$。縦 $5$ 枚、横 $7$ 枚で $5\times7=35$ 枚です。`,drawing:{kind:"integer-activity",task:{mode:"tiles"}}},
  ]}},
 {...S("stone-strategy","相手の二通りの手に備える","手番を渡すときの残りを三の倍数にそろえます。",[7,8,6,10,11,9,13,14,12].map(i.stones)),
  example:{title:"後手が合わせる数",prompt:m`石が $15$ 個あります。二人で交互に $1$ 個か $2$ 個ずつ取り、最後を取った人が勝ちます。後手は必ず勝てますか。`,steps:[
    {title:"",text:m`先手の取り方は二通りです。どちらでも後手が合わせて $3$ 個にできます。`,drawing:{kind:"integer-activity",task:{mode:"stones"}}},
    {title:"",text:m`毎回、二人の合計を $3$ 個にすれば、後手は自分の $5$ 回目に最後の石を取れます。`,tex:m`15\to12\to9\to6\to3\to0`},
  ]}}
 ],sections[3])
];
// Preparation stays available in records; only the operation used next is shown.
const warmupByTopic:Record<string,string[]>={
 "ma-divisors-primes":["division-prep"],
 "ma-prime-factorization":["multiply-prep"],
 "ma-gcd-lcm":["division-prep"],
 "ma-quotient-remainder":["division-prep"],
 "ma-parity-proofs":[],
 "ma-remainder-classification":["division-prep"],
 "ma-divisibility-digits":["division-prep"],
 "ma-euclidean-algorithm":["division-prep"],
 "ma-linear-diophantine":[],
 "ma-integer-count-conditions":[],
 "ma-terminating-recurring":["division-prep"],
 "ma-binary-notation":["division-prep"],
 "ma-coordinates-space":[],
 "ma-mathematics-activities":["division-prep"]
};
for(const bank of mathAIntegerTopics) bank.lesson.warmupIds=warmupByTopic[bank.lesson.slug].map(id=>`${bank.lesson.slug}-${id}-1-v1`);
mathAIntegerTopics.find(b=>b.lesson.slug==="ma-linear-diophantine")!.lesson.supplements.find(h=>h.id==="all-integer-solutions")!.text+="\n"+coprimeReason;
addRepairExample(mathAIntegerTopics,"ma-divisors-primes","prime-judgment",i.prime(1));
addRepairExample(mathAIntegerTopics,"ma-divisors-primes","prime-judgment",i.prime(21));
addRepairExample(mathAIntegerTopics,"ma-terminating-recurring","finite-criterion",i.decimal(1,6));
addRepairExample(mathAIntegerTopics,"ma-coordinates-space","coordinate-plane",i.coordinate(0,0,0));
addRepairExample(mathAIntegerTopics,"ma-coordinates-space","coordinate-axis",i.coordinate(0,0,0,true));
addRepairExample(mathAIntegerTopics,"ma-mathematics-activities","stone-strategy",i.stones(6));
function divisorParity(even:boolean):Q{
 return q(m`$72=2^3\times3^2$ の正の約数のうち${even?"偶数":"奇数"}は何個ありますか。`,
  m`$${even?9:3}$ 個です。`,
  "偶数か奇数かは、どの素因数を使うかで決まりますか。",
  (even?"偶数には $2$ が必要なので、$2$ の指数は $1,2,3$ の $3$ 通りです。":"奇数は $2$ を含まないので、$2$ の指数は $0$ の $1$ 通りです。")+m`$3$ の指数は $0,1,2$ の $3$ 通り。よって $${even?3:1}\times3=${even?9:3}$ 個です。`);
}
function decimalPair(second:boolean):Q{
 return q((second?m`$\frac{2}{15}$ と $\frac{3}{15}$`:m`$\frac{9}{30}$ と $\frac{10}{30}$`)+" のうち、有限小数で表せる方を選び、理由を答えなさい。",
  (second?m`$\frac{3}{15}$`:m`$\frac{9}{30}$`)+" です。約分後の分母に $2,5$ 以外の素因数が残らないからです。",
  "同じ分母でも、分子によってどの素因数を約分できるかが変わります。",
  second?m`$\frac{2}{15}$ の分母には $3$ が残ります。$\frac{3}{15}=\frac15$ の分母には $5$ だけが残ります。`:m`$\frac{9}{30}=\frac{3}{10}$ の分母は $2\times5$。$\frac{10}{30}=\frac13$ の分母には $3$ が残ります。`);
}
function firstStone(n:16|17):Q{
 return q(m`石が $${n}$ 個あります。交互に $1$ 個か $2$ 個取り、最後の石を取ると勝ちです。先手が最初に $1$ 個取った後、両者が最善を尽くすとどちらが勝ちますか。理由も答えなさい。`,
  n===16?"先手です。後手に毎回 $3$ の倍数個を渡せます。":"後手です。次に $1$ 個取れば先手に毎回 $3$ の倍数個を渡せます。",
  "最初の一手の後、残りを $3$ の倍数にして相手に渡せるのはどちらですか。",
  (n===16?"残りは $15$ 個です。先手は":"残りは $16$ 個です。後手は $1$ 個取って $15$ 個を渡し、")+ "相手が $1$ 個なら $2$ 個、$2$ 個なら $1$ 個と返せば、二人で毎回 $3$ 個ずつ減らし、最後の石を取れます。");
}
const check=chapterCheck("整数と数学の活用","ma-integers-check",mathAIntegerTopics,sections,mathAOpening.integers,{
 "ma-divisors-primes-prime-judgment":[1,2,3,4,7,8],
 "ma-remainder-classification-consecutive-product":[1,2,3,4],
 "ma-remainder-classification-all-square-remainders":[1,2,3,4,5],
 "ma-coordinates-space-coordinate-plane":[1,2,3,4,5,6,7,8],
 "ma-coordinates-space-coordinate-axis":[1,2,3,4,7,8],
 "ma-mathematics-activities-stone-strategy":[1,2,3,4,7,8]
},{
 "ma-integer-count-conditions-positive-solutions":{...i.countSolutions(2,3,14,true,true),review:i.countSolutions(2,3,26,true,true)},
 "ma-integer-count-conditions-nonnegative-solutions":{...i.countSolutions(2,3,14,false,true),review:i.countSolutions(2,3,26,false,true)},
 "ma-prime-factorization-divisor-count":{...divisorParity(true),review:divisorParity(false)},
 "ma-terminating-recurring-finite-criterion":{...decimalPair(false),review:decimalPair(true)},
 "ma-mathematics-activities-stone-strategy":{...firstStone(17),review:firstStone(16)}
},{
 "ma-divisors-primes-positive-divisors":i.divisors(50),
 "ma-divisors-primes-prime-judgment":i.prime(37)
});
// The original supplement solves 17 and 21. Both now belong to the
// independent chapter work. Keep the definition and use a fresh pair.
const primeCard=check.lesson.supplements.find(s=>s.id==="ma-divisors-primes-prime-judgment")!;
delete primeCard.answerExerciseId;
Object.assign(primeCard,{
 text:m`素数は、正の約数がちょうど二つある正の整数です。$1$ は正の約数が一つです。合成数なら平方根以下の素因数があるので、そこまでの素数を試します。`,
 check:m`$31$ は素数ですか。理由も答えなさい。`,
 answer:m`$\sqrt{31}<6$ です。$2,3,5$ のどれでも割り切れないので、$31$ は素数です。`,
 additionalExamples:[{title:m`$35$ は素数ですか。`,text:m`$35=5\times7$ と分けられるので、素数ではありません。`}],
});
export const mathAChapter5Lessons=[...mathAIntegerTopics.map(b=>b.lesson),{
 ...check.lesson,
 basicsTitle:"割り算で残るもの",
 description:"商と余り、素因数に注目して整数の条件を読みます。",
 introduction:["正の整数を二つの因数の積にすると、約数を対にして探せます。","割る数と余りの組に移ると、数は小さくなっても公約数は同じです。"],
 rule:"正の整数で割った余りは、その整数の倍数を足し引きしても変わりません。"
}];
export const mathAChapter5Exercises=[...mathAIntegerTopics.flatMap(b=>b.exercises),...check.exercises];
