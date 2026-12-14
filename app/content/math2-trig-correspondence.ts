import type {FormulaLesson} from './formula-correspondence';
const m=String.raw;
export const math2TrigCorrespondence:Record<string,FormulaLesson>={
 'trig-radians':{
  title:'弧の長さで角を測る',goal:'弧の長さを半径と比べると、円の大きさによらず角を測れます。',check:'',
  steps:[
   {label:'半径一本分の弧',text:m`半径と同じ長さの線を、長さを変えずに円周に沿わせます。この弧に対する中心角が $1$ ラジアンです。`,formulas:[],diagram:{kind:'m2-trig-radian',stage:0,animated:true}},
   {label:'半径を倍にする',text:m`角を保って半径を $2$ 倍にすると、弧も $2$ 倍。弧の長さ $\ell$ を半径 $r$ で割れば、円の大きさによらず角を表せます。`,formulas:[m`\theta=\dfrac{\ell}{r}\quad\Longleftrightarrow\quad\ell=r\theta`],diagram:{kind:'m2-trig-radian',stage:1,animated:true}},
   {label:'一周を基準にする',text:m`一周は $2\pi r\div r=2\pi$ ラジアンです。$120^\circ$ は一周の三分の一なので、ラジアンでも $2\pi$ の三分の一です。`,formulas:[m`120^\circ=\dfrac{2\pi}{3}\,\mathrm{rad}`],diagram:{kind:'m2-trig-radian',stage:2,animated:true}},
   {label:'扇形の面積',text:m`半径 $3\,\mathrm{cm}$、中心角 $120^\circ$ なら、弧も面積も全体の三分の一。角が $\theta$ ラジアンならその割合は $\frac{\theta}{2\pi}$ です。`,formulas:[m`S=\dfrac{\theta}{2\pi}\cdot\pi r^2=\dfrac12r^2\theta`],diagram:{kind:'m2-trig-radian',stage:3,animated:true}},
   {label:'回転と向き',text:m`右向きから反時計回りを正、時計回りを負とします。$-90^\circ$ と $270^\circ$ は一周分違っても同じ向きです。`,formulas:[m`-90^\circ+360^\circ=270^\circ`],diagram:{kind:'m2-trig-radian',stage:4,animated:true}}
  ]
 },
 'trig-identities':{
  title:'二乗の和から分かること',goal:'単位円の式を使い、座標の大きさと符号を分けます。',check:'',
  steps:[
   {label:'単位円の式',text:m`単位円上の点を $(\cos\theta,\sin\theta)$ と書くと、原点からの距離は $1$。三平方の定理が使えます。`,formulas:[m`\cos^2\theta+\sin^2\theta=1`]},
   {label:'二乗から分かること',text:m`$\sin\theta=\frac45$ なら、余弦の二乗は $1-\frac{16}{25}=\frac9{25}$。同じ高さに点が二つあるので、余弦はまだ一つに決まりません。`,formulas:[m`\cos\theta=\pm\frac35`]},
   {label:'角で符号を決める',text:m`さらに $\frac{\pi}{2}<\theta<\pi$ なら、点は左側です。横の座標は負の方を選びます。`,formulas:[m`\cos\theta=-\frac35`]},
   {label:'正接が分かるとき',text:m`$\cos\theta\ne0$ なら、二乗の和の両辺を $\cos^2\theta$ で割れます。正接から余弦の二乗が分かります。`,formulas:[m`1+\frac{\sin^2\theta}{\cos^2\theta}=\frac{1}{\cos^2\theta}`,m`1+\tan^2\theta=\frac{1}{\cos^2\theta}`]},
   {label:'分母と同じ因数を作る',text:m`$\cos\theta\ne-1$ のとき、$\frac{\sin^2\theta}{1+\cos\theta}$ を簡単にします。分母に合わせて分子も余弦で書きます。`,formulas:[m`\sin^2\theta=1-\cos^2\theta`,m`=(1-\cos\theta)(1+\cos\theta)`]},
   {label:'0でない同じ因数で割る',text:m`$1+\cos\theta\ne0$ なので、この因数で分子と分母を割れます。`,formulas:[m`\frac{(1-\cos\theta){\color{#126960}{(1+\cos\theta)}}}{{\color{#126960}{1+\cos\theta}}}=1-\cos\theta`]}
  ]
 },
 'trig-graphs':{
  title:'同じ形に戻る横幅',goal:'中の角と、グラフの高さの変化を分けて考えます。',check:'',
  steps:[
   {label:'周期',text:m`図は $y=\sin x$ です。角はラジアンで表します。グラフ全体が重なる最小の正の横幅を周期と呼びます。正弦も余弦も、一周ごとに次の山が現れるので、周期は $2\pi$ です。`,formulas:[],diagram:{kind:'m2-trig-shift',stage:0}},
   {label:'高さを読む',text:m`単位円を右端から四分の一周ずつ進むと、正弦は $0,1,0,-1,0$、余弦は $1,0,-1,0,1$ と変わります。外の係数は高さに掛けます。`,formulas:[m`-1\le \sin x\le 1`,m`-1\le \cos x\le 1`]},
   {label:'中の角の増え方',text:m`$y=\sin(bx)$ で $x$ が $T$ 増えると、中の角は $bT$ 増えます。角が一周する幅が周期です。余弦も同じです。`,formulas:[m`|b|T=2\pi\quad (b\ne0)`]},
   {label:'点の対応',text:m`$y=\sin(x-\frac\pi2)$ では、中の角を元の角 $u$ とそろえます。各点は右へ $\frac\pi2$ 移り、周期は変わりません。`,formulas:[m`x-\frac\pi2=u\quad\Rightarrow\quad x=u+\frac\pi2`],diagram:{kind:'m2-trig-shift',stage:1,animated:true}},
   {label:'正接の周期',text:m`正接は、原点と単位円上の点を結ぶ直線の傾きです。半回転で初めて同じ傾きに戻るので、周期は $\pi$ です。`,formulas:[m`\tan x=\dfrac{\sin x}{\cos x}\quad(\cos x\ne0)`]},
   {label:'正接の切れ目',text:m`単位円の真上と真下では余弦が $0$、正弦は $\pm1$。近づくと正接の絶対値が限りなく大きくなります。このときグラフが近づく縦の直線を漸近線といいます。`,formulas:[m`x=\frac{\pi}{2}+k\pi\quad(k\in\mathbb Z)`]}
  ]
 },
 'trig-equations':{
  title:'条件に合う角をすべて拾う',goal:'値を単位円の点に読み替え、中の角の範囲を調べます。',check:'',
  steps:[
   {label:'単位円との交点',text:m`単位円の点を $(x,y)$ とします。正弦が同じ点は同じ高さに、余弦が同じ点は同じ縦線上にあります。正接が同じ点は原点を通る同じ直線上にあります。`,formulas:[m`\sin\theta=y,\quad\cos\theta=x`,m`\tan\theta=\dfrac{y}{x}\quad(x\ne0)`]},
   {label:'角を置き換える',text:m`$0\le\theta<2\pi$ で $\sin(2\theta)=0$ を解きます。$u=2\theta$ とおくと、範囲の両端も $2$ 倍です。`,formulas:[m`0\le u<4\pi`],diagram:{kind:'m2-trig-double-range',stage:0}},
   {label:'二周分の全解',text:m`正弦が $0$ になるのは単位円の左右の端です。$0\le u<4\pi$ ではどちらの点も二度通ります。右端に戻る $4\pi$ は含めません。`,formulas:[m`u=0,\pi,2\pi,3\pi`]},
   {label:'元の角へ戻す',text:m`$u=2\theta$ なので、上の各角を $2$ で割ると、下の角に戻ります。`,formulas:[m`\theta=0,\dfrac\pi2,\pi,\dfrac{3\pi}2`],diagram:{kind:'m2-trig-double-range',stage:1}},
   {label:'範囲がないとき',text:m`$\tan\theta=\sqrt3$ を実数全体で解きます。原点を通る傾き $\sqrt3$ の直線は、単位円と角 $\frac\pi3$ の点とその反対側で交わります。半回転ずつ両方向にたどります。`,formulas:[m`\theta=\dfrac\pi3+k\pi\quad(k\in\mathbb Z)`]}
  ]
 },
 'trig-inequalities':{
  title:'境界と、その間の角',goal:'条件に合う弧やグラフを角の区間で表します。',check:'',
  steps:[
   {label:'横の座標で選ぶ',text:m`$0\le\theta<2\pi$ で $\cos\theta>\frac12$ を解きます。余弦は横の座標なので、直線 $x=\frac12$ より右の弧を選びます。`,formulas:[],diagram:{kind:'m2-trig-wrap',stage:0}},
   {label:'円の右端をまたぐ',text:m`円では一つにつながった弧も、角で読むと初めと終わりに分かれます。$\cos 0=1$ なので $0$ は含みますが、$2\pi$ は指定範囲の外です。`,formulas:[],diagram:{kind:'m2-trig-wrap',stage:1,animated:true}},
   {label:'二つの区間',text:m`境界の $\frac\pi3,\frac{5\pi}3$ では余弦がちょうど $\frac12$ です。今回は等号がないので、両方とも除きます。`,formulas:[m`0\le\theta<\frac\pi3`,m`\text{または}\quad\frac{5\pi}3<\theta<2\pi`]},
   {label:'正接は枝ごとに',text:m`次は $0\le\theta<\pi$ で $\tan\theta\le-1$ を解きます。$\theta=\frac\pi2$ では正接が定義されません。前半は $0$ 以上なので後半を調べます。`,formulas:[m`\tan\frac{3\pi}4=-1`]},
   {label:'含む端と除く端',text:m`正接は各枝で増加するので、交点とその左側を選びます。等号があっても、正接が定義されない角は除きます。`,formulas:[m`\frac\pi2<\theta\le\frac{3\pi}4`],diagram:{kind:'m2-trig-tangent',stage:1,animated:true}}
  ]
 },
 'trig-addition':{
  title:'角の和と二辺の回転',goal:'二辺の移動から、正弦・余弦・正接の加法定理を導きます。',check:'',
  steps:[
   {label:'点までの二つの移動',text:m`鋭角 $\alpha,\beta$ の和を考えます。まず、角 $\alpha$ に対応する単位円の点までの移動を、横と縦に分けます。`,formulas:[],diagram:{kind:'m2-trig-addition',stage:0}},
   {label:'正弦は縦の移動',text:m`二辺を $\beta$ だけ回します。横向きだった辺は長さの $\sin\beta$ 倍、上向きだった辺は $\cos\beta$ 倍だけ上がります。`,formulas:[m`\sin(\alpha+\beta)`,m`={\color{#936114}{\sin\alpha\cos\beta}}+{\color{#176c82}{\cos\alpha\sin\beta}}`],diagram:{kind:'m2-trig-addition',stage:1,animated:true}},
   {label:'余弦は横の移動',text:m`横の移動は、右が正です。上向きだった辺は左に傾くので、長さの $\sin\beta$ 倍を引きます。`,formulas:[m`\cos(\alpha+\beta)`,m`={\color{#176c82}{\cos\alpha\cos\beta}}-{\color{#936114}{\sin\alpha\sin\beta}}`],diagram:{kind:'m2-trig-addition',stage:2,animated:true}},
   {label:'角を引くとき',text:m`今度は時計回りです。上向きだった辺が右に傾くので、余弦では足し算に変わります。`,formulas:[m`\cos(\alpha-\beta)`,m`={\color{#176c82}{\cos\alpha\cos\beta}}+{\color{#936114}{\sin\alpha\sin\beta}}`],diagram:{kind:'m2-trig-addition',stage:3,animated:true}},
   {label:'角の差と正弦',text:m`$\beta$ を $-\beta$ に替えると、$\sin\beta$ だけが符号を変えます。横向きだった辺の分だけ高さが下がります。`,formulas:[m`\sin(\alpha-\beta)`,m`={\color{#936114}{\sin\alpha\cos\beta}}-{\color{#176c82}{\cos\alpha\sin\beta}}`],diagram:{kind:'m2-trig-addition',stage:4,animated:true}},
   {label:'正接は半径の傾き',text:m`横の移動が $0$ なら正接は定義されません。$0$ でなければ、縦の移動を横の移動で割ります。`,formulas:[m`\tan(\alpha+\beta)=\frac{\color{#936114}{\sin(\alpha+\beta)}}{\color{#176c82}{\cos(\alpha+\beta)}}`],diagram:{kind:'m2-trig-addition',stage:5,animated:true}},
   {label:'二つの正接で表す',text:m`正弦と余弦の加法定理を使い、分母と分子を $\cos\alpha\cos\beta$ で割ります。両方の正接が定義され、式の分母が $0$ でないときに使えます。`,formulas:[m`\tan(\alpha+\beta)=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}`,m`\tan(\alpha-\beta)=\frac{\tan\alpha-\tan\beta}{1+\tan\alpha\tan\beta}`]},
  ],
 },
 'trig-double-half':{
  title:'二倍角と半角',goal:'分かっている値に合う式を選び、角の範囲から符号を決めます。',check:'',
  steps:[
   {label:'同じ角をもう一度回す',text:m`角を倍にするには、同じ角をもう一度足します。加法定理に $\theta$ を二つ入れると、正弦では同じ積が二つできます。`,
    formulas:[m`\sin2\theta=2\sin\theta\cos\theta`,m`\cos2\theta=\cos^2\theta-\sin^2\theta`],diagram:{kind:'m2-trig-scale',stage:0,animated:true}},
   {label:'一つの値が分かればよい理由',text:m`高さが同じ二点は、角を倍にすると横の座標がそろいます。$\cos^2\theta$ を $1-\sin^2\theta$ に替えると、正弦だけで計算できます。`,
    formulas:[m`\cos2\theta=1-2\sin^2\theta`],diagram:{kind:'m2-trig-scale',stage:1,animated:true}},
   {label:'余弦だけが分かるとき',text:m`反対に、$\sin^2\theta$ を $1-\cos^2\theta$ に替えれば、余弦だけで計算できます。`,formulas:[m`\begin{aligned}\cos2\theta&=\cos^2\theta-(1-\cos^2\theta)\\&=2\cos^2\theta-1\end{aligned}`]},
   {label:'正接の分母',text:m`$\tan\theta$ が定義され、$1-\tan^2\theta\ne0$ なら、正接の和の公式にも同じ角を入れられます。公式が使えないときは $\cos2\theta$ が $0$ かを調べます。`,
    formulas:[m`\tan 2\theta=\dfrac{2\tan\theta}{1-\tan^2\theta}`]},
   {label:'角を半分にする',text:m`$2u=\theta$ とすれば $u=\frac\theta2$。二倍角の式で、分かっている角を左に、求めたい角を右に置きます。`,formulas:[m`\cos{\color{#176c82}{2u}}=1-2\sin^2{\color{#936114}{u}}`,m`\cos{\color{#176c82}{\theta}}=1-2\sin^2{\color{#936114}{\frac\theta2}}`]},
   {label:'二乗の値を取り出す',text:m`移項して $2$ で割ります。余弦だけの式でも同じようにすると、半角の余弦の二乗が分かります。`,formulas:[m`\sin^2\frac\theta2=\frac{1-\cos\theta}2`,m`\cos^2\frac\theta2=\frac{1+\cos\theta}2`]},
   {label:'半角の符号',text:m`$\pi<\theta<2\pi$ なら、半角は第 $2$ 象限です。平方根のうち、正弦には正、余弦には負の値を選びます。`,formulas:[m`\frac\pi2<\frac\theta2<\pi`],diagram:{kind:'m2-trig-scale',stage:2,animated:true}},
   {label:'半角の正接',text:m`余弦が $0$ でなければ、符号を決めた正弦を余弦で割れます。`,formulas:[m`\tan\frac\theta2=\frac{\sin\frac\theta2}{\cos\frac\theta2}`]},
  ],
 },
 'trig-synthesis':{
  title:'係数から、回す点を決める',goal:'二つの項を、一つの正弦にまとめます。',
  check:'',
  steps:[
   {label:'展開して係数を読む',text:m`$\sqrt3\sin\theta+\cos\theta$ を一つの正弦にまとめます。加法定理で $R\sin(\theta+\varphi)$ を展開すると、どの係数をそろえればよいでしょうか。`,
    formulas:[m`\begin{aligned}&R\sin(\theta+\varphi)\\&={\color{#176c82}{R\cos\varphi}}\sin\theta\\&\quad+{\color{#936114}{R\sin\varphi}}\cos\theta\end{aligned}`]},
   {label:'係数を合わせる',text:m`同じ列の二つの係数を等しくします。二式を二乗して足すと、$\cos^2\varphi+\sin^2\varphi=1$ なので $R^2=4$ です。`,
    formulas:[],diagram:{kind:'m2-trig-coefficients',stage:1}},
   {label:'長さで割って単位円に移す',text:m`係数がともに $0$ なら、式はいつも $0$ です。ここでは $R>0$ を選び、$R=2$。点 $(\sqrt3,1)$ の座標を $2$ で割ると、向きを保ったまま半径 $1$ の円に移ります。`,
    formulas:[m`\cos\varphi=\frac{\sqrt3}2,\quad\sin\varphi=\frac12`],diagram:{kind:'m2-trig-direction',stage:0,animated:true}},
   {label:'一つの正弦で表す',text:m`この向きは $\varphi=\frac\pi6$。長さ $2$ の半径がここから角 $\theta$ だけ回ると、その先の点の高さが求める式になります。`,
    formulas:[m`\begin{aligned}&\sqrt3\sin\theta+\cos\theta\\&=2\sin\left(\theta+\frac\pi6\right)\end{aligned}`]},
   {label:'角の範囲もずらす',text:m`$0\le\theta\le\frac\pi3$ なら、$u=\theta+\frac\pi6$ は $\frac\pi6$ から $\frac\pi2$ まで。最後に円の一番上に届くので、最大値は $2$ です。`,
    formulas:[],diagram:{kind:'m2-trig-height',stage:0,animated:true}},
   {label:'元の角に戻す',text:m`範囲が短いと、山や谷まで届かないことがあります。両端の高さと、範囲内にある山や谷の高さを比べます。方程式でも、この範囲で解いてから角を戻します。`,
    formulas:[m`u=\theta+\varphi\quad\Longrightarrow\quad\theta=u-\varphi`]},
  ]
 }
};
