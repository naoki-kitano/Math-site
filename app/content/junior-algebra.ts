import {J,S,m,q,solved,ns,finish,explained} from "./junior-authoring";
const chapter="文字と式の基礎",sec=["文字の読み方と計算","展開と因数分解"];
const substitute=(n:number,square=false)=>q(m`$x=-${n}$ のとき、$${square?"x^2":"2x+3"}$ の値を求めなさい。`,m`$${square?n*n:3-2*n}$。`,"負の数を代入するときは括弧で囲みます。",square?m`$x^2$ は $x$ 二つの積なので、$(-${n})^2=(-${n})\times(-${n})=${n*n}$。`:m`$x$ を $-${n}$ に置き換え、掛け算を先に計算します。$2\times(-${n})+3=-${2*n}+3=${3-2*n}$。`);
const collect=(n:number)=>solved(m`$${n}x+2x-3$ を簡単にしなさい。`,m`$${n+2}x-3$。`,"文字の部分が同じ項だけをまとめます。",m`$x$ の個数だけを足します。$-3$ には $x$ がないので、$(${n}+2)x-3=${n+2}x-3$。`);
const distribute=(a:number,b:number)=>{
 const sign=b>0?"+":"";
 const value=a*b;
 return explained(
  m`$${a}(x${sign}${b})$ を展開しなさい。`,
  "括弧の外の数を、符号も含めて中の各項に掛けます。",
  m`定数の項は $(${a})\times(${b})=${value}$。したがって $${a}(x${sign}${b})=${a}x${value>0?"+":""}${value}$。`,
 );
};
const distributions=[[3,-3],[3,-1],[3,-2],[-2,-3],[-3,5],[2,-6],[-4,-2],[-2,8]].map(([a,b])=>distribute(a,b));
const monomial=(n:number,divide=false)=>solved(divide?m`$${6*n}x^2y\div(3xy)$ を簡単にし、元の割り算の条件も答えなさい。`:m`$(${n}x)(-2x)$ を計算しなさい。`,divide?m`$${2*n}x$。ただし $x\ne0,y\ne0$。`:m`$-${2*n}x^2$。`,divide?"割る式が $0$ になるのは、どんなときですか。":"数の部分と文字の部分をそれぞれ掛けます。",divide?m`割る式が $0$ にならない条件は $3xy\ne0$、つまり $x\ne0,y\ne0$ です。約分すると $\frac{${6*n}xxy}{3xy}=${2*n}x$。`:m`$${n}\cdot(-2)\cdot x\cdot x=-${2*n}x^2$。`);
function expand(n:number,square=false){
 const term=n===1?"x":`${n}x`;
 const middle=n===1?"":n===2?"+x":`+${n-1}x`;
 const result=square?m`x^2+${2*n}x+${n*n}`:m`x^2${middle}-${n}`;
 const collect=n===1?m`$-x$ と $x$ は打ち消し合います。`:m`$-x$ と $${term}$ をまとめます。`;
 return solved(
  square?m`$(x+${n})^2$ を展開しなさい。`:m`$(x+${n})(x-1)$ を展開しなさい。`,
  m`$${result}$。`,
  square?m`平方を $(x+${n})(x+${n})$ と書き、分配法則を使います。`:"左の括弧の各項を、右の括弧の各項に掛けます。",
  square?m`$x\times${n}$ と $${n}\times x$ が一つずつあります。$x^2+${term}+${term}+${n*n}=${result}$。`
   :m`四つの積のうち、${collect}$x^2-x+${term}-${n}=${result}$。`,
 );
}
const common=(n:number)=>solved(m`$${n}x+${3*n}$ を因数分解しなさい。`,m`$${n}(x+3)$。`,"各項に共通して掛かっている因数を取り出します。",m`$${3*n}=${n}\cdot3$ と見ると、両方に $${n}$ が掛かっています。分配法則を逆に使い、$${n}x+${n}\cdot3=${n}(x+3)$。`);
function product(a:number,b:number){
 const plus=(k:number)=>k>0?"+"+k:String(k);
 const sum=a+b;
 const term=sum===0?"":sum===1?"+x":sum===-1?"-x":plus(sum)+"x";
 const expression=m`x^2${term}${plus(a*b)}`;
 const reason=a*b<0?m`積が負なので二数は異符号です。和が${sum>0?"正":"負"}なので、絶対値の大きい方を${sum>0?"正":"負"}にします。`:"";
 const factored=a===b?m`(x${plus(a)})^2`:m`(x${plus(a)})(x${plus(b)})`;
 return explained(
  m`$${expression}$ を因数分解しなさい。`,
  m`積が $${a*b}$ になる整数の組から、和が $${sum}$ になる組を探します。`,
  m`${reason}$${a}$ と $${b}$ は積が $${a*b}$、和が $${sum}$ です。$${expression}=${factored}$。`,
 );
}
const products=[[3,2],[1,5],[2,2],[3,-2],[-4,3],[5,3],[-5,2],[4,-3]].map(([a,b])=>product(a,b));
const areaExpansion=explained(
 m`$(x+2)(x+1)$ を展開しなさい。`,
 "左の括弧の各項を、右の括弧の各項に掛けます。",
 m`四つの積を合わせると $x^2+x+2x+2$。同類項をまとめて $x^2+3x+2$ です。`,
);
const factorizationBank=J(chapter,"factorization","因数分解の基本","まず全項に共通する因数を探し、くくり出します。",[m`因数分解は積の形へ直すことです。まず全項に共通する因数を探します。`,m`$x^2$ の係数が $1$ なら、$(x+a)(x+b)$ の形を考えます。展開すると $x^2+(a+b)x+ab$ なので、和が $x$ の係数、積が定数項になる二数を探します。候補を展開し、元の式と一致することを確かめます。`],"式が$0$に等しいとは限りません。因数分解しただけで文字の値を決めないようにします。",[
  {...S("common","共通因数を出す","どの項にも含まれる因数です。",ns.map(n=>common(n+1))),
   example:{prompt:m`$3x+15$ を因数分解しなさい。`,steps:[
     {title:"",text:m`$15$ を $3\times5$ と見ると、どちらの項にも $3$ が掛かっています。$x$ 一つと $5$ を一組にして、三組に分けます。`,tex:m`3x+3\times5=3(x+5)`,drawing:{kind:"factor-groups",task:{mode:"common",copies:3,each:5},workingTex:""}},
   ]}},
  {...S("product","和と積から分ける","和が一次の係数、積が定数項になる二数を探し、展開して検算します。",products),
   example:{steps:[
     {title:"",text:m`整数 $a,b$ を使って $(x+a)(x+b)$ とおくと、$ab=6$、$a+b=5$ です。積も和も正なので、どちらも正です。`,tex:m`x^2+5x+6=(x+2)(x+3)`,drawing:{kind:"factor-groups",task:{mode:"pairs",pairs:[[1,6],[2,3]],sum:5},workingTex:""}},
   ]}}
 ],sec[1]);
