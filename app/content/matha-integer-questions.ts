import {m,q,solved,explained,f,gcd,range,skill} from "./matha-authoring";
import type {Q} from "./matha-authoring";
import type {Step} from "./lessons";
const paced=(question:Q,steps:Step[]):Q=>({...question,steps,answerInSteps:true,working:steps.map(step=>step.text+(step.tex?` $${step.tex}$。`:"")).join("\n")});
export const integerAudit:{q:Q;kind:string;args:number[]}[]=[];
const checked=(x:Q,kind:string,args:number[])=>{integerAudit.push({q:x,kind,args});return x;};
export const factors=(n:number)=>{const list:[number,number][]=[];for(let p=2;p*p<=n;p++){let e=0;while(n%p===0){e++;n/=p;}if(e)list.push([p,e]);}if(n>1)list.push([n,1]);return list;};
const factorTex=(n:number)=>factors(n).map(([p,e])=>e===1?String(p):`${p}^{${e}}`).join("\\times");
const poly=(terms:[number,string][])=>terms.filter(([c])=>c!==0).map(([c,v],i)=>(i&&c>0?"+":"")+(v&&Math.abs(c)===1?(c<0?"-":""):String(c))+v).join("")||"0";
const squareInner=(r:number,d:number)=>poly([[d,"k^2"],[2*r,"k"],[Math.floor(r*r/d),""]]);
export function divisors(n:number):Q{
 const ds=range(n,1).filter(d=>n%d===0),pairs=ds.filter(d=>d*d<=n).map(d=>`${d}\\times${n/d}`).join("=");
 return checked(solved(m`$${n}$ の正の約数をすべて求めなさい。`,m`$${ds.join(",")}$。`,"小さい方の因数を順に試し、積の相手も一緒に記録します。",
 m`両方の因数が $\sqrt{${n}}$ より大きいと積は $${n}$ を超えます。小さい方から調べると $${n}=${pairs}$。正の約数は $${ds.join(",")}$ です。`,ds.length),"divisors",[n]);
}
export function prime(n:number):Q{
 const ds=range(Math.max(0,n-2),2).filter(d=>n%d===0),ok=n>=2&&!ds.length;
 const trials=range(Math.max(0,Math.floor(Math.sqrt(n))-1),2).filter(p=>{const fs=factors(p);return fs.length===1&&fs[0][1]===1;});
 const reason=n===1?m`$1$ は正の約数が一つだけです。素数は正の約数がちょうど二つある数なので、$1$ は素数ではありません。`:
  !ok?m`$${n}=${ds[0]}\times${n/ds[0]}$。$1$ と $${n}$ 以外にも約数があるので、素数ではありません。`:
  n<=3?m`正の約数が $1$ と $${n}$ の二つだけなので、$${n}$ は素数です。`:
  m`合成数なら平方根以下の素因数があります。$\sqrt{${n}}<${Math.ceil(Math.sqrt(n))}$ で、$${n}$ は $${trials.join(",")}$ のどれでも割り切れないので素数です。`;
 return checked(solved(m`$${n}$ は素数ですか。理由も答えなさい。`,reason,
  n<=3?"正の約数をすべて書いて、何個あるか数えます。":"平方根以下の素数で割れるかどうかを調べます。",reason,+ok),"prime",[n]);
}
export function factorCount(n:number,square=false):Q{
 const fs=factors(n),count=fs.reduce((x,[,e])=>x*(e+1),1),need=fs.filter(([,e])=>e%2).reduce((x,[p])=>x*p,1),v=square?need:count;
 const [p,e]=fs[0],rest=n/p**e;
 const quotient=range(e).map(i=>n/p**(i+1)).join(",");
 const divisionText=m`$${n}$ を $${p}$ で割れるだけ割ると、商は $${quotient}$。`+
  (rest===1?m`$${p}$ だけで割り切れました。`:rest===fs[1][0]?m`残る $${rest}$ は素数です。`:m`残りは $${rest}=${fs.slice(1).flatMap(([prime,k])=>Array(k).fill(prime)).join("\\times")}$ です。`);
 const base=checked(q(m`$${n}$ を素因数分解し、${square?"掛けると平方数になる最小の正の整数":"正の約数の個数"}を求めなさい。`,
 m`$${n}=${factorTex(n)}$。${square?"掛ける数":"約数の個数"}は $${v}$${square?"":"個"}。`,
 square?"まず素因数分解し、奇数になっている指数を探します。平方数では各指数が偶数になるためです。":"まず小さい素数で順に割って素因数分解します。約数では各指数を$0$から元の指数まで選べるので、その選び方を数えます。",
 m`まず $${n}=${factorTex(n)}$。`+(square?need===1?m`指数はすべて偶数なので、すでに平方数です。掛ける正の整数の最小値は $1$ で、$${n}\times1=${n}=${Math.sqrt(n)}^2$ です。`:m`奇数の指数を一つずつ増やすには $${need}$ を掛けます。余分な素因数を加えないので最小です。$${n}\times${need}=${n*need}=${Math.sqrt(n*need)}^2$。`:
 m`指数の選び方は $${fs.map(([,e])=>`(${e}+1)`).join("\\times")}=${count}$ 通り。指数$0$（その素数を使わない選択）も含めます。`),v),square?"square-factor":"factor-count",[n]);
 return paced(base,[
 {title:"素数の積に分ける",text:divisionText,tex:m`${n}=${factorTex(n)}`},
 ...(square?[
  {title:"同じ素因数を対にする",text:need===1?"指数がすべて偶数なので、そのまま平方数です。":fs.filter(([,e])=>e%2).map(([p,e])=>m`$${p}$ の指数 $${e}$ が奇数なので、$${p}$ を一つ補います。`).join(" ")},
  {title:"足りない分だけ掛ける",text:need===1?"掛ける正の整数の最小値は $1$ です。":m`補う素因数の積は $${need}$。これらは必ず必要で、他の因数を足さないので最小です。`,tex:m`${n}\times${need}=${n*need}=${Math.sqrt(n*need)}^2`}
 ]:[
  {title:"素因数ごとに指数を選ぶ",text:fs.map(([p,e])=>m`$${p}$ の指数は $${range(e+1).join(",")}$ の $${e+1}$ 通りです。`).join(" ")},
  {title:"指数の組と約数を対応させる",text:"異なる指数の組は異なる約数を一つずつ作るので、選び方の数を掛けます。",tex:m`${fs.map(([,e])=>String(e+1)).join("\\times")}=${count}`}
 ])
]);
}
export function gcdLcm(a:number,b:number,context:"plain"|"cut"|"period"="plain"):Q{
 const d=gcd(a,b),l=a*b/d;
 const base=checked(q(context==="plain"?m`$${a}$ と $${b}$ の最大公約数と最小公倍数を求めなさい。`:context==="cut"?m`長さ $${a}$ cm と $${b}$ cm の棒を、余りなく同じ長さに切ります。切り口の厚さは考えません。一片を最も長くすると何 cm ですか。理由も答えなさい。`:m`ある二つの信号は $${a}$ 分ごと、$${b}$ 分ごとに点灯します。同時に点灯した後、次に同時になるのは何分後ですか。理由も答えなさい。`,
 context==="plain"?m`最大公約数 $${d}$、最小公倍数 $${l}$。`:context==="cut"?m`$${d}$ cm。両方の長さを割り切る最大の数を選ぶからです。`:m`$${l}$ 分後。両方の周期の倍数となる最小の正の時間を選ぶからです。`,
 context==="period"?"両方の倍数を求める問題です。":"両方を割る数か、両方の倍数かを確かめます。",
 context==="cut"?m`一片の長さは $${a}$ と $${b}$ をともに割り切る必要があるので、最大公約数を求めます。$${a}=${factorTex(a)},${b}=${factorTex(b)}$ より、共通する素因数を小さい指数まで取って $${factorTex(d)}=${d}$。`:
 context==="period"?m`同時に点灯する時刻は両方の周期の倍数なので、最小公倍数を求めます。$${a}=${factorTex(a)},${b}=${factorTex(b)}$ より、各素因数を大きい指数まで取って $${factorTex(l)}=${l}$ 分後です。`:
 m`$${a}=${factorTex(a)},${b}=${factorTex(b)}$。共通に含む素因数を小さい指数まで取ると $${d}$。両方を含むために各素因数を大きい指数まで取ると $${l}$。`,context==="period"?l:d),"gcd",[a,b,context==="period"?1:0]);
 return paced(base,[
 {title:context==="plain"?"同じ素数の指数を比べる":context==="cut"?"両方の長さを割り切る":"両方の周期の倍数になる",text:context==="plain"?"二数を素因数分解します。":context==="cut"?"一片の長さは両方を割り切るため、最大公約数を求めます。":"同時に点灯するまでの時間は両周期の倍数なので、最小公倍数を求めます。",tex:m`\begin{aligned}${a}&=${factorTex(a)}\\${b}&=${factorTex(b)}\end{aligned}`},
 ...(context!=="period"?[{title:"両方に含まれる指数まで",text:m`公約数の指数は、どちらの数の指数も超えられません。小さい方を選ぶと最大公約数 $${d}$${context==="cut"?" cm":""}です。`,tex:factorTex(d)===String(d)?String(d):m`${factorTex(d)}=${d}`}]:[]),
 ...(context!=="cut"?[{title:"両方を含められる指数まで",text:m`公倍数の指数は、どちらの数の指数以上である必要があります。大きい方を選ぶと最小公倍数 $${l}$${context==="period"?" 分後":""}です。`,tex:factorTex(l)===String(l)?String(l):m`${factorTex(l)}=${l}`}]:[])
]);
}
export function division(a:number,b:number):Q{
 const quo=Math.floor(a/b),r=a-b*quo;
 const base=checked(q(m`整数 $${a}$ を正の整数 $${b}$ で割る商と余りを求めなさい。余りは$0$以上、割る数未満とします。`,m`商 $${quo}$、余り $${r}$。`,
 "割られる数を超えない最大の倍数を探します。差が$0$以上、割る数未満になるためです。",
 m`$${b*quo}\leqq ${a}<${b*(quo+1)}$ なので、$${b}$ の倍数は $${b}\times(${quo})=${b*quo}$ を選びます。$${a}=${b}\times(${quo})+${r}$。$0\leqq ${r}<${b}$ なので、この商と余りです。`,r),"division",[a,b]);
 return paced(base,[
 {title:"下側の倍数を見つける",text:m`$${a}$ を超えない最大の $${b}$ の倍数は $${b*quo}$ です。`,tex:m`${b*quo}\leqq${a}<${b*(quo+1)}`},
 {title:"商と余りに当てはめる",text:m`下側の倍数との差が余りです。$0\leqq${r}<${b}$ を満たします。`,tex:m`${a}=${b}\times\underbrace{(${quo})}_{\text{商}}+\underbrace{${r}}_{\text{余り}}`}
]);
}
export function parity(a:number,b:number,product=false,diff=false):Q{
 const pa=a%2,pb=b%2,A=poly([[2,"m"],[a,""]]),B=poly([[2,"n"],[b,""]]);
 const value=product?pa*pb:(pa+pb)%2,label=value?"奇数":"偶数";
 const inner=product?poly([[2,"mn"],[b,"m"],[a,"n"],[Math.floor(a*b/2),""]]):poly([[1,"m"],[diff?-1:1,"n"],[(a+(diff?-b:b)-value)/2,""]]);
 const base=q(m`$m,n$ は整数です。$(${A})${product?"\\times":diff?"-":"+"}(${B})$ が偶数か奇数かを、式を変形して説明しなさい。`,
 m`${label}です。$2(${inner})${value?"+1":""}$ と表せ、括弧内が整数だからです。`,
 m`$2$ でくくれる項をまとめると、余りが $0$ か $1$ かを読めます。`,
 m`$(${A})${product?"\\times":diff?"-":"+"}(${B})=2(${inner})${value?"+1":""}$。$m,n$ が整数なので括弧内も整数です。したがって${label}です。`);
 return paced(base,[
 {title:"2の倍数をくくる",text:"偶数は整数の $2$ 倍、奇数はそれに $1$ を足した形です。",tex:m`(${A})${product?"\\times":diff?"-":"+"}(${B})=2(${inner})${value?"+1":""}`},
 {title:"括弧の中は整数",text:m`$m,n$ は整数なので、$${inner}$ も整数です。したがって${label}です。`}
]);
}
export function squareRemainder(r:number,d=3):Q{
 const rem=(r*r)%d, add=(v:number)=>v?`+${v}`:"";
 const prompt=m`整数 $n$ を $${d}$ で割ると $${r}$ 余ります。$n^2$ を $${d}$ で割った余りを、式で説明しなさい。`;
 const n=poly([[d,"k"],[r,""]]),inner=squareInner(r,d);
 const hint=m`$n=${n}$ と置き、二乗して $${d}$ の倍数を取り出します。`;
 const answer=m`余りは $${rem}$。整数 $k$ を使って $n=${n}$ と書くと、$n^2=${d}(${inner})${add(rem)}$ で、括弧内は整数です。`;
 if(!r)return solved(prompt,answer,hint,m`$k$ を整数として $n=${n}$。二乗しても $n^2=${d}(${inner})$ は $${d}$ の倍数なので、余りは $0$ です。`);
 const expanded=poly([[d*d,"k^2"],[2*d*r,"k"],[r*r,""]]);
 const split=r*r>d?m`$${r*r}=${d}${r*r>=2*d?m`\times${Math.floor(r*r/d)}`:""}${add(rem)}$ と分けます。`:"";
 const steps=[
  {title:"余りを使って二乗する",text:m`$k$ を整数として $n=${n}$ と書きます。`,tex:m`n^2=${expanded}`},
  {title:"余りの範囲を確かめる",text:split+m`$${d}$ の倍数をまとめると、$n^2=${d}(${inner})${add(rem)}$。括弧内は整数で、$0\leqq ${rem}<${d}$ なので、余りは $${rem}$ です。`}
 ];
 return paced(solved(prompt,answer,hint,""),steps);
}
export function squareClassification(d:number):Q{
 const residues=range(d),vals=[...new Set(residues.map(r=>r*r%d))].sort((a,b)=>a-b);
 const base=q(m`整数の平方を $${d}$ で割った余りとして可能なものをすべて答え、余りによる場合分けで説明しなさい。`,
 m`$${vals.join(",")}$。元の余り $${residues.join(",")}$ を全部調べると、平方の余りは順に $${residues.map(r=>r*r%d).join(",")}$ で、これ以外はありません。`,
 "元の整数を割った余りを、$0$から順に全部調べます。",
 residues.map(r=>m`整数 $k$ に対して $n=${poly([[d,"k"],[r,""]])}$ なら $n^2=${d}(${squareInner(r,d)})+${r*r%d}$。`).join("\n")+"\n"+m`元の余りは $${residues.join(",")}$ のいずれかなので、これで全場合です。$n=0,1,\ldots,${d-1}$ で得られた余りは実際に生じます。`);
 return paced(base,[
 ...residues.map(r=>({title:m`余りが ${r} の場合`,text:m`$k$ を整数として $n=${poly([[d,"k"],[r,""]])}$。括弧内は整数で、残りは $0$ 以上 $${d}$ 未満です。`,tex:m`n^2=${d}(${squareInner(r,d)})+${r*r%d}`})),
 {title:"すべての場合をまとめる",text:m`元の余りは $${residues.join(",")}$ のいずれかなので、平方の余りは $${vals.join(",")}$ だけです。$n=0,1,\ldots,${d-1}$ とすれば、これらは実際に現れます。`}
]);
}
export function squareSum(r:2|3):Q{
 const prompt=m`整数 $a,b$ について、$a^2+b^2$ を $4$ で割った余りが $${r}$ になることはありますか。あるなら一例を挙げ、ないなら理由を答えなさい。`;
 const hint=m`偶数と奇数に分けて平方の余りを調べ、二つ分を足します。`;
 if(r===2)return explained(prompt,hint,
  m`奇数の平方は $(2k+1)^2=4(k^2+k)+1$（$k$ は整数）です。二つとも奇数なら余りは $1+1=2$。実際、$1^2+3^2=10=4\times2+2$ です。`);
 const squares=m`整数 $k$ について、$(2k)^2=4k^2$、$(2k+1)^2=4(k^2+k)+1$。平方を $4$ で割った余りは $0$ か $1$ です。`;
 const sum=m`二つの余りの和は $0+0=0$、$0+1=1$、$1+1=2$ のどれかです。どれも $4$ 未満で、余りが $3$ になることはありません。`;
 return paced(q(prompt,sum,hint,squares+sum),[
  {title:"一つの平方の余り",text:squares},
  {title:"二つの余りを足す",text:sum}
 ]);
}
export function oddSquare(k:number):Q{
 if(k===5){
  const prompt=m`奇数 $n$ について $\dfrac{n^2-1}{4}$ は偶数ですか、奇数ですか。理由も説明しなさい。`;
  const answer=m`$n=2u+1$（$u$ は整数）とすると $\dfrac{n^2-1}{4}=u(u+1)$。連続する二整数の一方は偶数なので、積も偶数です。`;
  return paced(q(prompt,answer,m`奇数を $2u+1$ と表し、分子から $4$ をくくります。`,""),[
   {title:"奇数を表す",text:m`整数 $u$ を使って $n=2u+1$ とします。`,tex:m`n^2-1=4u^2+4u=4u(u+1)`},
   {title:"連続する二整数の積",text:m`$u$ と $u+1$ の一方は偶数です。したがって、この商も必ず偶数です。`,tex:m`\dfrac{n^2-1}{4}=u(u+1)`}
  ]);
 }
 const evenPair=k===7,productForm=![1,3,7].includes(k);
 const prompt=k===1?m`奇数の平方を $8$ で割った余りが $1$ であることを説明しなさい。`:k===3?m`奇数の平方から $1$ を引くと $8$ の倍数になることを説明しなさい。`:evenPair?"連続する二つの偶数の積が、八の倍数になることを説明しなさい。":m`奇数 $n$ に対して $(n-1)(n+1)$ が $8$ の倍数になることを説明しなさい。`;
 const target=evenPair?m`(2u)(2u+2)`:productForm?m`(n-1)(n+1)`:m`n^2-1`;
 const conclusion=evenPair||productForm||k===3?m`${target}=8v`:m`n^2=8v+1`;
 const answer=k===1?m`余りは $1$ です。$n^2=8v+1$（$v$ は整数）と表せるからです。`:m`$${conclusion}$（$u,v$ は整数）と表せるので、$8$ の倍数です。`;
 const steps:Step[]=[
  {title:evenPair?"連続する偶数を表す":productForm?"奇数の前後を偶数で表す":"奇数の平方から1を引く",text:evenPair?m`整数 $u$ を使い、二つの偶数を $2u,2u+2$ とします。`:productForm?m`$n=2u+1$（$u$ は整数）とすると、$n-1=2u$、$n+1=2u+2$ です。`:m`整数 $u$ を使い、奇数を $n=2u+1$ とします。`,tex:m`${target}=4u(u+1)`},
  {title:"連続する整数の積を使う",text:m`$u,u+1$ の一方は偶数なので、整数 $v$ を使って $u(u+1)=2v$ と書けます。`,tex:m`4u(u+1)=4\times2v=8v`},
  {title:k===1?"余りを読む":"8の倍数になる",text:k===1?m`$v$ は整数で、$0\leqq1<8$。したがって余りは $1$ です。`:"整数 $v$ の $8$ 倍なので、求める式は $8$ の倍数です。",tex:conclusion}
 ];
 return paced(q(prompt,answer,evenPair?m`連続する二つの偶数を $2u,2u+2$（$u$ は整数）と置いて掛けます。`:m`奇数を $2u+1$（$u$ は整数）と置きます。連続する整数 $u,u+1$ の積が偶数であることを使います。`,""),steps);
}

