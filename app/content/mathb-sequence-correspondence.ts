import {indexDemo,arithmeticDemo,squareDemo,ratioDemo} from "../lib/sequence-intro";
import type {FormulaLesson, FormulaStep} from "./formula-correspondence";

const m = String.raw;
const step = (label: string, text: string, ...formulas: string[]): FormulaStep => ({label, text, formulas});
function frame(label: string, text: string, kind: string, stage: number, animated = false): FormulaStep {
  return {label, text, formulas: [], diagram: {kind: "mb-sequence-" + kind, stage, animated, ...(kind==="indices"?{beforeText:true}:{})}};
}
function lesson(title: string, steps: FormulaStep[]): FormulaLesson {
  return {title, goal: steps[0].text, check: "", steps};
}

const {index:n}=indexDemo;
const displayed=arithmeticDemo.values.length;
export const mathBSequenceCorrespondence: Record<string, FormulaLesson> = {
  "mb-sequence-terms": lesson("番号を決めて、項を読む", [
    frame("番号と値", m`数を順に並べたものが数列です。$a_n$ は第 $n$ 項、$a_1$ は初項です。式に $n=${n}$ を入れると、第 $${n}$ 項が分かります。`, "indices", 0),
    frame("一つ後の番号", m`$a_{${n}+1}$ は番号を一つ進めた第 $${n+1}$ 項。$a_{${n}}+1$ は第 $${n}$ 項の値に $1$ を足した数です。`, "indices", 1, true),
  ]),
  "mb-arithmetic": lesson("項の間にある区間を数える", [
    frame("公差を足す回数", m`等差数列では隣り合う項の差が一定です。この差を公差 $d$ といいます。図では $d=${arithmeticDemo.gaps[0]}$。初項から第 $${displayed}$ 項までに $${displayed-1}$ 回足します。`, "gaps", 0),
    step("離れた二項", m`$i<j$ のとき、第 $i$ 項から第 $j$ 項までに公差を $j-i$ 回足します。公差が負でも同じ式です。`, m`a_j-a_i=(j-i)d`, m`a_n=a_1+(n-1)d`),
  ]),
  "mb-arithmetic-sum": lesson("逆順の和を重ねる", [
    frame("項を列にする", m`初項から第 $n$ 項までの和を $S_n$ と書きます。点が $1,2,3,4$ 個と並ぶ図では、全部の点の数が $S_4$ です。`, "pairs", 0),
    frame("同じ和を逆順にする", "もう一枚を半回転すると、どの列も両端の和と同じ高さになります。", "pairs", 1, true),
    step("二枚分から一枚分へ", m`一般の等差数列でも、片方が公差だけ増えると相手は同じだけ減ります。各組の和は一定です。`, m`2S_n=n(a_1+a_n)`, m`S_n=\frac{n(a_1+a_n)}{2}`),
  ]),
  "mb-geometric": lesson("項の値を同じ倍率で動かす", [
    frame("公比と符号", m`等比数列で毎回掛ける一定の数を公比 $r$ といいます。図では $r=${ratioDemo.ratio}$。符号が交互に変わり、絶対値は $${Math.abs(ratioDemo.ratio)}$ 倍ずつになります。`, "ratio", 0),
    step("倍率を掛けた回数", m`初項から第 $n$ 項までに公比を $n-1$ 回掛けます。$r\ne0$ なら、その回数を指数にできます。`, m`a_n=a_1r^{n-1}`),
    step("公比が0のとき", m`公比が $0$ なら、$a_{n+1}=0\cdot a_n$ なので第 $2$ 項からすべて $0$ です。前の項が $0$ のとき、割り算で公比は求められません。`),
  ]),
  "mb-geometric-sum": lesson('公比を掛けて項をそろえる', [
    frame("元の和", m`初項 $1$、公比 $2$ の等比数列で、初めの四項の和を $S$ とします。`, "geosum", 0),
    frame("公比倍した和", m`各項を $2$ 倍すると次の項と同じ値になります。$S$ から $2S$ を引くと、両端だけが残ります。`, "geosum", 1, true),
    step("残った二項", m`初項 $a$、公比 $r$ の等比数列で、第 $n$ 項までの和を $S_n$ とします。$r\ne1$ なら $1-r$ で割れます。`, m`S_n-rS_n=a-ar^n`, m`S_n=\frac{a(1-r^n)}{1-r}`),
    step("公比が1", m`$r=1$ では $1-r=0$ なので割れません。どの項も初項 $a$ と同じなので、$a$ を $n$ 個足します。`, m`S_n=na`),
  ]),
  "mb-sigma": lesson("下端から上端まで一項ずつ読む", [
    step("動く番号", m`$\sum$ は和の記号です。$k$ に下端の $2$ から上端の $5$ までの整数を順に入れ、右の式の値を足します。`, m`\sum_{k=2}^5 k=2+3+4+5`),
    step("定数を足す回数", m`足す数が $3$ なら、$k$ が変わっても同じ $3$ を四回足します。`, m`\sum_{k=2}^5 3=3+3+3+3`),
    step("同じ範囲の和", m`整数 $p$ から $q$ まで（$p\le q$）は両端を含めて $q-p+1$ 項。定数なら、その回数を掛けます。`, m`\sum_{k=p}^q c=(q-p+1)c\quad(c\text{ は定数})`),
  ]),
  "mb-power-sums": lesson("立方体から平方和へ", [
    frame("もとの立方体", m`一辺 $k$ の立方体を一辺 $k+1$ に広げます。図では $k=3$。何が増えるでしょうか。`, "shell", 0),
    frame("増える部品", m`厚さ $1$ の板が三枚、長さ $k$ の棒が三本、角に単位立方体が一個です。`, "shell", 1, true),
    frame("一つの立方体へ", m`部品を戻すと、一辺 $k+1$ の立方体になります。増えた体積は各部品の体積の和です。`, "shell", 2, true),
    step("増えた体積を足す", m`$k=1$ から $n$ まで足すと、途中の立方体は差し引きで消えます。残った式を平方和について解きます。`, m`(n+1)^3-1=3\sum_{k=1}^n k^2+3\sum_{k=1}^n k+n`, m`\sum_{k=1}^n k^2=\frac{n(n+1)(2n+1)}6`),
    step("立方和の形", m`三角数 $T_k=1+\cdots+k=\frac{k(k+1)}2$ では、$T_k-T_{k-1}=k$、$T_k+T_{k-1}=k^2$。二式を掛けてから足すと、最後の平方だけが残ります。`, m`T_k^2-T_{k-1}^2=k^3`, m`\sum_{k=1}^n k^3=T_n^2\quad(T_0=0)`),
  ]),
  "mb-differences": lesson("差を項の間に置く", [
    frame("増えた量", m`次の項から前の項を引いた差を並べたものが階差数列です。$${squareDemo.values.join(",")}$ なら、差は順に $${squareDemo.gaps.join(",")}$ です。`, "gaps", 1),
    step("初項に差を足す", m`$n\ge2$ のとき、第 $n$ 項へ進む最後の一歩は $a_{n-1}$ から $a_n$。初項に $n-1$ 個の差を足します。`, m`a_n=a_1+\sum_{k=1}^{n-1}(a_{k+1}-a_k)`),
  ]),
  "mb-partial-fractions": lesson("通分後の分子から係数を決める", [
    step("因数の間隔", m`正の整数 $k$ で $\frac1{k(k+2)}$ を分数の差に分けます。まず、通分すると同じ分母になる $\frac1k-\frac1{k+2}$ の分子を調べます。`, m`\frac1k-\frac1{k+2}=\frac{(k+2)-k}{k(k+2)}`),
    step("元の分子に合わせる", m`分子を $1$ にするため、差全体を半分にします。`, m`\frac1{k(k+2)}=\frac12\left(\frac1k-\frac1{k+2}\right)`),
  ]),
  "mb-telescoping": lesson("相手のある項と、端に残る項", [
    frame("差を縦に置く", m`$\sum_{k=1}^{4}(b_k-b_{k+1})$。各列に、足す $b_k$ と引く $b_{k+1}$ を並べます。`, "cancel", 0),
    frame("同じ添字をそろえる", "下段を一列動かすと、同じ項が逆の符号で上下に並びます。端には相手がいません。", "cancel", 1, true),
    step("ずれた幅と残る項", m`一つ先との差なら一項ずつ。二つ先との差では、$n\ge2$ のとき二項ずつ残ります。`, m`\sum_{k=1}^n(b_k-b_{k+1})=b_1-b_{n+1}`, m`\sum_{k=1}^n(b_k-b_{k+2})`, m`=b_1+b_2-b_{n+1}-b_{n+2}`),
  ]),
  "mb-weighted-geometric": lesson("べきをそろえて係数を引く", [
    frame("各べきの係数", m`$S=r+2r^2+3r^3$。同じべきの項を引くため、指数ごとに係数を並べます。`, "weighted", 0),
    frame("一つ右のべきへ", m`$r$ を掛けると指数が一つ増えます。$S$ から $rS$ を引くと、最後の列だけ係数は $0-3=-3$ です。`, "weighted", 1, true),
    step("端も含めた差", m`$S=\sum_{k=1}^n kr^k$ でも、$r$ から $r^n$ までの係数の差は $1$。$r^{n+1}$ の係数は $-n$ です。$r\ne1$ なら $1-r$ で割れます。`, m`(1-r)S=\sum_{k=1}^n r^k-nr^{n+1}`),
  ]),
  "mb-recurrence": lesson("初項と漸化式", [
    step("初項と漸化式", m`項どうしの関係を表す式を漸化式といいます。例えば $a_{n+1}=2a_n+1$ は、今の項を $2$ 倍して $1$ を足す規則です。`, m`a_1=1\quad\Longrightarrow\quad a_2=2\cdot1+1=3`),
    step("次の入力", m`求めた $a_2$ を使えば $a_3$ が決まります。初項が分かると、同じ規則で先へ進めます。`, m`a_3=2\cdot3+1=7`, m`a_4=2\cdot7+1=15`),
  ]),
  "mb-recurrence-difference": lesson("更新一回分を、隣の項の差へ", [
    step("変わる量", m`$a_{n+1}=a_n+n$ で決まっているのは、一回で増える量です。$a_2-a_1=1$、$a_3-a_2=2$ と並びます。`),
    step("最初と最後を残す", m`$n\ge2$ では第 $n$ 項までの差は $n-1$ 個。足すと、途中の項は逆符号で打ち消し合います。`, m`a_n-a_1=1+\cdots+(n-1)`),
    step("初項を戻す", m`両辺に初項 $a_1$ を足します。$n=1$ を入れると増えた分が $0$ になり、初項とも一致します。`, m`a_n=a_1+\frac{n(n-1)}2\quad(n\ge1)`),
  ]),
  "mb-affine-recurrence": lesson("固定点からの差を見る", [
    frame("動かない値", m`$a_{n+1}=2a_n+1$ で、$-1$ は更新後も $-1$。初項を $0$ とし、この固定点から各項までを測ります。`, "fixed", 0),
    frame("差の倍率", m`各項 $0,1,3$ から $-1$ を引くと、差は $1,2,4$ と倍になります。`, "fixed", 1, true),
    step("定数項が消える理由", m`一般に $a_{n+1}=pa_n+q$、$p\ne1$ なら、$L=pL+q$ を引くと、固定点からの符号付きの差が毎回 $p$ 倍になります。`, m`a_{n+1}-L=p(a_n-L)`),
    step("元の項に戻す", m`$p\ne0,1$ なら $a_n-L=(a_1-L)p^{n-1}$。$p=0$ なら第 $2$ 項以降は $q$、$p=1$ なら公差 $q$ の等差数列です。`, m`a_n=L+(a_1-L)p^{n-1}\quad(p\ne0,1)`),
  ]),
  "mb-sum-to-term": lesson("二つの和の重なりを取り除く", [
    frame("二つの和", m`$S_n$ は初項から第 $n$ 項までの和。$S_4$ と $S_3$ では、初めの三項が重なります。`, "partial", 0),
    frame("最後の一項", m`$S_4$ から $S_3$ を引けば、重ならない $a_4$ だけが残ります。`, "partial", 1, true),
    step("初項の扱い", m`$S_n$ の式が $n\ge1$ で与えられたとき、$S_{n-1}$ にもこの式が使えるのは $n\ge2$ です。初項は $S_1$ で確かめます。`, m`a_1=S_1,\quad a_n=S_n-S_{n-1}\ (n\ge2)`),
  ]),
  "mb-induction-identities": lesson("次の和に仮定を使う", [
    step("最初の成立", m`$S_n=1+\cdots+n$ とし、$S_n=\frac{n(n+1)}2$ を示します。$n=1$ では両辺とも $1$ です。`),
    {label: "仮定を使う場所", text: m`ある正の整数 $k$ での等式を仮定します。次の和のうち、初めの $k$ 項をこの仮定で置き換えます。`, formulas: [], motion: {
      source: m`S_k={\color{#176c82}{\frac{k(k+1)}2}}`,
      template: m`S_{k+1}={\color{#176c82}{S_k}}+(k+1)`,
      target: m`S_{k+1}={\color{#176c82}{\frac{k(k+1)}2}}+(k+1)`,
      parts: [{tex: m`\color{#176c82}{\frac{k(k+1)}2}`, color: "#176c82"}],
    }},
    step("次の式につなぐ", m`共通の $k+1$ をくくると、目標の右辺になります。初めが成り立ち、任意の $k$ から次へ進めるので、すべての正の整数で成立します。`, m`\frac{k(k+1)}2+(k+1)=\frac{(k+1)(k+2)}2`),
  ]),
  "mb-induction-properties": lesson("次の式に、仮定を使える形を作る", [
    step("最初の倍数", m`$4^n-1$ が $3$ の倍数であることを示します。$n=1$ では $4-1=3$ です。`),
    step("仮定の形を残す", m`任意の正の整数 $k$ で $4^k-1=3t$（$t$ は整数）と仮定します。次の式にも $4^k-1$ を作ります。`, m`4^{k+1}-1=4(4^k-1)+3`),
    step("同じ性質へ", m`代入すると $3(4t+1)$。括弧の中が整数なので、次も $3$ の倍数です。初めの成立と合わせ、すべての正の整数で成立します。`),
    step("不等式を引き継ぐとき", m`不等式でも、次の式に仮定を使います。$k\ge1$ で $2^k\ge k+1$ とすると、正の $2$ を掛けても向きは変わらず、$2^{k+1}\ge2(k+1)\ge k+2$ です。`),
  ]),
};
