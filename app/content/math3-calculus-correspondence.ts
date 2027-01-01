import type {FormulaLesson} from './formula-correspondence';
const m=String.raw;

export const math3CalculusCorrespondence:Record<string,FormulaLesson>={
 'm3-trigonometric-limits':{
  title:'角と分母をそろえる',
  goal:'基本形と、その外に残る倍率を分けます。',
  check:'',
  steps:[
   {label:'基本極限が1になる理由',text:m`$u\to0$ での $\frac{\sin u}{u}$ の極限を調べます。半径 $1$、$0<u<\frac\pi2$（弧度法）。$C$ は $A$ での接線と半直線 $OB$ の交点です。$\triangle OAB$、扇形 $OAB$、$\triangle OAC$ の順に面積が大きくなります。`,diagram:{kind:'limit-sector',stage:0,animated:false},formulas:[m`{\color{#3e6586}{\frac{\sin u}{2}}}<{\color{#176c82}{\frac{u}{2}}}<{\color{#936114}{\frac{\tan u}{2}}}`]},
   {label:'両側からはさむ',text:m`面積の不等式を $2$ 倍します。$\sin u<u$ は $u$ で割り、$u<\tan u$ の両辺には正の $\frac{\cos u}{u}$ を掛けます。`,formulas:[m`u<\tan u=\frac{\sin u}{\cos u}`,m`u\cdot{\color{#176c82}{\frac{\cos u}{u}}}<\frac{\sin u}{\cos u}\cdot{\color{#176c82}{\frac{\cos u}{u}}}`,m`\cos u<\dfrac{\sin u}{u}<1\quad\left(0<u<\dfrac\pi2\right)`]},
   {label:'左右からの極限',text:m`$u\to0+0$ で $0<\sin u<u$ より $\sin u\to0$。下から押さえる $\cos u=\sqrt{1-\sin^2u}$ が $1$ に近づくので、比も $1$ に近づきます。$u$ の符号を変えても比は同じです。`,formulas:[m`\dfrac{\sin(-u)}{-u}=\dfrac{\sin u}{u}`,m`\lim_{u\to0}\dfrac{\sin u}{u}=1`]},
   {label:'使う基本形',text:m`$\displaystyle\lim_{x\to0}\dfrac{\sin3x}{x}$ を求めます。$x\ne0$ のまま、正弦の角と分母を同じ式にそろえます。`,formulas:[m`\lim_{u\to0}\dfrac{\sin{\color{#176c82}{u}}}{{\color{#176c82}{u}}}=1`]},
   {label:'同じ中身にそろえる',text:m`$u=3x$ とすると、角と分母をともに $3x$ にした部分が基本形に対応します。`,formulas:[m`\dfrac{\sin{\color{#176c82}{3x}}}{{\color{#176c82}{3x}}}=\dfrac{\sin{\color{#176c82}{u}}}{{\color{#176c82}{u}}}`]},
   {label:'倍率を補う',text:m`分母を $x$ から $3x$ にすると値は $\dfrac13$ 倍になるので、外で $3$ 倍して元の値を保ちます。`,formulas:[m`\dfrac{\sin3x}{x}={\color{#936114}{3}}\cdot{\color{#176c82}{\dfrac{\sin3x}{3x}}}`]},
   {label:'基本形の極限を使う',text:m`$x\to0$ なら $3x\to0$。基本形の部分の極限が $1$ なので、外の倍率 $3$ が残ります。`,formulas:[],motion:{
    source:m`\lim_{u\to0}\dfrac{\sin u}{u}={\color{#176c82}{1}}`,
    template:m`\lim_{x\to0}\dfrac{\sin3x}{x}=3\cdot{\color{#176c82}{\lim_{x\to0}\dfrac{\sin3x}{3x}}}`,
    target:m`\lim_{x\to0}\dfrac{\sin3x}{x}=3\cdot{\color{#176c82}{1}}=3`,
    parts:[{tex:m`\color{#176c82}{1}`,color:'#176c82'}]
   }}
  ]
 },
 'm3-derivative-meaning':{
  title:'割線から接線へ',goal:'二点を結ぶ直線の傾きから、一点での傾きを求めます。',
  check:m`差商は $h\ne0$ で考えます。`,
  steps:[
   {label:'二点を結ぶ',text:m`$y=x^2$ の点 $(1,1)$ を固定します。左の点 $(0,0)$ と結ぶと傾きは $1$、右の点 $(2,4)$ と結ぶと $3$ です。`,formulas:[],diagram:{kind:'derivative-secants',stage:0}},
   {label:'両側から近づける',text:m`もう一つの点までの横の差を $h$ とします。割線の傾きは $2+h$。左では $2$ より小さく、右では大きくなります。`,formulas:[m`\dfrac{(1+h)^2-1}{h}=2+h`],diagram:{kind:'derivative-secants',stage:1}},
   {label:'接線の傾き',text:m`両側から同じ傾き $2$ に近づきます。これが $x=1$ での微分係数です。`,formulas:[m`f'(1)=\lim_{h\to0}(2+h)=2`],diagram:{kind:'derivative-secants',stage:2}},
   {label:'点を変えると',text:m`固定点の横座標を $1$ から $x$ に変えると、各点での傾きが得られます。この傾きを表す関数が導関数です。`,formulas:[m`\dfrac{(x+h)^2-x^2}{h}=2x+h`,m`f'(x)=\lim_{h\to0}(2x+h)=2x`]},
  ]
 },
 'm3-concavity-inflection':{
  title:'接線の傾きと変曲点',goal:'曲線を右へたどり、接線の傾きの変わり方を見ます。',
  check:'',
  steps:[
   {label:'曲線に沿って進む',text:m`$y=x^3$ の接線を曲線に沿って動かします。接線の傾きは $y'=3x^2$ です。`,formulas:[],diagram:{kind:'derivative-concavity',stage:0}},
   {label:'傾きが小さくなる',text:m`左から原点に近づくと、曲線は上り続けながら接線が緩やかになります。$x<0$ では $y''=6x<0$ なので上に凸です。`,formulas:[],diagram:{kind:'derivative-concavity',stage:1}},
   {label:'傾きが大きくなる',text:m`原点を過ぎると接線が急になります。$x>0$ では $y''>0$ で下に凸。凹凸が変わる原点が変曲点です。`,formulas:[],diagram:{kind:'derivative-concavity',stage:2}},
  ]
 },
 'm3-velocity-acceleration':{
  title:'速度の向きと速さ',goal:'速度の符号で向きを、絶対値で速さを読みます。',
  check:'',
  steps:[
   {label:'出発',text:m`位置は $s(t)=t^2-4t$ メートル、速度は $v(t)=2t-4$ メートル毎秒。速度の矢印の向きが進行方向、長さが速さです。`,formulas:[],diagram:{kind:'derivative-velocity',stage:0}},
   {label:'左へ進む',text:m`$1$ 秒後、速度は $-4$ から $-2$ に増えました。矢印は左向きのまま短くなり、速さは落ちています。`,formulas:[],diagram:{kind:'derivative-velocity',stage:1}},
   {label:'折り返す点',text:m`$2$ 秒後、速度が $0$ になります。このとき物体の位置は $-4\,\mathrm m$ です。`,formulas:[],diagram:{kind:'derivative-velocity',stage:2}},
   {label:'右へ進む',text:m`$3$ 秒後、速度は $+2$。加速度はずっと正でも、速さは折り返す前に減り、その後に増えます。`,formulas:[m`a(t)=v'(t)=2\,\tfrac{\mathrm m}{\mathrm{s}^2}`],diagram:{kind:'derivative-velocity',stage:3}},
  ]
 },
 'm3-implicit-derivative':{
  title:'円の式から傾きへ',goal:'円の式を保ったまま、その点での傾きを求めます。',
  check:m`$y\ne0$ の円弧では、$y$ を $x$ の微分可能な関数とみなせます。`,
  steps:[
   {label:'ともに変わる座標',text:m`単位円の接線の傾きを求めます。$y$ を $x$ の関数と見て、円の式をそのまま $x$ で微分します。`,formulas:[m`x^2+y^2=1`]},
   {label:'縦座標の変化率',text:m`$y^2$ は $y(x)$ の二乗です。連鎖律で、外側の $2y$ に内側の変化率を掛けます。`,formulas:[],motion:{source:m`\dfrac{d}{dx}(y^2)={\color{#176c82}{2y\,\dfrac{dy}{dx}}}`,template:m`2x+{\color{#176c82}{\dfrac{d}{dx}(y^2)}}=0`,target:m`2x+{\color{#176c82}{2y\,\dfrac{dy}{dx}}}=0`,parts:[{tex:m`\color{#176c82}{2y\,\dfrac{dy}{dx}}`,color:'#176c82'}]}},
   {label:'その点の傾き',text:m`$2y$ で割ると、円上の座標から接線の傾きが求まります。`,formulas:[m`\dfrac{dy}{dx}=-\dfrac{x}{y}\quad(y\ne0)`]},
  ]
 },
 'm3-inverse-derivative':{
  title:'対応する入力で傾きを求める',
  goal:'元の関数と逆関数の入力を対応させます。',
  check:m`元の関数は近くで連続微分可能、一対一で $f'(a)\ne0$ とします。この例では $f(x)=x^2$、$x>0$ です。`,
  steps:[
   {label:'対応する点を使う',text:m`$f(x)=x^2$（$x>0$）の逆関数を $g$ とし、$g'(4)$ を求めます。$f(a)=b$ に対応する点で、傾きは逆数になります。`,formulas:[m`g'(b)=\dfrac1{f'(a)}`]},
   {label:'入力と出力を交換する',text:m`$f(2)=4$ なので、逆関数への入力 $4$ に対応する元の入力は $2$ です。`,formulas:[],motion:{
    source:m`f({\color{#176c82}{2}})={\color{#936114}{4}}`,
    template:m`\Rightarrow g({\color{#936114}{b}})={\color{#176c82}{a}}`,
    target:m`\Rightarrow g({\color{#936114}{4}})={\color{#176c82}{2}}`,
    parts:[{tex:m`\color{#176c82}{2}`,color:'#176c82',around:'above'},{tex:m`\color{#936114}{4}`,color:'#936114',around:'below'}]
   }},
   {label:'元の傾きの逆数を取る',text:m`$f'(x)=2x$ より $f'(2)=4\ne0$。$g'(4)$ の分母に、この元の傾きを入れます。`,formulas:[],motion:{
    source:m`f'(2)=2\cdot2={\color{#176c82}{4}}`,
    template:m`g'(4)=\dfrac1{{\color{#176c82}{f'(2)}}}`,
    target:m`g'(4)=\dfrac1{{\color{#176c82}{4}}}`,
    parts:[{tex:m`\color{#176c82}{4}`,color:'#176c82',targetEdge:'right'}]
   }}
  ]
 },
 'm3-parametric-derivative':{
  title:'縦と横の変化率を比べる',
  goal:'二つの変化率を、傾きの分子と分母へ対応させます。',
  check:'',
  steps:[
   {label:'傾きの公式',condition:m`両関数は微分可能とします。$x'(t)$ は注目点の近くで連続で、注目点で $0$ でないとします。`,text:m`$x=t^2$、$y=t^3$（$t>0$）。接線の傾きは、縦の変化率を横の変化率で割って求めます。`,formulas:[m`\dfrac{dy}{dx}=\dfrac{{\color{#176c82}{\dfrac{dy}{dt}}}}{{\color{#936114}{\dfrac{dx}{dt}}}}`]},
   {label:'分子は縦の変化率',text:m`$y=t^3$ を $t$ で微分し、縦の変化率を分子に入れます。`,formulas:[],motion:{
    source:m`\dfrac{dy}{dt}={\color{#176c82}{3t^2}}`,
    template:m`\dfrac{dy}{dx}=\dfrac{{\color{#176c82}{\dfrac{dy}{dt}}}}{\dfrac{dx}{dt}}`,
    target:m`\dfrac{dy}{dx}=\dfrac{{\color{#176c82}{3t^2}}}{\dfrac{dx}{dt}}`,
    parts:[{tex:m`\color{#176c82}{3t^2}`,color:'#176c82'}]
   }},
   {label:'分母は横の変化率',text:m`$x=t^2$ を $t$ で微分し、横の変化率を分母に入れます。$t>0$ なので $2t\ne0$ です。`,formulas:[],motion:{
    source:m`\dfrac{dx}{dt}={\color{#936114}{2t}}`,
    template:m`\dfrac{dy}{dx}=\dfrac{3t^2}{{\color{#936114}{\dfrac{dx}{dt}}}}`,
    target:m`\dfrac{dy}{dx}=\dfrac{3t^2}{{\color{#936114}{2t}}}`,
    parts:[{tex:m`\color{#936114}{2t}`,color:'#936114',targetEdge:'right'}]
   }},
   {label:'比を整理する',text:m`$t>0$ なので、分子と分母を $t$ で割れます。`,formulas:[m`\dfrac{dy}{dx}=\dfrac{3t^2}{2t}=\dfrac{3t}{2}`]}
  ]
 },
 'm3-tangent-at-point':{
  title:'接点の高さと傾きを入れる',
  goal:'接点と傾きの異なる役割を、直線の式へ対応させます。',
  check:m`$\log$ は自然対数。$x>0$ で考え、接点 $a=1$ では有限な微分係数が存在します。`,
  steps:[
   {label:'点からの縦横の差',text:m`$y=\log x$ の $x=1$ における接線を求めます。接線上では、接点からの縦の差は横の差の $f'(a)$ 倍です。`,formulas:[m`y-f(a)=f'(a)(x-a)`]},
   {label:'元の関数で高さを求める',text:m`接点の横座標は $a=1$。高さ $f(1)=\log1=0$ を、縦の差の中に入れます。`,formulas:[],motion:{
    source:m`f(1)=\log1={\color{#176c82}{0}}`,
    template:m`y-{\color{#176c82}{f(1)}}=f'(1)(x-1)`,
    target:m`y-{\color{#176c82}{0}}=f'(1)(x-1)`,
    parts:[{tex:m`\color{#176c82}{0}`,color:'#176c82'}]
   }},
   {label:'導関数で傾きを求める',text:m`$f'(x)=\dfrac1x$ より $f'(1)=1$。横の差に掛ける傾きの位置へ入れます。`,formulas:[],motion:{
    source:m`f'(1)={\color{#936114}{1}}`,
    template:m`y-0={\color{#936114}{f'(1)}}(x-1)`,
    target:m`y-0={\color{#936114}{1}}(x-1)`,
    parts:[{tex:m`\color{#936114}{1}`,color:'#936114'}]
   }},
   {label:'接線の式',text:'高さと傾きを入れた式を整理します。',formulas:[m`y=x-1`]}
  ]
 }
};
