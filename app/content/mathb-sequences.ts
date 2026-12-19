import {walk,type DifferenceWalk} from "./difference-walk";
import {B,S,m,q,f,nums,checked as calculation,finish} from "./mathb-authoring";
import {worked} from "./mathb-worked";
const checked = (...args: Parameters<typeof calculation>) => worked(calculation(...args));
const chapter="数列と和",sec=["基本の数列と和","Σと和の公式","和を求める工夫"];
// Keep the decision about the subscript, but do not read off the values
// from the table in the introduction. The step need not be positive.
type Progression={index:number;step:number;constant:number;contrast?:{step:number;constant:number}};
const terms:Progression[]=[
 {index:5,step:2,constant:-1},
 {index:2,step:3,constant:1},
 {index:3,step:2,constant:4},
 {index:4,step:-2,constant:13,contrast:{step:-3,constant:16}},
 {index:6,step:3,constant:-5},
 {index:7,step:2,constant:-3},
 {index:8,step:-1,constant:18,contrast:{step:1,constant:3}},
 {index:9,step:4,constant:-7},
];
function term(rule:Progression,shift=false){
 const n=rule.index;
 const compare=shift&&rule.contrast;
 const {step:d,constant:c}=compare||rule;
 const expression=(i?:number)=>{
  const x=i===undefined?"n":String(i);
  const times=Math.abs(d)===1?x:Math.abs(d)+(i===undefined?"":m`\times`)+x;
  return d<0?c+"-"+times:times+(c>0?"+":"")+c;
 };
 const index=shift?n+1:n,value=d*index+c;
 const kind=shift?"term-next":"term";
 const given=m`$a_n=${expression()}$`;
 const asked=shift?m`a_{${n}+1}`:m`a_{${n}}`;
 const where=shift?m`$${asked}=a_{${index}}$`:m`$${asked}$`;
 if(compare){
  const here=d*n+c;
  const why=d===1?"番号が一つ進むと値も $1$ 増えるので、一致します。":
   m`番号が一つ進むと値は $${Math.abs(d)}$ ${d<0?"減る":"増える"}ので、一致しません。`;
  return checked(kind,[n,d,c],value,
   m`${given} です。$${asked}$ と $a_{${n}}+1$ は同じ値ですか。それぞれ求めなさい。`,
   m`$${asked}=${value}$、$a_{${n}}+1=${here+1}$。${why}`,
   m`$1$ を足すのは、番号ですか。項の値ですか。`,
   m`番号に $1$ を足すと $${asked}=a_{${index}}=${expression(index)}=${value}$。値に $1$ を足すと $a_{${n}}+1=${here}+1=${here+1}$。${why}`);
 }
 return checked(kind,[n,d,c],value,
  m`${given} とします。$${asked}$ を求め、添字の意味も答えなさい。`,
  m`第 $${index}$ 項で、値は $${value}$。`,
  shift?"添字の中を先に計算すると、第何項になりますか。":m`$n$ に入れるのは項の番号です。`,
  m`${where} は第 $${index}$ 項です。$n=${index}$ を代入すると $a_{${index}}=${expression(index)}=${value}$。`);
}
function arithmetic(n:number,sum=false){
 const a=n%2?3:7,d=n%2?2:-1,v=sum?n*(2*a+(n-1)*d)/2:a+(n-1)*d;
 return checked(sum?"arithmetic-sum":"arithmetic",[a,d,n],v,m`初項 $${a}$、公差 $${d}$ の等差数列の${sum?m`初項から第 $${n}$ 項までの和`:m`第 $${n}$ 項`}を求めなさい。`,m`$${v}$。`,sum?"項数と末項を先に確かめ、両端の和を使います。":"初項から何回、公差を加えるか数えます。",m`初項から $${n-1}$ 区間進むので、第 $${n}$ 項は $${a}+(${n}-1)\times(${d})=${a+(n-1)*d}$。`+(sum?m`両端の平均に項数を掛けると $\frac{${n}\{${a}+(${a+(n-1)*d})\}}{2}=${v}$。`:""));
}
function findDiff(n:number){
 const i=2,j=5,d=n-5,a=3,v=d;
 return checked("difference",[a,d,i,j],v,m`等差数列で $a_2=${a+d},a_5=${a+4*d}$ です。公差と初項を求めなさい。`,m`公差 $${d}$、初項 $${a}$。`,"第2項から第5項までは、差を3回加えます。",m`$a_5-a_2=3d$ なので $d=\frac{${3*d}}{3}=${d}$。$a_1=a_2-d=${a}$。`);
}
function intervalSum(n:number){
 const start=3,end=n+3,v=(n+1)*(start+end)/2;
 return checked("interval-sum",[start,end],v,m`$${start}+${start+1}+\cdots+${end}$ の項数と和を求めなさい。`,m`項数 $${n+1}$、和 $${v}$。`,"両端を含むので、項数は間の区間の数より一つ多くなります。",m`項数は $${end}-${start}+1=${n+1}$。和は $\frac{(${start}+${end})\times${n+1}}{2}=${v}$。`);
}
function geometric(n:number,sum=false){
 const a=2,r=n%2?-2:1/2,k=n,v=sum?a*(1-r**k)/(1-r):a*r**(k-1),ratio=r<0?"-2":m`\frac12`,answer=r<0?String(v):f(sum?4*(2**k-1):4,2**k);
 return checked(sum?"geometric-sum":"geometric",[a,r,k],v,m`初項 $${a}$、公比 $${ratio}$ の等比数列の${sum?m`初項から第 $${k}$ 項までの和`:m`第 $${k}$ 項`}を求めなさい。`,m`$${answer}$。`,sum?"公比倍すると各項が一つ先の項に一致します。":"初項に公比を掛ける回数は、項番号より一つ少なくなります。",sum?m`$S=${k<=3?Array.from({length:k},(_,i)=>i===0?"2":i===1?`2(${ratio})`:`2(${ratio})^{${i}}`).join("+"):m`2+2(${ratio})+\cdots+2(${ratio})^{${k-1}}`}$。$S-(${ratio})S=2-2(${ratio})^{${k}}$ では途中の項が打ち消し合うので、$S=\frac{2\{1-(${ratio})^{${k}}\}}{1-(${ratio})}=${answer}$。`:m`$a_{${k}}=2(${ratio})^{${k-1}}=${answer}$。`);
}
// A varying initial term avoids duplicate prompts when the exponent repeats.
function geoRatio(n:number){
 const a=n,r=n%2?-1:2;
 return worked(q(m`数列 $${a},${a*r},${a*r*r},${a*r*r*r},\ldots$ は、この後も同じ数を掛けて続きます。公比と一般項を求めなさい。`,m`公比 $${r}$、$a_n=${a}(${r})^{n-1}$。`,"次の項を前の項で割り、同じ比か確かめます。",m`$\frac{${a*r}}{${a}}=${r}$。初項に公比を $n-1$ 回掛けるので $a_n=${a}(${r})^{n-1}$。`));
}
function constantSum(n:number){
 return worked(q(m`初項 $${n}$、公比 $1$ の等比数列の初項から第 $6$ 項までの和を求めなさい。`,m`$${6*n}$。`,"すべて同じ値になります。分母が$0$になる公式は使いません。",m`公比が1で値は変わらず、$S_6=6\times${n}=${6*n}$。`));
}
function sigma(n:number,constant=false){
 const v=constant?(n-1)*3:n*(n+1)/2-1;
 if(n===2){
  const answer=m`$k=2$ の一項だけなので、和は $${v}$。`;
  return checked(constant?"sigma-constant":"sigma",[n],v,m`$\sum_{k=2}^{2}${constant?"3":"k"}$ を計算しなさい。`,
   answer,"下端から上端までに、整数はいくつありますか。",answer);
 }
 return checked(constant?"sigma-constant":"sigma",[n],v,m`$\sum_{k=2}^{${n}}${constant?"3":"k"}$ を省略せずに書いて計算しなさい。`,m`$${Array.from({length:n-1},(_,i)=>constant?3:i+2).join("+")}=${v}$。`,"下端から上端まで、添字に一つずつ整数を入れます。",m`$k=${n<=3?Array.from({length:n-1},(_,i)=>i+2).join(","):m`2,3,\ldots,${n}`}$ の $${n-1}$ 項を足します。$\sum_{k=2}^{${n}}${constant?"3":"k"}=${Array.from({length:n-1},(_,i)=>constant?3:i+2).join("+")}=${v}$。`);
}
function powers(n:number,cube=false){
 const v=cube?(n*(n+1)/2)**2:n*(n+1)*(2*n+1)/6;
 return checked(cube?"cube-sum":"square-sum",[n],v,m`$\sum_{k=1}^{${n}}k^{${cube?3:2}}$ を求めなさい。`,m`$${v}$。`,cube?m`立方和の公式に、上端の $${n}$ を入れます。これは $1$ から $${n}$ までの和を二乗した値になります。`:m`平方和の公式に、上端の $${n}$ を入れます。各項の二乗を足すので、和全体の二乗とは異なります。`,cube?m`立方和の公式から $\left\{\frac{${n}(${n}+1)}{2}\right\}^2=${v}$。`:m`平方和の公式から $\frac{${n}(${n}+1)(2\times${n}+1)}{6}=${v}$。`);
}
function mixedPower(n:number){
 const v=2*n*(n+1)*(2*n+1)/6-n*(n+1)/2;
 return checked("mixed-power",[n],v,m`$\sum_{k=1}^{${n}}(2k^2-k)$ を求めなさい。`,m`$${v}$。`,"足し算と引き算を分け、定数倍を和の外へ出します。",m`$2\sum_{k=1}^{${n}}k^2-\sum_{k=1}^{${n}}k=2\cdot\frac{${n}(${n}+1)(2\cdot${n}+1)}6-\frac{${n}(${n}+1)}2=${v}$。`);
}
const oddDifferences:DifferenceWalk[]=[
 {index:5,first:1,offset:1},
 {index:2,first:3,offset:1},
 {index:3,first:2,offset:3},
 {index:4,first:5,offset:-1},
 {index:6,first:6,offset:1},
 {index:7,first:2,offset:1},
 {index:8,first:4,offset:3},
 {index:9,first:7,offset:-1},
];
// Every completed picture shows all earlier values. A shorter retry must
// therefore use another sequence, even when the rule for its gaps is 2k.
const evenDifferences:DifferenceWalk[]=[
 {index:5,first:2,offset:0},
 {index:2,first:5,offset:0},
 {index:3,first:3,offset:0},
 {index:4,first:6,offset:0},
 {index:6,first:1,offset:0},
 {index:7,first:7,offset:0},
 {index:8,first:4,offset:0},
 {index:9,first:8,offset:0},
];
function difference(task:DifferenceWalk){
 const {index:n,first,offset}=task;
 const delta=offset===0?"2k":offset<0?"2k"+offset:"2k+"+offset;
 const {deltas,sum,total}=walk(task);
 const last=n===2?m`$a_2-a_1$ は $k=1$ の差です。`:
  m`最後の差は $a_{${n}}-a_{${n-1}}$。$k=1$ から $${n-1}$ までの差を初項に足します。`;
 const start=n===2?m`a_2=${first}+(${delta.replace("k",m`\times1`)})`:
  m`a_{${n}}=${first}+\sum_{k=1}^{${n-1}}(${delta})`;
 const arithmetic=n===2?m`${first}+${sum}=${total}`:m`${first}+(${deltas.join("+")})=${first}+${sum}=${total}`;
 const question=checked(offset===0?"difference-even":"difference-odd",[n,first,offset],total,
  m`$a_1=${first}$、$a_{k+1}-a_k=${delta}$（$k\ge1$）です。$a_{${n}}$ を求めなさい。`,
  m`$${total}$。`,
  m`第 $${n}$ 項の直前は第何項ですか。`,
  m`${last}$${start}=${arithmetic}$。`);
 question.steps=[{title:"",text:last,tex:m`${start}=${arithmetic}`,
  drawing:{kind:"difference-walk",task,workingTex:start}}];
 return question;
}
function split(n:number,wide=false,offset=0){
 const d=wide?2:1;
 const a=offset?`k+${offset}`:"k",b=`k+${offset+d}`;
 const bottom=offset?`(${a})(${b})`:`k(${b})`;
 const terms=m`\frac{1}{${a}}-\frac{1}{${b}}`;
 const scaled=n===d?terms:m`${f(n,d)}\left(${terms}\right)`;
 const factor=n===d?"分子は元の式と一致します。":m`分子を $${n}$ にするため、差全体を $${f(n,d)}$ 倍します。`;
 return worked(q(m`$\frac{${n}}{${bottom}}$ を二つの分数の差に直し、通分して確かめなさい。ただし $k$ は正の整数です。`,
  m`$${scaled}$。`,"分母の二つの因数を使って、分数の差を作ります。通分すると分子はいくつになりますか。",
  m`$k>0$ なので両方の分母は $0$ になりません。$${terms}$ を通分すると分母は $${bottom}$、分子は $(${b})-(${a})=${d}$ です。${factor}よって $${scaled}$ です。`));
}
function telescope(n:number,wide=false){
 const d=wide?2:1,v=wide?(1+1/2-1/(n+1)-1/(n+2))/2:1-1/(n+1);
 const positive=m`$1,\ldots,\frac1{${n}}$`, negative=m`$-\frac1{${1+d}},\ldots,-\frac1{${n+d}}$`;
 const lists=n===2
  ? m`括弧内の正の項は $1,\frac12$、負の項は $-\frac1{${1+d}},-\frac1{${2+d}}$。`
  : m`括弧内の正の項は ${positive}、負の項は ${negative}。同じ分母を組にします。`;
 const answer=wide?m`$\frac12\left(1+\frac12-\frac1{${n+1}}-\frac1{${n+2}}\right)$。`:m`$${f(n,n+1)}$。`;
 const question=calculation(wide?"telescoping-wide":"telescoping",[n],v,
  m`$\sum_{k=1}^{${n}}\frac{1}{k(k+${d})}$ を求めなさい。`,answer,
  "分数の差に直し、同じ分母の項を正負一組にします。","");
 const split=m`$\frac1{k(k+${d})}=${d===1?"":m`\frac12`}\left(\frac1k-\frac1{k+${d}}\right)$。`;
 const endpoints=wide
  ?m`ずれは二項分。端に残る四項から、和は $\frac12\left(1+\frac12-\frac1{${n+1}}-\frac1{${n+2}}\right)$。`
  :m`添字の等しい項が消えて、和は $1-\frac1{${n+1}}=${f(n,n+1)}$。`;
 return worked(question, split, lists, endpoints);
}
function weighted(n:number,half=false){
 const r=half?1/2:2,v=half?2-(n+2)/2**n:(n-1)*2**(n+1)+2;
 const power=(k:number)=>half?m`\left(\frac12\right)^{${k}}`:m`2^{${k}}`;
 const product=(c:number,k:number)=>c===1?power(k):m`${c}\cdot${power(k)}`;
 const row=(shift:number)=>n<=3?Array.from({length:n},(_,i)=>product(i+1,i+1+shift)).join("+"):[product(1,1+shift),product(2,2+shift),m`\cdots`,product(n,n+shift)].join("+");
 const alignment=m`$S=${row(0)}$。公比倍すると $${f(r*2,2)}S=${row(1)}$。`;
 const question = calculation(half?"weighted-half":"weighted",[n],v,m`$S=\sum_{k=1}^{${n}}k${half?m`\left(\frac12\right)^k`:"2^k"}$ を求めなさい。`,m`$${half?f(2**(n+1)-n-2,2**n):v}$。`,m`$S$ と公比倍した $S$ の二つの式を書き、同じべきの項どうしを引きます。`,"");
 return worked(question, alignment, m`同じべきの係数を引くと、$2\le k\le ${n}$ で $k-(k-1)=1$。右端は引く側だけなので負です。$S-${f(r*2,2)}S=\sum_{k=1}^{${n}}${half?m`\left(\frac12\right)^k`:"2^k"}-${n}${half?m`\left(\frac12\right)^{${n+1}}`:m`\cdot2^{${n+1}}`}$。`, (half?m`$\frac12 S=1-\frac1{2^{${n}}}-\frac{${n}}{2^{${n+1}}}$。両辺を $2$ 倍し $S=2-\frac{${n+2}}{2^{${n}}}=${f(2**(n+1)-n-2,2**n)}$。`:m`$-S=(2^{${n+1}}-2)-${n}\cdot2^{${n+1}}$ より $S=(${n}-1)2^{${n+1}}+2=${v}$。`));
}
// The first walk must not extend the square numbers visible in the lesson.
const oddWalk=difference({index:5,first:10,offset:-1});
export const sequenceBanks=[
 B(chapter,"sequence-terms","項と添字","何番目かと、その場所にある数を区別します。",[m`順に並べた数を数列といいます。$n$ は正の整数で、$a_1$ を初項といいます。$a_n$ は第 $n$ 項で、$a$ と $n$ の積ではありません。`,m`$a_n=2n-1$ なら $a_1=1,a_2=3,a_3=5$。$a_{n+1}$ は一つ後の項、$a_n+1$ は今の項に $1$ を足した数です。`],"添字を先に読み、一般項の文字へ代入します。",[
  {...S("term","指定された項","添字が表す場所を決めます。",terms.map(item=>term(item))),
   example:{title:"番号から値を求める",prompt:m`$a_n=21-3n$ のとき、$a_4$ は何番目の項で、値はいくつですか。`,steps:[
     {title:"",text:m`添字が $4$ なので第 $4$ 項です。$n$ に $4$ を入れます。`,tex:m`a_4=21-3\times4=9`},
   ]}},
  {...S("next","一つ後の項","添字全体を代入します。",terms.map(item=>term(item,true))),
   example:{title:"何に 1 を足すか",prompt:m`$a_n=21-3n$ のとき、$a_{4+1}$ と $a_4+1$ はどちらが大きいですか。`,steps:[
     {title:"",text:m`番号を進めると $a_5=6$。値に足すと $9+1=10$ です。`,tex:m`a_{4+1}<a_4+1`,drawing:{kind:"sequence-steps",task:{mode:"index"}}},
   ]}}
 ],sec[0]),
 B(chapter,"arithmetic","等差数列","隣の項までの差を使って、離れた項を求めます。",[m`隣り合う項の差が一定の数列が等差数列です。その差を公差 $d$ といいます。`,m`初項を $a$ とすると $a_n=a+(n-1)d$。第 $n$ 項までには $n-1$ 回の移動があるためです。公差が負でも同じです。`],m`$i<j$ なら $a_j-a_i=(j-i)d$。項番号の差 $j-i$ が、公差を足す回数です。`,[
  {...S("term","初項と公差から項へ","足す回数を数えます。",nums.map(n=>arithmetic(n))),
   example:{title:"何回下がるか",prompt:m`初項 $9$、公差 $-3$ の等差数列の第 $5$ 項を求めなさい。`,steps:[
     {title:"",text:m`第 $1$ 項から第 $5$ 項までの間は $4$ 区間です。$3$ ずつ $4$ 回下がります。`,tex:m`a_5=9+4\times(-3)=-3`,drawing:{kind:"sequence-steps",task:{mode:"gaps"}}},
   ]}},
  {...S("recover","二つの項から公差へ","値の差を、番号の差で割ります。",nums.map(findDiff)),
   example:{title:"離れた二項が等しいとき",prompt:m`等差数列で $a_2=a_5=3$ です。公差と初項を求めなさい。`,steps:[
     {title:"",text:m`公差 $d$ を $3$ 回足しても値が変わらないので、$3d=0$ です。公差は $0$ で、どの項も同じ値です。初項も $3$ です。`},
   ]}}
 ],sec[0]),
 B(chapter,"arithmetic-sum","等差数列の和","逆順に並べた和と合わせて考えます。",[m`等差数列の和 $S_n=a_1+\cdots+a_n$ と逆順の和を足すと、各組が $a_1+a_n$ になります。`,m`したがって $2S_n=n(a_1+a_n)$、$S_n=\frac{n(a_1+a_n)}2$。両端の平均に項数を掛けた式でもあります。`],"上端の数と項数は同じとは限りません。",[
  {...S("sum","初項からの和","末項を求めてから、両端の和を使います。",nums.map(n=>arithmetic(n,true))),
   example:{title:"真ん中の項は何と組むか",prompt:m`初項 $3$、公差 $2$ の等差数列で $S_5$ を求めなさい。`,steps:[
     {title:"",text:m`第 $5$ 項は $3+4\times2=11$。逆順の和を足すと、中央の $7$ も $7$ と組み、各列が $14$ になります。`,drawing:{kind:"sum-columns",task:{mode:"reverse"}}},
     {title:"",text:m`和を二つ使って $14$ の組が $5$ 個できたので、半分に戻します。`,tex:m`S_5=\frac{14\times5}{2}=35`},
   ]}},
  {...S("count","途中からの和","両端を含む項数を先に数えます。",nums.map(intervalSum)),
   example:{title:"両端を含めて数える",prompt:m`$3+4+\cdots+8$ の項数と和を求めなさい。`,steps:[
     {title:"",text:m`$3$ から $8$ へは $5$ 回進みます。出発点の $3$ も含めて $6$ 項です。両端の平均に項数を掛けます。`,tex:m`\frac{3+8}{2}\times6=33`},
   ]}}
 ],sec[1]),
 B(chapter,"geometric","等比数列","同じ数を掛けて進む規則を式にします。",[m`次の項が前の項の $r$ 倍になる数列を等比数列といい、$r$ を公比といいます。`,m`公比 $r\ne0$ なら、初項 $a$ から $n-1$ 回掛けるので $a_n=ar^{n-1}$。初項が$0$ でなく公比が負なら、符号が交互に変わります。公比が$0$なら初項の次からはすべて$0$です。前の項が$0$のとき、割り算で公比を調べることはできません。`],m`$a_{n+1}=ra_n$ という関係を確かめます。`,[
  {...S("term","公比から項へ","掛けた回数を指数にします。",nums.map(n=>geometric(n))),
   example:{title:"符号と大きさを分ける",prompt:m`初項 $3$、公比 $-\frac12$ の等比数列の第 $5$ 項を求めなさい。`,steps:[
     {title:"",text:m`公比を $4$ 回掛けます。符号は偶数回変わって正に戻り、絶対値は毎回半分になります。`,tex:m`a_5=3\left(-\frac12\right)^4=\frac{3}{16}`},
   ]}},S("ratio","並びから一般項へ","前の項が$0$ でないことを確かめて比を求めます。",nums.map(geoRatio))],sec[0]),
 B(chapter,"geometric-sum","等比数列の和","公比倍した和との差から、残る項を調べます。",[m`$S_n=a+ar+\cdots+ar^{n-1}$ を $r$ 倍すると $rS_n=ar+\cdots+ar^n$。引くと $(1-r)S_n=a(1-r^n)$ です。`,m`$r\ne1$ なら $S_n=\frac{a(1-r^n)}{1-r}$。$r=1$ のときは割れないので、同じ項を $n$ 個足して $S_n=na$ とします。`],"公式の分母が$0$にならないか確認します。",[
  {...S("sum","公比が一でない和","公比倍した式を引きます。",nums.map(n=>geometric(n,true))),
   example:{title:"公比が負でもそろう列",prompt:m`初項 $2$、公比 $-2$ の等比数列で、初めの $5$ 項の和 $S$ を求めなさい。`,steps:[
     {title:"",text:m`$-2$ 倍すると各項は次の項になります。下段を一つ右へずらして、上段から引きます。`,drawing:{kind:"sum-columns",task:{mode:"ratio"}}},
     {title:"",text:m`左端は $2$、右端は $-64$ を引くので $+64$。$S-(-2S)=3S$ なので、両端の和を $3$ で割ります。`,tex:m`S=\frac{2+64}{3}=22`},
   ]}},
  {...S("one","公比が一の和","同じ値が続くことに戻ります。",nums.map(constantSum)),
   example:{title:"公比が 1 の場合",prompt:m`初項 $5$、公比 $r=1$ の等比数列の初めの $6$ 項の和を求めなさい。`,steps:[
     {title:"",text:m`$1-r=0$ で割れないので、項に戻ります。$1$ 倍しても値は変わらず、$5$ が $6$ 個続きます。`,tex:m`S_6=6\times5=30`},
   ]}}
 ],sec[1]),
 B(chapter,"sigma","和の記号と添字","足すものと、添字が動く範囲を読み分けます。",[m`$\sum_{k=1}^{n}a_k$ は $a_1+a_2+\cdots+a_n$ の省略記号です。$k$ は足すときに動かす番号です。`,m`$p,q$ を $p\le q$ の整数、$c$ を $k$ によらない定数とすると、$\sum_{k=p}^{q}c=(q-p+1)c$。定数も項の数だけ足します。$a,b$ も定数なら、同じ範囲の和を $\sum_{k=p}^{q}(au_k+bv_k)=a\sum_{k=p}^{q}u_k+b\sum_{k=p}^{q}v_k$ と分けられます。`],"迷ったら省略記号をほどいて書きます。",[
  {...S("expand","添字を順に入れる","下端から上端まで含めます。",nums.map(n=>sigma(n))),
   example:{title:"番号と足す値を分ける",prompt:m`$\sum_{k=3}^{6}(2k-1)$ を省略せずに書いて計算しなさい。`,steps:[
     {title:"",text:m`$k$ に $3,4,5,6$ を入れ、各列の $2k-1$ の値を足します。`,tex:m`5+7+9+11=32`,drawing:{kind:"sum-pieces",task:{mode:"odd"}}},
   ]}},
  {...S("constant","定数を足す","定数が現れる回数を数えます。",nums.map(n=>sigma(n,true))),
   example:{title:"足す数が変わらないとき",prompt:m`$\sum_{k=3}^{6}5$ を省略せずに書いて計算しなさい。`,steps:[
     {title:"",text:m`$5$ は $k$ によらないので、番号が変わっても同じ $5$ を $4$ 回足します。`,tex:m`5+5+5+5=20`,drawing:{kind:"sum-pieces",task:{mode:"constant"}}},
   ]}}
 ],sec[1]),
 B(chapter,"power-sums","平方・立方の和","二乗した項の和と、和の二乗を区別します。",[m`$\sum_{k=1}^n k=\frac{n(n+1)}2$、$\sum_{k=1}^n k^2=\frac{n(n+1)(2n+1)}6$、$\sum_{k=1}^n k^3=\left\{\frac{n(n+1)}2\right\}^2$。`,m`平方和は $(k+1)^3-k^3=3k^2+3k+1$ を $k=1$ から $n$ まで足します。左辺の途中が消え、$(n+1)^3-1=3\sum_{k=1}^n k^2+\frac{3n(n+1)}2+n$。これを平方和について解くと公式が得られます。立方和は $\{\frac{k(k+1)}2\}^2-\{\frac{(k-1)k}2\}^2=k^3$ を足すと途中が消えます。`,m`例えば $1^2+2^2=5$ ですが $(1+2)^2=9$。式全体の括弧を見ます。`],"何をべき乗してから足すか確認します。",[
  {...S("square","平方の和","平方和の公式の上端を確認します。",nums.map(n=>powers(n))),
   example:{title:"一つずつ二乗してから足す",prompt:m`$\sum_{k=1}^{5}k^2$ を求めなさい。`,steps:[
     {title:"",text:m`二乗するのは各項です。$1^2+2^2+\cdots+5^2$ なので、平方和の公式に $n=5$ を入れます。`,tex:m`\frac{5\cdot6\cdot11}{6}=55`},
   ]}},
  {...S("cube","立方の和","立方和の公式を使います。",nums.map(n=>powers(n,true))),
   example:{title:"一つ大きい正方形へ",prompt:m`$\sum_{k=1}^{5}k^3$ を求めなさい。`,steps:[
     {title:"",text:m`$T_4=10$ から $T_5=15$ へ一辺を延ばすと、増えた面積は幅 $5$ の帯二つです。`,tex:m`5(15+10)=5^3`,drawing:{kind:"sum-pieces",task:{mode:"cube"}}},
     {title:"",text:m`一辺 $0$ から順に増えた分を足すと、一辺 $T_5$ の正方形になります。`,tex:m`(1+2+3+4+5)^2=225`},
   ]}}
 ],sec[1]),
 B(chapter,"differences","階差数列","隣り合う項の差を足して、元の項へ戻します。",[m`$a_{k+1}-a_k$ を並べたものが階差数列です。差を足すと途中の項が消えます。`,m`$a_n=a_1+\sum_{k=1}^{n-1}(a_{k+1}-a_k)$ は $n\ge2$ で使い、初項は別に確かめます。`,m`数個の項から規則を予想することはできますが、その先が一意に決まるとは限りません。問題に与えられた規則を使います。`],"差を足す範囲は、求める項の一つ手前までです。",[
  {...S("odd","奇数の階差","初項に、必要な個数の差を加えます。",oddDifferences.map(difference)),
   example:{prompt:oddWalk.prompt,steps:oddWalk.steps!}},S("even","偶数の階差","階差の最終番号を確かめます。",evenDifferences.map(difference))],sec[2]),
 B(chapter,"partial-fractions","部分分数分解","分数を差に直し、通分して元へ戻るか確かめます。",[m`ここでは $k$ を正の整数とし、分母は$0$になりません。$\frac1{k(k+1)}=\frac1k-\frac1{k+1}$。右辺を通分すると分子が $(k+1)-k=1$ になります。`,m`$\frac1{k(k+2)}=\frac12(\frac1k-\frac1{k+2})$。間隔が二なら分子も二になるため、係数が必要です。`],"分母だけを見て分けず、分子が一致することまで確認します。",[
  {...S("adjacent","隣り合う因数","分母をそろえて分子の差を見ます。",nums.map(n=>split(n))),
   example:{title:"通分後の分子を見る",prompt:m`$k$ は正の整数です。$\frac{5}{k(k+1)}$ を二つの分数の差に直し、通分して確かめなさい。`,steps:[
     {title:"",text:m`分母の二つの因数を使います。通分すると、分子は $(k+1)-k=1$ です。`,tex:m`\frac1k-\frac1{k+1}=\frac1{k(k+1)}`},
     {title:"",text:m`分子を $5$ にするには、両方の分数を $5$ 倍します。`,tex:m`\frac5k-\frac5{k+1}=\frac5{k(k+1)}`},
   ]}},
  {...S("gap","二つ離れた因数","通分後の係数を調整します。",nums.map((n,i)=>split(n,true,[0,1,2,1,2,3,0,4][i]))),repairExample:split(11,true,3),
   example:{title:"二つ離れた因数なら",prompt:m`$k$ は正の整数です。$\frac{5}{k(k+2)}$ を二つの分数の差に直し、通分して確かめなさい。`,steps:[
     {title:"",text:m`今度は因数の差が $2$。通分すると、分子が $(k+2)-k=2$ になります。`,tex:m`\frac1k-\frac1{k+2}=\frac{2}{k(k+2)}`},
     {title:"",text:m`分子を $2$ から $5$ にする倍率は $5\div2=\frac52$ です。`,tex:m`\frac52\left(\frac1k-\frac1{k+2}\right)=\frac5{k(k+2)}`},
   ]}}
 ],sec[2]),
 B(chapter,"telescoping","差に直して求める和","途中で消える項と、端に残る項を見分けます。",[m`$\sum_{k=1}^n(b_k-b_{k+1})=b_1-b_{n+1}$。先頭・末尾を実際に書くと消える理由が分かります。`,m`二つ先との差を二項以上足すと、端に二項ずつ残ります。ここで $n$ は正の整数です。分数を扱うときは、添字の範囲内で分母が$0$にならないことも確かめます。`],"差の添字がいくつずれるかで、端に残る項数が決まります。",[
  {...S("one","一つ先との差","部分分数へ直し、端を残します。",nums.map(n=>telescope(n))),
   example:{title:"一つずらすと何が残るか",prompt:m`$\sum_{k=1}^5\frac1{k(k+1)}$ を求めなさい。`,steps:[
     {title:"",text:m`因数の差が $1$ なので、通分すると分子が $1$ になる差を作ります。`,tex:m`\frac1{k(k+1)}=\frac1k-\frac1{k+1}`},
     {title:"",text:m`下段を一つ右へずらすと、$\frac12$ から $\frac15$ までは逆符号の項と消し合います。`,tex:m`1-\frac16=\frac56`,drawing:{kind:"sum-columns",task:{mode:"adjacent"}}},
   ]}},
  {...S("two","二つ先との差","二項ずつ残る境界を確かめます。",nums.map(n=>telescope(n,true))),
   example:{title:"二つずらすと何が残るか",prompt:m`$\sum_{k=1}^5\frac1{k(k+2)}$ を求めなさい。`,steps:[
     {title:"",text:m`因数の差が $2$ なので、差を半分にすると分子が $1$ になります。`,tex:m`\frac1{k(k+2)}=\frac12\left(\frac1k-\frac1{k+2}\right)`},
     {title:"",text:m`括弧の中で、引く側は分母が $2$ 大きいので下段を二つ右へずらします。両端に二項ずつ残ります。`,drawing:{kind:"sum-columns",task:{mode:"wide"}}},
     {title:"",text:m`残った四項の和に、外に出した $\frac12$ を掛けます。`,tex:m`\frac12\left(1+\frac12-\frac16-\frac17\right)=\frac{25}{42}`},
   ]}}
 ],sec[2]),
 B(chapter,"weighted-geometric","等差数列と等比数列の積の和","公比倍して引くと、係数の差が一定になります。",[m`$S=\sum_{k=1}^n kr^k$ では、$rS$ の指数を一つずらすと、同じ指数の係数の差が一になります。`,m`$(1-r)S=\sum_{k=1}^n r^k-nr^{n+1}$。末尾の項を忘れず、残りの等比和を計算します。ここでは $r\ne1$ を扱います。`],"同じ指数の項をそろえてから引き算します。",[
  {...S("grow","公比が二の和","元の和と二倍した和を比べます。",nums.map(n=>weighted(n))),
   example:{title:"同じ指数の係数を比べる",prompt:m`$S=\sum_{k=1}^5 k2^k$ を求めなさい。`,steps:[
     {title:"",text:m`$2^k$ の係数を並べます。$2$ 倍すると指数が一つ増えるので、下段を一つ右へずらします。`,drawing:{kind:"sum-columns",task:{mode:"twice"}}},
     {title:"",text:m`$S$ から $2S$ を引くと、係数は $1$ が五つ。$2^6$ は引く側だけにあるので $-5$ です。`,tex:m`-S=\sum_{k=1}^52^k-5\cdot2^6`},
     {title:"",text:m`初めの五項は等比数列の和で、$2^6-2=62$。$-S=62-320$ です。`,tex:m`S=258`},
   ]}},
  {...S("decay","公比が分数の和","分数の公比でも同じ指数をそろえます。",nums.map(n=>weighted(n,true))),
   example:{title:"分数でも指数をそろえる",prompt:m`$S=\sum_{k=1}^5 k\left(\frac12\right)^k$ を求めなさい。`,steps:[
     {title:"",text:m`$\left(\frac12\right)^k$ の係数を並べます。半分にすると指数が一つ増えます。`,drawing:{kind:"sum-columns",task:{mode:"half"}}},
     {title:"",text:m`$S$ から $\frac12 S$ を引くと、最初の五列は係数が $1$。最後の列は $0-5=-5$ です。`,tex:m`\frac12 S=\sum_{k=1}^5\left(\frac12\right)^k-\frac{5}{64}`},
     {title:"",text:m`等比数列の和は $1-\frac1{32}$。よって $\frac12 S=\frac{62-5}{64}$ です。`,tex:m`S=2\times\frac{57}{64}=\frac{57}{32}`},
   ]}}
 ],sec[2])
];
for(const b of sequenceBanks)if(["mb-arithmetic-sum","mb-geometric-sum"].includes(b.lesson.slug))b.lesson.section=sec[0];
const powersBank=sequenceBanks.find(b=>b.lesson.slug==="mb-power-sums")!;
const mixed=
  {...S("combine","和を分けて計算する","分配法則で和を分け、平方和と自然数の和を使います。",nums.map(mixedPower)),
   example:{title:"同じ範囲の和に分ける",prompt:m`$\sum_{k=1}^{5}(2k^2-k)$ を求めなさい。`,steps:[
     {title:"",text:m`各項から $2k^2$ と $-k$ を分けて集めます。$2$ はどの項にも共通なので、平方和の外に出せます。`,tex:m`2\sum_{k=1}^{5}k^2-\sum_{k=1}^{5}k`,transfer:{"source":"\\sum_{k=1}^{5}(2\\textcolor{#176c82}{k^2}-\\textcolor{#936114}{k})","target":"2\\sum_{k=1}^{5}\\textcolor{#176c82}{k^2}-\\sum_{k=1}^{5}\\textcolor{#936114}{k}","parts":[{"tex":"k^2","color":"#176c82"},{"tex":"k","color":"#936114"}]}},
     {title:"",text:m`平方和は $55$、$1$ から $5$ までの和は $15$ です。`,tex:m`2\times55-15=95`},
   ]}};
