import type {Lesson,Exercise,Example} from "./lessons";
const m=String.raw;
type Q={family:string;prompt:string;answer:string;hint:string;working:string};
const q=(family:string,prompt:string,answer:string,hint:string,working:string):Q=>({family,prompt,answer,hint,working});
const ex=(title:string,a:Q):Example=>({title,prompt:a.prompt,steps:[{title:"着目する",text:a.hint},{title:"途中式",text:a.working},{title:"答え",text:a.answer}]});
type S=Lesson["supplements"][number];
const s=(id:string,title:string,text:string,tex:string,check:string,answer:string):S=>({id,title,text,tex,check,answer});
export const math3Chapter7Lessons:Lesson[]=[];
export const math3Chapter7Exercises:Exercise[]=[];
export const math3DefiniteOrder=["definite-meaning","endpoint-evaluation","integral-properties","dummy-variable","definite-substitution","definite-parts","integral-symmetry","integral-function","moving-endpoints","riemann-sums","integral-bounds"].map(x=>"m3-"+x);
function add(slug:string,title:string,description:string,introduction:string[],rule:string,examples:Example[],supplements:S[],ready:Q[],guided:Q[],practice:Q[],review:Q[],prerequisite:string){
 const l:Lesson={slug:"m3-"+slug,title,description,basicsTitle:title,subject:"数学III",chapter:"定積分",introduction,rule,examples,supplements,guidedAfterExamples:true,prerequisites:[{slug:prerequisite,label:"関連する基礎"}]};
 math3Chapter7Lessons.push(l);
 for(const [stage,items] of [["ready",ready],["guided",guided],["practice",practice],["review",review]] as const)items.forEach((a,i)=>math3Chapter7Exercises.push({id:l.slug+"-"+stage+"-"+(i+1)+"-v1",lesson:l.slug,stage,family:a.family,repair:a.family,kind:"paper",answerInSteps:true,prompt:a.prompt,answer:a.answer,hints:[a.hint],steps:[{title:"考えて進める",text:a.working},{title:"答え",text:a.answer}]}));
}
add("definite-meaning","不定積分と定積分","定積分は両端での原始関数の差なので、積分定数が消えて一つの数になります。",[
 m`$\int 2x\,dx=x^2+C$ は、微分すると $2x$ になる関数の集まりです。一方、$\int_0^1 2x\,dx=[x^2]_0^1=1$ は、区間を決めて得られる一つの数です。`,
 m`$f$ が $[a,b]$ で連続で、$F'=f$ なら、$\int_a^b f(x)\,dx=F(b)-F(a)$ で計算できます。$[F(x)]_a^b$ はこの差の略記です。原始関数の定数は差で消えます。`,
 m`$a<b$ のとき、グラフが軸の上にあれば定積分は面積と一致し、下にあればその部分は負に数えます。上下にまたがる場合、面積の合計とは限りません。`
],m`不定積分は原始関数の集まり。定積分は原始関数の両端での値の差なので、積分定数が消えます。`,[
 ex("同じ式でも答えの種類が違う",q("meaning",m`$\int2x\,dx$ と $\int_0^1 2x\,dx$ を求め、違いを述べなさい。`,m`前者は $x^2+C$ という関数の集まり、後者は数 $1$。`,m`不定積分は原始関数を求め、定積分はその両端での値の差を求めます。`,m`$(x^2)'=2x$。定積分では $[x^2]_0^1=1-0=1$。`)),
 ex("定数は差で消える",q("value",m`$F(x)=x^2+5$ を使って $\int_0^2 2x\,dx$ を求めなさい。`,m`$4$。`,m`$F(2)$ と $F(0)$ を両方計算します。`,m`$F'=2x$ なので $(4+5)-(0+5)=4$。`))
],[s("meaning","答えの種類",m`不定積分は原始関数の集まり、上下端の決まった定積分は一つの数です。`,m`\int_0^1 2x\,dx=1`,m`$\int1\,dx$ と $\int_0^2 1\,dx$ の違いは？`,m`不定積分は原始関数全体を表す $x+C$。定積分は両端の差で、$(2+C)-(0+C)=2$ と定まります。`),
 s("value","原始関数の差",m`連続な被積分関数の原始関数を選び、上端と下端での値を引きます。定数は相殺されます。`,m`(F(b)+C)-(F(a)+C)=F(b)-F(a)`,m`$\int_1^2 2x\,dx$ は？`,m`$2x$ の原始関数は $x^2$ なので、$[x^2]_1^2=4-1=3$ です。`)],[
 q("meaning",m`$\int3\,dx=3x+C$ の $C$ は何ですか。`,m`任意の積分定数。`,m`定数を微分するとどうなりますか。`,m`$(3x+C)'=3$ で、定数を自由に加えられます。`),
 q("value",m`$F(x)=x^2$ のとき $F(2)-F(1)$ は？`,m`$3$。`,m`先に各関数値を求めます。`,m`$4-1=3$。`)
],[
 q("meaning",m`$\int3\,dx$ と $\int_0^2 3\,dx$ を求め、種類を区別しなさい。`,m`$3x+C$ は関数の集まり、$6$ は数。`,m`微分して $3$ になる関数を考えます。積分区間を指定したときは、何の差を取りますか。`,m`どんな定数 $C$ でも $(3x+C)'=3$ です。両端の差を取ると $[3x+C]_0^2=(6+C)-C=6$ です。`),
 q("value",m`$F=x^3+2$ を使い $\int_0^1 3x^2\,dx$ を求めなさい。`,m`$1$。`,m`$F'=3x^2$ なので、$F(1)-F(0)$ で計算できます。`,m`$(1+2)-(0+2)=1$。`)
],[
 q("meaning",m`$\int_0^1 1\,dx=1+C$ は適切ですか。`,m`不適切。答えは $1$。`,m`原始関数 $x+C$ に上端と下端を代入します。差を取ると $C$ はどうなりますか。`,m`$[x+C]_0^1=(1+C)-(0+C)=1$ です。定数は差で消えます。`),
 q("value",m`$\int_0^2 1\,dx$ を求めなさい。`,m`$2$。`,m`$1$ の原始関数を使います。`,m`$[x]_0^2=2-0=2$。`),
 q("meaning",m`$\int_0^1(-2)\,dx$ は面積 $2$ と同じ値ですか。`,m`同じではなく、定積分は $-2$。`,m`グラフは横軸の上と下のどちらですか。定積分の符号を考えます。`,m`$[-2x]_0^1=-2$ です。横軸の下なので、定積分は面積 $2$ と逆の符号です。`),
 q("value",m`$F=x^2-7$ で $\int_1^3 2x\,dx$ を求めなさい。`,m`$8$。`,m`$F'=2x$ なので、$F(3)-F(1)$ を求めます。`,m`$(9-7)-(1-7)=2-(-6)=8$。`),
 q("meaning",m`$\int x^2\,dx$ と $\int_0^1 x^2\,dx$ の答えを区別しなさい。`,m`$\dfrac{x^3}{3}+C$ と $\dfrac13$。前者は関数の集まり、後者は数。`,m`不定積分は原始関数に $C$ を加え、定積分は原始関数の両端での差を取ります。`,m`$\left[\dfrac{x^3}{3}\right]_0^1=\dfrac13$。`),
 q("value",m`$\int_0^1 (2x+1)\,dx$ を求めなさい。`,m`$2$。`,m`各項を積分します。`,m`$[x^2+x]_0^1=2$。`)
],[
 q("meaning",m`$\int2\,dx$ と $\int_1^3 2\,dx$ の違いを答えなさい。`,m`$2x+C$ は関数の集まり、$4$ は数。`,m`原始関数は $2x$。不定積分は $C$ を加え、定積分は $[2x]_1^3$ を計算します。`,m`$[2x]_1^3=6-2=4$。`),
 q("value",m`$F=x^3-4$ で $\int_1^2 3x^2\,dx$ を求めなさい。`,m`$7$。`,m`$F'=3x^2$ なので、$F(2)-F(1)$ を求めます。`,m`$(8-4)-(1-4)=7$。`)
],"m3-antiderivative-constant");

add("endpoint-evaluation","原始関数と両端の値","原始関数に下端を入れた値は、括弧でまとめて引きます。",[
 m`$[F(x)]_a^b$ は $F(b)-F(a)$ です。下端が負の数のときも、まず $F(a)$ を括弧にまとめます。`,
 m`例えば $\int_{-1}^1(2x+1)\,dx=[x^2+x]_{-1}^1=(1+1)-(1-1)=2$。積分後の式の各項に両端を代入します。`,
 m`計算前に被積分関数が区間全体で連続か調べます。$\dfrac1x$ は $0$ で未定義なので、$\int_{-1}^1\dfrac1x\,dx$ にこの公式をそのまま使えません。この章ではそのような積分は扱いません。`
],m`端だけでなく区間の途中も調べ、上端の値から下端の値全体を引きます。`,[
 ex("負の下端を括弧で扱う",q("endpoints",m`$\int_{-1}^2(2x-1)\,dx$ を求めなさい。`,m`$0$。`,m`原始関数 $F(x)=x^2-x$ の $F(2)-F(-1)$ を求めます。`,m`$(4-2)-(1+1)=2-2=0$。`)),
 ex("ゼロをまたがないか",q("domain",m`$\int_1^2\dfrac1x\,dx$ と $\int_{-1}^1\dfrac1x\,dx$ に、連続関数の定積分公式を使えますか。`,m`前者は使えて $\log2$。後者は使えません。`,m`分母がゼロになる点が区間にあるかを見ます。`,m`$[1,2]$ では連続で $[\log x]_1^2=\log2$。$[-1,1]$ には未定義点 $0$ があります。`))
],[s("endpoints","下端を丸ごと引く",m`連続な関数の原始関数を求め、代入後の下端全体を括弧に入れます。`,m`[x^2-x]_{-1}^1=(1-1)-(1+1)=-2`,m`$\int_{-1}^1(2x-1)\,dx$ は？`,m`$-2$。下端の $(-1)^2-(-1)=2$ を引きます。`),
 s("domain","区間内の未定義点",m`分母ゼロや対数の真数条件を区間全体で確認します。未定義点をまたいで両端だけ引くことはできません。`,m`\int_1^2\frac1{x+1}\,dx=\log3-\log2`,m`$\int_{-2}^0\frac1{x+1}\,dx$ は、$\log|x+1|$ の両端の値の差で計算できますか。`,m`使えません。区間内の $x=-1$ で分母がゼロです。`)],[
 q("endpoints",m`$F=x^2-x$ の $F(-2)$ は？`,m`$6$。`,m`負の数を括弧で代入します。`,m`$(-2)^2-(-2)=4+2=6$。`),
 q("domain",m`$\dfrac1{x-1}$ が未定義となる値は？`,m`$x=1$。`,m`分母がいくつになると割り算ができませんか。`,m`$x-1=0$。`)
],[
 q("endpoints",m`$\int_{-1}^1(3x^2-2)\,dx$ を求めなさい。`,m`$-2$。`,m`$x^3-2x$ の下端の値を括弧にします。`,m`$(1-2)-(-1+2)=-1-1=-2$。`),
 q("domain",m`$\int_2^3\dfrac1{x-1}\,dx$ と $\int_0^2\dfrac1{x-1}\,dx$ に、連続関数の定積分を原始関数の差で求める公式を使えますか。`,m`前者は使えて $\log2$、後者は使えません。`,m`区間に $1$ が含まれるかを調べます。`,m`前者は $[\log(x-1)]_2^3=\log2$。後者には未定義点 $1$ があります。`)
],[
 q("endpoints",m`$\int_{-2}^0(2x+3)\,dx$ は？`,m`$2$。`,m`原始関数 $F(x)=x^2+3x$ の $F(0)-F(-2)$ を求めます。`,m`$[x^2+3x]_{-2}^0=0-(4-6)=2$。`),
 q("domain",m`$\int_{-2}^{-1}\dfrac1x\,dx$ に、原始関数の両端での値の差を使えますか。使えるなら値を求めなさい。`,m`使えます。$-\log2$。`,m`分母が $0$ になる点は積分区間にありますか。`,m`区間全体で $x<0$ なので連続です。$[\log|x|]_{-2}^{-1}=\log1-\log2=-\log2$ です。`),
 q("endpoints",m`$\int_0^{\pi}\sin x\,dx$ は？`,m`$2$。`,m`$(-\cos x)'=\sin x$ なので、$[-\cos x]_0^\pi$ を計算します。`,m`$[-\cos x]_0^\pi=-(-1)-(-1)=2$。`),
 q("domain",m`$\int_0^1\dfrac1x\,dx$ に、連続関数の定積分を原始関数の差で求める公式を使えますか。`,m`使えません。下端 $0$ で未定義です。`,m`下端 $x=0$ で分母を確かめます。`,m`$\log0$ は定義されず、区間全体での連続性もありません。`),
 q("endpoints",m`$\int_0^{\log2}e^x\,dx$ は？`,m`$1$。`,m`$e^{\log2}=2$ を使います。`,m`$[e^x]_0^{\log2}=2-1=1$。`),
 q("domain",m`$\int_0^1\dfrac1{x+2}\,dx$ に、原始関数の両端での値の差を使えますか。使えるなら値を求めなさい。`,m`使えます。$\log3-\log2$。`,m`区間内で分母 $x+2$ がとる最小の値は何ですか。`,m`$x+2\ge2$ なので連続。$[\log(x+2)]_0^1=\log3-\log2$。`)
],[
 q("endpoints",m`$\int_{-1}^2 3x^2\,dx$ は？`,m`$9$。`,m`原始関数は $x^3$ なので、$2^3-(-1)^3$ を求めます。`,m`$[x^3]_{-1}^2=8-(-1)=9$。`),
 q("domain",m`$\int_{-1}^1\dfrac1{x+2}\,dx$ に、原始関数の両端での値の差を使えますか。使えるなら値を求めなさい。`,m`使えます。$\log3$。`,m`分母が $0$ になる点と、積分区間の位置を比べます。`,m`$x=-2$ は区間外なので、区間全体で連続です。$[\log(x+2)]_{-1}^1=\log3-\log1=\log3$ です。`)
],"m3-definite-meaning");

