import type {AreaTask} from "../lib/area-gap";
import {shiftedLabels,type RotationTask,type ShiftedWasher} from "../lib/washer";
import type {StripPath} from "../lib/parametric-strip";
import {introductoryStrip,wideningStrip} from "./parametric-area";
import {type CalculusQuestion as Q,q,chapterTask,solutionSteps,problemContent,copyCalculation,withResult} from "./math3-worked";
import type {Lesson,Exercise,Example,Step} from "./lessons";
const m=String.raw;
const ex=(title:string,a:Q):Example=>({title,prompt:a.prompt,steps:[{title:"着目する",text:a.hint},...solutionSteps(a,"式を立てて確かめる")]});
type S=Lesson["supplements"][number];
const s=(id:string,title:string,text:string,tex:string,check:string,answer:string):S=>({id,title,text,tex,check,answer});
export const math3Chapter8Lessons:Lesson[]=[];
export const math3Chapter8Exercises:Exercise[]=[];
export const math3IntegralApplicationOrder=["signed-area","between-curves","area-splitting","horizontal-area","cross-section-volume","disk-volume","washer-volume","rotation-direction","graph-length","parametric-length","parametric-area","displacement-distance"].map(x=>"m3-"+x);
function add(slug:string,title:string,description:string,introduction:string[],rule:string,examples:Example[],supplements:S[],ready:Q[],guided:Q[],practice:Q[],review:Q[],prerequisite:string,operationAt?:Lesson["operationAt"]){
 const l:Lesson={slug:"m3-"+slug,title,description,basicsTitle:title,subject:"数学III",chapter:"積分の応用",introduction,rule,examples,supplements,operationAt,guidedAfterExamples:true,prerequisites:[{slug:prerequisite,label:"関連する基礎"}]};
 math3Chapter8Lessons.push(l);
 for(const [stage,items] of [["ready",ready],["guided",guided],["practice",practice],["review",review]] as const)items.forEach((a,i)=>math3Chapter8Exercises.push({id:l.slug+"-"+stage+"-"+(i+1)+"-v1",lesson:l.slug,stage,family:a.family,repair:a.family,kind:"paper",answerInSteps:true,...problemContent(a)}));
}
// During a lesson the second question may use the integral just found.
// In a separate review the worked calculation would reveal the setup.
// Share the givens and reserve one slot for the pair, keeping both skills.
function integralPair(givens:string,setup:Q,value:Q):[Q,Q]{
 const prompt=givens+setup.prompt;
 return [{...setup,prompt},{...value,prompt:givens+value.prompt,sameCalculation:prompt}];
}
add("signed-area","定積分と面積","軸の下では、軸から曲線までの距離を帯の高さにします。",[
 m`連続な $f$ と $a<b$ に対し、$y=f(x)$ と $x$ 軸の間の面積は $\int_a^b|f(x)|\,dx$。小さな縦の帯の高さは $|f(x)|$、幅は $dx$ です。`,
 m`軸の下では、帯の上端は $0$、下端は $f(x)$。高さは $0-f(x)$ なので、負の区間の面積は $-f(x)$ を積分します。`
],m`先に区間と符号を確認し、面積の各部分を正の量として足します。`,[
 ex("軸より下になるのはどちらか",chapterTask("area-setup",
  m`$0\le x\le3$ で、直線 $y=1-x$ と $x$ 軸の間の面積を積分で表しなさい。`,
  m`$1-x=0$ となる $x=1$ で上下が入れ替わります。右側では $x$ 軸が上です。`,
  m`左の高さは $1-x$。右では上から下を引くと $0-(1-x)=x-1$ です。`,
  m`どちらの高さも非負なので、面積は $S=\int_0^1(1-x)\,dx+\int_1^3(x-1)\,dx$ です。`)),
 ex("積分値の絶対値で面積を求められるか",chapterTask("area-value",
  m`$\int_0^3(1-x)\,dx$ と、$0\le x\le3$ での直線 $y=1-x$ と $x$ 軸の間の面積を求めなさい。積分値の絶対値は面積と同じですか。`,
  m`$x=1$ の左右にできる三角形の面積は $\frac12$ と $2$ です。符号を付けて足すとどうなりますか。`,
  m`右の三角形は軸の下です。定積分は $\frac12-2=-\frac32$、面積は $\frac12+2=\frac52$ です。`,
  m`積分してから絶対値を取ると $\frac32$ で、打ち消し合った分が戻りません。面積は $|1-x|$ を積分して求めます。`))
],[s("area-setup","高さは絶対値",m`指定区間で連続な $f$ の符号を調べ、$x$ 軸の下では $-f(x)$ を帯の高さにします。`,m`S=\int_a^b|f(x)|\,dx`,m`$0\le x\le4$ で $y=x-3$ と $x$ 軸の間の面積を積分の式で表しなさい。`,m`$x=3$ で上下が変わるので、$\int_0^3(3-x)\,dx+\int_3^4(x-3)\,dx$ です。`),
 s("area-value","正の面積を足す",m`帯の高さは軸と曲線の距離なので非負です。軸の下では $-f(x)$ を高さとして積分します。`,m`-\int_{-1}^0x\,dx+\int_0^1x\,dx=1`,m`$\int_{-1}^1x\,dx$ と、$-1\le x\le1$ で $y=x$ と $x$ 軸の間の面積は？`,m`定積分は負の部分と正の部分が打ち消し合い $0$。面積は両方を正に数え、$\frac12+\frac12=1$ です。`)],[
 withResult(q("area-setup",m`$[0,2]$ で $x-1=0$ となる $x$ は？`,m`$x=1$。`,m`$x$ から $1$ を引いて $0$ になるのはどこですか。`,m`$x-1=0$ を解くと $x=1$。`)),
 q("area-value",m`底辺 $1$、高さ $2$ の三角形の面積は？`,m`$1$。`,m`同じ底辺と高さの長方形と比べると？`,m`$\dfrac12\cdot1\cdot2=1$。`)
],[
 q("area-setup",m`$y=x-1$、$0\le x\le2$ と $x$ 軸の間の面積の積分を立てなさい。`,m`$-\int_0^1(x-1)\,dx+\int_1^2(x-1)\,dx$。`,
  m`直線が $x$ 軸を横切るのはどこですか。`,m`$x-1=0$ となる $x=1$ で分けます。軸の下では高さが $1-x$、上では $x-1$ です。`),
 withResult(q("area-value",m`$y=x-1$ の $[0,2]$ の定積分と $x$ 軸との面積は？`,m`定積分 $0$、面積 $1$。`,m`$x$ 軸との交点で分けると、左右の三角形の底辺と高さはそれぞれいくつですか。`,m`$x=1$ で分けると、底辺も高さも $1$ の三角形が二つできます。左は $x$ 軸の下なので、定積分は $-\frac12+\frac12=0$、面積は $\frac12+\frac12=1$ です。`))
],[
 q("area-setup",m`$y=x$、$-2\le x\le1$ と $x$ 軸の間の面積の式は？`,m`$-\int_{-2}^0x\,dx+\int_0^1x\,dx$。`,m`帯の高さは軸と直線の距離 $|x|$ です。`,m`$[-2,0]$ では高さ $-x$、$[0,1]$ では高さ $x$ を積分します。`),
 withResult(q("area-value",m`$y=-x$、$0\le x\le2$ と $x$ 軸の間の面積は？`,m`$2$。`,
  m`帯の上端と下端のどちらが $x$ 軸ですか。`,m`直線は軸の下なので、高さは $0-(-x)=x$。$S=\int_0^2x\,dx=\left[\dfrac{x^2}{2}\right]_0^2=2$。`)),
 q("area-setup",m`$y=\sin x$、$0\le x\le2\pi$ と $x$ 軸の間の面積の式は？`,m`$\int_0^\pi\sin x\,dx-\int_\pi^{2\pi}\sin x\,dx$。`,m`区間の後半では正弦が負です。`,m`$[0,\pi]$ の高さは $\sin x$、$[\pi,2\pi]$ の高さは $-\sin x$。それぞれを積分します。`),
 withResult(q("area-value",m`$y=\sin x$ の $[0,2\pi]$ の定積分と $x$ 軸との面積は？`,m`定積分 $0$、面積 $4$。`,
  m`軸より下の部分は、定積分と面積で符号をどう扱いますか。`,m`定積分は $2+(-2)=0$。面積は軸より下でも正に数えるので、$2+2=4$ です。`),
  {title:"",text:m`$x=\pi$ で符号が変わります。前半の積分は $[-\cos x]_0^\pi=2$、後半は $[-\cos x]_\pi^{2\pi}=-2$ です。`}),
 ...integralPair("",
  q("area-setup",m`$y=x^2-1$、$-1\le x\le1$ と $x$ 軸の間の面積の式は？`,m`$\int_{-1}^1(1-x^2)\,dx$。`,m`区間全体で曲線は $x$ 軸以下です。`,m`$x^2\le1$ より高さは $1-x^2$。`),
  withResult(q("area-value",m`$-1\le x\le1$ で、曲線 $y=x^2-1$ と $x$ 軸に囲まれる部分の面積を求めなさい。`,m`$\dfrac43$。`,
   m`区間の内側で、曲線と $x$ 軸のどちらが上ですか。帯の高さを考えます。`,m`$x^2-1\le0$ なので高さは $1-x^2$。左右対称なので、面積は $2\int_0^1(1-x^2)\,dx=2\left(1-\dfrac13\right)=\dfrac43$ です。`)))
],[
 q("area-setup",m`$y=2x-2$、$0\le x\le2$ と $x$ 軸の間の面積の式は？`,m`$-\int_0^1(2x-2)\,dx+\int_1^2(2x-2)\,dx$。`,
  m`直線が軸を横切る点と、その左右での符号を調べます。`,m`$2x-2=0$ より $x=1$ で分けます。左の高さは $2-2x$、右は $2x-2$ です。`),
 withResult(q("area-value",m`$y=x$、$[-2,1]$ の定積分と $x$ 軸との面積は？`,m`定積分 $-\dfrac32$、面積 $\dfrac52$。`,m`$x=0$ で分け、$x$ 軸より下の部分をどう数えるか比べます。`,m`二つの三角形の面積は左が $\frac{2\cdot2}2=2$、右が $\frac{1\cdot1}2=\frac12$。左は軸の下なので、定積分は $-2+\frac12=-\frac32$、面積は $2+\frac12=\frac52$ です。`))
],"m3-definite-meaning");

add("between-curves","二曲線の間の面積","同じ横座標で上の曲線から下の曲線を引くと、縦の帯の高さが出ます。",[
 m`縦に細く切った帯の高さは「上の関数−下の関数」です。連続な $f,g$ が $[a,b]$ で $f\ge g$ なら、面積は $\int_a^b(f-g)\,dx$。`,
 m`二曲線だけで囲まれた部分では、まず交点を求めて区間を決めます。$y=x$ と $y=x^2$ なら $x=x^2$ より $x=0,1$。$[0,1]$ では $x-x^2=x(1-x)\ge0$ です。`
],m`交点・区間・上下関係を確認してから、帯の高さを積分します。`,[
 ex("二つのグラフが軸の下にあるとき",chapterTask("between-setup",
  m`$y=x-1$ と $y=x^2-1$ で囲まれる部分の面積を積分で表しなさい。`,
  m`どちらも $x$ 軸の下にある部分でも、帯の高さは二つのグラフの間の距離です。`,
  m`$x-1=x^2-1$ より交点の横座標は $0,1$。その間では $(x-1)-(x^2-1)=x(1-x)\ge0$ なので、直線が上です。`,
  m`上から下を引くと共通の $-1$ が消え、$S=\int_0^1(x-x^2)\,dx$ です。`)),
 ex("同じだけずらすと面積は変わるか",chapterTask("between-value",
  m`$y=x-1$ と $y=x^2-1$ で囲まれる部分の面積を求めなさい。両方を上へ $1$ だけ動かすと、面積は変わりますか。`,
  m`交点の横座標は $0,1$。その間で、直線から放物線を引いた帯の高さは $x-x^2\ge0$ です。`,
  m`$S=\int_0^1(x-x^2)\,dx=\left[\frac{x^2}2-\frac{x^3}3\right]_0^1=\frac16$ です。`,
  m`上へ $1$ 動かすと $y=x$ と $y=x^2$ です。交点の横座標も帯の高さも変わらず、面積は $\frac16$ のままです。`))
],[s("between-setup","交点と上下関係",m`交点を求め、間の区間で差の符号を調べます。連続な二関数の上側から下側を引きます。`,m`S=\int_a^b(f-g)\,dx\quad(f\ge g)`,m`$y=3x$ と $y=x^2$ で囲まれる面積を積分の式で表しなさい。`,m`$3x=x^2$ より交点の $x$ 座標は $0,3$。間では $3x-x^2=x(3-x)>0$ なので $\int_0^3(3x-x^2)\,dx$ です。`),
 s("between-value","差を一つの積分にする",m`上下を確認した後、差を項ごとに積分し、両端の値を引きます。`,m`S=\int_0^3(3x-x^2)\,dx`,m`$y=3x$ と $y=x^2$ で囲まれる面積は？`,m`交点の間 $0<x<3$ で $3x>x^2$。面積は $\left[\frac{3x^2}{2}-\frac{x^3}{3}\right]_0^3=\frac92$ です。`)],[
 q("between-setup",m`$x=x^2$ の解をすべて求めなさい。`,m`$x=0,1$。`,m`積が $0$ なら、少なくとも一方の因数が $0$ です。`,m`$x(x-1)=0$ より $x=0$ または $x-1=0$。`),
 q("between-value",m`$\dfrac12-\dfrac13$ は？`,m`$\dfrac16$。`,m`分母をそろえます。`,m`$\dfrac36-\dfrac26=\dfrac16$。`)
],[
 ...integralPair(m`$y=2x$ と $y=x^2$ で囲まれた`,
  q("between-setup","面積の式は？",m`$\int_0^2(2x-x^2)\,dx$。`,m`交点は $x^2=2x$ から求めます。`,m`$x=0,2$、その間で $x(2-x)\ge0$。`),
  withResult(q("between-value","面積は？",m`$\dfrac43$。`,
   m`直線と放物線の差を因数分解すると、交点と上下が分かります。`,m`$2x=x^2$ より $x=0,2$ で交わります。間の高さは $2x-x^2=x(2-x)$ です。$\int_0^2(2x-x^2)\,dx=\left[x^2-\dfrac{x^3}{3}\right]_0^2=\dfrac43$。`)))
],[
 ...integralPair(m`$y=1$ と $y=x^2$ で囲まれた`,
  q("between-setup","面積の式は？",m`$\int_{-1}^1(1-x^2)\,dx$。`,m`囲まれる区間の両端は、二曲線が交わる $x^2=1$ の解です。`,m`$x^2=1$ より $x=\pm1$。間では $1\ge x^2$。`),
  withResult(q("between-value","面積は？",m`$\dfrac43$。`,
   m`左右が対称なら、片側だけ積分して面積を $2$ 倍できます。`,m`$x=\pm1$ で交わります。間の高さ $1-x^2$ は偶関数なので、面積は $2\int_0^1(1-x^2)\,dx=2\left(1-\dfrac13\right)=\dfrac43$ です。`))),
 ...integralPair(m`$y=\sqrt x$ と $y=x$ で囲まれた`,
  q("between-setup","面積の式は？",m`$\int_0^1(\sqrt x-x)\,dx$。`,m`$x\ge0$ で交点と大小を調べます。`,m`$\sqrt x=x$ は $x=0,1$。$0\le x\le1$ では $\sqrt x\ge x$。`),
  withResult(q("between-value","面積は？",m`$\dfrac16$。`,
   m`交点の間でどちらが上ですか。根号はべきに直せます。`,m`$\sqrt{x}=x^{\frac12}$ なので、面積は $\int_0^1(\sqrt{x}-x)\,dx=\left[\dfrac23x^{\frac32}-\dfrac{x^2}2\right]_0^1=\dfrac16$ です。`),
   {title:"",text:m`$x\ge0$ で $\sqrt x=x$ を解くと $x=0,1$。間では $\sqrt x\ge x$ なので、高さは $\sqrt x-x$ です。`})),
 ...integralPair("",
  q("between-setup",m`$y=x+1$、$y=x$ と $x=0,2$ に囲まれた面積の式は？`,m`$\int_0^2((x+1)-x)\,dx$。`,m`同じ $x$ で、上と下の高さはそれぞれいくつですか。`,m`縦の長さは上から下を引いて $(x+1)-x$。これを $x=0$ から $2$ まで積分します。`),
  q("between-value",m`$y=x+1$、$y=x$、$x=0,2$ に囲まれた面積は？`,m`$2$。`,m`同じ $x$ で上端から下端を引きます。`,m`縦の長さは $(x+1)-x=1$ なので、面積は $\int_0^2 1\,dx=2$。`))
],[
 ...integralPair(m`$y=4$ と $y=x^2$ で囲まれた`,
  q("between-setup","面積の式は？",m`$\int_{-2}^2(4-x^2)\,dx$。`,m`囲まれる区間の両端を求めるため、$x^2=4$ を解きます。`,m`$x=\pm2$、間では $4-x^2\ge0$。`),
  withResult(q("between-value","面積は？",m`$\dfrac{32}{3}$。`,
   m`対称性で半分を二倍します。`,m`$x=\pm2$ で交わります。間の高さ $4-x^2$ は偶関数です。右半分の面積を $2$ 倍すると、$2\int_0^2(4-x^2)\,dx=2\left(8-\dfrac83\right)=\dfrac{32}{3}$。`)))
],"m3-signed-area");

