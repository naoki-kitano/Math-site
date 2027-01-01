import {chapterTask,type CalculusQuestion,q,solutionSteps,copyCalculation,withResult} from "./math3-worked";
import type {Lesson,Exercise,Example} from "./lessons";
const m=String.raw;
type Q=CalculusQuestion & {reason?:string};
function iq(family:string,integrand:string,result:string,domain:string,hint:string,work:string|[string,string],check:string,checkReason=''):Q {
 const primitive=result==="0"?"C":result+"+C";
 const prompt=m`$\int `+integrand+m`\,dx$ を求め、微分して確かめなさい。`+domain;
 const answer=`$${primitive}$（$C$ は積分定数）。`;
 // Every route reaches the derivation without opening the hint. Some
 // substitutions need a separate step to change both the variable and dx.
 const [setup,calculation]=typeof work==="string"?["",work]:work;
 const steps=[
  ...(setup?[{title:"",text:setup}]:[]),
  {title:"",text:calculation+"原始関数は "+answer},
  {title:"微分して検算",text:checkReason+"$"+check+"$。"}
 ];
 return {...q(family,prompt,answer,hint,steps.map(s=>s.text).join("\n")),steps};
}
const example=(title:string,item:Q):Example=>({title,prompt:item.prompt,steps:[{title:"着目する",text:item.hint},...solutionSteps(item,"途中式と検算")]});
type S=Lesson["supplements"][number];
const s=(id:string,title:string,text:string,tex:string,check:string,answer:string):S=>({id,title,text,tex,check,answer});
export const math3Chapter6Lessons:Lesson[]=[];
export const math3Chapter6Exercises:Exercise[]=[];
export const math3AntiderivativeOrder=["antiderivative-constant","power-integrals","trig-basic-integrals","exponential-integrals","linear-inner-integrals","reverse-chain-integrals","log-derivative-integrals","algebra-before-integrals","partial-fractions","trig-transform-integrals","substitution-integrals","radical-substitution","trig-substitution","parts-introduction","parts-log-trig","choose-integral"].map(x=>"m3-"+x);
function exercise(item:Q,lesson:string,id:string,stage:Exercise["stage"],family=item.family):Exercise{
 const steps=solutionSteps(item);
 if(item.reason)steps.unshift({title:"方法を選ぶ",text:item.reason});
 return {id,lesson,stage,family,repair:family,kind:"paper",answerInSteps:true,prompt:item.prompt,
  answer:item.reason?item.reason+" "+item.answer:item.answer,hints:[item.hint],steps};
}
function add(slug:string,title:string,description:string,introduction:string[],rule:string,examples:Example[],supplements:S[],ready:Q[],guided:Q[],practice:Q[],review:Q[],prerequisite:string){
 const lesson:Lesson={slug:"m3-"+slug,title,description,basicsTitle:title,subject:"数学III",chapter:"不定積分",introduction,rule,examples,supplements,guidedAfterExamples:true,prerequisites:[{slug:prerequisite,label:"関連する基礎"}]};
 math3Chapter6Lessons.push(lesson);
 for(const [stage,items] of [["ready",ready],["guided",guided],["practice",practice],["review",review]] as const)
  items.forEach((item,i)=>math3Chapter6Exercises.push(exercise(item,lesson.slug,lesson.slug+"-"+stage+"-"+(i+1)+"-v1",stage)));
}
const all="実数全体で考えます。";
const pos=m`$x>0$ で考えます。`;
const nonzero=m`$x=0$ を含まない一つの区間で考えます。`;
const constantSupport=s("constant","同じ微分になる関数の集まり",m`ある区間で $F'=f$ なら $F$ は $f$ の原始関数です。定数を足しても微分は同じ。逆に二つの原始関数の差は導関数がゼロなので、その区間で定数です。`,m`\int f(x)\,dx=F(x)+C`,m`$\int2x\,dx$ を求めなさい。`,m`$x^2+C$。微分すると $2x$。区間が分かれているときは、各区間で定数を独立に選べます。`);
add("antiderivative-constant","原始関数と積分定数","曲線を上下にずらしても同じ位置での傾きは変わりません。",[
 m`$F'(x)=f(x)$ となる関数 $F$ を、$f$ の原始関数といいます。例えば $x^2$ を微分すると $2x$ なので、$x^2$ は $2x$ の原始関数です。`,
 m`$x^2+3$ や $x^2-5$ も微分すると $2x$。これらをまとめた $x^2+C$ を不定積分とし、$\int2x\,dx=x^2+C$ と書きます。$C$ は任意の定数です。`,
 m`$dx$ は積分する変数が $x$ であることを表します。`
],m`答えを微分して元の式へ戻るか確認し、積分定数を付けます。原始関数の差が定数になるのは、一つの区間で考えるときです。`,[
 example("足してもよいのはどんな量か",iq("constant",m`2x`,m`x^2`,m`実数全体で、$x^2+2$ と $x^2+2x$ のどちらが原始関数ですか。`,m`$x^2$ に足した部分を微分すると、どちらが $0$ になりますか。`,m`$(x^2+2)'=2x$ ですが、$(x^2+2x)'=2x+2$。$x^2+2$ の方です。$2$ はどの定数に替えてもかまいません。`,m`(x^2+C)'=2x`)),
 example("通る点から定数を決める",chapterTask("initial-value",m`実数全体で $F'(x)=2x$、$F(-2)=1$ を満たす関数 $F$ を求めなさい。`,
  m`$F'(x)=2x$ からは $F(x)=x^2+C$ までしか決まりません。点 $(-2,1)$ の高さを使います。`,
  {title:"",text:m`$x$ に $-2$ を入れたとき、$F(x)$ が $1$ になります。`,tex:m`1=(-2)^2+C`,transfer:{"source": "F(-2)=\\textcolor{#176c82}{1},\\quad x=\\textcolor{#936114}{-2}", "target": "\\textcolor{#176c82}{1}=(\\textcolor{#936114}{-2})^2+C", "parts": [{"tex": "1", "color": "#176c82"}, {"tex": "-2", "color": "#936114"}], "template": "\\textcolor{#176c82}{F(x)}=(\\textcolor{#936114}{x})^2+C"}},
  m`$1=4+C$ より $C=-3$。$F(x)=x^2-3$ です。微分すると $2x$ に戻り、$F(-2)=4-3=1$ です。`))
],[constantSupport,s("initial-value","積分定数を条件から決める",m`微分だけでは定数 $C$ は決まりません。$F(0)=-1$ などの関数の値を使うと、$C$ を一つに決められます。`,m`F(x)=x^2+C`,m`$F'(x)=2x$、$F(0)=-1$ のとき、$F(x)$ を求めなさい。`,m`$F'(x)=2x$ より $F(x)=x^2+C$。$F(0)=C=-1$ なので、$F(x)=x^2-1$ です。`)],[
 q("constant",m`$x^2$ と $x^2+7$ を微分し、違いを説明しなさい。`,m`どちらも $2x$。定数の違いは微分で消えます。`,m`定数 $7$ は $x$ が変わるとどうなりますか。`,m`$(x^2+7)'=2x+0=2x$。`),
 q("initial-value",m`$F(x)=x^2+C$、$F(0)=4$ なら $C$ は？`,m`$C=4$。`,m`$F(0)=4$ は、$x=0$ のとき $F(x)=4$ という条件です。`,m`$F(0)=0+C=4$。`)
],[
 iq("constant","3x^2","x^3",all,m`微分して $3x^2$ になる関数を探します。`,m`$(x^3)'=3x^2$。定数を足しても微分すると消えます。`,"(x^3+C)'=3x^2"),
 q("initial-value",m`$F'=3x^2$、$F(1)=0$ なら $F$ は？`,m`$F=x^3-1$。`,m`$x^3+C$ に点の条件を入れます。`,m`$0=1+C$ なので $C=-1$。$(x^3-1)'=3x^2$、$F(1)=0$。`)
],[
 iq("constant","1","x",all,m`微分すると $1$ になる一次式です。`,m`$(x)'=1$ で、定数 $C$ を足しても導関数は $1$ です。`,"(x+C)'=1"),
 iq("constant","0","0",all,m`微分してゼロになる関数を考えます。`,m`一つの区間で導関数が常に $0$ なら、その関数は定数です。`,"(C)'=0"),
 iq("constant","(2x+1)","x^2+x",all,m`和の各項を逆にたどります。`,m`$(x^2)'=2x$、$x'=1$ なので、二つの原始関数を足します。`,"(x^2+x+C)'=2x+1"),
 q("initial-value",m`$F'=1$、$F(2)=5$ を満たす $F$ は？`,m`$F=x+3$。`,m`$F=x+C$ に代入します。`,m`$5=2+C$ より $C=3$。$F'=1$ も確認できます。`),
 q("constant",m`$\int2x\,dx=x^2$ とだけ書くと、何が不足していますか。`,m`任意の積分定数 $C$。`,m`微分して $2x$ になる関数は、$x^2$ のほかにもありますか。`,m`どんな定数 $C$ でも $(x^2+C)'=2x$。不定積分では原始関数をすべて表します。`),
 q("initial-value",m`$F'=2x+1$、$F(0)=-2$ のとき $F$ は？`,m`$F=x^2+x-2$。`,m`$F=x^2+x+C$ に、$x=0$ のとき $F=-2$ という条件を入れます。`,m`$F=x^2+x+C$、$C=-2$。微分すると $2x+1$。`)
],[
 iq("constant","4x^3","x^4",all,m`微分で指数が一つ下がるので、$x^4$ の導関数を調べます。`,m`$x^4$ の導関数が $4x^3$ です。`,"(x^4+C)'=4x^3"),
 q("initial-value",m`$F'=4x^3$、$F(1)=2$ のとき $F$ は？`,m`$F=x^4+1$。`,m`$F=x^4+C$ を使います。`,m`$2=1+C$ から $C=1$。微分と値の条件を満たします。`)
],"m3-power-derivatives");

add("power-integrals","べきと逆数の積分","微分で元のべきに戻すには、指数を一つ増やしてその指数で割ります。ただし指数がマイナス1のときは、対数を使います。",[
 m`$(x^{r+1})'=(r+1)x^r$ なので、$r\ne-1$ なら $\int x^r\,dx=\dfrac{x^{r+1}}{r+1}+C$。微分で掛かる係数で割ります。分数指数はまず $x>0$ で扱います。`,
 m`$x^r$ の積分で $r=-1$ なら、$r+1=0$ なので $r+1$ で割れません。代わりに $(\log|x|)'=\dfrac1x$ より $\int\dfrac1x\,dx=\log|x|+C$ です。`,
 m`$\log|x|$ は $x>0$ では $\log x$、$x<0$ では $\log(-x)$。どちらも微分すると $\dfrac1x$。ゼロをまたがない一つの区間で考えます。`
],m`根号・分母を指数で読み、指数が $-1$ かを先に区別します。`,[
 example("指数と係数の負号",iq("power",m`-2x^{-2}`,m`\dfrac2x`,nonzero,m`$-2$ が二か所あります。指数には $1$ を足し、係数は新しい指数で割ります。`,m`新しい指数は $-2+1=-1$。係数は $\frac{-2}{-1}=2$ です。`,m`\left(\dfrac2x+C\right)'=-2x^{-2}`)),
 example("分母の負号をどう扱うか",iq("reciprocal",m`\dfrac1{-x}`,m`-\log(-x)`,m`$x<0$ とし、絶対値を外して答えなさい。`,m`$-x>0$ ですが、$\log(-x)$ を微分すると、真数の微分 $-1$ も掛かります。`,m`$\frac1{-x}=-\frac1x$ なので、対数の前にも負号を付けます。$x<0$ では $|x|=-x$ です。`,m`\big(-\log(-x)+C\big)'=-\dfrac{-1}{-x}=\dfrac1{-x}`))
],[
 s("power","増やした指数で割る",m`$r\ne-1$ のとき、指数を一つ増やし、その新しい指数で割ります。分数指数では $x>0$ で公式を使います。`,m`\int x^r\,dx=\frac{x^{r+1}}{r+1}+C`,m`$\int\sqrt{x}\,dx$ は？`,m`$x^{\frac12}$ と読み、$\dfrac23x^{\frac32}+C$。微分すると $x^{\frac12}$。`),
 s("reciprocal","対数の絶対値",m`$0$ を含まない一つの区間で考えます。$x>0$ でも $x<0$ でも、$\log|x|$ の微分は $\frac1x$ です。`,m`\int\frac1x\,dx=\log|x|+C`,m`$x<0$ で $\int\dfrac7x\,dx$ は？`,m`$7\log|x|+C$ です。$x<0$ では $\log|x|=\log(-x)$ で、微分すると $\frac{-1}{-x}=\frac1x$ です。`)
],[
 iq("power","x^2",m`\dfrac{x^3}3`,all,m`どのべきを微分すると $x^2$ の項になりますか。`,m`指数に $1$ を足して $3$ にし、$x^3$ を $3$ で割ります。`,m`(\dfrac{x^3}3+C)'=x^2`),
 iq("reciprocal",m`\dfrac2x`,m`2\log|x|`,nonzero,m`定数倍を残します。`,m`$(\log|x|)'=\frac1x$ なので、$\log|x|$ を $2$ 倍します。`,m`(2\log|x|+C)'=\dfrac2x`)
],[
 iq("power",m`\sqrt{x}`,m`\dfrac23x^{\frac32}`,pos,m`$\sqrt{x}=x^{\frac12}$ と読みます。`,m`$\sqrt x=x^{\frac12}$。指数に $1$ を足して $\frac32$ にし、その数で割ると係数は $\frac23$ です。`,m`(\dfrac23x^{\frac32}+C)'=x^{\frac12}`),
 iq("reciprocal",m`-\dfrac3x`,m`-3\log|x|`,nonzero,m`負の定数倍もそのまま残します。`,m`$(\log|x|)'=\frac1x$ を使い、$\log|x|$ に $-3$ を掛けます。`,m`(-3\log|x|+C)'=-\dfrac3x`)
],[
 iq("power",m`\dfrac1{\sqrt{x}}`,m`2\sqrt{x}`,pos,m`指数は $-\dfrac12$ です。`,m`$\frac1{\sqrt x}=x^{-\frac12}$。新しい指数は $-\frac12+1=\frac12$ なので、$x^{\frac12}$ を $\frac12$ で割ります。`,m`(2\sqrt{x}+C)'=\dfrac1{\sqrt{x}}`),
 iq("power",m`\dfrac3{x^4}`,m`-\dfrac1{x^3}`,nonzero,m`$3x^{-4}$ と読みます。`,m`$3x^{-4}$ の指数を $-3$ にして割ると、$3\cdot\frac{x^{-3}}{-3}=-x^{-3}$。`,m`(-x^{-3}+C)'=3x^{-4}`),
 iq("power","(2x^2-3x+1)",m`\dfrac23x^3-\dfrac32x^2+x`,all,m`和は項ごとに積分します。`,m`各項の指数を増やしてその数で割ります。`,m`(\dfrac23x^3-\dfrac32x^2+x+C)'=2x^2-3x+1`),
 iq("reciprocal",m`\dfrac1{2x}`,m`\dfrac12\log|x|`,nonzero,m`$\dfrac12$ 倍の逆数です。`,m`$\frac1{2x}=\frac12\cdot\frac1x$。$\log|x|$ の係数は $\frac12$ です。`,m`(\dfrac12\log|x|+C)'=\dfrac1{2x}`),
 iq("power",m`x^{\frac23}`,m`\dfrac35x^{\frac53}`,pos,m`新しい指数は $\dfrac53$。`,m`新しい指数は $\frac23+1=\frac53$。$x^{\frac53}$ を $\frac53$ で割ると係数は $\frac35$ です。`,m`(\dfrac35x^{\frac53}+C)'=x^{\frac23}`),
 iq("reciprocal",m`\dfrac5x`,m`5\log|x|`,m`$x<0$ で考えます。`,m`負の範囲で $\log x$ は使えません。`,m`$x<0$ では $\log|x|=\log(-x)$ を微分すると $\frac{-1}{-x}=\frac1x$。これを $5$ 倍します。`,m`(5\log(-x)+C)'=5\cdot\dfrac{-1}{-x}=\dfrac5x`)
],[
 iq("power",m`\dfrac2{x^3}`,m`-\dfrac1{x^2}`,nonzero,m`$2x^{-3}$ の指数を一つ増やします。`,m`$2x^{-3}$ の指数を $-2$ にして割ると、$2\cdot\frac{x^{-2}}{-2}=-x^{-2}$。`,m`(-x^{-2}+C)'=2x^{-3}`),
 iq("reciprocal",m`\dfrac4x`,m`4\log|x|`,nonzero,m`指数を増やす公式で割れない場合です。`,m`$(\log|x|)'=\frac1x$ なので、$\log|x|$ を $4$ 倍します。`,m`(4\log|x|+C)'=\dfrac4x`)
],"m3-antiderivative-constant");