add("integral-properties","積分区間と基本性質","隣り合う区間をつなぐと積分は和になり、両端を逆にすると符号が変わります。",[
 m`区間全体で $f,g$ は連続、$c$ は定数とします。$\int_a^b(cf+g)\,dx=c\int_a^b f\,dx+\int_a^b g\,dx$。和と定数倍は項ごとに扱えます。`,
 m`$\int_b^a f(x)\,dx=-\int_a^b f(x)\,dx$、$\int_a^a f(x)\,dx=0$。両端を交換すると、原始関数の差が $F(b)-F(a)$ から $F(a)-F(b)$ に変わります。`,
 m`連続な $f$ の積分を途中の点 $c$ で分けると $\int_a^c f\,dx+\int_c^b f\,dx=\int_a^b f\,dx$。途中で分けても、向きを保って足せば元の積分に戻ります。`
],m`式の係数と積分区間の向きをそれぞれ確かめます。`,[
 ex("和と定数倍",q("linearity",m`$\int_0^1 f(x)\,dx=2$、$\int_0^1 g(x)\,dx=-1$ のとき、$\int_0^1(3f(x)-g(x))\,dx$ は？ 両関数は連続とします。`,m`$7$。`,m`同じ区間なので項別に分けます。`,m`$3\cdot2-(-1)=7$。`)),
 ex("区間の向きを反転する",q("orientation",m`連続な $f$ について $\int_1^3 f(x)\,dx=4$。$\int_3^1 f(x)\,dx$ は？`,m`$-4$。`,m`上下端を交換すると原始関数の差が逆になり、符号が反転します。`,m`$F(1)-F(3)=-(F(3)-F(1))$ です。`)),
 ex("残りの区間を取り出す",q("split",m`連続な $f$ について $\int_0^3 f(x)\,dx=5$、$\int_0^1 f(x)\,dx=2$。$\int_1^3 f(x)\,dx$ は？`,m`$3$。`,m`全体を二つに分けた式を書きます。`,m`$5=2+\int_1^3 f(x)\,dx$ なので $5-2=3$。`))
],[s("linearity","同じ区間で項別に",m`連続な関数の和・定数倍は、同じ区間の定積分の和・定数倍にできます。積には一般に使えません。`,m`\int_a^b cf\,dx=c\int_a^b f\,dx`,m`$\int_0^1f\,dx=3$ なら $\int_0^1(-2f)\,dx$ は？`,m`$-6$。定数 $-2$ を外に出します。`),
 s("linearity-scope","和の性質を積へ使わない",m`連続関数でも、積の積分は一般に積分の積とは一致しません。両方を別々に計算して比べます。`,m`\int_{-1}^{1}x^2\,dx,\qquad\left(\int_{-1}^{1}x\,dx\right)^2`,m`$[-1,1]$ で $x$ の二乗を積分した値と、$x$ を積分してから二乗した値は等しいですか。`,m`前者は $\left[\frac{x^3}3\right]_{-1}^1=\frac23$。後者は $\left(\left[\frac{x^2}2\right]_{-1}^1\right)^2=0$ です。`),
 s("orientation","両端の交換",m`連続関数の定積分で、両端を交換すると符号が反転します。同じ端ならゼロです。`,m`\int_b^a f\,dx=-\int_a^b f\,dx`,m`$\int_0^2 f\,dx=5$ なら $\int_2^0 f\,dx$ は？`,m`積分区間の両端を入れ替えると符号が変わるので、$-\int_0^2 f\,dx=-5$ です。`),
 s("split","区間の加法",m`連続関数を同じ向きの区間に分け、合計から既知部分を引きます。`,m`\int_0^3 f\,dx=\int_0^1 f\,dx+\int_1^3 f\,dx`,m`連続な関数 $f$ で $\int_0^3 f\,dx=7$、$\int_0^1 f\,dx=4$ のとき、$\int_1^3 f\,dx$ は？`,m`$\int_0^3 f\,dx=\int_0^1 f\,dx+\int_1^3 f\,dx$ なので、$\int_1^3 f\,dx=7-4=3$ です。`)],[
 q("linearity",m`$\int_0^1 2x\,dx$ を定数倍の性質で書き換えなさい。`,m`$2\int_0^1 x\,dx$。`,m`定数だけを外へ出します。`,m`$2$ は積分変数によらないので外へ出せます。`),
 q("orientation",m`連続な $f$ について $\int_2^2 f(x)\,dx$ は？`,m`$0$。`,m`上端と下端が同じなら、原始関数の同じ値を引きます。`,m`$F(2)-F(2)=0$。`)
],[
 q("linearity",m`連続な $f,g$ について $\int_0^1 f\,dx=3$、$\int_0^1 g\,dx=2$。$\int_0^1(f-2g)\,dx$ は？`,m`$-1$。`,m`和と定数倍の性質から、$\int_0^1 f\,dx-2\int_0^1g\,dx$ に分けます。`,m`$3-2\cdot2=-1$。`),
 q("orientation",m`$\int_0^2 x\,dx=2$ を用い $\int_2^0 x\,dx$ を求めなさい。`,m`$-2$。`,m`上下端を交換すると定積分の符号が反転します。`,m`$\int_2^0 x\,dx=-\int_0^2 x\,dx=-2$。`),
 q("split",m`連続な $f$ について $\int_0^4f\,dx=6$、$\int_0^2f\,dx=1$。$\int_2^4 f\,dx$ は？`,m`$5$。`,m`全体から最初の部分を引きます。`,m`$6=1+\int_2^4 f\,dx$。`)
],[
 q("linearity",m`連続な $f$ について $\int_0^2 f\,dx=3$。$\int_0^2(2f+1)\,dx$ は？`,m`$8$。`,m`定数関数 $1$ の積分は区間の長さです。`,m`$2\cdot3+[x]_0^2=6+2=8$。`),
 q("linearity-scope",m`$\int_0^1 x^2\,dx$ は $\left(\int_0^1x\,dx\right)^2$ と等しいですか。`,m`等しくありません。$\dfrac13$ と $\dfrac14$。`,m`和の性質を積へ使えるか、実際に計算します。`,m`$\int_0^1x^2\,dx=\dfrac13$、$\int_0^1x\,dx=\dfrac12$。二乗は $\dfrac14$ です。`),
 q("orientation",m`$\int_3^1 2\,dx$ は？`,m`$-4$。`,m`向きを戻してから符号を変えます。`,m`$-\int_1^3 2\,dx=-4$。`),
 q("orientation",m`$\int_1^0 e^x\,dx$ は？`,m`$1-e$。`,m`$[F]_1^0=F(0)-F(1)$ なので、$e^0-e^1$ を求めます。`,m`$[e^x]_1^0=1-e$。`),
 q("split",m`連続な $f$ について $\int_0^1 f\,dx=-2$、$\int_1^3 f\,dx=5$。$\int_0^3 f\,dx$ は？`,m`$3$。`,m`区間の加法より、$\int_0^3f\,dx=\int_0^1f\,dx+\int_1^3f\,dx$ です。`,m`$-2+5=3$。`),
 q("split",m`連続な $f$ について $\int_0^3 f\,dx=4$、$\int_0^1 f\,dx=6$。$\int_1^3 f\,dx$ は？`,m`$-2$。`,m`区間の加法より、$\int_1^3f\,dx=\int_0^3f\,dx-\int_0^1f\,dx$ です。`,m`$4-6=-2$。`)
],[
 q("linearity",m`連続な $f$ について $\int_1^2 f\,dx=-1$。$\int_1^2(3f+2)\,dx$ は？`,m`$-1$。`,m`定数の積分も加えます。`,m`$3(-1)+2(2-1)=-1$。`),
 q("orientation",m`$\int_2^1 2x\,dx$ は？`,m`$-3$。`,m`上端の値から下端の値を引きます。`,m`$[x^2]_2^1=1-4=-3$。`),
 q("split",m`連続な $f$ について $\int_0^2 f\,dx=7$、$\int_0^1 f\,dx=3$。$\int_1^2 f\,dx$ は？`,m`$4$。`,m`区間をつなぐ式を書きます。`,m`$7=3+\int_1^2 f\,dx$。`),
 q("linearity-scope",m`$\int_0^2x^2\,dx$ と $\left(\int_0^2x\,dx\right)^2$ は等しいですか。`,m`等しくありません。$\dfrac83$ と $4$。`,m`二つの積分を別々に計算します。`,m`左は $\left[\dfrac{x^3}{3}\right]_0^2=\dfrac83$。右は $\left(\left[\dfrac{x^2}{2}\right]_0^2\right)^2=2^2=4$。`)
],"m3-endpoint-evaluation");

