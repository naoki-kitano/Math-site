import type { Exercise } from "./lessons";

type Decision = Pick<Exercise,"prompt"|"hints"|"steps"|"answer"> & {reserveSource?:true};
const m = String.raw;
function ask(prompt:string, hint:string, reasoning:string, answer:string, reserveSource?:true):Decision {
  return { prompt, reserveSource, hints:[hint], steps:[{title:"",text:reasoning},{title:"",text:answer}], answer:reasoning+"\n"+answer };
}

// One transfer question per section. Keep the original skill, correction
// pathway and alternate. Only the chapter copy uses the changed conditions.
export const mathOneDecisions: Readonly<Record<string,Decision>> = {
  "m1-real-numbers-classification":ask(
    m`$\frac{-12}{4}$ に当てはまるものを、整数・有理数・無理数からすべて挙げ、理由も答えなさい。`,
    "分数という見た目だけで決めず、値を求めます。",
    m`$\frac{-12}{4}=-3$ なので整数です。$-3$ は $\frac{-3}{1}$ とも書けます。`,
    "整数であり、有理数でもあります。整数の比で表せるので無理数ではありません。",
  ),
  "m1-quadratic-factorization-nonmonic":ask(
    "$2x^2+9x+4$ を因数分解しなさい。$(2x+4)(x+1)$ としてよいかも答えなさい。",
    "定数の積が合っても、どの項の係数が変わるでしょうか。",
    "候補の一次の項は $2x+4x=6x$ で不足します。$1$ と $4$ を入れ替えると $8x+x=9x$ です。",
    "この候補は使えません。$2x^2+9x+4=(2x+1)(x+4)$ です。",
  ),
  "m1-square-roots-principal":ask(
    m`$a=-6$ のとき $\sqrt{a^2}$ は $a$ と $-a$ のどちらですか。理由も答えなさい。`,
    "根号が表す値の符号を考えます。",
    m`$a^2=36$、$\sqrt{36}=6$。根号は二乗して $36$ になる二つの数のうち、正の方を表します。`,
    m`$-a=6$ なので $\sqrt{a^2}=-a$ です。`,
  ),
  "m1-simultaneous-inequalities-singleton":ask(
    m`$2x\ge4$ と $x+1\le3$ を同時に満たす実数 $x$ をすべて求めなさい。`,
    "二つの範囲を数直線に置き、端の値も確かめます。",
    m`一つ目は $x\ge2$、二つ目は $x\le2$。$2$ より大きくても小さくても、一方を満たしません。`,
    "両方で等号が成り立つ $x=2$ だけです。",
    true, // Solving the two inequalities recovers the original question.
  ),
  "m1-set-operations-intersection":ask(
    m`$A=\{0,2,4\},B=\{-1,0,1\}$ とします。$A\cap B$ は空集合ですか。共通部分を求めなさい。`,
    "両方の集合に入っている数を一つずつ探します。",
    "$2,4$ は $B$ にありません。$0$ は $A$ にも $B$ にも入っています。",
    m`$A\cap B=\{0\}$。一つの要素を持つので、空集合ではありません。`,
  ),
  "m1-statements-counterexamples-counterexample":ask(
    "実数 $x$ について「$x^2>x$ ならば $x>1$」は正しいですか。正しくなければ反例を示しなさい。",
    "仮定を満たして結論を満たさない数を探します。負の数も候補です。",
    "$x=-2$ なら $x^2=4$。$4>-2$ ですが、$-2>1$ は成り立ちません。",
    "正しくありません。反例は $x=-2$ です。",
  ),
  "m1-condition-negation-quantifier":ask(
    m`「すべての整数 $n$ について $n^2\ge1$」の否定を書き、その否定を満たす整数の例を挙げなさい。`,
    "元の主張を崩すのに何個の例があればよいでしょうか。",
    m`例が一つでもあれば十分です。$1$ 以上でないことを $1$ 未満と表します。`,
    "否定は「ある整数 $n$ について $n^2<1$」。$n=0$ が一例です。",
  ),
  "m1-proof-contrapositive-choose-parity-contra":ask(
    "整数 $n$ について「$n^2+2$ が奇数ならば $n$ は奇数である」を証明しなさい。方法を選ぶ理由も述べなさい。",
    "結論を否定すると、$n$ をどのような式で表せますか。",
    "結論の否定から始めます。対偶は「$n$ が偶数ならば $n^2+2$ は偶数」です。",
    "対偶を選ぶのは偶数を $2k$ と書けるからです。整数 $k$ について $n=2k$ なら $n^2+2=2(2k^2+1)$ で偶数です。対偶が真なので元の命題も真です。",
  ),
  "m1-function-values-function-uniqueness":ask(
    "対応 $(x,y)$ が $(1,4),(2,4),(3,1)$ のとき、$y$ は $x$ の関数ですか。さらに $(2,5)$ を加えるとどうなりますか。",
    "同じ入力に対して、出力がいくつあるかを見ます。",
    "初めはどの $x$ にも $y$ が一つです。異なる入力が同じ $4$ に対応しても構いません。",
    "初めは関数です。追加後は $x=2$ に $4$ と $5$ が対応するので関数ではありません。",
  ),
  "m1-completing-square-integer-completion":ask(
    "$x^2-10x+4$ を平方完成しなさい。$(x-5)^2+4$ ではいけない理由も示しなさい。",
    "二乗を展開したときの定数を元の式と比べます。",
    "$(x-5)^2=x^2-10x+25$。そのまま $4$ を足すと、元の式より $25$ 大きくなります。",
    "$25$ を引いて $x^2-10x+4=(x-5)^2-21$ です。",
  ),
  "m1-interval-extrema-axis-outside":ask(
    m`$-2\le x\le1$ で $y=(x-3)^2-4$ の最大値・最小値と、そのときの $x$ を求めなさい。`,
    "軸に最も近い点と最も遠い点を、指定された範囲で探します。",
    "軸 $x=3$ は区間の外です。区間内では左端 $-2$ が最も遠く、右端 $1$ が最も近くなります。",
    "最大値は $x=-2$ で $25-4=21$、最小値は $x=1$ で $4-4=0$ です。",
  ),
  "m1-quadratic-factor-equation-unsafe-division":ask(
    "$2x^2=7x$ の両辺を $x$ で割って解くと、すべての解が得られますか。解も求めなさい。",
    "割ろうとする数が $0$ の場合を元の式で確かめます。",
    "$x=0$ も解ですが、両辺を $x$ で割るとこの解が消えます。移項して $x(2x-7)=0$ とします。",
    m`割るだけでは不十分です。解は $x=0,\frac72$ です。`,
  ),
  "m1-quadratic-model-rectangle-model":ask(
    m`周が $18\,\mathrm{cm}$ の長方形で、一辺を $x\,\mathrm{cm}$ とします。面積 $S\,\mathrm{cm}^2$ を $x$ の式で表し、$x$ の範囲を求めなさい。`,
    "二種類の辺の長さを足すと、周の長さの何倍ですか。",
    m`隣り合う二辺の和は $9\,\mathrm{cm}$。もう一辺の長さは $(9-x)\,\mathrm{cm}$ です。`,
    "$S=x(9-x)$。どちらの辺も正なので、$0<x<9$ です。",
  ),
  "m1-trig-sides-angles-side-from-angle-denominator":ask(
    m`直角三角形で、$60^\circ$ の角に隣り合う辺のうち斜辺でない方の長さは $7$ です。斜辺の長さを求めなさい。`,
    "隣の辺と斜辺を比べる三角比を選びます。",
    m`斜辺の長さを $x$ とすると、$\cos60^\circ=\frac7x=\frac12$。求める長さは分母にあります。`,
    "$x=14$。斜辺は長さ $7$ の辺より長くなります。",
  ),
  "m1-triangle-choice-choose-triangle-method":ask(
    m`三角形 $ABC$ で $AB=5,AC=3,\angle BAC=120^\circ$ です。$BC$ の長さを求め、使った方法の理由も説明しなさい。`,
    "分かっている角と二辺の位置関係に注目します。",
    m`二辺とその間の角が分かるので、余弦定理を選びます。$\cos120^\circ=-\frac12$ です。`,
    m`$BC^2=25+9-30\times(-\frac12)=49$。長さは正なので $BC=7$ です。`,
  ),
  "m1-triangle-area-triangle-area":ask(
    m`三角形 $ABC$ で $AB=8,AC=3,\angle BAC=150^\circ$ です。面積を求めなさい。`,
    "鈍角でも、高さを表すのはどの三角比でしょうか。",
    m`$\sin150^\circ=\sin30^\circ=\frac12$。底辺を $AB$ とすれば、高さは $3\sin150^\circ$ です。`,
    m`面積は $\frac12\cdot8\cdot3\cdot\frac12=6$ です。`,
  ),
  "m1-histogram-class-frequency":ask(
    "六人の記録は $4,5,5,9,10,12$ 分です。$5$ 分以上 $10$ 分未満の階級の度数と相対度数を求めなさい。",
    "$5$ 分と $10$ 分の記録が、それぞれ入るかどうか確かめます。",
    "$5$ は含み、$10$ は含みません。記録は $5,5,9$ の三つです。",
    m`度数は $3$、相対度数は $\frac36=\frac12$ です。`,
  ),
  "m1-representative-values-pooled-mean":ask(
    "三人の平均は $8$ 分、別の一人は $4$ 分です。四人の平均は $6$ 分でよいですか。正しい平均を求めなさい。",
    "平均を出す前に、各グループの合計を求めます。",
    m`グループの人数が違うので、二つの平均を同じ重みで扱えません。合計は $3\times8+4=28$ 分です。`,
    m`平均は $\frac{28}{4}=7$ 分です。`,
  ),
  "m1-correlation-coefficient-correlation-domain":ask(
    "三組の記録 $(1,5),(2,5),(3,5)$ があります。相関係数は $0$ と言えますか。理由も答えなさい。",
    "横と縦の値は、それぞればらついていますか。",
    "$y$ はどの組も $5$ です。標準偏差が $0$ なので、相関係数の分母が $0$ になります。",
    "$0$ とは言えません。この場合、相関係数は定義できません。",
  ),
  "m1-hypothesis-thinking-simulation-decision":ask(
    m`硬貨を投げるたびに表の確率は $\frac12$ で、各回は互いに独立と仮定します。$10$ 回投げて表が出やすいか調べ、観測以上に表に偏る割合が $5\%$ 以下なら仮定を疑うと先に決めました。計算機実験で $2000$ 組中 $100$ 組が該当しました。どう判断しますか。`,
    "事前に決めた基準に、境目を含むか確かめます。",
    m`シミュレーションでの割合は $\frac{100}{2000}=0.05=5\%$ です。`,
    m`$5\%$ ちょうども「以下」に含むので、決めた基準では仮定を疑います。`,
  ),
};

export function addMathOneCheck(
  bank: Exercise[], group: {exerciseIds:string[]}, question: Exercise,
): Exercise {
  const transfer=question.stage==="practice"&&mathOneDecisions[question.family];
  const first=transfer&&!bank.some(q=>q.family===question.family&&q.stage==="practice");
  let item=question;
  if(first&&transfer){
    const {reserveSource,...work}=transfer;
    item={...question,...work,sameCalculation:undefined,answerInSteps:true,
      ...(reserveSource&&{reserveDuringRepair:[question.prompt]})};
  }
  bank.push(item);
  if(item.stage==="practice"){
    if(first)group.exerciseIds.unshift(item.id);
    else group.exerciseIds.push(item.id);
  }
  return item;
}
