import {B,S,m,q,nums,checked,finish} from "./mathb-authoring";
import {worked} from "./mathb-worked";
const chapter="漸化式と数学的帰納法",sec=["隣の項から次の項へ","和と項の関係","すべての自然数への証明"];

function update(a:number, multiply=false) {
 const r=multiply?2:1, d=multiply?1:3, values=[a];
 for(let i=0;i<3;i++) values.push(r*values[i]+d);
 const working=values.slice(1).map((v,i)=>m`$a_{${i+2}}=${multiply?m`2\times`:""}${values[i]}+${d}=${v}$。`).join(" ");
 return worked(checked("recurrence-values",[a,r,d],values[3],
  m`$a_1=${a},\ a_{n+1}=${multiply?"2":""}a_n+${d}\ (n\ge1)$ から、第 $4$ 項まで書きなさい。`,
  m`$${values.join(",")}$。`, "求めた値が、次の回の入力です。",working),
  working, m`初項から並べると $${values.join(",")}$。`);
}

function accumulated(a:number, odd=false) {
 const delta=odd?"2k+1":"k", increase=odd?"n^2-1":m`\frac{n(n-1)}2`;
 const result=odd?m`n^2+${a-1}`:m`${a}+\frac{n(n-1)}2`;
 const prompt=m`$a_1=${a},\ a_{n+1}=a_n+${odd?"2n+1":"n"}\ (n\ge1)$ の一般項を求めなさい。`;
 const answer=m`$a_n=${result}\ (n\ge1)$。`;
 return worked(q(prompt,answer,"初項から目的の項までに通る差を足します。",""),
  m`第 $n$ 項へは $n-1$ 回進むので、$n\ge2$ では $a_n-a_1=\sum_{k=1}^{n-1}(${delta})$。`,
  m`差の和は $${odd?m`2\cdot\frac{n(n-1)}2+(n-1)=`:""}${increase}$。初項 $${a}$ を戻すと $a_n=${result}$。$n=1$ でも $${a}$ となります。`);
}

function affine(a:number, negative=false) {
 const p=negative?-2:2, c=negative?3:1, L=negative?1:-1;
 const shift=negative?"-1":"+1", factor=a-L;
 const result=negative?m`${factor===1?"":factor}(-2)^{n-1}+1`:m`${factor}\cdot2^{n-1}-1`;
 const prompt=m`$a_1=${a},\ a_{n+1}=${p}a_n+${c}\ (n\ge1)$ の一般項を求めなさい。`;
 const answer=m`$a_n=${result}\ (n\ge1)$。`;
 return worked(q(prompt,answer,"更新しても変わらない値を、両辺から引きます。",""),
  m`$L=${p}L+${c}$ を解くと $L=${L}$。この等式を漸化式から引けば、$a_{n+1}${shift}=${p}(a_n${shift})$。`,
  m`$b_n=a_n${shift}$ は初項 $${factor}$、公比 $${p}$ の等比数列。$b_n=${factor}(${p})^{n-1}$ なので、$a_n=b_n${negative?"+1":"-1"}=${result}\ (n\ge1)$。`);
}

function fromSum(c:number, linear=false) {
 const expr=linear?`${c}n+1`:`n^2+${c}n`;
 const prompt=m`$S_n=a_1+\cdots+a_n=${expr}\ (n\ge1)$ のとき一般項を求めなさい。`;
 const answer=linear?m`$a_1=${c+1}$、$n\ge2$ では $a_n=${c}$。`:m`$a_n=2n+${c-1}\ (n\ge1)$。`;
 const difference=linear?m`(${c}n+1)-\{${c}(n-1)+1\}=${c}`:m`n^2+${c}n-\{(n-1)^2+${c}(n-1)\}=2n+${c-1}`;
 return worked(q(prompt,answer,"初項は最初の和、二項目以降は隣の和の差です。",""),
  m`$a_1=S_1=${c+1}$。$n\ge2$ では、初めの $n-1$ 項が消えて $a_n=S_n-S_{n-1}$。`,
  m`$a_n=${difference}$。`+(linear?m`初項 $${c+1}$ と異なるので、この一定値は $n\ge2$ で使います。`:m`$n=1$ でも $${c+1}$ になるので、$n\ge1$ にまとめられます。`));
}