add("dummy-variable","積分変数と定数","どの文字が積分の中で動き、どの文字を固定するかを見ます。",[
 m`$\int_0^1 x^2\,dx=\int_0^1 t^2\,dt=\dfrac13$。積分変数の名前をそろえて変えても、値は変わりません。式の中だけで使われるこの文字をダミー変数ともいいます。`,
 m`$\int_0^1 a t\,dt$ では、動くのは $t$ であり、$a$ は $t$ によらない定数です。よって $a\int_0^1t\,dt=\dfrac a2$ です。`,
 m`$\int_0^x t\,dt$ では、上端の $x$ は区間を指定し、中の $t$ は積分変数です。役割を混同しないよう別の文字を使います。`
],m`まず $dx$ や $dt$ を見て、どの文字について積分するかを決めます。`,[
 ex("文字の名前を変える",q("dummy",m`$\int_0^1 x^2\,dx$ を積分変数 $t$ で書き直し、値を求めなさい。`,m`$\int_0^1t^2\,dt=\dfrac13$。`,m`$x$ は両端の間を動く文字です。$x^2$ と $dx$ の両方を同じ文字で書き換えます。`,m`$\left[\dfrac{t^3}{3}\right]_0^1=\dfrac13$。`)),
 ex("外の文字を定数として扱う",q("parameter",m`$x$ を定数として $\int_0^1 xt\,dt$ を求めなさい。`,m`$\dfrac x2$。`,m`$x$ は $t$ によらない定数なので、積分の外へ出せます。`,m`$x\int_0^1t\,dt=x\left[\dfrac{t^2}{2}\right]_0^1=\dfrac x2$。`))
],[s("dummy","式と微小量の文字をそろえる",m`変えるのは積分に使う文字の名前です。中の式と微小量を一緒に変えます。`,m`\int_0^2 x\,dx=\int_0^2 u\,du`,m`$\int_0^1 t^3\,dt$ を $u$ で書くと？`,m`積分変数の名前を変えても区間と値は同じです。$\int_0^1u^3\,du=\frac14$。`),
 s("parameter","積分変数によらない量",m`$dt$ なら、積分中に動くのは $t$ です。他の独立した文字は定数として扱います。`,m`\int_0^2 a\,dt=2a`,m`$\int_0^1(t+2x)\,dt$ は？`,m`$t$ で積分するので $x$ は定数です。$\left[\frac{t^2}{2}+2xt\right]_0^1=\frac12+2x$。`)],[
 q("dummy",m`$\int_0^1 u^2\,du$ の積分変数は？`,m`$u$。`,m`式の最後の $d$ に続く文字は何ですか。`,m`$du$ が $u$ について積分することを示します。`),
 q("parameter",m`$x$ は $t$ によらないとします。$xt$ を $t$ で微分すると？`,m`$x$。`,m`$x$ は定数です。`,m`$x\cdot1=x$。`)
],[
 q("dummy",m`$\int_1^2 x\,dx$ を $u$ で書き直し、計算しなさい。`,m`$\int_1^2u\,du=\dfrac32$。`,m`積分変数の名前だけを変えるので、$x$ と $dx$ を $u$ と $du$ に変え、区間は保ちます。`,m`$\left[\dfrac{u^2}{2}\right]_1^2=2-\dfrac12=\dfrac32$。`),
 q("parameter",m`$a$ を定数として $\int_0^2 at\,dt$ を求めなさい。`,m`$2a$。`,m`$a$ は積分変数 $t$ によらないので、積分の外へ出せます。`,m`$a\left[\dfrac{t^2}{2}\right]_0^2=2a$。`)
],[
 q("dummy",m`$\int_0^1 e^x\,dx$ を $t$ で書き直しなさい。`,m`$\int_0^1e^t\,dt$。`,m`指数の文字も変えます。`,m`$e^x$ を $e^t$、$dx$ を $dt$ に変え、区間 $[0,1]$ は保ちます。`),
 q("parameter",m`$x$ を定数として $\int_0^1x\,dt$ は？`,m`$x$。`,m`一定の値に区間の長さを掛けます。`,m`$[xt]_0^1=x$。`),
 q("dummy",m`$\int_0^1t^2\,dt$ の値に文字 $t$ は残りますか。`,m`残りません。$\dfrac13$。`,m`原始関数を求めた後、$t$ に入れるのは何ですか。`,m`$\left[\dfrac{t^3}{3}\right]_0^1=\dfrac13$。両端の値を入れて差を取ると、積分変数 $t$ は残りません。`),
 q("parameter",m`$x$ を定数として $\int_0^1(t+x)\,dt$ は？`,m`$\dfrac12+x$。`,m`$t$ で積分します。$t$ によって変わる項はどれですか。`,m`$\left[\dfrac{t^2}{2}+xt\right]_0^1=\dfrac12+x$。`),
 q("dummy",m`$\int_0^x t^2\,dt$ を積分変数 $u$ で書き直しなさい。`,m`$\int_0^x u^2\,du$。`,m`区間を指定する $x$ は変えません。`,m`中の $t$ と $dt$ だけを $u$ と $du$ にします。`),
 q("parameter",m`$a$ を定数として $\int_0^1 at^2\,dt$ は？`,m`$\dfrac a3$。`,m`$a$ は $t$ によらない定数なので、積分の外へ出せます。`,m`$a\left[\dfrac{t^3}{3}\right]_0^1=\dfrac a3$。`)
],[
 q("dummy",m`$\int_1^x t\,dt$ を $u$ で書き直しなさい。`,m`$\int_1^x u\,du$。`,m`上端と積分変数の役割は別です。`,m`区間を指定する $x$ はそのままにして、$t$ と $dt$ を $u$ と $du$ に変えます。`),
 q("parameter",m`$x$ を定数として $\int_0^2(t+x)\,dt$ は？`,m`$2+2x$。`,m`定数項も区間の長さを掛けます。`,m`$\left[\dfrac{t^2}{2}+xt\right]_0^2=2+2x$。`)
],"m3-integral-properties");

add("definite-substitution","置換と積分範囲","変数を置き換えたら、両端も新しい変数での値に移します。",[
 m`$\int_0^1 2xe^{x^2}\,dx$ では、指数の中身 $x^2$ の微分が外にある $2x$ です。$t=x^2$ とすれば $dt=2x\,dx$、$x=0,1$ は $t=0,1$ へ移ります。`,
 m`したがって $\int_0^1e^t\,dt=e-1$。新しい変数で積分したら、その変数の端を代入します。元の式に戻してから元の端を代入する方法も正しいですが、途中で混ぜません。`,
 m`$t=1-x$ なら $x=0,1$ は $t=1,0$ です。端の順序を勝手に並べ直さず、$dt=-dx$ の負号と区間の向きを両方保ちます。ここでは被積分関数が連続で、滑らかに置換できる区間を扱います。`
],m`置換の式だけでなく、微小量と下端・上端の対応も書きます。`,[
 ex("中身と微分をまとめる",q("sub-value",m`$\int_0^1 2xe^{x^2}\,dx$ を置換して求めなさい。`,m`$e-1$。`,m`指数 $x^2$ の微分が $2x$ なので、$t=x^2$ として $2x\,dx=dt$ にまとめます。`,m`$dt=2x\,dx$、$x:0\to1$ で $t:0\to1$。$\int_0^1e^t\,dt=[e^t]_0^1=e-1$。`)),
 ex("端の向きも変わる",q("sub-bounds",m`$\int_0^1(1-x)^2\,dx$ を $t=1-x$ で置換し、新しい積分を書きなさい。`,m`$-\int_1^0 t^2\,dt=\int_0^1t^2\,dt$。`,m`$dt=-dx$ と両端を別々に調べます。`,m`$x=0$ で $t=1$、$x=1$ で $t=0$。負号を使って端を反転できます。`))
],[s("sub-value","新しい変数だけで計算",m`区間内で連続な式を置換するとき、微小量を含む積を新しい変数に直し、対応する両端で評価します。`,m`\int_0^1 2x(x^2+1)\,dx=\int_1^2t\,dt`,m`$t=x^2+1$ と置いた後の定積分 $\int_1^2t\,dt$ を計算しなさい。`,m`$\left[\dfrac{t^2}{2}\right]_1^2=\dfrac32$。$t=x^2+1$、$dt=2x\,dx$ を用いました。`),
 s("sub-bounds","端を置換式に代入",m`端の対応は置換式への代入で求めます。新しい変数で小さい端から並べ直すなら積分の符号も変えます。`,m`t=2-x,\quad x:0\to1,\quad t:2\to1`,m`$\int_0^1(2-x)\,dx$ を $t=2-x$ と置いて、$t$ の積分で表しなさい。`,m`$-\int_2^1t\,dt=\int_1^2t\,dt$。$dt=-dx$ です。`)],[
 q("sub-bounds",m`$t=x+1$ とすると $x=0,2$ はそれぞれ何に移りますか。`,m`$t=1,3$。`,m`置換式へ各端を代入します。`,m`$0+1=1$、$2+1=3$。`),
 q("sub-value",m`$t=x^2+1$ のとき $dt$ を $dx$ で表しなさい。`,m`$dt=2x\,dx$。`,m`置換式を微分します。`,m`$\dfrac{dt}{dx}=2x$ です。`)
],[
 q("sub-value",m`$\int_0^1 2x(x^2+1)^2\,dx$ を求めなさい。`,m`$\dfrac73$。`,m`二乗の中身 $x^2+1$ の微分が外の $2x$ なので、$t=x^2+1$ と置きます。`,m`$dt=2x\,dx$、$t:1\to2$。$\int_1^2t^2\,dt=\left[\dfrac{t^3}{3}\right]_1^2=\dfrac73$。`),
 q("sub-bounds",m`$\int_0^2(3-x)^2\,dx$ を $t=3-x$ で置換した積分を書きなさい。`,m`$-\int_3^1t^2\,dt=\int_1^3t^2\,dt$。`,m`端の順序と微分の負号を残します。`,m`$dt=-dx$、$x:0\to2$ で $t:3\to1$。`)
],[
 q("sub-value",m`$\int_0^1\dfrac{2x}{x^2+1}\,dx$ は？`,m`$\log2$。`,m`分母 $x^2+1$ の微分が分子の $2x$ なので、$t=x^2+1$ と置きます。`,m`$t=x^2+1$、$dt=2x\,dx$、$t:1\to2$。$\int_1^2\dfrac1t\,dt=\log2$。真数は正です。`),
 q("sub-bounds",m`$\int_1^2 2x e^{x^2}\,dx$ を $t=x^2$ で置換した式は？`,m`$\int_1^4e^t\,dt$。`,m`$t=x^2$ に両端 $x=1,2$ を代入して、新しい下端と上端を求めます。`,m`$dt=2x\,dx$、$x=1,2$ は $t=1,4$。`),
 q("sub-value",m`$\int_0^1 e^{2x}\,dx$ を置換して求めなさい。`,m`$\dfrac{e^2-1}{2}$。`,m`$t=2x$ なら $dx=\dfrac12dt$。`,m`$t:0\to2$ なので $\dfrac12[e^t]_0^2=\dfrac{e^2-1}{2}$。`),
 q("sub-bounds",m`$\int_0^1\sqrt{x+1}\,dx$ を $t=x+1$ で置換した式は？`,m`$\int_1^2\sqrt t\,dt$。`,m`$dx=dt$、端には $1$ を加えます。`,m`$x:0\to1$ に対し $t:1\to2$。`),
 q("sub-value",m`$\int_0^{\frac{\pi}{2}}\sin x\cos x\,dx$ は？`,m`$\dfrac12$。`,m`$t=\sin x$ とすれば $\cos x\,dx=dt$。`,m`$t:0\to1$ なので $\int_0^1t\,dt=\dfrac12$。`),
 q("sub-bounds",m`$\int_0^1(2-x)^3\,dx$ を $t=2-x$ で置換した式は？`,m`$-\int_2^1t^3\,dt=\int_1^2t^3\,dt$。`,m`$t=2-x$ を微分すると $dt=-dx$ なので、積分全体に負号が付きます。`,m`$x=0,1$ は $t=2,1$。`)
],[
 q("sub-value",m`$\int_0^1 2x\sqrt{x^2+1}\,dx$ は？`,m`$\dfrac23(2\sqrt2-1)$。`,m`根号の中身 $x^2+1$ の微分が $2x$ なので、$t=x^2+1$ と置きます。`,m`$dt=2x\,dx$、$t:1\to2$。$\left[\dfrac23t^{\frac32}\right]_1^2=\dfrac23(2\sqrt2-1)$。`),
 q("sub-bounds",m`$\int_0^1(4-x)^2\,dx$ を $t=4-x$ で置換した式は？`,m`$-\int_4^3t^2\,dt=\int_3^4t^2\,dt$。`,m`元の下端から順に対応させます。`,m`$dt=-dx$、$t:4\to3$。`)
],"m3-substitution-integrals");

