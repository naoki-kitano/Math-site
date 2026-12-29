import {lines} from "./matha-space-questions";
import {paperFields} from "./matha-authoring";
import type {ReviewAlternate} from "./review-alternates";
import {asReview,explainSquare} from "./decision-examples";

const m=String.raw;
function paper(prompt:string,hint:string,title:string,reason:string,answer:string):ReviewAlternate {
  return {kind:"paper",prompt,hint,title,reason,answer};
}

// Splitting a pair can leave either original with no other way to test the
// same decision. These are review-only. Do not append them to the lesson.
export const decisionAlternates={
  "m3-definite-integrals-check-practice-19-v1":paper(
    m`$\dfrac{d}{dx}\int_{x^2}^{3x}\cos t\,dt$ を求めなさい。`,
    "両端で、積分する関数の値と端の変化率を組み合わせます。",
    "両端の変化率",
    m`上端の変化率は $3$、下端は $2x$。下端が増えた分は積分から引くので、$3\cos(3x)-2x\cos(x^2)$ です。`,
    m`$3\cos(3x)-2x\cos(x^2)$`,
  ),
  "m3-definite-integrals-check-review-19-v1":paper(
    m`$\dfrac{d}{dx}\int_{x-1}^{x+2}e^t\,dt$ を求めなさい。`,
    "上端と下端をそれぞれ微分してみましょう。",
    "同じ速さで動く両端",
    m`両端の変化率はともに $1$。上端で加わる分から下端で減る分を引き、$e^{x+2}-e^{x-1}$ です。`,
    m`$e^{x+2}-e^{x-1}$`,
  ),
  "m1-number-expression-check-practice-m1-simultaneous-inequalities-singleton-v1":paper(
    m`$3x\le -6$ と $x+5\ge3$ を同時に満たす実数 $x$ をすべて求めなさい。`,
    "それぞれの不等式を解いて、範囲の重なる部分を探します。",
    "共通する端点",
    m`一つ目は $x\le -2$、二つ目は $x\ge -2$。どちらの端も含むので、共通するのは $x=-2$ だけです。`,
    "$x=-2$",
  ),
  "m1-number-expression-check-review-m1-simultaneous-inequalities-singleton-v1":paper(
    m`$x\le 5$ と $x\ge 5$ を同時に満たす実数 $x$ をすべて求めなさい。`,
    "二つの範囲は、端の数を含みますか。",
    "重なるのはどこ？",
    m`$5$ より小さい数は $x\ge5$ を、$5$ より大きい数は $x\le5$ を満たしません。両方を満たすのは $x=5$ です。`,
    "$x=5$",
  ),
  "m1-sets-logic-check-m1-statements-counterexamples-counterexample-1-v1":paper(
    m`実数 $x$ について「$x^2>4$ ならば $x>2$」は正しいですか。正しくなければ反例を示しなさい。`,
    "仮定を満たす負の数はありますか。",
    "仮定と結論",
    m`$x=-3$ なら $x^2=9>4$ ですが、$x>2$ ではありません。反例があるので、この命題は偽です。`,
    "偽。反例は $x=-3$ など。",
  ),
  "m1-quadratics-check-m1-completing-square-integer-completion-1-v1":asReview(explainSquare(3,2)),
  "ma-space-construction-check-ma-space-lines-edge-position-2-v1":asReview(paperFields("二直線の共通点",lines("BC","CG"))),
  "ma-integers-check-ma-prime-factorization-divisor-count-2-v1":paper(
    m`$108=2^2\times3^3$ の正の約数のうち偶数は何個ありますか。`,
    "偶数なら、素因数 $2$ を少なくとも一つ使います。",
    "素因数ごとの選び方",
    m`$2$ の指数は $1,2$ の $2$ 通り。$3$ の指数は $0,1,2,3$ の $4$ 通りです。独立に選べるので $2\times4=8$ 個です。`,
    "$8$ 個",
  ),
  "ma-integers-check-ma-prime-factorization-divisor-count-7-v1":paper(
    m`$200=2^3\times5^2$ の正の約数のうち奇数は何個ありますか。`,
    "奇数の約数には、素因数 $2$ をいくつ使えますか。",
    "奇数の約数に使える素因数",
    m`奇数では $2$ の指数は $0$。$5$ の指数だけを $0,1,2$ から選ぶので、$1,5,25$ の $3$ 個です。`,
    "$3$ 個",
  ),
  "mb-sequences-check-mb-sequence-terms-term-2-v1":paper(
    "$a_n=2n-5$ です。第 $9$ 項と、値が $9$ の項は同じですか。それぞれの番号と値を答えなさい。",
    "第 $9$ 項なら $n=9$。値が $9$ なら、何を $9$ とおきますか。",
    "番号と項の値",
    m`$a_9=2\cdot9-5=13$。値が $9$ なら $2n-5=9$ を解いて $n=7$。第 $9$ 項は $13$、値が $9$ なのは第 $7$ 項です。`,
    "$a_9=13$、$a_7=9$ で、別の項です。",
  ),
  "mb-sequences-check-mb-sequence-terms-term-6-v1":paper(
    "$a_n=8-n$ です。第 $4$ 項と、値が $4$ の項は同じですか。理由も答えなさい。",
    "番号を代入した結果と、値から逆に求めた番号を比べます。",
    "番号と値が等しくなるとき",
    "$a_4=8-4=4$ です。逆に $8-n=4$ から $n=4$。どちらも第 $4$ 項を指しています。",
    "同じです。$a_4=4$。",
  ),
  "mb-inference-check-mb-sampling-target-2-v1":paper(
    "全校生徒 $720$ 人のうち、通学に電車を使う $180$ 人の睡眠時間を調べます。この $180$ 人から無作為に $30$ 人を選びました。母集団と標本を答えなさい。",
    "誰について知りたいのかと、実際に調べた人を区別します。",
    "調べたい人の範囲",
    "知りたいのは電車通学者の睡眠時間です。母集団は電車で通う $180$ 人、標本はそこから選んだ $30$ 人です。",
    "母集団は電車通学者 $180$ 人、標本は選んだ $30$ 人です。",
  ),
  "mb-inference-check-mb-sampling-target-6-v1":paper(
    "ある高校の全校生徒 $540$ 人の読書時間を知るため、$1$、$2$、$3$ 年生から無作為に $12$ 人ずつ選びました。母集団と標本を人数とともに答えなさい。",
    "標本には、どの学年から選んだ人が含まれますか。",
    "各学年から選んだ人数",
    m`対象は全校生徒 $540$ 人です。標本は各学年の $12$ 人を合わせた $12\times3=36$ 人です。`,
    "母集団は全校生徒 $540$ 人、標本は選んだ計 $36$ 人です。",
  ),
  "mc-space-check-mc-space-coordinates-projection-2-v1":paper(
    "$xy$ 平面に点 $P$ から下ろした垂線の足は $H(-2,1,0)$ で、$PH=4$ です。点 $P$ の座標をすべて求めなさい。",
    "平面からの距離が同じになるのは、平面のどちら側ですか。",
    "高さと距離",
    m`垂線は $z$ 軸に平行なので $P=(-2,1,z)$。距離が $|z|=4$ となるのは $z=4,-4$ のときです。したがって $(-2,1,4),(-2,1,-4)$ です。`,
    "$(-2,1,4),(-2,1,-4)$",
  ),
  "mc-space-check-mc-space-coordinates-projection-6-v1":paper(
    "点 $P$ は $xy$ 平面より上にあり、平面からの距離は $2$ です。垂線の足は $H(3,-2,0)$ です。点 $P$ の座標を求めなさい。",
    "平面より上にあるとき、$z$ 座標の符号はどうなりますか。",
    "高さの符号",
    "垂線は $z$ 軸に平行なので、$x,y$ 座標は $H$ と同じです。平面より上で $|z|=2$ を満たすのは $z=2$。よって $P(3,-2,2)$ です。",
    "$P(3,-2,2)$",
  ),
  "jr-data-check-jr-frequency-quartiles-relative-4-v1":paper(
    "読書時間が $1$ 時間以上の人は、$A$ 組では $30$ 人中 $6$ 人、$B$ 組では $24$ 人中 $6$ 人です。両組の相対度数を求めて比べなさい。",
    "各組の人数のうち、何人が条件に合いますか。",
    "人数が同じでも割合は？",
    m`$A$ 組は $\frac{6}{30}=0.2$、$B$ 組は $\frac{6}{24}=0.25$。該当する人数が同じでも、全体が少ない $B$ 組の方が相対度数は大きくなります。`,
    "$A$ 組は $0.2$、$B$ 組は $0.25$。$B$ 組の方が大きいです。",
  ),
} satisfies Record<string,ReviewAlternate>;

export const coinAlternates={
  "ma-probability-check-ma-events-coin-event-2-v1":paper(
    "硬貨を $3$ 回投げます。表が少なくとも $2$ 回出る結果を「表表裏、表裏表、裏表表」と書きました。これで全部ですか。理由も答えなさい。",
    "条件を満たす表の回数をすべて考えます。",
    "表が条件に合う回数",
    "挙げたのは表がちょうど $2$ 回の結果です。$3$ 回でも「少なくとも $2$ 回」を満たすので、表表表が抜けています。",
    "表表表も含めた $4$ 通りです。",
  ),
  "ma-probability-check-ma-events-coin-event-7-v1":paper(
    "硬貨を $3$ 回投げます。裏がちょうど $1$ 回出る結果を「裏表表、表裏表、表表裏、表裏裏」と書きました。過不足はありますか。",
    "裏が出る位置を一つだけ選びます。",
    "裏が出る位置",
    "裏は $1$ 回目、$2$ 回目、$3$ 回目のいずれか一つです。表裏裏には裏が二つあるので、この条件に合いません。",
    "表裏裏が余分です。不足はありません。",
  ),
} satisfies Record<string,ReviewAlternate>;