function proof(prompt:string,hint:string,base:string,induction:string,conclusion:string) {
 const passages=[base,induction,conclusion];
 return worked(q(prompt, passages.join(" "), hint, ""), ...passages);
}

function inductionSum(d:number,geo=false) {
 const prompt=geo?m`すべての正の整数 $n$ について $1+${d}+\cdots+${d}^{n-1}=\frac{${d}^n-1}{${d-1}}$ を数学的帰納法で証明しなさい。`:m`すべての正の整数 $n$ について $\sum_{j=1}^n(${d}j)=\frac{${d}n(n+1)}2$ を数学的帰納法で証明しなさい。`;
 const substitution=geo?m`$\frac{${d}^k-1}{${d-1}}+${d}^k=\frac{${d}^{k+1}-1}{${d-1}}$`:m`$\frac{${d}k(k+1)}2+${d}(k+1)=\frac{${d}(k+1)(k+2)}2$`;
 return proof(prompt,m`$k+1$ 項の和を、仮定した $k$ 項の和と最後の一項に分けます。`,
  m`$n=1$ では両辺とも $${geo?1:d}$。`,
  m`任意の正の整数 $k$ で等式を仮定します。その両辺に次の項 $${geo?m`${d}^k`:m`${d}(k+1)`}$ を足すと、左辺は $k+1$ 項の和、右辺は ${substitution}。`,
  m`これは $n=k+1$ の等式です。数学的帰納法により、すべての正の整数 $n$ で成立します。`);
}

function divisibility(a:number,divisor=a-1) {
 const extra=(a-1)/divisor;
 const base=extra===1?m`${a}-1=${divisor}`:m`${a}-1=${a-1}=${divisor}\times${extra}`;
 return proof(m`正の整数 $n$ について $${a}^n-1$ が $${divisor}$ の倍数であることを、数学的帰納法で示しなさい。`,
  m`次の式の中に $${a}^k-1$ を作ると、いくつ残りますか。`,
  m`$n=1$ では $${base}$ で成立。`,
  m`任意の正の整数 $k$ で $${a}^k-1=${divisor}t$（$t$ は整数）と仮定します。$${a}^{k+1}-1=${a}(${a}^k-1)+${a-1}=${divisor}(${a}t+${extra})$。`,
  m`$${a}t+${extra}$ も整数なので、次も $${divisor}$ の倍数です。数学的帰納法により、すべての正の整数で成立します。`);
}