add("definite-parts","部分積分と境界の項","積の項は両端の差を取り、残る項は同じ区間で積分します。",[
 m`$u,v$ が区間で微分可能で、その導関数も連続なら、積の微分 $(uv)'=u'v+uv'$ を積分して $\int_a^b uv'\,dx=[uv]_a^b-\int_a^b u'v\,dx$。`,
 m`$\int_0^1 xe^x\,dx$ では、$x$ を微分すると $1$ になり、残りが簡単になります。$u=x$、$v'=e^x$ と選び、$[xe^x]_0^1-\int_0^1e^x\,dx$ とします。`,
 m`最初の $[uv]_a^b$ は積全体の上端と下端の差です。残りの積分にも同じ区間を付け、最後まで負号を保ちます。`
],m`微分で簡単になる側を選び、境界の項と残りの定積分を別々に計算します。`,[
 ex("一次式を微分する",q("parts",m`$\int_0^1 xe^x\,dx$ を求めなさい。`,m`$1$。`,m`$x$ を微分すると $1$ になるので、$u=x$、$v'=e^x$ と選びます。`,m`$[xe^x]_0^1-\int_0^1e^x\,dx=e-(e-1)=1$。`)),
 ex("下端の積も引く",q("boundary",m`部分積分に現れた $[xe^x]_1^2$ を計算しなさい。`,m`$2e^2-e$。`,m`積全体へ両端を入れます。`,m`$2e^2-1\cdot e=2e^2-e$。`))
],[s("parts","残りが簡単になる選択",m`区間で微分可能で、その導関数も連続な二関数に部分積分を使います。一次式を微分すれば定数となります。`,m`\int_a^b xe^x\,dx=[xe^x]_a^b-[e^x]_a^b`,m`$\int_0^1x\cos x\,dx$ は？`,m`$x$ を微分し、$\cos x$ を積分します。$[x\sin x]_0^1-\int_0^1\sin x\,dx=\sin1+\cos1-1$。`),
 s("boundary","積全体の両端",m`境界の項では、両方の因子を同じ端で評価してから差を取ります。`,m`[u(x)v(x)]_a^b=u(b)v(b)-u(a)v(a)`,m`$[x\log x]_1^e$ は？`,m`$e\log e-1\log1=e$。区間は正なので対数も定義されます。`)],[
 q("parts",m`$x$ を微分し、$e^x$ を積分するとそれぞれ？（原始関数は一つでよい。）`,m`$1$、$e^x$。`,m`原始関数は、微分すると元の関数になる関数です。`,m`$x'=1$、$(e^x)'=e^x$。`),
 q("boundary",m`$[x\sin x]_0^{\frac{\pi}{2}}$ は？`,m`$\dfrac{\pi}{2}$。`,m`両因子へ同じ端を入れます。`,m`$\dfrac{\pi}{2}\cdot1-0\cdot0=\dfrac{\pi}{2}$。`)
],[
 q("parts",m`$\int_0^{\frac{\pi}{2}}x\cos x\,dx$ は？`,m`$\dfrac{\pi}{2}-1$。`,m`$x$ を微分すると $1$ になるので、$u=x$、$v=\sin x$ として部分積分します。`,m`$[x\sin x]_0^{\frac{\pi}{2}}-\int_0^{\frac{\pi}{2}}\sin x\,dx=\dfrac{\pi}{2}-1$。`),
 q("boundary",m`$[x\log x]_1^2$ は？`,m`$2\log2$。`,m`括弧は上端での値と下端での値の差です。どちらからどちらを引きますか。`,m`$2\log2-1\log1=2\log2$。`)
],[
 q("parts",m`$\int_1^e\log x\,dx$ は？`,m`$1$。`,m`$u=\log x$、$v=x$ とすれば、残る積 $u' v=\dfrac1x\cdot x=1$ が簡単です。`,m`$[x\log x]_1^e-\int_1^e1\,dx=e-(e-1)=1$。区間は正です。`),
 q("boundary",m`$[-x\cos x]_0^\pi$ は？`,m`$\pi$。`,m`$[-x\cos x]_0^\pi$ は、$-x\cos x$ の $x=\pi$ での値から $x=0$ での値を引く意味です。`,m`$-\pi(-1)-0=\pi$。`),
 q("parts",m`$\int_0^\pi x\sin x\,dx$ は？`,m`$\pi$。`,m`$x$ を微分して $1$ にし、$\sin x$ の原始関数 $-\cos x$ と組み合わせます。`,m`$[-x\cos x]_0^\pi+\int_0^\pi\cos x\,dx=\pi+[\sin x]_0^\pi=\pi$。`),
 q("boundary",m`$[xe^x]_0^2$ は？`,m`$2e^2$。`,m`$[F]_0^2=F(2)-F(0)$ として、積 $xe^x$ の両方の因子に同じ端を代入します。`,m`$2e^2-0e^0=2e^2$。`),
 q("parts",m`$\int_0^1xe^{2x}\,dx$ は？`,m`$\dfrac{e^2+1}{4}$。`,m`$x$ を微分して $1$ にし、$e^{2x}$ の原始関数 $\dfrac12e^{2x}$ と組み合わせます。`,m`$\left[\dfrac x2e^{2x}\right]_0^1-\dfrac12\int_0^1e^{2x}\,dx=\dfrac{e^2}{2}-\dfrac{e^2-1}{4}=\dfrac{e^2+1}{4}$。`),
 q("boundary",m`$[x\sin x]_0^\pi$ は？`,m`$0$。`,m`両端での正弦を見ます。`,m`$\pi\sin\pi-0\sin0=0$。`)
],[
 q("parts",m`$\int_0^2xe^x\,dx$ は？`,m`$e^2+1$。`,m`$x$ を微分して残りを簡単にします。`,m`$[xe^x]_0^2-[e^x]_0^2=2e^2-(e^2-1)=e^2+1$。`),
 q("boundary",m`$[xe^x]_{-1}^0$ は？`,m`$e^{-1}$。`,m`負の下端の値全体を引きます。`,m`$0-(-e^{-1})=e^{-1}$。`)
],"m3-parts-introduction");