export function digitRule(n:number,d:number):Q{
 const sum=String(n).split("").reduce((s,x)=>s+Number(x),0),ok=n%d===0;
 const prompt=m`$${n}$ が $${d}$ の倍数か、桁を使った判定の理由も含めて答えなさい。`;
 const hint=d===4?m`百の位以上の部分は、何の倍数ですか。`:m`$10,100,1000$ を $${d}$ で割った余りを比べます。`;
 const test=d===4?n%100:sum;
 const why=d===4?
  m`$${n}=100\times${Math.floor(n/100)}+${test}$。$100$ は $4$ の倍数なので、下二桁だけを調べます。`:
  m`$10,100,1000,\ldots$ は $${d}$ で割ると $1$ 余るので、元の数と各桁の和 $${String(n).split("").join("+")}=${sum}$ の余りは同じです。`;
 const multiple=Math.floor(test/d);
 const division=m`$${test}=${d}\times${multiple}${ok?"":"+"+(test%d)}$`;
 const decision=why+division+m` なので、$${n}$ は $${d}$ の倍数${ok?"です":"ではありません"}。`;
 return checked(solved(prompt,decision,hint,decision,+ok),"digit-rule",[n,d]);
}
export function euclid(a:number,b:number):Q{
 const divisions:{a:number;b:number;q:number;r:number}[]=[];let x=a,y=b;
 while(y){const r=x%y;divisions.push({a:x,b:y,q:Math.floor(x/y),r});x=y;y=r;}
 const steps:Step[]=divisions.map(({a,b,q,r})=>({title:r?"割る数と余りを次の組にする":"余りが0になる",text:r?m`$${a},${b}$ と $${b},${r}$ は公約数が同じなので、次は $${b}$ を $${r}$ で割ります。`:m`$${a}$ は $${b}$ の倍数です。この二数の最大公約数は $${b}$ なので、元の二数でも $${b}$ です。`,tex:m`${a}=\underbrace{${b}}_{\text{割る数}}\times${q}+\underbrace{${r}}_{\text{余り}}`}));
 steps.push({title:"公約数が変わらない理由",text:m`$${a},${b}$ の公約数は、差 $${a}-${b}\times${Math.floor(a/b)}=${a%b}$ も割ります。逆に $${b},${a%b}$ の公約数は、和 $${b}\times${Math.floor(a/b)}+${a%b}=${a}$ も割ります。各段階で同じことがいえます。`});
 return paced(checked(q(m`$${a}$ と $${b}$ の最大公約数を、ユークリッドの互除法で求めなさい。`,m`$${x}$。`,
 "割る数と余りの組に変えても、公約数は変わりません。",
 steps.map(t=>t.text+(t.tex?` $${t.tex}$。`:"")).join(" "),x),"euclid",[a,b]),steps);
}