// A single interval and pair of curves serve both the setup and value
// questions. The upper curve changes only at a crossing inside the interval.
function showHeights(task:AreaTask,reason:string,item:Q):Q{
 return withResult(item,{title:"",text:reason,drawing:{kind:"gap",task,keepWithText:true}});
}
const leftAndRight:AreaTask={first:[0,1,0],second:[1,0,0],interval:[-1,1]};
const oneCrossing:AreaTask={first:[1,0,0],second:[0,0,1],interval:[0,2]};
const endpointOnly:AreaTask={first:[0,3,0],second:[1,0,0],interval:[3,4]};
const oppositeLines:AreaTask={first:[0,1,0],second:[0,-1,0],interval:[-1,2]};
const twoCrossings:AreaTask={first:[0,1,0],second:[1,0,0],interval:[-1,2]};
add("area-splitting","上下が変わる面積","上下が入れ替わる交点で、帯の高さを表す引き算の順が変わります。",[
 m`$a<b$ とし、連続な二曲線 $y=f(x),\ y=g(x)$ を考えます。$[a,b]$ での面積は $\int_a^b|f-g|\,dx$。交点を見つけたら、その前後で上下が変わるか調べます。`,
 m`$y=x$ と $y=x^2$ を $[0,2]$ で考えると、$[0,1]$ では直線が上、$[1,2]$ では放物線が上です。帯の高さが $x-x^2$ から $x^2-x$ に変わるため、二つの積分の和で求めます。`
],m`指定端点と区間内の交点を順に並べ、区間ごとに「上−下」を書き直します。`,[
 ex("交点の先も含める",chapterTask("split-setup",m`$y=x$ と $y=x^2$ の間の $0\le x\le2$ の面積の式は？`,
  m`$x-x^2=x(1-x)$ が $0$ になるのは $x=0,1$。このうち、指定区間の途中にあるのは $1$ です。`,
  m`$0<x<1$ では $x-x^2>0$ なので直線が上です。$1<x\le2$ では差が負になり、放物線が上です。`,
  {title:"",text:m`交点で引く順を替え、右端の $2$ まで足します。`,tex:m`\begin{aligned}S={}&\int_0^1(x-x^2)\,dx\\&+\int_1^2(x^2-x)\,dx\end{aligned}`})),
 ex("高さが入れ替わるとき",chapterTask("split-value",m`$y=1-x^2$ と $y=x^2-1$ の間の $-1\le x\le2$ での面積を求めなさい。`,
  m`$1-x^2$ から $x^2-1$ を引くと $2(1-x^2)$。$x=1$ の前後で符号が変わります。`,
  {title:"",text:m`縦の帯は $x=1$ でいったん消えます。右では $y=x^2-1$ が上なので、帯の高さは $2(x^2-1)$ です。`,drawing:{"kind": "area-bands", "task": {"mode": "cross"}, "workingTex": ""}},
  {title:"",text:m`左の部分では、$1-x^2$ が上です。`,tex:m`\begin{aligned}&\int_{-1}^1 2(1-x^2)\,dx\\&=2\left[x-\frac{x^3}3\right]_{-1}^1=\frac83\end{aligned}`},
  {title:"",text:m`右の面積も求めて足します。`,tex:m`\begin{aligned}&\int_1^2 2(x^2-1)\,dx\\&=2\left[\frac{x^3}3-x\right]_1^2=\frac83\\&S=\frac83+\frac83=\frac{16}3\end{aligned}`}))
],[s("split-setup","指定区間内の符号",m`帯の高さは $|f-g|$ です。差の符号が変わる点で指定区間を分け、それぞれ「上−下」を積分します。`,m`S=\int_a^b|f-g|\,dx`,m`$0\le x\le3$ で $y=2x$ と $y=x^2$ の間の面積を積分の式で表しなさい。`,m`$2x-x^2=x(2-x)$ は $x=2$ で符号が変わります。$\int_0^2(2x-x^2)\,dx+\int_2^3(x^2-2x)\,dx$ です。`),
 s("split-value","部分ごとの面積を合計",m`差が $0$ になる点で上下が入れ替わるか調べます。それぞれの区間で上から下を引いて積分し、面積を足します。`,m`2x-x^2=x(2-x)`,m`$0\le x\le3$ で $y=2x$ と $y=x^2$ の間の面積は？`,m`$x=2$ で上下が入れ替わります。$[0,2]$ では $\left[x^2-\frac{x^3}3\right]_0^2=\frac43$、$[2,3]$ では $\left[\frac{x^3}3-x^2\right]_2^3=\frac43$。合計は $\frac83$ です。`)],[
 q("split-setup",m`$x-x^2$ は $1<x\le2$ で正ですか、負ですか。`,m`負。`,m`$x(1-x)$ と見ます。`,m`$x>0$、$1-x<0$ です。`),
 q("split-value",m`$\dfrac16+\dfrac56$ は？`,m`$1$。`,m`分母が同じとき、足すのはどの部分ですか。`,m`$\dfrac66=1$。`)
],[
 ...integralPair(m`$y=x$、$y=x^2$ の間の $[-1,1]$ の`,
  showHeights(leftAndRight,m`$x-x^2=x(1-x)$ は $x=0$ で符号が変わります。`,
   q("split-setup","面積の式は？",m`$\int_{-1}^0(x^2-x)\,dx+\int_0^1(x-x^2)\,dx$。`,
    m`負の $x$ を一つ選び、$x$ と $x^2$ を比べます。`,m`上から下を引き、区間ごとに積分します。$\int_{-1}^0(x^2-x)\,dx+\int_0^1(x-x^2)\,dx$。`)),
  showHeights(leftAndRight,m`$x=0$ の左は放物線、右は直線が上です。`,
   q("split-value","面積は？",m`$1$。`,
    m`差 $x-x^2$ の符号が変わるのは、区間のどこですか。`,m`$\int_{-1}^0(x^2-x)\,dx=\dfrac56$、$\int_0^1(x-x^2)\,dx=\dfrac16$。合計は $\dfrac56+\dfrac16=1$ です。`)))
],[
 ...integralPair(m`$y=x^2$、$y=1$ の間の $[0,2]$ の`,
  showHeights(oneCrossing,m`$x^2=1$ の解で区間内にあるのは $x=1$ です。`,
   q("split-setup","面積の式は？",m`$\int_0^1(1-x^2)\,dx+\int_1^2(x^2-1)\,dx$。`,
    m`交点のうち、区間の内側にあるのはどちらですか。`,m`上から下を引き、区間ごとに積分します。$\int_0^1(1-x^2)\,dx+\int_1^2(x^2-1)\,dx$。`)),
  showHeights(oneCrossing,m`$x=1$ で直線と放物線の上下が入れ替わります。`,
   q("split-value","面積は？",m`$2$。`,
    m`$x^2=1$ の解のうち、指定区間にあるのはどちらですか。`,m`$\int_0^1(1-x^2)\,dx=\dfrac23$、$\int_1^2(x^2-1)\,dx=\dfrac43$。合計は $\dfrac23+\dfrac43=2$ です。`))),
 ...integralPair(m`$3\le x\le4$ で、$y=3x$ と $y=x^2$ の間の`,
  showHeights(endpointOnly,m`$x(x-3)\ge0$。途中で上下は変わりません。`,
   q("split-setup","面積を積分で表しなさい。",m`$\int_3^4(x^2-3x)\,dx$。`,
    m`指定された区間の途中で上下が入れ替わるか、差の符号を調べます。`,m`区間を分けずに高さを積分します。$\int_3^4(x^2-3x)\,dx$。`)),
  showHeights(endpointOnly,m`$x(x-3)\ge0$ なので、放物線が上です。`,
   q("split-value","面積を求めなさい。",m`$\dfrac{11}{6}$。`,
    m`区間内で上のグラフから下のグラフを引きます。`,m`高さ $x^2-3x$ を積分して、$\left[\dfrac{x^3}3-\dfrac{3x^2}2\right]_3^4=-\dfrac83-\left(-\dfrac92\right)=\dfrac{11}6$ です。`))),
 ...integralPair(m`$y=x$、$y=-x$ の間の $[-1,2]$ の`,
  showHeights(oppositeLines,m`$x=0$ の左で $-x\ge x$、右で $x\ge -x$ です。`,
   q("split-setup","面積の式は？",m`$\int_{-1}^0(-2x)\,dx+\int_0^2 2x\,dx$。`,
    m`左右で $x$ と $-x$ の大小を比べます。`,m`上から下を引き、区間ごとに積分します。$\int_{-1}^0(-2x)\,dx+\int_0^2 2x\,dx$。`)),
  showHeights(oppositeLines,m`$x=0$ で高さが $-2x$ から $2x$ に変わります。`,
   q("split-value","面積は？",m`$5$。`,
    m`直線が交わる前後で、上にあるのはどちらですか。`,m`$\int_{-1}^0(-2x)\,dx=1$、$\int_0^2 2x\,dx=4$。合計は $1+4=5$ です。`)))
],[
 ...integralPair(m`$y=x$、$y=x^2$ の間の $[-1,2]$ の`,
  showHeights(twoCrossings,m`$x-x^2=x(1-x)$ なので、中央だけ直線が上です。`,
   q("split-setup","面積の式は？",m`$\int_{-1}^0(x^2-x)\,dx+\int_0^1(x-x^2)\,dx+\int_1^2(x^2-x)\,dx$。`,
    m`区間内の二交点を順に並べます。`,m`上から下を引き、区間ごとに積分します。$\int_{-1}^0(x^2-x)\,dx+\int_0^1(x-x^2)\,dx+\int_1^2(x^2-x)\,dx$。`)),
  showHeights(twoCrossings,m`差 $x(1-x)$ は $x=0,1$ で符号が変わります。`,
   q("split-value","面積は？",m`$\dfrac{11}{6}$。`,
    m`差 $x-x^2$ を因数分解し、区間の中で符号が変わる点を探します。`,m`左から $\int_{-1}^0(x^2-x)\,dx=\dfrac56$、$\int_0^1(x-x^2)\,dx=\dfrac16$、$\int_1^2(x^2-x)\,dx=\dfrac56$。合計は $\dfrac56+\dfrac16+\dfrac56=\dfrac{11}6$ です。`)))
],"m3-between-curves");

