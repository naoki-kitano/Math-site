import type {FormulaLesson} from './formula-correspondence';

const m = String.raw;

export const math3FunctionLimitCorrespondence: Record<string, FormulaLesson> = {
  'm3-composition-domain': {
    title: '外側の関数に何が入るか', goal: '内側の出力が、外側の入力になる条件を追います。', check: '',
    steps: [
      {label: '外側の条件', text: m`$f(u)=\sqrt u$ は、入力 $u$ が $0$ 以上のときに使えます。`, formulas: [m`u\ge0`]},
      {label: '内側の出力', text: m`内側を $g(x)=4-x^2$ とします。どの実数でも計算でき、その出力が $u$ の位置に入ります。`, formulas: [], motion: {
        source: m`g(x)={\color{#176c82}{4-x^2}}`, template: m`{\color{#176c82}{u}}\ge0`, target: m`{\color{#176c82}{4-x^2}}\ge0`, parts: [{tex: m`\color{#176c82}{4-x^2}`, color: '#176c82'}],
      }},
      {label: '入力の範囲', text: m`$x^2\le4$ なら平方根を取れます。両端では根号の中が $0$ です。`, formulas: [m`f(g(x))=\sqrt{4-x^2}`, m`-2\le x\le2`]},
    ],
  },
  'm3-one-sided-limits': {
    title: '同じ位置に、左右から近づく', goal: '近づく側ごとに高さを読みます。', check: '',
    steps: [
      {label: '二つの枝', text: m`$f(x)=\dfrac{|x|}{x}$ は、$x>0$ で $1$、$x<0$ で $-1$。白丸は $x=0$ で値が定まらないことを表します。`, formulas: [], diagram: {kind: 'one-sided-jump', stage: 0, animated: false}},
      {label: '右から近づく', text: m`右の枝に沿って $0$ に近づくと、高さはずっと $1$ です。`, formulas: [m`\lim_{x\to0+0}f(x)=1`], diagram: {kind: 'one-sided-jump', stage: 1}},
      {label: '左から近づく', text: m`左の枝では高さが $-1$。左右が違う高さに近づくので、両側からの極限はありません。`, formulas: [m`\lim_{x\to0-0}f(x)=-1`], diagram: {kind: 'one-sided-jump', stage: 2}},
    ],
  },
  'm3-limit-and-value': {
    title: '近づく高さと、点の値', goal: '点の近くと、点そのものを分けて読みます。', check: '',
    steps: [
      {label: '点の近く', text: m`$x\ne1$ で $g(x)=x+1$ とします。白丸は、まだ値を決めていない点です。`, formulas: [], diagram: {kind: 'limit-nearby', stage: 0, animated: false}},
      {label: '左右から近づく', text: m`$x$ を左右から $1$ に近づけると、高さは両側とも $2$ に近づきます。`, formulas: [], diagram: {kind: 'limit-nearby', stage: 1, animated: true}},
      {label: '一点の値を決める', text: m`$g(1)=5$ と決めても、$x\ne1$ のグラフは同じです。極限値は $2$ のままです。`, formulas: [], diagram: {kind: 'limit-nearby', stage: 2, animated: true}},
    ],
  },
  'm3-telescoping-series': {
    title: 'どの分数に引き合う相手があるか', goal: '有限個の項を並べてから、その和の極限を取ります。', check: '',
    steps: [
      {label: '一項を差に分ける', text: m`$k$ は正の整数です。隣り合う逆数の差を通分すると、分子が $(k+1)-k=1$ になります。`, formulas: [m`\dfrac{1}{k(k+1)}=\dfrac1k-\dfrac1{k+1}`]},
      {label: '四項を並べる', text: m`$k=1,2,3,4$ の順に、一つの列に一項分の差を置きます。`, formulas: [], diagram: {kind: 'mb-sequence-reciprocals', stage: 0, animated: false}},
      {label: '同じ分母をそろえる', text: m`負の分数を一列右に移すと、同じ分母の正の分数と引き合います。相手のない両端が残ります。`, formulas: [], diagram: {kind: 'mb-sequence-reciprocals', stage: 1, animated: true}},
      {label: '有限和から無限和へ', text: m`第 $N$ 項までなら、最後に引くのは $\dfrac1{N+1}$。この分数が $0$ に近づくので、級数の和は $1$ です。`, formulas: [m`S_N=1-\dfrac1{N+1}`, m`\lim_{N\to\infty} S_N=1`]},
    ],
  },
  'm3-sequence-squeeze': {
    title: '先の項がすべて入る帯', goal: '振動する数列の上限と下限を縮めます。', check: '',
    steps: [
      {label: '上下からおさえる', text: m`$a_n=\dfrac{\sin n}{n}$（弧度法）とします。$|\sin n|\le1$ なので、$n\ge2$ の項はすべてこの帯の中に入ります。`, formulas: [], diagram: {kind: 'limit-squeeze', stage: 0, animated: false}},
      {label: '先の項に絞る', text: m`$n\ge5$ に絞ると、同じ点列をもっと細い帯で囲めます。各点の位置は変わりません。`, formulas: [], diagram: {kind: 'limit-squeeze', stage: 1, animated: true}},
      {label: '極限を決める', text: m`正の整数 $N$ 以降なら、$0$ からの距離はすべて $\dfrac1N$ 以下。$N$ を大きくすれば、いくらでも $0$ の近くに収まります。`, formulas: [m`|a_n|\le\dfrac1n\le\dfrac1N\quad(n\ge N)`, m`\lim_{n\to\infty}a_n=0`]},
      {label: '同じ値にはさむ', text: m`一般にも、十分先のすべての項で $b_n\le a_n\le c_n$ が成り立ち、上下が同じ $L$ に近づけば、$a_n$ も $L$ に近づきます。`, formulas: [m`b_n\to L,\quad c_n\to L\quad\Longrightarrow\quad a_n\to L`]},
    ],
  },
};