add("integral-symmetry","偶奇性と対称区間","対称な区間では、左右の同じ幅の帯が足し合うか打ち消し合うかを見ます。",[
 m`原点に対称な区間で、すべての $x$ について $f(-x)=f(x)$ なら偶関数、$f(-x)=-f(x)$ なら奇関数です。例えば $x^2$ は偶関数、$x^3$ は奇関数です。`,
 m`$a>0$ で、$f$ が $[-a,a]$ で連続なら、偶関数では $\int_{-a}^a f(x)\,dx=2\int_0^a f(x)\,dx$、奇関数では $\int_{-a}^a f(x)\,dx=0$ です。`,
 m`負の側で $x=-t$ と置くと $\int_{-a}^0 f(x)\,dx=\int_0^a f(-t)\,dt$。偶関数なら正の側と同じ値、奇関数なら反対の値になります。`,
 m`$[0,1]$ には負の側がないので、奇関数でも左右の打ち消しは使えません。また $\dfrac1x$ はゼロで未定義なので、$[-1,1]$ で連続な奇関数の公式を使うことはできません。`
],m`偶奇性・区間の対称性・区間全体での連続性をそろえて確認します。`,[
 ex("奇数次の項が打ち消し合う",q("sym-value",m`$\int_{-1}^1(x^3+x^2)\,dx$ は？`,m`$\dfrac23$。`,m`対称区間なので、奇関数 $x^3$ の積分は打ち消し合い、偶関数 $x^2$ の積分は片側の二倍です。`,m`$\int_{-1}^1x^3\,dx=0$、$\int_{-1}^1x^2\,dx=2\int_0^1x^2\,dx=\dfrac23$。`)),
 ex("公式を使う前の確認",q("sym-condition",m`奇関数 $x^3$ について、$\int_0^1x^3\,dx=0$ といえますか。`,m`いえません。値は $\dfrac14$。`,m`区間は原点に対称ですか。`,m`$[0,1]$ は対称でないため公式は使えません。$\left[\dfrac{x^4}{4}\right]_0^1=\dfrac14$。`))
],[s("sym-value","左右の積分を合わせる",m`連続関数を原点に対称な区間で積分すると、奇関数の寄与は相殺し、偶関数の寄与は片側の二倍になります。`,m`\int_{-1}^1(x+x^2)\,dx=0+2\int_0^1x^2\,dx`,m`$\int_{-1}^1(x+x^2)\,dx$ の値は？`,m`$x$ は奇関数、$x^2$ は偶関数なので、$0+2\int_0^1x^2\,dx=\frac23$ です。`),
 s("sym-condition","公式の三つの条件",m`まず $f(-x)$ を $f(x)$ や $-f(x)$ と比べます。公式を使うには、区間が原点に対称で、その全体で関数が連続かも確かめます。`,m`\begin{aligned}\text{偶関数}&:\ f(-x)=f(x)\\\text{奇関数}&:\ f(-x)=-f(x)\end{aligned}`,m`$\int_{-1}^1\dfrac1x\,dx=0$ といえますか。`,m`いえません。$\dfrac1x$ は奇関数ですが、$0$ で未定義なので、この章の連続関数の公式を使えません。`)],[
 q("sym-condition",m`$f(x)=x^2$ のとき、$f(-x)$ を求め、$f(x)$ と比べなさい。`,m`$f(-x)=x^2=f(x)$。`,m`$x$ を $(-x)$ に置き換えると？`,m`$f(-x)=(-x)^2$。負号が二つ掛かるので値は変わりません。`),
 q("sym-value",m`$f(x)=x$ は偶関数と奇関数のどちらですか。$\int_{-1}^1 f(x)\,dx$ も求めなさい。`,m`奇関数で、定積分は $0$。`,m`$f(-x)$ は $f(x)$ と $-f(x)$ のどちらに一致しますか。`,m`$f(-x)=-x=-f(x)$。連続な奇関数を原点に対称な区間で積分するので、左右の寄与が打ち消し合います。`)
],[
 q("sym-value",m`$\int_{-2}^2(x^3+1)\,dx$ は？`,m`$4$。`,m`対称区間なので奇関数 $x^3$ の積分は $0$。定数 $1$ の積分を残します。`,m`$x^3$ の積分はゼロ、定数項は $2\int_0^2 1\,dx=4$。`),
 q("sym-condition",m`$\int_{-1}^2x\,dx$ を奇関数だからゼロとしてよいですか。`,m`よくありません。区間が非対称で、値は $\dfrac32$。`,m`両端の絶対値を比べます。`,m`$\left[\dfrac{x^2}{2}\right]_{-1}^2=2-\dfrac12=\dfrac32$。`)
],[
 q("sym-value",m`$f(x)=\cos x$ は偶関数と奇関数のどちらですか。$\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}} f(x)\,dx$ も求めなさい。`,m`偶関数で、定積分は $2$。`,m`角の符号を変えると、単位円上の点の横座標はどうなりますか。`,m`$\cos(-x)=\cos x$。連続な偶関数で区間も対称なので、$2\int_0^{\frac{\pi}{2}}\cos x\,dx=2[\sin x]_0^{\frac{\pi}{2}}=2$。`),
 q("sym-condition",m`$\int_{-2}^2\dfrac1x\,dx$ に奇関数の公式を使えますか。`,m`使えません。$0$ で未定義。`,m`対称性以外の条件も調べます。`,m`区間全体で連続ではありません。`),
 q("sym-value",m`$\int_{-1}^1(x^5+3x^2)\,dx$ は？`,m`$2$。`,m`二つの項を分けて $x$ の符号を変えます。左右の積分が打ち消し合うのはどちらですか。`,m`$x^5$ は奇関数、$3x^2$ は偶関数です。区間は原点対称なので $0+6\int_0^1 x^2\,dx=2$ となります。`),
 q("sym-condition",m`$\int_{-1}^1 e^x\,dx$ に偶関数の二倍の公式を使えますか。`,m`使えません。例えば $x=1$ で $e^{-1}\ne e$ なので偶関数ではありません。`,m`$f(-x)$ を直接書きます。`,m`例えば $x=1$ で $e^{-1}\ne e$。連続ですが偶関数ではありません。`),
 q("sym-value",m`$\int_{-\pi}^{\pi}(\sin x+2)\,dx$ は？`,m`$4\pi$。`,m`対称区間なので奇関数 $\sin x$ の積分は $0$。定数 $2$ の積分を残します。`,m`正弦の積分はゼロ、定数項は $2\cdot2\pi=4\pi$。`),
 q("sym-condition",m`連続な奇関数 $f$ について $\int_{-3}^3f(x)\,dx=0$ といえる理由は？`,m`区間が原点対称で、左右の積分が符号を反転して打ち消し合うから。`,m`$f(-t)=-f(t)$ を使います。`,m`$\int_{-3}^0f(x)\,dx=\int_0^3f(-t)\,dt=-\int_0^3f(t)\,dt$。`)
],[
 q("sym-value",m`$\int_{-1}^1(x^3+2x^2+1)\,dx$ は？`,m`$\dfrac{10}{3}$。`,m`対称区間なので奇関数 $x^3$ の積分は $0$。残る偶関数 $2x^2+1$ の積分を片側の二倍にします。`,m`$2\int_0^1(2x^2+1)\,dx=2\left(\dfrac23+1\right)=\dfrac{10}{3}$。`),
 q("sym-condition",m`$\int_0^\pi\sin x\,dx=0$ と奇関数の性質からいえますか。`,m`いえません。区間が原点対称でなく、値は $2$。`,m`奇関数でも両端の確認が必要です。`,m`$[-\cos x]_0^\pi=2$。`)
],"m3-integral-properties");

function shortInterval(integrand:string,lower:number,point:number,value:string):Q{
 const end=point===0?"h":point+"+h";
 return q("ftc",
  m`$F(x)=\int_{${lower}}^x ${integrand}\,dt$。$F'(${point})$ を求め、短い区間の平均を使って理由を説明しなさい。`,
  m`$${integrand}$ は連続なので、区間を縮めると平均は $t=${point}$ での値に近づきます。したがって $F'(${point})=${value}$。`,
  m`上端を $${point}$ から $${end}$ に動かすと、どの区間の積分が残りますか。`,
  m`$h\ne0$ のとき、$F(${end})-F(${point})$ は $\int_{${point}}^{${end}}${integrand}\,dt$。これを $h$ で割った差商は、この区間の平均です。$h<0$ でも、積分の向きと分母の負号が打ち消し合います。`,
 );
}
add("integral-function","積分で定義された関数","上端を少し動かすと、増えた面積は細い帯になります。",[
 m`$F(x)=\int_0^x t^2\,dt$ では、$t$ が積分変数、$x$ が動く上端です。計算すると $F(x)=\dfrac{x^3}{3}$、微分すると $F'(x)=x^2$。`,
 m`一般に $f$ が区間で連続で、その区間内の固定点 $a$ から $F(x)=\int_a^x f(t)\,dt$ とおくと、区間の内点で $F'(x)=f(x)$ です。`,
 m`理由は $F(x+h)-F(x)=\int_x^{x+h}f(t)\,dt$。これを $h$ で割った値は、小区間での $f$ の平均です。連続性により $h\to0$ で $f(x)$ に近づきます。$h<0$ でも向きと分母の負号が相殺され、同じ極限になります。`,
 m`原始関数 $G$ があれば $(F-G)'=0$ なので差は定数。$F(a)=0$ から $F(x)=G(x)-G(a)$ となり、定積分を原始関数の差で計算できることにつながります。`
],m`積分変数と上端を区別し、微分の公式では被積分関数の連続性を確認します。`,[
 ex("先に計算して確かめる",q("ftc-compute",m`$F(x)=\int_0^x t^2\,dt$ の $F(x)$ と $F'(x)$ を求めなさい。`,m`$F(x)=\dfrac{x^3}{3}$、$F'(x)=x^2$。`,m`上端 $x$ を原始関数へ入れます。`,m`$\left[\dfrac{t^3}{3}\right]_0^x=\dfrac{x^3}{3}$。この式を微分すると $x^2$。`)),
 ex("積分を計算せずに微分する",q("ftc",m`$F(x)=\int_0^x e^{-t^2}\,dt$ の $F'(x)$ を求めなさい。`,m`$e^{-x^2}$。`,m`連続な $f(t)=e^{-t^2}$ に基本定理 $F'(x)=f(x)$ を使います。`,m`基本定理より $F'(x)=f(x)=e^{-x^2}$。`))
],[s("ftc-compute","上端が文字でも両端の差",m`積分変数について原始関数を求め、上端での値から下端での値を引きます。`,m`F(x)=\int_2^x 4t\,dt=2x^2-8`,m`$F(x)=\int_2^x 4t\,dt$ のとき、$F'(x)$ と $F(2)$ は？`,m`$F(x)=[2t^2]_2^x=2x^2-8$ なので、$F'(x)=4x$、$F(2)=0$ です。`),
 s("ftc","増分を短い区間で表す",m`区間で連続な $f$ と区間内の固定点 $a$ に対し、$F(x)=\int_a^x f(t)\,dt$ とします。$h\ne0$ なら差商は $x$ と $x+h$ の間での平均です。$h<0$ でも積分の向きと分母の負号が打ち消し合います。`,m`\frac{F(x+h)-F(x)}h=\frac1h\int_x^{x+h} f(t)\,dt`,m`$F(x)=\int_0^x\cos(t^2)\,dt$ とします。$\lim_{h\to0}\frac{F(x+h)-F(x)}h$ は？`,m`差商は $\frac1h\int_x^{x+h}\cos(t^2)\,dt$ です。$\cos(t^2)$ は連続なので、この平均は $\cos(x^2)$ に近づきます。`)],[
 q("ftc-compute",m`$\int_0^x2t\,dt$ で積分する文字と上端の文字は？`,m`積分変数は $t$、上端は $x$。`,m`積分記号の上と、式の末尾にある文字はそれぞれ何ですか。`,m`$dt$ は $t$ について積分する意味です。`),
 q("ftc",m`連続な $f$ について $F(x)=\int_a^x f(t)\,dt$。$F(a)$ は？`,m`$0$。`,m`$x=a$ を入れると、積分する区間の幅はいくつになりますか。`,m`$F(a)=\int_a^a f(t)\,dt$ では上端と下端が同じです。区間の幅が $0$ なので積分も $0$ です。`)
],[
 q("ftc-compute",m`$F(x)=\int_1^x2t\,dt$ の $F$ と $F'$ は？`,m`$F=x^2-1$、$F'=2x$。`,m`$2t$ の原始関数は $t^2$ なので、上端 $x$ の値から下端 $1$ の値を引きます。`,m`$[t^2]_1^x=x^2-1$。微分すると $2x$。`),
 q("ftc",m`$F(x)=\int_0^x\sin(t^2)\,dt$ の $F'$ は？`,m`$\sin(x^2)$。`,m`連続性を確認して基本定理を使います。`,m`$\sin(t^2)$ は連続なので、上端の値 $\sin(x^2)$ が導関数です。`)
],[
 q("ftc-compute",m`$F(x)=\int_0^x(2t+1)\,dt$ の $F$ と $F'$ は？`,m`$F=x^2+x$、$F'=2x+1$。`,m`項ごとに積分します。`,m`$[t^2+t]_0^x=x^2+x$。微分で $2x+1$ に戻ります。`),
 q("ftc",m`$F(x)=\int_1^x\dfrac1{1+t^2}\,dt$ の $F'$ は？`,m`$\dfrac1{1+x^2}$。`,m`$1+t^2>0$ なので被積分関数は連続。基本定理 $F'(x)=f(x)$ を使います。`,m`$f(t)=\dfrac1{1+t^2}$ に上端 $x$ を入れ、$F'(x)=\dfrac1{1+x^2}$。`),
 q("ftc-compute",m`$F(x)=\int_0^x\cos t\,dt$ の $F$ と $F'$ は？`,m`$F=\sin x$、$F'=\cos x$。`,m`$\cos t$ の原始関数は $\sin t$ なので、$[\sin t]_0^x$ を計算してから微分します。`,m`$[\sin t]_0^x=\sin x$。`),
 shortInterval("(t^2+1)",0,2,"5"),
 q("ftc-compute",m`$x>0$ で $F(x)=\int_1^x\dfrac1t\,dt$ の $F$ と $F'$ は？`,m`$F=\log x$、$F'=\dfrac1x$。`,m`$t>0$ の区間なので、$\dfrac1t$ の原始関数 $\log t$ を使えます。`,m`$[\log t]_1^x=\log x$。微分すると $\dfrac1x$。`),
 shortInterval("e^{t^2}",0,0,"1")
],[
 q("ftc-compute",m`$F(x)=\int_1^x3t^2\,dt$ の $F$ と $F'$ は？`,m`$F=x^3-1$、$F'=3x^2$。`,m`$3t^2$ の原始関数は $t^3$ なので、上端 $x$ と下端 $1$ での値の差を求めます。`,m`$[t^3]_1^x=x^3-1$。`),
 shortInterval(m`\cos(t^2)`,2,1,m`\cos1`)
],"m3-dummy-variable");