add("horizontal-area","横に切る面積","横の帯の長さは、同じ高さでの右端と左端の座標の差です。",[
 m`同じ高さ $y$ で、左右の端の $x$ 座標を比べます。帯の長さは「右端の座標−左端の座標」です。`,
 m`$c\le y\le d$ で連続な $p,q$ が $p\ge q$ なら、面積は $\int_c^d(p(y)-q(y))\,dy$。両端も $y$ の値にそろえます。`
],m`積分方向を決めたら、帯の長さ・微小量・上下端を同じ変数で表します。`,[
 ex("交点のどの座標を使うか",chapterTask("horizontal-setup",
  m`$x=y^2$ と $x=2-y$ で囲まれる部分の面積を、$y$ の積分で表しなさい。積分の両端は $1,4$ ですか。`,
  m`横の帯を下から上に動かします。両端に必要なのは、交点の高さです。`,
  m`$y^2=2-y$ より $(y+2)(y-1)=0$。交点は $(4,-2)$ と $(1,1)$ なので、使うのは $y=-2,1$ です。`,
  m`その間では $(2-y)-y^2=(1-y)(y+2)\ge0$。直線が右なので、$S=\int_{-2}^1(2-y-y^2)\,dy$ です。`)),
 ex("右端はどちらか",chapterTask("horizontal-value",m`$x=2-3y^2$ と $x=-1$ で囲まれた部分の面積を求めなさい。`,
  m`$2-3y^2=-1$ より $y^2=1$。交点の高さは $-1$ と $1$ です。`,
  {title:"",text:m`$-1<y<1$ なら $2-3y^2>-1$。放物線が右で、直線が左です。`,drawing:{"kind": "area-bands", "task": {"mode": "side"}, "workingTex": ""}},
  {title:"",text:m`左端の座標は $-1$。横幅は $(2-3y^2)-(-1)=3-3y^2$ です。`,tex:m`S=\int_{-1}^1 (3-3y^2)\,dy`},
  {title:"",text:m`高さ $0$ の上下で横幅が同じです。上半分の面積を $2$ 倍します。`,tex:m`S=2\left[3y-y^3\right]_0^1=4`}))
],[s("horizontal-setup","右−左と縦の範囲",m`横の帯を使うなら、連続な曲線の左右関係を縦の区間全体で調べます。`,m`S=\int_c^d(x_{\mathrm{right}}-x_{\mathrm{left}})\,dy`,m`$x=3y$ と $x=y^2$ で囲まれる面積を $y$ で積分する式で表しなさい。`,m`$y=0,3$ で交わります。間では $3y>y^2$ なので、右から左を引いて $\int_0^3(3y-y^2)\,dy$ です。`),
 s("horizontal-value","変数をそろえて計算",m`原始関数も代入する端も、すべて縦の変数でそろえます。`,m`S=\int_0^3(3y-y^2)\,dy`,m`$x=3y$ と $x=y^2$ で囲まれる面積は？`,m`交点の間 $0<y<3$ では右が $3y$、左が $y^2$ です。面積は $\left[\frac{3y^2}{2}-\frac{y^3}3\right]_0^3=\frac92$ です。`)],[
 q("horizontal-setup",m`横の帯の右端が $x=3$、左端が $x=1$。長さは？`,m`$2$。`,m`数直線で左端から右端まで何目盛り進みますか。`,m`$3-1=2$。`),
 q("horizontal-value",m`$\int_0^1y\,dy$ は？`,m`$\dfrac12$。`,m`$y$ の原始関数は $\dfrac{y^2}{2}$ です。`,m`$\left[\dfrac{y^2}{2}\right]_0^1=\dfrac12$。`)
],[
 ...integralPair(m`$x=y$ と $x=y^2$ で囲まれた`,
  q("horizontal-setup","面積の式は？",m`$\int_0^1(y-y^2)\,dy$。`,m`交点と左右を $y$ で調べます。`,m`$y=0,1$、間では $y\ge y^2$。`),
  withResult(q("horizontal-value","面積は？",m`$\dfrac16$。`,
   m`$y=y^2$ を解き、交点の間で右にあるのはどちらかを調べます。`,m`$0\le y\le1$ では $y\ge y^2$。横幅を積分すると $\int_0^1(y-y^2)\,dy=\left[\dfrac{y^2}{2}-\dfrac{y^3}{3}\right]_0^1=\dfrac16$ です。`)))
],[
 ...integralPair(m`$x=2y$ と $x=y^2$ で囲まれた`,
  q("horizontal-setup","面積の式は？",m`$\int_0^2(2y-y^2)\,dy$。`,m`交点の縦座標が積分の端です。`,m`$y(y-2)=0$、間では $2y-y^2\ge0$。`),
  withResult(q("horizontal-value","面積は？",m`$\dfrac43$。`,
   m`$2y-y^2$ を因数分解すると、交点と左右が分かります。`,m`$y=0,2$ で交わります。間は直線が右なので、面積は $\int_0^2(2y-y^2)\,dy=\left[y^2-\dfrac{y^3}3\right]_0^2=\dfrac43$ です。`))),
 ...integralPair("",
  q("horizontal-setup",m`$x=1$、$x=y^2$ で囲まれた面積の式は？`,m`$\int_{-1}^1(1-y^2)\,dy$。`,m`囲まれる縦の範囲は、交点の条件 $y^2=1$ で決まります。`,m`$y=\pm1$。間では直線が右です。`),
  withResult(q("horizontal-value",m`$x=1$ と $x=y^2$ で囲まれた面積は？`,m`$\dfrac43$。`,
   m`$1-y^2$ は偶関数なので、上下で同じ面積になります。`,m`$y=\pm1$ で交わります。間の横幅 $1-y^2$ は偶関数なので、面積は $2\int_0^1(1-y^2)\,dy=2\left(1-\dfrac13\right)=\dfrac43$ です。`))),
 ...integralPair(m`$x=y+2$ と $x=y$ の間の $0\le y\le1$ の`,
  q("horizontal-setup","面積の式は？",m`$\int_0^1((y+2)-y)\,dy$。`,m`同じ高さ $y$ で、右と左の端はどこですか。`,m`横の長さは右から左を引いて $(y+2)-y$。これを $y=0$ から $1$ まで積分します。`),
  q("horizontal-value","面積は？",m`$2$。`,m`同じ高さで、右端から左端を引きます。`,m`横の長さは $(y+2)-y=2$ なので、面積は $\int_0^1 2\,dy=2$。`))
],[
 ...integralPair(m`$x=4$ と $x=y^2$ で囲まれた`,
  q("horizontal-setup","面積の式は？",m`$\int_{-2}^2(4-y^2)\,dy$。`,m`交点の縦座標を求めます。`,m`$y=\pm2$、右の座標は $4$。`),
  withResult(q("horizontal-value","面積は？",m`$\dfrac{32}{3}$。`,
   m`交点の間で横幅を求めます。上下は対称ですか。`,m`$y=\pm2$ で交わります。間の横幅は $4-y^2$ で、上下対称です。面積は $2\int_0^2(4-y^2)\,dy=2\left(8-\dfrac83\right)=\dfrac{32}3$ です。`)))
],"m3-area-splitting");

add("cross-section-volume","断面積から体積へ","薄い一片の体積は、断面積と厚さの積で近似できます。",[
 m`位置 $x$ で $x$ 軸に垂直に切った断面積が $A(x)$ なら、薄い一片の体積はおよそ $A(x)\Delta x$。$A$ が $[a,b]$ で連続なら、細かく分けた和の極限は $V=\int_a^b A(x)\,dx$ です。`,
 m`断面が一辺 $x$ の正方形なら $A(x)=x^2$。体積の式の $A(x)$ に、この正方形の面積を入れます。断面積に厚みを掛けるので、面積の単位と長さの単位の積が体積の単位になります。`
],m`位置・断面の形・断面積・厚みを順に確認します。`,[
 ex("一方が伸び、他方が縮む断面",chapterTask("section-setup",
  m`$0<x<1$ で、$x$ 軸に垂直な断面が、辺の長さ $x$ と $1-x$ の長方形です。$x=0$ から $1$ までの体積を積分で表しなさい。`,
  m`同じ位置で測った二辺を掛けます。$x$ が増えると、もう一辺はどのように変わりますか。`,
  m`一辺が伸びるほど他方は縮み、断面積は $A(x)=x(1-x)$。たとえば $x=\frac23$ では $\frac23\cdot\frac13=\frac29$ です。`,
  m`断面に垂直な厚さは $dx$。断面積を積分すると $V=\int_0^1 x(1-x)\,dx$ です。`)),
 ex("中央の断面積だけでは決まらない",chapterTask("section-value",
  m`$0<x<1$ で、$x$ 軸に垂直な断面が、辺の長さ $x$ と $1-x$ の長方形です。$x=0$ から $1$ までの体積を求めなさい。`,
  m`中央では断面は一辺 $\frac12$ の正方形ですが、端に近づくと細くなります。中央の断面積を全体に使うと体積を大きく見積もります。`,
  m`位置ごとの断面積は $x(1-x)=x-x^2$ なので、$V=\int_0^1(x-x^2)\,dx$ です。`,
  m`両端の値を引くと $V=\left[\frac{x^2}{2}-\frac{x^3}{3}\right]_0^1=\frac12-\frac13=\frac16$ です。`))
],[s("section-setup","断面積を先に求める",m`連続に変わる断面積を、切る方向の位置で表します。薄片は断面積×厚みです。`,m`V=\int_a^bA(x)\,dx`,m`位置 $x>0$ で $x$ 軸に垂直な断面が一辺 $3x$ の正方形なら、断面積 $A(x)$ は？`,m`一辺を二乗して $A(x)=(3x)^2=9x^2$ です。`),
 s("section-value","面積を長さ方向に積分",m`断面積を求めた後、立体が存在する区間全体で積分します。`,m`V=\int_a^b A(x)\,dx`,m`$0\le x\le2$ で $x$ 軸に垂直な断面の面積が $A(x)=3x$ です。体積は？`,m`断面積をそのまま積分し、$\int_0^2 3x\,dx=\left[\frac32 x^2\right]_0^2=6$ です。`)],[
 q("section-setup",m`一辺が $2$ の正方形の面積は？`,m`$4$。`,m`縦と横の長さはそれぞれいくつですか。`,m`$2^2=4$。`),
 q("section-value",m`断面積が一定 $3$、厚さが $2$ の柱体の体積は？`,m`$6$。`,m`厚さ $1$ の部分を何枚重ねますか。`,m`$3\cdot2=6$。`)
],[
 ...integralPair(m`$0\le x\le1$ で、$x$ 軸に垂直な断面が一辺 $2x$ の正方形。`,
  q("section-setup","体積の式は？",m`$\int_0^1 4x^2\,dx$。`,m`一辺全体を二乗します。`,m`$A(x)=(2x)^2=4x^2$。`),
  withResult(q("section-value","体積は？",m`$\dfrac43$。`,
   m`断面の一辺を二乗してから積分します。`,m`正方形の面積は $(2x)^2=4x^2$。体積は $\int_0^1 4x^2\,dx=4\left[\dfrac{x^3}3\right]_0^1=\dfrac43$ です。`)))
],[
 q("section-setup",m`$0\le x\le1$ で、$x$ 軸に垂直な断面が底辺 $x$、高さ $2x$ の三角形。体積の式は？`,m`$\int_0^1x^2\,dx$。`,m`三角形の面積を使います。`,m`$A=\dfrac12x\cdot2x=x^2$。`),
 q("section-value",m`$0\le x\le2$ で、$x$ 軸に垂直な断面の面積が $A(x)=2x$。体積は？`,m`$4$。`,m`薄片の体積は $A(x)\,dx$。ここでは $A(x)=2x$ です。`,m`$V=\int_0^2 2x\,dx=[x^2]_0^2=4$。`),
 ...integralPair(m`$0\le x\le1$ で、$x$ 軸に垂直な断面`,
  q("section-setup",m`が縦 $1$、横 $x+1$ の長方形。体積の式は？`,m`$\int_0^1(x+1)\,dx$。`,m`縦と横を掛けて断面積を作ります。`,m`$A=1(x+1)=x+1$。`),
  withResult(q("section-value",m`の面積が $x+1$。体積は？`,m`$\dfrac32$。`,
   m`各項を積分します。`,m`断面積 $x+1$ に厚み $dx$ を掛けて足します。$\int_0^1(x+1)\,dx=\left[\dfrac{x^2}2+x\right]_0^1=\dfrac32$ です。`))),
 withResult(q("section-setup",m`断面積 $A(x)$ の単位は平方センチメートル、$x$ の単位はセンチメートルです。$a<b$ のとき、$\int_a^b A(x)\,dx$ の単位とその理由は？`,m`立方センチメートル。面積に厚みの長さを掛けて足すから。`,
  m`薄片の体積の単位を考えます。`,m`断面積に厚さを掛けた $A(x)\,dx$ の単位は $\mathrm{cm}^2\cdot\mathrm{cm}=\mathrm{cm}^3$。足しても単位は立方センチメートルです。`)),
 withResult(q("section-value",m`$0\le x\le2$ で、$x$ 軸に垂直な断面が一辺 $x$ の正方形。体積は？`,m`$\dfrac83$。`,
  m`正方形の面積を、どの範囲で積分しますか。`,m`断面積は一辺 $x$ の二乗です。体積は $\int_0^2x^2\,dx=\left[\dfrac{x^3}{3}\right]_0^2=\dfrac83$。`))
],[
 ...integralPair(m`$0\le x\le1$ で、$x$ 軸に垂直な断面が一辺 $1+x$ の正方形。`,
  q("section-setup","体積の式は？",m`$\int_0^1(1+x)^2\,dx$。`,m`和全体が一辺です。`,m`$A=(1+x)^2$。その面積に厚み $dx$ を掛けます。`),
  withResult(q("section-value","体積は？",m`$\dfrac73$。`,
   m`一辺全体を二乗した式を積分します。`,m`断面積は $(1+x)^2=1+2x+x^2$。体積は $\int_0^1(1+2x+x^2)\,dx=1+1+\dfrac13=\dfrac73$。`)))
],"m3-riemann-sums");

function rotationExample(task:RotationTask,title:string,item:Q):Example{
 const first:Step={title:"着目する",text:item.hint,drawing:{kind:"rotation-slice",task}};
 return {title,prompt:item.prompt,steps:[first,...solutionSteps(item)]};
}
add("disk-volume","回転体と円板の断面","軸から曲線までの線分を一周させると、断面の円板ができます。",[
 m`$0\le y\le f(x)$、$a\le x\le b$ の領域を $x$ 軸のまわりに回すと、$x$ 軸に垂直な断面は半径 $f(x)$ の円です。連続な $f\ge0$ に対し $A(x)=\pi f(x)^2$、$V=\pi\int_a^bf(x)^2\,dx$。`,
 m`$f(x)=\sqrt x$ なら、円の面積 $A=\pi r^2$ の半径 $r$ に $\sqrt x$ を入れ、$A(x)=\pi(\sqrt x)^2=\pi x$。この断面積に厚み $dx$ を掛けて積み重ねます。`
],m`回転軸から境界までの距離が半径です。その半径で円の面積を求めます。`,[
 rotationExample("disk","右へ行くほど小さくなる円板",chapterTask("disk-setup",
  m`$0\le x\le1$、$0\le y\le\sqrt{1-x}$ の領域を $x$ 軸のまわりに回します。体積を積分で表しなさい。`,
  m`縦に切ると、下端は回転軸の上です。上端が描く円の半径は、軸から曲線までの距離 $\sqrt{1-x}$ です。`,
  m`右へ行くほど半径は小さくなります。断面積は $A(x)=\pi(\sqrt{1-x})^2=\pi(1-x)$ です。`,
  m`円板の厚さは $dx$ なので、$V=\int_0^1\pi(1-x)\,dx$ です。`)),
 ex("左右を反転すると体積は変わるか",chapterTask("disk-value",
  m`$0\le x\le1$、$0\le y\le\sqrt{1-x}$ の領域を $x$ 軸のまわりに回した体積を求めなさい。上端を $y=\sqrt x$ とした場合と比べなさい。`,
  m`半径が $\sqrt{1-x}$ なら、断面積は $\pi(1-x)$。例えば $x=\frac34$ では $\frac\pi4$ です。`,
  m`$V=\pi\int_0^1(1-x)\,dx=\pi\left[x-\frac{x^2}2\right]_0^1=\frac\pi2$ です。`,
  m`上端が $y=\sqrt x$ なら $V=\pi\int_0^1x\,dx=\frac\pi2$。同じ大きさの円板が逆順に並ぶので体積は同じです。`))
],[s("disk-setup","半径を二乗する",m`軸から非負の高さまでを回す円板では、半径の二乗に円周率を掛けたものが断面積です。`,m`A=\pi r^2`,m`$0\le x\le1$、$0\le y\le3x$ の領域を $x$ 軸のまわりに回した立体の体積を積分で表しなさい。`,m`半径は $x$ 軸からの距離 $3x$、厚みは $dx$ なので、$V=\pi\int_0^1(3x)^2\,dx$ です。`),
 s("disk-value","円の面積を積分する",m`半径 $r(x)$ が連続で非負なら、円板の面積を厚みの方向に積分します。`,m`V=\pi\int_a^b r(x)^2\,dx`,m`$0\le x\le1$、$0\le y\le3x$ の領域を $x$ 軸のまわりに回した立体の体積は？`,m`半径は $3x$。$V=\pi\int_0^1(3x)^2\,dx=\pi[3x^3]_0^1=3\pi$ です。`)],[
 q("disk-setup",m`半径 $r$ の円の面積は？`,m`$\pi r^2$。`,m`半径を $2$ 倍にすると、面積は何倍になりますか。`,m`$A=\pi\cdot r\cdot r=\pi r^2$。`),
 q("disk-value",m`$(\sqrt x)^2$ は $x\ge0$ で何になりますか。`,m`$x$。`,m`$\sqrt x$ は、二乗すると何になる数ですか。`,m`非負の平方根を二乗すると元に戻ります。`)
],[
 ...integralPair(m`$0\le x\le1$、$0\le y\le x$ の $x$ 軸回転の`,
  q("disk-setup","体積の式は？",m`$\pi\int_0^1x^2\,dx$。`,m`縦の線分を $x$ 軸のまわりに回すと、円の半径になるのはどの長さですか。`,m`縦の線分の長さは $x-0=x$ です。断面は半径 $x$ の円なので、断面積 $\pi x^2$ を $x$ で積分します。`),
  withResult(q("disk-value","体積は？",m`$\dfrac\pi3$。`,
   m`$x$ 軸に垂直な断面は、半径がいくつの円ですか。`,m`半径は軸から上端までの距離 $x$。体積は $\pi\int_0^1x^2\,dx=\pi\left[\dfrac{x^3}3\right]_0^1=\dfrac\pi3$ です。`)))
],[
 ...integralPair(m`$0\le x\le1$、$0\le y\le2x$ の $x$ 軸回転の`,
  q("disk-setup","体積の式は？",m`$\pi\int_0^1 4x^2\,dx$。`,m`円の面積 $A=\pi r^2$ に、軸からの距離 $r=2x$ を入れます。`,m`$r=2x$、$A=\pi(2x)^2=4\pi x^2$。`),
  withResult(q("disk-value","体積は？",m`$\dfrac{4\pi}{3}$。`,
   m`半径が $2$ 倍になると、円の面積は何倍になりますか。`,m`半径 $2x$ の円の面積は $\pi(2x)^2=4\pi x^2$。体積は $4\pi\int_0^1x^2\,dx=\dfrac{4\pi}{3}$。`))),
 ...integralPair(m`$0\le x\le1$、$0\le y\le e^x$ の $x$ 軸回転の`,
  q("disk-setup","体積の式は？",m`$\pi\int_0^1e^{2x}\,dx$。`,m`断面は半径 $e^x$ の円なので、$A=\pi r^2$ を使います。`,m`$r=e^x>0$ より $A=\pi(e^x)^2=\pi e^{2x}$。`),
  withResult(q("disk-value","体積は？",m`$\dfrac\pi2(e^2-1)$。`,
   m`半径を二乗すると指数はどう変わりますか。積分では指数の係数にも注意します。`,m`半径は $e^x$、断面積は $\pi(e^x)^2=\pi e^{2x}$ です。体積は $\pi\int_0^1e^{2x}\,dx=\dfrac\pi2[e^{2x}]_0^1=\dfrac\pi2(e^2-1)$ です。`))),
 ...integralPair(m`$0\le x\le2$、$0\le y\le1$ の $x$ 軸回転の`,
  q("disk-setup","体積の式は？",m`$\pi\int_0^2 1\,dx$。`,
   m`断面は半径一定の円です。`,m`半径が常に $1$ なので断面積は $\pi$。これを $x=0$ から $2$ まで積分します。`),
  withResult(q("disk-value","体積は？",m`$2\pi$。`,m`$x$ 軸に垂直に切った円の半径を読み取ります。`,m`$x$ 軸から上端までの距離は常に $1$。断面積は $\pi\cdot1^2=\pi$ なので、体積は $\int_0^2\pi\,dx=2\pi$ です。`)))
],[
 ...integralPair(m`$0\le x\le2$、$0\le y\le\sqrt x$ の $x$ 軸回転の`,
  q("disk-setup","体積の式は？",m`$\pi\int_0^2x\,dx$。`,m`半径の二乗は $x$。`,m`$A=\pi(\sqrt x)^2=\pi x$ を、体積の式 $V=\int_0^2 A(x)\,dx$ に入れます。`),
  withResult(q("disk-value","体積は？",m`$2\pi$。`,
   m`円板の断面積を積分します。`,m`半径は $\sqrt x$ なので断面積は $\pi x$。体積は $\pi\int_0^2x\,dx=\pi\left[\dfrac{x^2}2\right]_0^2=2\pi$ です。`)))
],"m3-cross-section-volume");