factorizationBank.lesson.supplements.push({
 id:"letter-factor",title:"共通する文字でくくる",
 text:m`$x^2$ は $x$ が二つ、$3x$ は一つ。両方の項から $x$ を一つずつ取り出します。`,
 tex:m`x^2-3x=x\cdot x-x\cdot3=x(x-3)`,
 check:m`$x^2-7x$ を $x$ でくくると？`,
 answer:m`$x(x-7)$。展開すると $x\cdot x-7x=x^2-7x$ に戻ります。`,
});
export const algebraBanks=[
 J(chapter,"substitution","文字の意味と代入","負の数を入れるときは、符号ごと括弧に入れます。",[m`$2x$ は $2\times x$、$x^2$ は $x\times x$ の省略です。$2x$ と $x^2$ は別の式です。`,"式の値は文字に数を入れて求めます。文字式を整理することと、特定の値を求めることを分けて考えます。"],"負の数を代入するときは、符号も含めて一つの数として扱うため、括弧で囲みます。",[
  {...S("linear","掛け算を読む","係数と文字の積です。",ns.map(n=>substitute(n))),
   example:{prompt:m`$x=-3$ のとき、$2x-1$ の値を求めなさい。`,steps:[
     {title:"",text:m`$2x$ は $2$ と $x$ の積です。掛け算を補い、$x$ に負号ごと $-3$ を入れます。`,tex:m`2\times(-3)-1=-6-1=-7`,transfer:{"source":"x=\\textcolor{#176c82}{-3}","target":"2\\times (\\textcolor{#176c82}{-3})-1=-7","parts":[{"tex":"-3","color":"#176c82"}],"template":"2\\times \\textcolor{#176c82}{x}-1"}},
   ]}},
  {...S("square","累乗に代入する","同じ数を二つ掛け合わせます。",ns.map(n=>substitute(n,true))),
   example:{prompt:m`$x=-3$ のとき、$x^2-1$ の値を求めなさい。`,steps:[
     {title:"",text:m`$x^2$ は $x$ どうしの積です。$-3$ を括弧に入れて、負号も含めて二乗します。`,tex:m`(-3)^2-1=9-1=8`,transfer:{"source":"x=\\textcolor{#176c82}{-3}","target":"(\\textcolor{#176c82}{-3})^2-1=8","parts":[{"tex":"-3","color":"#176c82"}],"template":"\\textcolor{#176c82}{x}^2-1"}},
   ]}}
 ],sec[0]),
 J(chapter,"like-terms","同類項と分配法則","同じ文字の積を一まとまりと見れば、足すのはその係数です。",[m`$3x+2x-3$ の項は $3x,2x,-3$ です。$3x$ の数の部分 $3$ を係数といいます。文字の部分が同じ項を同類項といい、分配法則を逆に使って $3x+2x=(3+2)x=5x$ とまとめます。$x$ と $x^2$、文字を含む項と定数の項はまとめません。`,m`$a(b+c)=ab+ac$。括弧の前が負でも、中のすべての項に掛けます。`],"足し算でまとめるときと、掛け算を配るときの規則を区別します。",[
  {...S("collect","同類項をまとめる","係数を足します。",ns.map(n=>collect(n))),
   example:{prompt:m`$2x+5+4x-3$ を簡単にしなさい。`,steps:[
     {title:"",text:m`符号ごと並べ替え、$x$ の項は係数を足し、数だけの項は数どうしで計算します。`,tex:m`2x+4x+5-3=6x+2`,drawing:{kind:"term-groups",task:{mode:"collect",terms:["2x","+5","+4x","-3"]},workingTex:""}},
   ]}},
  {...S("distribute","括弧を外す","一方だけでなく両方に掛けます。",distributions),
   example:{steps:[
     {title:"",text:m`$x$ と $-3$ の組が三つあります。$x$ も $-3$ もそれぞれ $3$ 倍します。`,tex:m`3(x-3)=3x-9`,drawing:{kind:"term-groups",task:{mode:"distribute",copies:3,constant:-3}}},
   ]}}
 ],sec[0]),
 J(chapter,"monomials","文字式の掛け算と割り算","同じ文字がいくつ掛かっているかを数えると、積の指数が決まります。",[m`$x^2x^3=(x\cdot x)(x\cdot x\cdot x)=x^5$。$x$ が合わせて五つ掛け合わされるため、指数は $5$ になります。$x+x$ のような加法とは違います。`,m`割り算は分数で書き、分子と分母の共通因数を約分します。分母が$0$になる値は除きます。`],"正の整数の指数は、同じ数や文字をいくつ掛け合わせるかを表します。係数どうしは普通の掛け算で計算します。",[
  {...S("multiply","単項式の積","係数の積と文字の積を求めます。",ns.map(n=>monomial(n))),
   example:{steps:[
     {title:"",text:m`掛ける順を変えます。係数は $3\times(-2)=-6$、文字は $x\times x=x^2$ です。`,tex:m`3\cdot(-2)\cdot x\cdot x=-6x^2`,drawing:{kind:"term-groups",task:{mode:"product",terms:["3","x","(-2)","x"]},workingTex:""}},
   ]}},
  {...S("divide","共通因数を約分する","元の分母条件を残します。",ns.map(n=>monomial(n,true))),
   example:{steps:[
     {title:"",text:m`割る式 $3xy$ は $0$ にできないので、$x\ne0,\ y\ne0$ です。分子を $6x$ と $3xy$ の積に分け、共通な $3xy$ を約分します。`,tex:m`\dfrac{18x^2y}{3xy}=\dfrac{6x\cdot\cancel{3xy}}{\cancel{3xy}}=6x`},
   ]}}
 ],sec[0]),
 J(chapter,"expansion","括弧の積と展開","左の括弧の各項を、右の括弧の各項に一度ずつ掛けます。",[m`$(a+b)(c+d)=ac+ad+bc+bd$。一つずつ掛けて、抜けがないようにします。`,m`$(x+a)^2=x^2+2ax+a^2$。$(x+a)(x-a)=x^2-a^2$ は中間の項が打ち消し合う形です。`],"公式の形が見えないときも、分配法則に戻れます。",[{...S("product","二つの括弧の積","四つの積を順に書きます。",[areaExpansion,...ns.slice(1).map(n=>expand(n))]),repairExample:expand(9),
   example:{prompt:m`$(x+4)(x+2)$ を展開しなさい。`,steps:[
     {title:"",text:m`左の括弧から一項、右から一項を選んで掛けます。四つの積のうち、$2x$ と $4x$ をまとめます。`,tex:m`x^2+2x+4x+8=x^2+6x+8`,drawing:{kind:"binomial-product",task:{factors:[1,4,1,2]},workingTex:"x^2+6x+8"}},
   ]}},
  {...S("square","和の平方","平方を同じ二つの括弧の積に直し、分配法則を使います。",ns.map(n=>expand(n,true))),
   example:{steps:[
     {title:"",text:m`$(x+3)^2$ は $(x+3)(x+3)$ です。$x\times3$ と $3\times x$ が一つずつあるので、合わせて $6x$ です。`,tex:m`x^2+3x+3x+9=x^2+6x+9`,drawing:{kind:"binomial-product",task:{factors:[1,3,1,3]},workingTex:"x^2+6x+9"}},
   ]}}
 ],sec[1]),
 factorizationBank,
];
const multipleOf=(d:number,offset:number)=>explained(
 m`$n$ は整数です。$${2*d}n+${offset*d}$ がいつも $${d}$ の倍数になる理由を、式の形を変えて説明しなさい。`,
 m`$${d}$ の倍数とは、$${d}$ にどんな数を掛けたものでしょう。`,
 m`$${2*d}n+${offset*d}=${d}(2n+${offset})$。$n$ が整数なら $2n+${offset}$ も整数なので、$${d}$ の倍数です。`,
);
const checkExpansion=(a:number,b:number,valid:boolean)=>explained(
 m`$-${a}(x-${b})=-${a}x${valid?"+":"-"}${a*b}$ は正しい展開ですか。理由も答えなさい。`,
 "定数の項を作る二つの数を、符号も含めて書き出します。",
 m`定数の項は $(-${a})\times(-${b})=${a*b}$。${valid?"展開は正しいです。":m`符号が違うので、正しくは $-${a}x+${a*b}$ です。`}`,
);
export const algebraChapter=finish(chapter,"algebra",algebraBanks,sec,[
 {lesson:"like-terms",skill:"distribute",practice:checkExpansion(2,4,false),review:checkExpansion(5,3,true)},
 {lesson:"factorization",skill:"common",practice:multipleOf(4,3),review:multipleOf(5,7)},
]);