// Rebuild this new lesson before registration so its additional decision gets its own repair.
const extended=B(chapter,"power-sums",powersBank.lesson.title,powersBank.lesson.description,powersBank.lesson.introduction,powersBank.lesson.rule,[...powersBank.skills,mixed],sec[1]);
sequenceBanks[sequenceBanks.indexOf(powersBank)]=extended;
export const sequenceChapter=finish(chapter,"sequences",sequenceBanks,sec,{
 "mb-sequence-terms-term":{
  prompt:m`$a_n=14-2n$ です。第 $4$ 項と、値が $4$ の項は同じですか。それぞれの番号と値を答えなさい。`,
  hint:m`第 $4$ 項では、$n$ と $a_n$ のどちらが $4$ ですか。`,
  answer:m`第 $4$ 項は $a_4=14-2\times4=6$。値が $4$ なら $14-2n=4$ より $n=5$。第 $5$ 項なので、別の項です。`,
  review:{
   prompt:m`$a_n=3n-6$ です。第 $3$ 項と、値が $3$ の項は同じですか。理由も答えなさい。`,
   hint:"番号を決めて代入した結果と、値を指定して求めた番号を比べます。",
   answer:m`第 $3$ 項の値は $3\times3-6=3$。また、$3n-6=3$ の解は $n=3$ なので、同じ項です。`
  }
 },
 "mb-sigma-expand":{
  prompt:m`$\sum_{j=0}^{3}(2j+1)$ は何項の和ですか。全項を書いて計算しなさい。`,
  hint:"最初に入れる整数と、最後に入れる整数を確かめます。",
  answer:m`$j=0,1,2,3$ の $4$ 項です。$j=0$ でも最初の項は $1$ なので、和は $1+3+5+7=16$。`,
  review:{
   prompt:m`$\sum_{j=3}^{5}(7-j)$ は何項の和ですか。全項を書いて計算しなさい。`,
   hint:"下端と上端を両方含めて、添字を並べます。",
   answer:m`$j=3,4,5$ の $3$ 項です。それぞれ $7$ から引くと、和は $4+3+2=9$。`
  }
 },
 "mb-differences-odd":{
  prompt:m`$a_1=4$、$a_{k+1}-a_k=2k+1$（$k\ge1$）です。第 $4$ 項までに足す差をすべて書き、$a_4$ を求めなさい。`,
  hint:m`$a_4$ に着く最後の差を、二つの項の引き算で表します。`,
  answer:m`最後の差は $a_4-a_3$ なので $k=1,2,3$ の分を足します。初項は $4$ だから、$a_4=4+3+5+7=19$。`,
  review:{
   prompt:m`$a_1=2$、$a_{k+1}-a_k=2k-1$（$k\ge1$）です。第 $5$ 項までに足す差をすべて書き、$a_5$ を求めなさい。`,
   hint:"最初の差と、最後の差の添字を確かめます。",
   answer:m`$a_2-a_1$ から $a_5-a_4$ までは $4$ 区間。$k=1,2,3,4$ を入れると $a_5=2+1+3+5+7=18$。`
  }
 },
 "mb-sequence-terms-next":{
  prompt:m`$a_n=n+4$ です。$a_{2+1}$ と $a_2+1$ は同じ値ですか。理由も答えなさい。`,
  hint:"番号が一つ増えると、この数列の値はいくつ増えますか。",
  answer:m`$a_{2+1}=a_3=7$、$a_2+1=6+1=7$。番号を一つ進めると値も $1$ 増える数列なので、一致します。`,
  review:{
   prompt:m`$a_n=10-n$ です。$a_{3+1}$ と $a_3+1$ は同じ値ですか。理由も答えなさい。`,
   hint:"番号が増えると、この数列の値はどう変わりますか。",
   answer:m`$a_{3+1}=a_4=6$、$a_3+1=7+1=8$。番号を一つ進めると値は $1$ 減るので、一致しません。`
  },
  checks:[{
   prompt:m`$a_n=4n-7$ です。$a_{9+1}$ と $a_9+1$ の値をそれぞれ求めなさい。`,
   hint:"次の項に進んだとき、値はいくつ増えますか。",
   answer:m`$a_9=29$。番号が一つ進むと値は $4$ 増えるので、$a_{9+1}=33$。値に足すと $a_9+1=30$ です。`
  },{
   prompt:m`$a_n=7+n$ です。$a_{6+1}$ と $a_6+1$ は同じ値ですか。理由も答えなさい。`,
   hint:"添字の中の足し算と、添字の外の足し算を分けましょう。",
   answer:m`番号が一つ進むごとに値も $1$ 増えるので、一致します。$a_{6+1}=a_7=14$、$a_6+1=13+1=14$ です。`
  }]
 },
});