// The same two distances are visible in a moving cross-section and in
// the complete written solution, including questions entered via review.
function shiftedVolume(task:ShiftedWasher,item:Q,area?:string):Q{
 const labels=shiftedLabels(task);
 const text=task.axis>0?"軸から遠い下端が外側を、近い上端が穴の縁を描きます。":
  "軸から遠い上端が外側を、近い下端が穴の縁を描きます。";
 return {...item,steps:[
  {title:"",text,tex:labels.outer+m`,\quad `+labels.inner,drawing:{kind:"shifted-washer",task,workingTex:""}},
  ...(area?[{title:"",text:area}]:[]),
  {title:"",text:item.working},
 ]};
}
// Both questions turn the same strip [0,x] about a line above it.
// The area divided by pi is a²−(a−x)² and its integral on [0,1] is a−1/3.
function aboveAxisPair(axis:2|3){
 const task:ShiftedWasher={axis,lower:"zero"};
 const {R,r}=shiftedLabels(task);
 const difference=m`${axis**2}-(${r})^2`,expanded=m`${2*axis}x-x^2`;
 const integral=m`\pi\int_0^1(${difference})\,dx`,numerator=3*axis-1;
 const setupHint=axis===2?m`縦の線分の両端から軸 $y=${axis}$ までの距離を比べます。遠いのはどちらですか。`
  :"軸は領域の上にあります。各境界までの距離を測ります。";
 const valueHint=axis===2?m`回転軸は領域の上です。軸から遠いのは $y=0$ と $y=x$ のどちらですか。`
  :"軸が領域より上にあると、どちらの端が遠くなりますか。";
 return integralPair(m`$0\le x\le1$、$0\le y\le x$ を $y=${axis}$ のまわりに回す`,
  shiftedVolume(task,q("shifted-setup","体積の式は？",m`$${integral}$。`,setupHint,
   m`外側の円から穴の面積を引くと、断面積は $\pi\{${R}^2-(${r})^2\}$。体積は $${integral}$ です。`)),
  shiftedVolume(task,q("shifted-value","体積は？",m`$\dfrac{${numerator}\pi}{3}$。`,valueHint,
   m`体積は $\pi\int_0^1(${expanded})\,dx=\pi\left(${axis}-\dfrac13\right)=\dfrac{${numerator}\pi}3$ です。`),
   m`外側の円から穴の面積を引くと、断面積は $\pi\{${difference}\}=\pi(${expanded})$ です。`));
}
add("washer-volume","円環の断面と回転体","回転しても埋まらない穴は、外の円板から内の円板を引いて除きます。",[
 m`$0\le g(x)\le f(x)$ の二曲線の間を $x$ 軸回転すると、断面は外半径 $f(x)$、内半径 $g(x)$ の円環です。連続な両関数に対し $V=\pi\int_a^b(f(x)^2-g(x)^2)\,dx$。`,
 m`外側の円の面積 $\pi f^2$ から、穴の円の面積 $\pi g^2$ を引くので、断面積は $\pi(f^2-g^2)$ です。ここでは回転軸をまたがず、外・内が明確な領域を扱います。`
],m`回転軸から測った外半径と内半径を別々に二乗します。`,[
 rotationExample("ring","回転軸から二つの端まで",chapterTask("washer-setup",
  m`$0\le x\le1$、$x\le y\le1$ の領域を $x$ 軸のまわりに回します。外半径と内半径を求め、体積を積分で表しなさい。`,
  m`縦に切ると、上端は $y=1$、下端は $y=x$。軸から遠い上端が外周を、近い下端が穴の縁を描きます。`,
  m`外半径は $1$、内半径は $x$。穴の面積を引くと、断面積は $\pi\cdot1^2-\pi x^2$ です。`,
  m`厚さ $dx$ の断面を $0$ から $1$ まで積み重ねるので、体積は $\pi\int_0^1(1-x^2)\,dx$ です。`)),
 ex("線分の長さを半径にできるか",chapterTask("washer-value",
  m`$0\le x\le1$、$x\le y\le1$ の領域を $x$ 軸のまわりに回します。断面積は $\pi(1-x)^2$ ですか。正しい断面積から体積を求めなさい。`,
  m`$x=\frac12$ で切ると、線分の長さは $\frac12$。ただし、回転すると中心に半径 $\frac12$ の穴が残ります。`,
  m`半径 $\frac12$ の円板なら面積は $\frac\pi4$ ですが、実際は $\pi-\frac\pi4=\frac{3\pi}4$。一般に、外半径は $1$、内半径は $x$ なので、断面積は $\pi(1-x^2)$ です。`,
  m`体積は $\pi\int_0^1(1-x^2)\,dx=\pi\left[x-\frac{x^3}{3}\right]_0^1=\frac{2\pi}{3}$ です。`))
],[s("washer-setup","二乗の差",m`外半径 $R$、内半径 $r$、$R\ge r\ge0$ の円環は、外円から内円を除いたものです。`,m`A=\pi(R^2-r^2)`,m`外半径 $R=2$、内半径 $r=1$ の円環の面積は？`,m`$A=\pi\cdot2^2-\pi\cdot1^2=3\pi$。外円から内円の面積を引きます。`),
 s("shifted-setup","軸からの距離を作り直す",m`軸に垂直な線分を見ます。領域が軸の片側にあるとき、遠い端までの距離が外半径 $R$、近い端までが内半径 $r$ です。`,m`A=\pi(R^2-r^2)`,m`$0\le x\le1$、$0\le y\le x$ の領域を $y=4$ のまわりに回した立体の体積を積分で表しなさい。`,m`軸は上にあるので、外半径は $4-0=4$、内半径は $4-x$ です。$V=\pi\int_0^1\bigl(16-(4-x)^2\bigr)\,dx$ です。`),
 s("shifted-value","軸の位置から二つの半径を測る",m`$0\le x\le1$、$0\le y\le x$ の領域を $y=4$ のまわりに回します。外半径は $4$、内半径は $4-x$ です。`,m`V=\pi\int_0^1\bigl(16-(4-x)^2\bigr)\,dx=\frac{11\pi}3`,m`同じ領域 $0\le x\le1$、$0\le y\le x$ を $y=-4$ のまわりに回すと、体積は？`,m`軸は下にあるので、外半径は $x+4$、内半径は $4$ です。$V=\pi\int_0^1\bigl((x+4)^2-16\bigr)\,dx=\frac{13\pi}3$ です。`),
 s("washer-value","外内を確認して積分",m`区間で外内が入れ替わらず、半径が連続で非負なら、円環の面積を積分できます。`,m`V=\pi\int_a^b(R^2-r^2)\,dx`,m`$0\le x\le1$、$x\le y\le3x$ の領域を $x$ 軸のまわりに回した立体の体積は？`,m`外半径は $3x$、内半径は $x$。$V=\pi\int_0^1\bigl((3x)^2-x^2\bigr)\,dx=\frac{8\pi}3$ です。`)],[
 withResult(q("washer-setup",m`外半径 $3$、内半径 $1$ の円環の断面積を式で表しなさい。`,m`$\pi(3^2-1^2)=8\pi$。`,
  m`外側の円の面積から、穴の円の面積を引きます。`,m`外側の円から穴の面積を引くと、$\pi\cdot3^2-\pi\cdot1^2=8\pi$ です。`)),
 q("washer-value",m`$\int_0^1(1-x^2)\,dx$ は？`,m`$\dfrac23$。`,m`各項を積分します。`,m`$1-\dfrac13=\dfrac23$。`)
],[
 ...integralPair(m`$0\le x\le1$、$x\le y\le2x$ の $x$ 軸回転の`,
  q("washer-setup","体積の式は？",m`$\pi\int_0^1((2x)^2-x^2)\,dx$。`,
   m`穴の半径も、回転軸からの距離で測ります。`,m`軸から遠い端は $y=2x$、近い端は $y=x$ です。円の面積を引くと、断面積は $\pi(2x)^2-\pi x^2=3\pi x^2$ です。`),
  withResult(q("washer-value","体積は？",m`$\pi$。`,
   m`同じ位置で、外側の円から穴の面積を引きます。`,m`外半径は $2x$、内半径は $x$ です。断面積は $\pi\{(2x)^2-x^2\}=3\pi x^2$ なので、体積は $3\pi\int_0^1x^2\,dx=\pi$。`)))
],[
 ...integralPair(m`$0\le x\le1$、$x^2\le y\le x$ の $x$ 軸回転の`,
  q("washer-setup","体積の式は？",m`$\pi\int_0^1(x^2-x^4)\,dx$。`,
   m`$[0,1]$ では $x\ge x^2\ge0$。`,m`外半径は $x$、内半径は $x^2$ です。断面積は $\pi x^2-\pi(x^2)^2=\pi(x^2-x^4)$ です。`),
  withResult(q("washer-value","体積は？",m`$\dfrac{2\pi}{15}$。`,
   m`軸から外縁と穴の縁までの距離を求め、二つの円の面積を引きます。`,m`$\pi\left[\dfrac{x^3}{3}-\dfrac{x^5}{5}\right]_0^1=\pi\left(\dfrac13-\dfrac15\right)=\dfrac{2\pi}{15}$。`),
   {title:"",text:m`外半径は $x$、内半径は $x^2$。断面積は $\pi\{x^2-(x^2)^2\}$ なので、体積は $\pi\int_0^1(x^2-x^4)\,dx$ です。`})),
 ...integralPair(m`$0\le x\le2$、$1\le y\le2$ の $x$ 軸回転の`,
  q("washer-setup","体積の式は？",m`$\pi\int_0^2(4-1)\,dx$。`,
   m`両半径は一定です。`,m`外半径は $2$、内半径は $1$ なので、断面積は $\pi(2^2-1^2)=3\pi$ で一定です。`),
  withResult(q("washer-value","体積は？",m`$6\pi$。`,
   m`断面積一定の筒です。`,m`外半径 $2$、内半径 $1$ なので、断面積は $\pi(2^2-1^2)=3\pi$。長さが $2$ なので、体積は $\int_0^2 3\pi\,dx=6\pi$ です。`))),
 ...aboveAxisPair(2)
],[
 ...integralPair(m`$0\le x\le1$、$x\le y\le\sqrt x$ の $x$ 軸回転の`,
  q("washer-setup","体積の式は？",m`$\pi\int_0^1(x-x^2)\,dx$。`,
   m`外半径 $\sqrt x$、内半径 $x$。`,m`$[0,1]$ では $\sqrt x\ge x$。外半径 $\sqrt x$、内半径 $x$ なので、断面積は $\pi\{(\sqrt x)^2-x^2\}$ です。`),
  withResult(q("washer-value","体積は？",m`$\dfrac\pi6$。`,
   m`軸からの二つの距離を別々に二乗します。`,m`外半径は $\sqrt x$、内半径は $x$。断面積は $\pi\{(\sqrt x)^2-x^2\}$ なので、体積は $\pi\int_0^1(x-x^2)\,dx=\pi\left(\dfrac12-\dfrac13\right)=\dfrac\pi6$ です。`))),
 ...aboveAxisPair(3)
],"m3-disk-volume");

