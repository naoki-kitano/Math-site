import {trigTopic as topic,m,w,fraction,anglePrep,ratioPrep,lengthPrep,specialValues,repairCases,appendTrigQuestion,regroupTrig,type SpecialAngle} from "./math1-trig-authoring";
import {addPair,type Worked} from "./math1-topic";
function coordinateRatio(x:number,y:number,r:number):Worked{return w(m`原点 $O$ を中心とする半径 $${r}$ の上半円上に点 $P(${x},${y})$ があります。正の横軸から反時計回りに $OP$ まで測った角を $\theta$ として、三つの三角比を求めなさい。`,m`$\sin\theta=${fraction(y,r)},\ \cos\theta=${fraction(x,r)},\ \tan\theta=${fraction(y,x)}$。`,m`$x=${x},y=${y},r=${r}$ を、三角比の定義に対応させます。`,[m`$\sin\theta=\frac yr=${fraction(y,r)}$。`,m`$\cos\theta=\frac xr=${fraction(x,r)}$。`,m`$x=${x}\ne0$ なので $\tan\theta=\frac yx=${fraction(y,x)}$。`,...(x<0?[m`横座標 $x$ は負なので、余弦と正接も負です。`]:[])].join("\n"));}
function boundaryRatio(a:0|90|180,kind:0|1|2):Worked{
 const cmd=["\\sin","\\cos","\\tan"][kind],value=specialValues[a][kind],point={0:"(1,0)",90:"(0,1)",180:"(-1,0)"}[a];
 if(value===null)return w(
  m`単位円で $90^\circ$ に対応する点は $(0,1)$ です。「$\tan90^\circ=\frac01=0$」の誤りを、正接の定義を使って説明しなさい。`,
  m`分子と分母が逆です。正接の分母は横座標なので、$\tan90^\circ$ は定義されません。`,
  m`点 $(x,y)$ の横座標を使うのは、分子と分母のどちらですか。`,
  m`正接は $x\ne0$ のとき、縦座標を横座標で割った $\frac yx$ です。$\frac01$ は順序が逆です。$(0,1)$ では分母が $0$ なので、$\tan90^\circ$ は定義されません。`,
 );
 const prompt=kind===2?m`$${cmd}${a}^\circ$ は定義されますか。理由を答え、定義される場合は値も求めなさい。`:m`$${cmd}${a}^\circ$ の値を求めなさい。`;
 const answer=kind===2?m`定義されます。単位円上の横座標は $${a===0?1:-1}\ne0$ なので、$${cmd}${a}^\circ=${value}$。`:m`$${cmd}${a}^\circ=${value}$。`;
 return w(prompt,answer,kind===0?"単位円の点の縦座標を読みます。":kind===1?"単位円の点の横座標を読みます。":m`$\tan\theta=\frac yx$ の分母が $0$ でないか確かめます。`,m`角 $${a}^\circ$ に対応する点は $${point}$。`+(kind===2?m`横座標は $0$ でないので $\tan\theta=\frac yx$ を使えて、$${cmd}${a}^\circ=${value}$。`:m`$${kind===0?"\\sin\\theta=y":"\\cos\\theta=x"}$ の定義から $${cmd}${a}^\circ=${value}$。`));
}
const quarterTurn=w(
 m`単位円で $90^\circ$ に対応する点の座標を答え、そこから $\sin90^\circ$ を求めなさい。`,
 m`点の座標は $(0,1)$。正弦は縦座標なので $\sin90^\circ=1$ です。`,
 m`点 $(1,0)$ を原点のまわりに反時計回りに $90^\circ$ 回すと、どこに移りますか。`,
 m`点は $y$ 軸の正の部分にあり、原点からの距離は $1$ です。よって座標は $(0,1)$。正弦は縦座標なので $\sin90^\circ=1$ です。`,
);
export const trigCoordinates=topic("m1-trig-coordinates","座標で広げる三角比","円上の点の座標から、鈍角の三角比も読み取ろう。",[
 m`直角三角形の鋭角だけでなく、$0^\circ\le\theta\le180^\circ$ へ広げます。原点 $O$ を中心とする半径 $r>0$ の上半円上の点を $P(x,y)$ とし、正の横軸から反時計回りに測った角を $\theta$ とします。`,
 m`$\sin\theta=\frac yr,\ \cos\theta=\frac xr$、$x\ne0$ のとき $\tan\theta=\frac yx$ と定めます。鋭角なら、垂線を下ろした直角三角形の比と一致します。半径を変えても相似により同じ値です。`,
 m`鈍角では $x<0,y>0$ なので、正弦は正、余弦と正接は負です。座標は符号をもつ数であり、辺の長さと同じではありません。`,
 m`半径 $1$ の円を単位円といいます。$0^\circ,90^\circ,180^\circ$ の点は順に $(1,0),(0,1),(-1,0)$。$\tan90^\circ$ は分母が $0$ になるので定義されません。無限大という値をもつわけではありません。`,
],"正接を求めるときは、横座標が $0$ でないことを確かめます。",[
 {id:"coordinate-ratios",title:"座標を比へ読み替える",why:"半径は正、座標には正負があります。",sample:coordinateRatio(-3,4,5),
  example:{title:"長さと座標の符号",prompt:m`原点 $O$ が中心の半径 $15$ の上半円に点 $P(-9,12)$ があります。正の $x$ 軸から $OP$ まで反時計回りに測った角 $\theta$ の三角比を求めなさい。`,steps:[
    {title:"",text:m`縦と横の座標を半径で割ります。`,tex:m`\begin{aligned}\sin\theta&=\frac{\textcolor{#176c82}{12}}{15}=\frac45\\[.3em]\cos\theta&=\frac{\textcolor{#936114}{-9}}{15}=-\frac35\end{aligned}`,drawing:{kind:"upper-circle",task:{mode:"point"}}},
    {title:"",text:m`正接は縦座標を横座標で割った値です。横座標 $-9$ は $0$ でないので割れます。`,tex:m`\tan\theta=\frac{\textcolor{#176c82}{12}}{\textcolor{#936114}{-9}}=-\frac43`},
  ]},items:[coordinateRatio(3,4,5),coordinateRatio(-20,21,29),coordinateRatio(5,12,13),coordinateRatio(-5,12,13),coordinateRatio(-8,15,17),coordinateRatio(12,5,13),coordinateRatio(-12,5,13),coordinateRatio(8,15,17)]},
 {id:"endpoint-ratios",title:"軸上の点で定義を確かめる",why:"単位円上の点の縦座標が正弦、横座標が余弦です。",sample:boundaryRatio(90,0),
  example:{title:"上端での正弦",prompt:m`単位円上の点の座標から $\sin90^\circ$ を求めなさい。`,steps:[
    {title:"",text:m`$90^\circ$ の点は縦軸上で、原点から上に $1$ の位置です。単位円では縦座標がそのまま正弦になります。`,tex:m`P(0,1)\quad\Longrightarrow\quad\sin90^\circ=1`,drawing:{kind:"upper-circle",task:{mode:"peak"}}},
  ]},items:[boundaryRatio(0,0),quarterTurn,boundaryRatio(180,1),boundaryRatio(90,2),boundaryRatio(90,1),boundaryRatio(180,0),boundaryRatio(0,1),boundaryRatio(180,2),boundaryRatio(0,2)]},
],[ratioPrep,lengthPrep]);
repairCases(trigCoordinates,"coordinate-ratios",["1"]);
// An angle and its coordinates are asked in both directions. Use a different
// point here so the student still has to locate the point on the axes.
Object.assign(trigCoordinates.lesson.supplements.find(s=>s.id==="endpoint-ratios")!,{
 text:m`単位円で角 $\theta$ に対応する点を $(x,y)$ とすると、$\sin\theta=y$、$\cos\theta=x$ です。軸上の点では、どちらの座標が $0$ になるかを見ます。`,
 check:m`単位円で角 $\alpha$ に対応する点が $\left(-\frac35,\frac45\right)$ です。$\sin\alpha$ と $\cos\alpha$ は？`,
 answer:m`縦座標から $\sin\alpha=\frac45$、横座標から $\cos\alpha=-\frac35$ です。`,
});
function recoverCos(o:number,a:number,h:number,obtuse:boolean):Worked{
 const c=obtuse?-a:a;
 return w(m`$\sin\theta=${fraction(o,h)}$、$${obtuse?"90^\\circ<\\theta<180^\\circ":"0^\\circ<\\theta<90^\\circ"}$ です。$\cos\theta,\tan\theta$ を求めなさい。`,m`$\cos\theta=${fraction(c,h)},\ \tan\theta=${fraction(o,c)}$。`,"まず余弦の二乗を求め、指定された角の範囲から符号を選びます。",m`$\cos^2\theta=1-\left(${fraction(o,h)}\right)^2=${fraction(a*a,h*h)}$。${obtuse?"鈍角なので余弦は負":"鋭角なので余弦は正"}、よって $\cos\theta=${fraction(c,h)}$。$\cos\theta\ne0$ なので $\tan\theta=\frac{\sin\theta}{\cos\theta}=${fraction(o,c)}$。`);
}
function transform(a:30|45|60,op:"complement"|"supplement",kind:0|1|2):Worked{
 const b=(op==="complement"?90-a:180-a) as SpecialAngle,cmd=["\\sin","\\cos","\\tan"][kind],v=specialValues[b][kind]!;
 const rhs=op==="complement"?(kind===0?m`\cos${a}^\circ`:kind===1?m`\sin${a}^\circ`:m`\frac1{\tan${a}^\circ}`):(kind===0?m`\sin${a}^\circ`:kind===1?m`-\cos${a}^\circ`:m`-\tan${a}^\circ`);
 return w(m`$${cmd}(${op==="complement"?90:180}^\circ-${a}^\circ)$ を、$${a}^\circ$ の三角比を使って表し、値も求めなさい。`,m`$${cmd}(${op==="complement"?90:180}^\circ-${a}^\circ)=${rhs}=${v}$。`,op==="complement"?"二つの鋭角を入れ替えると、向かいと隣が入れ替わります。":"上半円の左右対称な点で、横座標だけが反対符号になります。",m`${op==="complement"?"余角":"補角"}の関係を使うと $${cmd}${b}^\circ=${rhs}=${v}$。`);
}
export const trigRelations=topic("m1-trig-relations","三角比の相互関係","円の式を使って、一つの三角比から別の比を求めよう。",[
 m`半径 $r$ の円上で $x^2+y^2=r^2$。両辺を $r^2$ で割ると $\cos^2\theta+\sin^2\theta=1$ です。$\sin^2\theta$ は $(\sin\theta)^2$ の略記で、$\sin(\theta^2)$ ではありません。`,
 m`$\cos\theta\ne0$ なら $\frac{\sin\theta}{\cos\theta}=\frac{y}{x}=\tan\theta$。この条件で $1+\tan^2\theta=\frac1{\cos^2\theta}$ も得られます。$\theta=90^\circ$ では使えません。`,
 m`$0^\circ<\theta<90^\circ$ で、直角三角形の二つの鋭角は和が $90^\circ$。向かいと隣が入れ替わるので $\sin(90^\circ-\theta)=\cos\theta,\ \cos(90^\circ-\theta)=\sin\theta,\ \tan(90^\circ-\theta)=\frac1{\tan\theta}$。`,
 m`上半円で角 $\theta$ と $180^\circ-\theta$ の点は左右対称です。$0^\circ\le\theta\le180^\circ$ で $\sin(180^\circ-\theta)=\sin\theta,\ \cos(180^\circ-\theta)=-\cos\theta$。$\theta\ne90^\circ$ なら $\tan(180^\circ-\theta)=-\tan\theta$。`,
 m`二乗の値から元へ戻すときには、角の範囲で符号を選びます。$\sin\theta=\frac35$ でも、鋭角なら $\cos\theta=\frac45$、鈍角なら $-\frac45$ です。`,
],"二乗から求める大きさと、角の範囲から選ぶ符号を分けます。",[
 {id:"recover-cosine",title:"二乗の関係と符号",why:"二乗の式から余弦の大きさを、単位円上の点の横座標から符号を決めます。",sample:recoverCos(3,4,5,true),
  example:{title:"二乗から戻すときの符号",prompt:m`$\sin\theta=\frac35$、$90^\circ<\theta<180^\circ$ のとき、$\cos\theta$ と $\tan\theta$ を求めなさい。`,steps:[
    {title:"",text:m`$\cos^2\theta=1-(\frac35)^2=\frac{16}{25}$ です。単位円で高さが $\frac35$ の二点のうち、鈍角に対応するのは左の点です。`,tex:m`\cos\theta=-\frac45`,drawing:{kind:"upper-circle",task:{mode:"sign"}}},
    {title:"",text:m`$\cos\theta=-\frac45$ は $0$ ではないので、正弦を余弦で割れます。`,tex:m`\tan\theta=\frac35\div\left(-\frac45\right)=-\frac34`},
  ]},items:[recoverCos(3,4,5,false),recoverCos(15,8,17,true),recoverCos(5,12,13,false),recoverCos(12,5,13,true),recoverCos(8,15,17,true),recoverCos(15,8,17,false),recoverCos(5,12,13,true),recoverCos(4,3,5,false)]},
 {id:"complement-ratio",title:"和が直角となる二つの角",why:"直角三角形の二つの鋭角を交換すると、向かいと隣が入れ替わります。",sample:transform(30,"complement",0),
  example:{title:"同じ二辺を別の角から見る",prompt:m`$\sin(90^\circ-30^\circ)$ を、$30^\circ$ の三角比を使って表し、値も求めなさい。`,steps:[
    {title:"",text:m`$90^\circ-30^\circ=60^\circ$。斜辺を $2$ とすると、$60^\circ$ の向かいは $\sqrt3$ です。`,tex:m`\sin60^\circ=\frac{\textcolor{#176c82}{\sqrt3}}{\textcolor{#936114}{2}}`,drawing:{kind:"special-ratio",task:{mode:"sin60"}}},
    {title:"",text:m`$30^\circ$ から見ると、長さ $\sqrt3$ の辺は隣に替わります。斜辺は同じなので、今度は余弦が同じ比になります。`,tex:m`\sin60^\circ=\cos30^\circ=\frac{\textcolor{#176c82}{\sqrt3}}{\textcolor{#936114}{2}}`,drawing:{kind:"special-ratio",task:{mode:"cos30"}}},
  ]},items:[transform(60,"complement",0),transform(30,"complement",1),transform(45,"complement",2),transform(60,"complement",2),transform(45,"complement",0),transform(30,"complement",2)]},
 {id:"supplement-ratio",title:"左右対称な点の符号",why:"単位円上で左右対称な二点は、縦座標が同じで横座標だけが反対符号です。",sample:transform(30,"supplement",1),
  example:{title:"左右で何が変わるか",prompt:m`$\cos(180^\circ-30^\circ)$ を、$30^\circ$ の三角比を使って表し、値も求めなさい。`,steps:[
    {title:"",text:m`単位円で $30^\circ$ と $150^\circ$ の点は縦軸について対称です。高さは同じで、余弦を表す横座標だけが逆符号です。`,tex:m`\cos150^\circ=-\cos30^\circ=-\frac{\sqrt3}{2}`,drawing:{kind:"upper-circle",task:{mode:"reflection"}}},
  ]},items:[transform(60,"supplement",0),transform(45,"supplement",1),transform(30,"supplement",2),transform(60,"supplement",2),transform(30,"supplement",0),transform(45,"supplement",2)]},
],[ratioPrep,anglePrep]);
repairCases(trigRelations,"recover-cosine",["1"]);
repairCases(trigRelations,"complement-ratio",["2","4"]);
repairCases(trigRelations,"supplement-ratio",["1","3"]);
addPair(trigRelations,"identity-domain","正接の関係を使える条件",m`$\tan\theta=\frac{\sin\theta}{\cos\theta}$ は $\cos\theta\ne0$ が条件です。式の見た目だけでなく分母を確かめます。`,[
 w(m`$\theta=90^\circ$ に $\tan\theta=\frac{\sin\theta}{\cos\theta}$ を使って正接の値を求められますか。理由も答えなさい。`,m`求められません。$\cos90^\circ=0$ で、右辺も正接も定義されません。`,"分母に来る値を確かめます。",m`$\sin90^\circ=1,\cos90^\circ=0$。$0$ で割ることはできないので適用できません。`),
 w(m`$\theta=180^\circ$ に $\tan\theta=\frac{\sin\theta}{\cos\theta}$ を使えますか。使えるなら値も答えなさい。`,m`使えます。$\cos180^\circ=-1\ne0$ なので $\tan180^\circ=0$。`,"三角形の内角かどうかではなく、この恒等式の条件を確かめます。",m`$\cos180^\circ=-1\ne0$ なので使えます。$\tan180^\circ=\frac{\sin180^\circ}{\cos180^\circ}=\frac0{-1}=0$。`),
],true);
function sineAngles(a:0|30|45|60,domain:"closed"|"interior"|"obtuse"):Worked{
 const candidates=[a,180-a].filter((v,i,arr)=>arr.indexOf(v)===i).filter(v=>domain==="closed"||domain==="interior"&&v>0&&v<180||domain==="obtuse"&&v>90&&v<180);
 const range=domain==="closed"?m`0^\circ\le\theta\le180^\circ`:domain==="interior"?m`0^\circ<\theta<180^\circ`:m`90^\circ<\theta<180^\circ`;
 return w(m`$${range}$ で $\sin\theta=${specialValues[a][0]}$ を満たす $\theta$ をすべて求めなさい。`,candidates.length?m`$\theta=${candidates.map(v=>`${v}^\\circ`).join(",")}$。`:"該当する角はありません。","単位円上で同じ高さの点を探し、指定範囲と重複を確認します。",(a===0?m`単位円で $y=0$ となる点は $(1,0),(-1,0)$ の二つだけなので、候補は $0^\circ,180^\circ$ です。`:m`単位円で $${a}^\circ$ と $${180-a}^\circ$ の異なる二点は同じ高さです。水平線と円の交点は高々二つなので、これらが全候補です。`)+(candidates.length?m`範囲 $${range}$ に入る全解は $\theta=${candidates.map(v=>`${v}^\\circ`).join(",")}$ です。`:m`候補 $0^\circ,180^\circ$ はともに範囲 $${range}$ の外なので、解はありません。`));
}
function cosineAngle(a:SpecialAngle):Worked{return w(m`$0^\circ\le\theta\le180^\circ$ で $\cos\theta=${specialValues[a][1]}$ を満たす角をすべて求めなさい。`,m`$\theta=${a}^\circ$。`,"単位円では余弦は横座標です。同じ高さの点を探す正弦とは区別します。",m`上半円では横座標が $1$ から $-1$ へ一方向に減るので、指定の横座標の点は一つ。$\cos${a}^\circ=${specialValues[a][1]}$ より答えは $${a}^\circ$ だけです。`);}
export const equalSines=topic("m1-equal-sines","同じ正弦をもつ角","半円で同じ高さにある二点は、どんな角に対応するだろう？",[
 m`$\sin30^\circ=\sin150^\circ=\frac12$。単位円では正弦は高さなので、上半円の左右二点が同じ値をもちます。三角比の値が分かっても、角がただ一つに決まるとは限りません。`,
 m`$0^\circ\le\theta\le180^\circ$ で $0<s<1$ に対する $\sin\theta=s$ は、鋭角 $\alpha$ と鈍角 $180^\circ-\alpha$ が二つの解です。水平線と上半円の交点が二つあることから、ほかに解がないと分かります。`,
 m`$\sin\theta=1$ は頂点の $90^\circ$ だけ。$\sin\theta=0$ は両端の $0^\circ,180^\circ$ です。三角形の内角では両端を含まないので、範囲を必ず確かめます。`,
 m`単位円では余弦は横座標です。上半円上で同じ横座標の点は一つなので、正弦と同じように補角を追加してはいけません。`,
],"値から候補を出し、角の範囲と重複を確かめます。",[
 {id:"sine-all-angles",title:"同じ高さの点をすべて拾う",why:"単位円で左右の候補を出し、指定範囲の外にある角と重複を除きます。",sample:sineAngles(30,"closed"),
  example:{title:"同じ高さの二点と角の範囲",prompt:m`$40^\circ\le\theta<140^\circ$ で、$\sin\theta=\sin40^\circ$ を満たす $\theta$ をすべて求めなさい。`,steps:[
    {title:"",text:m`単位円の上半分で、高さが同じ点を探します。$40^\circ$ の点と、縦軸について対称な点の二つです。`,tex:m`180^\circ-40^\circ=140^\circ`},
    {title:"",text:m`$40^\circ$ は範囲に含まれ、$140^\circ$ は含まれません。二つの交点のうち残るのは右の点です。`,tex:m`\theta=40^\circ`,drawing:{kind:"upper-circle",task:{mode:"height"}}},
  ]},items:[sineAngles(45,"closed"),sineAngles(60,"interior"),sineAngles(30,"obtuse"),
   w(m`$0^\circ\le\theta\le180^\circ$ で $\sin\theta=1$ の解は、$\theta$ と $180^\circ-\theta$ の二つですか。単位円の式を使って説明しなさい。`,
    m`解は $90^\circ$ のみ。高さ $1$ の点は $(0,1)$ だけで、補角も $90^\circ$ です。`,
    m`$x^2+y^2=1$ で $y=1$ のとき、$x$ は何通りですか。`,
    m`$x^2+1=1$ より $x=0$。高さ $1$ の点は $(0,1)$ だけです。対応する角は $90^\circ$ で、$180^\circ-90^\circ=90^\circ$ も同じ角です。`),
   w(m`$0^\circ\le\theta<180^\circ$ で $\sin\theta=0$ を満たす $\theta$ をすべて求めなさい。`,
    m`$\theta=0^\circ$。`,
    m`上半円の両端のうち、範囲に入るのはどちらですか。`,
    m`単位円で高さが $0$ となる点は $(1,0),(-1,0)$ です。対応する角のうち $0^\circ$ は範囲に入り、$180^\circ$ は $\theta<180^\circ$ を満たしません。`),
   sineAngles(0,"interior"),sineAngles(45,"obtuse"),sineAngles(60,"closed")]},
 {id:"cosine-unique",title:"横座標から一つの角を決める",why:"単位円で余弦の符号と横座標の位置に注目します。",sample:cosineAngle(120),
  example:{title:"同じ範囲で横座標を指定する",prompt:m`$40^\circ\le\theta<140^\circ$ で、$\cos\theta=-\cos40^\circ$ を満たす $\theta$ をすべて求めなさい。`,steps:[
    {title:"",text:m`余弦は単位円の横座標です。$40^\circ$ の点を縦軸について対称に移すと、横座標だけが逆符号になります。`,tex:m`\cos140^\circ=-\cos40^\circ`},
    {title:"",text:m`縦線と上半円の交点は $140^\circ$ の点だけです。$\theta<140^\circ$ なので、条件を満たす角はありません。`,drawing:{kind:"upper-circle",task:{mode:"abscissa"}}},
  ]},items:[cosineAngle(60),cosineAngle(135),cosineAngle(90),cosineAngle(180),cosineAngle(150),cosineAngle(0),cosineAngle(30),cosineAngle(45)]},
],[anglePrep,ratioPrep]);
repairCases(equalSines,"sine-all-angles",["3","4","5","6"]);
export const trigExtensionTopics=[trigCoordinates,trigRelations,equalSines];
trigCoordinates.lesson.supplements.push({
 id:"cosine-sign", title:"余弦の符号を横座標から読む",tex:"",
 text:m`原点を中心とする上半円で、正の横軸から角を測ります。半径 $r$ は正なので、$\cos\theta=\frac{x}{r}$ の符号は点の横座標 $x$ と同じです。`,
 check:m`$\theta=120^\circ$ のとき、$\cos\theta$ の符号は？`,
 answer:m`$90^\circ$ を超えて縦軸の左側にあるので、$x<0$。余弦も負です。`,
});
trigCoordinates.lesson.warmupIds=["m1-trig-coordinates-reduce-ratio-1-v1"];
trigRelations.lesson.warmupIds=["m1-trig-relations-reduce-ratio-1-v1"];
equalSines.lesson.warmupIds=[];
regroupTrig(trigCoordinates,["endpoint-ratios-4","endpoint-ratios-8","endpoint-ratios-9"],"endpoint-tangent-domain","正接の分母を確かめる",m`単位円上で $\tan\theta=\frac yx$ を使うには $x\ne0$ が必要です。軸上でも、定義される場合とされない場合を分けます。`);
appendTrigQuestion(equalSines,"unit-sine-angle","extra-1",w(
 m`$0^\circ\le\theta\le90^\circ$ で $\sin(2\theta)=1$ となる角 $\theta$ をすべて求めなさい。`,
 m`$\theta=45^\circ$。`,
 m`$2\theta$ が $0^\circ$ から $180^\circ$ まで動くとき、単位円で高さが $1$ になるのはどこですか。`,
 m`$0^\circ\le2\theta\le180^\circ$ です。単位円で高さが $1$ になる点は $(0,1)$ のみ。したがって $2\theta=90^\circ$ より、$\theta=45^\circ$ です。`));