const trigDomain=m`被積分関数が定義される一つの区間で考えます。`;
add("trig-basic-integrals","三角関数の基本積分","答えを微分したときに元の正弦・余弦に戻るよう、符号を選びます。",[
 m`$(\sin x)'=\cos x$ より $\int\cos x\,dx=\sin x+C$。$(\cos x)'=-\sin x$ なので $\int\sin x\,dx=-\cos x+C$ です。`,
 m`$(\tan x)'=\dfrac1{\cos^2x}$ から $\int\dfrac1{\cos^2x}\,dx=\tan x+C$。分母がゼロになる点を含まない区間で使います。角は弧度法です。`
],m`微分公式と照合し、負号と定義される区間を確認します。`,[
 example("負号を含む正弦を戻す",iq("sin-cos",m`-3\sin x`,m`3\cos x`,all,m`余弦を微分すると負号が付きます。戻るとき、係数の符号をどちらにすればよいでしょうか。`,m`$(\cos x)'=-\sin x$。この $3$ 倍で $-3\sin x$ が作れます。`,m`(3\cos x+C)'=3(-\sin x)=-3\sin x`)),
 example("正接の導関数を見つける",iq("tan-primitive",m`(1+\tan^2 x)`,m`\tan x`,trigDomain,m`$\cos x\ne0$ の区間で、$\tan x=\frac{\sin x}{\cos x}$ を使って分母をそろえます。`,m`$1+\tan^2x=\frac{\cos^2x+\sin^2x}{\cos^2x}=\frac1{\cos^2x}$。これは正接の導関数です。`,m`(\tan x+C)'=\dfrac1{\cos^2x}=1+\tan^2x`))
],[
 s("sin-cos","正弦と余弦の符号",m`$(\cos x)'=-\sin x$ なので、$\sin x$ の原始関数は $-\cos x$。$\cos x$ の原始関数は $\sin x$ です。`,m`(-\cos x)'=\sin x,\quad(\sin x)'=\cos x`,m`$\int(3\sin x+2\cos x)\,dx$ は？`,m`$-3\cos x+2\sin x+C$ です。微分すると $3\sin x+2\cos x$ に戻ります。`),
 s("tan-primitive","分母が余弦の二乗",m`正接の導関数を逆に使います。$\cos x=0$ では元の式も正接も定義されません。`,m`(\tan x)'=\frac1{\cos^2x}`,m`$\cos x\ne0$ の一つの区間で $\int\dfrac5{\cos^2x}\,dx$ は？`,m`$5\tan x+C$ です。微分すると $\frac5{\cos^2x}$ に戻ります。`)
],[
 iq("sin-cos",m`\cos x`,m`\sin x`,all,m`正弦の微分を逆に読みます。`,m`$(\sin x)'=\cos x$ で、定数を足しても導関数は変わりません。`,m`(\sin x+C)'=\cos x`),
 iq("tan-primitive",m`\dfrac2{\cos^2x}`,m`2\tan x`,trigDomain,m`定数 $2$ を残します。`,m`$(\tan x)'=\frac1{\cos^2x}$ なので、$\tan x$ を $2$ 倍します。`,m`(2\tan x+C)'=\dfrac2{\cos^2x}`)
],[
 iq("sin-cos",m`2\sin x`,m`-2\cos x`,all,m`$(-\cos x)'=\sin x$ なので、その $2$ 倍を考えます。`,m`$(-\cos x)'=\sin x$ より、$-\cos x$ を $2$ 倍します。`,m`(-2\cos x+C)'=2\sin x`),
 iq("tan-primitive",m`-\dfrac1{\cos^2x}`,m`-\tan x`,trigDomain,m`正接の微分の符号を反転します。`,m`$\cos x\ne0$ の区間で、$\tan x$ を微分すると $\frac1{\cos^2x}$。負号も残します。`,m`(-\tan x+C)'=-\dfrac1{\cos^2x}`)
],[
 iq("sin-cos",m`3\cos x`,m`3\sin x`,all,m`$(\sin x)'=\cos x$ なので、$3\cos x$ の原始関数も $3$ 倍します。`,m`$(\sin x)'=\cos x$ より、$\sin x$ を $3$ 倍します。`,m`(3\sin x+C)'=3\cos x`),
 iq("sin-cos",m`-\sin x`,m`\cos x`,all,m`余弦の導関数そのものです。`,m`$(\cos x)'=-\sin x$ なので、負号も含めて一致します。`,m`(\cos x+C)'=-\sin x`),
 iq("sin-cos",m`(\sin x+\cos x)`,m`-\cos x+\sin x`,all,m`二つの項を別々に積分します。`,m`$\sin x$ は $-\cos x$ の微分、$\cos x$ は $\sin x$ の微分です。二つの原始関数を足します。`,m`(-\cos x+\sin x+C)'=\sin x+\cos x`),
 iq("tan-primitive",m`\dfrac3{\cos^2x}`,m`3\tan x`,trigDomain,m`正接の微分の三倍です。`,m`$\cos x\ne0$ の区間では $(\tan x)'=\frac1{\cos^2x}$。分子に合わせて $3$ 倍します。`,m`(3\tan x+C)'=\dfrac3{\cos^2x}`),
 iq("sin-cos",m`(2\cos x-\sin x)`,m`2\sin x+\cos x`,all,m`第二項の負号は余弦の微分と一致します。`,m`$2\cos x$ は $2\sin x$ の微分、$-\sin x$ は $\cos x$ の微分です。原始関数を足します。`,m`(2\sin x+\cos x+C)'=2\cos x-\sin x`),
 iq("tan-primitive",m`\dfrac1{2\cos^2x}`,m`\dfrac12\tan x`,trigDomain,m`係数 $\dfrac12$ を残します。`,m`$\frac1{2\cos^2x}=\frac12(\tan x)'$ なので、$\tan x$ を半分にします。`,m`(\dfrac12\tan x+C)'=\dfrac1{2\cos^2x}`)
],[
 iq("sin-cos",m`(\cos x-2\sin x)`,m`\sin x+2\cos x`,all,m`第二項は $2\cos x$ の微分です。`,m`$\cos x$ は $\sin x$ の微分、$-2\sin x$ は $2\cos x$ の微分です。二つの原始関数を足します。`,m`(\sin x+2\cos x+C)'=\cos x-2\sin x`),
 iq("tan-primitive",m`-\dfrac2{\cos^2x}`,m`-2\tan x`,trigDomain,m`$\dfrac1{\cos^2x}$ の原始関数 $\tan x$ を $-2$ 倍します。`,m`$\cos x\ne0$ の区間で $-2(\tan x)'=-\frac2{\cos^2x}$ です。`,m`(-2\tan x+C)'=-\dfrac2{\cos^2x}`)
],"m3-trigonometric-derivatives");

add("exponential-integrals","指数関数の積分","指数関数を微分すると現れる定数で割ると、積分で元に戻せます。",[
 m`$e^x$ は微分しても $e^x$ なので、$\int e^x\,dx=e^x+C$。`,
 m`$a>0$、$a\ne1$ なら $(a^x)'=a^x\log a$。余分な係数 $\log a$ を打ち消すため、$\int a^x\,dx=\dfrac{a^x}{\log a}+C$ とします。$a=1$ なら $\int1\,dx=x+C$ を使います。`
],m`定数 $a>0$、$a\ne1$ では、微分で掛かる $\log a$ で割ります。`,[
 example("定数の項をどう戻すか",iq("exponential",m`(2e^x-1)`,m`2e^x-x`,all,m`微分しても変わらない $e^x$ と、微分して $-1$ になる項を分けて考えます。`,m`$(2e^x)'=2e^x$ です。$-1$ を作るには、微分前に $-x$ が要ります。`,m`(2e^x-x+C)'=2e^x-1`)),
 example("一般の底",iq("exponential","2^x",m`\dfrac{2^x}{\log2}`,all,m`$2^x$ を微分すると何倍になりますか。`,m`$(2^x)'=2^x\log2$。微分で付く定数 $\log2$ で割ります。`,m`(\dfrac{2^x}{\log2}+C)'=\dfrac{2^x\log2}{\log2}=2^x`))
],[s("exponential","微分で生じる係数を補う",m`$a>0$、$a\ne1$ のとき、$a^x$ の微分で $\log a$ が掛かります。原始関数ではこの定数で割ります。`,m`\int a^x\,dx=\frac{a^x}{\log a}+C`,m`$\int7^x\,dx$ は？`,m`$\dfrac{7^x}{\log7}+C$ です。微分で掛かる $\log7$ が分母と打ち消し合います。`)],[
 iq("exponential","3e^x","3e^x",all,m`定数倍をそのまま残します。`,m`$(e^x)'=e^x$ なので、係数 $3$ をそのまま残します。`,"(3e^x+C)'=3e^x"),
 iq("exponential","3^x",m`\dfrac{3^x}{\log3}`,all,m`微分で出る $\log3$ を割ります。`,m`$(3^x)'=3^x\log3$ なので、$\log3$ で割ると導関数が $3^x$ になります。`,m`(\dfrac{3^x}{\log3}+C)'=3^x`)
],[
 iq("exponential","-e^x","-e^x",all,m`負の定数倍も残します。`,m`$(e^x)'=e^x$ です。定数倍の積分なので、負号もそのまま残します。`,"(-e^x+C)'=-e^x"),
 iq("exponential","5^x",m`\dfrac{5^x}{\log5}`,all,m`$(5^x)'=5^x\log5$ なので、微分で掛かる $\log5$ で割ります。`,m`$5^x$ の微分で付く $\log5$ は $0$ でないので、$5^x$ を $\log5$ で割ります。`,m`(\dfrac{5^x}{\log5}+C)'=5^x`)
],[
 iq("exponential","(e^x+2)","e^x+2x",all,m`定数項は一次式へ戻します。`,m`$e^x$ は微分しても変わらず、$2$ は $2x$ の微分です。二つの原始関数を足します。`,"(e^x+2x+C)'=e^x+2"),
 iq("exponential",m`2\cdot3^x`,m`\dfrac{2\cdot3^x}{\log3}`,all,m`係数 $2$ は残して $\log3$ を割ります。`,m`$3^x$ の微分で付く $\log3$ で割り、もとの係数 $2$ を残します。`,m`(\dfrac{2\cdot3^x}{\log3}+C)'=2\cdot3^x`),
 iq("exponential",m`\left(\dfrac12\right)^x`,m`-\dfrac{(\frac12)^x}{\log2}`,all,m`$\log\dfrac12=-\log2$ です。`,m`$(\frac12)^x$ を微分すると $\log\frac12=-\log2$ が掛かるので、$-\log2$ で割ります。`,m`(-\dfrac{(\frac12)^x}{\log2}+C)'=(\dfrac12)^x`),
 iq("exponential",m`(e^x+2^x)`,m`e^x+\dfrac{2^x}{\log2}`,all,m`二つの底で係数の扱いを変えます。`,m`$e^x$ はそのまま、$2^x$ は微分で付く定数 $\log2$ で割ってから足します。`,m`(e^x+\dfrac{2^x}{\log2}+C)'=e^x+2^x`),
 iq("exponential",m`(\log2)2^x`,"2^x",all,m`これは $2^x$ の導関数そのものです。`,m`$(2^x)'=2^x\log2$ の係数 $\log2$ がすでに付いています。`,m`(2^x+C)'=(\log2)2^x`),
 iq("exponential","1^x","x",all,m`底が $1$ なら関数は定数です。`,m`$1^x=1$ です。$\log1=0$ で割れないので、定数 $1$ として積分します。`,"(x+C)'=1=1^x")
],[
 iq("exponential",m`(e^x-3^x)`,m`e^x-\dfrac{3^x}{\log3}`,all,m`各底の微分公式を使います。`,m`$e^x$ はそのまま、$3^x$ は微分で付く定数 $\log3$ で割ってから引きます。`,m`(e^x-\dfrac{3^x}{\log3}+C)'=e^x-3^x`),
 iq("exponential",m`\left(\dfrac13\right)^x`,m`-\dfrac{(\frac13)^x}{\log3}`,all,m`底の対数は負になります。`,m`$(\frac13)^x$ の微分で付く $\log\frac13=-\log3$ で割ります。`,m`(-\dfrac{(\frac13)^x}{\log3}+C)'=(\dfrac13)^x`)
],"m3-exponential-log-derivatives");

add("linear-inner-integrals","一次式の中身と係数調整","内側の一次式を微分すると一定の倍率が付きます。積分ではその倍率で割ります。",[
 m`$F'=f$ のとき $\{F(ax+b)\}'=a f(ax+b)$。$a\ne0$ なら原始関数を $\dfrac1aF(ax+b)$ とすれば、余分な係数が消えます。`,
 m`例えば $2x+1$ の原始関数をこの方法で求めると $\dfrac{(2x+1)^2}{4}=x^2+x+\dfrac14$。項ごとに積分した $x^2+x$ との差は定数です。`,
 m`$ax+b$ の微分 $a$ は $0$ でない定数なので、原始関数を $a$ で割れます。変数を含む式で割ると、その式も微分されます。`
],m`中身を保って原始関数へ戻し、内側の微分の定数で割ります。微分して係数と符号を検算します。`,[
 example("二つの係数を戻す",chapterTask("linear-inner",m`$\int (2x+1)^3\,dx$ を求め、微分して確かめなさい。実数全体で考えます。`,
  m`べきの指数を $3$ から $4$ に戻します。$u=2x+1$ とおき、候補 $y=u^4$ を微分してみます。`,
  {title:"",text:m`べきの微分で $4$、内側の微分で $2$ が掛かります。`,tex:m`\dfrac{dy}{dx}=4u^3\cdot2`,transfer:{"source": "\\dfrac{dy}{du}=\\textcolor{#176c82}{4u^3},\\quad \\dfrac{du}{dx}=\\textcolor{#936114}{2}", "target": "\\dfrac{dy}{dx}=\\textcolor{#176c82}{4u^3}\\cdot\\textcolor{#936114}{2}", "parts": [{"tex": "4u^3", "color": "#176c82"}, {"tex": "2", "color": "#936114"}], "template": "\\dfrac{dy}{dx}=\\textcolor{#176c82}{\\dfrac{dy}{du}}\\cdot\\textcolor{#936114}{\\dfrac{du}{dx}}"}},
  {title:"",text:m`$4\cdot 2=8$ 倍になるので、候補を $8$ で割ります。$C$ は積分定数です。`,tex:m`F(x)=\dfrac{(2x+1)^4}{8}+C`},
  {title:"微分して検算",text:m`分子の $4\cdot2$ が分母の $8$ と約分できます。`,tex:m`F'(x)=\dfrac{4(2x+1)^3\cdot 2}{8}=(2x+1)^3`})),
 example("角を変えずに係数を戻す",iq("linear-inner",m`\cos3x`,m`\dfrac13\sin3x`,all,m`余弦を正弦に戻します。角の $3x$ も微分するので、係数が変わります。`,m`$(\sin3x)'=\cos3x\cdot3$。角は $3x$ のまま、全体を $3$ で割ります。`,m`\left(\dfrac13\sin3x+C\right)'=\dfrac13\cdot3\cos3x=\cos3x`))
],[s("linear-inner","内側が一次式なら定数で割る",m`$F'=f$、$a\ne0$ のとき $\int f(ax+b)\,dx=\dfrac1aF(ax+b)+C$。元の式が定義される区間を保ちます。`,m`\left\{\frac1aF(ax+b)\right\}'=f(ax+b)`,m`$\int e^{-2x}\,dx$ は？`,m`$-\dfrac12e^{-2x}+C$。微分すると内側の $-2$ が掛かり $e^{-2x}$ に戻ります。`)],[
 iq("linear-inner","(2x+1)","x^2+x",all,m`$2x$ と $1$ を別々に積分すると？`,m`$2x$ は $x^2$ の微分、$1$ は $x$ の微分です。原始関数を足します。`,"(x^2+x+C)'=2x+1"),
 iq("linear-inner","e^{2x}",m`\dfrac12e^{2x}`,all,m`内側の微分は $2$。`,m`$(e^{2x})'=2e^{2x}$ なので、$e^{2x}$ を $2$ で割ります。`,m`(\dfrac12e^{2x}+C)'=e^{2x}`)
],[
 iq("linear-inner","(3x-1)^2",m`\dfrac{(3x-1)^3}9`,all,m`べきの $3$ と内側の $3$ を掛けます。`,m`$(3x-1)^3$ の微分で、指数の $3$ と内側の微分 $3$ が掛かります。積の $9$ で割ります。`,m`(\dfrac{(3x-1)^3}9+C)'=(3x-1)^2`),
 iq("linear-inner",m`\sin2x`,m`-\dfrac12\cos2x`,all,m`正弦の積分の負号と、内側の $2$ を考えます。`,m`$(-\cos2x)'=2\sin2x$ なので、$-\cos2x$ を $2$ で割ります。`,m`(-\dfrac12\cos2x+C)'=\sin2x`)
],[
 iq("linear-inner","e^{-x}","-e^{-x}",all,m`内側の微分は $-1$ です。`,m`$(e^{-x})'=-e^{-x}$ なので、微分で付く負号を打ち消します。`,"(-e^{-x}+C)'=e^{-x}"),
 iq("linear-inner",m`\sqrt{2x+1}`,m`\dfrac13(2x+1)^{\frac32}`,m`$x>-\dfrac12$。`,m`指数を $\dfrac32$ にして、その数と内側の $2$ で割ります。`,m`指数を $\frac12+1=\frac32$ にし、その数と内側の微分 $2$ で割ります。係数は $\frac23\cdot\frac12=\frac13$。`,m`(\dfrac13(2x+1)^{\frac32}+C)'=\sqrt{2x+1}`),
 iq("linear-inner",m`\dfrac1{(2x+1)^2}`,m`-\dfrac1{2(2x+1)}`,m`$-\dfrac12$ を含まない区間。`,m`$u=2x+1$ とすると、$\dfrac1{u^2}$ は $u$ の何乗ですか。`,m`$u=2x+1$ なら $dx=\frac12\,du$。被積分関数のべきは $u^{-2}$ です。指数を $-1$ に上げて $-1$ で割り、$\frac12$ を掛けます。`,m`(-\dfrac1{2(2x+1)}+C)'=\dfrac1{(2x+1)^2}`),
 iq("linear-inner",m`\cos(1-x)`,m`-\sin(1-x)`,all,m`$(1-x)'=-1$ なので、$\sin(1-x)$ の微分には $-1$ が掛かります。`,m`$\{\sin(1-x)\}'=-\cos(1-x)$ なので、$\sin(1-x)$ を $-1$ で割って係数を合わせます。`,m`(-\sin(1-x)+C)'=\cos(1-x)`),
 iq("linear-inner","(1-2x)^4",m`-\dfrac{(1-2x)^5}{10}`,all,m`新しい指数 $5$ と内側の $-2$ を使います。`,m`$\{(1-2x)^5\}'=5(1-2x)^4(-2)$ なので、$(1-2x)^5$ を $-10$ で割ります。`,m`(-\dfrac{(1-2x)^5}{10}+C)'=(1-2x)^4`),
 iq("linear-inner",m`\dfrac1{\cos^2(2x)}`,m`\dfrac12\tan2x`,trigDomain,m`$\tan2x$ の導関数を考えます。`,m`$\cos2x\ne0$ の区間で $(\tan2x)'=\frac2{\cos^2(2x)}$。分子に合わせて半分にします。`,m`(\dfrac12\tan2x+C)'=\dfrac1{\cos^2(2x)}`)
],[
 iq("linear-inner","e^{1-3x}",m`-\dfrac13e^{1-3x}`,all,m`内側の微分は $-3$。`,m`$(1-3x)'=-3$ なので、指数関数を微分するときに掛かる $-3$ で割ります。`,m`(-\dfrac13e^{1-3x}+C)'=e^{1-3x}`),
 iq("linear-inner",m`\sin(3x+1)`,m`-\dfrac13\cos(3x+1)`,all,m`正弦の負号と内側の係数を戻します。`,m`$\{-\cos(3x+1)\}'=3\sin(3x+1)$ なので、$-\cos(3x+1)$ を $3$ で割ります。`,m`(-\dfrac13\cos(3x+1)+C)'=\sin(3x+1)`)
],"m3-chain-rule");

