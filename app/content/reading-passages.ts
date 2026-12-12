import { math1QuadraticReadingContext as quadratic } from "./math1-quadratic-reading-context";
import { math3ReadingContext as calculus } from "./math3-reading-context";
import { math2ReadingContext as functions } from "./math2-reading-context";

const m = String.raw;
type Reminder = { opening: string; context: string };

// Only carry facts the current paragraph needs from an earlier one. The
// opening is matched to a unique passage, never to its position in the
// sequence. The content check fails if an edit makes the match ambiguous.
function carry(opening: string, context: string): Reminder {
  return { opening, context };
}
export const readingReminders: Record<string, Reminder[]> = {
  "m1-graph-points": [
    carry("横座標を代入し、", quadratic["m1-graph-points"]),
  ],
  "m1-basic-parabola": [
    carry("$a>0$ なら", quadratic["m1-basic-parabola"]),
    carry("$|a|$ が大きいと", "同じ $x$ で $y=ax^2$ の値を比べます。"),
  ],
  "m1-parabola-extrema": [
    carry("$y=-(x+1)^2+3$", quadratic["m1-parabola-extrema"]),
  ],
  "exponential-graph": [
    carry("$y=2^x$ では", functions["exponential-graph"]),
  ],
  "logarithm-meaning": [
    carry(m`$\log_2 (`, functions["logarithm-meaning"]),
  ],
  "m3-function-input": [
    carry("$f(x+h)$ では", calculus["m3-function-input"]),
    carry("$f(x+h)$ は入力", calculus["m3-function-input"]),
  ],
  "m3-geometric-sequence-limit": [
    carry("$r=1$ なら", calculus["m3-geometric-sequence-limit"]),
  ],
  "m3-infinite-series-meaning": [
    carry("級数が収束すれば", calculus["m3-infinite-series-meaning"]),
    carry("調和級数では", m`$\sum_{n=1}^{\infty}\frac1n$ の部分和を考えます。`),
  ],
  "m3-exponential-log-limits": [
    carry("$e^x$ は", m`$\log$ は自然対数です。`),
    carry(m`$t\to0$ で`, m`$u\to0$ のとき $\frac{\log(1+u)}u\to1$。`),
  ],
  "m3-derivative-definition": [
    carry("$f(x+h)$ では", m`差商は $\frac{f(x+h)-f(x)}h$ です。`),
    carry(m`$h\ne0$ の間に`, m`差商は $\frac{f(x+h)-f(x)}h$ です。`),
    carry("約分は", m`$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h$。`),
  ],
  "m3-trigonometric-derivatives": [
    carry("正弦の公式は", "角は弧度法で表します。"),
    carry("余弦も", calculus["m3-trigonometric-derivatives"]),
    carry(m`$(\sin x)'=`, "角は弧度法で表します。"),
  ],
  "m3-exponential-log-derivatives": [
    carry("対数の差商では", m`$\log$ は自然対数です。`),
    carry("一般の底では", m`$\log$ は自然対数です。`),
  ],
  "m3-logarithmic-differentiation": [
    carry(m`$\log y=`, calculus["m3-logarithmic-differentiation"]),
    carry("対数を取ってから", m`$\log y=x\log x$ から $\frac{y'}{y}=\log x+1$。`),
  ],
  "m3-unknown-contact": [
    carry("「ある点を通る接線」", "接点で有限な微分係数がある場合を扱います。"),
    carry("接点の横の座標を $t$ と置き、", calculus["m3-unknown-contact"]),
  ],
  "m3-linear-approximation": [
    carry("計算しやすい点の近く", calculus["m3-linear-approximation"]),
    carry("$a$ の近くの", calculus["m3-linear-approximation"]),
    carry("$a$ は目的の点", m`$f(a+h)\approx f(a)+f'(a)h$。`),
  ],
  "m3-mean-value-theorem": [
    carry("区間全体の平均変化率", calculus["m3-mean-value-theorem"]),
    carry("連続性と微分可能性を", calculus["m3-mean-value-theorem"]),
  ],
  "m3-trig-basic-integrals": [
    carry(m`$(\sin x)'=`, "角は弧度法で表します。"),
  ],
  "m3-power-integrals": [
    carry("$x^r$ の積分で", m`$\frac1x$ は $0$ を含まない区間で積分します。`),
  ],
  "m3-linear-inner-integrals": [
    carry("例えば $2x+1$ の原始関数", m`$F'=f$、$a\ne0$ なら $f(ax+b)$ の原始関数の一つは $\frac1a F(ax+b)$。`),
    carry("中身を保って", calculus["m3-linear-inner-integrals"]),
  ],
  "m3-log-derivative-integrals": [
    carry("分母の符号で", calculus["m3-log-derivative-integrals"]),
  ],
  "m3-partial-fractions": [
    carry(m`$\dfrac1{x(x+1)}=`, m`$x\ne0,\;x\ne-1$ とします。`),
  ],
  "m3-radical-substitution": [
    carry("ここでは $x>0$", m`$t=\sqrt{x}$ なら $x=t^2$、$dx=2t\,dt$。`),
  ],
  "m3-trig-substitution": [
    carry("$-1<x<1$", m`$x=\sin\theta$ なら $\sqrt{1-x^2}=|\cos\theta|$。`),
    carry("元の変数に戻す際", calculus["m3-trig-substitution"]),
  ],
  "m3-integral-properties": [
    carry(m`$\int_b^a`, "区間全体で $f$ は連続、$F'=f$ とします。"),
  ],
  "m3-integral-symmetry": [
    carry("負の側で", calculus["m3-integral-symmetry"]),
  ],
  "m3-rotation-direction": [
    carry(m`$x\ge0$ の領域で`, m`$y$ 軸からの距離が半径です。`),
  ],
  "m3-parametric-length": [
    carry("速さを時間で積分", m`$t$ を時刻とすると、速さは $\sqrt{x'(t)^2+y'(t)^2}$ です。`),
  ],
  "m3-displacement-distance": [
    carry("道のりは進む向きに", calculus["m3-displacement-distance"]),
  ],
};

export function readingPassages(slug: string, introduction: string[], rule: string) {
  const paragraphs = introduction.includes(rule) ? introduction : [...introduction, rule];
  return paragraphs.map(text => ({
    text,
    context: readingReminders[slug]?.find(item => text.startsWith(item.opening))?.context,
  }));
}