add("rotation-direction","回転軸と積分方向","軸に垂直な断面を取ると、厚さの向きと半径を表す変数が決まります。",[
 m`$y$ 軸回転を円板で考えるなら、横に切ります。$0\le x\le p(y)$ の断面の半径は $p(y)$、厚みは $dy$。連続な $p\ge0$ に対し体積は $\pi\int_c^dp(y)^2\,dy$ です。`,
 m`$x\ge0$ の領域で $y=x^2$ から半径を求めるときは $x=\sqrt y$ と読み直します。積分区間も $y$ の値で表します。回転軸を変えると、同じ平面図形でも断面の形が変わります。`
],m`円板・円環は回転軸に垂直な断面です。軸に合わせて切る方向を決めます。`,[
 rotationExample("y","縦軸のまわりなら横に切る",chapterTask("rotation-setup",
  m`$-1\le x\le0$、$x^2\le y\le1$ の領域を $y$ 軸のまわりに回します。円板の半径を $y$ で表し、体積を求めなさい。`,
  m`横に切ると右端は軸の上です。左端は $x\le0$ なので、$y=x^2$ から $x=-\sqrt y$。軸までの距離は $\sqrt y$ です。`,
  m`線分の右端が動かず、断面は円板になります。半径は $R=0-(-\sqrt y)=\sqrt y$ なので、断面積は $\pi R^2=\pi y$ です。`,
  m`$y$ は $0$ から $1$ までなので、$V_y=\pi\int_0^1 y\,dy=\pi\left[\frac{y^2}2\right]_0^1=\frac\pi2$ です。`)),
 rotationExample("x","軸を替えると穴ができる",chapterTask("rotation-value",
  m`$-1\le x\le0$、$x^2\le y\le1$ の領域を $x$ 軸のまわりに回します。体積を求め、$y$ 軸のまわりに回した場合の $\frac\pi2$ と比べなさい。`,
  m`縦に切ります。$-1<x<0$ では、上端が外周を描き、軸から $x^2$ 離れた下端が穴の縁を描きます。`,
  m`外半径は $R=1$、内半径は $r=x^2$。断面積は二つの円の面積の差 $\pi(R^2-r^2)=\pi(1-x^4)$ です。`,
  m`$V_x=\pi\int_{-1}^0(1-x^4)\,dx=\pi\left[x-\frac{x^5}5\right]_{-1}^0=\frac{4\pi}5$。$\frac\pi2$ より大きくなります。`))
],[s("rotation-setup","横に切る円板",m`$p$ は $[c,d]$ で連続で $p\ge0$ とします。$c\le y\le d,\ 0\le x\le p(y)$ の領域を $y$ 軸の周りに回すと、横の断面は半径 $p(y)$ の円板です。`,m`V=\pi\int_c^d p(y)^2\,dy`,m`$0\le y\le1$、$0\le x\le3y$ の領域を $y$ 軸のまわりに回した立体の体積を積分で表しなさい。`,m`横に切ると、半径は $y$ 軸から右端までの距離 $3y$。厚みは $dy$ なので $V=\pi\int_0^1(3y)^2\,dy$ です。`),
 s("vertical-washer-setup","横断面にある穴を引く",m`$y$ 軸のまわりに回すときは、横に切って二つの半径を測ります。断面積は外側の円から内側の穴を引いた面積で、厚みは $dy$ です。`,m`A(y)=\pi\bigl(R(y)^2-r(y)^2\bigr)`,m`$0\le y\le1$、$y\le x\le3$ の領域を $y$ 軸のまわりに回した立体の体積を積分で表しなさい。`,m`外半径は $3$、内半径は $y$。$V=\pi\int_0^1(9-y^2)\,dy$ です。`),
 s("vertical-washer-value","円環を縦に積み重ねる",m`連続で非負の外半径 $R(y)$、内半径 $r(y)$ が $R\ge r$ を満たす区間で、二乗差に円周率と厚みを掛けます。`,m`V=\pi\int_c^d(R(y)^2-r(y)^2)\,dy`,m`$0\le y\le1$、$y\le x\le3$ の領域を $y$ 軸のまわりに回した立体の体積は？`,m`外半径は $3$、内半径は $y$。$V=\pi\int_0^1(9-y^2)\,dy=\pi\left[9y-\frac{y^3}3\right]_0^1=\frac{26\pi}3$ です。`),
 s("rotation-value","縦の端に代入する",m`半径・厚み・両端が縦の変数でそろっていることを確かめて計算します。`,m`V=\pi\int_c^d r(y)^2\,dy`,m`$0\le y\le1$、$0\le x\le3y$ の領域を $y$ 軸のまわりに回した立体の体積は？`,m`半径は $3y$。円板の面積を積分して、$V=\pi\int_0^1(3y)^2\,dy=\pi[3y^3]_0^1=3\pi$ です。`)],[
 q("rotation-setup",m`$y=x^2$、$x\ge0$ を $x$ について解くと？`,m`$x=\sqrt y$（$y\ge0$）。`,m`条件 $x\ge0$ に合う方を選びます。`,m`二乗すると $y$ になる非負の数は $\sqrt y$ なので、$x=\sqrt y$。`),
 q("rotation-value",m`$\int_0^1y\,dy$ は？`,m`$\dfrac12$。`,m`$\dfrac{y^2}{2}$ を微分すると $y$ になるので、この原始関数を使います。`,m`$\left[\dfrac{y^2}{2}\right]_0^1=\dfrac12$。`)
],[
 ...integralPair(m`$0\le y\le2$、$0\le x\le y$ の $y$ 軸回転の`,
  q("rotation-setup","体積の式は？",m`$\pi\int_0^2y^2\,dy$。`,m`横の距離 $y$ が半径です。`,m`断面積は $\pi y^2$、縦の範囲は $[0,2]$。`),
  withResult(q("rotation-value","体積は？",m`$\dfrac{8\pi}{3}$。`,
   m`円板を縦に積み重ねます。`,m`横に切ると半径 $y$ の円です。体積は $\pi\int_0^2y^2\,dy=\pi\left[\dfrac{y^3}3\right]_0^2=\dfrac{8\pi}3$ です。`)))
],[
 ...integralPair(m`$0\le y\le1$、$0\le x\le2y$ の $y$ 軸回転の`,
  q("rotation-setup","体積の式は？",m`$\pi\int_0^1 4y^2\,dy$。`,
   m`断面は半径 $2y$ の円なので、$A=\pi r^2$ に $r=2y$ を入れます。`,m`横に切った円の半径は $2y$ なので、断面積は $\pi(2y)^2=4\pi y^2$ です。`),
  withResult(q("rotation-value","体積は？",m`$\dfrac{4\pi}{3}$。`,
   m`縦の区間で断面積を積分します。`,m`半径は $y$ 軸から右端までの距離 $2y$。円の面積は $\pi(2y)^2$ なので、体積は $4\pi\int_0^1y^2\,dy=\dfrac{4\pi}{3}$。`))),
 ...integralPair(m`$0\le y\le1$、$y\le x\le1$ の $y$ 軸回転の`,
  q("vertical-washer-setup","体積の式は？",m`$\pi\int_0^1(1-y^2)\,dy$。`,m`高さ $y$ で水平に切ります。回転軸から線分の両端まで、それぞれどれだけ離れていますか。`,m`回転軸は $x=0$。外半径は $1$、内半径は $y$ なので、断面積 $\pi(1-y^2)$ を $y$ で積分します。`),
  withResult(q("vertical-washer-value","体積は？",m`$\dfrac{2\pi}{3}$。`,
   m`横に切り、外側の円から穴の面積を引きます。`,m`軸 $x=0$ から右端までの距離 $1$ が外半径、左端までの $y$ が内半径です。体積は $\pi\int_0^1(1-y^2)\,dy=\pi\left(1-\dfrac13\right)=\dfrac{2\pi}3$ です。`))),
 chapterTask("rotation-setup",m`$0\le x\le1$、$x^2+1\le y\le2$ の領域を $y$ 軸のまわりに回します。横に切り、体積を積分で表しなさい。`,
  m`横に切る高さは、どこからどこまでですか。`,
  m`一番低い点は $(0,1)$。$1\le y\le2$ で $x^2\le y-1$ より、$0\le x\le\sqrt{y-1}$ です。`,
  {title:"",text:m`半径は $\sqrt{y-1}$ なので、断面積は $\pi(y-1)$ です。`,tex:m`V=\pi\int_1^2 (y-1)\,dy`}),
 withResult(q("rotation-value",m`$0\le y\le2$、$0\le x\le1$ の $y$ 軸回転の体積は？`,m`$2\pi$。`,
  m`円柱としても確かめられます。`,m`高さによらず半径が $1$ なので、断面積は $\pi$。体積は $\pi\int_0^2 1\,dy=2\pi$。`))
],[
 ...integralPair(m`$0\le y\le2$、$0\le x\le\sqrt y$ の $y$ 軸回転の`,
  q("rotation-setup","体積の式は？",m`$\pi\int_0^2 y\,dy$。`,m`半径を二乗し、縦の端を使います。`,m`$A=\pi(\sqrt y)^2=\pi y$。`),
  withResult(q("rotation-value","体積は？",m`$2\pi$。`,
   m`軸から右端までの距離を二乗して断面積を求めます。`,m`横に切ると半径 $\sqrt y$ の円です。体積は $\pi\int_0^2 y\,dy=\pi\left[\dfrac{y^2}2\right]_0^2=2\pi$ です。`))),
 ...integralPair(m`$0\le y\le1$、$y\le x\le2$ の $y$ 軸回転の`,
  q("vertical-washer-setup","体積の式は？",m`$\pi\int_0^1(4-y^2)\,dy$。`,m`横断面の外半径と内半径を分けます。`,m`外半径 $2$、内半径 $y$ より断面積は $\pi(4-y^2)$。これに厚み $dy$ を掛けて積分します。`),
  withResult(q("vertical-washer-value","体積は？",m`$\dfrac{11\pi}{3}$。`,
   m`$y$ 軸は $x=0$ です。右端と左端のどちらが外側を描きますか。`,m`$\pi\left[4y-\dfrac{y^3}{3}\right]_0^1=\pi\left(4-\dfrac13\right)=\dfrac{11\pi}{3}$。`),
   {title:"",text:m`外半径は $2$、内半径は $y$。横に切った断面積は $\pi(2^2-y^2)$ なので、体積は $\pi\int_0^1(4-y^2)\,dy$ です。`}))
],"m3-washer-volume");

add("graph-length","曲線の長さと小線分","曲線の短い区間を線分と見て、縦横の変化から長さを求めます。",[
 m`曲線を短い線分で近似すると、一片の長さは $\sqrt{(\Delta x)^2+(\Delta y)^2}$。$\Delta y$ はおよそ $f'(x)\Delta x$ なので、一片はおよそ $\sqrt{1+f'(x)^2}\Delta x$ です。`,
 m`$f$ が $[a,b]$ で連続微分可能なら、グラフの長さは $L=\int_a^b\sqrt{1+f'(x)^2}\,dx$。`
],m`導関数が区間全体で連続であることを確かめ、三平方で表した一片の長さを積分します。`,[
 ex("右下がりの線分の長さ",chapterTask("length-setup",m`$y=5-\frac5{12}x$ の $0\le x\le12$ の部分の長さを、積分で求めなさい。`,
  m`傾きは $-\frac{5}{12}$ です。右に進むと、縦の変化は負になります。`,
  {title:"",text:m`小さな直角三角形の斜辺が線分の一部です。縦の変化は二乗するので、長さは正です。`,tex:m`L=\int_0^{12}\sqrt{1+\left(-\frac5{12}\right)^2}\,dx`},
  {title:"",text:m`傾きは一定です。両端を結ぶ線分の長さ $\sqrt{12^2+5^2}$ とも一致します。`,tex:m`L=\int_0^{12}\frac{13}{12}\,dx=13`})),
 ex("円弧の長さを積分する",chapterTask("length-value",m`$y=\sqrt{1-x^2}$、$0\le x\le\dfrac12$ の長さは？`,
  m`$y=\sqrt{1-x^2}$ を微分して、長さの式の $1+(y^{\prime})^2$ を通分します。`,
  {title:"",text:m`$y^{\prime}=-\frac{x}{\sqrt{1-x^2}}$ なので、$1+(y^{\prime})^2=\frac1{1-x^2}$ です。`,tex:m`L=\int_0^{\frac12}\frac{1}{\sqrt{1-x^2}}\,dx`},
  {title:"",text:m`縦軸から半径 $1$ を角 $t$ だけ回すと、横の長さは $\sin t$ です。`,drawing:{kind:"arc-projection",task:{radius:1,endX:0.5}}},
  {title:"",text:m`$x=\sin t$ と置きます。$x=0$ から $\frac12$ までは $0\le t\le\frac\pi6$ を使うので、$\cos t>0$ です。`,tex:m`dx=\cos t\,dt,\quad\sqrt{1-x^2}=\cos t`},
  {title:"",text:m`分母の $\cos t$ が消えます。半径 $1$ の円弧なので、長さは中心角にも一致します。`,tex:m`L=\int_0^{\frac\pi6}\frac{\cos t}{\cos t}\,dt=\frac\pi6`}))
],[s("length-setup","縦の変化率を使う",m`連続微分可能なグラフで、横の変化と縦の変化を三平方で合成します。`,m`L=\int_a^b\sqrt{1+f'(x)^2}\,dx`,m`$0\le x\le2$ で $y=3x$ のグラフの長さを積分の式で表しなさい。`,m`$y'=3$ なので、$L=\int_0^2\sqrt{1+3^2}\,dx$ です。`),
 s("length-value","根号を整理して計算",m`導関数から長さの積分を作り、正の平方根として整理します。`,m`\int_0^2\sqrt{1+3^2}\,dx=2\sqrt{10}`,m`$y=\sqrt{1-x^2}$ の $0\le x\le\frac12$ の部分の長さを求めなさい。`,m`$\int_0^{\frac12}\dfrac1{\sqrt{1-x^2}}\,dx$。$x=\sin t$、$0\le t\le\dfrac\pi6$ では $\sqrt{1-\sin^2t}=\cos t>0$、$dx=\cos t\,dt$。答えは $\dfrac\pi6$。`)],[
 q("length-setup",m`横に $4$、縦に $3$ 動く線分の長さを表す式は？`,m`$\sqrt{4^2+3^2}$。`,m`横と縦の移動を二辺とすると、求める長さはどの辺ですか。`,m`長さを $\ell>0$ とすると $\ell^2=4^2+3^2$ より $\ell=\sqrt{4^2+3^2}$。`),
 q("length-value",m`$\sqrt{1+\left(\dfrac34\right)^2}$ は？`,m`$\dfrac54$。`,m`根号の中を通分します。`,m`$\sqrt{\dfrac{25}{16}}=\dfrac54$。`)
],[
 q("length-setup",m`$y=2x$、$0\le x\le1$ の長さの積分は？`,m`$\int_0^1\sqrt{1+2^2}\,dx$。`,
  m`傾きから、横の変化に対する縦の変化を考えます。`,m`傾きが $y'=2$ なので、横に $dx$ 進む間の長さは $\sqrt{1+2^2}\,dx$ です。`),
 withResult(q("length-value",m`$y=\dfrac34x$、$0\le x\le4$ の長さは？`,m`$5$。`,m`傾きが一定のとき、$\sqrt{1+(y')^2}$ はどうなりますか。`,m`$y'=\frac34$ なので $\sqrt{1+(\frac34)^2}=\frac54$。長さは $\int_0^4\frac54\,dx=5$。両端の距離 $\sqrt{4^2+3^2}=5$ と一致します。`))
],[
 q("length-setup",m`曲線 $y=2x^2+1$ のうち、$0\le x\le2$ の部分の長さを積分で表しなさい。`,m`$\displaystyle\int_0^2\sqrt{1+16x^2}\,dx$。`,
  m`短い区間の傾きから長さを作ります。根号の中で二乗するのは、曲線の高さですか、傾きですか。`,
  m`$y'=4x$。弧長の式の $\sqrt{1+(y')^2}$ は $\sqrt{1+16x^2}$ です。これを $x=0$ から $2$ まで積分します。`),
 q("length-value",m`直線 $y=4x+1$ のうち、$1\le x\le3$ の部分の長さは？`,m`$2\sqrt{17}$。`,m`直線の傾きと区間の幅に注目します。`,m`$y'=4$ で一定です。区間の幅は $3-1=2$ なので、長さは $\int_1^3\sqrt{1+4^2}\,dx=2\sqrt{17}$ です。`),
 ...integralPair(m`$y=\dfrac23x^{\frac32}$、$0\le x\le1$ の`,
  q("length-setup","長さの積分は？",m`$\int_0^1\sqrt{1+x}\,dx$。`,
   m`弧長の式 $\sqrt{1+f'(x)^2}$ に入る導関数を求めます。`,m`$y'=\dfrac23\cdot\dfrac32\sqrt x=\sqrt x$ なので、$\sqrt{1+(y')^2}=\sqrt{1+x}$ です。`),
  withResult(q("length-value","長さは？",m`$\dfrac23(2\sqrt2-1)$。`,
   m`導関数の二乗を使って根号を簡単にします。`,m`$\int_0^1\sqrt{1+x}\,dx=\left[\dfrac23(1+x)^{\frac32}\right]_0^1=\dfrac23(2\sqrt2-1)$ です。`),
   {title:"",text:m`$y'=\sqrt x$ なので、$\sqrt{1+(y')^2}=\sqrt{1+x}$。これを $x=0$ から $1$ まで積分します。`})),
 ...integralPair(m`$y=-x$、$0\le x\le2$ の`,
  q("length-setup","長さの積分は？",m`$\int_0^2\sqrt{1+(-1)^2}\,dx$。`,
   m`横と縦の変化を三平方で合わせるので、縦の変化率 $-1$ は二乗して使います。`,m`$y'=-1$ なので、$\sqrt{1+(y')^2}=\sqrt{1+(-1)^2}$。下りでも長さは正です。`),
  withResult(q("length-value","長さは？",m`$2\sqrt2$。`,
   m`負の傾きでも微小長さは正です。`,m`傾き $y'=-1$ は二乗するので、$\sqrt{1+(-1)^2}=\sqrt2$。長さは $\int_0^2\sqrt2\,dx=2\sqrt2$。`)))
],[
 q("length-setup",m`$y=x^3$、$0\le x\le1$ の長さの積分は？計算は不要です。`,m`$\int_0^1\sqrt{1+9x^4}\,dx$。`,
  m`長さの式では、傾き $y'$ 全体を二乗します。`,m`$y'=3x^2$ なので、$\sqrt{1+(y')^2}=\sqrt{1+9x^4}$ です。`),
 withResult(q("length-value",m`$y=\sqrt{1-x^2}$、$0\le x\le\dfrac{\sqrt3}{2}$ の長さは？`,m`$\dfrac\pi3$。`,
  m`区間は $x=1$ に達しないので、導関数は連続です。$1+(y')^2$ を通分します。`,m`$x=\sin t$ と置くと、$x=0,\dfrac{\sqrt3}2$ に $t=0,\dfrac\pi3$ が対応します。$dx=\cos t\,dt$、$\sqrt{1-x^2}=\cos t>0$ なので、長さは $\int_0^{\frac\pi3}1\,dt=\dfrac\pi3$ です。`),
  {title:"",text:m`$y'=-\dfrac{x}{\sqrt{1-x^2}}$ より $1+(y')^2=\dfrac1{1-x^2}$。長さは $\int_0^{\frac{\sqrt3}2}\dfrac1{\sqrt{1-x^2}}\,dx$ です。`})
],"m3-definite-substitution");