add("reverse-chain-integrals","内側の微分を見付ける","内側の式の微分が外にあれば、合成関数の微分を逆にたどれます。",[
 m`$\{F(g(x))\}'=F'(g(x))g'(x)$。積分では、中身 $g(x)$ と外にある $g'(x)$ の対応を探します。`,
 m`例えば $e^{x^2}$ の中身の微分は $2x$。$\int2xe^{x^2}\,dx$ は $e^{x^2}+C$ へ戻せます。外に $x$ だけあれば、係数 $\dfrac12$ で合わせます。`,
 m`$e^{x^2}$ だけを見て、内側の微分 $2x$ で割ればよいわけではありません。変数を含む係数も微分されるからです。`
],m`合成関数を微分した形全体を探します。足りないのが定数倍だけなら調整できます。`,[
 example("指数全体を微分する",iq("reverse-chain",m`(2x+2)e^{x^2+2x}`,m`e^{x^2+2x}`,all,m`$e$ の指数は $x^2+2x$ です。外の $2x+2$ がどこから出てきたかを考えます。`,m`$(x^2+2x)'=2x+2$。指数の微分がちょうど外にあるので、合成関数の微分を逆に使えます。`,m`(e^{x^2+2x}+C)'=(2x+2)e^{x^2+2x}`)),
 example("係数は式全体で比べる",iq("reverse-chain",m`(x+1)e^{x^2+2x}`,m`\dfrac12e^{x^2+2x}`,all,m`指数を微分すると $2x+2$。外の因子は $x+1$ なので、両方の項を比べます。`,m`$x+1=\frac12(2x+2)$。微分したときに必要な大きさになるように、係数を $\frac12$ にします。`,m`\left(\dfrac12e^{x^2+2x}+C\right)'=\dfrac12(2x+2)e^{x^2+2x}=(x+1)e^{x^2+2x}`))
],[s("reverse-chain","合成関数の微分を逆に読む",m`$F'=f$ で $g$ が微分可能なら、合成関数の微分を逆に使えます。外に $g'(x)$ またはその定数倍があるかを見ます。`,m`\int f(g(x))g'(x)\,dx=F(g(x))+C`,m`$\int x\cos(2x^2)\,dx$ は？`,m`内側の微分は $4x$ なので、$\dfrac14\sin(2x^2)+C$ です。微分すると $\frac14\cos(2x^2)\cdot4x=x\cos(2x^2)$ です。`),
 s("applicability","中身の微分で割ればよいとは限らない",m`外側の原始関数を内側の導関数で割ると、割った式も微分の対象になります。$x>0$ で $u=x^2$ とし、$u$ の原始関数 $\frac{u^2}2$ を $2x$ で割ってみます。`,m`\frac{(x^2)^2}{2}\cdot\frac1{2x}=\frac{x^3}4`,m`$x>0$ で $\frac{x^3}4$ は $x^2$ の原始関数ですか。`,m`いいえ。微分すると $\frac34 x^2$ で、$x^2$ に戻りません。`)],[
 iq("reverse-chain","2x(x^2+1)^2",m`\dfrac{(x^2+1)^3}3`,all,m`中身 $x^2+1$ の微分が外にあります。`,m`$(x^2+1)'=2x$ が外の因子と一致するので、中身を保って二乗を三乗へ戻し、$3$ で割ります。`,m`(\dfrac{(x^2+1)^3}3+C)'=2x(x^2+1)^2`),
 q("applicability",m`$\dfrac{e^{x^2}}{2x}$（$x>0$）を微分し、$e^{x^2}$ の原始関数か確かめなさい。`,m`原始関数ではありません。`,m`$\dfrac1{2x}$ も微分されます。`,m`導関数は $e^{x^2}-\dfrac{e^{x^2}}{2x^2}$ で元に戻りません。`)
],[
 iq("reverse-chain","3x^2e^{x^3}","e^{x^3}",all,m`中身 $x^3$ の微分は $3x^2$。`,m`$(x^3)'=3x^2$ が指数の外にあるので、合成関数の微分を逆に使って $e^{x^3}$ へ戻せます。`,"(e^{x^3}+C)'=3x^2e^{x^3}"),
 iq("reverse-chain",m`x\cos(x^2)`,m`\dfrac12\sin(x^2)`,all,m`中身の微分 $2x$ の半分です。`,m`$\sin(x^2)$ を微分すると $2x\cos(x^2)$。外の因子が $x$ なので半分にします。`,m`(\dfrac12\sin(x^2)+C)'=x\cos(x^2)`)
],[
 iq("reverse-chain",m`2x\sqrt{x^2+1}`,m`\dfrac23(x^2+1)^{\frac32}`,all,m`$(x^2+1)'=2x$ が根号の外の因子と一致します。`,m`$(x^2+1)'=2x$ が外にあります。根号の中を保ち、指数を $\frac32$ にしてその数で割ります。`,m`(\dfrac23(x^2+1)^{\frac32}+C)'=2x\sqrt{x^2+1}`),
 iq("reverse-chain",m`\sin x\,e^{\cos x}`,m`-e^{\cos x}`,all,m`中身の微分は $-\sin x$ です。`,m`$(e^{\cos x})'=-\sin x\,e^{\cos x}$ なので、$e^{\cos x}$ に負号を付ければ導関数が一致します。`,m`(-e^{\cos x}+C)'=\sin x\,e^{\cos x}`),
 iq("reverse-chain",m`\cos x\,\sin^2x`,m`\dfrac{\sin^3x}3`,all,m`$(\sin x)'=\cos x$ が二乗の外にあるので、$\sin x$ を中身と見ます。`,m`$(\sin x)'=\cos x$ が外にあります。$\sin x$ の二乗を三乗にして $3$ で割ります。`,m`(\dfrac{\sin^3x}3+C)'=\sin^2x\cos x`),
 iq("reverse-chain",m`xe^{1-x^2}`,m`-\dfrac12e^{1-x^2}`,all,m`中身の微分は $-2x$。`,m`指数の微分は $-2x$。外の因子は $x=-\frac12(-2x)$ なので、係数を $-\frac12$ にします。`,m`(-\dfrac12e^{1-x^2}+C)'=xe^{1-x^2}`),
 q("applicability",m`$\int e^{x^2}\,dx$ を $e^{x^2}$ とできますか。微分で確かめなさい。`,m`できません。`,m`合成関数の微分を行います。`,m`$(e^{x^2})'=2xe^{x^2}$ で、元の式にはない $2x$ が付きます。`),
 iq("reverse-chain",m`\dfrac{2x}{\sqrt{x^2+1}}`,m`2\sqrt{x^2+1}`,all,m`$u=x^2+1$ なら $\dfrac1{\sqrt u}=u^{-\frac12}$。分子 $2x$ は $u$ の何に当たりますか。`,m`$u=x^2+1$ なら $u'=2x$。$u^{-\frac12}u'$ の形なので、指数を $\frac12$ に上げてその数で割ります。`,m`(2\sqrt{x^2+1}+C)'=\dfrac{2x}{\sqrt{x^2+1}}`)
],[
 iq("reverse-chain","x(x^2+2)^3",m`\dfrac{(x^2+2)^4}8`,all,m`中身の微分の半分が外にあります。`,m`$(x^2+2)'=2x$。外の因子がその半分なので、四乗に戻すときの係数も $\frac14\cdot\frac12=\frac18$ です。`,m`(\dfrac{(x^2+2)^4}8+C)'=x(x^2+2)^3`),
 q("applicability",m`$\int\cos(x^2)\,dx=\sin(x^2)+C$ は正しいですか。`,m`正しくありません。`,m`右辺を微分して外の因子を確認します。`,m`$(\sin(x^2))'=2x\cos(x^2)$ で、元の式と違います。`)
],"m3-linear-inner-integrals");

add("log-derivative-integrals","分母の微分と対数","分母の微分が分子にあるとき、分母の絶対値の対数が原始関数になります。",[
 m`$f(x)\ne0$ の区間では $\{\log|f(x)|\}'=\dfrac{f'(x)}{f(x)}$。分子が分母の微分なら、対数へ戻せます。`,
 m`分母の符号で対数の中身が決まります。$f>0$ の区間では $\log f$、$f<0$ の区間では $\log(-f)$ です。`
],m`分子が分母 $f(x)$ の微分の定数倍 $kf'(x)$ なら、原始関数は $k\log|f(x)|+C$。$f(x)=0$ は除きます。`,[
 example("絶対値を外せる理由",iq("log-form",m`\dfrac{2x+1}{x^2+x+1}`,m`\log(x^2+x+1)`,all,m`$(x^2+x+1)'=2x+1$ なので、分母の対数に戻せます。分母はいつも正でしょうか。`,m`$x^2+x+1=(x+\frac12)^2+\frac34>0$。実数全体で絶対値を外せます。`,m`(\log(x^2+x+1)+C)'=\dfrac{2x+1}{x^2+x+1}`)),
 example("分母の微分にそろえる",chapterTask("log-form",m`$\int\dfrac1{2x+1}\,dx$ を求め、微分して確かめなさい。$-\dfrac12$ を含まない区間で考えます。`,
  m`分母の微分は $(2x+1)'=2$。分子を $2$ にするので、全体を半分にして $\dfrac12\int\dfrac2{2x+1}\,dx$ とします。`,
  {title:"",text:m`分母が負の区間でも真数を正にするために、絶対値を付けます。$C$ は積分定数です。`,tex:m`F(x)=\dfrac12\log|2x+1|+C`},
  {title:"微分して検算",text:m`$u\ne0$ なら $(\log|u|)'=\dfrac{u'}{u}$ です。`,tex:m`F'(x)=\dfrac12\cdot\dfrac2{2x+1}=\dfrac1{2x+1}`}))
],[s("log-form","分母の変化率を分子と照合する",m`$f$ が微分可能で $0$ にならない区間で使います。分子が分母の導関数の定数倍なら、その定数を外へ出します。`,m`\int\frac{f'(x)}{f(x)}\,dx=\log|f(x)|+C`,m`$\int\dfrac{x}{x^2+9}\,dx$ は？`,m`分母は常に正で、その微分は分子の $2$ 倍です。したがって、$\dfrac12\log(x^2+9)+C$ です。微分すると $\dfrac12\cdot\dfrac{2x}{x^2+9}$ です。`)],[
 iq("log-form",m`\dfrac1{x+1}`,m`\log|x+1|`,m`$-1$ を含まない区間。`,m`分母の微分は分子にどう対応しますか。`,m`分母 $x+1$ の微分は分子の $1$。$x+1$ の符号が決まらないので対数に絶対値を付けます。`,m`(\log|x+1|+C)'=\dfrac1{x+1}`),
 iq("log-form",m`\dfrac{2x}{x^2+4}`,m`\log(x^2+4)`,all,m`分母は正で、その微分が分子です。`,m`分母 $x^2+4$ の微分は分子の $2x$。分母は常に正なので、対数に絶対値は要りません。`,m`(\log(x^2+4)+C)'=\dfrac{2x}{x^2+4}`)
],[
 iq("log-form",m`\dfrac{x}{x^2+1}`,m`\dfrac12\log(x^2+1)`,all,m`分母の微分は $2x$。`,m`$(x^2+1)'=2x$。分子がその半分なので、対数の係数を $\frac12$ にします。分母は常に正です。`,m`(\dfrac12\log(x^2+1)+C)'=\dfrac{x}{x^2+1}`),
 iq("log-form",m`\dfrac1{3x-2}`,m`\dfrac13\log|3x-2|`,m`$\dfrac23$ を含まない区間。`,m`分母の微分 $3$ で割ります。`,m`$(3x-2)'=3$ に対して分子は $1$。対数を $3$ で割り、分母の符号が決まらないので絶対値を残します。`,m`(\dfrac13\log|3x-2|+C)'=\dfrac1{3x-2}`)
],[
 iq("log-form",m`\dfrac{2x}{x^2-1}`,m`\log|x^2-1|`,m`$-1,1$ を含まない一つの区間。`,m`$(x^2-1)'=2x$ が分子と一致します。$x^2-1$ の符号は区間によって異なります。`,m`$(x^2-1)'=2x$ は分子と一致します。$-1<x<1$ では分母が負になるので、絶対値を付けます。`,m`(\log|x^2-1|+C)'=\dfrac{2x}{x^2-1}`),
 iq("log-form",m`\dfrac1{x\log x}`,m`\log|\log x|`,m`$0<x<1$ または $x>1$ の区間。`,m`$\dfrac1x$ を $\log x$ の微分として見ます。`,m`$\frac1{x\log x}=\frac{(\log x)'}{\log x}$。$0<x<1$ では $\log x<0$ なので、絶対値を付けます。`,m`(\log|\log x|+C)'=\dfrac1{x\log x}`),
 iq("log-form",m`\tan x`,m`-\log|\cos x|`,trigDomain,m`$\tan x=\dfrac{\sin x}{\cos x}$ と見ます。`,m`$\tan x=\frac{\sin x}{\cos x}$。分母の微分は $-\sin x$ なので、$\log|\cos x|$ に負号を付けます。`,m`(-\log|\cos x|+C)'=\tan x`),
 iq("log-form",m`\dfrac{e^x}{e^x+1}`,m`\log(e^x+1)`,all,m`分母の微分が分子です。`,m`$(e^x+1)'=e^x$ は分子と一致します。分母は常に正なので、絶対値を外せます。`,m`(\log(e^x+1)+C)'=\dfrac{e^x}{e^x+1}`),
 iq("log-form",m`\dfrac1{1-x}`,m`-\log|1-x|`,m`$1$ を含まない区間。`,m`分母の微分は $-1$ です。`,m`$(1-x)'=-1$ は分子の符号を替えたものです。$1-x$ は負にもなるので、絶対値を付けた対数に負号を付けます。`,m`(-\log|1-x|+C)'=\dfrac1{1-x}`),
 iq("log-form",m`\dfrac{3x^2}{x^3+1}`,m`\log|x^3+1|`,m`$-1$ を含まない区間。`,m`三乗の微分が分子です。`,m`$(x^3+1)'=3x^2$ は分子と一致します。$x<-1$ で分母が負になるので、絶対値を残します。`,m`(\log|x^3+1|+C)'=\dfrac{3x^2}{x^3+1}`)
],[
 iq("log-form",m`\dfrac{x}{x^2+4}`,m`\dfrac12\log(x^2+4)`,all,m`分母の微分の半分です。`,m`分母は常に正で、微分すると $2x$。分子がその半分なので、対数の係数も $\frac12$ です。`,m`(\dfrac12\log(x^2+4)+C)'=\dfrac{x}{x^2+4}`),
 iq("log-form",m`\dfrac{\cos x}{\sin x}`,m`\log|\sin x|`,trigDomain,m`分母の正弦の微分を見ます。`,m`分母 $\sin x$ の微分は分子の $\cos x$ です。$\sin x$ は負にもなるので絶対値を付けます。`,m`(\log|\sin x|+C)'=\dfrac{\cos x}{\sin x}`)
],"m3-reverse-chain-integrals");

