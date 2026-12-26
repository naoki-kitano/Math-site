import {radicalPrompt,reserveRoots} from "./junior-squares";
import {J,S,m,q,solved,ns,finish,explained,questionSet} from "./junior-authoring";
import {equationExtraBanks,squareCondition,generalQuadratic} from "./junior-equation-extra";
const chapter="方程式と平方根の基礎",sec=["等式と方程式","平方根と二次方程式"];
const equation=(n:number,fraction=false)=>solved(fraction?m`$\frac{x}3+1=${n+1}$ を解きなさい。`:m`$2x+3=${2*n+3}$ を解きなさい。`,m`$x=${fraction?3*n:n}$。`,fraction?m`$\frac x3$ だけを残すため、まず両辺から $1$ を引きます。`:m`$2x$ だけを残すため、まず両辺から $3$ を引きます。`,fraction?m`両辺から $1$ を引き $\frac x3=${n}$。両辺を $3$ 倍して $x=${3*n}$。元の左辺は $${n}+1=${n+1}$。`:m`両辺から $3$ を引き $2x=${2*n}$。両辺を $2$ で割り $x=${n}$。元の左辺は $2\times${n}+3=${2*n+3}$ で、右辺と一致します。`);
function eliminate(x:number,y:number){
 const sum=x+y,difference=x-y;
 return solved(
  m`$x+y=${sum},\ x-y=${difference}$ を連立して解きなさい。`,
  m`$x=${x},y=${y}$。`,
  m`$y$ の係数は $1,-1$。二式を足すとどうなりますか。`,
  m`二式を足すと $y+(-y)=0$ なので、$2x=${2*x}$ より $x=${x}$。$x+y=${sum}$ に戻すと $${x}+y=${sum}$ より $y=${y}$。$${x}+${y}=${sum}$、$${x}-${y}=${difference}$ で、両方の式を満たします。`,
 );
}
function substitute(x:number,k:number){
 const y=k*x,sum=x+y;
 return solved(
  m`$y=${k}x,\ x+y=${sum}$ を連立して解きなさい。`,
  m`$x=${x},y=${y}$。`,
  m`$x+y=${sum}$ の $y$ を何に置き換えられますか。`,
  m`$y=${k}x$ を代入すると $x+${k}x=${sum}$ なので $x=${x}$。$y=${k}\times${x}=${y}$ です。$${x}+${y}=${sum}$ で、もう一方の式も満たします。`,
 );
}
const eliminations=[[3,2],[1,3],[2,1],[4,2],[5,4],[6,6],[7,5],[8,9]].map(([x,y])=>eliminate(x,y));
const substitutions=[[3,2],[1,2],[2,3],[4,3],[5,2],[6,4],[7,2],[8,3]].map(([x,k])=>substitute(x,k));
const roots=(n:number,both=false)=>solved(both?m`$${n*n}$ の平方根をすべて答えなさい。`:radicalPrompt(n),both?m`$${n}$ と $-${n}$。`:m`$${n}$。`,both?"二乗して指定の数になる数を、正負とも考えます。":"根号は非負の平方根一つを表します。",m`$(${n})^2=(-${n})^2=${n*n}$。`+(both?m`平方根は $${n}$ と $-${n}$ の二つです。`:m`$\sqrt{${n*n}}$ はそのうち非負の $${n}$ です。`));
const zeroRoot=explained(
 m`$0$ の平方根をすべて答えなさい。なぜそれだけですか。`,
 "正の数や負の数を二乗すると、どんな符号になりますか。",
 m`正の数も負の数も、二乗すると正です。$0^2=0$ なので、平方根は $0$ だけです。`,
);
const zeroRootCheck=explained(
 m`「$0$ の平方根は $+0$ と $-0$ の二つ」という説明は正しいですか。理由も答えなさい。`,
 m`数直線で $+0$ と $-0$ の位置を比べます。`,
 m`$+0=-0=0$ なので、二つに数えられません。ほかの数の二乗は正で、平方根は $0$ だけです。`,
);
function quadratic(n:number){
 return solved(
  m`$x^2=${n*n}$ を解きなさい。`,m`$x=\pm${n}$。`,
  "二乗すると符号が消えます。元の数の符号は一つに決まるでしょうか。",
  m`$x^2-${n*n}=0$。平方の差を積にすると $(x-${n})(x+${n})=0$。どちらかの因数が $0$ なので、$x=\pm${n}$ です。`,
 );
}
function zeroProduct(a:number,b:number){
 return solved(
  m`$(x-${a})(x+${b})=0$ を解きなさい。`,m`$x=${a},-${b}$。`,
  "積が $0$ なら、少なくとも一方の因数が $0$ です。",
  m`$x-${a}=0$ または $x+${b}=0$ なので、$x=${a},-${b}$。初めに $x-${a}$ で割ると、$x=${a}$ の場合を落としてしまいます。`,
 );
}
const zeroProducts=[[3,2],[1,3],[2,5],[4,7],[5,4],[6,8],[7,6],[8,3]].map(([a,b])=>zeroProduct(a,b));
export const equationBanks=[
 J(chapter,"linear-equation","等式の変形と一次方程式","左右に同じ操作をすると、等しさを保ったまま文字だけを残せます。",[m`方程式の解は、代入すると等式が成り立つ文字の値です。両辺に同じ数を加減しても、$0$ でない同じ数を掛けたり割ったりしても、等しさを保てます。`,"移項で符号が変わるのは、両辺から同じ項を引いているからです。理由が分からなくなったら両辺に行う操作を書きます。"],"求めた値は元の式へ戻して確かめます。",[
  {...S("linear","両辺を同じように変形する","定数の項を除いてから係数で割ります。",ns.map(n=>equation(n))),
   example:{prompt:m`$3x+2=14$ を解きなさい。`,steps:[
     {title:"",text:m`$x$ を $3$ 倍して $2$ を足す計算を逆にたどります。両辺から $2$ を引き、両辺を $3$ で割ります。`,tex:m`3x=12,\quad x=4`,drawing:{kind:"equation-moves",task:{mode:"remove"},workingTex:""}},
   ]}},
  {...S("fraction","分数のある方程式","分数を含む項を残してから掛けます。",ns.map(n=>equation(n,true))),
   example:{steps:[
     {title:"",text:m`両辺から $1$ を引くと、左辺は $x$ を $3$ で割った数です。割り算を元に戻すため、両辺を $3$ 倍します。`,tex:m`\dfrac{x}{3}=3,\quad x=9`,drawing:{kind:"equation-moves",task:{mode:"fraction"},workingTex:""}},
   ]}}
 ],sec[0]),
 J(chapter,"simultaneous","連立方程式","一方の文字を消すと、もう一方の文字だけの方程式になります。",[m`一つの文字を消して、まず一つの文字だけを含む方程式にします。加減法は二式を足し引きする方法、代入法は一方の式をもう一方へ入れる方法です。`,"一つの文字が求まったら、もう一つも求めます。一方の式だけでなく両方で検算します。"],"消しやすい文字と方法を選びます。",[
  {...S("eliminate","加減法","符号が反対の項を足して消します。",eliminations),
   example:{prompt:m`$2x+y=11,\ x-y=1$ を連立して解きなさい。`,steps:[
     {title:"",text:m`$+y$ と $-y$ は足すと $0$ です。二式を足して $x$ を求め、$x-y=1$ に戻します。`,tex:m`3x=12,\quad x=4,\quad y=3`,drawing:{kind:"equation-moves",task:{mode:"eliminate"},workingTex:""}},
   ]}},
  {...S("substitute","代入法","既に表されている式を使います。",substitutions),
   example:{steps:[
     {title:"",text:m`$y$ はすでに $x$ で表せるので、もう一方の式に代入します。$3x=9$ から $x=3$、$y=2\times3=6$ です。`,tex:m`x+2x=9,\quad x=3,\quad y=6`,transfer:{"source":"y=\\textcolor{#176c82}{2x}","target":"x+\\textcolor{#176c82}{2x}=9","parts":[{"tex":"2x","color":"#176c82"}],"template":"x+\\textcolor{#176c82}{y}=9"}},
   ]}}
 ],sec[0]),
 J(chapter,"square-roots","平方根と根号","二乗して同じ正の数になる数は二つ。根号が表すのはそのうち正の方です。",[m`二乗して $a$ になる数が $a$ の平方根です。$a>0$ なら $\sqrt a,-\sqrt a$ の二つ。$a=0$ なら$0$だけで、$a<0$ に実数の平方根はありません。`,m`$\sqrt a$ は非負の方です。特に $\sqrt{x^2}=|x|$。$|x|$ は非負で、二乗すると $x^2$ になるためです。負の数をそのまま外へ出すことはできません。`],m`$\sqrt9$ の値は $3$、$9$ の平方根は $3,-3$ です。`,[
  {...S("radical","根号の値","非負の方を選びます。",ns.map(n=>roots(n))),
   example:{prompt:m`$\sqrt{81}$ の値を求めなさい。`,steps:[
     {title:"",text:m`$9$ と $-9$ はどちらも二乗すると $81$。根号はそのうち $0$ 以上の方を表します。`,tex:m`\sqrt{81}=9`,drawing:{kind:"square-choices",task:{mode:"radical",root:9},workingTex:""}},
   ]}},
  {...S("both","平方根をすべて求める","二乗してもとの数になるものを探します。",questionSet(roots(3,true),roots(1,true),[roots(2,true),roots(4,true),zeroRoot,roots(6,true)],[zeroRootCheck,roots(8,true)])),
   example:{prompt:m`$121$ の平方根をすべて答えなさい。`,steps:[
     {title:"",text:m`二乗して $121$ になる数をすべて選びます。$11$ も $-11$ も条件を満たします。`,tex:m`11^2=(-11)^2=121`,drawing:{kind:"square-choices",task:{mode:"both",root:11},workingTex:""}},
   ]}}
 ],sec[1]),
 J(chapter,"quadratic-equation","二次方程式と積が0になる条件","積が $0$ なら、少なくとも一方の因数が $0$。各因数から解を拾います。",[m`$AB=0$ なら $A=0$ または $B=0$。$A=0$ でなければ、$0$でない $A$ で両辺を割って $B=0$ と分かります。積が$0$でない場合にこの考え方を使うことはできません。`,m`$x^2=a$ では、実数解は $a>0$ なら正負二つ、$a=0$ なら$0$だけ、$a<0$ ならありません。一般の二次方程式も、両辺に同じ数を足して平方の形に直すと解けます。`,m`$ax^2+bx+c=0$（$a\ne0$）の両辺を $a$ で割り、定数項を右辺へ移します。両辺に $\left(\frac{b}{2a}\right)^2$ を足すと $\left(x+\frac{b}{2a}\right)^2=\frac{b^2-4ac}{4a^2}$。したがって $b^2-4ac\geqq0$ のとき $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$。一方、$b^2-4ac<0$ のときは、平方の式の右辺が負になるため、実数解はありません。`],"文字を含む因数で両辺を割る前に、$0$になる解を落とさないか考えます。",[
  {...S("square","二乗の方程式","二乗すると正負の符号が消えます。$a>0$ なら $x^2=a$ の解は $x=\\pm\\sqrt a$。$a=0$ なら $x=0$ だけです。",ns.map(n=>reserveRoots(quadratic(n),n))),
   example:{prompt:m`$x^2=5$ を解きなさい。`,steps:[
     {title:"",text:m`二乗して $5$ になる数を探します。$5$ は正なので、$\sqrt5$ とその反対の数の二つです。`,tex:m`x=\pm\sqrt5`},
   ]}},
  {...S("zero-product","積を0にする","二つの因数を別々に$0$と置きます。",zeroProducts),
   example:{prompt:m`$(x-1)(x+4)=0$ を解きなさい。`,steps:[
     {title:"",text:m`積が $0$ なら、少なくとも一方の因数が $0$ です。$x-1$ で割ると、$x=1$ の場合が抜けます。`,tex:m`x-1=0\ \text{または}\ x+4=0,\qquad x=1,-4`,drawing:{kind:"equation-moves",task:{mode:"zero-factors"},workingTex:""}},
   ]}},
  {...squareCondition,example:{prompt:m`$(x-2)^2=0$ を実数の範囲で解き、理由を答えなさい。`,steps:[
     {title:"",text:m`二乗して $0$ になる数は $0$ だけです。二乗する前の $x-2$ が $0$ なので、解は一つです。`,tex:m`x-2=0,\quad x=2`},
   ]}},
  {...generalQuadratic,example:{title:"平方を作って解く",steps:[
     {title:"",text:m`$(x+a)^2$ の一次の係数は $2a$ です。$-2$ の半分は $-1$ なので、両辺に $(-1)^2$ を足します。`,tex:m`x^2-2x+1=4+1,\quad(x-1)^2=5`,drawing:{kind:"equation-moves",task:{mode:"add-square"},workingTex:""}},
     {title:"",text:m`二乗する前の $x-1$ は $5$ の平方根です。正負の両方を取り、両辺に $1$ を足します。`,tex:m`x-1=\pm\sqrt5,\quad x=1\pm\sqrt5`},
   ]}}
 ],sec[1])
];
equationBanks.splice(2,0,equationExtraBanks[1]);
equationBanks.splice(4,0,equationExtraBanks[0]);
const keepZero=(n:number)=>explained(
 m`$x^2=${n}x$ を解きなさい。初めに両辺を $x$ で割ると、どんな問題が起こりますか。`,
 m`両辺から $${n}x$ を引き、左辺を積の形にします。`,
 m`$x(x-${n})=0$ より $x=0,${n}$。$x$ で割れるのは $x\ne0$ のときだけなので、初めに割ると解 $x=0$ を落とします。`,
);
const divideBothSides=(constant:number,right:number)=>explained(
 m`$2x+${constant}=${right}$ の両辺を $2$ で割って $x+${constant}=${right/2}$ としました。この変形は正しいですか。理由も答えなさい。`,
 m`左辺全体を括弧で囲み、どの項を $2$ で割るのか確かめます。`,
 m`左辺の定数の項も $2$ で割る必要があります。正しくは $x+${constant/2}=${right/2}$ です。`,
);
export const equationChapter=finish(chapter,"equations",equationBanks,sec,[
 {lesson:"linear-equation",skill:"linear",practice:divideBothSides(6,18),review:divideBothSides(4,16)},
 {lesson:"quadratic-equation",skill:"zero-product",practice:keepZero(3),review:keepZero(7)},
]);