export function invariant(a:number,b:number):Q{
 const quo=Math.floor(a/b),r=a%b;
 const base=q(m`$${a}=${b}\times${quo}+${r}$ を使い、$${a},${b}$ の公約数と $${b},${r}$ の公約数が同じになる理由を、両方向から説明しなさい。`,
 "元の二数を割る整数は余りも割り、割る数と余りを割る整数は元の数も割るからです。",
 "引き算の形と、足して戻す形の両方を使います。",
 m`$d$ が $${a},${b}$ の公約数なら、差 $${a}-${b}\times${quo}=${r}$ も $d$ で割り切れます。逆に $d$ が $${b},${r}$ を割るなら、和 $${b}\times${quo}+${r}=${a}$ も割ります。したがって公約数の集合が同じです。`);
 return paced(base,[
 {title:"元の二数から余りへ",text:m`$d$ が $${a},${b}$ を割るなら、その整数倍と差も割ります。したがって $${r}$ も割ります。`,tex:m`${r}=${a}-${b}\times${quo}`},
 {title:"余りから元の二数へ",text:m`逆に $d$ が $${b},${r}$ を割るなら、その整数倍と和も割るので、$${a}$ も割ります。両方向が成り立ち、公約数は同じです。`,tex:m`${a}=${b}\times${quo}+${r}`}
]);
}
export function hasIntegerSolution(a:number,b:number,c:number,witness?:[number,number]):Q{
 const d=gcd(a,b);
 const prompt=m`$${a}x+${b}y=${c}$ に整数解はありますか。あるなら一組を挙げ、ないなら理由を答えなさい。`;
 const hint=m`$${a}$ と $${b}$ の共通因数で、右辺も割り切れますか。`;
 if(c%d){
  if(witness)throw Error("An insoluble equation cannot have a witness");
  return explained(prompt,hint,m`左辺は $${d}(${a/d}x+${b/d}y)$ なので、整数 $x,y$ なら必ず $${d}$ の倍数です。右辺の $${c}$ は $${d}$ の倍数ではないので、整数解はありません。`);
 }
 if(!witness||a*witness[0]+b*witness[1]!==c)throw Error("Provide an integer solution");
 const [x,y]=witness;
 return explained(prompt,hint,
  m`$${d}$ で割ると $${a/d}x+${b/d}y=${c/d}$。$y=${y}$ を代入すると $${a/d}x=${c/d-(b/d)*y}$ なので $x=${x}$。したがって $(x,y)=(${x},${y})$ は整数解です。`);
}
export function integerSolutions(a:number,b:number,c:number):Q{
 const d=gcd(a,b);if(c%d)throw Error("inconsistent equation");
 const A=a/d,B=b/d,C=c/d;let x0=0;while((C-A*x0)%B!==0)x0++;
 const y0=(C-A*x0)/B;
 const base=checked(q(m`$${a}x+${b}y=${c}$ の整数解をすべて求め、すべての解を表している理由も説明しなさい。`,
 m`$x=${x0}+${B}t,\ y=${y0}-${A}t$（$t$ は整数）。任意の解と $(${x0},${y0})$ の差からこの形が必要になり、逆にすべての整数 $t$ で式が成り立つので、全解です。`,
 "必要なら共通因数で割ってから一組の解を探し、整理した式との差を取ります。",
 (d>1?m`まず共通因数 $${d}$ で割り、$${A}x+${B}y=${C}$ とします。`:"")+m`一組の解は $(${x0},${y0})$ です。$${A}\times${x0}+${B}\times(${y0})=${C}$ と確認できます。整理した式から、この一組の解を代入した式を引くと $${A}(x-${x0})=-${B}(y${y0<0?"+"+(-y0):"-"+y0})$。$${A},${B}$ は互いに素なので $x-${x0}$ は $${B}$ の倍数です。$x-${x0}=${B}t$ と置けば $y=${y0}-${A}t$。逆に任意の整数 $t$ を代入すれば元の式が成り立つので、これですべてです。`),"solutions",[a,b,c,x0,y0,A,B]);
 const xDiff=poly([[1,"x"],[-x0,""]]),yDiff=poly([[1,"y"],[-y0,""]]);
 return paced(base,[
 ...(d>1?[{title:"共通因数で割る",text:m`両辺を $${d}$ で割ると、係数が互いに素になります。`,tex:m`${A}x+${B}y=${C}`}]:[]),
 {title:"一組の解を見つける",text:m`$${C}-${A}x$ が $${B}$ の倍数になるように、$x$ を $0$ から順に試します。$x=${x0}$ のとき $y=${y0}$ です。`,tex:m`${C}-${A}\times${x0}=${B}\times(${y0})`},
 {title:"同じ右辺の式を引く",text:"任意の解の式から、今見つけた一組の式を引くと、右辺が $0$ になります。",tex:m`${A}(${xDiff})=-${B}(${yDiff})`},
 {title:"差を整数の倍数で表す",text:m`$${A}$ と $${B}$ は互いに素なので、$${xDiff}$ は $${B}$ の倍数です。整数 $t$ を使って表し、もう一方の差も求めます。`,tex:m`\begin{aligned}${xDiff}&=${B}t\\ ${yDiff}&=-${A}t\end{aligned}`},
 {title:"すべての整数解",text:"どの解もこの形になり、逆にどの整数 $t$ を代入しても元の式が成り立ちます。",tex:m`\begin{aligned}x&=${x0}+${B}t\\ y&=${y0}-${A}t\end{aligned}\qquad(t\in\mathbb Z)`}
 ]);
}
export function countSolutions(a:number,b:number,c:number,positive=false,checkZero=false):Q{
 const lower=positive?1:0,upper=Math.floor((c-a*lower)/b);
 const pairs=range(Math.floor(c/b)+1).flatMap(y=>{const x=(c-b*y)/a;return Number.isInteger(x)&&x>=(positive?1:0)&&y>=(positive?1:0)?[[x,y]]:[];});
 const base=checked(q(m`$${a}x+${b}y=${c}$ を満たす${positive?"正の整数":"非負整数"} $x,y$ の組をすべて求めなさい。${checkZero?m`「$y=0$ の組も解に含める」という考えは正しいですか。理由も答えなさい。`:positive?"どちらも $0$ は含めません。":"$0$ も認めます。"}`,
 (checkZero?(positive?"誤りです。$0$ は正の整数に含みません。":c%a===0?m`正しいです。$y=0$ のとき $x=${c/a}$ で、どちらも非負整数です。`:"誤りです。$y=0$ では $x$ が整数になりません。"):"")+(pairs.length?pairs.map(([x,y])=>`$(${x},${y})$`).join("、")+"。":"該当する組はありません。"),
 m`$x\geqq ${lower}$ なので、$${b}y=${c}-${a}x$ はいくつ以下ですか。`,
 m`$x\geqq${lower}$ より、$y$ は $${lower}$ 以上 $${upper}$ 以下の整数です。$x=\frac{${c}-${b}y}{${a}}$ が${positive?"正の整数":"非負整数"}になるものだけを残します。`+(a===2&&b===3?m`分子が偶数になるには、$y$ は${c%2?"奇数":"偶数"}です。`:"")+pairs.map(([x,y])=>m`$y=${y}$ では $x=${x}$。`).join(" ")+(pairs.length?"この範囲をすべて調べたので、他の組はありません。":"正の整数となる組はありません。"),pairs.length),"count-solutions",[a,b,c,+positive]);
 return paced(base,[
 {title:"条件から候補の範囲を決める",text:(checkZero?(positive?"$y=0$ は正の整数の条件に合いません。":"$0$ も非負整数なので、$y=0$ から調べます。"):"")+m`$x\geqq${lower}$ より $${b}y\leqq${c-a*lower}$。$y$ も $${lower}$ 以上の整数です。`,tex:m`${lower}\leqq y\leqq${upper}`},
 {title:"整数になる候補だけを残す",text:a===2&&b===3?m`分子が偶数になるには、$y$ は${c%2?"奇数":"偶数"}です。範囲内でこの条件を満たす値を代入します。`:"範囲内の整数を代入し、整数になる値を選びます。",tex:m`x=\frac{${c}-${b}y}{${a}}`},
 {title:"条件を満たす組",text:pairs.length?pairs.map(([x,y])=>m`$y=${y}$ のとき $x=${x}$。`).join(" ")+"範囲内の候補をすべて調べたので、これが全組です。":m`$x,y\geqq${lower}$ を満たす整数の組はありません。`}
]);
}
export function decimal(a:number,b:number):Q{
 const d=gcd(a,b),den=b/d;let rem=den;while(rem%2===0)rem/=2;while(rem%5===0)rem/=5;const finite=rem===1;
 const fs=factors(den),places=Math.max(0,...fs.map(([,e])=>e)),power=10**places,multiplier=power/den;
 const reduced=d===1?m`$\frac{${a}}{${b}}$ は既約です。`:m`約分すると $\frac{${a}}{${b}}=${f(a,b)}$ です。`;
 const reason=den===1?"既約分母は一で、整数なので有限小数です。":finite?
 (factorTex(den)===String(den)?m`分母は素数 $${den}$ です。`:m`既約分母は $${den}=${factorTex(den)}$。`)+m`分子と分母に $${multiplier}$ を掛けると $\frac{${a/d*multiplier}}{${power}}$。分母が十の累乗になるので有限小数です。`:
 m`既約分母 $${den}$ に二・五以外の素因数があり、十の累乗を分母にできません。割り算の余りは有限種類で、$0$で終わらなければ同じ余りから同じ計算が続くので循環します。`;
 const base=checked(q(m`$\frac{${a}}{${b}}$ は有限小数で表せますか。約分してから理由を説明しなさい。`,finite?"有限小数です。既約分母に二・五以外の素因数を含まないからです。":"有限小数では表せず、循環小数になります。既約分母に二・五以外の素因数が残るからです。",
 "最初に約分します。約分前の分母だけでは判定できません。",reduced+reason,+finite),"decimal",[a,b]);
 return paced(base,[
 {title:"約分した分母を見る",text:reduced,tex:den===1?String(a/d):m`${f(a,b)}`},
 {title:"10の累乗にできるか",text:den===1?"分母が $1$ なので整数、したがって有限小数です。":finite?m`既約分母の素因数は $2$ と $5$ だけです。足りない因数を補えば $10$ の累乗にできます。`:m`既約分母に $2,5$ 以外の素因数が残るため、$10$ の累乗を分母にできず、有限小数では表せません。`,...(den>1?{tex:factorTex(den)===String(den)?String(den):m`${den}=${factorTex(den)}`}:{})},
 ...(den===1?[]:finite?[{title:"分子と分母に同じ数を掛ける",text:m`両方に $${multiplier}$ を掛けると、値を変えずに分母を $${power}$ にできます。`,tex:m`${f(a,b)}=\frac{${a/d*multiplier}}{${power}}`}]:[{title:"循環する理由",text:"割り算の余りは分母未満の整数で、有限種類です。$0$ で終わらないので、同じ余りが再び現れ、そこから同じ計算が繰り返されます。"}])
]);
}

