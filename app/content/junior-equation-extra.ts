import {reserveRoots} from "./junior-squares";
import {J,S,m,solved,ns,skill,explained} from "./junior-authoring";
const radicands=[3,2,5,6,7,10,11,13];
function simplify(k:number,n:number){
 const a=k*k;
 return explained(m`$\sqrt{${a*n}}$ を簡単にしなさい。`,
  "根号の中の数を割り切る平方数を探します。",
  m`$${a}=${k}^2$ なので $\sqrt{${a*n}}=\sqrt{${a}\cdot${n}}=${k}\sqrt{${n}}$。`);
}
const squareFactors=[[2,3],[2,2],[2,5],[3,5],[2,7],[4,2],[3,7],[5,3]].map(([k,n])=>simplify(k,n));
const rationalize=(n:number)=>solved(m`$\frac1{\sqrt{${n}}}$ の分母を有理化しなさい。`,m`$\frac{\sqrt{${n}}}{${n}}$。`,m`分母の $\sqrt{${n}}$ に何を掛けると整数になりますか。`,m`$\frac{\sqrt{${n}}}{\sqrt{${n}}}=1$ を掛けると、値を変えずに分母を整数にできます。$\frac1{\sqrt{${n}}}=\frac{\sqrt{${n}}}{\sqrt{${n}}\sqrt{${n}}}=\frac{\sqrt{${n}}}{${n}}$。`);
const formula=(n:number,word=false)=>solved(word?m`一個 $120$ 円の品物を何個か買い、袋代 $20$ 円を合わせて $${120*n+20}$ 円払いました。個数を求めなさい。`:m`$y=${n+1}x+2$ を $x$ について解きなさい。`,word?m`$${n}$ 個。`:m`$x=\frac{y-2}{${n+1}}$。`,word?"分からない量を文字にし、数量の関係を式にします。":"指定された文字だけを一方の辺に残します。",word?m`個数を $x$ とすると、品物代と袋代の合計は $120x+20=${120*n+20}$。袋代を引くと $120x=${120*n}$。解は正の整数 $x=${n}$ なので、買ったのは $${n}$ 個です。`:m`両辺から $2$ を引いて $y-2=${n+1}x$。両辺を $${n+1}$ で割ると $x=\frac{y-2}{${n+1}}$。`);
export const equationExtraBanks=[
 J("方程式と平方根の基礎","root-calculation","平方根の計算と有理化","根号の中を平方数と残りの積に分けると、平方数を根号の外へ出せます。",[m`$a,b\geqq0$ のとき $\sqrt{ab}=\sqrt a\sqrt b$。積全体を二乗すると $ab$ になり、非負であることから確かめられます。`,m`同じ根号の項は $2\sqrt3+\sqrt3=3\sqrt3$ とまとめられます。$\sqrt{a+b}$ を $\sqrt a+\sqrt b$ に分けることは、一般にはできません。`],"分母を有理化するときは、分子にも同じ数を掛けます。",[
  {...S("simplify","平方数を外に出す","積として分けます。",squareFactors),
   example:{prompt:m`$\sqrt{18}$ を簡単にしなさい。`,steps:[
     {title:"",text:m`面積 $18$ の正方形を縦と横にそれぞれ三等分すると、一枚の面積は $2$。元の一辺は $\sqrt{2}$ の $3$ 本分です。`,tex:m`\sqrt{18}=\sqrt{9\times2}=3\sqrt{2}`,drawing:{kind:"square-choices",task:{mode:"split",unit:2},workingTex:""}},
   ]}},
  {...S("rationalize","分母の根号を外す","分母の根号と同じ数を、分子と分母に掛けます。",radicands.map(rationalize)),
   example:{steps:[
     {title:"",text:m`$\sqrt3$ をもう一つ掛けると分母が $3$ になります。値を変えないように、分子にも同じ数を掛けます。`,tex:m`\dfrac{1}{\sqrt3}\times\dfrac{\textcolor{#176c82}{\sqrt3}}{\textcolor{#176c82}{\sqrt3}}=\dfrac{\sqrt3}{3}`},
   ]}}
 ],"平方根と二次方程式"),
 J("方程式と平方根の基礎","formula-quantities","式の変形と数量の関係","求める文字を一つ選び、その文字に掛かる数や足された量を取り除きます。",[m`「$x$ について解く」は、$x=$ の形にすることです。数値が一つに決まるとは限らず、ほかの文字を使って表すこともあります。`,"文章題では、文字が何の量かと単位を決め、同じ量を表す式同士を等号で結びます。求めた数が個数や長さとして使えるかも確認します。"],"式を作る前に、何を求めるかを言葉で確かめます。",[
  {...S("rearrange","指定された文字を残す","両辺に同じ操作をします。",ns.map(n=>formula(n))),
   example:{prompt:m`$y=3x-5$ を $x$ について解きなさい。`,steps:[
     {title:"",text:m`$x$ を含む辺を左に書きます。両辺に $5$ を足し、$y+5$ 全体を $3$ で割ります。`,tex:m`3x=y+5,\quad x=\dfrac{y+5}{3}`,drawing:{kind:"equation-moves",task:{mode:"isolate"},workingTex:""}},
   ]}},
  {...S("word","文章を等式にする","個数と金額を区別します。",ns.map(n=>formula(n,true))),
   example:{steps:[
     {title:"",text:m`個数を $x$ とすると $120x+20=380$。袋代を引いた金額を一個の値段で割ると、$360\div120=3$ なので $3$ 個です。`,tex:m`120x=360,\quad x=3`,drawing:{kind:"equation-moves",task:{mode:"cost"},workingTex:""}},
   ]}}
 ],"等式と方程式")
];
const realSolutions=(equation:string,reason:string)=>explained(
 equation+" を実数の範囲で解き、理由を答えなさい。",
 "右辺の符号を見て、実数を二乗するとどんな値を取るか考えます。",
 reason,
);
const cases=[
 realSolutions(m`$x^2=0$`,m`二乗して $0$ になるのは $0$ だけなので、$x=0$。`),
 realSolutions(m`$x^2=-1$`,m`実数の二乗は $0$ 以上なので、実数解はありません。`),
 reserveRoots(realSolutions(m`$x^2=4$`,m`$4$ は正なので平方根は二つ。$2^2=(-2)^2=4$ より $x=\pm2$。`),2),
 realSolutions(m`$x^2=-4$`,m`実数の二乗は負にならないので、実数解はありません。`),
 realSolutions(m`$(x-1)^2=0$`,m`二乗して $0$ になるのは $0$ だけ。$x-1=0$ より $x=1$。`),
 realSolutions(m`$x^2=2$`,m`$2$ は正なので平方根は二つ。根号が表す正の値と、その反対の数で $x=\pm\sqrt2$。`),
 realSolutions(m`$(x+2)^2=0$`,m`二乗して $0$ になるのは $0$ だけ。$x+2=0$ より $x=-2$。`),
 realSolutions(m`$x^2=-2$`,m`実数の二乗は $0$ 以上なので、実数解はありません。`),
];
export const squareCondition=skill("real-solutions","実数解の有無と個数","右辺が正・$0$・負のどれかを先に確かめます。",cases[0],cases.slice(1));
export const generalQuadratic=S("formula","平方の形と解の公式","因数分解が見付からないときは、平方の形へ変えます。",ns.map(n=>{
 const rad=n+2,integerRoot=Number.isInteger(Math.sqrt(rad));
 let outside=1;for(let candidate=2;candidate*candidate<=rad;candidate++)if(rad%(candidate*candidate)===0)outside=candidate;
 const root=integerRoot?String(Math.sqrt(rad)):outside===1?m`\sqrt{${rad}}`:m`${outside}\sqrt{${rad/(outside*outside)}}`;
 const solution=integerRoot?m`x=${1+Math.sqrt(rad)},${1-Math.sqrt(rad)}`:m`x=1\pm${root}`;
 const first=m`$(x-1)^2=x^2-2x+1$ なので、平方を作るには $1$ が必要です。$x^2-2x=${n+1}$ の両辺に $1$ を足すと $(x-1)^2=${rad}$。`;
 const extract=!integerRoot&&outside>1?m`$\sqrt{${rad}}=\sqrt{${outside**2}\times${rad/(outside**2)}}=${root}$。`:"";
 const last=extract+m`$x-1=\pm${root}$ なので、両辺に $1$ を足すと $${solution}$。`;
 return {...solved(m`$x^2-2x-${n+1}=0$ を実数の範囲で解きなさい。`,m`$${solution}$。`,
   "左辺の最初の二項に何を足すと、差の二乗になるか考えます。",first+"\n"+last),
   steps:[{title:"平方を作る",text:first},{title:"平方根を二つとも使う",text:last}]};
}));
