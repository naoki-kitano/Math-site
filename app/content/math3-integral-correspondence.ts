import type {FormulaLesson} from './formula-correspondence';
import {introductoryStrip as strip} from "./parametric-area";
const m=String.raw;

export const math3IntegralCorrespondence:Record<string,FormulaLesson>={
 'm3-antiderivative-constant':{
  title:'同じ傾きをもつ曲線',goal:'曲線の高さと傾きを見分けます。',check:'',
  steps:[
   {label:'傾きを読む',text:m`微分して $2x$ に戻る関数を、$2x$ の原始関数といいます。$F(x)=x^2$ がその一つで、$x=1$ での傾きは $2$ です。`,diagram:{kind:'primitive-family',stage:0,animated:false},formulas:[]},
   {label:'曲線を上にずらす',text:m`曲線を上に $1$ ずらすと、接線も平行に移ります。高さに定数 $C$ を足しても、同じ $x$ での傾きは変わりません。`,diagram:{kind:'primitive-family',stage:1},formulas:[m`(x^2+C)'=2x`]},
   {label:'高さを一つ決める',text:m`一つの区間では $2x$ の原始関数はすべて $x^2+C$。そのうち $(0,1)$ を通る曲線は $C=1$ の一本です。`,diagram:{kind:'primitive-family',stage:2,animated:false},formulas:[m`\int 2x\,dx=x^2+C`]}
  ]
 },
 'm3-signed-area':{
  title:'軸の下の帯の高さ',goal:'グラフの高さから、面積に使う長さを読みます。',check:'',
  steps:[
   {label:'符号の違う二つの部分',text:m`$y=x$ の定積分では、$x$ 軸より下の三角形の面積を負、上の三角形の面積を正に数えます。`,diagram:{kind:'signed-triangles',stage:0,animated:false},formulas:[m`\int_{-1}^{2} x\,dx=-\tfrac12+2`]},
   {label:'下側の帯を折り返す',text:m`左の帯の長さは上端から下端を引いた $0-x$。軸で折り返すと、その長さが正の高さとして見えます。`,diagram:{kind:'signed-triangles',stage:1},formulas:[m`S=\int_{-1}^0(-x)\,dx+\int_0^2 x\,dx=\tfrac52`]}
  ]
 },
 'm3-integral-function':{
  title:'上端が動くと、どこが増えるか',goal:'面積の増え方を帯の高さで読みます。',check:'',
  steps:[
   {label:'上端までの面積',text:m`$f(t)=1+t$ のグラフで、$0$ から $x$ までの面積を $F(x)$ とします。図では $x>0$ です。`,diagram:{kind:'integral-increment',stage:0},formulas:[m`F(x)=\int_0^xf(t)\,dt`]},
   {label:'増えた部分',text:m`上端を右へ $h$ 動かすと、右端の帯だけが増えます。`,diagram:{kind:'integral-increment',stage:1},formulas:[m`F(x+h)-F(x)=\int_x^{x+h}f(t)\,dt`]},
   {label:'面積を幅で割る',text:m`帯の面積を幅 $h$ で割ると、帯の平均の高さが出ます。破線の長方形は帯と同じ面積です。`,diagram:{kind:'integral-increment',stage:2},formulas:[m`\frac{F(x+h)-F(x)}{h}`]},
   {label:'幅を縮める',text:m`幅を縮めると平均の高さは $f(x)$ に近づきます。連続な関数では左右から同じ高さに近づきます。下端 $a$ を固定すると、区間の内点で次が成り立ちます。`,diagram:{kind:'integral-increment',stage:3},formulas:[m`\frac{d}{dx}\int_a^x f(t)\,dt=f(x)`]}
  ]
 },
 'm3-area-splitting':{
  title:'交点を越えると、帯の高さはどう変わるか',goal:'上下が入れ替わる位置で積分を分けます。',check:'',
  steps:[
   {label:'交点の左',text:m`$y=x$ と $y=2-x$ の間を、$0\le x\le2$ で縦に切ります。$x=1$ より左では、上が $2-x$ です。`,diagram:{kind:'crossing-curves',stage:0},formulas:[m`\text{高さ}={\color{#176c82}{(2-x)}}-{\color{#936114}{x}}`]},
   {label:'交点の右',text:m`交点で高さが $0$ になり、その先は $x$ が上になります。高さは上から下を引くので、引く順序も入れ替わります。`,diagram:{kind:'crossing-curves',stage:1},formulas:[m`\text{高さ}={\color{#936114}{x}}-{\color{#176c82}{(2-x)}}`]},
   {label:'二つの面積',text:m`それぞれの高さを、上下関係が同じ区間で積分して足します。`,diagram:{kind:'crossing-curves',stage:2},formulas:[m`S=\int_0^1(2-2x)\,dx+{\int_1^2(2x-2)\,dx}`]}
  ]
 },
 'm3-disk-volume':{
  title:'線分を回して円板を作る',goal:'回した線分の長さが、断面の半径になります。',check:'',
  steps:[
   {label:'軸から曲線まで',text:m`$0\le x\le1$ で、$y=\sqrt x$ と $x$ 軸の間の部分を $x$ 軸のまわりに回します。回す前の縦の線分の長さは $\sqrt x$ です。`,diagram:{kind:'rotating-disk',stage:0},formulas:[]},
   {label:'半径から断面積へ',text:m`この線分が $x$ 軸のまわりを一周すると、半径 $\sqrt x$ の円板ができます。`,diagram:{kind:'rotating-disk',stage:1},formulas:[m`A(x)=\pi({\color{#176c82}{\sqrt x}})^2=\pi x`]},
   {label:'円板を積み重ねる',text:m`右へ行くほど円板は大きくなります。位置ごとの断面積を $x$ について積分します。`,diagram:{kind:'rotating-disk',stage:2},formulas:[m`V=\int_0^1\pi x\,dx=\frac{\pi}{2}`]}
  ]
 },
 'm3-choose-integral':{
  title:'似た積で、積分法を選び分ける',goal:'指数を微分して、外の因子と見比べます。',check:'',
  steps:[
   {label:'指数の中を比べる',text:m`左の指数 $x^2$ の微分は $2x$。右の指数 $x$ の微分は $1$ です。左では外にある $x$ と定数倍でそろいます。`,formulas:[m`\int x e^{x^2}\,dx,\qquad \int x e^x\,dx`]},
   {label:'内側の微分があるとき',text:m`左では $t=x^2$ と置くと、外の $x\,dx$ も $\tfrac12dt$ に置き換わります。`,formulas:[m`\int x e^{x^2}\,dx=\frac12\int e^t\,dt`,m`=\frac12e^{x^2}+C`]},
   {label:'微分して積をほどく',text:m`右では部分積分を使います。外の $x$ を微分すると $1$ になり、残る積分から $x$ が消えます。`,formulas:[m`\int x e^x\,dx=xe^x-\int e^x\,dx`,m`=xe^x-e^x+C`]}
  ]
 },
 'm3-definite-parts':{
  title:'境界の積と、残る積分を作る',
  goal:'部分積分の二つの項を、この積分で求めます。',
  check:m`$u,v$ は積分区間で連続な導関数を持つとします。両方の項で同じ上下端を使います。`,
  steps:[
   {label:'二つの項の役割',text:m`$I=\int_0^1xe^x\,dx$。$u=x$、$v'=e^x$ と選ぶと、$x$ の微分が $1$ になり、残る積分が簡単になります。`,formulas:[m`I=[uv]_0^1-\int_0^1u'v\,dx`]},
   {label:'境界で評価する積',text:m`$v'=e^x$ を積分して $v=e^x$。$uv=xe^x$ を、両端で評価する括弧に入れます。`,formulas:[],motion:{
    source:m`uv={\color{#176c82}{xe^x}}`,
    template:m`I=[{\color{#176c82}{uv}}]_0^1-\int_0^1u'v\,dx`,
    target:m`I=[{\color{#176c82}{xe^x}}]_0^1-\int_0^1u'v\,dx`,
    parts:[{tex:m`\color{#176c82}{xe^x}`,color:'#176c82'}]
   }},
   {label:'残る積分の中身',text:m`$u'=1$、$v=e^x$ なので、残る積分の中身 $u'v$ は $1\cdot e^x$ です。`,formulas:[],motion:{
    source:m`u'v={\color{#936114}{1\cdot e^x}}`,
    template:m`I=[xe^x]_0^1-\int_0^1{\color{#936114}{u'v}}\,dx`,
    target:m`I=[xe^x]_0^1-\int_0^1{\color{#936114}{1\cdot e^x}}\,dx`,
    parts:[{tex:m`\color{#936114}{1\cdot e^x}`,color:'#936114'}]
   }},
   {label:'両端で評価する',text:m`積の項は $[xe^x]_0^1=e$。残る積分は $[e^x]_0^1=e-1$ なので、その値全体を引きます。`,formulas:[m`I=e-(e-1)=1`]}
  ]
 },
 'm3-parametric-area':{
  title:'帯の高さと横幅を掛ける',
  goal:'帯の高さと横幅を、同じ媒介変数で表します。',
  check:m`$0\le t\le1$ では $x=${strip.x}$ は単調増加し、$y=${strip.y}\ge0$。曲線を重複せず右向きにたどります。`,
  steps:[
   {label:'高さと横幅',text:m`${strip.region}面積を考えます。高さ $y(t)$ に横方向の微小な変化 $dx=x'(t)\,dt$ を掛けて積分します。`,formulas:[m`S=\int_0^1 y(t)\cdot x'(t)\,dt`]},
   {label:'帯の高さ',text:m`帯の下端は $x$ 軸上なので、高さは $y(t)-0=${strip.y}$ です。`,formulas:[],motion:{
    source:m`y(t)={\color{#176c82}{${strip.y}}}`,
    template:m`S=\int_0^1{\color{#176c82}{y(t)}}\cdot x'(t)\,dt`,
    target:m`S=\int_0^1{\color{#176c82}{${strip.y}}}\cdot x'(t)\,dt`,
    parts:[{tex:m`\color{#176c82}{${strip.y}}`,color:'#176c82'}]
   }},
   {label:'帯の横幅',text:m`横幅は $x$ の変化です。$x=${strip.x}$ を微分すると $x'(t)=${strip.rate}$ なので、$dx=${strip.dx}$ です。`,formulas:[],motion:{
    source:m`dx={\color{#936114}{${strip.dx}}}`,
    template:m`S=\int_0^1 ${strip.y}\cdot {\color{#936114}{x'(t)\,dt}}`,
    target:m`S=\int_0^1 ${strip.y}\cdot {\color{#936114}{${strip.dx}}}`,
    parts:[{tex:m`\color{#936114}{${strip.dx}}`,color:'#936114'}]
   }},
   {label:'帯の面積を足す',text:m`同じ $dt$ でも、右に進むほど帯が広がります。高さ $${strip.y}$ に幅 $${strip.dx}$ を掛けて足します。`,formulas:[m`S=\int_0^1 ${strip.product}=\int_0^1 ${strip.integrand}\,dt`]}
  ]
 },
 'm3-graph-length':{
  title:'縦横の変化から長さへ',
  goal:'線分の長さを、傾きと横幅で表します。',
  check:'',
  steps:[
   {label:'三平方で一片を求める',text:m`$y=x^2$（$0\le x\le1$）の二点を結ぶ線分の長さを $\Delta s$ とします。横幅と高さの差から、三平方の定理で求めます。`,diagram:{kind:'arc-length',stage:0},formulas:[m`\Delta s=\sqrt{({\color{#176c82}{\Delta x}})^2+({\color{#936114}{\Delta y}})^2}`]},
   {label:'横幅を取り出す',text:m`横幅 $\Delta x>0$ をくくると、根号の中に線分の傾きが現れます。`,diagram:{kind:'arc-length',stage:1},formulas:[m`\Delta s={\color{#176c82}{\Delta x}}\sqrt{1+\left(\dfrac{{\color{#936114}{\Delta y}}}{{\color{#176c82}{\Delta x}}}\right)^2}`]},
   {label:'線分の和の極限を取る',text:m`$f$ は $[0,1]$ で連続微分可能とします。分割を細かくすると線分の傾きは $f'(x)$ に近づき、折れ線の長さは弧長に近づきます。`,diagram:{kind:'arc-length',stage:2},formulas:[m`L=\int_0^1\sqrt{1+[f'(x)]^2}\,dx`]},
   {label:'傾きを公式に入れる',text:m`長さの式に入るのは縦の変化率 $f'(x)$。$f(x)=x^2$ を微分した $2x$ を入れます。`,formulas:[],motion:{
    source:m`f'(x)={\color{#176c82}{2x}}`,
    template:m`L=\int_0^1\sqrt{1+({\color{#176c82}{f'(x)}})^2}\,dx`,
    target:m`L=\int_0^1\sqrt{1+({\color{#176c82}{2x}})^2}\,dx`,
    parts:[{tex:m`\color{#176c82}{2x}`,color:'#176c82'}]
   }}
  ]
 }
};