add("parametric-length","媒介変数と曲線の長さ","同じ時刻での横と縦の変化率から速さを作り、時間について積分します。",[
 m`$\alpha<\beta$ とし、$x=x(t)$、$y=y(t)$ が $[\alpha,\beta]$ で連続微分可能なら、小線分の長さはおよそ $\sqrt{x'(t)^2+y'(t)^2}\Delta t$。たどった長さは $\int_\alpha^\beta\sqrt{x'(t)^2+y'(t)^2}\,dt$ です。`,
 m`速さを時間で積分すると、同じ部分を往復したときにその長さを二度数えます。図形そのものの長さには、一度だけたどる範囲を使います。`
],m`両方の座標を微分し、二乗和の平方根と媒介変数の範囲をそろえます。`,[
 ex("同じ円弧を速くたどる",chapterTask("param-speed",
  m`$x=\cos 2t$、$y=\sin 2t$、$0\le t\le\frac\pi4$ での速さを求め、曲線の長さを積分で表しなさい。`,
  m`円の半径は $1$ ですが、角は $2t$ です。座標を微分すると、どこに $2$ が付きますか。`,
  m`$x'=-2\sin 2t$、$y'=2\cos 2t$。速さは $\sqrt{4\sin^2 2t+4\cos^2 2t}=2$ です。`,
  m`$2t$ は $0$ から $\frac\pi2$ まで動き、四分円を一度たどります。長さは $L=\int_0^{\frac\pi4}2\,dt$ です。`)),
 ex("速さが 2 倍なら長さも 2 倍か",chapterTask("param-length",
  m`$x=\cos 2t$、$y=\sin 2t$、$0\le t\le\frac\pi4$ の曲線の長さを求め、単位円の円周の何分の一か答えなさい。`,
  m`角は $0$ から $\frac\pi2$ まで変わります。速さと、たどる時間を別々に調べます。`,
  m`速さは $\sqrt{(-2\sin 2t)^2+(2\cos 2t)^2}=2$。長さは $L=\int_0^{\frac\pi4}2\,dt=2\cdot\frac\pi4=\frac\pi2$ です。`,
  m`円周 $2\pi$ の $4$ 分の $1$ です。角が $t$ の場合と比べ、速さは $2$ 倍でも、同じ弧をたどる時間は半分です。`))
],[s("param-speed","座標の微分の二乗和",m`座標が連続微分可能な曲線で、微小な横・縦の変化を三平方で合成します。`,m`v=\sqrt{x'(t)^2+y'(t)^2}`,m`$x=5t$、$y=12t$ の速さは？`,m`$x'=5$、$y'=12$ なので、$\sqrt{5^2+12^2}=13$ です。`),
 s("param-length","一度たどる範囲を確認",m`連続微分可能な表示で、速さを媒介変数の区間全体で積分します。重複してたどった部分は重複して数えるので、図形の長さでは一度だけたどる範囲を使います。`,m`L=\int_\alpha^\beta v(t)\,dt`,m`$x=4\cos t$、$y=4\sin t$、$0\le t\le\pi$ でたどる曲線の長さは？`,m`半径 $4$ の上半円を一度たどります。速さは $\sqrt{16\sin^2 t+16\cos^2 t}=4$ なので、長さは $\int_0^\pi4\,dt=4\pi$ です。`)],[
 q("param-speed",m`$x=\cos t$、$y=\sin t$ をそれぞれ微分すると？`,m`$x'=-\sin t$、$y'=\cos t$。`,m`微分したとき、どちらに負号が付きますか。`,m`$(\cos t)'=-\sin t$、$(\sin t)'=\cos t$ を、それぞれの座標に使います。`),
 q("param-length",m`$\int_0^{\frac\pi2}1\,dt$ は？`,m`$\dfrac\pi2$。`,m`一定の値に、媒介変数の区間の幅を掛けます。`,m`$[t]_0^{\frac\pi2}=\dfrac\pi2$。`)
],[
 ...integralPair(m`$x=2\cos t$、$y=2\sin t$、$0\le t\le\pi$ の`,
  q("param-speed","速さと長さの積分は？",m`速さ $2$、$\int_0^\pi2\,dt$。`,
   m`横と縦の変化率の二乗和を使います。`,m`$x'=-2\sin t$、$y'=2\cos t$ なので速さは $\sqrt{4\sin^2t+4\cos^2t}=2$。半円を一度たどります。`),
  withResult(q("param-length","長さは？",m`$2\pi$。`,
   m`二つの座標を微分し、速さが $t$ によって変わるかを確かめます。`,m`$x'=-2\sin t$、$y'=2\cos t$。速さは $\sqrt{4\sin^2t+4\cos^2t}=2$ で一定です。半円を一度たどるので、長さは $L=\int_0^\pi2\,dt=2\pi$。`)))
],[
 ...integralPair(m`$x=3t$、$y=4t$、$0\le t\le1$ の`,
  q("param-speed","速さと長さの積分は？",m`速さ $5$、$\int_0^1 5\,dt$。`,m`一定の二つの変化率を合わせます。`,m`$x'=3$、$y'=4$、速さ $\sqrt{9+16}=5$。`),
  withResult(q("param-length","長さは？",m`$5$。`,m`横と縦の速度から、三平方の定理で速さを求めます。`,m`横と縦の速度は $3$ と $4$ なので、速さは $\sqrt{3^2+4^2}=5$。長さは $\int_0^1 5\,dt=5$ です。一直線に進むので両端の距離と一致します。`))),
 q("param-speed",m`$x=t$、$y=t^2$、$0\le t\le1$ の速さと長さの積分は？計算は不要です。`,m`速さ $\sqrt{1+4t^2}$、$\int_0^1\sqrt{1+4t^2}\,dt$。`,m`速さは横・縦の変化率の二乗和の平方根なので、$x'(t)$ と $y'(t)$ を求めます。`,m`$x'=1$、$y'=2t$ より速さは $\sqrt{1+(2t)^2}$。$x$ が増加し一度だけたどります。`),
 withResult(q("param-length",m`$x=3\cos t$、$y=3\sin t$、$0\le t\le\dfrac\pi2$ の長さは？`,m`$\dfrac{3\pi}{2}$。`,
  m`速さを積分し、半径 $3$ の四分円の長さと比べます。`,m`$x'=-3\sin t$、$y'=3\cos t$ なので、速さ $\sqrt{9\sin^2t+9\cos^2t}=3$。$\int_0^{\frac\pi2}3\,dt=\dfrac{3\pi}{2}$。`)),
 ...integralPair(m`$x=1-t$、$y=2t$、$0\le t\le1$ の`,
  q("param-speed","速さと長さの積分は？",m`速さ $\sqrt5$、$\int_0^1\sqrt5\,dt$。`,m`横の変化率が負でも二乗します。`,m`$x'=-1$、$y'=2$ より $\sqrt{1+4}=\sqrt5$。`),
  withResult(q("param-length","長さは？",m`$\sqrt5$。`,
   m`一定の速さを積分します。`,m`$x'=-1$、$y'=2$ なので、速さは $\sqrt{(-1)^2+2^2}=\sqrt5$。長さは $\int_0^1\sqrt5\,dt=\sqrt5$。`)))
],[
 q("param-speed",m`$x=3\cos t$、$y=3\sin t$、$0\le t\le\pi$ の速さと長さの積分は？`,m`速さ $3$、$\int_0^\pi3\,dt$。`,
  m`三角関数の二乗和を使います。`,m`$x'=-3\sin t$、$y'=3\cos t$。速さは $\sqrt{9\sin^2t+9\cos^2t}=3$。半円を一度たどります。`),
 withResult(q("param-length",m`$x=\cos t$、$y=\sin t$、$0\le t\le\pi$ の長さは？`,m`$\pi$。`,
  m`単位半円を一度たどります。`,m`$x'=-\sin t$、$y'=\cos t$ なので、速さは $\sqrt{\sin^2t+\cos^2t}=1$。半円を一度たどるので、長さは $\int_0^\pi1\,dt=\pi$ です。`))
],"m3-graph-length");

// Draw the strip when its sign is decided. The same data travel with the
// calculation to a chapter exercise or an independent return attempt.
const powerPath=(width:number,height:number,left:boolean,xPower:1|2|3,yPower:1|2=1):StripPath=>
 ({kind:"power",width,height,left,xPower,yPower});
const arcPath=(width:number,height:number):StripPath=>({kind:"ellipse",width,height,left:true});
function strip(path:StripPath,choice:string,input:Q):Q{
 const first:Step={title:"",text:choice,drawing:{kind:"parametric-strip",task:path}};
 // The setup and the resulting integral belong together.
 if(input.family==="param-area-direction"){
  const formula=/^\$([^$]+)\$。?$/.exec(input.answer)?.[1];
  if(!formula)throw new Error("Missing area integral for "+input.prompt);
  return {...input,steps:[first,{title:"",text:input.working,tex:"S="+formula}]};
 }
 return {...input,steps:[first,...solutionSteps(input)]};
}
const stripExample=(title:string,input:Q):Example=>({title,prompt:input.prompt,steps:solutionSteps(input)});

const scaledStrip=wideningStrip(2,3);
const leftStrip=powerPath(1,1,true,2),rightStrip=powerPath(4,2,false,1,2);
const [stripSetup,stripValue]=integralPair(m`$x=1-t^2$、$y=t$、$0\le t\le1$ の曲線と両座標軸で囲まれる`,
 strip(leftStrip,m`$(1,0)$ から $(0,1)$ へ進むので、帯の幅は $-\Delta x$ です。`,
  q("param-area-direction",m`面積を、$t$ の積分で表しなさい。`,
   m`$-\int_0^1t(-2t)\,dt$。`,m`$x$ が増えるか減るかに注目します。`,
   m`$dx=-2t\,dt$。高さ $t$ に $-dx$ を掛けて足します。`)),
 strip(leftStrip,m`$(1,0)$ から $(0,1)$ へ左に進むので、幅は $-\Delta x$ です。`,
  q("param-area-value","面積を、積分で求めなさい。",
   m`$\dfrac23$。`,m`両端の座標を比べ、横の移動量を正の幅に直します。`,
   m`微小な幅は $-dx=2t\,dt$、高さは $t$。$\int_0^1 2t^2\,dt=\dfrac23$。`)));