function rootChange(fraction:string,primitive:string):[string,string]{
 return [
  m`根号を外すため $t=\sqrt{x}>0$ と置きます。$x=t^2$ なので $dx=2t\,dt$。置換後の被積分関数は $${fraction}$。`,
  m`積分すると $${primitive}+C$。$t$ を $\sqrt{x}$ に戻します。`
 ];
}
add("radical-substitution","根号を外す置換","根号を新しい変数にすると、元の変数と微小量もその変数で書けます。",[
 m`$\sqrt{x}$ が分数の中に繰り返し現れるとき、$t=\sqrt{x}$ と置くと根号を外せます。$x=t^2$、$dx=2t\,dt$ も一緒に使います。`,
 m`ここでは $x>0$、したがって $t>0$ とします。置換後の式を割り算などで簡単にし、最後に $t=\sqrt{x}$ へ戻します。`
],m`根号を置換したら、元の変数と微分も新しい変数で表します。分母の条件を変換前後で確かめます。`,[
 example("根号を外してから割る",chapterTask("radical-sub",m`$\int \dfrac1{\sqrt{x}+1}\,dx$ を求め、微分して確かめなさい。$x>0$ で考えます。`,
  m`$t=\sqrt{x}>0$ とおけば分母は $t+1$ です。$x=t^2$ なので $dx=2t\,dt$ です。`,
  {title:"",text:m`分子を $2t=2(t+1)-2$ と書くと、分母と同じ $t+1$ が現れます。`,tex:m`\dfrac{2t}{t+1}=2-\dfrac2{t+1}`},
  {title:"",text:m`$t+1>0$ なので、積分すると $2t-2\log(t+1)+C$ です。$t$ を元に戻します。$C$ は積分定数です。`,tex:m`F(x)={2\sqrt{x}-2\log(\sqrt{x}+1)+C}`},
  {title:"微分して検算",text:m`括弧内を通分すると分子は $\sqrt{x}$ です。`,tex:m`F'(x)=\dfrac1{\sqrt{x}}\left(1-\dfrac1{\sqrt{x}+1}\right)=\dfrac1{\sqrt{x}+1}`})),
 example("分母の根号と約分する",chapterTask("radical-sub",m`$\int \dfrac1{\sqrt{x}(\sqrt{x}+1)}\,dx$ を求め、微分して確かめなさい。$x>0$ で考えます。`,
  m`$t=\sqrt{x}>0$ とおくと分母は $t(t+1)$。$x=t^2$ を微分すると $dx=2t\,dt$ です。`,
  {title:"",text:m`$dx$ から現れた $t$ と、分母の $t$ はどちらも $0$ ではありません。`,tex:m`\dfrac{2\cancel{t}}{\cancel{t}(t+1)}=\dfrac2{t+1}`},
  {title:"",text:m`$t+1>0$ なので、積分すると $2\log(t+1)+C$ です。$t$ を元に戻します。$C$ は積分定数です。`,tex:m`F(x)=2\log(\sqrt{x}+1)+C`},
  {title:"微分して検算",text:m`対数の微分に、根号の微分を掛けます。`,tex:m`F'(x)=\dfrac2{\sqrt{x}+1}\cdot\dfrac1{2\sqrt{x}}=\dfrac1{\sqrt{x}(\sqrt{x}+1)}`}))
],[s("radical-sub","根号・変数・微分を同時に変える",m`$x>0$ で $t=\sqrt{x}>0$ と置くと、$x=t^2$、$dx=2t\,dt$ です。例えば分子に根号がなくても、微分から因子 $2t$ が入ります。`,m`\int\frac1{\sqrt{x}+1}\,dx=\int\frac{2t}{t+1}\,dt`,m`$t=\sqrt{x}$（$x>0$）と置いた後の $\int\frac{2t}{t+1}\,dt$ を積分し、$x$ に戻しなさい。`,m`$\dfrac{2t}{t+1}=2-\dfrac2{t+1}$ より $2t-2\log(t+1)+C$。戻すと $2\sqrt{x}-2\log(\sqrt{x}+1)+C$。微分すると元の分数へ戻ります。`)],[
 iq("radical-sub",m`\dfrac1{\sqrt{x}}`,m`2\sqrt{x}`,pos,m`$\dfrac1{\sqrt{x}}$ を $x$ のべきに直すと？`,m`$\dfrac1{\sqrt{x}}=x^{-\frac12}$。指数に $1$ を足すと $\dfrac12$ なので、$x^{\frac12}$ を $\dfrac12$ で割ります。`,m`(2\sqrt{x}+C)'=2\cdot\dfrac12 x^{-\frac12}=\dfrac1{\sqrt{x}}`),
 iq("radical-sub",m`\dfrac1{\sqrt{x}+2}`,m`2\sqrt{x}-4\log(\sqrt{x}+2)`,pos,m`根号を一文字にして、$x$ と $dx$ も同じ文字で表すと？`,rootChange(
  m`\frac{2t}{t+2}=2-\frac4{t+2}`, m`2t-4\log(t+2)`),m`(2\sqrt{x}-4\log(\sqrt{x}+2)+C)'=\dfrac1{\sqrt{x}}-\dfrac2{\sqrt{x}(\sqrt{x}+2)}=\dfrac1{\sqrt{x}+2}`)
],[
 iq("radical-sub",m`\dfrac1{\sqrt{x}-1}`,m`2\sqrt{x}+2\log|\sqrt{x}-1|`,m`$0<x<1$ または $x>1$ の区間。`,m`$t=\sqrt{x}$、元の分母より $t\ne1$。`,rootChange(
  m`\frac{2t}{t-1}=2+\frac2{t-1}`, m`2t+2\log|t-1|`),m`(2\sqrt{x}+2\log|\sqrt{x}-1|+C)'=\dfrac1{\sqrt{x}}+\dfrac1{\sqrt{x}(\sqrt{x}-1)}=\dfrac1{\sqrt{x}-1}`),
 iq("radical-sub",m`\dfrac1{\sqrt{x}(\sqrt{x}+2)}`,m`2\log(\sqrt{x}+2)`,pos,m`$t=\sqrt{x}$ の微分と分母の根号を合わせます。`,rootChange(
  m`\frac{2t}{t(t+2)}=\frac2{t+2}`, m`2\log(t+2)`),m`(2\log(\sqrt{x}+2)+C)'=\dfrac1{\sqrt{x}(\sqrt{x}+2)}`)
],[
 iq("radical-sub",m`\dfrac{\sqrt{x}}{\sqrt{x}-1}`,m`x+2\sqrt{x}+2\log|\sqrt{x}-1|`,m`$0<x<1$ または $x>1$ の区間。`,m`$t=\sqrt{x}$ と置いた後の分数を割り算します。`,rootChange(
  m`\frac{2t^2}{t-1}=2t+2+\frac2{t-1}`, m`t^2+2t+2\log|t-1|`),m`(x+2\sqrt{x}+2\log|\sqrt{x}-1|+C)'=1+\dfrac1{\sqrt{x}}+\dfrac1{\sqrt{x}(\sqrt{x}-1)}=\dfrac{\sqrt{x}}{\sqrt{x}-1}`),
 iq("radical-sub",m`\dfrac{\sqrt{x}}{\sqrt{x}+1}`,m`x-2\sqrt{x}+2\log(\sqrt{x}+1)`,pos,m`$t=\sqrt{x}$ と置くと、$x=t^2$、$dx=2t\,dt$ で根号を含まない分数になります。`,rootChange(
  m`\frac{2t^2}{t+1}=2t-2+\frac2{t+1}`, m`t^2-2t+2\log(t+1)`),m`(x-2\sqrt{x}+2\log(\sqrt{x}+1)+C)'=1-\dfrac1{\sqrt{x}}+\dfrac1{\sqrt{x}(\sqrt{x}+1)}=\dfrac{\sqrt{x}}{\sqrt{x}+1}`),
 iq("radical-sub",m`\dfrac1{\sqrt{x}(\sqrt{x}-1)}`,m`2\log|\sqrt{x}-1|`,m`$0<x<1$ または $x>1$ の区間。`,m`$t=\sqrt{x}$、$t\ne1$。`,rootChange(
  m`\frac{2t}{t(t-1)}=\frac2{t-1}`, m`2\log|t-1|`),m`(2\log|\sqrt{x}-1|+C)'=\dfrac1{\sqrt{x}(\sqrt{x}-1)}`),
 iq("radical-sub",m`\dfrac1{\sqrt{x}(\sqrt{x}+1)^2}`,m`-\dfrac2{\sqrt{x}+1}`,pos,m`根号と $dx$ の因子が消えます。`,rootChange(
  m`\frac{2t}{t(t+1)^2}=\frac2{(t+1)^2}`, m`-\frac2{t+1}`),m`(-\dfrac2{\sqrt{x}+1}+C)'=\dfrac1{\sqrt{x}(\sqrt{x}+1)^2}`),
 iq("radical-sub",m`\dfrac1{(\sqrt{x}+1)^2}`,m`2\log(\sqrt{x}+1)+\dfrac2{\sqrt{x}+1}`,pos,m`$2t=2(t+1)-2$ と分子を分けます。`,rootChange(
  m`\frac{2t}{(t+1)^2}=\frac2{t+1}-\frac2{(t+1)^2}`, m`2\log(t+1)+\frac2{t+1}`),m`(2\log(\sqrt{x}+1)+\dfrac2{\sqrt{x}+1}+C)'=\dfrac1{\sqrt{x}(\sqrt{x}+1)}-\dfrac1{\sqrt{x}(\sqrt{x}+1)^2}=\dfrac1{(\sqrt{x}+1)^2}`),
 iq("radical-sub",m`\dfrac1{\sqrt{x}(\sqrt{x}+3)}`,m`2\log(\sqrt{x}+3)`,pos,m`$t=\sqrt{x}$ と置くと、分母の $t$ と $dx=2t\,dt$ の $t$ が約分できます。`,rootChange(
  m`\frac{2t}{t(t+3)}=\frac2{t+3}`, m`2\log(t+3)`),m`(2\log(\sqrt{x}+3)+C)'=\dfrac1{\sqrt{x}(\sqrt{x}+3)}`)
],[
 iq("radical-sub",m`\dfrac1{\sqrt{x}+3}`,m`2\sqrt{x}-6\log(\sqrt{x}+3)`,pos,m`$t=\sqrt{x}$ と置くと、分子の $2t$ は $t+3$ を使ってどう分けられますか。`,rootChange(
  m`\frac{2t}{t+3}=2-\frac6{t+3}`, m`2t-6\log(t+3)`),m`(2\sqrt{x}-6\log(\sqrt{x}+3)+C)'=\dfrac1{\sqrt{x}+3}`),
 iq("radical-sub",m`\dfrac1{\sqrt{x}(\sqrt{x}+2)^2}`,m`-\dfrac2{\sqrt{x}+2}`,pos,m`$t=\sqrt{x}$ で二乗の逆数へ直します。`,rootChange(
  m`\frac{2t}{t(t+2)^2}=\frac2{(t+2)^2}`, m`-\frac2{t+2}`),m`(-\dfrac2{\sqrt{x}+2}+C)'=\dfrac1{\sqrt{x}(\sqrt{x}+2)^2}`)
],"m3-substitution-integrals");

const circleRange=m`$-1<x<1$。$\sin\theta=x$、$-\dfrac\pi2<\theta<\dfrac\pi2$ とします。`;
const circleTwo=m`$-2<x<2$。$2\sin\theta=x$、$-\dfrac\pi2<\theta<\dfrac\pi2$ とします。`;
const unitSlope=m`$\sin\theta=x$ を $x$ で微分すると、$\cos\theta\frac{d\theta}{dx}=1$。`;
const doubleSlope=m`$2\sin\theta=x$ を $x$ で微分すると、$2\cos\theta\frac{d\theta}{dx}=1$。`;
const unitRadius=(calculation:string):[string,string]=>[
 m`$x=\sin\theta$ なので $dx=\cos\theta\,d\theta$。指定された範囲では $\cos\theta>0$ なので、$\sqrt{1-x^2}=\cos\theta$ です。`,
 calculation
];
const doubleRadius=(calculation:string):[string,string]=>[
 m`$x=2\sin\theta$ なので $dx=2\cos\theta\,d\theta$。$\cos\theta>0$ なので、$\sqrt{4-x^2}=2\cos\theta$ です。`,
 calculation
];
add("trig-substitution","三角置換と角の範囲","三角関数の恒等式が根号に合う置換を選び、角の範囲で符号を決めます。",[
 m`$\sqrt{1-x^2}$ には $1-\sin^2\theta=\cos^2\theta$ が使えます。$x=\sin\theta$ と置くと根号は $\sqrt{\cos^2\theta}=|\cos\theta|$ です。`,
 m`$-1<x<1$ に対し $-\dfrac\pi2<\theta<\dfrac\pi2$ と選ぶと、$\theta$ が一意に定まり $\cos\theta>0$。根号を $\cos\theta$ と書けます。また $dx=\cos\theta\,d\theta$ です。`,
 m`元の変数に戻す際、$\sin\theta=x$、$\cos\theta=\sqrt{1-x^2}$ を使います。答案に残る $\theta$ は、指定した範囲で $\sin\theta=x$ を満たす角という意味です。積分定数とは別で、$x$ によって変わります。`
],m`置換式だけでなく角の範囲を定め、根号を外す際の絶対値と符号を確認します。`,[
 {title:"根号を余弦に直す",prompt:m`$\int\sqrt{1-x^2}\,dx$ を求め、微分して確かめなさい。$-1<x<1$、$\sin\theta=x$、$-\frac\pi2<\theta<\frac\pi2$。`,steps:[
  {title:"",text:m`$x=\sin\theta$ なら $\sqrt{1-x^2}=|\cos\theta|$。指定された範囲では $\cos\theta>0$ です。`},
  {title:"",text:m`根号と $dx$ の両方から余弦が一つずつ現れます。`,tex:m`\cos\theta\,\cos\theta\,d\theta`,transfer:{"source": "\\begin{array}{cc}\\sqrt{1-x^2}&dx\\\\=\\textcolor{#176c82}{\\cos\\theta}&=\\textcolor{#936114}{\\cos\\theta\\,d\\theta}\\end{array}", "target": "\\textcolor{#176c82}{\\cos\\theta}\\,\\textcolor{#936114}{\\cos\\theta\\,d\\theta}", "parts": [{"tex": "\\cos\\theta", "color": "#176c82"}, {"tex": "\\cos\\theta\\,d\\theta", "color": "#936114"}], "template": "\\textcolor{#176c82}{\\sqrt{1-x^2}}\\,\\textcolor{#936114}{dx}"}},
  {title:"半角の公式で積分する",text:m`$\int\cos^2\theta\,d\theta$ では $\cos^2\theta=\dfrac{1+\cos2\theta}{2}$。角 $2\theta$ の微分に合わせて係数を $2$ で割り、$F=\dfrac\theta2+\dfrac14\sin2\theta+C$。`},
  {title:"微分で確かめる",text:m`$\dfrac{dF}{d\theta}=\dfrac{1+\cos2\theta}{2}=\cos^2\theta$。$\dfrac{dx}{d\theta}=\cos\theta$ で割ると $\dfrac{dF}{dx}=\cos\theta=\sqrt{1-x^2}$。`},
  {title:"元の変数に戻す",text:m`$\sin2\theta=2x\sqrt{1-x^2}$ を使うと、$F=\dfrac12\{x\sqrt{1-x^2}+\theta\}+C$。$C$ は積分定数です。`}
 ]},
 example("余弦どうしを約分する",chapterTask("trig-sub",m`$\int \dfrac1{\sqrt{1-x^2}}\,dx$ を求め、微分して確かめなさい。$-1<x<1$、$\sin\theta=x$、$-\frac\pi2<\theta<\frac\pi2$。`,
  m`$x=\sin\theta$ とおくと $dx=\cos\theta\,d\theta$ です。指定された範囲で $\cos\theta>0$ なので、$\sqrt{1-x^2}=\cos\theta$ です。`,
  {title:"",text:m`根号は分母にあります。$dx$ から現れる余弦は分子に来ます。`,tex:m`\dfrac1{\cos\theta}\,\cos\theta\,d\theta`,transfer:{"source": "\\begin{array}{cc}\\sqrt{1-x^2}&dx\\\\=\\textcolor{#176c82}{\\cos\\theta}&=\\textcolor{#936114}{\\cos\\theta\\,d\\theta}\\end{array}", "target": "\\dfrac1{\\textcolor{#176c82}{\\cos\\theta}}\\,\\textcolor{#936114}{\\cos\\theta\\,d\\theta}", "parts": [{"tex": "\\cos\\theta", "color": "#176c82", "targetEdge": "left"}, {"tex": "\\cos\\theta\\,d\\theta", "color": "#936114"}], "template": "\\dfrac1{\\textcolor{#176c82}{\\sqrt{1-x^2}}}\\,\\textcolor{#936114}{dx}"}},
  {title:"",text:m`$\cos\theta>0$ なので、同じ因子で割れます。`,tex:m`\int\dfrac{\cancel{\cos\theta}}{\cancel{\cos\theta}}\,d\theta=\int 1\,d\theta`},
  m`原始関数は $\theta+C$ です。$\theta$ は $\sin\theta=x$ を満たす角で、$x$ とともに変わります。$C$ は積分定数です。`,
  {title:"微分して検算",text:m`$\sin\theta=x$ を $x$ で微分すると、$\cos\theta\frac{d\theta}{dx}=1$。$(\theta+C)'=\dfrac1{\cos\theta}=\dfrac1{\sqrt{1-x^2}}$。`}))
],[
 s("trig-sub","円の恒等式で置き換える",m`$-3<x<3$ で $x=3\sin\theta$、$-\frac\pi2<\theta<\frac\pi2$ と置きます。$\cos\theta>0$ なので $\sqrt{9-x^2}=3\cos\theta$、$dx=3\cos\theta\,d\theta$ です。`,m`\int\sqrt{9-x^2}\,dx=9\int\cos^2\theta\,d\theta`,m`$x=3\sin\theta$、$-\frac\pi2<\theta<\frac\pi2$ のとき、$9\int\cos^2\theta\,d\theta$ を計算し、$x$ との関係を示しなさい。`,m`半角公式より $\frac92\theta+\frac94\sin2\theta+C$ です。$\sin2\theta=2\sin\theta\cos\theta$ から、$\frac92\theta+\frac12 x\sqrt{9-x^2}+C$ です。`),
 s("angle-sign","二乗を根号から出すときの符号",m`$\sqrt{u^2}=|u|$ です。余弦に置き換えても、この原則は変わりません。角の範囲から余弦の符号を確かめます。`,m`\sqrt{\cos^2\theta}=|\cos\theta|`,m`$-\frac\pi2<\theta<\frac\pi2$ で $\sqrt{\cos^2\theta}$ を簡単にしなさい。`,m`$\sqrt{\cos^2\theta}=|\cos\theta|$。この範囲では $\cos\theta>0$ なので、$\cos\theta$ です。`)
],[
 q("angle-sign",m`$\sqrt{\cos^2\theta}$ は、範囲の指定なしに $\cos\theta$ とできますか。`,m`できません。$|\cos\theta|$ です。`,m`$\cos\theta$ が負になる角を試します。`,m`例えば $\theta=\pi$ なら左辺は $1$、$\cos\theta=-1$。`),
 q("angle-sign",m`$-\dfrac\pi2<\theta<\dfrac\pi2$ のとき、$\sqrt{1-\sin^2\theta}$ を簡単にしなさい。`,m`$\cos\theta$。`,m`指定された角では、単位円上の点は左右どちら側にありますか。`,m`$\sqrt{\cos^2\theta}=|\cos\theta|=\cos\theta$。`)
],[
 iq("trig-sub",m`2\sqrt{1-x^2}`,m`x\sqrt{1-x^2}+\theta`,circleRange,m`$x=\sin\theta$ なら、根号は $\cos\theta$、$dx=\cos\theta\,d\theta$ です。`,unitRadius(
  m`$2\cos^2\theta=1+\cos2\theta$ なので、積分すると $\theta+\frac12\sin2\theta+C$。$\sin2\theta=2x\sqrt{1-x^2}$ を使います。`),m`(x\sqrt{1-x^2}+\theta+C)'=\sqrt{1-x^2}+\frac{1-x^2}{\sqrt{1-x^2}}=2\sqrt{1-x^2}`,unitSlope),
 iq("trig-sub",m`\dfrac2{\sqrt{1-x^2}}`,m`2\theta`,circleRange,m`$dx$ と分母の余弦を約分します。`,unitRadius(
  m`分母と $dx$ の $\cos\theta$ を約分すると、$2\int 1\,d\theta$ になります。`),m`(2\theta+C)'=\frac2{\cos\theta}=\frac2{\sqrt{1-x^2}}`,unitSlope)
],[
 iq("trig-sub",m`\sqrt{4-x^2}`,m`\dfrac x2\sqrt{4-x^2}+2\theta`,circleTwo,m`$x=2\sin\theta$、$dx=2\cos\theta\,d\theta$。`,doubleRadius(
  m`$4\cos^2\theta=2+2\cos2\theta$ なので、積分すると $2\theta+\sin2\theta+C$。$\sin2\theta=\frac x2\sqrt{4-x^2}$ を使います。`),m`(\dfrac x2\sqrt{4-x^2}+2\theta+C)'=\dfrac12\sqrt{4-x^2}-\dfrac{x^2}{2\sqrt{4-x^2}}+\dfrac2{\sqrt{4-x^2}}=\sqrt{4-x^2}`,doubleSlope),
 iq("trig-sub",m`\dfrac1{\sqrt{4-x^2}}`,m`\theta`,circleTwo,m`分母も $dx$ も $2\cos\theta$ を含みます。`,doubleRadius(
  m`分母と $dx$ の $2\cos\theta$ を約分すると、$\int1\,d\theta$ になります。`),m`(\theta+C)'=\dfrac1{2\cos\theta}=\dfrac1{\sqrt{4-x^2}}`,doubleSlope),
 iq("trig-sub",m`\dfrac{x^2}{\sqrt{1-x^2}}`,m`\dfrac12\{\theta-x\sqrt{1-x^2}\}`,circleRange,m`置換すると余弦が消え、正弦の二乗が残ります。`,unitRadius(
  m`余弦を約分すると $\int\sin^2\theta\,d\theta=\frac\theta2-\frac14\sin2\theta+C$。$\sin2\theta=2x\sqrt{1-x^2}$ を使います。`),m`\left(\dfrac{\theta-x\sqrt{1-x^2}}2+C\right)'=\dfrac1{2\sqrt{1-x^2}}-\dfrac12\sqrt{1-x^2}+\dfrac{x^2}{2\sqrt{1-x^2}}=\dfrac{x^2}{\sqrt{1-x^2}}`,unitSlope),
 iq("trig-sub",m`\dfrac{x}{\sqrt{1-x^2}}`,m`-\sqrt{1-x^2}`,circleRange,m`三角置換すると $\sin\theta$ の積分になります。`,unitRadius(
  m`余弦を約分すると $\int\sin\theta\,d\theta=-\cos\theta+C$。$\cos\theta=\sqrt{1-x^2}$ に戻します。`),m`(-\sqrt{1-x^2}+C)'=\dfrac{x}{\sqrt{1-x^2}}`),
 q("angle-sign",m`$\dfrac\pi2<\theta<\pi$ で $\sqrt{\cos^2\theta}$ は？`,m`$-\cos\theta$。`,m`第二象限で余弦の符号はどうなりますか。`,m`$\sqrt{\cos^2\theta}=|\cos\theta|$ です。第二象限では $\cos\theta<0$ なので $|\cos\theta|=-\cos\theta$ です。`),
 q("angle-sign",m`$x=2\sin\theta$、$-\dfrac\pi2<\theta<\dfrac\pi2$ のとき、$\sqrt{4-x^2}$ を表しなさい。`,m`$2\cos\theta$。`,m`根号内を $4\cos^2\theta$ とし、$\sqrt4=2$ を使って係数を外へ出します。`,m`$\sqrt{4\cos^2\theta}=2|\cos\theta|=2\cos\theta$。`)
],[
 iq("trig-sub",m`\dfrac{1-x^2}{\sqrt{1-x^2}}`,m`\dfrac12\{x\sqrt{1-x^2}+\theta\}`,circleRange,m`正の根号で割ると平方根に戻ります。`,unitRadius(
  m`分数を $\sqrt{1-x^2}$ に直します。$\int\cos^2\theta\,d\theta=\frac\theta2+\frac14\sin2\theta+C$。$\sin2\theta=2x\sqrt{1-x^2}$ を使います。`),m`\left(\dfrac{x\sqrt{1-x^2}+\theta}2+C\right)'=\sqrt{1-x^2}=\dfrac{1-x^2}{\sqrt{1-x^2}}`,unitSlope),
 withResult(q("angle-sign",m`$\pi<\theta<\dfrac{3\pi}2$ で $\sqrt{4\cos^2\theta}$ は？`,m`$-2\cos\theta$。`,m`第三象限では余弦の符号はどうなりますか。`,m`$\sqrt{4\cos^2\theta}=2|\cos\theta|$。第三象限では $\cos\theta<0$ なので、絶対値を外すと $-2\cos\theta$ です。`))
],"m3-trig-transform-integrals");