regroupTrig(equalSines,["sine-all-angles-4","unit-sine-angle-extra-1"],"unit-sine-angle","同じ高さの点はいくつあるか",m`単位円の上半分では $y=\sin\theta$ です。高さ $y$ を決めたら、$x^2=1-y^2$ を満たす横座標が何個あるかを調べます。`,{
 check:m`単位円で $y=\frac45$ になる点の横座標をすべて求めなさい。`,
 answer:m`$x^2=1-\frac{16}{25}=\frac9{25}$ なので、$x=\pm\frac35$ の二つです。正負を付けた値が同じになるときは一つと数えます。`,
});
regroupTrig(equalSines,["sine-all-angles-5","sine-all-angles-6"],"zero-sine-endpoints","角の範囲に端点を含むか",m`単位円で $\sin\theta=0$ となる点は $x$ 軸上にあります。点に対応する角を挙げ、等号に注意して範囲内の角だけを残します。`,{
 check:m`候補が $30^\circ,90^\circ,150^\circ$ のとき、$30^\circ<\theta\le150^\circ$ に入るのは？`,
 answer:m`下端の $30^\circ$ は除き、上端の $150^\circ$ は含みます。残るのは $90^\circ,150^\circ$ です。`,
});
addPair(trigRelations,"recover-sine","余弦から正弦を求める",m`$0^\circ<\theta<180^\circ$ では正弦は正です。$\sin^2\theta=1-\cos^2\theta$ から正の平方根を選びます。余弦が負でも二乗は正です。`,[
 w(m`$0^\circ<\theta<180^\circ$、$\cos\theta=-\frac35$ のとき、$\sin\theta$ を求めなさい。`,m`$\sin\theta=\frac45$。`,"余弦の負号も含めて二乗してから、正弦の符号を決めます。",m`$\sin^2\theta=1-\left(-\frac35\right)^2=\frac{16}{25}$。$0^\circ<\theta<180^\circ$ では、上半円上の点の縦座標は正なので $\sin\theta=\frac45$。`),
 w(m`$0^\circ<\theta<180^\circ$、$\cos\theta=\frac5{13}$ のとき、$\sin\theta$ を求めなさい。`,m`$\sin\theta=\frac{12}{13}$。`,"正弦の二乗を求め、角の範囲から正の根を選びます。",m`$\sin^2\theta=1-\frac{25}{169}=\frac{144}{169}$。正弦は正なので $\sin\theta=\frac{12}{13}$。`),
],true);
addPair(trigRelations,"tangent-squared","正接から余弦の二乗へ",m`$\cos\theta\ne0$ で $\sin^2\theta+\cos^2\theta=1$ を $\cos^2\theta$ で割ると、$1+\tan^2\theta=\frac1{\cos^2\theta}$。したがって $\cos^2\theta=\frac1{1+\tan^2\theta}$ です。`,[
 w(m`$0^\circ<\theta<90^\circ$、$\tan\theta=2$ のとき、$\cos^2\theta$ を求めなさい。`,m`$\cos^2\theta=\frac15$。`,"求めるのは余弦そのものではなく二乗です。逆数の関係を整理します。",m`鋭角なので $\cos\theta\ne0$。$1+\tan^2\theta=1+4=5=\frac1{\cos^2\theta}$ から $\cos^2\theta=\frac15$。`),
 w(m`$90^\circ<\theta<180^\circ$、$\tan\theta=-3$ のとき、$\cos^2\theta$ を求めなさい。`,m`$\cos^2\theta=\frac1{10}$。`,"正接が負でも、その二乗は正です。",m`鈍角なので $\cos\theta\ne0$。$1+(-3)^2=10=\frac1{\cos^2\theta}$ より $\cos^2\theta=\frac1{10}$。余弦自体が負であることと、その二乗が正であることを区別します。`),
],true);
