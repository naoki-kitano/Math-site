import {C,S,calculationSkill,m,q,nums,pair,f,finish} from "./mathc-authoring";
import {vectorApplicationBanks} from "./mathc-vector-applications";
import {unitCondition,angleCondition} from "./mathc-conditions";
import {endpointAngle,unitQuestion,variedUnits} from "./content-audit-additions";
const chapter="平面ベクトル",sec=["向き・成分・長さ","内積と角度","点と図形"];
function displacement(n:number,reverse=false){
 const a=[n,-1],b=[2,n],v=reverse?[n-2,-1-n]:[2-n,n+1];
 return q(m`$A${pair(...a as [number,number])},B${pair(...b as [number,number])}$ のとき、$${reverse?m`\overrightarrow{BA}`:m`\overrightarrow{AB}`}$ を成分で表しなさい。`,m`$${pair(v[0],v[1])}$。`,"矢印の終点の座標から始点の座標を引きます。",reverse?m`始点は $B$、終点は $A$ なので $( ${n}-2,-1-${n})=${pair(v[0],v[1])}$。`:m`始点は $A$、終点は $B$ なので $(2-${n},${n}-(-1))=${pair(v[0],v[1])}$。`);
}
function operations(n:number,subtract=false){
 const a=[n,-2],b=[-1,n%2?3:-3],v=[a[0]+(subtract?-b[0]:b[0]),a[1]+(subtract?-b[1]:b[1])];
 const prompt=m`$\vec a=${pair(a[0],a[1])},\vec b=${pair(b[0],b[1])}$ のとき、$\vec a${subtract?"-":"+"}\vec b$ を求めなさい。`;
 const answer=pair(v[0],v[1]);
 const component=(i:number)=>`${a[i]}${subtract?"-":"+"}${b[i]<0?`(${b[i]})`:b[i]}`;
 const working=m`$(${component(0)},${component(1)})=${answer}$。`;
 if(subtract){
  return q(prompt,m`$${answer}$。`,
   m`$\vec b$ にどの移動を足すと $\vec a$ になりますか。`,
   m`$\vec b$ の終点から $\vec a$ の終点へ進むので、${working}`);
 }
 return q(prompt,m`$${answer}$。`,"横と縦の移動量をそれぞれ足します。",working);
}
function scale(x:number,k:number){
 const product=pair(k*x,-k),factor=k<0?`(${k})`:String(k);
 const direction=k<0?"反対":"同じ";
 return q(m`$\vec a=(${x},-1)$ のとき、$${factor}\vec a$ を求め、向きと長さがどう変わるか答えなさい。`,
  m`$${product}$。向きは${direction}、長さは $${Math.abs(k)}$ 倍。`,
  "向きは倍率の符号、長さは倍率の絶対値で決まります。",
  m`$${factor}(${x},-1)=${product}$。倍率が${k<0?"負":"正"}なので向きは${direction}です。長さは $|${k}|=${Math.abs(k)}$ 倍です。`);
}
const scaleQuestions=[[3,-2],[1,-2],[2,3],[-1,4],[4,-3],[5,2],[-2,-1],[-3,3]]
 .map(([x,k])=>scale(x,k));
function parallel(x:number,y:number,u:number,v:number){
 // Use a nonzero component. A zero horizontal component cannot fix the scale.
 const k=x===0?v/y:u/x;
 const test=x===0?"縦":"横",other=x===0?"横":"縦";
 const matches=k*x===u&&k*y===v;
 const multiplier=k===1?"":k===-1?"-":String(k);
 const scale=m`$${multiplier}\vec a=${pair(k*x,k*y)}$`;
 const reason=matches?"両成分が一致するので平行です。":
   m`${other}成分が $${x===0?k*x:k*y}\ne${x===0?u:v}$ なので平行ではありません。`;
 return q(m`$\vec a=${pair(x,y)},\vec b=${pair(u,v)}$ は平行ですか。$\vec a$ を実数倍し、両成分で確かめなさい。`,
  m`${test}成分をそろえると ${scale}。${reason}`,
  m`$\vec a$ の $0$ でない成分から倍率を決め、もう一方でも確かめます。`,
  m`${test}成分をそろえるには $${k}$ 倍です。${scale}。${reason}`);
}
const parallelQuestions=[[3,1,6,3],[1,1,2,3],[2,1,4,2],[-1,2,3,-6],[2,1,-4,2],[0,2,0,-4],[0,2,1,4],[4,-1,-4,1]]
 .map(([x,y,u,v])=>parallel(x,y,u,v));