add("parts-introduction","積の微分から部分積分へ","積の微分を逆に読み、微分すると簡単になる側を選びます。",[
 m`積の微分 $(uv)'=u'v+uv'$ を積分すると、$\int uv'\,dx=uv-\int u'v\,dx$ です。これを部分積分といいます。`,
 m`$\int xe^x\,dx$ なら、$x$ を微分すると $1$ になり、$e^x$ は積分しても扱いやすいので、$u=x$、$v'=e^x$ と選びます。`,
 m`積だから必ず部分積分、とは限りません。$xe^{x^2}$ は中身の微分がそろう置換の形です。残りの積分が簡単になるかで選びます。`
],m`微分する因子と積分する因子を決め、積の項から残りの積分を引きます。答案は積の微分で検算します。`,[
 example("残った積分の符号",iq("parts-exp",m`(1-2x)e^x`,m`(3-2x)e^x`,all,m`$1-2x$ を微分すれば定数になります。その符号に注目します。`,m`$u=1-2x$、$v'=e^x$ とすると $u'=-2$、$v=e^x$。部分積分で $(1-2x)e^x-\int(-2)e^x\,dx$ となり、$2e^x$ を足す形になります。`,m`\big((3-2x)e^x+C\big)'=-2e^x+(3-2x)e^x=(1-2x)e^x`)),
 example("指数の係数で二度割る",chapterTask("parts-exp",m`$\int xe^{2x}\,dx$ を求め、微分して確かめなさい。実数全体で考えます。`,
  m`$u=x$ を微分すると $u'=1$ です。$v'=e^{2x}$ は積分すると $v=\frac12e^{2x}$ です。`,
  {title:"",text:m`積 $uv$ から、$u'v$ の積分を引きます。`,tex:m`\dfrac x2 e^{2x}-\int \dfrac12 e^{2x}\,dx`,transfer:{"source": "\\begin{array}{cc}uv&u'v\\\\=\\textcolor{#176c82}{\\dfrac x2 e^{2x}}&=\\textcolor{#936114}{\\dfrac12 e^{2x}}\\end{array}", "target": "\\textcolor{#176c82}{\\dfrac x2 e^{2x}}-\\int \\textcolor{#936114}{\\dfrac12 e^{2x}}\\,dx", "parts": [{"tex": "\\dfrac x2 e^{2x}", "color": "#176c82"}, {"tex": "\\dfrac12 e^{2x}", "color": "#936114"}], "template": "\\textcolor{#176c82}{uv}-\\int \\textcolor{#936114}{u'v}\\,dx"}},
  {title:"",text:m`残った $e^{2x}$ を積分すると、もう一度 $2$ で割るので係数は $-\frac14$ です。$C$ は積分定数です。`,tex:m`F(x)=\dfrac x2e^{2x}-\dfrac14e^{2x}+C`},
  {title:"微分して検算",text:m`積の微分で生じた $\frac12e^{2x}$ が最後の項と打ち消し合います。`,tex:m`F'(x)=\cancel{\dfrac12e^{2x}}+xe^{2x}-\cancel{\dfrac12e^{2x}}=xe^{2x}`}))
],[s("parts-exp","積の項から残りの積分を引く",m`$u=x$、$v'=e^x$ を選ぶと $u'=1$、$v=e^x$。残りの積分の一次式がなくなります。`,m`\int uv'\,dx=uv-\int u'v\,dx`,m`$\int xe^x\,dx$ は？`,m`$xe^x-\int e^x\,dx=xe^x-e^x+C$。微分すると余分な $e^x$ が消えます。`)],[
 iq("parts-exp","(x+1)e^x","xe^x",all,m`$u=x+1$、$v'=e^x$ と選ぶと、$u'=1$、$v=e^x$ です。`,m`$x+1$ を微分すると $1$。部分積分で $(x+1)e^x-\int e^x\,dx$ となり、$e^x$ の項が消えます。`,"(xe^x+C)'=(x+1)e^x"),
 iq("parts-exp","2xe^x","2xe^x-2e^x",all,m`$2\int xe^x\,dx$ とし、$u=x$、$v'=e^x$ と選ぶと $u'=1$、$v=e^x$ です。`,m`$2x$ を微分すると $2$ なので、部分積分で $2xe^x-2\int e^x\,dx$ になります。`,"(2xe^x-2e^x+C)'=2xe^x")
],[
 iq("parts-exp","(x-1)e^x","(x-2)e^x",all,m`$u=x-1$、$v'=e^x$ と選ぶと、$u'=1$、$v=e^x$ です。`,m`$x-1$ を微分すると $1$ なので、部分積分で $(x-1)e^x-\int e^x\,dx$ になります。`,"((x-2)e^x+C)'=(x-1)e^x"),
 iq("parts-exp","xe^{-x}","-(x+1)e^{-x}",all,m`$u=x$、$v'=e^{-x}$ と選ぶと、$u'=1$、$v=-e^{-x}$ です。`,m`$x$ を微分すると $1$、$e^{-x}$ を積分すると $-e^{-x}$。部分積分で $-xe^{-x}+\int e^{-x}\,dx$ になります。`,"(-(x+1)e^{-x}+C)'=-e^{-x}+(x+1)e^{-x}=xe^{-x}")
],[
 iq("parts-exp","(2x-1)e^x","(2x-3)e^x",all,m`$u=2x-1$、$v'=e^x$ と選ぶと、$u'=2$、$v=e^x$ です。`,m`$2x-1$ を微分すると $2$ なので、部分積分で $(2x-1)e^x-2\int e^x\,dx$ になります。`,"((2x-3)e^x+C)'=2e^x+(2x-3)e^x=(2x-1)e^x"),
 iq("parts-exp","x^2e^x","(x^2-2x+2)e^x",all,m`$u=x^2$、$v'=e^x$ とすると、残りは $\int2xe^x\,dx$。$x^2$ の次数が下がるので、もう一度部分積分します。`,[
  m`$x^2$ を微分する側に選ぶと、部分積分で $x^2e^x-2\int xe^x\,dx$。残りの積分では次数が一つ下がります。`,
  m`再び部分積分すると $\int xe^x\,dx=xe^x-e^x+C$。式に戻し、定数を一つにまとめます。`],"((x^2-2x+2)e^x+C)'=(2x-2+x^2-2x+2)e^x=x^2e^x"),
 iq("parts-exp","(x+1)e^{2x}",m`(\dfrac x2+\dfrac14)e^{2x}`,all,m`$u=x+1$、$v'=e^{2x}$ と選ぶと、$u'=1$、$v=\dfrac12e^{2x}$ です。`,m`$x+1$ を微分し、$e^{2x}$ を積分すると $\frac{x+1}2e^{2x}-\frac12\int e^{2x}\,dx$。残りでも $2$ で割ります。`,m`((\dfrac x2+\dfrac14)e^{2x}+C)'=(x+1)e^{2x}`),
 iq("parts-exp","(x-1)e^{-x}","-xe^{-x}",all,m`$u=x-1$、$v'=e^{-x}$ と選ぶと、$u'=1$、$v=-e^{-x}$ です。`,m`$x-1$ を微分すると $1$、$e^{-x}$ を積分すると $-e^{-x}$。部分積分で $-(x-1)e^{-x}+\int e^{-x}\,dx$ です。`,"(-xe^{-x}+C)'=-e^{-x}+xe^{-x}=(x-1)e^{-x}"),
 iq("parts-exp",m`x\cdot2^x`,m`\dfrac{x\cdot2^x}{\log2}-\dfrac{2^x}{(\log2)^2}`,all,m`$u=x$、$v'=2^x$ と選ぶと、$u'=1$、$v=\dfrac{2^x}{\log2}$ です。`,m`$x$ を微分し、$2^x$ を積分すると $\frac{x\cdot2^x}{\log2}-\frac1{\log2}\int2^x\,dx$。残りでも $\log2$ で割ります。`,m`(\dfrac{x\cdot2^x}{\log2}-\dfrac{2^x}{(\log2)^2}+C)'=\dfrac{2^x}{\log2}+x\cdot2^x-\dfrac{2^x}{\log2}=x\cdot2^x`),
 iq("parts-exp","(1-x)e^x","(2-x)e^x",all,m`$u=1-x$、$v'=e^x$ と選ぶと、$u'=-1$、$v=e^x$ です。`,m`$(1-x)'=-1$ なので、部分積分で引く項の符号が変わります。$(1-x)e^x+\int e^x\,dx$ です。`,"((2-x)e^x+C)'=-e^x+(2-x)e^x=(1-x)e^x")
],[
 iq("parts-exp","(x+2)e^x","(x+1)e^x",all,m`$u=x+2$、$v'=e^x$ と選ぶと、$u'=1$、$v=e^x$ です。`,m`$x+2$ を微分すると $1$ なので、部分積分で $(x+2)e^x-\int e^x\,dx$ になります。`,"((x+1)e^x+C)'=(x+2)e^x"),
 iq("parts-exp","2xe^{-2x}",m`-(x+\dfrac12)e^{-2x}`,all,m`$u=2x$、$v'=e^{-2x}$ と選ぶと、$u'=2$、$v=-\dfrac12e^{-2x}$ です。`,m`$2x$ を微分すると $2$、$e^{-2x}$ を積分すると $-\frac12e^{-2x}$。部分積分で $-xe^{-2x}+\int e^{-2x}\,dx$ になります。`,m`(-(x+\dfrac12)e^{-2x}+C)'=-e^{-2x}+(2x+1)e^{-2x}=2xe^{-2x}`)
],"m3-substitution-integrals");

add("parts-log-trig","三角関数・対数の部分積分","対数だけの式も1との積と見ると、対数を微分する側に選べます。",[
 m`$\int x\cos x\,dx$ では $x$ を微分し、$\cos x$ を積分すると、残りは正弦の基本積分になります。`,
 m`$\int\log x\,dx$ は $\int(\log x)\cdot1\,dx$ と見ます。$\log x$ を微分して $\dfrac1x$、$1$ を積分して $x$ にすると、残りが簡単になります。`
],m`微分すると簡単になる因子を選びます。残りの積分を引く負号と、元の定義域を最後まで保ちます。`,[
 example("引く符号はどうなるか",chapterTask("parts-trig",m`$\int x\cos x\,dx$ を求め、微分して確かめなさい。実数全体で考えます。`,
  m`$u=x$ を微分すると $u'=1$ です。$v'=\cos x$ を積分して $v=\sin x$ とすれば、残る積分から $x$ の因子が消えます。`,
  {title:"",text:m`積 $uv$ から、$u'v$ の積分を引きます。`,tex:m`x\sin x-\int \sin x\,dx`,transfer:{"source": "\\begin{array}{cc}uv&u'v\\\\=\\textcolor{#176c82}{x\\sin x}&=\\textcolor{#936114}{\\sin x}\\end{array}", "target": "\\textcolor{#176c82}{x\\sin x}-\\int \\textcolor{#936114}{\\sin x}\\,dx", "parts": [{"tex": "x\\sin x", "color": "#176c82"}, {"tex": "\\sin x", "color": "#936114"}], "template": "\\textcolor{#176c82}{uv}-\\int \\textcolor{#936114}{u'v}\\,dx"}},
  {title:"",text:m`$\sin x$ を積分すると $-\cos x$。これを引くので $-(-\cos x)=+\cos x$ です。$C$ は積分定数です。`,tex:m`F(x)=x\sin x+\cos x+C`},
  {title:"微分して検算",text:m`最後の項の符号が違えば、二つの正弦は打ち消し合いません。`,tex:m`F'(x)=\cancel{\sin x}+x\cos x-\cancel{\sin x}=x\cos x`})),
 example("負の区間で対数を積分する",iq("parts-log",m`\log(-x)`,m`x\log(-x)-x`,m`$x<0$ で考えます。`,m`$\log(-x)$ と $1$ の積と見ます。対数を微分すると、負号はどうなりますか。`,m`$(\log(-x))'=\frac{-1}{-x}=\frac1x$。$1$ を積分して $x$ にすると、部分積分で $x\log(-x)-\int x\cdot\frac1x\,dx$ となります。`,m`(x\log(-x)-x+C)'=\log(-x)+1-1=\log(-x)`))
],[
 s("parts-trig","残りの積分の符号を追う",m`$u=x$、$v'=\cos x$ とすると、$u'=1$、$v=\sin x$。$\int\sin x\,dx=-\cos x+C$ なので、これを引くと $+\cos x$ になります。`,m`\int x\cos x\,dx=x\sin x-\int\sin x\,dx`,m`$\int x\cos x\,dx=x\sin x-\int\sin x\,dx$ の残りの積分を計算しなさい。`,m`$x\sin x+\cos x+C$。微分で余分な $\sin x$ が消えます。`),
 s("parts-log","対数を微分する側にする",m`$x>0$ で $\log x$ の微分は $\dfrac1x$。$1$ を積分して得る $x$ と打ち消せます。`,m`\int\log x\,dx=x\log x-\int1\,dx`,m`$x>0$ で $\log x$ の原始関数を求めなさい。`,m`$\log x$ を微分する側にして部分積分すると、$x\log x-\int 1\,dx=x\log x-x+C$ です。`)
],[
 iq("parts-trig",m`x\sin x`,m`-x\cos x+\sin x`,all,m`$u=x$、$v'=\sin x$ と選ぶと、$u'=1$、$v=-\cos x$ です。`,m`$x$ を微分し、$\sin x$ を積分すると $-x\cos x+\int\cos x\,dx$。負号が二つ重なるので和になります。`,m`(-x\cos x+\sin x+C)'=x\sin x`),
 iq("parts-log",m`2\log x`,m`2x\log x-2x`,pos,m`$u=2\log x$、$v'=1$ と選ぶと、$u'=\dfrac2x$、$v=x$。残りは定数 $2$ の積分になります。`,m`$2\log x$ を微分し、$1$ を積分すると $2x\log x-\int\frac2x\cdot x\,dx$。残りの積は $2$ です。`,m`(2x\log x-2x+C)'=2\log x`)
],[
 iq("parts-trig",m`x\cos2x`,m`\dfrac x2\sin2x+\dfrac14\cos2x`,all,m`$u=x$、$v'=\cos2x$ と選ぶと、$u'=1$、$v=\dfrac12\sin2x$ です。`,m`$x$ を微分し、$\cos2x$ を積分すると $\frac x2\sin2x-\frac12\int\sin2x\,dx$。残りでも角の倍率 $2$ で割ります。`,m`(\dfrac x2\sin2x+\dfrac14\cos2x+C)'=x\cos2x`),
 iq("parts-log",m`x\log x`,m`\dfrac{x^2}2\log x-\dfrac{x^2}4`,pos,m`$u=\log x$、$v'=x$ とすると、$u'=\dfrac1x$、$v=\dfrac{x^2}2$。残りの積 $u'v$ が $\dfrac x2$ になります。`,m`$\log x$ を微分し、$x$ を積分します。$\frac{x^2}2\cdot\frac1x=\frac x2$ なので、部分積分で $\frac{x^2}2\log x-\frac12\int x\,dx$ です。`,m`(\dfrac{x^2}2\log x-\dfrac{x^2}4+C)'=x\log x+\dfrac x2-\dfrac x2=x\log x`)
],[
 iq("parts-trig",m`(x+1)\cos x`,m`(x+1)\sin x+\cos x`,all,m`$u=x+1$、$v'=\cos x$ とすると、$u'=1$、$v=\sin x$ で、残りは正弦の積分になります。`,m`$x+1$ を微分し、$\cos x$ を積分すると $(x+1)\sin x-\int\sin x\,dx$。$-\cos x$ を引くので $+\cos x$ です。`,m`((x+1)\sin x+\cos x+C)'=(x+1)\cos x`),
 iq("parts-trig",m`x\sin2x`,m`-\dfrac x2\cos2x+\dfrac14\sin2x`,all,m`$u=x$、$v'=\sin2x$ と選ぶと、$u'=1$、$v=-\dfrac12\cos2x$ です。`,m`$x$ を微分し、$\sin2x$ を積分すると $-\frac x2\cos2x+\frac12\int\cos2x\,dx$。残りでも角の倍率 $2$ で割ります。`,m`(-\dfrac x2\cos2x+\dfrac14\sin2x+C)'=x\sin2x`),
 iq("parts-log",m`\log(2x)`,m`x\log(2x)-x`,pos,m`$\{\log(2x)\}'=\dfrac1x$ です。`,m`$\log(2x)$ の微分は $\frac2{2x}=\frac1x$。$1$ を積分する側に選ぶと $x\log(2x)-\int1\,dx$ です。`,m`(x\log(2x)-x+C)'=\log(2x)`),
 iq("parts-log",m`x^2\log x`,m`\dfrac{x^3}3\log x-\dfrac{x^3}9`,pos,m`$u=\log x$、$v'=x^2$ と選ぶと、$u'=\dfrac1x$、$v=\dfrac{x^3}3$。残りは $\dfrac{x^2}3$ の積分です。`,m`$\log x$ を微分し、$x^2$ を積分すると、残る積は $\frac{x^3}3\cdot\frac1x=\frac{x^2}3$。よって $\frac{x^3}3\log x-\frac13\int x^2\,dx$ です。`,m`(\dfrac{x^3}3\log x-\dfrac{x^3}9+C)'=x^2\log x`),
 iq("parts-trig",m`(1-x)\sin x`,m`(x-1)\cos x-\sin x`,all,m`$u=1-x$、$v'=\sin x$ と選ぶと、$u'=-1$、$v=-\cos x$。積 $u' v$ は $\cos x$ です。`,m`$1-x$ の微分は $-1$、$\sin x$ の原始関数の一つは $-\cos x$。部分積分で $-(1-x)\cos x-\int\cos x\,dx$ です。`,m`((x-1)\cos x-\sin x+C)'=(1-x)\sin x`),
 iq("parts-log",m`\log|x|`,m`x\log|x|-x`,nonzero,m`負の区間でも導関数は $\dfrac1x$。`,m`$(\log|x|)'=\frac1x$ は $x<0$ でも使えます。$1$ を積分する側に選ぶと $x\log|x|-\int1\,dx$ です。`,m`(x\log|x|-x+C)'=\log|x|`)
],[
 iq("parts-trig",m`(x-1)\cos x`,m`(x-1)\sin x+\cos x`,all,m`$u=x-1$、$v'=\cos x$ と選ぶと、$u'=1$、$v=\sin x$ です。`,m`$x-1$ を微分し、$\cos x$ を積分すると $(x-1)\sin x-\int\sin x\,dx$。$-\cos x$ を引くので $+\cos x$ です。`,m`((x-1)\sin x+\cos x+C)'=(x-1)\cos x`),
 iq("parts-log",m`\log(3x)`,m`x\log(3x)-x`,pos,m`$u=\log(3x)$、$v'=1$ と選ぶと、$u'=\dfrac1x$、$v=x$ で、残りの積は $1$ です。`,m`$\log(3x)$ の微分は $\frac3{3x}=\frac1x$。$1$ を積分する側に選ぶと $x\log(3x)-\int1\,dx$ です。`,m`(x\log(3x)-x+C)'=\log(3x)`)
],"m3-parts-introduction");


