import type {FormulaLesson} from './formula-correspondence';
const m=String.raw;
export const math3RiemannCorrespondence:Record<string,FormulaLesson>={
 'm3-riemann-sums':{title:'長方形の和から面積へ',goal:'幅・高さ・足す範囲を対応させます。',check:m`ここでは $y=x^2$、$0\le x\le1$。有限個の長方形の和は近似で、定積分はその極限です。`,steps:[
  {label:'幅を決める',text:m`区間 $[0,1]$ を $n$ 等分すると、各長方形の幅は $1$ を $n$ で割った長さです。`,diagram:{kind:'riemann',stage:0},formulas:[m`\Delta x={\color{#936114}{\dfrac1n}}`]},
  {label:'高さを掛ける',text:m`右端 $x_k=\tfrac kn$ での高さに幅を掛けると、一枚の面積 $A_k$ です。`,diagram:{kind:'riemann',stage:1},formulas:[m`A_k={\color{#936114}{\dfrac1n}}\cdot{\color{#176c82}{\left(\dfrac kn\right)^2}}`]},
  {label:'すべてを足す',text:m`色を付けた一枚分の面積を、端から端まで足します。`,diagram:{kind:'riemann',stage:2},formulas:[m`S_n=\sum_{k=1}^n A_k`]},
  {label:'幅を小さくする',text:m`分割を細かくすると曲線との隙間が縮み、長方形の面積の和が定積分に近づきます。`,diagram:{kind:'riemann',stage:3},formulas:[m`\int_0^1x^2\,dx=\dfrac13`]}
 ]}
};
