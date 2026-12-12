import type {FormulaLesson} from './formula-correspondence';
const m=String.raw;
export const math3GeometryCorrespondence:Record<string,FormulaLesson>={
 'm3-cross-section-volume':{
  title:'正方形の断面を積み重ねる',
  goal:'切る位置から断面積を求めます。',
  check:'',
  steps:[
   {label:'中央で切る',text:m`$0\le x\le1$ で、$x$ 軸に垂直な断面は一辺 $x$ の正方形です。中央で切ると、一辺は $\frac12$ です。`,formulas:[],diagram:{kind:'square-sections',stage:0}},
   {label:'断面を動かす',text:m`切る位置を $\frac34$ に移すと、一辺も $\frac34$ に伸びます。位置 $x$ での断面積は、一辺の二乗です。`,formulas:['A(x)=x^2'],diagram:{kind:'square-sections',stage:1}},
   {label:'一切れを角柱で近似する',text:m`右端の正方形に厚み $\Delta x$ をつけます。この角柱は、もとの立体から少しはみ出します。`,formulas:[m`A\Bigl(\tfrac34\Bigr)\,\Delta x=\Bigl(\tfrac34\Bigr)^2\Delta x`],diagram:{kind:'square-sections',stage:2}},
   {label:'細かくして足す',text:'角柱を薄くするほど、はみ出す体積は小さくなります。角柱の体積の和の極限が、立体の体積です。',formulas:[m`V=\int_0^1x^2\,dx=\dfrac13`],diagram:{kind:'square-sections',stage:3}}
  ]
 },
 'm3-optimization-model':{
  title:'図の辺から、面積の式を作る',
  goal:'同じ長さの辺の本数を数え、もう一辺を表します。',
  check:'',
  steps:[
   {label:'同じ長さの辺',text:m`壁を一辺とする長方形の残り三辺に、全長 $12\,\mathrm m$ の柵を使います。壁に垂直な二辺はともに $x\,\mathrm m$ です。`,formulas:[],diagram:{kind:'fence',stage:0}},
   {label:'二本分を数える',text:m`壁に垂直な二本を並べると、合わせて $2x\,\mathrm m$ です。`,formulas:[],diagram:{kind:'fence',stage:1}},
   {label:'残る辺の長さ',text:m`壁に平行な辺は残りの $(12-2x)\,\mathrm m$。二辺とも正なので、$0<x<6$ です。`,formulas:[],diagram:{kind:'fence',stage:2}},
   {label:'二辺の積',text:m`壁に垂直な辺と平行な辺の長さを掛けると、面積 $A\,\mathrm{m^2}$ が求まります。`,formulas:[m`A={\color{#176c82}{x}}\,{\color{#936114}{(12-2x)}}\quad(0<x<6)`],diagram:{kind:'fence',stage:3}}
  ]
 },
 'm3-washer-volume':{
  title:'軸からの距離を、二つの半径へ',
  goal:'外側の円と穴の円の面積を、別々に求めます。',
  check:m`外半径 $R$、内半径 $r$ は $R\ge r\ge0$。回転軸に垂直な断面を考えます。`,
  steps:[
   {label:'回転軸を確かめる',text:m`$0\le x\le1$、$1\le y\le2$ の領域を、直線 $y=-1$ のまわりに回します。`,formulas:[],diagram:{kind:'washer',stage:0}},
   {label:'軸から測る',text:m`軸から遠い境界までが外半径 $R$、近い境界までが内半径 $r$ です。`,formulas:[m`R=2-(-1)={\color{#176c82}{3}}`,m`r=1-(-1)={\color{#936114}{2}}`],diagram:{kind:'washer',stage:1}},
   {label:'二つの円に対応させる',text:'内側には穴が残ります。外の円から穴の円の面積を引きます。',formulas:[m`A=\pi{\color{#176c82}{R^2}}-\pi{\color{#936114}{r^2}}`],diagram:{kind:'washer',stage:2}},
   {label:'断面積を積分する',text:m`断面積はどこでも同じ。これを $x=0$ から $1$ まで積分します。`,formulas:[m`A=\pi\cdot{\color{#176c82}{3^2}}-\pi\cdot{\color{#936114}{2^2}}=5\pi`,m`V=\int_0^1 5\pi\,dx=5\pi`],diagram:{kind:'washer',stage:3}}
  ]
 }
};
