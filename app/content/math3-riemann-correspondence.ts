import type {FormulaLesson} from './formula-correspondence';
const m=String.raw;
export const math3RiemannCorrespondence:Record<string,FormulaLesson>={
 'm3-riemann-sums':{title:'長方形の和から面積へ',goal:'幅・高さ・足す範囲を対応させます。',check:'',steps:[
  {label:'幅を決める',text:m`$y=x^2$ と $x$ 軸の間を長方形で近似します。区間 $[0,1]$ を $n$ 等分すれば、幅はどれも同じです。`,diagram:{kind:'riemann',stage:0},formulas:[m`\Delta x={\color{#936114}{\dfrac1n}}`]},
  {label:'高さを掛ける',text:m`右端 $x_k=\tfrac kn$ での高さに幅を掛けると、一枚の面積 $A_k$ です。`,diagram:{kind:'riemann',stage:1},formulas:[m`A_k={\color{#936114}{\dfrac1n}}\cdot{\color{#176c82}{\left(\dfrac kn\right)^2}}`]},
  {label:'すべてを足す',text:m`高さを右端で決めた長方形を $n$ 枚足すと、曲線より少しはみ出します。`,diagram:{kind:'riemann',stage:2},formulas:[m`S_n=\sum_{k=1}^n A_k`]},
  {label:'幅を小さくする',text:m`右端で測ると面積は大きめに、左端なら小さめに出ます。$n$ を増やすと、どちらの和も同じ面積に近づきます。`,diagram:{kind:'riemann',stage:3},formulas:[m`\lim_{n\to\infty}S_n=\int_0^1x^2\,dx=\dfrac13`]}
 ]}
};
