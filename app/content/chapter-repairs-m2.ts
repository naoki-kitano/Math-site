import type {Exercise,Lesson} from "./lessons";

type Card = Lesson["supplements"][number];
const m=String.raw;
const card=(title:string,text:string,check:string,answer:string,tex="")=>({title,text,check,answer,tex});

// A chapter covers many different decisions. Match on the task, never
// on the position in the exercise list. Keep former anchors for old links.
export function addChapterRepairs(lessons:Lesson[],exercises:Exercise[]){
  const shared=(slug:string,id:string)=>{
    const source=lessons.find(l=>l.slug===slug)?.supplements.find(s=>s.id===id);
    if(!source)throw Error(`Missing source ${slug}/${id}`);
    return source;
  };
  function attach(slug:string,byFamily:Record<string,Omit<Card,"id">>,includeGuided=false){
    const lesson=lessons.find(l=>l.slug===slug)!;
    for(const [family,repair] of Object.entries(byFamily)){
      const id="recall-"+family;
      const targets=exercises.filter(q=>q.lesson===slug&&q.family===family&&
        (q.stage==="practice"||q.stage==="review"||(includeGuided&&q.stage==="guided")));
      if(!targets.length||lesson.supplements.some(s=>s.id===id))throw Error(`Invalid repair ${slug}/${id}`);
      lesson.supplements.push({...repair,id});
      for(const q of targets)q.repair=id;
    }
  }
  attach("chapter-one-check",{
    expansion:shared("cubic-expansion","binomial-cube"),
    factor:shared("cubic-factorization","cubic-signs"),
    division:card("最高次の項から消す",
      m`$x^2+4x+1$ を $x+2$ で割ります。$x^2$ を消すために $x(x+2)$ を引くと $2x+1$。次に $2(x+2)$ を引くと $-3$。商は $x+2$、余りは $-3$ です。`,
      m`$x^2+6x+7$ を $x+2$ で割った商と余りは？`,
      m`$x(x+2)$ を引くと $4x+7$。さらに $4(x+2)$ を引くと $-1$。割る式より次数が低いので、商は $x+4$、余りは $-1$ です。`),
    cancel:card("約分前の分母を見る",
      m`$\dfrac{x^2-16}{x-4}$ では、まず $x=4$ を除きます。分子は $(x-4)(x+4)$。共通の因数 $x-4$ を消しても、元の条件 $x\ne4$ は残ります。`,
      m`$\dfrac{x^2-25}{x+5}$ を簡単にし、使えない値も答えなさい。`,
      m`$x\ne-5$ のとき、$(x-5)(x+5)$ を $x+5$ で割ると $x-5$ です。`),
    sum:card("分母をそろえて分子を足す",
      m`$\dfrac1x+\dfrac1{x+4}$ では $x\ne0,-4$。分母を $x(x+4)$ にするため、分子と分母にそれぞれ $x+4$、$x$ を掛けます。`,
      m`$\dfrac1x+\dfrac1{x-5}$ を簡単にし、使えない値も答えなさい。`,
      m`$x\ne0,5$。分母を $x(x-5)$ にそろえると分子は $(x-5)+x$。答えは $\dfrac{2x-5}{x(x-5)}$ です。`,
      m`\dfrac{(x+4)+x}{x(x+4)}=\dfrac{2x+4}{x(x+4)}`),
    product:card("割る式が 0 になる値も除く",
      m`$\dfrac{x-4}{x+1}\div\dfrac{x-4}{x+2}$ では、分母から $-1,-2$ を、割る式が $0$ になるので $4$ も除きます。逆数を掛けると $x-4$ を約分できます。`,
      m`$\dfrac{x+5}{x-2}\div\dfrac{x+5}{x-1}$ を簡単にし、使えない値も答えなさい。`,
      m`分母から $2,1$、割る式の分子から $-5$ を除きます。$\dfrac{x-1}{x+5}$ を掛け、$x+5$ を約分して $\dfrac{x-1}{x-2}$ です。`),
    identity:card("同じ次数の係数をそろえる",
      m`$a(x+2)+b=4x+3$ がすべての $x$ で成り立つには、$x$ の係数から $a=4$、定数項から $2a+b=3$。よって $b=-5$ です。`,
      m`$a(x-2)+b=5x+1$ が恒等式となる定数 $a,b$ を求め、確かめなさい。`,
      m`$a=5$、$-2a+b=1$ より $b=11$。左辺は $5(x-2)+11=5x+1$ となり、右辺と一致します。`),
    equality:card("二乗の差を積にする",
      m`$A^2-B^2=(A+B)(A-B)$ です。$A=x+3$、$B=x-3$ なら、和は $2x$、差は $6$。積は $12x$ です。`,
      m`実数 $x$ について $(x+4)^2-(x-4)^2=16x$ を証明しなさい。`,
      m`左辺は二乗の差です。$x+4$ と $x-4$ の和は $2x$、差は $8$ なので、左辺は $2x\cdot8=16x$ です。`),
    proof:card("平方にして等号も調べる",
      m`実数の二乗は $0$ 以上です。$x^2+6x+9=(x+3)^2$ が $0$ になるのは、括弧の中が $0$ になる $x=-3$ のときだけです。`,
      m`実数 $x$ について $x^2-8x+16\ge0$ を証明し、等号条件も答えなさい。`,
      m`左辺は $(x-4)^2$ なので $0$ 以上です。等号は $x-4=0$、つまり $x=4$ のときだけ成り立ちます。`),
    amgm:card("下限に届く値を探す",
      m`$x>0$ なら $x$ と $\dfrac{16}{x}$ は正で、積は一定です。相加平均と相乗平均の関係から、和は $2\sqrt{16}=8$ 以上。$x=\dfrac{16}{x}$ を満たす $x=4$ で $8$ になります。`,
      m`$x>0$ で $x+\dfrac{25}{x}$ の最小値と、そのときの $x$ は？`,
      m`二つの項が正なので和は $2\sqrt{25}=10$ 以上。等号条件は $x^2=25$。$x>0$ より $x=5$ で最小値 $10$ をとります。`),
  });
attach("chapter-two-check",{
    "complex-numbers":card("虚部は虚数単位の係数",
      m`実数 $a,b$ を使って $a+bi$ と表すと、虚部は $b$ です。$3+i=3+1i$ の虚部は $1$ です。`,
      m`$4-3i$ の虚部は？`,
      m`$4+(-3)i$ と書けるので、虚部は $-3$ です。`),
    "quadratic-equations":card("平方を作って二つの解を読む",
      m`$x^2+2x+5=0$ は、$x^2+2x=(x+1)^2-1$ より $(x+1)^2=-4$。二乗して $-4$ になるのは $\pm2i$ なので、$x=-1\pm2i$ です。`,
      m`$x^2-6x+10=0$ を複素数の範囲で解きなさい。`,
      m`$(x-3)^2=-1$ より $x-3=\pm i$。よって $x=3\pm i$ です。`),
    discriminant:card("根号の中の符号で分ける",
      m`実数係数の二次方程式 $ax^2+bx+c=0$ で $a\ne0$ とします。解の公式の根号の中は $D=b^2-4ac$。正なら異なる二つの実数解、$0$ なら重解、負なら二つの虚数解です。`,
      m`$x^2-2x+3=0$ の解の種類は？`,
      m`$D=(-2)^2-4\cdot1\cdot3=-8<0$ なので、二つの虚数解をもちます。`),
    "equation-from-roots":card("解を代入すると 0 になる因数",
      m`解が $-1,4$ なら、対応する因数は $x-(-1),x-4$。二次の係数が $1$ なら、方程式は $(x+1)(x-4)=0$ です。`,
      m`解が $-3,2$ で、二次の係数が $1$ の二次方程式を作りなさい。`,
      m`$(x+3)(x-2)=0$。展開すると $x^2+x-6=0$ です。`),
    "remainder-theorem":card("商を含む項を消す",
      m`多項式 $P(x)$ を $x+3$ で割ると $P(x)=(x+3)Q(x)+r$。$x=-3$ では積が $0$ になり、余り $r=P(-3)$ だけが残ります。`,
      m`$P(x)=x^2-2x+3$ を $x-4$ で割った余りは？`,
      m`$x-4$ を $0$ にする $4$ を代入します。余りは $P(4)=16-8+3=11$ です。`),
    "higher-equations":card("共通因数を残して積を 0 にする",
      m`$x^3-x=0$ では、$x$ で割ると解 $0$ を失います。$x(x^2-1)=0$ と書けば、$x=0$ または $x^2=1$。解は $0,\pm1$ です。`,
      m`$x^3-64x=0$ と $x^3+64x=0$ を複素数の範囲で解きなさい。`,
      m`どちらも $x$ でくくるので $x=0$ が解です。前者は $x^2=64$ から $x=\pm8$、後者は $x^2=-64$ から $x=\pm8i$ も得ます。`),
  });
attach("chapter-six-check",{
    "average-rate":card("二点を結ぶ直線の傾き",
      m`平均変化率は、出力の増分を入力の増分で割った値です。$f(x)=x^2$ で $x$ が $1$ から $3$ へ変わるときは $\dfrac{9-1}{3-1}=4$ です。`,
      m`$f(x)=x^2$ で、$x$ が $-3$ から $1$ へ変わるときの平均変化率は？`,
      m`出力は $9$ から $1$ へ変わるので、$\dfrac{1-9}{1-(-3)}=-2$ です。`),
    "derivative-at-point":card("一点の傾きを差の比から求める",
      m`$f(x)=x^2$ の $x=2$ における傾きは、$2$ と $2+h$ の間の平均変化率の極限です。$h\ne0$ で差の比を約分してから、$h$ を $0$ に近づけます。`,
      m`$f(x)=x^2$ の $f'(-2)$ を定義から求めなさい。`,
      m`$h\ne0$ で $\dfrac{(-2+h)^2-4}{h}=-4+h$。$h\to0$ として $f'(-2)=-4$ です。`,
      m`\dfrac{(2+h)^2-4}{h}=4+h\longrightarrow4`),
    "derivative-function":card("各点の傾きを式で表す",
      m`$f(x)=x^2$ で位置 $x$ を固定すると、$h\ne0$ で $\dfrac{(x+h)^2-x^2}{h}=2x+h$。$h\to0$ として、各位置の傾きを表す導関数 $f'(x)=2x$ を得ます。`,
      m`$g(x)=2x^2+3$ の導関数を定義から求め、$g(3)$ と $g'(3)$ を区別して答えなさい。`,
      m`$h\ne0$ で差の比は $\dfrac{2(x+h)^2-2x^2}{h}=4x+2h$。$h\to0$ として $g'(x)=4x$。$x=3$ で高さは $g(3)=21$、傾きは $g'(3)=12$ です。`),
    "polynomial-rules":card("微分してから位置を代入する",
      m`正の整数 $n$ に対し $(x^n)'=nx^{n-1}$。定数の導関数は $0$ です。$f(x)=2x^3+x-4$ なら $f'(x)=6x^2+1$ なので、$f'(1)=7$ です。`,
      m`$g(x)=x^3-2x+1$ の導関数と $g'(2)$ を求めなさい。`,
      m`各項を微分して $g'(x)=3x^2-2$。$x=2$ で $g'(2)=12-2=10$ です。`),
    "tangent-line":card("接点と傾きから直線を決める",
      m`$f$ が $x=a$ で微分できるとき、そこでの $y=f(x)$ の接線は、点 $(a,f(a))$ を通り、傾きが $f'(a)$ の直線です。`,
      m`$y=x^2+1$ 上の $x=2$ における接線の方程式は？`,
      m`接点は $(2,5)$。導関数は $2x$ なので傾きは $4$。$y-5=4(x-2)$ より $y=4x-3$ です。`,
      m`y-f(a)=f'(a)(x-a)`),
    "equation-root-count":card("増減で区切って交点を数える",
      m`$f(x)=0$ の解を数えるには、$y=f(x)$ と $x$ 軸の共有点を調べます。多項式は連続なので、増え続けるか減り続ける区間の両端で符号が違えば、その間の解は一つです。極値が $0$ の点も一度だけ数えます。`,
      m`$f(x)=x^3-27x+54$ とします。増減から $f(x)=0$ の異なる実数解の個数を求めなさい。`,
      m`$f'(x)=3(x+3)(x-3)$。$x=-3,3$ で区切ると増加、減少、増加の順です。$x\to-\infty$ で $f(x)\to-\infty$。極大値 $f(-3)=108$ までに交点が一つ、極小値 $f(3)=0$ で一つ。計 $2$ 個です。`),
    "inequality-monotonicity":card("同じ高さになる点を境にする",
      m`実数全体で $f'(x)>0$ なら $f$ は単調増加です。$f(a)=b$ を見つけると、$f(x)>b$ となるのは $x>a$ のときだけです。`,
      m`微分を利用して、実数の範囲で $x^3+2x\ge3$ を解きなさい。`,
      m`$f(x)=x^3+2x$ とすると $f'(x)=3x^2+2>0$。単調増加で $f(1)=3$ なので、等号を含めて $x\ge1$ です。`),
    "inequality-proof":card("差の最小値と等号を調べる",
      m`左辺から右辺を引いた関数を考えます。区間全体での最小値が $0$ 以上なら、不等式は成り立ちます。等号は差が $0$ のときに限ります。`,
      m`微分を利用して $x\ge0$ で $x^3-12x+16\ge0$ を示し、等号条件も答えなさい。`,
      m`左辺を $f(x)$ とすると $f'(x)=3(x-2)(x+2)$。$0\le x<2$ で負、$x>2$ で正なので、最小値は $f(2)=0$ です。よって不等式は成り立ち、等号は $x=2$ のときだけです。`),
  },true);
attach("chapter-seven-check",{
    "axis-one-sign":card("交点で範囲を決め、高さを正にする",
      m`$y=x^2-2x$ は $x=0,2$ で $x$ 軸と交わります。間では $x(x-2)<0$ なので、上は $x$ 軸。高さは $0-(x^2-2x)$ です。`,
      m`$y=2x-x^2$ と $x$ 軸で囲まれる部分の面積は？`,
      m`$x(2-x)>0$ となる $0<x<2$ では曲線が上です。面積は $\int_0^2(2x-x^2)\,dx=4-\dfrac83=\dfrac43$ です。`),
    "axis-split":card("軸を横切るところで区切る",
      m`$y=x-1$ は $x=1$ で $x$ 軸を横切ります。高さは $x<1$ で $1-x$、$x>1$ で $x-1$ です。`,
      m`$0\le x\le5$ で $y=x-1$ と $x$ 軸の間の面積は？`,
      m`$x=1$ で区切ります。$\int_0^1(1-x)\,dx=\dfrac12$ と $\int_1^5(x-1)\,dx=8$ の和は $\dfrac{17}{2}$ です。`),
    "between-bounded":card("指定された区間で高さを積分する",
      m`同じ $x$ で上の値から下の値を引きます。$y=2x+3$ と $y=2x+1$ なら差は常に $2$。全区間で前者が上です。`,
      m`$0\le x\le3$ で、$y=x+4$ と $y=x+1$ の間の面積は？`,
      m`高さは $(x+4)-(x+1)=3$ なので、面積は $\int_0^3 3\,dx=9$ です。`),
    "between-enclosed":card("二つのグラフの交点を両端にする",
      m`区間が与えられていないときは、二つの式を等しいと置いて交点の $x$ 座標を求めます。交点の間でグラフの上下を判定します。`,
      m`$y=4$ と $y=x^2$ で囲まれる部分の面積は？`,
      m`差は $4-x^2=(x+2)(2-x)$。交点は $x=\pm2$。その間では差が正なので直線が上です。面積は $\int_{-2}^2(4-x^2)\,dx=16-\dfrac{16}{3}=\dfrac{32}{3}$ です。`),
    "between-split":card("差の符号が変わるところで区切る",
      m`二つのグラフが入れ替わると、引く順序も逆になります。区間の中で差が $0$ になる点を探し、その左右の符号を比べます。`,
      m`$0\le x\le3$ で、$y=x$ と $y=4-x$ の間の面積は？`,
      m`差 $(4-x)-x=4-2x$ は $x=2$ で正から負に変わります。$\int_0^2(4-2x)\,dx=4$ と $\int_2^3(2x-4)\,dx=1$ を足して $5$ です。`),
  },true);
}