function magnitude(n:number){
 return q(m`$\vec a=(${3*n},${-4*n})$ の大きさを求めなさい。`,m`$${5*n}$。`,"直角三角形の斜辺として考えます。",m`$|\vec a|=\sqrt{(${3*n})^2+(-${4*n})^2}=${5*n}$。大きさは非負です。`);
}
// Scaling alone would give the same unit vector in every follow-up question.
const unitQuestions=[[9,-12],[-4,3],[6,8],[12,-5],[-8,-15],[15,-8],[-10,24],[-7,-24]]
 .map(([x,y])=>unitQuestion(x,y));
function dot(n:number,geometry=false){
 return geometry?q(m`$|\vec a|=${n},|\vec b|=4$、なす角 $120^\circ$ のとき、$\vec a\cdot\vec b$ を求めなさい。`,m`$${-2*n}$。`,"長さ同士の積に、なす角の余弦を掛けます。",m`$\vec a\cdot\vec b=${n}\cdot4\cos120^\circ=${n}\cdot4\cdot\left(-\frac12\right)=${-2*n}$。内積は負にもなります。`):
 q(m`$\vec a=(${n},-2),\vec b=(3,${n})$ の内積を求めなさい。`,m`$${n}$。`,"同じ位置の成分を掛け、その二つを足します。",m`$\vec a\cdot\vec b=${n}\cdot3+(-2)\cdot${n}=${n}$。答えはベクトルではなく数です。`);
}
function angle(n:number){
 const sign=n%2?1:-1;
 return q(m`$\vec a=(${n},0),\vec b=(${sign*n},${n})$ のなす角を求めなさい。`,m`$${sign>0?45:135}^\circ$。`,m`両方が $\vec0$ でないか確認し、内積を二つの長さで割ります。`,m`$|\vec a|=${n},|\vec b|=${n}\sqrt2,\vec a\cdot\vec b=${sign*n*n}$。$\cos\theta=${sign>0?"": "-"}\frac1{\sqrt2}$、$0\leqq\theta\leqq180^\circ$ より答えを選びます。`);
}
function perpendicular(n:number){
 const yes=n%2===0,b=yes?[-1,n]:[1,n];
 return q(m`$\vec a=(${n},1),\vec b=${pair(b[0],b[1])}$ は垂直ですか。理由も答えなさい。`,yes?m`垂直。両方 $\vec0$ でなく内積が $0$ だからです。`:m`垂直ではありません。内積が $0$ ではないからです。`,"垂直かどうかは内積で確かめます。",m`$\vec a\cdot\vec b=${n}\cdot(${b[0]})+1\cdot${n}=${yes?0:2*n}$。`);
}
function section(n:number,external=false){
 const a=1,b=1+3*n;
 if(external){
  const left=[2,4,7].includes(n),u=left?1:2,v=left?2:1,value=a+u*(b-a)/(u-v);
  const side=left?m`$PA<PB$ なので $A$ の左`:m`$PA>PB$ なので $B$ の右`;
  return q(m`数直線上で $A(${a}),B(${b})$ を $PA:PB=${u}:${v}$ に外分する点 $P$ の座標を求め、どちら側にあるか、理由も答えなさい。`,
   m`$${value}$。${side}です。`,
   m`線分の外で、$A,B$ のどちらに近いかを比から読み取ります。`,
   m`線分の外で ${side}です。座標は $\frac{${u}\cdot${b}-${v}\cdot${a}}{${u}-${v}}=${value}$。$PA=${Math.abs(value-a)},PB=${Math.abs(value-b)}$ で比は $${u}:${v}$ です。`);
 }
 return q(m`数直線上の $A(${a}),B(${b})$ を $2:1$ に内分する点 $P$ の座標を求めなさい。`,m`$${1+2*n}$。`,m`全体を三等分し、点 $A$ から二つ分進みます。`,m`点 $P$ の座標は $\frac{1\cdot${a}+2\cdot${b}}{2+1}=${1+2*n}$。$AP=${2*n},PB=${n}$ で比は $2:1$。`);
}
// The midpoint uses only the endpoints. Vary the third vertex and the
// origin so that the two averages cannot be learned as a fixed coordinate.
const triangles=[
 [0,0,9,0,0,6],[0,0,3,0,0,6],[1,2,5,1,0,6],[-3,2,4,2,2,-1],
 [2,-2,6,2,-2,3],[-2,1,3,-1,-4,6],[1,2,4,-3,-2,1],[1,1,-2,3,1,-1]
];
function centroid([ax,ay,bx,by,cx,cy]:number[],mid:boolean){
 const x=bx+cx+(mid?0:ax),y=by+cy+(mid?0:ay),n=mid?2:3;
 const target=mid?"M":"G";
 const result=m`\left(${f(x,n)},${f(y,n)}\right)`;
 const points=mid?m`$B${pair(bx,by)},C${pair(cx,cy)}$`:
  m`$A${pair(ax,ay)},B${pair(bx,by)},C${pair(cx,cy)}$`;
 const object=mid?m`線分 $BC$ の中点 $M$`:m`三角形 $ABC$ の重心 $G$`;
 return q(m`原点を $O$ とします。${points} のとき、${object} の位置ベクトルを求めなさい。`,
  m`$\overrightarrow{O${target}}=${result}$。`,
  mid?m`両端 $B,C$ の位置ベクトルを平均します。`:m`$A,B,C$ の位置ベクトルを同じ重みで平均します。`,
  m`${mid?"両端":"三頂点"}の位置ベクトルの和は $${pair(x,y)}$。$${n}$ で割ると $\overrightarrow{O${target}}=\frac1${n}${pair(x,y)}=${result}$。`);
}
function line(n:number,segment=false){
 return q(m`$A(1,2),B(${n+1},3)$ ${segment?"を結ぶ線分":"を通る直線"}上の点 $P$ を実数 $t$ で表し、$t$ の範囲も答えなさい。`,m`$\overrightarrow{OP}=(1,2)+t(${n},1)$、$${segment?m`0\leqq t\leqq1`:m`t\in\mathbb R`}$。`,m`点 $A$ を出発点、$\overrightarrow{AB}$ を移動方向にします。`,m`$\overrightarrow{AB}=(${n},1)$。$t=0$ で $A$、$t=1$ で $B$。`+(segment?m`その間だけを動くので、範囲は $0$ から $1$ です。`:"前後どこまでも動けるので、すべての実数を使います。"));
}
function proof(n:number,diagonal=false){
 return diagonal?q(m`ひし形 $OABC$ で $\overrightarrow{OA}=\vec a,\overrightarrow{OC}=\vec b$、一辺の長さは $${n}$ です。対角線が垂直な理由をベクトルで示しなさい。`,m`二つの対角線を表すベクトルは $\vec0$ でなく、内積が $0$ なので、垂直です。`,"対角線を和と差で表し、内積を展開します。",m`$\overrightarrow{OB}=\vec a+\vec b,\overrightarrow{AC}=\vec b-\vec a$。$(\vec a+\vec b)\cdot(\vec b-\vec a)=|\vec b|^2-|\vec a|^2=${n}^2-${n}^2=0$。ひし形はつぶれていないので対角線の長さは $0$ ではありません。`):
 q(m`三角形 $ABC$ で $M,N$ はそれぞれ $AB,AC$ の中点です。$BC=${2*n}$ のとき、$MN$ の長さと $BC$ との位置関係をベクトルで示しなさい。`,m`$MN=${n}$、$MN\parallel BC$。`,"点 $A$を基準にし、二つの中点への移動の差を取ります。",m`$\overrightarrow{MN}=\overrightarrow{AN}-\overrightarrow{AM}=\frac12(\overrightarrow{AC}-\overrightarrow{AB})=\frac12\overrightarrow{BC}$。正の実数倍なので平行で、長さは半分です。`);
}
export const vectorBanks=[
 C(chapter,"vector-components","ベクトルの向きと成分","出発点から、横と縦にどれだけ動くかを表します。",[m`ベクトルは向きと大きさをもつ量です。$\overrightarrow{AB}$ は点 $A$ から点 $B$ への移動を表します。同じ向き・同じ大きさなら、置く場所が違っても同じベクトルです。`,m`成分 $(u,v)$ は横に $u$、縦に $v$ 動くという意味です。点の座標と、点から点への移動は区別します。`],m`始点に移動量を足すと終点になります。したがって移動量は「終点の座標−始点の座標」です。`,[
  {...calculationSkill("forward","始点から終点へ","終点から始点を引きます。",nums.map(n=>displacement(n))),
   example:{title:"始点からの移動を読む",steps:[
     {title:"",text:m`$A$ から左に $1$、上に $4$。始点に足す量が成分なので、終点から始点を引きます。`,tex:m`(2-3,3-(-1))=(-1,4)`,drawing:{kind:"vector-steps",task:{mode:"outbound"}}},
   ]}},
  {...calculationSkill("reverse","矢印を逆にする","矢印の先を確かめます。",nums.map(n=>displacement(n,true))),
   example:{title:"逆向きに進む",steps:[
     {title:"",text:m`今度は $B$ から右に $1$、下に $4$。横も縦も、行きと符号が逆になります。`,tex:m`(3-2,-1-3)=(1,-4)`,drawing:{kind:"vector-steps",task:{mode:"inbound"}}},
   ]}}
 ],sec[0]),
 C(chapter,"vector-sum","ベクトルの和と差","二つの移動をつなぐことと、逆向きに進むことを考えます。",[m`$\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$。一つ目の終点から二つ目を始めると、全体の移動になります。`,m`$\vec a-\vec b=\vec a+(-\vec b)$。同じ始点で描いた二本なら、差は $\vec b$ の終点から $\vec a$ の終点へ向かいます。`],m`和は二つの移動をつないだ矢印です。差では、引く矢印の向きを反転してからつなぎます。`,[
  {...calculationSkill("add","移動を足す","横と縦を分けます。",nums.map(n=>operations(n))),
   example:{title:"二つの移動をつなぐ",prompt:m`$\vec a=(3,1),\ \vec b=(-2,2)$ のとき、$\vec a+\vec b$ を求めなさい。`,steps:[
     {title:"",text:m`$\vec a$ の先に $\vec b$ をつなぐと、右に $3$ 進んで左に $2$。上には合わせて $3$ 進みます。`,tex:m`(3+(-2),1+2)=(1,3)`,drawing:{kind:"vector-steps",task:{mode:"sum"}}},
   ]}},
  {...calculationSkill("subtract","二つの終点を結ぶ",m`$\vec b$ の終点から始点に戻り、$\vec a$ の終点へ進みます。戻る移動は $-\vec b$ です。`,nums.map(n=>operations(n,true))),
   example:{title:"差の矢印はどちら向き？",prompt:m`$\vec a=(3,1),\ \vec b=(-2,2)$ のとき、$\vec a-\vec b$ を求めなさい。`,steps:[
     {title:"",text:m`$\vec b$ に差を足すと $\vec a$ です。始点をそろえ、$\vec b$ の先から $\vec a$ の先へ進みます。`,tex:m`(3-(-2),1-2)=(5,-1)`,drawing:{kind:"vector-steps",task:{mode:"difference"}}},
   ]}}
 ],sec[0]),
 C(chapter,"vector-scalar","実数倍と平行","同じ倍率で伸ばしたベクトルかどうかを調べます。",[m`$\vec0$ でないベクトル $\vec a$ について、$k\vec a$ の大きさは $|k||\vec a|$。$k>0$ なら同じ向き、$k<0$ なら反対向きです。$k=0$ では $\vec0$ になります。`,m`$\vec0$ でないベクトル $\vec a,\vec b$ が平行であることは、ある実数 $k$ で $\vec b=k\vec a$ と表せることと同じです。`],m`倍率はすべての成分で共通です。一つの成分から求めた倍率を、残りの成分にも掛けます。`,[
  {...calculationSkill("scale","大きさと向き","符号と絶対値を分けます。",scaleQuestions),
   example:{title:"符号と長さを分ける",steps:[
     {title:"",text:m`負の倍率なので反対向きです。長さは倍率の絶対値で決まり、$2$ 倍になります。`,tex:m`(-2)(3,-1)=(-6,2)`,drawing:{kind:"vector-steps",task:{mode:"scale"}}},
   ]}},
  {...calculationSkill("parallel","平行かを判定する","同じ倍率が両成分に使えるか調べます。",parallelQuestions),
   example:{title:"同じ倍率で重なる？",prompt:m`$\vec a=(3,1),\ \vec b=(6,3)$ は平行ですか。理由も答えなさい。`,steps:[
     {title:"",text:m`横を $6$ にそろえるには $2$ 倍。縦は $2$ にしかならず、同じ倍率で重ならないので平行ではありません。`,tex:m`2\vec a=(6,2)\ne\vec b`,drawing:{kind:"vector-steps",task:{mode:"parallel"}}},
   ]}}
 ],sec[0]),
 C(chapter,"vector-length","大きさと単位ベクトル","方向を保ったまま、長さを一にそろえます。",[m`$\vec a=(x,y)$ の大きさは $|\vec a|=\sqrt{x^2+y^2}$。三平方の定理から求まります。`,m`$\vec a\ne\vec0$ のとき、同じ向きの単位ベクトルは $\frac{\vec a}{|\vec a|}$。$\vec0$ には向きがなく、この割り算もできません。`],m`長さを $1$ にするには、各成分を元の長さで割ります。$\vec0$ は長さが $0$ なので割れません。`,[
  {...calculationSkill("length","長さを求める","二乗の和の非負の平方根です。",nums.map(n=>magnitude(n))),
   example:{title:"成分から長さを読む",prompt:m`$\vec a=(5,-12)$ の大きさを求めなさい。`,steps:[
     {title:"",text:m`下へ $12$ 進むので、縦の辺の長さは $12$。斜辺の長さを三平方の定理で求めます。`,tex:m`|\vec a|=\sqrt{5^2+(-12)^2}=13`,drawing:{kind:"vector-steps",task:{mode:"length"}}},
   ]}},
  {...calculationSkill("unit","長さを一にする",m`長さが $0$ でないことを確かめて割ります。`,unitQuestions),
   example:{title:"同じ向きで長さを 1 にする",prompt:m`$\vec a=(5,-12)$ と同じ向きの単位ベクトルを求めなさい。`,steps:[
     {title:"",text:m`長さは $13$。両成分を $13$ で割ると、向きを保って長さだけを $1$ にできます。`,tex:m`\frac{\vec a}{13}=\left(\frac5{13},-\frac{12}{13}\right)`,drawing:{kind:"vector-steps",task:{mode:"unit"}}},
   ]}},
  {...unitCondition,
   example:{title:"長さが 0 なら？",steps:[
     {title:"",text:m`求められません。$\vec 0$ は向きが定まらず、長さも $0$ なので、成分をその長さで割れません。`},
   ]}}
 ],sec[0]),
 C(chapter,"vector-dot","内積の意味と計算","二つの向きの関係を、一つの数で表します。",[m`$\vec0$ でない二つのベクトルを同じ始点で描き、そのなす角を $\theta$ とすると $\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta$。一方が $\vec0$ なら内積は $0$ と定めます。`,m`余弦定理の $|\vec a-\vec b|^2=|\vec a|^2+|\vec b|^2-2|\vec a||\vec b|\cos\theta$ と成分での展開を比べると、$(a_1,a_2)\cdot(b_1,b_2)=a_1b_1+a_2b_2$ が得られます。`],m`成分が分かれば同じ方向の成分どうしを掛けて足します。長さとなす角が分かれば $|\vec a||\vec b|\cos\theta$ を使います。`,[
  {...calculationSkill("components","成分から内積へ","同じ位置同士を掛けて足します。",nums.map(n=>dot(n))),
   example:{title:"同じ位置の成分を掛ける",prompt:m`$\vec a=(2,-3),\ \vec b=(5,4)$ の内積を求めなさい。`,steps:[
     {title:"",text:m`横の積は $10$、縦の積は $-12$。足すと負なので、なす角は $90^\circ$ より大きくなります。`,tex:m`\vec a\cdot\vec b=10-12=-2`,drawing:{kind:"vector-steps",task:{mode:"products"}}},
   ]}},
  {...calculationSkill("cosine","長さと角度から内積へ","余弦の符号も確認します。",nums.map(n=>dot(n,true))),
   example:{title:"どちら側に足が来る？",prompt:m`$|\vec a|=5,\ |\vec b|=6$、なす角が $120^\circ$ のとき、$\vec a\cdot\vec b$ を求めなさい。`,steps:[
     {title:"",text:m`垂線の足は始点の左側。$\vec a$ の向きに測った成分は $6\cos120^\circ=-3$ です。`,tex:m`\vec a\cdot\vec b=5\cdot(-3)=-15`,drawing:{kind:"vector-steps",task:{mode:"project"}}},
   ]}}
 ],sec[1]),
 C(chapter,"vector-angle","なす角と垂直","内積から、二つのベクトルの角度を読み取ります。",[m`二つのベクトルがともに $\vec0$ でなければ $\cos\theta=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$、$0\leqq\theta\leqq\pi$。内積が正なら $0\leqq\theta<\frac\pi2$、$0$ なら $\theta=\frac\pi2$、負なら $\frac\pi2<\theta\leqq\pi$ です。同じ向きの $0^\circ$ と反対向きの $180^\circ$ も含みます。`,m`$\vec0$ との内積は $0$ ですが、なす角は定めません。「内積が $0$ だから直角」とする前に、両方が $\vec0$ でないか確かめます。`],m`長さは正なので、二本とも $\vec0$ でなければ内積の符号は $\cos\theta$ の符号です。垂直の判定には内積が $0$ かを調べます。`,[
  {...S("angle","角度を求める","内積を長さの積で割ります。",nums.map(angle)),
   example:{title:"内積の符号から角度を絞る",prompt:m`$\vec a=(1,1),\ \vec b=(-3,0)$ のなす角を求めなさい。`,steps:[
     {title:"",text:m`長さは $\sqrt2$ と $3$。内積は $-3$ なので角度は $90^\circ$ より大きくなります。`,tex:m`\cos\theta=\frac{-3}{3\sqrt2}=-\frac1{\sqrt2}`},
     {title:"",text:m`なす角は $0^\circ$ から $180^\circ$ の範囲です。余弦が $-\frac1{\sqrt2}$ になるのは $135^\circ$ です。`},
   ]}},
  {...S("perpendicular","垂直かを調べる",m`両方が $\vec0$ でないことと、内積が $0$ であることを確かめます。`,nums.map(perpendicular)),
   example:{title:"垂直かを判定する",prompt:m`$\vec a=(2,-3),\ \vec b=(6,4)$ は垂直ですか。理由も答えなさい。`,steps:[
     {title:"",text:m`横の積は $12$、縦の積は $-12$。二本とも $\vec0$ でなく、内積が $0$ なので垂直です。`,tex:m`\vec a\cdot\vec b=12-12=0`,drawing:{kind:"vector-steps",task:{mode:"orthogonal"}}},
   ]}},
  {...angleCondition,example:{title:"向きが定まる？",steps:[
    {title:"",text:m`いえません。$\vec b=\vec0$ には向きがありません。内積が $0$ でも、なす角は定まりません。`},
  ]}},
  {...endpointAngle,example:{title:"内積が正なら鋭角？",steps:[
    {title:"",text:m`いいえ。$\vec b=2\vec a$ なので同じ向きです。なす角は $0^\circ$ で、鋭角に含まれません。`},
  ]}}
 ],sec[1]),
 C(chapter,"vector-division","内分点と外分点","比がどの二つの長さを表すかを確かめます。",[m`$AP:PB=m:n$、$m,n>0$ の内分点は $\vec p=\frac{n\vec a+m\vec b}{m+n}$。$\overrightarrow{AP}=\frac{m}{m+n}\overrightarrow{AB}$ を位置ベクトルへ直した式です。`,m`外分では $PA:PB=m:n$、$m,n>0,m\ne n$ として $\vec p=\frac{m\vec b-n\vec a}{m-n}$。$m=n$ では異なる二点を外分する点はありません。`],m`内分では $A$ から $\overrightarrow{AB}$ の $\frac{m}{m+n}$ だけ進みます。外分点は線分の延長上にあります。`,[
  {...calculationSkill("internal","内分する点","点 $A$から進む割合を考えます。",nums.map(n=>section(n))),
   example:{title:"内分では長さを足す",prompt:m`数直線上の $A(-1),B(7)$ を $3:1$ に内分する点 $P$ の座標を求めなさい。`,steps:[
     {title:"",text:m`$AP+PB=AB=8$。$AB$ を $3+1=4$ 等分すると、一つ分は $2$ です。$A$ から右へ三つ分進みます。`,tex:m`-1+3\times2=5`,drawing:{kind:"vector-section",task:{mode:"inside"}}},
   ]}},
  {...calculationSkill("external","外分する点","線分の外側にあるか確かめます。",nums.map(n=>section(n,true))),
   example:{title:"外分では重なりを引く",prompt:m`数直線上の $A(-1),B(7)$ を $3:1$ に外分する点 $P$ はどちら側にありますか。理由と座標を答えなさい。`,steps:[
     {title:"",text:m`$PA>PB$ なので $P$ は $B$ の右です。$AB=PA-PB$ なので、$8$ を $3-1=2$ 等分し、$B$ から一つ分進みます。`,tex:m`7+\frac82=11`,drawing:{kind:"vector-section",task:{mode:"outside"}}},
   ]}}
 ],sec[2]),
 C(chapter,"vector-centroid","位置ベクトルと重心","一つの原点から測った位置で、点同士の関係を表します。",[m`原点 $O$ を決め、$\overrightarrow{OA}=\vec a$ を点 $A$ の位置ベクトルといいます。$\overrightarrow{AB}=\vec b-\vec a$ です。`,m`中点は $\frac{\vec b+\vec c}{2}$。重心は中線を頂点から $2:1$ に内分するので $\vec g=\frac{\vec a+2\cdot\frac{\vec b+\vec c}{2}}3=\frac{\vec a+\vec b+\vec c}3$。`],m`三頂点の重みは同じです。重心から各頂点への三本のベクトルを足すと $\vec0$ になります。`,[
  {...calculationSkill("midpoint","中点の位置","二点の位置を平均します。",triangles.map(t=>centroid(t,true))),
   example:{title:"中点の位置ベクトル",prompt:m`原点を $O$ とし、$A(-2,2),B(8,2),C(0,8)$ とします。辺 $BC$ の中点 $M$ の位置ベクトルを求めなさい。`,steps:[
     {title:"",text:m`$B$ と $C$ のちょうど中間なので、横も縦も二つの座標を平均します。`,tex:m`\overrightarrow{OM}=\left(\frac{8+0}2,\frac{2+8}2\right)=(4,5)`,drawing:{kind:"vector-section",task:{mode:"midpoint"}}},
   ]}},
  {...calculationSkill("centroid","重心の位置","三頂点の位置を平均します。",triangles.map(t=>centroid(t,false))),
   example:{title:"中点から重心へ",prompt:m`$A(-2,2), B(8,2), C(0,8)$ の重心を $G$、原点を $O$ とします。$\overrightarrow{OG}$ を求めなさい。`,steps:[
     {title:"",text:m`$BC$ の中点 $M(4,5)$ は二頂点分。$M$ から $A$ へ $\frac13$ 進むので、左に $2$、下に $1$ です。`,tex:m`\overrightarrow{OG}=(4-2,5-1)=(2,4)`,drawing:{kind:"vector-section",task:{mode:"centroid"}}},
   ]}}
 ],sec[2]),
 C(chapter,"vector-line","直線と線分のベクトル表示","出発点と移動方向で、点の動く範囲を表します。",[m`異なる二点 $A,B$ を通る直線は $\vec p=\vec a+t(\vec b-\vec a)$、$t\in\mathbb R$。`,m`$0\leqq t\leqq1$ に制限すると線分 $AB$ です。$t<0$ は点 $A$ より後ろ、$t>1$ は点 $B$ より先になります。`],m`$\vec a+t(\vec b-\vec a)$ は $t=0$ で $A$、$t=1$ で $B$。その間に限ると線分になり、実数全体を使うと直線になります。`,[
  {...S("line","直線全体","前後に制限なく進みます。",nums.map(n=>line(n))),
   example:{title:"直線上を動く",prompt:m`$A(1,3),B(3,2)$ を通る直線上の点 $P(x,y)$ を実数 $t$ で表し、$t$ の範囲を答えなさい。`,steps:[
     {title:"",text:m`$A$ から $B$ へは $(2,-1)$。直線は $A$ の手前にも $B$ の先にも続くので、$t$ はすべての実数です。`,tex:m`(x,y)=(1,3)+t(2,-1)`,drawing:{kind:"vector-routes",task:{mode:"whole"}}},
   ]}},
  {...S("segment","線分だけ","端点の間に制限します。",nums.map(n=>line(n,true))),
   example:{title:"両端の間だけを動く",prompt:m`$A(1,3),B(3,2)$ を結ぶ線分上の点 $P(x,y)$ を実数 $t$ で表し、$t$ の範囲を答えなさい。`,steps:[
     {title:"",text:m`同じ式で、$t=0$ のとき $A$、$t=1$ のとき $B$ です。線分は両端を含むので $0\leqq t\leqq1$ です。`,tex:m`(x,y)=(1,3)+t(2,-1)`,drawing:{kind:"vector-routes",task:{mode:"between"}}},
   ]}}
 ],sec[2]),
 C(chapter,"vector-proof","ベクトルによる図形の証明","平行は実数倍、垂直は内積で表します。",[m`図形の証明では、先に示したい関係を式へ直します。平行なら実数倍、垂直なら $\vec0$ でない二つのベクトルの内積が $0$ です。`,m`内積は分配でき、$\vec a\cdot\vec b=\vec b\cdot\vec a$、$\vec a\cdot\vec a=|\vec a|^2$ です。数例で成り立つことと、一般に成り立つ証明を区別します。`],m`点の関係を示すには、まず同じ始点から測ります。二本の向きは実数倍、直角は内積で判定できます。`,[
  {...S("midline","中点連結を示す","終点引く始点を使います。",nums.map(n=>proof(n))),
   example:{title:"同じ割合で進む二点",prompt:m`$\triangle ABC$ で $AB,AC$ の $2:1$ の内分点を順に $M,N$ とします。$BC=9$ のとき、$MN$ の長さと $BC$ との位置関係をベクトルで示しなさい。`,steps:[
     {title:"",text:m`$A$ から $B,C$ へそれぞれ $\frac23$ 進みます。二つの移動の差が $\overrightarrow{MN}$ です。`,tex:m`\overrightarrow{MN}=\frac23(\overrightarrow{AC}-\overrightarrow{AB})`},
     {title:"",text:m`$\overrightarrow{AC}-\overrightarrow{AB}=\overrightarrow{BC}$。正の実数倍なので $MN\parallel BC$、長さは $9\times \frac23=6$ です。`,tex:m`\overrightarrow{MN}=\frac23\overrightarrow{BC}`,drawing:{kind:"vector-section",task:{mode:"similar"}}},
   ]}},
  {...S("diagonal","対角線の垂直を示す","和と差の内積を展開します。",nums.map(n=>proof(n,true))),
   example:{title:"対角線はなぜ垂直？",prompt:m`平行四辺形 $OABC$ で $OA=OC$ なら、対角線が垂直になることをベクトルで示しなさい。`,steps:[
     {title:"",text:m`$\overrightarrow{OA}=\vec a,\ \overrightarrow{OC}=\vec b$ とおきます。$O$ から $B$ へは二辺の和、$A$ から $C$ へは差です。`,tex:m`\overrightarrow{OB}=\vec a+\vec b,\quad \overrightarrow{AC}=\vec b-\vec a`},
     {title:"",text:m`展開で $\vec a\cdot\vec b$ と $-\vec b\cdot\vec a$ が消えます。$OC$ を伸ばして $OA=OC$ になると内積は $0$。対角線の長さは正なので、互いに垂直です。`,tex:m`\overrightarrow{OB}\cdot\overrightarrow{AC}=|\vec b|^2-|\vec a|^2`,drawing:{kind:"vector-section",task:{mode:"rhombus"}}},
   ]}}
 ],sec[2])
];
vectorBanks.splice(8,0,...vectorApplicationBanks);
export const vectorChapter=finish(chapter,"vectors",vectorBanks,sec,{
 family:"reverse",
 varied:{lesson:"mc-vector-length",family:"unit",items:variedUnits},
 example:{
  title:"始点をそろえて向きを比べる",
  why:m`始点 $B$ から終点 $A$ への移動を求め、平行なら実数倍、垂直なら内積で確かめます。`,
  sample:q(m`$A(2,-2),B(1,2)$ とします。$\overrightarrow{BA}$ を求め、$\vec u=(-2,8),\vec v=(4,1)$ のどちらが $\overrightarrow{BA}$ と平行で、どちらが垂直か示しなさい。`,
   m`$\overrightarrow{BA}=(1,-4)$。$\vec u$ は反対向きに平行、$\vec v$ は垂直です。`,
   m`始点は $B$ です。平行なら両成分に同じ倍率が使え、垂直なら内積が $0$ になります。`,
   m`$\overrightarrow{BA}=(2-1,-2-2)=(1,-4)$。$\vec u=-2\overrightarrow{BA}$、$\overrightarrow{BA}\cdot\vec v=4-4=0$ です。`),
  guided:q(m`$A(-1,2),B(2,4)$ とします。$\overrightarrow{BA}$ を求め、$\vec u=(2,-3),\vec v=(6,4)$ のどちらが $\overrightarrow{BA}$ と平行で、どちらが垂直か示しなさい。`,
   m`$\overrightarrow{BA}=(-3,-2)$。$\vec u$ は垂直、$\vec v$ は反対向きに平行です。`,
   m`$A$ の座標から $B$ の座標を引きます。両成分に同じ倍率が使えるのはどちらでしょう。`,
   m`$\overrightarrow{BA}=(-1-2,2-4)=(-3,-2)$。$\vec v=-2\overrightarrow{BA}$、$\overrightarrow{BA}\cdot\vec u=-6+6=0$ です。`)
 },
 otherSections:{
  "mc-vector-dot-components":[
   q(m`$\vec a=(2,-1),\vec b=(x,6)$ が垂直になる実数 $x$ を求めなさい。`,m`$x=3$。`,
    m`二本が $\vec0$ でないことを確認し、垂直の条件を内積で表します。`,
    m`どちらも $\vec0$ ではないので、$\vec a\cdot\vec b=2x-6=0$ と置けます。`),
   q(m`$\vec a=(-3,1),\vec b=(k,6)$ が垂直になる実数 $k$ を求めなさい。`,m`$k=2$。`,
    m`同じ位置の成分の積を足して、垂直の条件を使います。`,
    m`どちらも $\vec0$ ではないので、$\vec a\cdot\vec b=-3k+6=0$ と置けます。`)
  ],
  "mc-vector-division-internal":[
   q(m`数直線上で $A(-2),B(10)$ の間に点 $P(1)$ があります。内分比 $AP:PB$ を求めなさい。`,m`$AP:PB=1:3$。`,
    m`両端から点 $P$ までの距離を比べます。`,
    m`$AP=1-(-2)=3$、$PB=10-1=9$ です。`),
   q(m`数直線上で $A(-5),B(7)$ の間に点 $P(4)$ があります。内分比 $AP:PB$ を求めなさい。`,m`$AP:PB=3:1$。`,
    m`比の前の項にどちらの長さが来るかを確かめます。`,
    m`$AP=4-(-5)=9$、$PB=7-4=3$ です。`)
  ]
 },
 review:q(m`$A(2,-1),B(-1,1)$ とします。$\overrightarrow{BA}$ と反対向きのベクトルを $(6,-4),(-6,4),(-6,3)$ から選び、理由を答えなさい。`,
  m`$(-6,4)$ です。$\overrightarrow{BA}$ の $-2$ 倍です。`,
  m`始点と終点を確認し、両成分が同じ負の倍率になるものを探します。`,
  m`$\overrightarrow{BA}=(3,-2)$。$(6,-4)$ は $2$ 倍で同じ向きです。$(-6,3)$ は横を $-2$ 倍しても縦の倍率が合いません。`),
 practice:q(m`$A(1,3),B(-1,2)$ とします。$\overrightarrow{BA}$ と同じ向きのベクトルを $(4,2),(-4,-2),(4,3)$ から選び、残りが違う理由を答えなさい。`,
  m`$(4,2)$ です。$(-4,-2)$ は反対向きで、$(4,3)$ は平行ではありません。`,
  m`$B$ から $A$ への移動を求め、二つの成分に共通の倍率とその符号を調べます。`,
  m`$\overrightarrow{BA}=(1-(-1),3-2)=(2,1)$。初めの二つはそれぞれ $2$ 倍、$-2$ 倍です。最後のベクトルは横が $2$ 倍、縦が $3$ 倍です。`)
});