add("algebra-before-integrals","積分の前の式変形","分子の次数や項の並びを見て、積分できる形の和に直します。",[
 m`$(x+1)^2=x^2+2x+1$ と展開すれば、各項にべきの積分公式が使えます。`,
 m`$\dfrac{x^2+1}{x}=x+\dfrac1x$ は $x\ne0$ での等式です。式を簡単にしても、元の分母の条件は残します。`
],m`まず基本形の和へ直せるかを見ます。積の積分を、積分した結果どうしの積にしてはいけません。`,[
 example("展開してから積分する",chapterTask("expand",m`$\int (x+1)(x+2)\,dx$ を求め、微分して確かめなさい。実数全体で考えます。`,
  m`積のままでは各因子を別々に積分できません。展開すると、べきの和になります。`,
  {title:"",text:m`同じ次数の項 $2x$ と $x$ をまとめます。`,tex:m`(x+1)(x+2)=x^2+3x+2`},
  {title:"",text:m`各項の指数を $1$ 増やし、新しい指数で割ります。$C$ は積分定数です。`,tex:m`F(x)=\dfrac{x^3}3+\dfrac32x^2+2x+C`},
  {title:"微分して検算",text:m`微分した後、因数分解すると元の積に戻ります。`,tex:m`F'(x)=x^2+3x+2=(x+1)(x+2)`})),
 example("分母で割った後の指数",iq("divide",m`\dfrac{x^3+1}{x}`,m`\dfrac{x^3}3+\log|x|`,nonzero,m`分母は一項なので、分子の二項をそれぞれ $x$ で割れます。`,m`$\frac{x^3}x+\frac1x=x^2+\frac1x$。指数が $-1$ の項だけは対数に戻します。`,m`\left(\dfrac{x^3}3+\log|x|+C\right)'=x^2+\dfrac1x=\dfrac{x^3+1}x`))
],[
 s("expand","先に積を展開する",m`積のままでは基本形に見えないとき、展開して各項を積分します。積分した式どうしを掛ける規則はありません。`,m`(x+3)^2=x^2+6x+9`,m`$\int(x+3)^2\,dx$ は？`,m`$\dfrac{x^3}{3}+3x^2+9x+C$ です。微分すると $x^2+6x+9$ に戻ります。`),
 s("divide","分子の全項を割る",m`分子が和なら、その各項を同じ分母で割れます。変形前の分母がゼロになる値は除きます。`,m`\frac{x^2+1}{x}=x+\frac1x\quad(x\ne0)`,m`$0$ を含まない区間で $\int\frac{x^2+1}{x}\,dx$ を求めなさい。`,m`$\frac{x^2+1}x=x+\frac1x$ なので、項ごとに積分すると $\frac{x^2}2+\log|x|+C$ です。`)
],[
 iq("expand","(x+1)^2",m`\dfrac{x^3}3+x^2+x`,all,m`平方を展開します。`,m`平方を展開すると $x^2+2x+1$ なので、項ごとに積分できます。`,m`(\dfrac{x^3}3+x^2+x+C)'=(x+1)^2`),
 iq("divide",m`\dfrac{x+1}x`,m`x+\log|x|`,nonzero,m`$1+\dfrac1x$ に分けます。`,m`分子の各項を $x$ で割ると $1+\frac1x$。定数と逆数を別々に積分します。`,m`(x+\log|x|+C)'=\dfrac{x+1}x`)
],[
 iq("expand","(x-1)(x+2)",m`\dfrac{x^3}3+\dfrac{x^2}2-2x`,all,m`展開すると一次の項は $x$ です。`,m`展開すると $x^2+x-2$ というべきの和になるので、各項の原始関数を足します。`,m`(\dfrac{x^3}3+\dfrac{x^2}2-2x+C)'=(x-1)(x+2)`),
 iq("divide",m`\dfrac{x^2-1}x`,m`\dfrac{x^2}2-\log|x|`,nonzero,m`負号を保って各項を割ります。`,m`分子の各項を $x$ で割ると $x-\frac1x$ なので、二つの原始関数の差を取ります。`,m`(\dfrac{x^2}2-\log|x|+C)'=\dfrac{x^2-1}x`)
],[
 iq("expand","x(x+1)^2",m`\dfrac{x^4}4+\dfrac23x^3+\dfrac{x^2}2`,all,m`二乗を展開してから $x$ を掛けます。`,m`平方を展開して $x$ を掛けると $x^3+2x^2+x$。項ごとに積分します。`,m`(\dfrac{x^4}4+\dfrac23x^3+\dfrac{x^2}2+C)'=x(x+1)^2`),
 iq("divide",m`\dfrac{x^2+x+1}{x^2}`,m`x+\log|x|-\dfrac1x`,nonzero,m`三つの項をすべて $x^2$ で割ります。`,m`分子の各項を $x^2$ で割ると $1+\frac1x+\frac1{x^2}$。$\frac1x$ の項だけが対数になります。`,m`(x+\log|x|-\dfrac1x+C)'=\dfrac{x^2+x+1}{x^2}`),
 iq("expand",m`(e^x+1)^2`,m`\dfrac12e^{2x}+2e^x+x`,all,m`指数関数も平方の展開が使えます。`,m`展開すると $e^{2x}+2e^x+1$ という基本形の和になるので、項別に積分します。第一項の原始関数は $\dfrac12e^{2x}$ です。`,m`(\dfrac12e^{2x}+2e^x+x+C)'=(e^x+1)^2`),
 iq("divide",m`\dfrac{x+1}{\sqrt{x}}`,m`\dfrac23x^{\frac32}+2\sqrt{x}`,pos,m`各項を割り、指数で読みます。`,m`分子の各項を $\sqrt x$ で割ると $x^{\frac12}+x^{-\frac12}$。二つのべきに分かれます。`,m`(\dfrac23x^{\frac32}+2\sqrt{x}+C)'=\dfrac{x+1}{\sqrt{x}}`),
 iq("expand",m`(e^x-1)(e^x+1)`,m`\dfrac12e^{2x}-x`,all,m`和と差の積は二乗の差です。`,m`和と差の積で $e^{2x}-1$ に直すと、指数関数と定数の基本公式で積分できます。`,m`(\dfrac12e^{2x}-x+C)'=(e^x-1)(e^x+1)`),
 iq("divide",m`\dfrac{x^2-1}{x-1}`,m`\dfrac{x^2}2+x`,m`$1$ を含まない区間。`,m`分子を因数分解して約分します。`,m`$x^2-1=(x-1)(x+1)$。$x\ne1$ で約分すると $x+1$ です。約分後も $x=1$ は除きます。`,m`(\dfrac{x^2}2+x+C)'=x+1=\dfrac{x^2-1}{x-1}\quad(x\ne1)`)
],[
 iq("expand","(x-2)^2",m`\dfrac{x^3}3-2x^2+4x`,all,m`$x^2-4x+4$ と展開します。`,m`展開すると $x^2-4x+4$ というべきの和になるので、各項を積分できます。`,m`(\dfrac{x^3}3-2x^2+4x+C)'=(x-2)^2`),
 iq("divide",m`\dfrac{2x^2+1}x`,m`x^2+\log|x|`,nonzero,m`$2x+\dfrac1x$ に分けます。`,m`$x\ne0$ で分子の各項を $x$ で割ると $2x+\frac1x$。べきと対数の積分に分かれます。`,m`(x^2+\log|x|+C)'=\dfrac{2x^2+1}x`)
],"m3-log-derivative-integrals");

add("partial-fractions","部分分数分解と積分","分母の因子ごとに短い分数へ分けると、それぞれを積分できます。",[
 m`分母が一次式の積なら、簡単な分数の和や差に分けることで対数の基本形に直せることがあります。`,
 m`$\dfrac1{x(x+1)}=\dfrac A x+\dfrac B{x+1}$ と置き、通分すると $1=A(x+1)+Bx$。定数項と一次の係数を比べて $A=1,B=-1$ です。`
],m`係数を決めたら $\dfrac1x-\dfrac1{x+1}$ を項ごとに積分します。元の分母から $x=0,-1$ は除きます。`,[
 example("分母の因数の差を使う",chapterTask("partial-fractions",m`$\int \dfrac1{x(x+1)}\,dx$ を求め、微分して確かめなさい。$-1,0$ を含まない区間。`,
  m`分子の $1$ は分母の二つの因数の差です。$1=(x+1)-x$ と書くと、それぞれ約分できます。`,
  {title:"",text:m`$x\ne-1,0$ なので二つの因数で割れます。`,tex:m`\dfrac{(x+1)-x}{x(x+1)}=\dfrac1x-\dfrac1{x+1}`},
  {title:"",text:m`各項を対数に戻し、引く順序を保ちます。$C$ は積分定数です。`,tex:m`F(x)=\log|x|-\log|x+1|+C`},
  {title:"微分して検算",text:m`通分すると分子は $(x+1)-x=1$ です。`,tex:m`F'(x)=\dfrac1x-\dfrac1{x+1}=\dfrac1{x(x+1)}`})),
 example("因数の差を半分にする",chapterTask("partial-fractions",m`$\int \dfrac1{x(x+2)}\,dx$ を求め、微分して確かめなさい。$-2,0$ を含まない区間。`,
  m`$(x+2)-x=2$ です。分子の $1$ を作るには、この差を半分にします。`,
  {title:"",text:m`二項を同じ分母 $x(x+2)$ で割ります。`,tex:m`\dfrac12\left(\dfrac{(x+2)}{x(x+2)}-\dfrac{x}{x(x+2)}\right)`,transfer:{"source": "1=\\dfrac12\\left[\\textcolor{#176c82}{(x+2)}-\\textcolor{#936114}{x}\\right]", "target": "\\dfrac12\\left(\\dfrac{\\textcolor{#176c82}{(x+2)}}{x(x+2)}-\\dfrac{\\textcolor{#936114}{x}}{x(x+2)}\\right)", "parts": [{"tex": "(x+2)", "color": "#176c82"}, {"tex": "x", "color": "#936114"}]}},
  {title:"",text:m`左は $x+2$、右は $x$ で約分します。`,tex:m`\dfrac1{x(x+2)}=\dfrac12\left(\dfrac1x-\dfrac1{x+2}\right)`},
  {title:"",text:m`係数 $\frac12$ は差全体に掛かります。$C$ は積分定数です。`,tex:m`F(x)=\dfrac{\log|x|-\log|x+2|}2+C`},
  {title:"微分して検算",text:m`通分で現れる $2$ と $\frac12$ が打ち消し合います。`,tex:m`F'(x)=\dfrac12\cdot\dfrac{(x+2)-x}{x(x+2)}=\dfrac1{x(x+2)}`}))
],[s("partial-fractions","通分して係数を決める",m`元の分母から $x\ne0,-1$ が必要です。$\frac A x+\frac B{x+1}$ と置いて通分すると、分子は $A(x+1)+Bx=(A+B)x+A$。これが常に $1$ となるには $A+B=0,A=1$、よって $B=-1$ です。分子の恒等式として係数を決め、通分で確かめます。`,m`\frac1{x(x+1)}=\frac1x-\frac1{x+1}`,m`$-1,0$ を含まない区間で $\int\frac1{x(x+1)}\,dx$ を求めなさい。`,m`$\frac1{x(x+1)}=\frac1x-\frac1{x+1}$ なので、$\log|x|-\log|x+1|+C$ です。`)],[
 iq("partial-fractions",m`\dfrac1{x(x-1)}`,m`-\log|x|+\log|x-1|`,m`$0,1$ を含まない区間。`,m`分子を $x-1$ と $x$ の定数倍の和にすると、どの因数で約分できますか。`,m`分子を $1=x-(x-1)$ と書いて約分すると $\frac1{x-1}-\frac1x$ です。`,m`(-\log|x|+\log|x-1|+C)'=\dfrac1{x(x-1)}`),
 iq("partial-fractions",m`\dfrac2{x(x+2)}`,m`\log|x|-\log|x+2|`,m`$-2,0$ を含まない区間。`,m`逆数の差で分子が $2$ になります。`,m`分子を $2=(x+2)-x$ と書いて約分すると $\frac1x-\frac1{x+2}$ です。`,m`(\log|x|-\log|x+2|+C)'=\dfrac2{x(x+2)}`)
],[
 iq("partial-fractions",m`\dfrac1{(x+1)(x+2)}`,m`\log|x+1|-\log|x+2|`,m`$-2,-1$ を含まない区間。`,m`隣り合う一次式の逆数の差です。`,m`$1=(x+2)-(x+1)$ と書いて約分すると $\frac1{x+1}-\frac1{x+2}$ です。`,m`(\log|x+1|-\log|x+2|+C)'=\dfrac1{(x+1)(x+2)}`),
 iq("partial-fractions",m`\dfrac1{x^2-1}`,m`\dfrac12\log|x-1|-\dfrac12\log|x+1|`,m`$-1,1$ を含まない区間。`,m`分母を $(x-1)(x+1)$ と因数分解します。`,m`分母は $(x-1)(x+1)$。因数の差が $2$ なので、$\frac1{x-1}-\frac1{x+1}$ の半分です。`,m`(\dfrac12\log|x-1|-\dfrac12\log|x+1|+C)'=\dfrac1{x^2-1}`)
],[
 iq("partial-fractions",m`\dfrac3{x(x+3)}`,m`\log|x|-\log|x+3|`,m`$-3,0$ を含まない区間。`,m`逆数の差の分子を確認します。`,m`分子を $3=(x+3)-x$ と書いて約分すると $\frac1x-\frac1{x+3}$ です。`,m`(\log|x|-\log|x+3|+C)'=\dfrac3{x(x+3)}`),
 iq("partial-fractions",m`\dfrac1{x(x-2)}`,m`-\dfrac12\log|x|+\dfrac12\log|x-2|`,m`$0,2$ を含まない区間。`,m`$\dfrac1{x-2}-\dfrac1x$ の分子は正の $2$ です。`,m`$x-(x-2)=2$。$\frac1{x-2}-\frac1x$ を半分にすると分子が $1$ になります。`,m`(-\dfrac12\log|x|+\dfrac12\log|x-2|+C)'=\dfrac1{x(x-2)}`),
 iq("partial-fractions",m`\dfrac{2x+1}{x(x+1)}`,m`\log|x|+\log|x+1|`,m`$-1,0$ を含まない区間。`,m`分子を $x+1$ と $x$ の定数倍の和にすると、どの因数で約分できますか。`,m`$2x+1=(x+1)+x$ と分けると $\frac1x+\frac1{x+1}$ です。`,m`(\log|x|+\log|x+1|+C)'=\dfrac{2x+1}{x(x+1)}`),
 iq("partial-fractions",m`\dfrac{x+2}{x(x+1)}`,m`2\log|x|-\log|x+1|`,m`$-1,0$ を含まない区間。`,m`分子を $x+1$ と $x$ の定数倍の和にすると、どの因数で約分できますか。`,[
  m`$\frac A x+\frac B{x+1}$ と置き、通分して分子を比べると、$x+2=(A+B)x+A$。`,
  m`定数項から $A=2$、一次の係数から $A+B=1$ なので $B=-1$。$\frac2x-\frac1{x+1}$ に分かれます。`],m`(2\log|x|-\log|x+1|+C)'=\dfrac{x+2}{x(x+1)}`),
 iq("partial-fractions",m`\dfrac2{(x-1)(x+1)}`,m`\log|x-1|-\log|x+1|`,m`$-1,1$ を含まない区間。`,m`$\dfrac1{x-1}-\dfrac1{x+1}$ を通分すると、分子は $(x+1)-(x-1)=2$ です。`,m`分子を $2=(x+1)-(x-1)$ と書いて約分すると $\frac1{x-1}-\frac1{x+1}$ です。`,m`(\log|x-1|-\log|x+1|+C)'=\dfrac2{(x-1)(x+1)}`),
 iq("partial-fractions",m`\dfrac1{(x+1)(x+3)}`,m`\dfrac12\log|x+1|-\dfrac12\log|x+3|`,m`$-3,-1$ を含まない区間。`,m`通分時の分子が $2$ なので半分にします。`,m`$(x+3)-(x+1)=2$ なので、$\frac1{x+1}-\frac1{x+3}$ の半分に分けられます。`,m`(\dfrac12\log|x+1|-\dfrac12\log|x+3|+C)'=\dfrac1{(x+1)(x+3)}`)
],[
 iq("partial-fractions",m`\dfrac1{(x-1)(x-2)}`,m`-\log|x-1|+\log|x-2|`,m`$1,2$ を含まない区間。`,m`通分して分子の符号を確かめます。`,m`分子を $1=(x-1)-(x-2)$ と書いて約分すると $\frac1{x-2}-\frac1{x-1}$ です。`,m`(-\log|x-1|+\log|x-2|+C)'=\dfrac1{(x-1)(x-2)}`),
 iq("partial-fractions",m`\dfrac{3x+1}{x(x+1)}`,m`\log|x|+2\log|x+1|`,m`$-1,0$ を含まない区間。`,m`分子を $x+1$ と $x$ の定数倍の和にすると、どの因数で約分できますか。`,m`分子を $3x+1=(x+1)+2x$ と分けると $\frac1x+\frac2{x+1}$ です。`,m`(\log|x|+2\log|x+1|+C)'=\dfrac{3x+1}{x(x+1)}`)
],"m3-algebra-before-integrals");

