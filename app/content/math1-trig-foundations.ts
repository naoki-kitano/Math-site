import {hypotenuseQuestion,legQuestion} from "./right-triangle-questions";
import {trigTopic as topic,m,w,fraction,anglePrep,lengthPrep,ratioPrep,proportionPrep,specialValues,repairCases,splitTrigOperation} from "./math1-trig-authoring";
import {addPair,type Worked} from "./math1-topic";
function sideRoles(vertices:string,right:number,focus:number):Worked{
 const v=vertices.split(""),hyp=v.filter((_,i)=>i!==right).join(""),opp=v.filter((_,i)=>i!==focus).join(""),adj=v[focus]+v[right];
 return w(m`三角形 $${vertices}$ で $\angle ${v[right]}=90^\circ$。$\angle ${v[focus]}$ に着目して、斜辺・向かいの辺・斜辺でない隣の辺を答えなさい。`,m`斜辺は $${hyp}$、向かいの辺は $${opp}$、斜辺でない隣の辺は $${adj}$。`,"直角の向かいが斜辺です。次に、着目する角の頂点を含まない辺を探します。",m`直角の頂点 $${v[right]}$ を含まない辺 $${hyp}$ が斜辺。着目する頂点 $${v[focus]}$ を含まない辺 $${opp}$ が向かいの辺です。残る $${adj}$ が斜辺でない隣の辺です。`);
}
function pythagoras(a:number,b:number,c:number,missing:"hyp"|"leg"):Worked{
 const result=w(missing==="hyp"?m`直角三角形の斜辺でない二辺が $${a},${b}$ です。斜辺の長さ $x$ を求めなさい。`:m`直角三角形の斜辺が $${c}$、他の一辺が $${a}$ です。残る辺の長さ $x$ を求めなさい。`,m`$x=${missing==="hyp"?c:b}$。`,"斜辺の二乗だけを等式の片側に置きます。",missing==="hyp"?m`三平方の定理より $x^2=${a}^2+${b}^2=${c*c}$。長さは正なので $x=${c}$。`:m`三平方の定理より $${c}^2=${a}^2+x^2$。$x^2=${c*c}-${a*a}=${b*b}$ で、長さは正なので $x=${b}$。`);
 result.sameCalculation=missing==="hyp"?hypotenuseQuestion(a,b):legQuestion(c,a);
 return result;
}
export const rightTriangle=topic("m1-right-triangle","直角三角形と辺の対応","直角と着目する角を手掛かりに、辺の役割を決めよう。",[
 m`直角の向かいの辺を斜辺といいます。図を回転しても斜辺は変わりません。最も上にある辺、斜めに描かれた辺、という決め方はしません。`,
 m`直角でない一つの角に着目すると、残る二辺は「その角の向かい」と「その角に隣り合う辺」に分かれます。隣り合う二辺のうち斜辺でない方を使うので、まず斜辺を確定します。`,
 m`三平方の定理は、斜辺の長さを $c$、他の二辺を $a,b$ として $a^2+b^2=c^2$。直角三角形であることが前提です。斜辺以外を求めるときは、二乗の和ではなく差になります。`,
],"図の向きではなく、直角と着目する角から辺を決めます。",[
 {id:"side-roles",title:"角を決めて三つの辺を読む",why:"直角の向かいを先に決め、その後で着目する角の向かいと隣を区別します。",sample:sideRoles("ABC",2,0),
  example:{title:"角を替えると何が変わるか",prompt:m`$\angle R=90^\circ$ の三角形 $PQR$ です。斜辺と、角 $P,Q$ それぞれの向かいの辺を答えなさい。`,steps:[
    {title:"",text:m`直角の頂点 $R$ を含まない $\textcolor{#936114}{PQ}$ が斜辺です。角 $P$ の向かいは、$P$ を含まない $\textcolor{#176c82}{QR}$ です。`,drawing:{kind:"triangle-focus",task:{focus:"P"}}},
    {title:"",text:m`角 $Q$ を見ると、向かいは $Q$ を含まない $\textcolor{#176c82}{PR}$ に替わります。直角は $R$ のままなので、斜辺は $\textcolor{#936114}{PQ}$ です。`,drawing:{kind:"triangle-focus",task:{focus:"Q"}}},
  ]},items:[sideRoles("ABC",2,1),sideRoles("PQR",1,0),sideRoles("ABC",0,2),sideRoles("XYZ",2,0),sideRoles("PQR",0,1),sideRoles("ABC",1,2),sideRoles("XYZ",0,2),sideRoles("PQR",2,1)]},
 {id:"pythagoras",title:"斜辺の二乗を見分ける",why:"未知の辺が斜辺かどうかを先に確かめます。",sample:pythagoras(3,4,5,"leg"),
  example:{title:"斜辺と残る辺",prompt:m`$\angle R=90^\circ$ の三角形 $PQR$ で、$PQ=15$、$QR=9$ です。$PR=x$ を求めなさい。`,steps:[
    {title:"",text:m`直角 $R$ の向かいが斜辺 $\textcolor{#936114}{PQ}$ です。三平方の定理で、$\textcolor{#176c82}{x}$ と $\textcolor{#675597}{9}$ をそれぞれ二乗して足します。`,tex:m`\textcolor{#176c82}{x^2}+\textcolor{#675597}{9^2}=\textcolor{#936114}{15^2}`,drawing:{kind:"triangle-focus",task:{focus:"length"}}},
    {title:"",text:m`両辺から $9^2$ を引くと、$x^2=225-81=144$。長さは正なので $x=12$ です。`,transfer:{"source":"x^2+\\textcolor{#675597}{9^2}=15^2","target":"x^2=15^2-\\textcolor{#675597}{9^2}","parts":[{"tex":"9^2","color":"#675597"}]}},
  ]},items:[pythagoras(3,4,5,"hyp"),pythagoras(5,12,13,"leg"),pythagoras(6,8,10,"hyp"),pythagoras(8,15,17,"leg"),pythagoras(9,12,15,"hyp"),pythagoras(12,16,20,"leg")]},
],[anglePrep,lengthPrep]);
repairCases(rightTriangle,"pythagoras",["1"]);
splitTrigOperation(rightTriangle,"pythagoras",[
 {id:"pythagoras-hypotenuse",title:"斜辺の二乗を求める",why:m`斜辺の二乗は、他の二辺の二乗の和です。長さは正の平方根を選びます。`,keys:[1,3,5]},
 {id:"pythagoras-leg",title:"斜辺以外の二乗を求める",why:m`斜辺の二乗から、分かっている他の一辺の二乗を引きます。長さは正の平方根を選びます。`,keys:[2,4,6]},
]);
function trigRatios(o:number,a:number,h:number,focus:"A"|"B"="A"):Worked{
 const opposite=focus==="A"?"BC":"AC",adjacent=focus==="A"?"AC":"BC";
 const ratio=(n:number,d:number)=>m`\frac{${n}}{${d}}`===fraction(n,d)?fraction(n,d):m`\frac{${n}}{${d}}=${fraction(n,d)}`;
 const opp=m`\textcolor{#176c82}{${opposite}}`,hyp=m`\textcolor{#936114}{AB}`;
 const item=w(m`$\angle C=90^\circ$ の三角形 $ABC$ で、$${opposite}=${o}$、$${adjacent}=${a}$、$AB=${h}$。$\sin ${focus},\cos ${focus},\tan ${focus}$ を求めなさい。`,
  m`$\sin ${focus}=${fraction(o,h)},\ \cos ${focus}=${fraction(a,h)},\ \tan ${focus}=${fraction(o,a)}$。`,
  m`直角の向かいが斜辺です。角 $${focus}$ に接していない辺はどれですか。`,
  m`$\begin{aligned}\sin ${focus}&=\frac{${opp}}{${hyp}}=${ratio(o,h)}\\[.55em]\cos ${focus}&=\frac{${adjacent}}{${hyp}}=${ratio(a,h)}\\[.55em]\tan ${focus}&=\frac{${opp}}{${adjacent}}=${ratio(o,a)}\end{aligned}$`);
 item.first={title:"",text:m`直角の向かいが斜辺 $${hyp}$。角 $${focus}$ から見ると、向かいは $${opp}$、斜辺でない隣は $${adjacent}$ です。`,
   drawing:{kind:"right-triangle",task:{opposite:o,adjacent:a,hypotenuse:h,focus,scale:1}}};
 return item;
}
function scaledRatio(o:number,a:number,h:number,k:2|3):Worked{
 const item=w(m`鋭角 $\theta$ から見た向かい・隣・斜辺の長さが順に $${o},${a},${h}$ の直角三角形を $${k}$ 倍に拡大します。拡大後の $\sin\theta$ と、値が変わらない理由を答えなさい。`,
  m`$\sin\theta=${fraction(o,h)}$。向かいと斜辺をともに $${k}$ 倍するので、比は変わりません。`,
  m`$\sin\theta$ に使う二辺は、それぞれ何倍になりますか。`,
  m`$\displaystyle\sin\theta=\frac{${o*k}}{${h*k}}=\frac{${k}\cdot${o}}{${k}\cdot${h}}=${fraction(o,h)}$。分子と分母の $${k}$ が約分できるので、値は変わりません。`);
 item.first={title:"",text:m`角 $\theta$ を保ち、向かいの辺と斜辺をともに $${k}$ 倍します。`,
   drawing:{kind:"right-triangle",task:{opposite:o,adjacent:a,hypotenuse:h,focus:"theta",scale:k}}};
 return item;
}
function ratioExample(title:string,item:Worked){
 if(!item.first)throw Error("Missing side selection in "+title);
 return {title,prompt:item[0],steps:[item.first,{title:"",text:item[3]}]};
}
export const trigMeaning=topic("m1-trig-meaning","三角比の意味","同じ角なら、三角形を拡大しても辺の比は変わりません。",[
 m`ここでは $0^\circ<\theta<90^\circ$。直角三角形で $\sin\theta$（サイン）は「向かいの辺÷斜辺」、$\cos\theta$（コサイン）は「斜辺でない隣の辺÷斜辺」、$\tan\theta$（タンジェント）は「向かいの辺÷斜辺でない隣の辺」です。`,
 m`式では $\sin\theta=\frac{\text{向かい}}{\text{斜辺}}$、$\cos\theta=\frac{\text{隣}}{\text{斜辺}}$、$\tan\theta=\frac{\text{向かい}}{\text{隣}}$。三つとも長さではなく比なので、長さの単位は付きません。`,
 m`同じ鋭角を含む直角三角形は相似です。辺が同じ倍率で伸びるため、対応する辺の比は変わりません。三角比は三角形の大きさではなく角で決まります。`,
 m`着目する角をもう一つの鋭角に変えると、向かいと隣が入れ替わります。辺に固定された「サインの辺」があるわけではありません。`,
],"角を一つ決め、必要な二辺の比を書きます。",[
 {id:"trig-ratios",title:"辺の対応を三つの比へ",why:"斜辺を固定し、着目する角を基準に分子と分母を決めます。",sample:trigRatios(3,4,5),
  example:ratioExample("角を替えて三つの比を作る",trigRatios(12,9,15,"B")),items:[trigRatios(21,20,29),trigRatios(5,12,13),trigRatios(12,5,13,"B"),trigRatios(8,15,17,"B"),trigRatios(15,8,17),trigRatios(14,48,50,"B"),trigRatios(48,14,50),trigRatios(40,42,58,"B")]},
 {id:"similarity-ratio",title:"大きさを変えても比は同じ",why:"長さに掛かった倍率は分子と分母で約分されます。",sample:scaledRatio(3,4,5,2),
  example:ratioExample("角を変えずに辺を伸ばす",scaledRatio(12,9,15,2)),items:[scaledRatio(20,21,29,3),scaledRatio(5,12,13,2),scaledRatio(12,5,13,3),scaledRatio(8,15,17,2),scaledRatio(15,8,17,3),scaledRatio(21,20,29,2)]},
],[ratioPrep,anglePrep]);
function special(a:30|45|60,k:0|1|2):Worked{
 const name=["sin","cos","tan"][k],value=specialValues[a][k]!;
 const base=a===45?m`直角二等辺三角形の辺の比は $1:1:\sqrt2$。`:m`正三角形を二等分した直角三角形の辺の比は、$30^\circ$ の向かい・$60^\circ$ の向かい・斜辺の順で $1:\sqrt3:2$。`;
 const opposite=a===60?m`\sqrt3`:"1",adjacent=a===30?m`\sqrt3`:"1",hypotenuse=a===45?m`\sqrt2`:"2";
 const raw=m`\frac{${k===1?adjacent:opposite}}{${k===2?adjacent:hypotenuse}}`;
 const rationalizer=a===45&&k!==2?m`\sqrt2`:a===30&&k===2?m`\sqrt3`:null;
 const reason=rationalizer?m`分子と分母に同じ $${rationalizer}$ を掛け、分母の根号をなくします。`:"";
 return w(m`$${"\\"+(name)}${a}^\circ$ を正確な値で表しなさい。`,m`$${"\\"+(name)}${a}^\circ=${value}$。`,a===45?"直角二等辺三角形を使い、必要な二辺を選びます。":"正三角形を二等分し、着目する角に対応する二辺を選びます。",base+m`定義の比へ入れると $${"\\"+(name)}${a}^\circ=${rationalizer||k===2?m`${raw}=${value}`:value}$。`+reason);
}
function specialDerived(angle:30|45|60,ratio:"sin"|"cos",scale:number):Worked{
 const opp=angle===30?String(scale):angle===60?m`${scale}\sqrt3`:String(scale);
 const adj=angle===60?String(scale):angle===30?m`${scale}\sqrt3`:String(scale);
 const hyp=angle===45?m`${scale}\sqrt2`:String(2*scale);
 return w(m`$\theta=${angle}^\circ$ の直角三角形で、向かい・隣・斜辺の長さは順に $${opp},${adj},${hyp}$ です。この長さから $${"\\"+(ratio)}\theta$ を求めなさい。`,m`$${"\\"+(ratio)}\theta=${specialValues[angle][ratio==="sin"?0:1]}$。`,ratio==="sin"?"正弦は、向かいの辺を斜辺で割った比です。":"余弦は、斜辺でない隣の辺を斜辺で割った比です。",m`$${"\\"+(ratio)}\theta=\frac{${ratio==="sin"?opp:adj}}{${hyp}}=${specialValues[angle][ratio==="sin"?0:1]}$。三角形の大きさによらず同じ比です。`);
}
function halfEquilateral(half:number,ratio:"sin"|"cos"):Worked{
 const side=2*half,target=ratio==="sin"?m`\sin60^\circ`:m`\cos30^\circ`;
 const leg=ratio==="sin"?m`$60^\circ$ の向かいの辺`:m`$30^\circ$ に隣り合う斜辺以外の辺`;
 return w(
  m`一辺 $${side}$ の正三角形の高さを求め、それを使って $${target}$ を導きなさい。`,
  m`高さは $${half}\sqrt3$、$${target}=\frac{\sqrt3}{2}$。`,
  "頂点から底辺に垂線を引くと、底辺はどう分かりますか。",
  m`頂点からの垂線は底辺を二等分します。三平方の定理から高さは $h=\sqrt{${side}^2-${half}^2}=${half}\sqrt3$。高さが${leg}なので、$${target}=\frac{${half}\sqrt3}{${side}}=\frac{\sqrt3}{2}$。`,
 );
}
function halfSquare(side:number,ratio:"sin"|"cos"):Worked{
 const target=ratio==="sin"?m`\sin45^\circ`:m`\cos45^\circ`;
 const leg=ratio==="sin"?"向かいの辺":"斜辺でない隣の辺";
 return w(
  m`一辺 $${side}$ の正方形の対角線の長さを求め、それを使って $${target}$ を導きなさい。`,
  m`対角線の長さは $${side}\sqrt2$、$${target}=\frac{\sqrt2}{2}$。`,
  "対角線を引くと、どんな直角三角形ができますか。",
  m`直角二等辺三角形の斜辺は $\sqrt{${side}^2+${side}^2}=${side}\sqrt2$。$45^\circ$ の${leg}は $${side}$ なので、$${target}=\frac{${side}}{${side}\sqrt2}=\frac{\sqrt2}{2}$。`,
 );
}
export const specialAngles=topic("m1-special-angles","特別な角の三角比","正三角形や正方形を半分にして、辺の比を作ろう。",[
 m`直角二等辺三角形で、等しい二辺を $1$ とすると斜辺は $\sqrt{1^2+1^2}=\sqrt2$。鋭角は両方 $45^\circ$ なので、$\sin45^\circ=\cos45^\circ=\frac1{\sqrt2}=\frac{\sqrt2}{2}$、$\tan45^\circ=1$ です。`,
 m`一辺 $2$ の正三角形に高さを下ろすと、斜辺 $2$、短い辺 $1$、残る辺 $\sqrt{2^2-1^2}=\sqrt3$ の直角三角形になります。角は $30^\circ,60^\circ,90^\circ$。どちらの角に着目するかで、向かいと隣が入れ替わります。`,
 m`$\sin30^\circ=\frac12,\ \cos30^\circ=\frac{\sqrt3}{2},\ \tan30^\circ=\frac{\sqrt3}{3}$。$\sin60^\circ=\frac{\sqrt3}{2},\ \cos60^\circ=\frac12,\ \tan60^\circ=\sqrt3$。表を忘れたら、二種類の直角三角形から作り直せます。`,
],"二種類の直角三角形から、角と辺の比を結び付けます。",[
 {id:"special-ratio",title:"角から必要な比を選ぶ",why:"直角二等辺三角形か、正三角形の半分かを選びます。",sample:special(30,2),
  example:{title:"正接が 1 より小さいのはどちらか",prompt:m`$30^\circ$ と $60^\circ$ のうち、正接が $1$ より小さい角と、その正接の値を求めなさい。`,steps:[
    {title:"",text:m`正三角形を半分にします。$60^\circ$ の向かいは隣より長いので、向かいを隣で割ると $1$ より大きくなります。`,drawing:{kind:"special-ratio",task:{mode:"sixty"}}},
    {title:"",text:m`$30^\circ$ から見ると向かいと隣が入れ替わります。向かいの $1$ が隣の $\sqrt3$ より短いので、この角の正接は $1$ より小さくなります。`,tex:m`\tan30^\circ=\frac{\textcolor{#176c82}{1}}{\textcolor{#936114}{\sqrt3}}=\frac{\sqrt3}{3}`,drawing:{kind:"special-ratio",task:{mode:"thirty"}}},
  ]},items:[special(45,0),special(60,1),special(30,0),special(60,2),special(45,2),special(30,1),special(60,0),special(45,1)]},
 {id:"derive-special",title:"与えられた辺から確かめる",why:"正弦は、向かいの辺を斜辺で割った比です。",sample:specialDerived(45,"sin",2),
  example:{title:"正方形の対角線を斜辺にする",prompt:m`一辺が $2$ の正方形を対角線で二つに分け、$\sin45^\circ$ を求めなさい。`,steps:[
    {title:"",text:m`対角線でできる二つの直角二等辺三角形の鋭角は $45^\circ$ です。斜辺の長さを三平方の定理で求めます。`,tex:m`\sqrt{2^2+2^2}=\textcolor{#936114}{2\sqrt2}`,drawing:{kind:"special-ratio",task:{mode:"diagonal"}}},
    {title:"",text:m`$45^\circ$ の向かいの辺は正方形の一辺です。これを対角線の長さで割ります。`,tex:m`\sin45^\circ=\frac{\textcolor{#176c82}{2}}{\textcolor{#936114}{2\sqrt2}}=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}`},
  ]},items:[specialDerived(30,"cos",2),halfEquilateral(3,"sin"),halfSquare(3,"cos"),specialDerived(30,"sin",4),halfEquilateral(2,"cos"),halfSquare(4,"sin")]},
],[lengthPrep,ratioPrep]);
repairCases(specialAngles,"special-ratio",["1","2"]);
repairCases(specialAngles,"derive-special",["5","6"]);
type SideTask={a:30|45|60;known:string;which:"hyp-to-opp"|"hyp-to-adj"|"adj-to-opp"|"opp-to-hyp";answer:string};
function sideFromAngle(t:SideTask):Worked{
 const names={"hyp-to-opp":["斜辺","向かいの辺","sin"],"hyp-to-adj":["斜辺","斜辺でない隣の辺","cos"],"adj-to-opp":["斜辺でない隣の辺","向かいの辺","tan"],"opp-to-hyp":["向かいの辺","斜辺","sin"]}[t.which];
 const ratio=specialValues[t.a][{sin:0,cos:1,tan:2}[names[2] as "sin"|"cos"|"tan"]]!;
 const knownSide=names[0]==="斜辺"?"斜辺":m`$\theta$ の${names[0]}`;
 const unknownSide=names[1]==="斜辺"?"斜辺":m`$\theta$ の${names[1]}`;
 const eq=t.which==="opp-to-hyp"?m`\frac{${t.known}}{x}=${ratio}`:m`\frac{x}{${t.known}}=${ratio}`;
 return w(m`直角三角形で $\theta=${t.a}^\circ$、${knownSide}の長さは $${t.known}$ です。${unknownSide}の長さ $x$ を求めなさい。`,m`$x=${t.answer}$。`,m`既知の辺と未知の辺を含む比は $${"\\"+(names[2])}\theta$ です。未知数が分子か分母かを確かめます。`,m`この二辺の比を表す $${"\\"+(names[2])}${t.a}^\circ$ の定義から、$${eq}$。`+(t.which==="opp-to-hyp"?m`$x>0$ なので両辺に $x$ を掛けると $${t.known}=\left(${ratio}\right)x$。正の数 $${ratio}$ で割って $x=\dfrac{${t.known}}{${ratio}}=${t.answer}$。`:m`両辺に $${t.known}$ を掛けると $x=${t.known}\times\left(${ratio}\right)=${t.answer}$。`));
}
const sideTasks:SideTask[]=[
 {a:30,known:"12",which:"hyp-to-opp",answer:"6"},{a:60,known:"10",which:"hyp-to-adj",answer:"5"},
 {a:45,known:"6",which:"adj-to-opp",answer:"6"},{a:30,known:"9",which:"opp-to-hyp",answer:"18"},
 {a:60,known:"4",which:"hyp-to-opp",answer:m`2\sqrt3`},{a:30,known:"6",which:"hyp-to-adj",answer:m`3\sqrt3`},
 {a:60,known:"2",which:"adj-to-opp",answer:m`2\sqrt3`},{a:45,known:"4",which:"opp-to-hyp",answer:m`4\sqrt2`},
];
function angleFromRatio(a:30|45|60,k:0|1|2):Worked{return w(m`$0^\circ<\theta<90^\circ$ で $${"\\"+(["sin","cos","tan"][k])}\theta=${specialValues[a][k]}$。$\theta$ を求めなさい。`,m`$\theta=${a}^\circ$。`,"鋭角の範囲で、指定された種類の比が一致する角を探します。",m`特別な角の値から $${"\\"+(["sin","cos","tan"][k])}${a}^\circ=${specialValues[a][k]}$。鋭角ではこの値に対応する角は一つなので $\theta=${a}^\circ$。`);}
export const sidesAndAngles=topic("m1-trig-sides-angles","三角比から辺・角へ","知っている辺と求めたい辺を、同じ比に入れよう。",[
 m`三角比で長さを求めるときは、先に「分かっている辺」と「求める辺」を含む比を選びます。式を書いてから数を入れると、掛けるのか割るのかを判断できます。`,
 m`例えば $\sin30^\circ=\frac{x}{8}$ なら $x=8\sin30^\circ=4$。一方 $\sin30^\circ=\frac3x$ なら $\frac12=\frac3x$ より $x=6$。同じ正弦でも、未知数の位置が違います。`,
 m`角を求める場合は、比が表のどの角と一致するかを逆に探します。このページでは鋭角に限定します。鈍角まで広げたときに同じ比をもつ角があるかは、後で確かめます。`,
],"使う二辺を決めて比の式を立て、未知数の位置に合わせて解きます。",[
 {id:"side-from-angle",title:"二辺を含む比で立式",why:"向かいの辺と斜辺を使うので、正弦の定義で式を立てます。",sample:sideFromAngle({a:30,known:"4",which:"opp-to-hyp",answer:"8"}),
  example:{title:"どの比に未知の辺が入るか",prompt:m`直角三角形で、長さ $5$ の辺と斜辺の間の角は $60^\circ$ です。斜辺の長さ $x$ を求めなさい。`,steps:[
    {title:"",text:m`隣の辺と斜辺が入る比は余弦です。斜辺は分母に入ります。`,tex:m`\cos60^\circ=\frac{\textcolor{#176c82}{5}}{\textcolor{#936114}{x}}=\frac12`,drawing:{kind:"special-ratio",task:{mode:"cosine"}}},
    {title:"",text:m`$\frac5x=\frac12$ なので、隣の辺は斜辺の半分です。`,tex:m`x=2\cdot5=10`},
  ]},items:sideTasks.map(sideFromAngle)},
 {id:"angle-from-ratio",title:"値から鋭角を読む",why:"余弦は隣の辺を斜辺で割った値です。鋭角の中で、この比をもつ角を探します。",sample:angleFromRatio(60,1),
  example:{title:"辺の比から角を決める",prompt:m`$0^\circ<\theta<90^\circ$ で $\tan\theta=\frac{\sqrt3}{3}$ です。$\theta$ を求めなさい。`,steps:[
    {title:"",text:m`正接を向かいと隣の長さの比に戻します。分子と分母を $\sqrt3$ で割ります。`,tex:m`\tan\theta=\frac{\sqrt3}{3}=\frac{\textcolor{#176c82}{1}}{\textcolor{#936114}{\sqrt3}}`},
    {title:"",text:m`向かいが $1$、隣が $\sqrt3$ なら正三角形の半分と相似です。短い辺の向かいが求める角です。`,tex:m`\theta=30^\circ`,drawing:{kind:"special-ratio",task:{mode:"reverse"}}},
  ]},items:[angleFromRatio(30,0),angleFromRatio(45,2),angleFromRatio(60,0),angleFromRatio(30,1),angleFromRatio(60,2),angleFromRatio(45,1)]},
],[proportionPrep,anglePrep]);
repairCases(sidesAndAngles,"side-from-angle",["1","2","3","5","6","7","8"]);
addPair(sidesAndAngles,"trig-approximation","三角比表と近似値","角度は度数法です。電卓ではDEG（度）の設定を確認します。途中で丸め直さず、問いの指定に合わせて最後に丸めます。",[
 w(m`直角三角形で、$37^\circ$ の角に隣り合う斜辺でない辺が $12\,\mathrm{m}$ です。$\tan37^\circ\simeq0.7536$ を用い、向かいの辺を $0.1\,\mathrm{m}$ の位に四捨五入しなさい。`,m`約 $9.0\,\mathrm{m}$。`,"向かいと隣を結ぶ比を選び、百分の一の位を見て丸めます。",m`求める辺の長さを $x\,\mathrm{m}$ とします。$\frac{x}{12}=\tan37^\circ$ なので $x\simeq12\cdot0.7536=9.0432$。$0.1\,\mathrm{m}$ の位へ四捨五入して約 $9.0\,\mathrm{m}$。`),
 w(m`直角三角形で、$53^\circ$ の角の向かいの辺が $8\,\mathrm{m}$ です。$\sin53^\circ\simeq0.7986$ を用い、斜辺を $0.1\,\mathrm{m}$ の位に四捨五入しなさい。`,m`約 $10.0\,\mathrm{m}$。`,"未知の斜辺は分母に入ります。",m`求める斜辺の長さを $x\,\mathrm{m}$ とします。$\frac8x=\sin53^\circ$ なので $x\simeq\frac8{0.7986}\simeq10.0175$。指定の位に丸めて約 $10.0\,\mathrm{m}$。`),
],true);
splitTrigOperation(sidesAndAngles,"side-from-angle",[
 {id:"side-from-angle-numerator",title:"分子の未知数を求める",why:m`向かい・隣・斜辺のうち使う二辺を選びます。未知数が分子なら、分母の長さを両辺に掛けます。`,keys:[1,2,3,5,6,7]},
 {id:"side-from-angle-denominator",title:"分母の未知数を求める",why:m`未知の斜辺は分母に入ります。長さ $x>0$ を両辺に掛けてから、用いた三角比の正の値で割ります。`,keys:[4,8]},
]);
trigMeaning.lesson.warmupIds=["m1-trig-meaning-reduce-ratio-1-v1"];
// The worked example uses cosine. Its review is shared with sine and tangent.
const ratioReview=sidesAndAngles.lesson.supplements.find(s=>s.id==="angle-from-ratio")!;
ratioReview.text=[
 m`正弦は向かいと斜辺、余弦は隣と斜辺、正接は向かいと隣の比です。`,
 m`例えば $\cos\theta=\frac12$ なら、隣が $1$、斜辺が $2$ の直角三角形を考えます。`,
 m`一辺 $2$ の正三角形を半分にした形なので、隣が $1$ となる鋭角は $60^\circ$ です。`,
].join("\n");
sidesAndAngles.lesson.operationAt={example:"angle-from-ratio",position:"before"};
sidesAndAngles.lesson.warmupIds=["m1-trig-sides-angles-solve-ratio-1-v1"];
for(const [bank,id,key] of [[rightTriangle,"pythagoras",2],[sidesAndAngles,"side-from-angle",4]] as const){
 const repair=bank.lesson.supplements.find(s=>s.id===id)!;
 const q=bank.exercises.find(e=>e.id===`${bank.lesson.slug}-${id}-${key}-v1`)!;
 repair.check=q.prompt;repair.answer=q.steps.map(s=>s.text).join("\n");
}
export const trigFoundationTopics=[rightTriangle,trigMeaning,specialAngles,sidesAndAngles];
