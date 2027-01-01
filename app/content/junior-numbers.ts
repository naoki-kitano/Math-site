import {commonExample,discountExample,factorExample,shareExample} from "./number-groups";
import {signedPowerPrompt} from "./junior-squares";
import {J,S,m,q,solved,f,ns,finish,explained} from "./junior-authoring";
const chapter="数と計算の基礎",sec=["正負と計算","分数・比・整数"];
const signed=(n:number,sub=false)=>q(m`$${n}${sub?"-":"+"}(-5)$ を計算しなさい。`,m`$${sub?n+5:n-5}$。`,sub?"負の数を引くと、その反対の数を足します。":m`数直線の $${n}$ の位置から、左へ $5$ 進みます。`,sub?m`$${n}-(-5)=${n}+5=${n+5}$。`:m`$${n}+(-5)=${n}-5=${n-5}$。`);
function signedProduct(a:number,b:number,divide=false){
 const op=divide?m`\div`:m`\times`;
 const value=divide?a/b:a*b;
 const operand=(v:number)=>v<0?`(${v})`:String(v);
 return explained(
  m`$${operand(a)}${op}${operand(b)}$ を計算しなさい。`,
  "二つの符号を比べます。",
  m`${value>0?"同符号":"異符号"}なので${divide?"商":"積"}は${value>0?"正":"負"}です。$${operand(a)}${op}${operand(b)}=${value}$。`,
 );
}
const products=[[3,-2],[-1,3],[-3,4],[-4,-3],[5,-3],[6,4],[-7,-3],[8,-2]].map(([a,b])=>signedProduct(a,b));
const quotients=[[-9,-3],[-3,-3],[-6,3],[-12,-3],[15,-3],[24,4],[21,-3],[-32,-4]].map(([a,b])=>signedProduct(a,b,true));
const order=(n:number,square=false)=>solved(square?signedPowerPrompt(n):m`$2+3\times${n}$ を計算しなさい。`,square?m`順に $${n*n}$、$-${n*n}$。`:m`$${2+3*n}$。`,square?"指数がどのまとまりにかかるかを読みます。":"掛け算を足し算より先に計算します。",square?m`$(-${n})^2=(-${n})(-${n})=${n*n}$。一方 $-${n}^2=-(${n}\times${n})=-${n*n}$。`:m`$3\times${n}=${3*n}$ を先に計算し、$2+${3*n}=${2+3*n}$。`);
const divideFraction=(n:number)=>{
 const numerator=5*n,raw=m`\frac{${numerator}}{6}`,reduced=f(numerator,6);
 const result=raw===reduced?raw:m`${raw}=${reduced}`;
 return solved(
  m`$\frac{${n}}3\div\frac25$ を計算しなさい。`,m`$${reduced}$。`,
  "割る数を $1$ にするには、何を掛けますか。",
  m`両方に同じ $\frac52$ を掛けても商は変わりません。割る数は $\frac25\times\frac52=1$ になるので、$\left(\frac{${n}}3\times\frac52\right)\div1=${result}$。`);
};
const addHalf=(n:number,d:number)=>{
 const common=d%2===0?d:d*2;
 const left=n*common/d,right=common/2;
 const part=(count:number)=>m`\frac{${count}}{${common}}`;
 const reduced=f(left+right,common),sum=part(left+right);
 const result=sum===reduced?sum:m`${sum}=${reduced}`;
 return solved(
  m`$\frac{${n}}{${d}}+\frac12$ を計算しなさい。`,m`$${reduced}$。`,
  m`$${d}$ と $2$ の最小公倍数を分母にします。`,
  m`$${part(1)}$ を単位にすると、$\frac{${n}}{${d}}$ は $${left}$ 個分、$\frac12$ は $${right}$ 個分です。$${part(left)}+${part(right)}=${result}$。`);
};
const ratio=(n:number,percent=false)=>solved(percent?m`$${100*n}$ 円の品物を $20\%$ 引きで買います。支払う金額を求めなさい。`:m`$${5*n}$ 個を $2:3$ に分けます。二つの個数を求めなさい。`,percent?m`$${80*n}$ 円。`:m`$${2*n}$ 個と $${3*n}$ 個。`,percent?"残る割合は全体から値引きの割合を引いたものです。":"比の一つ分を求めるには、全体をいくつに等分しますか。",percent?m`残る割合は $1-\frac{20}{100}=\frac45$。$${100*n}\times\frac45=${80*n}$ 円です。`:m`比の合計は $2+3=5$。一つ分は $${5*n}\div5=${n}$ 個。したがって $${n}\times2=${2*n}$ 個と $${n}\times3=${3*n}$ 個です。`);
function primeFactors(value:number){
 const result:number[]=[];
 for(let divisor=2;divisor<=value;divisor++)while(value%divisor===0){result.push(divisor);value/=divisor;}
 return result;
}
function gcdSteps(n:number){
 const a=6*(n+1),b=9*(n+1),left=primeFactors(a),right=primeFactors(b),remaining=[...right];
 const shared=left.filter(prime=>{const index=remaining.indexOf(prime);if(index<0)return false;remaining.splice(index,1);return true;});
 const d=shared.reduce((product,prime)=>product*prime,1);
 return [
  {title:"両方を素因数分解する",text:m`共通する素因数を見つけるため、$${a}=${left.join(m`\times`)}$、$${b}=${right.join(m`\times`)}$ と分けます。`},
  {title:"共通する素因数を掛ける",text:m`同じ素因数を、少ない方の個数ずつ取り出します。最大公約数は $${shared.join(m`\times`)}=${d}$ です。`},
  {title:"最大であることを確かめる",text:m`$${a}=2\cdot${d},${b}=3\cdot${d}$。残った $2,3$ に共通する因数は $1$ だけです。$${d}$ が、両方を割り切る正の整数のうち最大のものです。`},
 ];
}
const factors=(n:number,gcd=false)=>{
 const a=6*(n+1),b=9*(n+1);
 return gcd?solved(m`$${a}$ と $${b}$ の最大公約数を求め、何を表す数か答えなさい。`,m`$${3*(n+1)}$。両方を割り切る正の整数のうち最大のものです。`,"まず両方を素因数分解し、共通する素因数を取り出します。",gcdSteps(n).map(step=>step.text).join("\n")):
 q(m`$${2**(n%3+1)*3**(n%2+1)}$ を素因数分解しなさい。`,m`$2^{${n%3+1}}3^{${n%2+1}}$。`,"小さい素数から、割り切れる間は繰り返し割ります。",m`$2$ で $${n%3+1}$ 回、$3$ で $${n%2+1}$ 回割ると $1$。素数だけの積として表します。`);
};
// Eight distinct integers, including different prime factors.
const primeCases=[12,18,20,28,30,44,45,63].map(v=>{
 const ps=primeFactors(v);
 const product=ps.join(m`\times`);
 const parts=ps.slice(0,-1).map((_,i)=>{
  const factors=ps.slice(0,i+1);
  const rest=ps.slice(i+1).reduce((a,b)=>a*b);
  return [...factors,rest].join(m`\times`);
 });
 return solved(m`$${v}$ を素因数分解しなさい。`,m`$${product}$。`,
  "割り切れるいちばん小さい素数を探します。",
  m`$${[v,...parts].join("=")}$。すべての因数が素数になったので、ここで分解は終わりです。`);
});
export const numberBanks=[
 J(chapter,"signed-add","正負の数の足し算と引き算","引く数を反対の数に直すと、数直線を進む向きが決まります。",[m`正の数は$0$より右、負の数は$0$より左にあります。絶対値は$0$からの距離なので非負です。`,m`$a+(-b)=a-b$、$a-(-b)=a+b$。引き算は反対の数を足すことです。`],"負号が数の符号なのか、引き算なのかを分けて読みます。",[
  {...S("add","負の数を足す","数直線で左へ進みます。",ns.map(n=>signed(n))),
   example:{prompt:m`$-1+(-4)$ を計算しなさい。`,steps:[
     {title:"",text:m`$-4$ を足すので、出発点の $-1$ から左へ $4$ 進みます。`,tex:m`-1+(-4)=-1-4=-5`,drawing:{kind:"signed-steps",task:{mode:"shift",start:-1,term:-4,subtract:false}}},
   ]}},
  {...S("subtract","負の数を引く","反対の数を足します。",ns.map(n=>signed(n,true))),
   example:{prompt:m`$-1-(-4)$ を計算しなさい。`,steps:[
     {title:"",text:m`$-4$ を引くには、反対の数 $+4$ を足します。$-1$ から右へ $4$ 進みます。`,tex:m`-1-(-4)=-1+4=3`,drawing:{kind:"signed-steps",task:{mode:"shift",start:-1,term:-4,subtract:true}}},
   ]}}
 ],sec[0]),
 J(chapter,"signed-product","正負の数の掛け算と割り算","二つの数の符号で答えの符号を決め、絶対値で大きさを求めます。",[m`二つの数がともに $0$ でなければ、同符号の積・商は正、異符号なら負です。例えば $(-2)\{3+(-3)\}=0$ を分配すると、$-6+(-2)(-3)=0$。したがって $(-2)(-3)=6$ です。`,m`一方が $0$ なら積は $0$ です。$0$ を $0$ でない数で割ると $0$ です。$0$ で割ることはできません。掛けて元の数に戻る商を一つに決められないためです。`],"まず符号を決め、次に絶対値を使って掛け算・割り算をします。",[
  {...S("multiply","積の符号","異符号の場合は、絶対値の積に負号を付けます。同符号なら正です。",products),
   example:{prompt:m`$(-2)\times(-5)$ を計算しなさい。`,steps:[
     {title:"",text:m`$-2$ の矢印を $5$ 倍すると、左へ $10$。掛ける数が負なので、向きが逆になり右へ $10$ です。`,tex:m`(-2)\times(-5)=10`,drawing:{kind:"signed-steps",task:{mode:"multiply",value:-2,factor:-5}}},
   ]}},
  {...S("divide","商の符号","商に割る数を掛けると、割られる数に戻ります。",quotients),
   example:{steps:[
     {title:"",text:m`$-3$ を何倍すると $-9$ になるでしょう。$0$ から左へ $3$ ずつ、$3$ 回で着くので、商は $3$ です。`,tex:m`(-3)\times 3=-9`,drawing:{kind:"signed-steps",task:{mode:"divide",whole:-9,step:-3}}},
   ]}}
 ],sec[0]),
 J(chapter,"order-powers","計算の順序と累乗","指数の左を見て、どこまでが二乗の対象かを決めます。",[m`$2^3=2\times2\times2$ のように同じ数をいくつか掛け合わせたものを累乗といいます。この $3$ を指数といい、掛け合わせる個数を表します。括弧の中、累乗、乗除、加減の順に計算します。乗除同士、加減同士は左から進めます。`,m`$(-2)^2=4$ ですが $-2^2=-4$。括弧があるかどうかで、二乗する対象が違います。`],"式全体を一度に処理せず、先に計算する部分を選びます。",[
  {...S("order","掛け算を先にする","計算順序に従います。",ns.map(n=>order(n))),
   example:{prompt:m`$18-4\times3$ を計算しなさい。`,steps:[
     {title:"",text:m`$18$ 個から $4$ 個ずつ $3$ 組を取り除きます。引く個数は $4\times3=12$ です。`,tex:m`18-4\times3=18-12=6`,drawing:{kind:"arithmetic-steps",task:{mode:"groups",total:18,size:4,count:3}}},
   ]}},
  {...S("power","二乗する範囲","負号まで括弧に入っているか見ます。",[3,1,9,4,5,6,7,8].map(n=>order(n,true))),
   example:{steps:[
     {title:"",text:m`括弧があるときは $-3$ 全体を二乗します。括弧がないときは $3$ だけを二乗し、最後に負号を付けます。`,tex:m`\begin{aligned}(-3)^2&=(-3)\times(-3)=9\\-3^2&=-(3\times3)=-9\end{aligned}`,drawing:{kind:"arithmetic-steps",task:{mode:"square",n:3},workingTex:""}},
   ]}}
 ],sec[0]),
 J(chapter,"fractions","分数の計算","足すときは一切れの大きさをそろえ、割るときは割る数を $1$ にします。",[m`$\frac ab$ は $a\div b$ を表し、$b\ne0$。分子と分母を$0$ でない同じ数で割っても値は変わりません。`,m`加減では通分して分子を加減します。乗法は分子同士・分母同士を掛けます。$0$でない分数で割るには、その逆数を掛けます。割られる数と割る数を$0$ でない同じ数倍にしても商は変わらず、逆数を使うと割る数が $1$ になるためです。`],"約分は分子と分母の共通の因数に対して行います。",[
  {...S("add","通分して足す","分母を同じ数にそろえます。",[[2,3],[1,5],[3,8],[2,7],[7,3],[3,10],[5,7],[5,12]].map(([n,d])=>addHalf(n,d))),
   example:{prompt:m`$\dfrac{2}3+\dfrac12$ を計算しなさい。`,steps:[
     {title:"",text:m`同じ長さの帯を $6$ 等分すると、$\dfrac23$ は $4$ 切れ、$\dfrac12$ は $3$ 切れです。同じ大きさの切れをつなげます。`,tex:m`\dfrac46+\dfrac36=\dfrac76`,drawing:{kind:"arithmetic-steps",task:{mode:"sixths"}}},
   ]}},
  {...S("divide","分数で割る","割る数の逆数を掛けます。",[2,1,4,5,7,8,10,11].map(divideFraction)),
   example:{prompt:m`$\dfrac{2}3\div\dfrac25$ を計算しなさい。`,steps:[
     {title:"",text:m`割る数を $1$ にするため、両方を $\dfrac52$ 倍します。同じ倍率なら、上の帯が下の帯の何倍かは変わりません。`,tex:m`\dfrac23\div\dfrac25=\dfrac53\div1=\dfrac53`,drawing:{kind:"arithmetic-steps",task:{mode:"reciprocal"}}},
   ]}}
 ],sec[1]),
 J(chapter,"ratio-percent","比と割合","割合の分母は基準の量です。値引きなら元の価格を基準にします。",[m`二つの量の比が $2:3$ なら、合計は同じ大きさの $5$ つ分です。前の量はそのうちの $2$ つ分なので、全体に対する割合は $\frac25$ です。`,m`$20\%=\frac{20}{100}$。割合は「比べる量を基準の量で割ったもの」です。値引き額と支払額を混同しません。`],"基準にする量と、求める量を先に書きます。",[
  {...S("ratio","比で分ける","比の合計を使います。",ns.map(n=>ratio(n))),example:shareExample()},
  {...S("percent","残る割合を使う","値引き後の割合を求めます。",ns.map(n=>ratio(n,true))),example:discountExample()}
 ],sec[1]),
 J(chapter,"prime-factors","約数と素因数分解","素因数を並べると、二つの数に共通する因数が見えます。",[m`素数は、正の約数が $1$ と自分自身だけの、$1$ より大きい整数です。$1$ は素数ではありません。`,"素因数分解は素数だけの積に分けることです。最大公約数は、共通する素因数を少ない方の個数ずつ取り出して掛けます。分数の約分にも使えます。"],"掛け戻して元の数になることも確認します。",[
  {...S("prime","素数の積に分ける","割り切れる小さい素数から使います。",primeCases),example:factorExample()},
  {...S("gcd","最大公約数","両方に含まれる因数を取り出します。",ns.map(n=>factors(n,true))),example:commonExample()}
 ],sec[1])
];
// Separate the actual decisions before constructing the chapter copies.
const factorBank=numberBanks.find(bank=>bank.lesson.slug==="jr-prime-factors")!;
factorBank.skills.find(skill=>skill.id==="gcd")!.items.forEach((_,index)=>{
 factorBank.exercises.find(exercise=>exercise.id===`jr-prime-factors-gcd-${index+1}-v1`)!.steps=gcdSteps(ns[index+1]);
});
const positivePower=(n:number)=>explained(
 m`$-${n}^2$ に括弧を一組加え、値が正になる式を書きなさい。なぜ正になりますか。`,
 "二乗するのは、括弧で囲んだどの数でしょう。",
 m`$(-${n})^2=(-${n})\times(-${n})=${n*n}$。負の数どうしの積なので正です。`,
);
const originalPrice=(price:number)=>explained(
 m`$20\%$ 引きで $${price}$ 円になった品物の、値引き前の値段を求めなさい。`,
 m`$${price}$ 円は、もとの値段の何 $\%$ でしょう。`,
 m`値引き後は、もとの値段の $80\%$ です。もとの値段は $${price}\div0.8=${5*price/4}$ 円です。`,
);
export const numberChapter=finish(chapter,"numbers",numberBanks,sec,[
 {lesson:"order-powers",skill:"power",practice:positivePower(5),review:positivePower(7)},
 {lesson:"ratio-percent",skill:"percent",practice:originalPrice(720),review:originalPrice(960)},
]);