add("trig-transform-integrals","三角関数を積分できる形へ","二乗や積を、積分できる正弦・余弦の和に変えます。",[
 m`$\sin^2x$ を $\sin x$ の積分の二乗にすることはできません。$\sin^2x=\dfrac{1-\cos2x}{2}$ と直すと、定数と余弦の和になります。`,
 m`積には倍角公式や積和公式を使えます。$2\sin x\cos x=\sin2x$、$2\sin A\cos B=\sin(A+B)+\sin(A-B)$ です。`
],m`二乗は半角公式、積は倍角・積和公式で基本形へ。変形後も内側の係数を確認します。`,[
 example("二度、半分にする理由",chapterTask("half-angle",m`$\int \sin^2x\,dx$ を求め、微分して確かめなさい。実数全体で考えます。`,
  m`$\cos2x=1-2\sin^2x$ を $\sin^2x$ について解き、二乗を外します。`,
  {title:"",text:m`定数と余弦に分けると、各項の積分が分かります。`,tex:m`\sin^2x=\dfrac12-\dfrac12\cos2x`},
  {title:"",text:m`余弦の係数は $-\frac12$。角が $2x$ なので、さらに $2$ で割ります。$C$ は積分定数です。`,tex:m`F(x)=\dfrac x2-\dfrac14\sin2x+C`},
  {title:"微分して検算",text:m`微分すると角の $2$ が掛かります。`,tex:m`F'(x)=\dfrac12-\dfrac12\cos2x=\sin^2x`})),
 example("積を一つの正弦へ",iq("product-sum",m`\sin x\cos x`,m`-\dfrac14\cos2x`,all,m`同じ角の正弦と余弦の積が現れる倍角の公式は何ですか。`,m`$\sin x\cos x=\frac12\sin2x$。正弦を積分すると負号が付き、さらに角の倍率 $2$ で割ります。`,m`(-\dfrac14\cos2x+C)'=\dfrac12\sin2x=\sin x\cos x`))
],[
 s("half-angle","二乗を定数と余弦へ",m`半角公式で二乗をなくします。余弦の二乗では正弦の二乗と符号が違います。`,m`\sin^2x=\frac{1-\cos2x}2,\quad\cos^2x=\frac{1+\cos2x}2`,m`$\int\cos^2(2x)\,dx$ は？`,m`$\cos^2(2x)=\frac{1+\cos4x}{2}$ なので、$\frac x2+\frac18\sin4x+C$ です。`),
 s("product-sum","積を和に変える",m`積和公式を使うと、角の異なる正弦の和になります。差の角が負のときの符号を保ちます。`,m`2\sin A\cos B=\sin(A+B)+\sin(A-B)`,m`$\int\sin(4x)\cos x\,dx$ は？`,m`$\frac12(\sin5x+\sin3x)$ を積分して $-\frac1{10}\cos5x-\frac16\cos3x+C$ です。`)
],[
 iq("half-angle",m`2\sin^2x`,m`x-\dfrac12\sin2x`,all,m`$\cos2x$ を $\sin^2x$ で表します。`,m`$2\sin^2x=1-\cos2x$。$\cos2x$ は $\sin2x$ の微分の半分です。`,m`(x-\dfrac12\sin2x+C)'=1-\cos2x=2\sin^2x`),
 iq("product-sum",m`2\sin x\cos x`,m`-\dfrac12\cos2x`,all,m`倍角公式の左辺です。`,m`倍角の公式で $2\sin x\cos x=\sin2x$。$-\cos2x$ を微分すると $2\sin2x$ なので半分にします。`,m`(-\dfrac12\cos2x+C)'=\sin2x=2\sin x\cos x`)
],[
 iq("half-angle",m`\cos^2x`,m`\dfrac x2+\dfrac14\sin2x`,all,m`$\cos^2x=\dfrac{1+\cos2x}2$ とすると、定数と余弦を別々に積分できます。`,m`$\cos^2x=\frac12+\frac12\cos2x$。$\cos2x$ を積分するときは角の倍率 $2$ で割ります。`,m`(\dfrac x2+\dfrac14\sin2x+C)'=\cos^2x`),
 iq("product-sum",m`\sin2x\cos x`,m`-\dfrac16\cos3x-\dfrac12\cos x`,all,m`和の角は $3x$、差の角は $x$。`,m`角の和は $3x$、差は $x$ です。積和の公式で $\frac12(\sin3x+\sin x)$ に直し、項ごとに積分します。`,m`(-\dfrac16\cos3x-\dfrac12\cos x+C)'=\sin2x\cos x`)
],[
 iq("half-angle",m`\sin^2(2x)`,m`\dfrac x2-\dfrac18\sin4x`,all,m`半角公式で角は $4x$ になります。`,m`半角の公式で $\sin^2(2x)=\frac{1-\cos4x}2$。余弦を積分するときは $4$ で割ります。`,m`(\dfrac x2-\dfrac18\sin4x+C)'=\sin^2(2x)`),
 iq("half-angle",m`\cos^2(3x)`,m`\dfrac x2+\dfrac1{12}\sin6x`,all,m`$\cos^2t=\dfrac{1+\cos2t}2$ の $t$ に $3x$ を当てはめます。`,m`半角の公式で $\cos^2(3x)=\frac{1+\cos6x}2$。余弦を積分するときは $6$ で割ります。`,m`(\dfrac x2+\dfrac1{12}\sin6x+C)'=\cos^2(3x)`),
 iq("product-sum",m`\sin x\cos2x`,m`-\dfrac16\cos3x+\dfrac12\cos x`,all,m`差の角は $-x$ です。`,m`積和の公式で角の差が $x-2x=-x$ です。$\sin(-x)=-\sin x$ なので、$\frac12(\sin3x-\sin x)$ に直します。`,m`(-\dfrac16\cos3x+\dfrac12\cos x+C)'=\sin x\cos2x`),
 iq("half-angle",m`(\cos^2x-\sin^2x)`,m`\dfrac12\sin2x`,all,m`二乗の差は倍角の余弦です。`,m`倍角の公式で $\cos^2x-\sin^2x=\cos2x$ です。角の倍率 $2$ で割ります。`,m`(\dfrac12\sin2x+C)'=\cos2x=\cos^2x-\sin^2x`),
 iq("product-sum",m`\sin2x\cos2x`,m`-\dfrac18\cos4x`,all,m`同じ角どうしの積なので倍角公式です。`,m`$2\sin2x\cos2x=\sin4x$ なので、$\frac12\sin4x$ を積分します。`,m`(-\dfrac18\cos4x+C)'=\sin2x\cos2x`),
 iq("half-angle",m`(1-\cos^2x)`,m`\dfrac x2-\dfrac14\sin2x`,all,m`$\cos^2x=\dfrac{1+\cos2x}2$ を代入すると、定数と余弦に分けられます。`,m`$1-\cos^2x=\sin^2x=\frac{1-\cos2x}2$。定数と余弦を別々に積分します。`,m`(\dfrac x2-\dfrac14\sin2x+C)'=1-\cos^2x`)
],[
 iq("half-angle",m`2\cos^2x`,m`x+\dfrac12\sin2x`,all,m`$1+\cos2x$ へ直します。`,m`倍角の公式で $2\cos^2x=1+\cos2x$。$\cos2x$ を積分するときは $2$ で割ります。`,m`(x+\dfrac12\sin2x+C)'=2\cos^2x`),
 iq("product-sum",m`\sin3x\cos x`,m`-\dfrac18\cos4x-\dfrac14\cos2x`,all,m`和の角 $4x$、差の角 $2x$ を作ります。`,m`角の和は $4x$、差は $2x$ です。積和の公式で $\frac12(\sin4x+\sin2x)$ に直して積分します。`,m`(-\dfrac18\cos4x-\dfrac14\cos2x+C)'=\sin3x\cos x`)
],"m3-trig-basic-integrals");

type Change = string | readonly [differential:string, factor:string];
const halfFactor=[m`dt=2x\,dx`,m`x\,dx=\frac12\,dt`] as const;
function variableChange(inside:string,change:Change,calculation:string):[string,string]{
 const differential=typeof change==="string"?`$${change}$`:`$${change[0]}$ なので $${change[1]}$`;
 return [
  m`$t=${inside}$ と置きます。${differential}。積分すると $${calculation}$。`,
  m`積分した式の $t$ を $${inside}$ に戻します。`
 ];
}
add("substitution-integrals","置換積分と変数の統一","中身とその微分を一緒に置き換えると、変数が一つにそろいます。",[
 m`合成関数に内側の微分が掛かっていれば、置換で基本形に戻せます。$t=g(x)$ と置いたら $dt=g'(x)\,dx$ も一緒に使います。`,
 m`$dt=g'(x)\,dx$ は積分の変数を変えるための書き方です。合成関数の微分 $\{F(g(x))\}'=F'(g(x))g'(x)$ が根拠です。`,
 m`積分の中を新しい変数だけで表し、計算後は元の変数に戻します。`
],m`置換後の積分に $x$ が残っていないかを確かめ、最後に $t=g(x)$ を戻します。`,[
 example("分母の中身を一文字にする",iq("substitution",m`\dfrac{x}{(x^2+1)^2}`,m`-\dfrac1{2(x^2+1)}`,all,m`$x^2+1$ を微分すると $2x$。分子の $x$ と $dx$ をまとめて置き換えます。`,variableChange(
  m`x^2+1`, halfFactor, m`\frac12\int t^{-2}\,dt=-\frac1{2t}+C`),m`\left(-\dfrac1{2(x^2+1)}+C\right)'=\dfrac{2x}{2(x^2+1)^2}=\dfrac{x}{(x^2+1)^2}`)),
 example("指数と外の因子を組にする",chapterTask("substitution",m`$\int xe^{x^2}\,dx$ を求め、微分して確かめなさい。実数全体で考えます。`,
  m`指数 $x^2$ の微分は $2x$。外の $x$ と定数倍でそろうので、$t=x^2$ とおきます。`,
  {title:"",text:m`$dt=2x\,dx$ より、$x\,dx$ は $dt$ の半分です。`,tex:m`\int e^t\,\dfrac12\,dt`,transfer:{"source": "e^{x^2}=\\textcolor{#176c82}{e^t},\\quad x\\,dx=\\textcolor{#936114}{\\dfrac12\\,dt}", "target": "\\int \\textcolor{#176c82}{e^t}\\,\\textcolor{#936114}{\\dfrac12\\,dt}", "parts": [{"tex": "e^t", "color": "#176c82"}, {"tex": "\\dfrac12\\,dt", "color": "#936114"}], "template": "\\int \\textcolor{#176c82}{e^{x^2}}\\,\\textcolor{#936114}{x\\,dx}"}},
  {title:"",text:m`$\frac12\int e^t\,dt=\frac12 e^t+C$。$t$ を $x^2$ に戻します。$C$ は積分定数です。`,tex:m`F(x)=\dfrac12 e^{x^2}+C`},
  {title:"微分して検算",text:m`指数の微分で $2x$ が掛かります。`,tex:m`F'(x)=\dfrac12 e^{x^2}\cdot2x=xe^{x^2}`}))
],[s("substitution","式だけでなく微分も置き換える",m`$t=x^2+1$ なら、$\sqrt{x^2+1}=\sqrt t$、$dt=2x\,dx$ より $x\,dx=\dfrac12dt$。この二つの対応で積分全体を $t$ の式にします。`,m`\int x\sqrt{x^2+1}\,dx=\frac12\int\sqrt t\,dt`,m`$t=x^2+1$ と置いた後の $\frac12\int\sqrt t\,dt$ を積分し、$x$ に戻しなさい。`,m`$\dfrac13t^{\frac32}+C=\dfrac13(x^2+1)^{\frac32}+C$。微分は $x\sqrt{x^2+1}$。`)],[
 iq("substitution","2x(x^2+1)",m`\dfrac12(x^2+1)^2`,all,m`$t=x^2+1$、$dt=2x\,dx$。`,variableChange(
  m`x^2+1`, m`dt=2x\,dx`, m`\int t\,dt=\frac12t^2+C`),m`(\dfrac12(x^2+1)^2+C)'=2x(x^2+1)`),
 iq("substitution","2xe^{x^2}","e^{x^2}",all,m`$t=x^2$ と置きます。`,variableChange(
  m`x^2`, m`dt=2x\,dx`, m`\int e^t\,dt=e^t+C`),"(e^{x^2}+C)'=2xe^{x^2}")
],[
 iq("substitution","x(x^2+2)^2",m`\dfrac16(x^2+2)^3`,all,m`$t=x^2+2$ と置きます。`,variableChange(
  m`x^2+2`, halfFactor, m`\frac12\int t^2\,dt=\frac16t^3+C`),m`(\dfrac16(x^2+2)^3+C)'=x(x^2+2)^2`),
 iq("substitution",m`x\cos(x^2+1)`,m`\dfrac12\sin(x^2+1)`,all,m`中身を $t=x^2+1$ と置きます。`,variableChange(
  m`x^2+1`, halfFactor, m`\frac12\int\cos t\,dt=\frac12\sin t+C`),m`(\dfrac12\sin(x^2+1)+C)'=x\cos(x^2+1)`)
],[
 iq("substitution",m`\dfrac{x}{\sqrt{x^2+1}}`,m`\sqrt{x^2+1}`,all,m`$x^2+1$ の微分は $2x$ なので、$t=x^2+1$ と置くと外の $x\,dx$ が $\dfrac12dt$ になります。`,variableChange(
  m`x^2+1`, halfFactor, m`\frac12\int t^{-\frac12}\,dt=\sqrt t+C`),m`(\sqrt{x^2+1}+C)'=\dfrac{x}{\sqrt{x^2+1}}`),
 iq("substitution","x^2e^{x^3}",m`\dfrac13e^{x^3}`,all,m`$t=x^3$、$dt=3x^2\,dx$。`,variableChange(
  m`x^3`, [m`dt=3x^2\,dx`,m`x^2\,dx=\frac13\,dt`], m`\frac13\int e^t\,dt=\frac13 e^t+C`),m`(\dfrac13e^{x^3}+C)'=x^2e^{x^3}`),
 iq("substitution",m`\sin x\,e^{\cos x}`,m`-e^{\cos x}`,all,m`$t=\cos x$ の微分には負号があります。`,variableChange(
  m`\cos x`, [m`dt=-\sin x\,dx`,m`\sin x\,dx=-dt`], m`-\int e^t\,dt=-e^t+C`),m`(-e^{\cos x}+C)'=\sin x\,e^{\cos x}`),
 iq("substitution",m`\dfrac{e^x}{1+e^x}`,m`\log(1+e^x)`,all,m`$t=1+e^x>0$ と置きます。`,variableChange(
  m`1+e^x`, m`dt=e^x\,dx`, m`\int\frac1t\,dt=\log t+C\quad(t>0)`),m`(\log(1+e^x)+C)'=\dfrac{e^x}{1+e^x}`),
 iq("substitution",m`\dfrac{\log x}{x}`,m`\dfrac12(\log x)^2`,pos,m`$t=\log x$、$dt=\dfrac1x\,dx$。`,variableChange(
  m`\log x`, m`dt=\frac1x\,dx`, m`\int t\,dt=\frac12t^2+C`),m`(\dfrac12(\log x)^2+C)'=\dfrac{\log x}{x}`),
 iq("substitution",m`x\sqrt{1-x^2}`,m`-\dfrac13(1-x^2)^{\frac32}`,m`$-1<x<1$。`,m`$t=1-x^2>0$、$dt=-2x\,dx$。`,variableChange(
  m`1-x^2`, [m`dt=-2x\,dx`,m`x\,dx=-\frac12\,dt`], m`-\frac12\int\sqrt t\,dt=-\frac13t^{\frac32}+C`),m`(-\dfrac13(1-x^2)^{\frac32}+C)'=x\sqrt{1-x^2}`)
],[
 iq("substitution",m`x(1+x^2)^4`,m`\dfrac1{10}(1+x^2)^5`,all,m`$t=1+x^2$ を使います。`,variableChange(
  m`1+x^2`, halfFactor, m`\frac12\int t^4\,dt=\frac1{10}t^5+C`),m`(\dfrac1{10}(1+x^2)^5+C)'=x(1+x^2)^4`),
 iq("substitution",m`\cos x\,e^{\sin x}`,m`e^{\sin x}`,all,m`$t=\sin x$、$dt=\cos x\,dx$。`,variableChange(
  m`\sin x`, m`dt=\cos x\,dx`, m`\int e^t\,dt=e^t+C`),m`(e^{\sin x}+C)'=\cos x\,e^{\sin x}`)
],"m3-reverse-chain-integrals");