add("parametric-area","媒介変数と面積の向き","横の幅を媒介変数で表し、進む向きに合わせて積分の符号を決めます。",[
 m`$\alpha<\beta$ とし、$x=x(t)$、$y=y(t)\ge0$ が $[\alpha,\beta]$ で連続微分可能で、曲線を一度だけ右向きにたどるとします。両端の $x$ 座標を区間とする、曲線と $x$ 軸の間の面積は $S=\int_{x(\alpha)}^{x(\beta)}y\,dx=\int_\alpha^\beta y(t)x'(t)\,dt$。横の幅を $dx=x'(t)\,dt$ に直しています。`,
 m`左向きでは横の変化 $\Delta x$ が負なので、帯の幅は $-\Delta x$。曲線が $x$ 軸以上にあり、$x$ が単調に減少するなら、面積は $-\int_\alpha^\beta y(t)x'(t)\,dt$ です。`
],m`横の座標がどちらへ動くか、軸との位置関係、媒介変数の両端を先に確認します。`,[
 stripExample("横と縦で倍率が異なるとき",strip(scaledStrip.path,
  m`$x=${scaledStrip.x}$ は $0$ から $${scaledStrip.path.width}$ へ増え、$y=${scaledStrip.y}\ge0$。右へ進むので、横の変化 $\Delta x$ が帯の幅です。`,
  q("param-area-direction",m`${scaledStrip.region}面積を、$t$ の積分で表しなさい。`,
   m`$\int_0^1 ${scaledStrip.integrand}\,dt$。`,m`帯の高さと横の変化率を別々に表します。`,
   m`高さは $${scaledStrip.y}$、微小な幅は $dx=${scaledStrip.dx}$。掛けると $${scaledStrip.product}=${scaledStrip.integrand}\,dt$ です。`))),
 stripExample("左へ進む円弧",strip(arcPath(1,1),
  m`$(1,0)$ から $(0,1)$ へ進むと $\Delta x<0$。帯の幅は $-\Delta x$ です。`,
  chapterTask("param-area-value",m`$x=\cos t$、$y=\sin t$、$0\le t\le\dfrac\pi2$ の曲線と両座標軸で囲まれる面積を、積分で求めなさい。`,
   m`円弧をどちらへたどりますか。`,
   {title:"",text:m`$dx=-\sin t\,dt$。高さ $\sin t$ に幅 $-dx$ を掛けます。`,tex:m`S=\int_0^{\frac\pi2}\sin^2 t\,dt`},
   {title:"",text:m`$\sin^2 t=\frac{1-\cos 2t}2$ で積分します。`,tex:m`S=\left[\frac t2-\frac{\sin 2t}4\right]_0^{\frac\pi2}=\frac\pi4`})))
],[s("param-area-direction","進む向きと横の幅",m`$x$ 軸以上の単純な曲線で横座標が単調に動くとき、右向きなら $y x'$ を、左向きなら $-y x'$ を積分して非負の面積を作ります。`,m`dx=x'(t)\,dt`,m`$x=2-2t$、$y=3t$（$0\le t\le1$）の線分と両座標軸で囲まれる面積を $t$ の積分で表しなさい。`,m`$x'(t)=-2$ なので左へ進みます。正の幅は $-dx=2\,dt$、高さは $3t$ なので、$S=\int_0^1 3t\cdot2\,dt$ です。`),
 s("param-area-value","向きを確認した積分を計算",m`区間 $[a,b]$ で $x,y$ が連続微分可能、$x$ は単調、$y$ は非負とします。横の幅を正の向きに取り、曲線と $x$ 軸の間の面積を求めます。`,m`S=\int_a^b y(t)|x'(t)|\,dt`,m`$x=2-2t$、$y=3t$（$0\le t\le1$）の線分と両座標軸で囲まれる面積は？`,m`左に進むので幅は $-dx=2\,dt$。$S=\int_0^1 6t\,dt=[3t^2]_0^1=3$ です。`)],[
 q("param-area-direction",m`$x=${introductoryStrip.x}$、$0\le t\le1$ で $dx$ を $dt$ で表しなさい。`,m`$dx=${introductoryStrip.dx}$。`,m`横の座標を微分します。`,m`$\dfrac{dx}{dt}=${introductoryStrip.rate}$。`),
 q("param-area-value",m`$\int_0^1 5t^2\,dt$ は？`,m`$\dfrac53$。`,m`定数倍を保ち、べきの公式で積分します。`,m`$5\left[\dfrac{t^3}{3}\right]_0^1=\dfrac53$。`)
],[
 strip(powerPath(1,1,true,1),m`$x$ は $1$ から $0$ に減るので、帯の幅は $-\Delta x$ です。`,
  q("param-area-direction",m`$x=1-t$、$y=t$、$0\le t\le1$ の線分と両座標軸で囲まれる面積を、$t$ の積分で表しなさい。`,
   m`$-\int_0^1t(-1)\,dt$。`,m`$t$ が増えると $x$ はどちらへ進みますか。`,
   m`$dx=-dt$。高さ $t$ に $-dx$ を掛けて足します。`)),
 strip(introductoryStrip.path,m`右向きなので微小な幅は $dx=${introductoryStrip.dx}$。高さは $${introductoryStrip.y}$ です。`,
  q("param-area-value",m`${introductoryStrip.region}面積は？`,
   m`$${introductoryStrip.area}$。`,m`横の変化 $dx$ を $dt$ で表します。`,
   m`$\int_0^1 ${introductoryStrip.product}=\left[${introductoryStrip.area}t^3\right]_0^1=${introductoryStrip.area}$。`))
],[
 strip(arcPath(2,3),m`$x$ は $2$ から $0$ に減ります。帯の幅は $-\Delta x$ です。`,
  q("param-area-direction",m`$x=2\cos t$、$y=3\sin t$、$0\le t\le\dfrac\pi2$ の曲線と両座標軸で囲まれる面積を、$t$ の積分で表しなさい。`,
   m`$-\displaystyle\int_0^{\frac\pi2}3\sin t\,(-2\sin t)\,dt$。`,
   m`$t$ が増えると $x$ はどちらへ進みますか。縦の帯の幅を正にします。`,
   m`$dx=-2\sin t\,dt$。高さ $3\sin t$ に $-dx$ を掛けて足します。`)),
 strip(powerPath(4,2,true,1),m`$x$ は $4$ から $0$ に減るので、幅は $-\Delta x$ です。`,
  q("param-area-value",m`$x=4-4t$、$y=2t$、$0\le t\le1$ の線分と両座標軸で囲まれる面積を、積分で求めなさい。`,
   m`$4$。`,m`帯の幅を正にするには $dx$ をどう使いますか。`,
   m`微小な幅は $-dx=4\,dt$。高さは $2t$ だから $\int_0^1 2t\cdot4\,dt=[4t^2]_0^1=4$ です。`)),
 ...integralPair(m`$x=4t$、$y=2t^2$、$0\le t\le1$ の曲線と $x$ 軸、直線 $x=4$ で囲まれる`,
  strip(rightStrip,m`$x$ は $0$ から $4$ に増えます。帯の幅は $\Delta x$ です。`,
   q("param-area-direction",m`面積を、$t$ の積分で表しなさい。`,
    m`$\int_0^1 8t^2\,dt$。`,m`高さと横幅を、どちらも $t$ で表します。`,
    m`微小な幅 $dx=4\,dt$ に高さ $2t^2$ を掛けると $8t^2\,dt$ です。`)),
  strip(rightStrip,m`右へ進むので、微小な幅 $dx=4\,dt$ に高さ $2t^2$ を掛けます。`,
   q("param-area-value","面積を、積分で求めなさい。",
    m`$\dfrac83$。`,m`横幅を $dt$ で表します。`,
    m`$\int_0^1 8t^2\,dt=8\left[\dfrac{t^3}{3}\right]_0^1=\dfrac83$。`))),
 stripSetup,
 strip(arcPath(2,2),m`半径 $2$ の四分円を左へたどるので、帯の幅は $-\Delta x$ です。`,
  q("param-area-value",m`$x=2\cos t$、$y=2\sin t$、$0\le t\le\dfrac\pi2$ の曲線と両座標軸で囲まれる面積を、積分で求めなさい。`,
   m`$\pi$。`,m`円弧をたどる向きに注目します。`,
   m`$-dx=2\sin t\,dt$ より $\int_0^{\frac\pi2}4\sin^2t\,dt=4\cdot\dfrac\pi4=\pi$。`))
],[
 strip(powerPath(1,1,false,3),m`$x=t^3$ は $0$ から $1$ に増えます。帯の幅は $\Delta x$ です。`,
  q("param-area-direction",m`$x=t^3$、$y=t$、$0\le t\le1$ の曲線と $x$ 軸、直線 $x=1$ で囲まれる面積を、$t$ の積分で表しなさい。`,
   m`$\int_0^1 3t^3\,dt$。`,m`横の幅を微分で表します。`,
   m`微小な幅 $dx=3t^2\,dt$ に高さ $t$ を掛けて足します。`)),
 stripValue
],"m3-parametric-length");

// These prompts can be opened without the lesson's introduction.
const motion=(prompt:string)=>m`時刻 $t$ は秒、速度 $v$ はメートル毎秒。`+prompt;
add("displacement-distance","変位と道のり","折り返すと変位では行きと帰りが打ち消し合い、道のりでは両方を足します。",[
 m`直線上の位置を $s(t)$、連続な速度を $v(t)=s'(t)$ とすると、時刻 $a$ から $b$ の変位は $s(b)-s(a)=\int_a^bv(t)\,dt$。位置の増減なので負にもなります。`,
 m`道のりは進む向きによらず長さを足すので、速さ $|v(t)|$ を積分した $\int_a^b|v(t)|\,dt$ です。速度が $0$ になる時刻と前後の符号を調べ、折り返すところで分割します。`,
 m`この教材では時刻の単位を秒、速度をメートル毎秒、位置・変位・道のりをメートルとします。初めの位置が必要なのは最終位置を求めるときです。`
],m`変位には符号付きの速度、道のりには非負の速さを使います。`,[
 ex("折り返した後はどちらにいるか",chapterTask("displacement",
  motion(m`$v(t)=2-2t$、$0\le t\le3$ の変位を求めなさい。最後の位置は、初めの位置から見てどちら側ですか。`),
  m`変位は位置の差です。進む向きを含めるので、速度の符号を保って積分します。`,
  m`$\int_0^3(2-2t)\,dt=[2t-t^2]_0^3=6-9=-3$ です。`,
  m`変位は $-3$ メートル。初めの位置から負の向きに $3$ メートル離れています。`)),
 ex("変位の絶対値と道のり",chapterTask("distance",
  motion(m`$v(t)=2-2t$、$0\le t\le3$ の道のりを求めなさい。変位の絶対値 $3$ メートルと同じですか。`),
  m`$2-2t=0$ となる $t=1$ で向きが変わります。各区間で速さ $|v(t)|$ を積分します。`,
  m`最初の $1$ 秒は $\int_0^1(2-2t)\,dt=1$ メートル。その後は負の向きに $\int_1^3(2t-2)\,dt=4$ メートル進みます。`,
  m`道のりは $1+4=5$ メートル。変位の絶対値 $|1-4|=3$ メートルでは、往復した分が消えます。`))
],[s("displacement","位置の変化を積分する",m`連続な速度は位置の導関数です。変位は速度の符号を保って積分します。`,m`s(b)-s(a)=\int_a^bv(t)\,dt`,motion(m`$v(t)=t-3$、$0\le t\le5$ の変位は？`),m`負の速度も符号を保って足します。$\int_0^5(t-3)\,dt=\left[\frac{t^2}2-3t\right]_0^5=-\frac52$ メートルです。`),
 s("distance","折り返しで分けて足す",m`道のりは連続な速度の絶対値を積分します。指定時間全体の符号を調べ、負の区間では速度を反転します。`,m`D=\int_a^b|v(t)|\,dt`,motion(m`$v(t)=t-3$、$0\le t\le5$ の道のりは？`),m`$t=3$ で速度の符号が変わるので、$-\int_0^3(t-3)\,dt+\int_3^5(t-3)\,dt=\frac92+2=\frac{13}2$ メートルです。`)],[
 withResult(q("displacement",m`初めの位置が $3$ メートル、終わりの位置が $1$ メートルなら変位は？`,m`$-2$ メートル。`,
  m`位置が小さくなったとき、変位の符号はどうなりますか。`,m`終わりの位置から初めの位置を引くので、変位は $1-3=-2$ メートルです。`)),
 withResult(q("distance",m`速度が $-2$ メートル毎秒のとき速さは？`,m`$2$ メートル毎秒。`,m`速度の負号が表すのは、向きですか、大きさですか。`,m`速さは速度の絶対値なので、$|-2|=2$ メートル毎秒です。`))
],[
 withResult(q("displacement",motion(m`$v(t)=t-1$、$0\le t\le3$ の変位は？`),m`$\dfrac32$ メートル。`,
  m`速度は位置の導関数なので、その積分が位置の差である変位になります。`,m`変位は速度の符号を保って積分します。$\int_0^3(t-1)\,dt=\left[\dfrac{t^2}{2}-t\right]_0^3=\dfrac92-3=\dfrac32$ メートルです。`)),
 withResult(q("distance",motion(m`$v(t)=t-1$、$0\le t\le3$ の道のりは？`),m`$\dfrac52$ メートル。`,
  m`向きが変わる時刻を境に、速さ $|t-1|$ を書き分けます。`,m`$t=1$ で負から正に変わるので、速さは折り返すまでが $1-t$、その後が $t-1$。道のりは $\int_0^1(1-t)\,dt+\int_1^3(t-1)\,dt=\dfrac12+2=\dfrac52$ メートルです。`))
],[
 withResult(q("displacement",motion(m`$v(t)=-2$、$0\le t\le3$ の変位は？`),m`$-6$ メートル。`,m`負の向きに進み続けます。`,m`負の向きに毎秒 $2$ メートル進むので、変位は $\int_0^3(-2)\,dt=-6$ メートルです。`)),
 withResult(q("distance",motion(m`$v(t)=-2$、$0\le t\le3$ の道のりは？`),m`$6$ メートル。`,
  m`速度の負号は何を表しますか。道のりで使う量と区別します。`,m`速さは $|-2|=2$ メートル毎秒。道のりは $\int_0^3 2\,dt=6$ メートルです。`)),
 withResult(q("displacement",motion(m`$v(t)=2t$、$0\le t\le2$ の変位は？`),m`$4$ メートル。`,
  m`速度の原始関数を使います。`,m`速度を符号付きで積分すると、変位は $\int_0^2 2t\,dt=[t^2]_0^2=4$ メートルです。`)),
 withResult(q("distance",motion(m`$v(t)=2t$、$0\le t\le2$ の道のりは？`),m`$4$ メートル。`,
  m`速度が負になる時間帯があるかを確かめ、速さを積分します。`,m`$0\le t\le2$ で $2t\ge0$ なので、速さも $2t$。道のりは $\int_0^2 2t\,dt=4$ メートルです。`)),
 withResult(q("displacement",motion(m`$v(t)=2-t$、$0\le t\le4$ の変位は？`),m`$0$ メートル。`,
  m`速度の符号を保ちます。`,m`行きと帰りの向きを区別するので、変位は $\int_0^4(2-t)\,dt=\left[2t-\dfrac{t^2}2\right]_0^4=0$ メートルです。`)),
 withResult(q("distance",motion(m`$v(t)=2-t$、$0\le t\le4$ の道のりは？`),m`$4$ メートル。`,
  m`速度が $0$ になるのはいつですか。その前後で速さをどう表しますか。`,m`$t=2$ で速度が正から負に変わり、その後の速さは $t-2$ です。道のりは $\int_0^2(2-t)\,dt+\int_2^4(t-2)\,dt=2+2=4$ メートルです。`))
],[
 withResult(q("displacement",motion(m`$v(t)=1-t$、$0\le t\le3$ の変位は？`),m`$-\dfrac32$ メートル。`,
  m`終わりと初めの位置の差には、速度の向きも反映させます。`,m`速度の符号を保つので、変位は $\int_0^3(1-t)\,dt=\left[t-\dfrac{t^2}{2}\right]_0^3=3-\dfrac92=-\dfrac32$ メートルです。`)),
 withResult(q("distance",motion(m`$v(t)=1-t$、$0\le t\le3$ の道のりは？`),m`$\dfrac52$ メートル。`,
  m`速度が $0$ になるのは何秒後ですか。`,m`$t=1$ で折り返すので、その後の速さは $t-1$。道のりは $\int_0^1(1-t)\,dt+\int_1^3(t-1)\,dt=\dfrac12+2=\dfrac52$ メートルです。`))
],"m3-signed-area");

