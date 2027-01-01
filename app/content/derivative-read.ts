import type {Example} from "./lessons";
import {polynomialTex,slopeAt,valueAt,type Cubic} from "../lib/polynomial-variation";

export type DerivativeRead={curve:Cubic;at:number;mode:"trace"|"translate"};
const m=String.raw;

export function derivativeExample({derivative,...meta}:Pick<Example,"title"|"guidedIds"|"id">&{derivative:DerivativeRead}):Example{
  const {curve,at,mode}=derivative;
  const [a,b,c,d]=curve;
  const shift=mode==="translate";
  if(a!==0||b!==1||!Number.isSafeInteger(at)||Math.abs(at)>2||
    !(shift?c===0&&d===2:mode==="trace"&&c===1&&d===0&&at>=1))
    throw Error("Draw the change in x²+x, or translate x² by 2");
  const derivativeTex=polynomialTex([0,0,2*b,c]);
  const height=valueAt(curve,at),slope=slopeAt(curve,at);
  const prompt=m`$f(x)=${polynomialTex(curve)}$ の導関数を定義から求め、$f(${at})$ と $f'(${at})$ も求めなさい。`;
  const start=shift?m`同じ $${d}$ を足しても、差をとると消えます。`:
    m`どの点でも使えるように $x$ のまま計算します。一次の項の増分は $(x+h)-x=h$ です。`;
  const change=shift?m`(x+h)^2+${d}-(x^2+${d})`:m`(x+h)^2-x^2+h`;
  const first=shift?m`2xh+h^2`:m`2xh+h^2+h`;
  const work=m`\begin{aligned}&f(x+h)-f(x)\\&=${change}\\&=${first}\end{aligned}`;
  const ratio=m`${derivativeTex}+h`;
  const summary=shift?m`$y=x^2$ の曲線を上に $${d}$ 動かしても、接線は平行に移るので傾きは変わりません。`:
    "同じ $x$ で、上の接線の傾きが下の点の高さになります。";
  return {...meta,prompt,steps:[
    {title:"",text:start,tex:work},
    {title:"",text:m`$h\ne0$ の間に、共通の因子 $h$ を約分します。`,
      tex:m`\frac{h(${ratio})}{h}=${ratio}`},
    {title:"",text:m`$x$ を固定し、$h$ だけを $0$ に近づけます。`,
      tex:m`f'(x)=\lim_{h\to0}(${ratio})=${derivativeTex}`},
    {title:"",text:summary,
      tex:m`\textcolor{#176c82}{f(${at})=${height}},\quad\textcolor{#936114}{f'(${at})=${slope}}`,
      drawing:{kind:"slope-graph",task:derivative}}
  ]};
}