function copyQuestion(id:string):Q{
 const e=math3Chapter6Exercises.find(e=>e.id===id)!;
 return copyCalculation(e);
}
const selections=[
 ["m3-linear-inner-integrals",["practice-4","practice-5"],"review-2"],
 ["m3-reverse-chain-integrals",["practice-1","practice-2"],"review-1"],
 ["m3-algebra-before-integrals",["practice-3","practice-5"],"review-1"],
 ["m3-parts-introduction",["practice-3","practice-5"],"review-2"]
] as const;
const picked=(slug:string,key:string)=>copyQuestion(slug+"-"+key+"-v1");
const methodQuestions:Record<string,[hint:string,reason:string]>={
 "m3-linear-inner-integrals-ready-2":[m`$e^{2x}$ を微分すると何倍になりますか。`,m`指数の微分が定数 $2$ なので、微分で付く倍率を先に除きます。`],
 "m3-reverse-chain-integrals-ready-1":[m`$x^2+1$ の微分と外の因子はどう対応しますか。`,m`中身の微分と外の因子が一致するので、合成関数の微分を逆に使います。`],
 "m3-reverse-chain-integrals-guided-1":[m`指数 $x^3$ を微分して、積のもう一方と比べると？`,m`指数 $x^3$ の微分が外にあるため、指数関数の微分を逆に使えます。`],
 "m3-algebra-before-integrals-guided-1":[m`かっこを外すと、どの基本公式が使えそうですか。`,m`展開すると、べきの和に直して項ごとに積分できます。`],
 "m3-parts-introduction-guided-2":[m`$x$ と $e^{-x}$ のどちらを微分すると次数が下がりますか。`,m`$x$ を微分すると定数になり、残る積分は指数関数だけになるので部分積分を選びます。`],
 "m3-linear-inner-integrals-practice-4":[m`角 $1-x$ を微分すると、符号はどうなりますか。`,m`角の微分が $-1$ なので、正弦の微分で付く負号を打ち消します。`],
 "m3-linear-inner-integrals-practice-5":[m`指数を一つ上げて微分したとき、係数はどこから付きますか。`,m`一次式の微分は一定です。べきの微分と内側の微分で付く倍率を除きます。`],
 "m3-reverse-chain-integrals-practice-1":[m`根号の中を微分すると、式のどの部分になりますか。`,m`根号の中身の微分が外にあるので、合成関数の微分を逆に使います。`],
 "m3-reverse-chain-integrals-practice-2":[m`指数 $\cos x$ の微分と外の因子は、符号まで同じですか。`,m`指数の微分は外の因子と符号だけが違います。負号を付ければ合成関数の微分の形です。`],
 "m3-algebra-before-integrals-practice-3":[m`$e^x$ を一文字と見ると、どんな積の形ですか。`,m`平方を展開すると、指数関数と定数の和になり、項ごとに積分できます。`],
 "m3-algebra-before-integrals-practice-5":[m`二つのかっこで、同じ部分と符号が違う部分はどこですか。`,m`和と差の積を展開すると、正負の $e^x$ が打ち消し合い、基本形の差になります。`],
 "m3-parts-introduction-practice-3":[m`$x+1$ と $e^{2x}$ のどちらを微分すると積が簡単になりますか。`,m`$x+1$ を微分すると定数になり、残る積分から一次式が消えるので部分積分します。`],
 "m3-parts-introduction-practice-5":[m`微分すると定数になる因子はどちらですか。`,m`$x$ を微分すると $1$ になり、残る積分は $2^x$ の定数倍になるので部分積分します。`],
 "m3-linear-inner-integrals-review-2":[m`角 $3x+1$ を微分するとどんな係数が付きますか。`,m`角の微分は定数なので、余弦の微分で付く負号と倍率を調整します。`],
 "m3-reverse-chain-integrals-review-1":[m`$x^2+2$ の微分と外の $x$ は何倍違いますか。`,m`外の因子は中身の微分の半分。係数を合わせ、合成関数の微分を逆に使います。`],
 "m3-algebra-before-integrals-review-1":[m`かっこを外すと、どんな次数の項が残りますか。`,m`平方を展開すれば、各項にべきの公式が使えます。`],
 "m3-parts-introduction-review-2":[m`$2x$ と $e^{-2x}$ のどちらを微分すると一次式が消えますか。`,m`$2x$ を微分すると定数になり、残る積分は指数関数だけになるので部分積分します。`]
};
function askMethod(item:Q,reason:string):Q{
 return {...item,prompt:item.prompt+" 最初の操作を選んだ理由も書きなさい。",reason};
}
const choose=(slug:string,key:string):Q=>{
 const [hint,reason]=methodQuestions[slug+"-"+key];
 return askMethod({...picked(slug,key),hint},reason);
};
const chooseReady=[choose("m3-linear-inner-integrals","ready-2"),choose("m3-reverse-chain-integrals","ready-1")];
const chooseGuided=[choose("m3-reverse-chain-integrals","guided-1"),choose("m3-algebra-before-integrals","guided-1"),choose("m3-parts-introduction","guided-2")];
add("choose-integral","式の構造と積分法","中身の微分があるか、積の片方を微分すると簡単になるかを見ます。",[
 m`まず、基本公式で戻せるか、展開・割り算で基本形に直せるかを見ます。中身とその微分があれば合成関数の微分を逆に読み、置換で整理できます。`,
 m`積の形でも、内側の微分がそろっているかで方法は違います。部分積分は、微分する側と積分する側を選んだ結果、残りが簡単になるときに使います。`
],m`方法名を覚えるだけでなく、何が簡単になるかを説明します。別の正しい方法や、定数分だけ違う原始関数も認められます。`,[
 example("指数が二次式のとき",chapterTask("reverse-chain",m`実数全体で $\int (x-2)e^{-(x-2)^2}\,dx$ を求め、微分して確かめなさい。積分法を選んだ理由も述べなさい。`,
  m`指数 $-(x-2)^2$ の微分は $-2(x-2)$。外の $x-2$ と定数倍でそろうので、指数を置き換えます。`,
  {title:"",text:m`$t=-(x-2)^2$ とおくと、$dt=-2(x-2)\,dx$ です。`,tex:m`(x-2)\,dx=-\dfrac12\,dt`},
  {title:"",text:m`$-\frac12\int e^t\,dt=-\frac12 e^t+C$。指数を元に戻します。$C$ は積分定数です。`,tex:m`F(x)=-\dfrac12e^{-(x-2)^2}+C`},
  {title:"微分して検算",text:m`指数を微分すると $-2(x-2)$ が掛かり、$-\frac12$ と合わせて $x-2$ です。`,tex:m`F'(x)=(x-2)e^{-(x-2)^2}`})),
 example("二乗した式との積",chapterTask("expand",m`実数全体で $\int (x-2)(x+1)^2\,dx$ を求め、微分して確かめなさい。積分法を選んだ理由も述べなさい。`,
  m`どちらの因子も多項式です。展開すると、各項をべきの公式で積分できます。`,
  {title:"",text:m`$(x+1)^2=x^2+2x+1$。$x-2$ を掛けると $2x^2$ と $-2x^2$ が消えます。`,tex:m`(x-2)(x+1)^2=x^3-3x-2`},
  {title:"",text:m`各項の指数を一つ上げ、その指数で割ります。$C$ は積分定数です。`,tex:m`F(x)=\dfrac{x^4}4-\dfrac32x^2-2x+C`},
  {title:"微分して検算",text:m`展開で得た三つの項と比べます。`,tex:m`F'(x)=x^3-3x-2=(x-2)(x+1)^2`})),
 example("指数が一次式のとき",chapterTask("parts-exp",m`実数全体で $\int (x-2)e^x\,dx$ を求め、微分して確かめなさい。積分法を選んだ理由も述べなさい。`,
  m`指数 $x$ の微分は $1$。外の $x-2$ とはそろいません。$x-2$ を微分して $1$ にできるので、部分積分を選びます。`,
  {title:"",text:m`$u=x-2$、$v'=e^x$ とすると $u'=1$、$v=e^x$ です。`,tex:m`(x-2)e^x-\int e^x\,dx`},
  {title:"",text:m`$e^x$ を引くので係数は $(x-2)-1=x-3$ です。$C$ は積分定数です。`,tex:m`F(x)=(x-3)e^x+C`},
  {title:"微分して検算",text:m`積の微分から、係数が一つ増えて $x-2$ に戻ります。`,tex:m`F'(x)=e^x+(x-3)e^x=(x-2)e^x`}))
],selections.map(([slug])=>{
 const l=math3Chapter6Lessons.find(l=>l.slug===slug)!;
 const family=math3Chapter6Exercises.find(e=>e.id===slug+"-"+selections.find(a=>a[0]===slug)![1][0]+"-v1")!.family;
 return {...l.supplements.find(s=>s.id===family)!};
}),chooseReady,chooseGuided,selections.flatMap(([slug,keys])=>keys.map(key=>choose(slug,key))),selections.map(([slug,,key])=>choose(slug,key)),"m3-parts-log-trig");

math3Chapter6Lessons.sort((a,b)=>math3AntiderivativeOrder.indexOf(a.slug)-math3AntiderivativeOrder.indexOf(b.slug));
// A fourth entry changes the mathematical condition for independent practice.
// The original pair still determines the assessed skill and its review exercise.
const samePrimitive=q("constant",m`$F=(x+1)^2$ と $G=x^2+2x$ はどちらも $2x+2$ の原始関数ですか。差も求めなさい。`,
 m`どちらも原始関数で、$F-G=1$。`,m`二つの式を別々に微分すると？`,
 m`$F'=2(x+1)$、$G'=2x+2$ で一致します。$(x+1)^2=x^2+2x+1$ なので、差は定数です。`);
const negativeReciprocal=iq("reciprocal",m`\dfrac1{3x}`,m`\dfrac13\log|x|`,m`$x<0$ とします。`,
 m`対数の真数を正にするには？`,m`$x<0$ では $(\log(-x))'=\frac{-1}{-x}=\frac1x$。$-x=|x|$ と書き、係数 $\frac13$ を残します。`,
 m`(\dfrac13\log|x|+C)'=\dfrac1{3x}`);
const differentFactor=iq("reverse-chain",m`x\sqrt{4+3x^2}`,m`\dfrac{(4+3x^2)^{\frac32}}9`,all,
 m`根号の中を微分すると、外の $x$ の何倍ですか。`,m`$u=4+3x^2$ なら $du=6x\,dx$。$x\,dx=\frac16\,du$ なので、$\frac16\int\sqrt u\,du=\frac16\cdot\frac23u^{\frac32}+C$ です。`,
 m`\left(\dfrac{(4+3x^2)^{\frac32}}9+C\right)'=\dfrac19\cdot\dfrac32\sqrt{4+3x^2}\cdot6x=x\sqrt{4+3x^2}`);
const variableDivisor=q("applicability",m`$x>0$ で $\dfrac{\sin(x^2)}{2x}$ は $\cos(x^2)$ の原始関数ですか。微分で確かめなさい。`,
 m`違います。分母の $2x$ も変化するので、余分な項が残ります。`,m`分母は定数として扱えますか。`,
 m`積の微分で $\left(\dfrac{\sin(x^2)}{2x}\right)'=\cos(x^2)-\dfrac{\sin(x^2)}{2x^2}$。例えば $x=1$ で第2項は $0$ ではありません。`);
const expandDifference=iq("expand",m`(e^x-2)^2`,m`\dfrac12e^{2x}-4e^x+4x`,all,
 m`平方を開いたときの真ん中の項は？`,m`$(e^x-2)^2=e^{2x}-4e^x+4$。項ごとに積分します。`,
 m`(\dfrac12e^{2x}-4e^x+4x+C)'=e^{2x}-4e^x+4=(e^x-2)^2`);
const angleSign=q("angle-sign",m`$\pi<\theta<\dfrac{3\pi}{2}$ で $\sqrt{\sin^2\theta}$ は？`,
 m`$-\sin\theta$。`,m`単位円の点はどの象限にありますか。`,
 m`第3象限では $\sin\theta<0$ なので、$\sqrt{\sin^2\theta}=|\sin\theta|=-\sin\theta$。`);
const squaredLogArgument:Q={
 ...iq("parts-log",m`x^2\log(x^2)`,m`\dfrac{x^3}3\log(x^2)-\dfrac{2x^3}9`,nonzero,
  m`どちらを微分すれば、残りの積分から対数が消えますか。`,
  m`$v=\dfrac{x^3}3$ より、$\dfrac{x^3}3\log(x^2)-\dfrac23\int x^2\,dx$。`,
  m`\left(\dfrac{x^3}3\log(x^2)-\dfrac{2x^3}9+C\right)'=x^2\log(x^2)+\dfrac{2x^2}3-\dfrac{2x^2}3=x^2\log(x^2)`),
 reason:m`部分積分で $u=\log(x^2)$、$v'=x^2$ とすると、$u'=\dfrac{2x}{x^2}=\dfrac2x$。残りの積分から対数が消えます。`
};
const partsDecision=askMethod(iq("parts-exp",m`(3x-1)e^{2x}`,m`\left(\dfrac{3x}2-\dfrac54\right)e^{2x}`,all,
 m`どちらの因子を微分すれば、残りの積分から一次式が消えますか。`,
 m`$u=3x-1$、$v'=e^{2x}$ なら $u'=3$、$v=\dfrac12 e^{2x}$。$\dfrac{3x-1}2e^{2x}-\dfrac32\int e^{2x}\,dx$ を計算します。`,
 m`\left\{\left(\dfrac{3x}2-\dfrac54\right)e^{2x}+C\right\}'=\left(\dfrac32+3x-\dfrac52\right)e^{2x}=(3x-1)e^{2x}`),
 m`$3x-1$ を微分すると定数になるので、部分積分で指数関数だけの積分にします。`);
export const math3IntegralCheckSelection=[
 ["antiderivative-constant","practice-3","review-1",samePrimitive],
 ["antiderivative-constant","practice-4","review-2"],
 ["power-integrals","practice-1","review-1"],["power-integrals","practice-4","review-2",negativeReciprocal],
 ["trig-basic-integrals","practice-3","review-1"],["trig-basic-integrals","practice-4","review-2"],
 ["exponential-integrals","practice-3","review-2"],
 ["linear-inner-integrals","practice-2","review-1"],
 ["reverse-chain-integrals","practice-1","review-1",differentFactor],["reverse-chain-integrals","practice-5","review-2",variableDivisor],
 ["log-derivative-integrals","practice-5","review-2"],
 ["algebra-before-integrals","practice-2","review-2"],
 ["algebra-before-integrals","practice-3","review-1",expandDifference],
 ["partial-fractions","practice-4","review-2"],
 ["trig-transform-integrals","practice-1","review-1"],["trig-transform-integrals","practice-3","review-2"],
 ["substitution-integrals","practice-5","review-1"],
 ["radical-substitution","practice-5","review-2"],
 ["trig-substitution","practice-1","review-1"],["trig-substitution","practice-5","review-2",angleSign],
 ["parts-introduction","practice-5","review-2"],
 ["parts-log-trig","practice-2","review-1"],["parts-log-trig","practice-4","review-2",squaredLogArgument],
 ["choose-integral","practice-7","review-4",partsDecision]
] as const;
const checkSlug="m3-indefinite-integrals-check";
const checkLessons=[...math3Chapter6Lessons];
const logPartsRepair=s("m3-parts-log-trig-parts-log","真数の微分を忘れない",
 m`対数を微分する側に選ぶと、残りの積分から対数が消えます。真数 $g(x)$ が正で微分可能なら、対数の導関数は真数の微分を真数で割ったものです。`,
 m`\{\log g(x)\}'=\frac{g'(x)}{g(x)}`,
 m`$x>0$ で $\int x\log(x^3)\,dx$ は？`,
 m`$(\log(x^3))'=\dfrac3x$ なので、部分積分で $\dfrac{x^2}2\log(x^3)-\dfrac32\int x\,dx$。答えは $\dfrac{x^2}2\log(x^3)-\dfrac{3x^2}4+C$。`);
const logPrompt=m`実数全体で $\frac{x}{x^2+2}$ の原始関数として、$\frac12\log(x^2+2)$ と $\frac12\log(1+\frac{x^2}2)$ の両方が使えますか。`;
const onInterval=m`$-\sqrt2<x<\sqrt2$ で考えます。`;
const logarithmSample=chapterTask("log-form",logPrompt,
 m`一つ目を微分します。二つ目との差が定数なら、微分の結果は同じです。`,
 m`$(\frac12\log(x^2+2))'=\frac12\cdot\frac{2x}{x^2+2}=\frac{x}{x^2+2}$ です。`,
 m`二つ目の真数は $\frac{x^2+2}{2}>0$。対数の性質から、二つ目は $\frac12\log(x^2+2)-\frac12\log 2$ です。`,
 m`差は定数 $\frac12\log 2$ なので、両方とも使えます。原始関数は $\frac12\log(x^2+2)+C$ とまとめられます。`);
const partsSample=chapterTask("parts-log",
 m`$\int x\log(x^2+2)\,dx$ を部分積分で求め、微分して確かめなさい。実数全体で考えます。`,
 m`$u=\log(x^2+2)$ を微分すると $u'=\frac{2x}{x^2+2}$。$v'=x$ とし、$u'v$ で分母が消えるように $v$ を選びます。`,
 {title:"",drawing:{kind:"primitive",task:1},
  text:m`$\frac{x^2}{2}$ に $1$ を足して $v=\frac{x^2+2}{2}$ とすれば、分母の $x^2+2$ と約分できます。傾きは変わらないので $v'=x$ のままです。`},
 m`$(uv)'=u'v+uv'$ と $u'v=x$ から、$\int uv'\,dx=uv-\int x\,dx$ です。`,
 m`答えは $\frac{x^2+2}{2}\log(x^2+2)-\frac{x^2}2+C$。微分すると $x\log(x^2+2)+x-x$ で元に戻ります。`);
const chapterGuides=[
 chapterTask("m3-log-derivative-integrals-log-form",
  m`$\int \frac{x}{x^2-2}\,dx$ を求め、微分して確かめなさい。`+onInterval,
  m`分母の微分は分子の何倍ですか。対数の中は正になっていますか。`,
  m`分母の微分は $2x$ です。この区間では $x^2-2<0$ なので、$\log|x^2-2|=\log(2-x^2)$ を使います。`,
  m`答えは $\frac12\log(2-x^2)+C$。微分すると $\frac{-x}{2-x^2}=\frac{x}{x^2-2}$ です。`),
 chapterTask("m3-parts-log-trig-parts-log",
  m`$x<1$ で $\int\log(1-x)\,dx$ を部分積分で求め、微分して確かめなさい。`,
  m`対数と $1$ の積と見ます。対数を微分したときの分母を見て、$1$ の原始関数を選びます。`,
  m`$1-x>0$ です。$u=\log(1-x)$ とすると $u'=\frac{-1}{1-x}$。`,
  {title:"",drawing:{kind:"primitive",task:-1},
   text:m`$v=x-1$ と選ぶと $v'=1$ のまま、$u'v=1$ になります。求める積分は $uv-\int 1\,dx$ です。`},
  m`答えは $(x-1)\log(1-x)-x+C$。微分すると $\log(1-x)+1-1$ です。`),
];
math3Chapter6Lessons.push({
 slug:checkSlug,title:"不定積分を確かめる",basicsTitle:"微分の形へ戻す",subject:"数学III",chapter:"不定積分",
 description:"求めた原始関数を微分すると、係数と符号を元の式に照らせます。",
 introduction:[m`式の形から最初の操作を選びます。積分定数と式が成り立つ区間を確認し、答案を微分して元へ戻るか確かめましょう。`],
 rule:m`係数・符号・絶対値・積分定数を確認します。別の形の答えでも、差が定数なら同じ区間の原始関数として認められます。`,
 examples:[example("違って見える二つの原始関数",logarithmSample),example("積分定数を利用する",partsSample)],
 guidedAfterExamples:true,supplements:checkLessons.flatMap(l=>l.supplements.map(item=>{
  const id=l.slug+"-"+item.id;
  return id===logPartsRepair.id?logPartsRepair:{...item,id};
 }))
});
["m3-power-integrals-ready-1-v1","m3-log-derivative-integrals-ready-1-v1"].forEach((id,i)=>{
 const source=math3Chapter6Exercises.find(e=>e.id===id)!;
 math3Chapter6Exercises.push({...source,id:checkSlug+"-ready-"+(i+1)+"-v1",lesson:checkSlug,
  family:source.lesson+"-"+source.family,repair:source.lesson+"-"+source.repair});
});
chapterGuides.forEach((item,i)=>{
 math3Chapter6Exercises.push(exercise(item,checkSlug,checkSlug+"-guided-"+(i+1)+"-v1","guided"));
});
math3IntegralCheckSelection.forEach(([slug,p,r,variant],i)=>{
 for(const [stage,key] of [["practice",p],["review",r]] as const){
  const source=math3Chapter6Exercises.find(e=>e.id==="m3-"+slug+"-"+key+"-v1")!;
  const id=checkSlug+"-"+stage+"-"+(i+1)+"-v1";
  const family=source.lesson+"-"+source.family;
  if(stage==="practice"&&variant){
   if(variant.family!==source.family)throw new Error("Integral practice family mismatch: "+id);
   math3Chapter6Exercises.push(exercise(variant,checkSlug,id,stage,family));
  }else math3Chapter6Exercises.push({...source,id,lesson:checkSlug,stage,family,repair:source.lesson+"-"+source.repair});
 }
});