function bernoulli(a:number) {
 return proof(m`正の整数 $n$ について $${a+1}^n\ge1+${a}n$ を数学的帰納法で証明しなさい。`,
  m`仮定した不等式に正の $${a+1}$ を掛け、右辺と次の目標との差を調べます。`,
  m`$n=1$ では両辺とも $${a+1}$。`,
  m`任意の正の整数 $k$ で $${a+1}^k\ge1+${a}k$ と仮定します。正の $${a+1}$ を掛けると $${a+1}^{k+1}\ge(${a+1})(1+${a}k)=1+${a}(k+1)+${a*a}k$。`,
  m`$${a*a}k\ge0$ なので、$${a+1}^{k+1}\ge1+${a}(k+1)$。数学的帰納法により、すべての正の整数で成立します。`);
}
export const recurrenceBanks=[
 B(chapter,"recurrence","漸化式と初項","次の項を作る規則を、一段ずつ使います。",[m`漸化式は、前後の項の関係を表す式です。$a_{n+1}=a_n+3$ だけでは初めの値は決まりません。`,m`初項も与えれば $a_1$ から $a_2,a_3,\ldots$ と順に求められます。$a_{n+1}$ を求める式の右辺には、まだ求めていない次の項ではなく $a_n$ を入れます。`],"初項と、規則を使える添字の範囲を確認します。",[
  {...S("add","一定の差で更新する","直前の項に差を加えます。",nums.map(n=>update(n))),
   example:{title:"直前の項を使う",prompt:m`$a_1=5,\ a_{n+1}=a_n+6\ (n\ge1)$ の第 $4$ 項までを書きなさい。`,steps:[
     {title:"",text:m`$a_2=5+6=11$。次は初項の $5$ からではなく、今求めた $11$ から進みます。`,tex:m`a_3=11+6=17,\quad a_4=17+6=23`},
     {title:"",text:m`初項を含めて第 $4$ 項までなので、足すのは $3$ 回です。`,tex:m`5,\ 11,\ 17,\ 23`},
   ]}},
  {...S("multiply-add","掛けてから足す更新","操作の順序を保って次の項を作ります。",nums.map(n=>update(n,true))),
   example:{title:"二つの規則を比べる",prompt:m`$a_1=b_1=5$、$a_{n+1}=a_n+6$、$b_{n+1}=2b_n+1$（$n\ge1$）。初めて値が違うのは第何項ですか。`,steps:[
     {title:"",text:m`$5+6=2\times5+1=11$。第 $2$ 項までは一致します。`},
     {title:"",text:m`同じ $11$ でも、$11+6=17$ と $2\times11+1=23$ に分かれます。初めて違うのは第 $3$ 項です。`,drawing:{kind:"recurrence-steps",task:{mode:"rules"}}},
   ]}}
 ],sec[0]),
 B(chapter,"recurrence-difference","差を足して解く漸化式","増える量が変わるときも、隣との差から考えます。",[m`$a_{n+1}=a_n+n$ なら、増える量は $1,2,3,\ldots$ です。元の数列を等差数列と取り違えないようにします。`,m`$n\ge2$ では $a_n=a_1+\sum_{k=1}^{n-1}(a_{k+1}-a_k)$ へ直せば、既に学んだ和が使えます。初項は別に確かめます。`],"和で求めた式を、初項と漸化式の両方で確かめます。",[
  {...S("linear","自然数の差を足す",m`差を $n-1$ 個足します。`,nums.map(n=>accumulated(n))),
   example:{title:"最後に足す数を決める",prompt:m`$a_1=5$、$a_{n+1}=a_n+3n$（$n\ge1$）の一般項を求めなさい。`,steps:[
     {title:"",text:m`$a_1$ から $a_2$ へは $3$ を足します。$a_n$ に着く最後の一歩は $a_{n-1}$ からなので、足す数は $3(n-1)$ です。`,tex:m`a_n-5=3\sum_{k=1}^{n-1}k\quad(n\ge2)`},
     {title:"",text:m`$1$ から $n-1$ までの和に $3$ を掛け、初項を戻します。$n=1$ でも $5$ です。`,tex:m`a_n=5+\frac{3n(n-1)}2\quad(n\ge1)`},
   ]}},
  {...S("odd","奇数の差を足す","添字をそろえて和にします。",nums.map(n=>accumulated(n,true))),
   example:{title:"奇数の和を正方形で見る",prompt:m`$a_1=5$、$a_{n+1}=a_n+2n+1$（$n\ge1$）の一般項を求めなさい。`,steps:[
     {title:"",text:m`初項に足すのは $3,5,7,\ldots$ です。$a_n$ までに $n-1$ 回足すので、最後は $2(n-1)+1=2n-1$ です。`,tex:m`a_n-5=\sum_{k=1}^{n-1}(2k+1)\quad(n\ge2)`},
     {title:"",text:m`一辺 $k$の正方形を一辺 $k+1$ に広げると、$2k+1$ 個増えます。図は $n=4$ のときです。`,tex:m`(k+1)^2-k^2=2k+1`,drawing:{kind:"recurrence-steps",task:{mode:"layers"}}},
     {title:"",text:m`一辺 $1$ から一辺 $n$ までに増えたのは $n^2-1$ 個。初項 $5$ を足します。$n=1$ でも $5$ です。`,tex:m`a_n=5+(n^2-1)=n^2+4`},
   ]}}
 ],sec[0]),
 B(chapter,"affine-recurrence","定数を引いて解く漸化式","変わらない値との差を取ると、等比数列になります。",[m`$a_{n+1}=pa_n+q$（$p\ne1$）では、$L=pL+q$ を満たす定数を探します。`,m`引き算すると $a_{n+1}-L=p(a_n-L)$。そこで $b_n=a_n-L$ と置くと等比数列です。$p=1$ は差が一定なので等差数列として解きます。`],"置き換えた数列の初項も求め、最後に元へ戻します。",[
  {...S("positive","正の公比への置き換え","定数項を消す差を作ります。",nums.map(n=>affine(n))),
   example:{title:"定数項を消すには",prompt:m`$a_1=5$、$a_{n+1}=2a_n-3$（$n\ge1$）の一般項を求めなさい。`,steps:[
     {title:"",text:m`同じ規則で動かない値は $L=2L-3$ を満たす $3$ です。$3=2\cdot3-3$ を漸化式から引くと、定数項が消えます。`,tex:m`a_{n+1}-3=2(a_n-3)`},
     {title:"",text:m`$5$ から $3$ を引いた差は $2$。この差が毎回 $2$ 倍になります。`,tex:m`a_n-3=2\cdot2^{n-1}`,drawing:{kind:"recurrence-steps",task:{mode:"positive"}}},
     {title:"",text:m`固定点の $3$ を足して、元の項に戻します。`,tex:m`a_n=3+2^n\quad(n\ge1)`},
   ]}},
  {...S("negative","負の公比への置き換え","符号を含めて等比数列の式を使います。",nums.map(n=>affine(n,true))),
   example:{title:"左右が入れ替わるとき",prompt:m`$a_1=5$、$a_{n+1}=-2a_n+3$（$n\ge1$）の一般項を求めなさい。`,steps:[
     {title:"",text:m`$L=-2L+3$ の解は $1$。$1=-2\cdot1+3$ を漸化式から引きます。`,tex:m`a_{n+1}-1=-2(a_n-1)`},
     {title:"",text:m`$1$ からの差は $4,-8,16$。長さが $2$ 倍でも、左右が入れ替わるので公比は $-2$ です。`,drawing:{kind:"recurrence-steps",task:{mode:"negative"}}},
     {title:"",text:m`差の初項は $5-1=4$。$-2$ を $n-1$ 回掛け、固定点の $1$ を足します。`,tex:m`a_n=1+4(-2)^{n-1}\quad(n\ge1)`},
   ]}}
 ],sec[0]),
 B(chapter,"sum-to-term","和から一般項へ","一つ前までの和を引くと、最後の一項が残ります。",[m`$S_n=a_1+\cdots+a_n$ なら $a_1=S_1$、$n\ge2$ では $a_n=S_n-S_{n-1}$。`,m`$S_n$ の公式が正の整数にしか与えられていないなら、勝手にその式を $S_0$ に使ってはいけません。初項を別に調べます。`],"二項目以降の式が初項にも合うか確認してからまとめます。",[
  {...S("joins","初項にも合う式","隣の和の差を取り、初項と照合します。",nums.map(n=>fromSum(n))),
   example:{title:"初項も同じ式になるか",prompt:m`初項から第 $n$ 項までの和が $S_n=n^2+2n$（$n\ge1$）のとき、一般項を求めなさい。`,steps:[
     {title:"",text:m`和の式は $n=0$ には使えません。初項は $a_1=S_1=3$ です。`},
     {title:"",text:m`$n\ge2$ なら、二つの和を引いて第 $n$ 項だけを残せます。`,tex:m`a_n=S_n-S_{n-1}=n^2-(n-1)^2+2=2n+1`},
     {title:"",text:m`$n=1$ を代入しても $3$ なので、一つの式にまとめられます。`,tex:m`a_n=2n+1\quad(n\ge1)`},
   ]}},
  {...S("separate","初項を分ける式","式を使える範囲を守ります。",nums.map(n=>fromSum(n,true))),
   example:{title:"和に定数を足すと",prompt:m`初項から第 $n$ 項までの和が $S_n=n^2+2n+4$（$n\ge1$）のとき、一般項を求めなさい。`,steps:[
     {title:"",text:m`$T_n=n^2+2n$ と比べると、和はどれも $4$ ずつ増えます。初項は $0$ から測るので $3$ から $7$ に変わります。`,drawing:{kind:"recurrence-steps",task:{mode:"constant"}}},
     {title:"",text:m`$n\ge2$ では隣り合う和を引くと $4$ が消えます。`,tex:m`S_n-S_{n-1}=T_n-T_{n-1}=2n+1`},
     {title:"",text:m`$2n+1$ に $n=1$ を入れた値は $3$。$S_1=7$ と違うので初項を分けます。`,tex:m`a_1=7,\quad a_n=2n+1\quad(n\ge2)`},
   ]}}
 ],sec[1]),
 B(chapter,"induction-identities","数学的帰納法による等式の証明","初めの場合と、次へ進む仕組みを示します。",[m`数学的帰納法は、初めの成立と「$n=k$ の成立から $n=k+1$ の成立」を組み合わせた証明です。`,m`数例だけの確認ではすべての自然数の証明になりません。次の式を最初から正しいと置くのではなく、仮定した式を使って導きます。`],"次へ加わる一項を書き、目標の右辺へ変形します。",[
  {...S("sum","和の等式を証明する","仮定した和に次の一項を加えます。",nums.map(n=>inductionSum(n))),
   example:{title:"次の和の中に仮定を探す",prompt:m`正の整数 $n$ について $\sum_{j=1}^n(2j+2)=n(n+3)$ を数学的帰納法で証明しなさい。`,steps:[
     {title:"",text:m`$n=1$ では両辺とも $4$ です。左辺を $S_n$ とし、任意の正の整数 $k$ で $S_k=k(k+3)$ と仮定します。`},
     {title:"",text:m`次に足す項は $2(k+1)+2=2k+4$。最初の $k$ 項の和に仮定を使います。`,transfer:{"source":"S_k=\\textcolor{#176c82}{k(k+3)}","target":"S_{k+1}=\\textcolor{#176c82}{k(k+3)}+2k+4","parts":[{"tex":"k(k+3)","color":"#176c82"}],"template":"S_{k+1}=\\textcolor{#176c82}{S_k}+2k+4"}},
     {title:"",text:m`$n=k+1$ の右辺は $(k+1)(k+4)$。整理するとこの形になるので、帰納法ですべての正の整数で成り立ちます。`,tex:m`S_{k+1}=k^2+5k+4=(k+1)(k+4)`},
   ]}},
  {...S("geometric","等比和を証明する","指数が増えた最後の項を加えます。",nums.map(n=>inductionSum(n,true))),
   example:{title:"次の項の指数は何か",prompt:m`正の整数 $n$ について $\sum_{j=1}^n(-2)^{j-1}=\dfrac{1-(-2)^n}{3}$ を数学的帰納法で証明しなさい。`,steps:[
     {title:"",text:m`$n=1$ では両辺とも $1$ です。左辺を $S_n$ とし、任意の正の整数 $k$ で等式を仮定します。`,tex:m`S_k=\frac{1-(-2)^k}{3}`},
     {title:"",text:m`第 $k+1$ 項の指数は $(k+1)-1=k$。この項を足し、分母を $3$ にそろえます。`,tex:m`S_{k+1}=S_k+(-2)^k=\frac{1+2(-2)^k}{3}`},
     {title:"",text:m`$2(-2)^k=-(-2)^{k+1}$ より $n=k+1$ の式も成り立ちます。帰納法で、すべての正の整数で成り立ちます。`,tex:m`S_{k+1}=\frac{1-(-2)^{k+1}}3`},
   ]}}
 ],sec[2]),
 B(chapter,"induction-properties","整数・不等式の帰納法","仮定を使える形を作り、条件を確かめて進めます。",[m`倍数の証明では「ある整数の倍数」という形を保ちます。不等式では掛ける数の符号が必要です。`,m`仮定から結論へのつながりだけでなく、最初の成立も必要です。例えば $a_{n+1}=2a_n$ でも、初項を指定しないと $a_n=2^{n-1}$ とは決まりません。`],"何を仮定し、どの条件で次へ進むかを言葉と式で書きます。",[
  {...S("divisibility","倍数であることを示す","仮定した式の定数倍を見つけます。",[divisibility(5),divisibility(10),divisibility(3),divisibility(11,5),divisibility(6),divisibility(7),divisibility(8),divisibility(9,4)]),
   example:{title:"仮定を使える差を作る",prompt:m`正の整数 $n$ について $5^n-2^n$ が $3$ の倍数であることを数学的帰納法で示しなさい。`,steps:[
     {title:"",text:m`$n=1$ では $5-2=3$。任意の正の整数 $k$ で $5^k-2^k=3t$（$t$ は整数）と仮定します。`},
     {title:"",text:m`$5^{k+1}$ に合わせて、仮定の左辺を $5$ 倍します。$2^k$ を $3$ 個引きすぎるので、その分を戻します。`,tex:m`5^{k+1}-2^{k+1}=5(5^k-2^k)+3\cdot2^k`},
     {title:"",text:m`$5t+2^k$ は整数なので、次も $3$ の倍数です。よって帰納法ですべての正の整数で成り立ちます。`,tex:m`5\cdot3t+3\cdot2^k=3(5t+2^k)`},
   ]}},
  {...S("inequality","不等式を示す","正の数を掛け、非負の余分な項を除きます。",nums.map(bernoulli)),
   example:{title:"目標との差を確かめる",prompt:m`正の整数 $n$ について $2^n\ge 2n$ を数学的帰納法で証明しなさい。`,steps:[
     {title:"",text:m`$n=1$ では両辺とも $2$。任意の正の整数 $k$ で $2^k\ge 2k$ と仮定します。`},
     {title:"",text:m`左辺を $2^{k+1}$ にするため、両辺に正の数 $2$ を掛けます。不等号の向きは変わりません。`,tex:m`2^{k+1}\ge4k`},
     {title:"",text:m`目標は $2(k+1)$ 以上です。$k\ge1$ なので $4k$ は目標を下回りません。`,tex:m`4k-2(k+1)=2(k-1)\ge0`},
     {title:"",text:m`これで $n=k+1$ の場合も示せたので、帰納法ですべての正の整数で成り立ちます。`,tex:m`2^{k+1}\ge 4k\ge 2(k+1)`},
   ]}}
 ],sec[2])
];
export const recurrenceChapter=finish(chapter,"recurrence",recurrenceBanks,sec,{
 "mb-recurrence-add":{
  prompt:m`$a_2=7$、$a_{n+1}=a_n-3$（$n\ge1$）です。初項から第 $4$ 項まで書きなさい。`,
  hint:"与えられた値は何番目ですか。一つ前へ戻る操作を考えます。",
  answer:m`$a_2=a_1-3$ なので、初項は $7+3=10$。先へ進むときは $3$ を引くので、$10,7,4,1$ です。`,
  review:{
   prompt:m`$a_3=1$、$a_{n+1}=a_n+2$（$n\ge1$）です。初項から第 $4$ 項まで書きなさい。`,
   hint:"第3項から初項へ戻るには、何回、どちら向きに進みますか。",
   answer:m`一つ前へ戻るには $2$ を引きます。$a_2=1-2=-1$、$a_1=-1-2=-3$。初項から順に $-3,-1,1,3$ です。`
  }
 },
 "mb-sum-to-term-joins":{
  prompt:m`初項から第 $n$ 項までの和が $S_n=3n^2-n$（$n\ge1$）です。一般項を求め、初項でも成り立つか確かめなさい。`,
  hint:m`和の式が使える添字を確認します。$a_1$ はどの和から直接読めますか。`,
  answer:[
   m`$n\ge2$ では一つ前の和を引きます。$a_n=S_n-S_{n-1}$ だから、$a_n=3\{n^2-(n-1)^2\}-1=6n-4$。`,
   m`$a_1=S_1=2$。$6\times1-4=2$ と一致するので、$n\ge1$ で $a_n=6n-4$ です。`
  ],
  review:{
   prompt:m`初項から第 $n$ 項までの和が $S_n=2n^2+n$（$n\ge1$）です。一般項を求め、初項でも成り立つか確かめなさい。`,
   hint:"一つ前の和を引ける範囲と、初項の求め方を分けます。",
   answer:[
    m`$n\ge2$ では $a_n=S_n-S_{n-1}$。二乗の差を取ると $a_n=2(2n-1)+1=4n-1$。`,
    m`$a_1=S_1=3$。$4\times1-1=3$ と一致するので、$n\ge1$ で $a_n=4n-1$ です。`
   ]
  }
 },
 "mb-induction-identities-sum":{
  prompt:m`正の整数 $n$ について $\sum_{j=1}^n(2j-1)=n^2$ を数学的帰納法で証明しなさい。次に加える項も示しなさい。`,
  hint:m`第 $k$ 項までを足し終えたら、次に $j$ に入れる数は何ですか。`,
  answer:[
   m`$n=1$ では両辺とも $1$。ある正の整数 $k$ で第 $k$ 項までの和が $k^2$ と仮定します。`,
   m`次の項は $2(k+1)-1=2k+1$。仮定を使うと第 $k+1$ 項までの和は $k^2+2k+1=(k+1)^2$。よって帰納法ですべての正の整数で成り立ちます。`
  ],
  review:{
   prompt:m`正の整数 $n$ について $\sum_{j=1}^n(2j+1)=n(n+2)$ を数学的帰納法で証明しなさい。次に加える項も示しなさい。`,
   hint:m`次の項と、右辺の $n$ を $k+1$ に替えた式をそれぞれ書きます。`,
   answer:[
    m`$n=1$ では両辺とも $3$。ある正の整数 $k$ で第 $k$ 項までの和が $k(k+2)$ と仮定します。`,
    m`次の項は $2(k+1)+1=2k+3$。仮定を使うと和は $k(k+2)+2k+3=(k+1)(k+3)$。$n=k+1$ の式になるので、帰納法ですべての正の整数で成り立ちます。`
   ]
  }
 },
 "mb-recurrence-multiply-add":{
  prompt:m`$a_1=3$、$a_{n+1}=3a_n+2$（$n\ge1$）です。$a_2=15$ とした計算は正しいですか。第 $3$ 項まで求めなさい。`,
  hint:"漸化式の右辺で、3を掛ける範囲を確かめます。",
  answer:m`先に $3$ 倍するので、$a_2=3\times3+2=11$ です。$15$ は $2$ を足してから $3$ 倍した値です。次は $a_3=3\times11+2=35$。`,
  review:{
   prompt:m`$a_1=4$、$a_{n+1}=2a_n-1$（$n\ge1$）です。$a_2=6$ とした計算は正しいですか。第 $3$ 項まで求めなさい。`,
   hint:"どの部分を2倍する式ですか。",
   answer:m`先に $2$ 倍するので、$a_2=2\times4-1=7$ です。$6$ は $1$ を引いてから $2$ 倍した値です。次は $a_3=2\times7-1=13$。`
  }
 },
});