// The examples retain their original diagrams. These problems change one
// feature at a time without changing the student's review family.
const noCrossing=q("split-setup",m`$y=x^2$ と $y=1$ の間の $0\le x\le\dfrac12$ の面積を、区間を分ける必要があるか判断して積分で表しなさい。`,
 m`分ける必要はなく、$\displaystyle\int_0^{\frac12}(1-x^2)\,dx$。`,
 m`二つのグラフの交点は、指定された区間内にありますか。`,
 m`$x^2=1$ の解 $x=\pm1$ はどちらも区間外。$0\le x^2\le\dfrac14$ なので、直線が上です。`);
const lowerAxisSetup=shiftedVolume({axis:-2,lower:"zero"},
 q("shifted-setup",m`$0\le x\le1$、$0\le y\le x$ の領域を $y=-2$ のまわりに回した体積を積分で表しなさい。`,
  m`$\pi\int_0^1\bigl((x+2)^2-4\bigr)\,dx$。`,
  m`回転軸から遠いのは、上の境界と下の境界のどちらですか。`,
  m`外側の円から穴の面積を引くと、断面積は $\pi\{(x+2)^2-2^2\}$。体積は $\pi\int_0^1\bigl((x+2)^2-4\bigr)\,dx$ です。`));
const cubicInnerRadius=q("washer-value",m`$0\le x\le1$、$x^3\le y\le x$ の領域を $x$ 軸のまわりに回した体積は？`,
 m`$\dfrac{4\pi}{21}$。`,m`$x$ 軸から遠い境界と近い境界はどちらですか。`,
 m`$[0,1]$ では $x\ge x^3\ge0$。外半径 $x$、内半径 $x^3$ より、$\pi\int_0^1(x^2-x^6)\,dx=\pi\left(\dfrac13-\dfrac17\right)$。`);
const heightRange=chapterTask("rotation-setup",
 m`$0\le x\le2$、$x^2+2\le y\le6$ の領域を $y$ 軸のまわりに回します。横に切り、体積を積分で表しなさい。`,
 m`高さ $y$ を決めると、横の線分の右端はどこに来ますか。`,
 m`$2\le y\le6$ で $x^2\le y-2$ です。$x\ge0$ なので、横に切った線分の右端は $x=\sqrt{y-2}$ です。`,
 {title:"",text:m`$y$ 軸から右端までが半径です。断面積 $\pi(y-2)$ を高さで積分します。`,tex:m`V=\pi\int_2^6(y-2)\,dy`});
const verticalRadii=q("vertical-washer-value",m`$0\le y\le1$、$y^2\le x\le y$ の領域を $y$ 軸のまわりに回した体積は？`,
 m`$\dfrac{2\pi}{15}$。`,m`高さ $y$ を固定すると、$y$ 軸から左右の端までの距離は？`,
 m`$[0,1]$ では $y\ge y^2\ge0$。外半径 $y$、内半径 $y^2$ より、$\pi\int_0^1(y^2-y^4)\,dy=\pi\left(\dfrac13-\dfrac15\right)$。`);
const retracedSegment=q("param-length",m`$t$ が $-1$ から $1$ まで増えるとき、点 $(3t^2,4t^2)$ が進んだ長さの合計と、重なりを一度だけ数えた図形の長さを求めなさい。`,
 m`進んだ長さは $10$、図形の長さは $5$。`,
 m`$t=-1,0,1$ の順に、点はどこを通りますか。`,
 m`$t^2$ が $1$ から $0$ に減り、再び $1$ に戻るので、点は $(3,4)$ と原点の間を往復します。速さは $\sqrt{(6t)^2+(8t)^2}=10|t|$。片道は $\int_0^1 10t\,dt=5$ なので、往復はその $2$ 倍です。`);
const leftwardCurve=strip(powerPath(1,1,true,3),m`$x$ は $1$ から $0$ に減るので、帯の幅は $-\Delta x$ です。`,
 q("param-area-direction",m`$x=1-t^3$、$y=t$、$0\le t\le1$ の曲線と両座標軸で囲まれる面積を $t$ の積分で表しなさい。`,
 m`$-\int_0^1t(-3t^2)\,dt$。`,m`$t$ が $0$ から $1$ に増えるとき、点は左右どちらへ動きますか。`,
 m`$dx=-3t^2\,dt$。高さ $t$ に $-dx$ を掛けて足します。`));
const stopEarly=motion(m`$v(t)=2-t$、$0\le t\le3$ の`);
const netMotion=withResult(q("displacement",stopEarly+"変位は？",m`$\dfrac32$ メートル。`,
  m`折り返した後の移動は、位置の変化にどう影響しますか。`,m`$t=2$ を過ぎると負の向きです。速度の符号を保つと、変位は $\int_0^3(2-t)\,dt=\left[2t-\dfrac{t^2}2\right]_0^3=6-\dfrac92=\dfrac32$ メートルです。`));
const totalMotion=withResult(q("distance",stopEarly+"道のりは？",m`$\dfrac52$ メートル。`,
  m`向きが変わるのは何秒後ですか。`,m`$t=2$ で折り返し、その後の速さは $t-2$。道のりは $\int_0^2(2-t)\,dt+\int_2^3(t-2)\,dt=2+\dfrac12=\dfrac52$ メートルです。`));
const newOuterRadius=q("washer-setup",m`$0\le x\le1$、$x^2\le y\le\sqrt x$ の領域を $x$ 軸のまわりに回した体積を積分で表しなさい。`,
 m`$\pi\int_0^1(x-x^4)\,dx$。`,m`二つの半径をそれぞれ二乗すると？`,
 m`$[0,1]$ では $\sqrt x\ge x^2\ge0$。外半径 $\sqrt x$ の二乗は $x$、内半径 $x^2$ の二乗は $x^4$ です。`);
const axisBelow=shiftedVolume({axis:-1,lower:"square"},
 q("shifted-value",m`$0\le x\le1$、$x^2\le y\le x$ の領域を $y=-1$ のまわりに回した体積は？`,
  m`$\dfrac{7\pi}{15}$。`,m`回転軸から二つの境界までの距離を測ると？`,
  m`体積は $\pi\int_0^1(2x-x^2-x^4)\,dx=\pi\left(1-\dfrac13-\dfrac15\right)=\dfrac{7\pi}{15}$ です。`),
 m`二乗の差は $(x+1)^2-(x^2+1)^2=2x-x^2-x^4$。これに $\pi$ を掛けると断面積です。`);
const concaveParabola=q("length-setup",m`曲線 $y=3-x^2$ のうち、$-1\le x\le1$ の部分の長さを積分で表しなさい。`,
 m`$\displaystyle\int_{-1}^1\sqrt{1+4x^2}\,dx$。`,
 m`傾きの符号が変わるとき、弧長の式の根号の中はどうなりますか。`,
 m`$y'=-2x$。傾きは $x=0$ で符号が変わりますが、弧長にはその二乗 $4x^2$ が入るので、区間を分ける必要はありません。`);
export const math3ApplicationCheckSelection=[
 ["signed-area","practice-3","review-1"],["signed-area","practice-4","review-2"],
 ["between-curves","practice-3","review-1"],["between-curves","practice-4","review-2"],
 ["area-splitting","practice-1","review-1",noCrossing],["area-splitting","practice-2","review-2"],
 ["horizontal-area","practice-1","review-1"],["horizontal-area","practice-2","review-2"],
 ["cross-section-volume","practice-1","review-1"],["cross-section-volume","practice-4","review-2"],
 ["disk-volume","practice-3","review-1"],["disk-volume","practice-4","review-2"],
 ["washer-volume","practice-5","review-3",lowerAxisSetup],["washer-volume","practice-2","review-2",cubicInnerRadius],
 ["rotation-direction","practice-5","review-1",heightRange],["rotation-direction","practice-4","review-4",verticalRadii],
 ["graph-length","practice-1","review-1",concaveParabola],["graph-length","practice-4","review-2"],
 ["parametric-length","practice-3","review-1"],["parametric-length","practice-2","review-2",retracedSegment],
 ["parametric-area","practice-5","review-1",leftwardCurve],["parametric-area","practice-6","review-2"],
 ["displacement-distance","practice-5","review-1",netMotion],["displacement-distance","practice-6","review-2",totalMotion],
 ["washer-volume","practice-1","review-1",newOuterRadius],["washer-volume","practice-6","review-4",axisBelow],
 ["rotation-direction","practice-6","review-2"],["rotation-direction","practice-3","review-3"]
] as const;
function picked(slug:string,key:string,variant?:Q):Q{
 const a=math3Chapter8Exercises.find(e=>e.id==="m3-"+slug+"-"+key+"-v1");
 if(!a)throw new Error("Missing application question: "+slug+" "+key);
 if(variant&&variant.family!==a.family)throw new Error("Application practice family mismatch: "+slug+" "+key);
 const item=variant??copyCalculation(a);
 return {...item,family:slug+"-"+a.family};
}
const chapterRepairs=[
 s("washer-volume-shifted-setup","軸の位置から外側を決める",
  m`$0\le x\le1$、$0\le y\le x$ を $y=2$ のまわりに回すと、軸は上にあります。外半径は $2$、内半径は $2-x$ です。`,
  m`V=\pi\int_0^1\bigl(2^2-(2-x)^2\bigr)\,dx`,
  m`$0\le x\le1$、$0\le y\le x$ の領域を $y=-3$ のまわりに回した立体の体積を、積分の式で表しなさい。`,
  m`軸が下に移るので、外半径は $x+3$、内半径は $3$。体積は $\pi\int_0^1\bigl((x+3)^2-9\bigr)\,dx$。`),
 s("parametric-length-param-length","同じ部分を何度通るか",
  m`座標が連続微分可能なら、速さを積分すると進んだ長さが出ます。図形の長さを求めるときは、一度だけたどる区間を選びます。`,
  m`L=\int_a^b\sqrt{x'(t)^2+y'(t)^2}\,dt`,
  m`$t$ が $-1$ から $1$ まで増えるとき、点 $(t^2,0)$ が進んだ長さと図形の長さは？`,
  m`速さは $2|t|$。$(1,0)$ と原点を往復します。片道は $\int_0^1 2t\,dt=1$。進んだ長さは $2$、図形の長さは $1$ です。`)
];
const supplements=math3Chapter8Lessons.flatMap(l=>l.supplements.map(item=>{
 const id=l.slug.slice(3)+"-"+item.id;
 return chapterRepairs.find(s=>s.id===id)??{...item,id};
}));
// Compare the same two graphs. A height is a difference, a washer is
// a difference of two areas. Keep the setup separate from evaluating it.
const splitSetup="area-splitting-split-setup",washerValue="washer-volume-washer-value";
const splitExample=chapterTask(splitSetup,
 m`$-1\le x\le3$ で、$y=x^2$ と $y=2x$ の間の面積を積分で表しなさい。`,
 m`縦の線分の長さは、上の値から下の値を引いた差です。どこで上下が替わりますか。`,
 m`差を因数分解すると $x^2-2x=x(x-2)$。$0<x<2$ で負なので、ここだけ直線が上です。`,
 {title:"",text:m`$0,2$ で分け、どの区間でも高さが負にならない順に引きます。`,
  tex:m`\begin{aligned}S={}&\int_{-1}^0(x^2-2x)\,dx\\&+\int_0^2(2x-x^2)\,dx\\&+\int_2^3(x^2-2x)\,dx\end{aligned}`});
const washerExample=chapterTask(washerValue,
 m`$0\le x\le2$ で $x^2\le y\le2x$ の領域を $x$ 軸のまわりに回します。体積を求めなさい。`,
 m`縦の線分を回します。両端はそれぞれどんな円を描きますか。`,
 {title:"",drawing:{kind:"washer",task:"diagonal"},
  text:m`$x$ 軸から測ると、外半径は $R=2x$、内半径は $r=x^2$ です。`},
 {title:"",text:m`外側の円の面積から穴の面積を引きます。$x=1$ なら $4\pi-\pi=3\pi$ です。`,tex:m`A(x)=\pi(R^2-r^2)=\pi(4x^2-x^4)`},
 {title:"",text:m`断面積を積分します。`,
  tex:m`\begin{aligned}V&=\pi\int_0^2(4x^2-x^4)\,dx\\&=\pi\left[\frac43 x^3-\frac15 x^5\right]_0^2\\&=\pi\left(\frac{32}3-\frac{32}5\right)=\frac{64\pi}{15}\end{aligned}`});
const chapterGuides=[
 chapterTask(splitSetup,
  m`$-1\le x\le3$ で、$y=x^2$ と $y=4$ の間の面積を積分で表しなさい。`,
  m`交点のうち、指定区間に入るのはどれですか。`,
  m`$x^2=4$ の解は $\pm2$。区間内は $2$ だけです。その左では直線が上、右では放物線が上です。`,
  {title:"",text:m`$x=2$ で引く順を替えます。`,
   tex:m`\begin{aligned}S={}&\int_{-1}^2(4-x^2)\,dx\\&+\int_2^3(x^2-4)\,dx\end{aligned}`}),
 chapterTask(washerValue,
  m`$0\le x\le2$ で $x^2\le y\le4$ の領域を $x$ 軸のまわりに回します。体積を求めなさい。`,
  m`回転軸からの距離が変わらないのは、どちらの端ですか。`,
  {title:"",drawing:{kind:"washer",task:"level"},
   text:m`$0\le x^2\le4$ なので、外半径は $R=4$、内半径は $r=x^2$。図は $x=1$ の断面です。`},
  m`外の円の面積から穴の面積を引きます。断面積は $\pi(4^2-(x^2)^2)=\pi(16-x^4)$ です。`,
  m`体積は $\pi\int_0^2(16-x^4)\,dx=\pi\left(32-\frac{32}{5}\right)=\frac{128\pi}{5}$ です。`),
];
add("integral-applications-check","積分の応用の総確認","何を足すかを先に決めると、帯の高さ・断面積・速さを選べます。",[
 m`面積なら帯の長さ、体積なら断面積、曲線の長さなら小線分、道のりなら速さを考えます。図形や運動の範囲を決め、一片の量を積分します。`,
 m`上下・左右・回転軸・進む向きを確かめます。求めた量が面積・体積・長さなら非負か、変位なら向きと合う符号かを確認します。`
],m`式を立てる問題では、式とその根拠を示します。計算する問題では、区間と条件を保って最後まで求めます。`,[
 {...ex("上下の入れ替わりで区切る",splitExample),id:"three-strips"},
 ex("線分を回して断面を作る",washerExample)
],supplements,[picked("horizontal-area","ready-1"),picked("disk-volume","ready-1")],chapterGuides,
 math3ApplicationCheckSelection.map(([slug,p,,variant])=>picked(slug,p,variant)),math3ApplicationCheckSelection.map(([slug,,r])=>picked(slug,r)),"m3-displacement-distance",{example:"three-strips",position:"after"});