add("moving-endpoints","動く上下端と合成関数","上端が動いて加わる量から、下端が動いて取り除かれる量を引きます。",[
 m`連続な $f$ に対し $G(u)=\int_a^u f(t)\,dt$ とおけば $G'(u)=f(u)$。上端が $g(x)$ なら合成関数 $G(g(x))$ なので、微分は $f(g(x))g'(x)$ です。`,
 m`例えば $\dfrac{d}{dx}\int_0^{x^2}f(t)\,dt=f(x^2)\cdot2x$。上端 $x^2$ での関数値 $f(x^2)$ に、上端の変化率 $2x$ を掛けます。$g$ は微分可能で、固定点と上端を含む区間で $f$ が連続であることが前提です。`,
 m`上下端の両方が動く場合、$\int_{h(x)}^{g(x)}f\,dx=\int_a^{g(x)}f\,dx-\int_a^{h(x)}f\,dx$ と分けます。$g,h$ が微分可能で必要な区間で $f$ が連続なら、微分は $f(g(x))g'(x)-f(h(x))h'(x)$。`
],m`上端側と下端側を別々の合成関数として微分し、下端側を引きます。`,[
 ex("上端の微分を掛ける",q("upper-chain",m`$F(x)=\int_0^{x^2}t\,dt$ の $F'$ は？`,m`$2x^3$。`,m`$F'(x)=f(g(x))g'(x)$ に、$f(t)=t$、$g(x)=x^2$ を当てはめます。`,m`$f(g(x))=x^2$、$g'(x)=2x$ なので、$F'(x)=x^2\cdot2x=2x^3$。`)),
 ex("下端からの寄与を引く",q("two-ends",m`$F(x)=\int_x^{2x}t^2\,dt$ の $F'$ は？`,m`$7x^2$。`,m`$F'=f(g)g'-f(h)h'$ に、$f(t)=t^2$、上端 $g(x)=2x$、下端 $h(x)=x$ を当てはめます。`,m`$(2x)^2\cdot2-x^2\cdot1=8x^2-x^2=7x^2$。`))
],[s("upper-chain","基本定理の後に合成関数",m`$f$ が必要な区間で連続、$g$ が微分可能なら、上端が $g(x)$ の積分を微分すると $f(g(x))g'(x)$ です。`,m`\frac{d}{dx}\int_0^{5x}e^t\,dt=5e^{5x}`,m`$\dfrac{d}{dx}\int_0^{x^2}\cos t\,dt$ は？`,m`$2x\cos(x^2)$。上端の微分 $2x$ を掛けます。`),
 s("two-ends","下端側は引く",m`必要な区間で $f$ は連続、両端の関数は微分可能とします。固定点からの二つの積分の差に分けます。`,m`\frac{d}{dx}\int_{h(x)}^{g(x)}f(t)\,dt=f(g(x))g'(x)-f(h(x))h'(x)`,m`$\dfrac{d}{dx}\int_x^1t^2\,dt$ は？`,m`$-x^2$。$\int_x^1t^2\,dt=-\int_1^xt^2\,dt$ と直し、基本定理で微分します。`)],[
 q("upper-chain",m`$g(x)=x^2$ の $g'$ は？`,m`$2x$。`,m`$\dfrac{d}{dx}x^n=nx^{n-1}$ に $n=2$ を入れます。`,m`べきの微分公式を使います。`),
 q("two-ends",m`連続な $f$ について $\int_x^1 f(t)\,dt$ を上下端を交換して書きなさい。`,m`$-\int_1^x f(t)\,dt$。`,m`積分の向きを逆にすると、符号はどうなりますか。`,m`原始関数の差 $F(1)-F(x)$ は $-(F(x)-F(1))$ と書けます。`)
],[
 q("upper-chain",m`$\dfrac{d}{dx}\int_0^{2x}e^t\,dt$ は？`,m`$2e^{2x}$。`,m`積分の上端を $u$ とします。上端が少し動いたときの積分の変化率と、$x$ に対する上端の変化率を考えます。`,m`$u=2x$ とすると、上端 $u$ での変化率は $e^u$ で、$\dfrac{du}{dx}=2$。連鎖律より $e^{2x}\cdot2=2e^{2x}$ です。`),
 q("two-ends",m`$\dfrac{d}{dx}\int_x^1t^2\,dt$ は？`,m`$-x^2$。`,m`$\int_x^1t^2\,dt=-\int_1^xt^2\,dt$ とすれば、基本定理を使えます。`,m`$0-x^2\cdot1=-x^2$。`)
],[
 q("upper-chain",m`$\dfrac{d}{dx}\int_0^{x^2}\cos t\,dt$ は？`,m`$2x\cos(x^2)$。`,m`$f(g(x))g'(x)$ に、$f(t)=\cos t$、$g(x)=x^2$ を当てはめます。`,m`$f(g(x))=\cos(x^2)$、$g'(x)=2x$ なので、$2x\cos(x^2)$。`),
 q("two-ends",m`$\dfrac{d}{dx}\int_x^{x+1}t\,dt$ は？`,m`$1$。`,m`$f(g)g'-f(h)h'$ に、$f(t)=t$、$g(x)=x+1$、$h(x)=x$ を入れます。`,m`$(x+1)-x=1$。`),
 q("upper-chain",m`$\dfrac{d}{dx}\int_0^{1-x}t^2\,dt$ は？`,m`$-(1-x)^2$。`,m`$f(g(x))g'(x)$ に、$f(t)=t^2$、$g(x)=1-x$、$g'(x)=-1$ を入れます。`,m`$(1-x)^2\cdot(-1)=-(1-x)^2$。`),
 q("two-ends",m`$\dfrac{d}{dx}\int_{x^2}^1e^t\,dt$ は？`,m`$-2xe^{x^2}$。`,m`下端の合成関数を微分して引きます。`,m`$0-e^{x^2}\cdot2x=-2xe^{x^2}$。`),
 q("upper-chain",m`$f$ が実数全体で連続。$\dfrac{d}{dx}\int_0^{3x}f(t)\,dt$ は？`,m`$3f(3x)$。`,m`上端の関数とその微分を分けます。`,m`$g(x)=3x$、$g'=3$ なので $f(g(x))g'=3f(3x)$。`),
 q("two-ends",m`$\dfrac{d}{dx}\int_x^{2x}e^t\,dt$ は？`,m`$2e^{2x}-e^x$。`,m`上端側 $e^{2x}(2x)'$ から下端側 $e^x(x)'$ を引きます。`,m`$e^{2x}\cdot2-e^x\cdot1$。`)
],[
 q("upper-chain",m`$\dfrac{d}{dx}\int_1^{x^2}e^t\,dt$ は？`,m`$2xe^{x^2}$。`,m`$f(g(x))g'(x)$ に、$f(t)=e^t$、$g(x)=x^2$ を当てはめます。`,m`$e^{x^2}\cdot2x$。`),
 q("two-ends",m`$\dfrac{d}{dx}\int_x^{x+1}t^2\,dt$ は？`,m`$2x+1$。`,m`$f(g)g'-f(h)h'$ に、$f(t)=t^2$、$g(x)=x+1$、$h(x)=x$ を入れます。`,m`$(x+1)^2-x^2=2x+1$。`)
],"m3-integral-function");