export function recurring(n:number):Q{
 const digits=String(n).length,den=10**digits-1;
 const base=q(m`整数部分が $0$ で、小数点以下で数字列「${n}」を最初から繰り返す循環小数を、分数で表しなさい。`,
 m`$${f(n,den)}$。`,"繰り返す桁数だけ小数点を動かし、元の式を引きます。",
 m`この数を $x$ とすると、$${10**digits}x$ と $x$ の小数部分は同じになります。引いて $${den}x=${n}$。よって $x=${f(n,den)}$。`);
 return paced(base,[
 {title:"同じ小数部分をそろえる",text:m`この数を $x$ とします。$${digits}$ 桁分ずらすと、小数部分が元と同じになります。`,tex:m`\begin{aligned}x&=0.${n}${n}\ldots\\ ${10**digits}x&=${n}.${n}${n}\ldots\end{aligned}`},
 {title:"引いて小数部分を消す",text:"同じ小数部分が消え、整数の式になります。",tex:m`${10**digits}x-x=${n}`},
 {title:"分数で表す",text:m`$${den}x=${n}$ の両辺を $${den}$ で割り、約分します。`,tex:m`x=${f(n,den)}`}
]);
}
export function binary(n:number,toBinary=false):Q{
 const bits=n.toString(2),terms=bits.split("").map((b,i)=>`${b}\\times2^{${bits.length-1-i}}`).join("+"),steps:string[]=[];let a=n;
 while(a){steps.push(m`$${a}=2\times${Math.floor(a/2)}+${a%2}$`);a=Math.floor(a/2);}
 const base=checked(q(toBinary?m`十進法の $${n}$ を二進法で表しなさい。`:m`二進法の $${bits}_{(2)}$ を十進法で表しなさい。`,
 toBinary?m`$${bits}_{(2)}$。`:m`$${n}$。`,
 toBinary?"商が$0$になるまで二で割り、余りを最後から逆順に読みます。":m`右端から $1,2,4,8,\ldots$ と、位の重みは一つ左に進むたびに $2$ 倍になります。`,
 toBinary?steps.join("、")+m`。最初の余りが一の位なので、逆順に読んで $${bits}_{(2)}$。`:
 m`$${bits}_{(2)}=${terms}=${n}$。$0$の桁も位置を保って計算します。`,n),toBinary?"binary-encode":"binary-decode",[n]);
 return paced(base,toBinary?[
 ...steps.map((equation,pos)=>({title:"余りを桁に対応させる",text:m`この余りが $2^{${pos}}=${2**pos}$ の位の数字です。`,tex:equation.slice(1,-1)})),
 {title:"大きい位から並べる",text:"最初の余りが一番右の位なので、最後に得た余りから並べます。",tex:m`${n}=${bits}_{(2)}`}
 ]:[
 {title:"各桁に位の重みを掛ける",text:m`右端の重みは $2^0=1$。左へ一桁進むたびに重みが $2$ 倍になります。`,tex:m`${bits}_{(2)}=${terms}`},
 {title:"各位の値を足す",text:"$0$ の桁は $0$ を足し、その左右の桁の位置を保ちます。",tex:m`${bits.split("").map((bit,pos)=>Number(bit)*2**(bits.length-1-pos)).join("+")}=${n}`}
]);
}
export function binaryAdd(a:number,b:number):Q{
 const bitsA=a.toString(2),bitsB=b.toString(2),steps:string[]=[];let carry=0;
 for(let pos=0;pos<Math.max(bitsA.length,bitsB.length)||carry;pos++){
  const x=Number(bitsA.at(-1-pos)??0),y=Number(bitsB.at(-1-pos)??0),sum=x+y+carry;
  steps.push(m`右から $${pos+1}$ 桁目は $${x}+${y}+${carry}=${sum}$。この桁に $${sum%2}$ を書きます。${sum>=2?"次の位に一を繰り上げます。":"繰り上がりはありません。"}`);
  carry=Math.floor(sum/2);
 }
 const base=checked(q(m`二進法で $${a.toString(2)}_{(2)}+${b.toString(2)}_{(2)}$ を計算し、繰り上がりの理由も書きなさい。`,
 m`$${(a+b).toString(2)}_{(2)}$。同じ位が二個になると、一つ上の位の一個に繰り上がります。`,
 "一と一で、今の位は$0$、次の位に一を送ります。",
 steps.join(" ")+m`結果は $${(a+b).toString(2)}_{(2)}$。十進法で確認すると $${a}+${b}=${a+b}$ です。`,a+b),"binary-add",[a,b]);
 return paced(base,[
 ...steps.map((text,pos)=>({title:m`重み ${2**pos} の位`,text})),
 {title:"大きい位から読む",text:"同じ位の二つ分は、一つ上の位の一つ分です。",tex:m`${bitsA}_{(2)}+${bitsB}_{(2)}=${(a+b).toString(2)}_{(2)}`}
]);
}
export function coordinate(x:number,y:number,z:number,axes=false):Q{
 const values=[x,y,z],coords=["x","y","z"],opposite=["yz","xz","xy"];
 const zeros=values.flatMap((value,i)=>value===0?[i]:[]);
 const names=axes?coords.filter((_,i)=>values.every((v,j)=>i===j||v===0)):zeros.map(i=>opposite[i]);
 const title=axes?"座標軸":"座標平面";
 const answer=names.length?names.map(v=>m`$${v}$ ${axes?"軸":"平面"}`).join("、")+"。":"どれにも属しません。";
 const condition=axes?"軸上なら、残る二つの座標が $0$ です。":"座標平面では、それに垂直な方向の座標が $0$ です。";
 const zero=coords.filter((_,i)=>values[i]===0).join("=");
 const list=answer.slice(0,-1);
 let work:string;
 if(zeros.length===3){
  work=m`原点は $x=y=z=0$ なので、${list}のすべてに属します。`;
 }else if(axes){
  work=names.length?m`$${zero}=0$ なので、${list}上です。$${names[0]}\ne0$ なので、ほかの軸には属しません。`:
    "軸上では少なくとも二つの成分が $0$ です。この点では二つそろわないので、どの座標軸にも属しません。";
 }else{
  work=names.length?zeros.map(i=>m`$${coords[i]}=0$ は $${opposite[i]}$ 平面を表します。`).join("")+
    "残りの成分は $0$ でないので、ほかの座標平面には属しません。":
    "どの成分も $0$ でないので、どの座標平面にも属しません。";
 }
 return solved(m`空間の直交座標で点 $(${x},${y},${z})$ が属する${title}をすべて答えなさい。`,
  answer,condition,work);
}
export function tiling(a:number,b:number):Q{
 const d=gcd(a,b),count=a*b/(d*d);
 const base=checked(q(m`縦 $${a}$ cm、横 $${b}$ cm の長方形を、各辺に平行な同じ大きさの正方形で隙間なく敷き詰めます。正方形の一辺を最も長くしたときの長さと枚数を求めなさい。`,
 m`一辺 $${d}$ cm、$${count}$ 枚。`,
 "縦も横も割り切る最大の長さを求めます。",
 m`一辺は最大公約数 $${d}$ cm。縦に $${a/d}$ 枚、横に $${b/d}$ 枚なので $${a/d}\times${b/d}=${count}$ 枚です。`,count),"tiling",[a,b]);
 return paced(base,[
 {title:"一辺は縦も横も割り切る",text:m`縦横の比 $${a/d}:${b/d}$ は互いに素です。縦横の枚数はこの比の整数倍なので、最少の $${a/d}$ 枚と $${b/d}$ 枚のとき、一辺が最長の $${d}$ cm になります。`},
 {title:"縦の枚数と横の枚数を掛ける",text:m`縦に $${a/d}$ 枚、横に $${b/d}$ 枚並びます。`,tex:m`\frac{${a}}{${d}}\times\frac{${b}}{${d}}=${count}`}
]);
}
export function stones(n:number):Q{
 const r=n%3;
 const base=q(m`石が $${n}$ 個あります。二人で交互に一個または二個取り、最後を取った人の勝ちです。先手に必ず勝つ方法はありますか。相手も最善を尽くすとして、理由と、ある場合は最初の手を答えなさい。`,
 r?m`あります。最初に $${r}$ 個取り、その後は相手と合わせて三個になるように取ります。相手に毎回三の倍数個を渡せるので、最後を自分で取れます。`:"ありません。相手が二人の合計を三個にするように返すと、自分の手番に三の倍数個が残り続け、最後も相手が取れるからです。",
 "自分の手番で三の倍数個残る場合と、それ以外の場合を比べます。",
 r?m`最初に $${r}$ 個取り、相手に三の倍数個を渡します。相手が一個なら二個、二個なら一個と返せば、相手には再び三の倍数個が残ります。相手の番に三個残ったら、相手が取った後の一個または二個を自分が取り、勝てます。`:
 "先手が一個でも二個でも取ると、後手は二人の合計が三個になるように返せます。先手の手番には再び三の倍数個が残ります。先手の番に三個残ったときも、先手が取った後の一個または二個を後手が取り、勝ちます。");
 return paced(base,r?[
 {title:"最初に3の倍数個を渡す",text:m`$${n}$ 個から $${r}$ 個取ると、相手に $${n-r}$ 個が残ります。`},
 {title:"相手のどちらの手にも返す",text:"相手が $1$ 個取れば自分は $2$ 個、相手が $2$ 個取れば自分は $1$ 個。二人で合計 $3$ 個減るので、相手の番には再び $3$ の倍数個残ります。"},
 {title:"最後の石を取れる理由",text:"相手の番に $3$ 個残ったときも、相手が取った後の $1$ 個か $2$ 個を自分が取って勝てます。"}
 ]:[
 {title:"最初から3の倍数個ある",text:m`$${n}$ は $3$ の倍数です。先手が $1$ 個取ると後手は $2$ 個、先手が $2$ 個取ると後手は $1$ 個と返せます。`},
 {title:"同じ条件を後手が保てる",text:"二人で合計 $3$ 個減るので、先手の番には再び $3$ の倍数個残ります。残り $3$ 個でも最後を取るのは後手です。先手が必ず勝つ方法はありません。"}
]);
}
function possibleRemainders(d:number):Q {
 return q(m`整数を $${d}$ で割った余りは何種類ですか。すべて挙げなさい。`,
  m`$${range(d).join(",")}$ の $${d}$ 種類です。`,
  "割り切れる場合の余りと、もう一度割る数を引ける境目を考えます。",
  m`余り $r$ は $0\leqq r<${d}$ を満たす整数です。$${d}$ 以上なら、もう一度 $${d}$ を引けます。`);
}
export const integerPrep=[
 skill("multiply-prep","積を確かめる","因数を調べる前に積を確認します。",q("$3\\times4$ を計算しなさい。","$12$。","三個ずつ四組あります。","$3\\times4=12$。"),[3,4,5].map(n=>q(m`$${n}\times6$ を計算しなさい。`,m`$${6*n}$。`,m`$${n}$ 個ずつの組が $6$ 組あります。`,m`$${n}\times6=${6*n}$。`))),
 skill("division-prep","正の整数の割り算を確かめる","商と余りで元の数に戻せるかを見ます。",division(17,5),[division(19,4),division(23,6),division(28,5)])
];
export const decimalPrep=[
 integerPrep[0],
 skill("division-prep","余りの種類を数える","余りは $0$ 以上、割る数未満です。",possibleRemainders(3),[possibleRemainders(4),possibleRemainders(6),possibleRemainders(5)])
];