add("integral-bounds","関数の大小と積分の評価","区間全体で関数を上下からはさむと、その積分値もはさめます。",[
 m`$a<b$、$f$ が $[a,b]$ で連続とします。区間全体で $m\le f(x)\le M$ なら $m(b-a)\le\int_a^b f(x)\,dx\le M(b-a)$。高さの上下限に区間の長さを掛けます。`,
 m`$a<b$ とします。連続な $f,g$ が $[a,b]$ 全体で $f(x)\le g(x)$ を満たすなら $\int_a^b f\,dx\le\int_a^b g\,dx$。差 $g-f$ が非負なので、その積分も非負だからです。`,
 m`$a<b$ で $\int_a^b f\,dx\le\int_a^b g\,dx$ なら、$\int_b^a f\,dx\ge\int_b^a g\,dx$。向きを逆にすると両辺に負号が付くからです。`
],m`大小関係が区間全体で成り立つことと、区間の長さ・向きを確かめます。`,[
 ex("高さの上下限で挟む",q("bounds",m`$0\le x\le1$ で $\dfrac12\le\dfrac1{1+x^2}\le1$ を示し、$I=\int_0^1\dfrac1{1+x^2}\,dx$ を評価しなさい。`,m`$\dfrac12\le I\le1$。`,m`分母が大きいほど正の逆数は小さくなるので、上限と下限が入れ替わります。`,m`$1\le1+x^2\le2$ より指定の不等式。区間長は $1$ なので各辺を積分して $\dfrac12\le I\le1$。`)),
 ex("区間全体で比較する",q("compare",m`$\int_0^1x^2\,dx\le\int_0^1x\,dx$ を、関数の大小から説明しなさい。`,m`$[0,1]$ で $x^2\le x$ であり、連続関数を同じ向きに積分するので成り立ちます。`,m`差の符号を調べます。`,m`$x-x^2=x(1-x)\ge0$。したがって両積分の差も非負です。`))
],[s("bounds","区間の長さを掛ける",m`$a<b$ で連続な $f$ が区間全体で $m\le f\le M$ を満たすとき、積分値を長方形の符号付きの値で挟めます。`,m`m(b-a)\le\int_a^bf(x)\,dx\le M(b-a)`,m`$[1,3]$ で連続な $f$ が $2\le f(x)\le4$ を満たすとき、$\int_1^3 f(x)\,dx$ の範囲は？`,m`区間の長さは $3-1=2$。高さが $2$ 以上 $4$ 以下なので、$4\le\int_1^3f(x)\,dx\le8$ です。`),
 s("reverse-compare","向きを逆にすると大小も逆",m`$a<b$、連続な $f,g$ が $[a,b]$ 全体で $f\le g$ とします。正向きの積分を比べた後、両辺に負号を付けます。`,m`\int_a^b f\,dx\le\int_a^b g\,dx\ \Longrightarrow\ -\int_a^b f\,dx\ge-\int_a^b g\,dx`,m`$a<b$、$[a,b]$ で連続な $f,g$ が $f\le g$ を満たします。$\int_b^a f\,dx$ と $\int_b^a g\,dx$ の大小関係は？`,m`$\int_b^a f\,dx\ge\int_b^a g\,dx$。上下端の交換による負号が不等号を反転させます。`),
 s("compare-assumption","一点の大小では足りない",m`連続な関数の定積分を、同じ区間 $[a,b]$（$a<b$）で比べます。一点での大小だけで結論が出るか、反例を探します。`,m`f(x)=x-1,\quad g(x)=0`,m`$f(1)=g(1)$ です。$[1,3]$ で二つの関数の積分は等しいですか。`,m`$\int_1^3(x-1)\,dx=2$、$\int_1^3 0\,dx=0$ です。左端の値が同じでも積分は異なります。`),
 s("compare","差を非負と確認する",m`$a<b$ で $f,g$ が $[a,b]$ で連続とします。区間全体で $g-f\ge0$ なら、差の積分も $0$ 以上です。`,m`\int_a^b(g-f)\,dx\ge0`,m`$[0,2]$ で $x^2$ と $2x$ の定積分を比べなさい。`,m`$2x-x^2=x(2-x)\ge0$ なので $\int_0^2x^2\,dx\le\int_0^2 2x\,dx$ です。`)],[
 q("bounds",m`区間 $[1,3]$ の長さは？`,m`$2$。`,m`数直線で左端から右端までいくつ進みますか。`,m`$3-1=2$。`),
 q("compare",m`$0\le x\le1$ で $x(1-x)$ の符号は？`,m`非負。`,m`二つの因子の符号を見ます。`,m`$x\ge0$、$1-x\ge0$ なので積も非負です。`)
],[
 q("bounds",m`連続な $f$ が $[1,3]$ で $2\le f(x)\le5$ を満たします。$\int_1^3f(x)\,dx$ を評価しなさい。`,m`$4\le\int_1^3f(x)\,dx\le10$。`,m`区間長を両方の高さに掛けます。`,m`$2(3-1)=4$、$5(3-1)=10$。`),
 q("compare",m`$\int_0^1x^3\,dx\le\int_0^1x^2\,dx$ を関数の大小で説明しなさい。`,m`$x^2-x^3=x^2(1-x)\ge0$ が区間全体で成り立つため。`,m`大きい側から小さい側を引きます。`,m`両関数は連続で、差の積分は非負です。`)
],[
 q("bounds",m`連続な $f$ が $[0,2]$ で $-1\le f\le3$。$\int_0^2f\,dx$ を評価しなさい。`,m`$-2\le\int_0^2f\,dx\le6$。`,m`定数 $-1$ と $3$ を積分すると、それぞれに区間長 $2-0$ が掛かります。`,m`$(-1)\cdot2=-2$、$3\cdot2=6$ で挟みます。`),
 q("reverse-compare",m`$[0,1]$ で連続な $f,g$ が $f\le g$。$\int_1^0f\,dx$ と $\int_1^0g\,dx$ の大小は？`,m`$\int_1^0f\,dx\ge\int_1^0g\,dx$。`,m`正向きの積分に戻すと負号が付きます。`,m`$\int_0^1f\,dx\le\int_0^1g\,dx$ の両辺に $-1$ を掛けます。`),
 q("bounds",m`$I=\int_0^1e^{-x^2}\,dx$ を $e^{-1}\le e^{-x^2}\le1$ から評価し、この大小の理由も述べなさい。`,m`$e^{-1}\le I\le1$。$-1\le-x^2\le0$ で指数関数は増加するからです。`,m`指数の範囲と区間長を確認します。`,m`$0\le x^2\le1$ なので指定の大小が全区間で成立。連続な関数を長さ $1$ の区間で積分します。`),
 q("compare-assumption",m`連続な $f,g$ が一点 $x=0$ で $f(0)\le g(0)$。それだけで $\int_0^1f\,dx\le\int_0^1g\,dx$ といえますか。反例も示しなさい。`,m`いえません。$f(x)=x$、$g(x)=0$ が反例。`,m`一点以外で大小が逆になる関数を考えます。`,m`$f(0)=g(0)=0$ ですが、$\int_0^1f\,dx=\dfrac12>0=\int_0^1g\,dx$。`),
 q("bounds",m`$I=\int_1^2\dfrac1x\,dx$ を関数の上下限で評価しなさい。`,m`$\dfrac12\le I\le1$。`,m`正の $x$ の範囲から逆数の範囲を出します。`,m`$1\le x\le2$ より $\dfrac12\le\dfrac1x\le1$。連続で区間長は $1$。`),
 q("compare",m`$0\le x\le1$ で $\sqrt x\ge x$ を用い、二つの積分の大小を理由付きで述べなさい。`,m`$\int_0^1\sqrt x\,dx\ge\int_0^1x\,dx$。連続な両関数の大小が区間全体で成り立つから。`,m`同じ正向きの区間で積分します。`,m`差 $\sqrt x-x\ge0$ を積分しても非負です。`)
],[
 q("bounds",m`連続な $f$ が $[-1,2]$ で $1\le f\le2$。$\int_{-1}^2f\,dx$ を評価しなさい。`,m`$3\le\int_{-1}^2f\,dx\le6$。`,m`区間長は端の差です。`,m`$2-(-1)=3$ なので下限 $3$、上限 $6$。`),
 q("compare",m`$\int_0^1x^4\,dx\le\int_0^1x^2\,dx$ を関数の大小で説明しなさい。`,m`$x^2-x^4=x^2(1-x^2)\ge0$ が区間全体で成り立ち、両関数が連続だから。`,m`差を因数分解します。`,m`$x^2\ge0$、$1-x^2\ge0$。差の積分も非負です。`),
 q("reverse-compare",m`$[1,2]$ で連続な $f,g$ が $f\le g$。$\int_2^1 f\,dx$ と $\int_2^1g\,dx$ の大小を理由付きで答えなさい。`,m`$\int_2^1f\,dx\ge\int_2^1g\,dx$。正向きの大小の両辺に負号を付けるから。`,m`先に $1$ から $2$ へ積分した大小を書きます。`,m`$\int_1^2f\,dx\le\int_1^2g\,dx$。両辺に $-1$ を掛けて向きを反転します。`),
 q("compare-assumption",m`連続な $f,g$ で $f(0)\le g(0)$ だけ分かっています。$\int_0^2f\,dx\le\int_0^2g\,dx$ といえますか。反例も示しなさい。`,m`いえません。$f(x)=x$、$g(x)=0$ が反例です。`,m`$x=0$ では同じ値でも、$0<x\le2$ では $f>g$ となる関数を考えます。`,m`$f(0)=g(0)=0$ ですが $\int_0^2f\,dx=2>0=\int_0^2g\,dx$。`)
],"m3-riemann-sums");


add("riemann-sums","小長方形の和と定積分","一つの項を長方形の幅と高さに分け、足す区間を読み取ります。",[
 m`$[0,1]$ を $n$ 等分すると幅は $\dfrac1n$。$y=x^2$ の第 $k$ 区間の右端を使えば、高さは $\left(\dfrac kn\right)^2$。小長方形の面積の和は $\dfrac1n\sum_{k=1}^n\left(\dfrac kn\right)^2$ です。`,
 m`$[a,b]$ で連続な $f$ と $a<b$ について、幅 $\Delta x=\dfrac{b-a}{n}$、右端 $x_k=a+k\Delta x$ とすれば、$\lim_{n\to\infty}\sum_{k=1}^n f(x_k)\Delta x=\int_a^b f(x)\,dx$。負の高さは符号付きの寄与になります。`,
 m`連続関数では、小区間の最大値と最小値による和の差が、分割を細かくするとゼロへ近づきます。その間にある右端・左端の和も同じ極限になります。幅と高さの積が、一つの長方形の符号付きの面積に当たります。`
],m`先に一片の幅と高さを書き、足す個数を確かめてから極限を考えます。`,[
 ex("幅と高さを別々に書く",q("sum-setup",m`$[0,1]$ を $n$ 等分し、$y=x^2$ の右端の高さで作る長方形の和を書きなさい。`,m`$\dfrac1n\sum_{k=1}^n\left(\dfrac kn\right)^2$。`,m`幅は $\dfrac1n$。第 $k$ 番目の右端は、その幅を $k$ 個分進んだ位置です。`,m`一片は $\left(\dfrac kn\right)^2\dfrac1n$、これを $n$ 個足します。`)),
 ex("和の極限を積分で読む",q("sum-limit",m`$\lim_{n\to\infty}\dfrac1n\sum_{k=1}^n\left(\dfrac kn\right)^2$ を求めなさい。`,m`$\dfrac13$。`,m`$\Delta x=\dfrac1n$、$x_k=\dfrac kn$、高さは $x_k^2$。$[0,1]$ の $x^2$ の積分に対応します。`,m`$x^2$ は $[0,1]$ で連続なので、和の極限は $\int_0^1x^2\,dx=\left[\dfrac{x^3}{3}\right]_0^1=\dfrac13$。`))
],[s("sum-setup","左端から右端までの位置",m`$[a,b]$ を $n$ 等分した右端は $a+\dfrac{(b-a)k}{n}$。関数へ代入した高さと、幅を掛けます。`,m`\Delta x=\frac{b-a}{n},\quad x_k=a+\frac{(b-a)k}{n}`,m`$[1,2]$ を $n$ 等分し、各区間の右端の $y=x$ の値を高さとした長方形の面積の和は？`,m`$\dfrac1n\sum_{k=1}^n\left(1+\dfrac kn\right)$。幅は $\dfrac1n$、左端の $1$ を位置へ足します。`),
 s("sum-limit","連続関数の和を積分へ",m`幅がゼロへ近づく等分の和で、関数が区間で連続なら、幅と高さの積の和は定積分に収束します。`,m`\lim_{n\to\infty}\frac1n\sum_{k=1}^nf\left(\frac kn\right)=\int_0^1f(x)\,dx`,m`$\lim_{n\to\infty}\frac1n\sum_{k=1}^n\frac kn$ を定積分に直して求めなさい。`,m`幅が $\frac1n$、右端が $\frac kn$ なので、極限は $\int_0^1x\,dx=\frac12$ です。`)],[
 q("sum-setup",m`$[0,2]$ を $n$ 等分した幅は？`,m`$\dfrac2n$。`,m`同じ幅を $n$ 個並べると、全体の長さはいくつですか。`,m`$\dfrac{2-0}{n}=\dfrac2n$。`),
 q("sum-limit",m`$\int_0^1x\,dx$ は？`,m`$\dfrac12$。`,m`$x$ の原始関数は $\dfrac{x^2}{2}$ なので、両端での値の差を求めます。`,m`$\left[\dfrac{x^2}{2}\right]_0^1=\dfrac12$。`)
],[
 q("sum-setup",m`$[0,2]$ を $n$ 等分し、各右端での $y=x$ を高さとする長方形の面積の和は？`,m`$\dfrac2n\sum_{k=1}^n\dfrac{2k}{n}$。`,m`全体の幅を $n$ で割ります。第 $k$ 区間の右端は、左端の $0$ から幅の何個分だけ進んだ位置ですか。`,m`幅は $\dfrac2n$。第 $k$ 区間の右端は $\dfrac{2k}{n}$ で、$y=x$ なので高さも $\dfrac{2k}{n}$。幅と高さの積を $n$ 個足します。`),
 q("sum-limit",m`$\lim_{n\to\infty}\dfrac1n\sum_{k=1}^ne^{\frac kn}$ は？`,m`$e-1$。`,m`$\Delta x=\dfrac1n$、$x_k=\dfrac kn$、$f(x_k)=e^{\frac kn}$ なので、$[0,1]$ の $e^x$ の積分に対応します。`,m`$e^x$ は $[0,1]$ で連続。$\int_0^1e^x\,dx=e-1$。`)
],[
 q("sum-setup",m`$[1,2]$ を $n$ 等分し、各右端での $y=x^2$ を高さとする長方形の面積の和は？`,m`$\dfrac1n\sum_{k=1}^n\left(1+\dfrac kn\right)^2$。`,m`最初の位置は $0$ と $1$ のどちらですか。そこから、幅の $k$ 個分だけ進みます。`,m`幅は $\dfrac1n$、第 $k$ 区間の右端は $1+\dfrac kn$ です。高さはその二乗です。`),
 q("sum-limit",m`$\lim_{n\to\infty}\dfrac2n\sum_{k=1}^n\dfrac{2k}{n}$ は？`,m`$2$。`,m`幅 $\dfrac2n$ と右端 $\dfrac{2k}{n}$ は $[0,2]$。`,m`$\int_0^2x\,dx=2$。`),
 q("sum-setup",m`$[0,1]$ を $n$ 等分し、各区間の左端での $y=x^2$ を高さとする長方形の面積の和を求めなさい。`,m`$\dfrac1n\sum_{k=1}^n\left(\dfrac{k-1}{n}\right)^2$。`,m`第 $1$ 区間の左端は $0$ です。第 $k$ 区間の左端までは、幅の何個分進みますか。`,m`幅は $\dfrac1n$、第 $k$ 区間の左端は $\dfrac{k-1}{n}$ です。高さはその二乗なので、幅との積を $n$ 個足します。`),
 q("sum-limit",m`$\lim_{n\to\infty}\dfrac1n\sum_{k=1}^n\left(1+\dfrac kn\right)$ は？`,m`$\dfrac32$。`,m`$[1,2]$ の右端の高さとして読めます。`,m`$\int_1^2x\,dx=\dfrac32$。`),
 q("sum-setup",m`$\dfrac1n\sum_{k=1}^n f\left(\dfrac kn\right)$ の幅・右端・個数を答えなさい。`,m`幅 $\dfrac1n$、右端 $\dfrac kn$、個数 $n$。`,m`幅と高さの積の和 $\sum_{k=1}^n f(x_k)\Delta x$ と比べます。`,m`外の $\dfrac1n$ が幅、$f$ の入力 $\dfrac kn$ が右端、$k=1,\ldots,n$ が $n$ 個を表します。`),
 q("sum-limit",m`$\lim_{n\to\infty}\dfrac1n\sum_{k=1}^n\dfrac1{1+\frac kn}$ は？`,m`$\log2$。`,m`$\Delta x=\dfrac1n$、$x_k=\dfrac kn$、$f(x)=\dfrac1{1+x}$ なので、$[0,1]$ の定積分に対応します。`,m`$[0,1]$ で連続なので $\int_0^1\dfrac1{1+x}\,dx=\log2$。`)
],[
 q("sum-setup",m`$[0,2]$ を $n$ 等分し、各右端での $y=x^2$ を高さとする長方形の面積の和は？`,m`$\dfrac2n\sum_{k=1}^n\left(\dfrac{2k}{n}\right)^2$。`,m`幅と高さを分けて書きます。`,m`幅 $\dfrac2n$、右端 $\dfrac{2k}{n}$、その二乗が高さです。`),
 q("sum-limit",m`$\lim_{n\to\infty}\dfrac1n\sum_{k=1}^n\left(\dfrac kn\right)^3$ は？`,m`$\dfrac14$。`,m`$[0,1]$ の $x^3$ の積分に対応します。`,m`連続性より $\int_0^1x^3\,dx=\left[\dfrac{x^4}{4}\right]_0^1=\dfrac14$。`)
],"m3-integral-function");

// Derived checks are assembled only after every source lesson has been registered.
math3Chapter7Lessons.sort((a,b)=>math3DefiniteOrder.indexOf(a.slug)-math3DefiniteOrder.indexOf(b.slug));
// Contrast a changed hypothesis with the original task while keeping the review family.
const continuousAtEnds=q("domain",m`$\int_0^1\dfrac1{x+1}\,dx$ に、連続関数の定積分を原始関数の差で求める公式を使えますか。理由も答えなさい。`,
 m`使えます。分母が区間全体で正だからです。`,m`分母が $0$ になる点は区間に含まれますか。`,
 m`$0\le x\le1$ なら $1\le x+1\le2$。$\dfrac1{x+1}$ は両端を含めて連続です。`);
const decreasingSubstitution=q("sub-bounds",m`$\int_0^1(3-2x)^3\,dx$ を $t=3-2x$ で置換し、積分の下端を上端より小さくして表しなさい。`,
 m`$\dfrac12\int_1^3t^3\,dt$。`,m`両端を移すと $t$ はどちら向きに動きますか。`,
 m`$x=0,1$ のとき $t=3,1$。$dx=-\dfrac12dt$ より $-\dfrac12\int_3^1t^3\,dt$。上下端を入れ替えると符号が変わります。`);
const symmetricSum=q("sym-value",m`$\int_{-2}^2(x^5+3x^2)\,dx$ を、左右の対称性を使って求めなさい。`,
 m`$16$。`,m`$x$ を $-x$ に替えたとき、どちらの項が符号を変えますか。`,
 m`両項とも連続です。対称区間なので奇関数 $x^5$ の積分は $0$。偶関数の項は $2\int_0^2 3x^2\,dx=2[x^3]_0^2=16$。`);
const continuousOdd=q("sym-condition",m`$\int_{-2}^2\dfrac{x}{1+x^2}\,dx$ に奇関数の公式を使えますか。理由も答えなさい。`,
 m`使えます。連続な奇関数を原点に対称な区間で積分するので、値は $0$ です。`,
 m`入力の符号を変えたときの値と、分母が $0$ になる点を調べると？`,
 m`$\dfrac{-x}{1+(-x)^2}=-\dfrac{x}{1+x^2}$。分母は $1$ 以上なので、$[-2,2]$ 全体で連続です。`);
const movingBoth=q("two-ends",m`$\dfrac{d}{dx}\int_{x^2}^{2x}e^t\,dt$ は？`,
 m`$2e^{2x}-2xe^{x^2}$。`,m`上端と下端はそれぞれどんな割合で変わりますか。`,
 m`定積分は $e^{2x}-e^{x^2}$ です。上端の微分は $2$、下端の微分は $2x$ なので、下端からの項 $2xe^{x^2}$ を引きます。`);
const leftRectangles=q("sum-setup",m`$[1,2]$ を $n$ 等分し、各小区間の左端での $y=x^2$ を高さとします。長方形の面積の和は？`,
 m`$\dfrac1n\displaystyle\sum_{k=1}^n\left(1+\dfrac{k-1}{n}\right)^2$。`,
 m`第 $1$ 区間の左端はどこですか。`,
 m`幅は $\dfrac1n$。第 $k$ 区間の左端は、$1$ から幅を $k-1$ 個進んだ $1+\dfrac{k-1}n$ です。これを二乗して高さにします。`);
const twoReversals=q("reverse-compare",m`$[0,1]$ で連続な $f,g$ が $f\le g$ を満たします。$\int_1^0(-f)\,dx$ と $\int_1^0(-g)\,dx$ の大小は？`,
 m`$\int_1^0(-f)\,dx\le\int_1^0(-g)\,dx$。`,
 m`両方の積分の上下端を入れ替えると、負号はどうなりますか。`,
 m`$\int_1^0(-f)\,dx=\int_0^1 f\,dx$ で、$g$ も同様。$[0,1]$ 全体で $f\le g$ なので、その向きで比べられます。`);
const productTest=q("linearity-scope",m`$\int_0^1 x(1-x)\,dx$ は $\left(\int_0^1x\,dx\right)\left(\int_0^1(1-x)\,dx\right)$ と等しいですか。`,
 m`等しくありません。左は $\dfrac16$、右は $\dfrac14$ です。`,
 m`左の積を展開してから、両辺を別々に計算すると？`,
 m`左は $\int_0^1(x-x^2)\,dx=\dfrac12-\dfrac13$。右は $\dfrac12\cdot\dfrac12$。和に使える積分の性質を積には使えません。`);
export const math3DefiniteCheckSelection=[
 ["definite-meaning","practice-1","review-1"],["definite-meaning","practice-4","review-2"],
 ["endpoint-evaluation","practice-3","review-1"],["endpoint-evaluation","practice-4","review-2",continuousAtEnds],
 ["integral-properties","practice-1","review-1"],["integral-properties","practice-3","review-2"],["integral-properties","practice-6","review-3"],
 ["dummy-variable","practice-5","review-1"],["dummy-variable","practice-4","review-2"],
 ["definite-substitution","practice-1","review-1"],["definite-substitution","practice-6","review-2",decreasingSubstitution],
 ["definite-parts","practice-1","review-1"],["definite-parts","practice-6","review-2"],
 ["integral-symmetry","practice-3","review-1",symmetricSum],["integral-symmetry","practice-2","review-2",continuousOdd],
 ["integral-function","practice-1","review-1"],["integral-function","practice-4","review-2",shortInterval("(3t^2-1)",1,2,"11")],
 ["moving-endpoints","practice-3","review-1"],["moving-endpoints","practice-4","review-2",movingBoth],
 ["riemann-sums","practice-1","review-1",leftRectangles],["riemann-sums","practice-6","review-2"],
 ["integral-bounds","practice-3","review-1"],["integral-bounds","practice-2","review-3",twoReversals],
 ["integral-bounds","practice-6","review-2"],["integral-bounds","practice-4","review-4"],
 ["integral-properties","practice-2","review-4",productTest]
] as const;
function picked(slug:string,key:string,variant?:Q):Q{
 const a=math3Chapter7Exercises.find(e=>e.id==="m3-"+slug+"-"+key+"-v1");
 if(!a)throw new Error("Missing definite integral source: "+slug+" "+key);
 if(variant&&variant.family!==a.family)throw new Error("Definite integral practice family mismatch: "+slug+" "+key);
 const item=variant??{prompt:a.prompt,answer:a.answer,hint:a.hints[0],working:a.steps[0].text};
 return {...item,family:slug+"-"+a.family};
}
const checkExamples=[picked("definite-substitution","practice-3"),picked("moving-endpoints","practice-6")];
const checkSupplements=math3Chapter7Lessons.flatMap(l=>l.supplements.map(a=>({...a,id:l.slug.slice(3)+"-"+a.id})));
add("definite-integrals-check","定積分の総確認","動く変数、両端、グラフの対称性から、積分の計算方法を選びます。",[
 m`積分変数、両端、区間内での連続性を確かめてから計算します。置換するなら微小量と範囲をそろえ、部分積分するなら境界の項を残します。`,
 m`積分で定義された関数の微分では、上端・下端の動きも見ます。和の極限や大小評価では、幅・高さ・区間全体の条件を先に確認します。`
],m`答えだけでなく、用いた関係と必要な条件が途中式から分かるように書きます。`,[
 ex("置換して両端をそろえる",checkExamples[0]),ex("両端の動きを微分する",checkExamples[1])
],checkSupplements,[
 picked("dummy-variable","ready-1"),picked("integral-bounds","ready-1")
],[
 picked("definite-substitution","guided-1"),picked("moving-endpoints","guided-2")
],math3DefiniteCheckSelection.map(([slug,p,,variant])=>picked(slug,p,variant)),math3DefiniteCheckSelection.map(([slug,,r])=>picked(slug,r)),"m3-integral-bounds");
