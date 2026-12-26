import {root} from "./math1-trig-authoring";
import {C,S,calculationSkill,m,q,nums,finish} from "./mathc-authoring";
import {spaceAngle,planeMembership} from "./mathc-extra-skills";
const chapter="空間ベクトル",sec=["座標と演算","点・直線・平面"];
function coordinate(n:number,dist=false){
 const x=n,y=x===3?4:-2;
 if(!dist&&n===2){
  const answer=m`どちらも $H(3,4,0)$、距離は $3$。$z$ 座標の絶対値が等しいからです。`;
  return q(m`点 $P(3,4,-3)$、$Q(3,4,3)$ から $xy$ 平面に下ろした垂線の足を求め、平面までの距離が等しいかを式で確かめなさい。`,
   answer,m`どちらの点でも、足を求めるときに変わるのは $z$ 座標だけです。`,
   m`$x,y$ は共通で、足はどちらも $H(3,4,0)$。距離は $z$ 座標の差の絶対値なので、$PH=|-3-0|=3$、$QH=|3-0|=3$ です。`);
 }
 const z=({4:-3,5:1,6:5,7:-2,8:4} as Record<number,number>)[n]??3;
 return dist?q(m`$A(1,2,3),B(${n+1},4,5)$ の距離を求めなさい。`,m`$AB=${root(n*n+8)}$。`,"三方向それぞれの差を二乗して足します。",m`$\overrightarrow{AB}=(${n},2,2)$ より $AB=\sqrt{${n}^2+2^2+2^2}=${root(n*n+8)}$。`):
 q(m`点 $P(${x},${y},${z})$ から $xy$ 平面へ垂線を下ろした足 $H$ と、距離 $PH$ を求めなさい。`,m`$H(${x},${y},0)$、$PH=${Math.abs(z)}$。`,m`垂線に沿って変わるのはどの座標ですか。距離は座標の差の絶対値です。`,m`$xy$ 平面は $z=0$。$x,y$ は変わらないので $H(${x},${y},0)$。$PH=|${z}-0|=${Math.abs(z)}$ です。`);
}
function operation(n:number,dot=false){
 return dot?q(m`$\vec a=(${n},1,-2),\vec b=(2,-${n},3)$ の内積を求めなさい。`,m`$${n-6}$。`,"三組の成分の積を足します。",m`$\vec a\cdot\vec b=${n}\cdot2+1\cdot(-${n})+(-2)\cdot3=${n-6}$。`):
 q(m`$\vec a=(${n},1,-2),\vec b=(1,-1,3)$ のとき、$2\vec a-\vec b$ を求めなさい。`,m`$(${2*n-1},3,-7)$。`,"三成分とも、二倍してから対応する成分を引きます。",m`$(2\cdot${n}-1,2\cdot1-(-1),2\cdot(-2)-3)=(${2*n-1},3,-7)$。`);
}
function point(n:number,centroid=false){
 return centroid?q(m`三角形の頂点が $A(0,0,3)$、$B(${3*n},0,0)$、$C(0,6,0)$ のとき、重心を求めなさい。`,m`$G(${n},2,1)$。`,"平面の場合と同じく、三頂点の各座標を平均します。",m`$G\left(\frac{0+${3*n}+0}3,\frac{0+0+6}3,\frac{3+0+0}3\right)=G(${n},2,1)$。`):
 q(m`$A(0,1,2),B(${3*n},4,5)$ を $1:2$ に内分する点を求めなさい。`,m`$P(${n},2,3)$。`,"点 $A$から全体の三分の一だけ進みます。",m`$\overrightarrow{OP}=\frac{2(0,1,2)+(${3*n},4,5)}3=(${n},2,3)$。`);
}
function represent(n:number,plane=false){
 if(plane){
  const h=n===3?2:n,dz=[2,4,7].includes(n)?1:0;
  return q(m`$A(0,0,${h})$、$B(1,0,${h+dz})$、$C(0,1,${h})$ を通る平面上の点を、二つの実数で表しなさい。`,
   m`$(x,y,z)=(0,0,${h})+s(1,0,${dz})+t(0,1,0)$、$s,t\in\mathbb R$。すなわち $z=${h}${dz?"+x":""}$ です。`,
   m`点 $A$ から $B$ と $C$ に向かう二つの移動を調べます。`,
   m`$\overrightarrow{AB}=(1,0,${dz})$、$\overrightarrow{AC}=(0,1,0)$ は平行ではありません。`+
   (dz?m`前者を $s$ 倍すると、$x$ と $z$ がともに $s$ だけ増えます。`:m`$s=x,t=y$ とすれば、どの $(x,y,${h})$ にも届きます。`));
 }
 return q(m`$A(1,0,${n}),B(2,1,${n+2})$ を通る直線を、実数 $t$ で表しなさい。`,m`$(x,y,z)=(1,0,${n})+t(1,1,2)$、$t\in\mathbb R$。`,"まず二点の差から進む方向を求めます。",m`$\overrightarrow{AB}=(1,1,2)$。各座標では $x=1+t,y=t,z=${n}+2t$ です。`);
}
function normal(n:number,sphere=false){
 return sphere?q(m`中心 $C(1,-2,${n})$、半径 $${n}$ の球面の方程式を求めなさい。`,m`$(x-1)^2+(y+2)^2+(z-${n})^2=${n*n}$。`,"中心からの距離が半径に等しい点の集まりです。",m`球面上の点 $P(x,y,z)$ は $CP=${n}$ を満たします。どちらも $0$ 以上なので、二乗して $CP^2={(x-1)^2}+{(y+2)^2}+{(z-${n})^2}=${n*n}$。球の内部では $CP<${n}$ です。`):
 q(m`点 $A(1,0,${n})$ を通り、$\vec n=(1,2,1)$ に垂直な平面の方程式を求めなさい。`,m`$x+2y+z=${n+1}$。`,m`平面上の点への移動と、法線の内積を $0$ にします。`,m`$P(x,y,z)$ とすると $(1,2,1)\cdot(x-1,y,z-${n})=0$。したがって $x-1+2y+z-${n}=0$。点 $A$ もこの式を満たします。$P\ne A$ なら $\overrightarrow{AP}$ は法線に垂直です。`);
}
export const spaceBanks=[
 C(chapter,"space-coordinates","空間座標と距離","横・奥行き・高さの三つの数で位置を表します。",[m`互いに垂直な三本の軸を $x,y,z$ 軸とし、点の位置を $(x,y,z)$ と表します。$xy$ 平面では $z=0$ です。`,m`三方向の座標差の二乗和を $S={(x_2-x_1)^2}+{(y_2-y_1)^2}+{(z_2-z_1)^2}$ とすると、二点間の距離は $\sqrt S$ です。平面内の距離と高さの差に三平方の定理を使います。`],m`空間の対角線は、床面内の移動と高さを二辺とする直角三角形の斜辺です。`,[
  {...calculationSkill("projection","平面への垂線",m`残す二成分と $0$ にする成分を分けます。`,nums.map(n=>coordinate(n))),
   example:{title:"どの座標を 0 にする？",prompt:m`$P(2,-4,3)$ から $xz$ 平面に下ろした垂線の足 $H$ と、距離 $PH$ を求めなさい。`,steps:[
     {title:"",text:m`$xz$ 平面は $y=0$。垂線は $y$ 軸に平行なので、$x,z$ は変わりません。$H(2,0,3)$ までの距離は $y$ の差の絶対値です。`,tex:m`PH=|0-(-4)|=4`,drawing:{kind:"space-steps",task:{mode:"project"}}},
   ]}},
  {...calculationSkill("distance","二点の距離","三方向の差を二乗します。",nums.map(n=>coordinate(n,true))),
   example:{title:"二つの直角三角形",prompt:m`$A(-1,2,-4),B(2,6,3)$ の距離を求めなさい。`,steps:[
     {title:"",text:m`$B$ の真下で $A$ と同じ高さの点を $H(2,6,-4)$ とします。$x,y$ の差 $3,4$ から、水平な距離が分かります。`,tex:m`AH=\sqrt{3^2+4^2}=5`},
     {title:"",text:m`高さの差は $HB=3-(-4)=7$。$AH$ は水平で $HB$ は鉛直なので、もう一度三平方の定理を使えます。`,tex:m`AB=\sqrt{5^2+7^2}=\sqrt{74}`,drawing:{kind:"space-steps",task:{mode:"distance"}}},
   ]}}
 ],sec[0]),
 C(chapter,"space-dot","空間ベクトルの演算と内積","平面の計算を、三つ目の成分まで広げます。",[m`空間でも成分ごとに加減・実数倍を行います。$(a_1,a_2,a_3)\cdot(b_1,b_2,b_3)=a_1b_1+a_2b_2+a_3b_3$。`,m`なす角も、$\vec0$ でないベクトルについて $\cos\theta=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$。見取り図で直角に見えても、内積で確かめます。`],m`空間の内積でも、同じ軸の成分どうしを掛けます。三方向の積を足すと一つの数になります。`,[
  {...calculationSkill("operation","三成分の加減","同じ位置の成分を対応させます。",nums.map(n=>operation(n))),
   example:{title:"同じ列で引く",steps:[
     {title:"",text:m`$2\vec a=(6,2,-4)$ の各成分から、同じ位置の $\vec b$ の成分を引きます。真ん中は $2-(-1)=3$ です。`,tex:m`2\vec a-\vec b=(5,3,-7)`,drawing:{kind:"space-steps",task:{mode:"difference"}}},
   ]}},
  {...calculationSkill("dot","三成分の内積","三つの積の和を計算します。",nums.map(n=>operation(n,true))),
   example:{title:"三つの積を足す",steps:[
     {title:"",text:m`同じ列の成分を掛け、三つの積を足します。最初の $6$ と最後の $-6$ が打ち消し合います。`,tex:m`\vec a\cdot\vec b=6+(-3)+(-6)=-3`,drawing:{kind:"space-steps",task:{mode:"dot"}}},
   ]}},
  {...spaceAngle,
   example:{title:"内積の符号と角度",prompt:m`$\vec a=(1,2,2),\vec b=(-1,0,-1)$ のなす角 $\theta$ を求めなさい。`,steps:[
     {title:"",text:m`内積は $1\cdot(-1)+2\cdot0+2\cdot(-1)=-3$。負なので、なす角は $90^\circ$ より大きいと分かります。`,tex:m`|\vec a|=3,\quad |\vec b|=\sqrt2`},
     {title:"",text:m`内積を長さの積で割ると、$0^\circ\leqq\theta\leqq180^\circ$ より $\theta=135^\circ$。図は二本を含む平面を正面から見ています。`,tex:m`\cos\theta=\frac{-3}{3\sqrt2}=-\frac{1}{\sqrt2}`,drawing:{kind:"space-steps",task:{mode:"angle"}}},
   ]}}
 ],sec[0]),
 C(chapter,"space-division","空間の分点と重心","位置ベクトルの式を、三つの座標に適用します。",[m`$AP:PB=m:n$、$m,n>0$ とすると、内分点 $\vec p=\frac{n\vec a+m\vec b}{m+n}$、三角形の重心 $\vec g=\frac{\vec a+\vec b+\vec c}3$ は空間でも成り立ちます。`,m`三次元でも三角形の頂点は三つです。座標の個数と、平均する点の個数を混同しません。`],m`内分点まで進む割合は三方向とも同じです。例えば中点なら、各座標で差の半分だけ進みます。`,[
  {...calculationSkill("division","内分点を求める","比と係数の対応を確かめます。",nums.map(n=>point(n))),
   example:{title:"三方向とも同じ割合で進む",prompt:m`$A(-1,2,4), B(5,5,1)$ を $2:1$ に内分する点 $P$ を求めなさい。`,steps:[
     {title:"",text:m`$A$ から $B$ への移動は $(6,3,-3)$。$2:1$ なら全体の $\frac23$ 進むので、$A$ に $(4,2,-2)$ を足します。`,tex:m`P(3,4,2)`,drawing:{kind:"space-steps",task:{mode:"divide"}}},
   ]}},
  {...calculationSkill("centroid","三角形の重心","三つの頂点の平均です。",nums.map(n=>point(n,true))),
   example:{title:"中線のどこが重心？",prompt:m`$A(0,3,6)$、$B(6,0,0)$、$C(-3,3,0)$ を頂点とする三角形の重心 $G$ を求めなさい。`,steps:[
     {title:"",text:m`$BC$ の中点を $M$ とします。三頂点を平均するとき、$M$ は $B,C$ の二点分。$G$ は $A$ から $M$ へ $\frac23$ 進んだ点です。`,tex:m`AG:GM=2:1`,drawing:{kind:"space-steps",task:{mode:"median"}}},
     {title:"",text:m`三頂点の座標を足すと $(3,6,6)$。各成分を頂点の数 $3$ で割ります。`,tex:m`G(1,2,2)`},
   ]}}
 ],sec[1]),
 C(chapter,"space-line-plane","空間の直線と平面","直線は一方向、平面は平行でない二方向で表します。",[m`直線は $\vec p=\vec a+t\vec u$、$\vec u\ne\vec0$。平面は $\vec p=\vec a+s\vec u+t\vec v$ で、$\vec u,\vec v$ がともに $\vec0$ でなく、平行でないことが必要です。`,m`平行な二方向では、動ける場所が一本の直線にとどまります。点が図形上にあるかは、同じ実数の値で全成分の式が成り立つか調べます。`],m`一点から一方向へ動くと直線、平行でない二方向へ独立に動くと平面を表せます。`,[
  {...S("line","直線を表す","二点の差を方向に使います。",nums.map(n=>represent(n))),
   example:{title:"一つの方向に進む",prompt:m`$A(0,0,1),B(1,0,2)$ を通る直線上の点 $P(x,y,z)$ を実数 $t$ で表しなさい。`,steps:[
     {title:"",text:m`$A$ から $\overrightarrow{AB}=(1,0,1)$ の $t$ 倍進みます。$x$ と $z$ は同じだけ変わり、$y$ は $0$ のままです。`,tex:m`(x,y,z)=(t,0,1+t),\quad t\in\mathbb R`,drawing:{kind:"space-steps",task:{mode:"line"}}},
   ]}},
  {...S("plane","平面を表す","平行でない二つの移動を使います。",nums.map(n=>represent(n,true))),
   example:{title:"もう一つの方向を加える",prompt:m`$A(0,0,1),B(1,0,2),C(0,1,2)$ を通る平面を二つの実数 $s,t$ で表しなさい。`,steps:[
     {title:"",text:m`$\overrightarrow{AB}=(1,0,1)$ と $\overrightarrow{AC}=(0,1,1)$ は平行でないので、平面上の点 $P$ へ二方向の移動を組み合わせて進めます。`,tex:m`\overrightarrow{AP}=s\overrightarrow{AB}+t\overrightarrow{AC}`,drawing:{kind:"space-steps",task:{mode:"plane"}}},
     {title:"",text:m`$x=s,\ y=t$ で、$z$ には両方の移動が加わります。$s,t$ はそれぞれ実数全体を動きます。`,tex:m`(x,y,z)=(s,t,1+s+t)`},
   ]}},
  {...planeMembership,
   example:{title:"同じ値で三成分がそろうか",prompt:m`実数 $s,t$ で表す平面 $(x,y,z)=(s,t,1+s+t)$ に点 $P(2,1,4)$ はありますか。理由も答えなさい。`,steps:[
     {title:"",text:m`始点は $A(0,0,1)$。$x,y$ から $s=2,t=1$。高さも一致し、$P$ は平面上にあります。`,tex:m`z=1+2+1=4`,drawing:{kind:"space-steps",task:{mode:"member"}}},
   ]}}
 ],sec[1]),
 C(chapter,"space-normal-sphere","平面の法線と球面","垂直という条件と、距離が一定という条件を式にします。",[m`平面に垂直な $\vec0$ でないベクトルを法線ベクトルといいます。$\vec n\cdot(\vec p-\vec a)=0$ は、点 $A$ を通り $\vec n$ に垂直な平面です。`,m`球面は中心から一定の距離にある点の集まりです。距離を二乗した式は、平面の一次式とは異なる形になります。`],m`法線に垂直な移動を集めると平面、中心から一定の距離にある点を集めると球面になります。`,[
  {...S("normal","法線から平面へ",m`法線と移動の内積を $0$ にします。`,nums.map(n=>normal(n))),
   example:{title:"法線と平面上の移動",prompt:m`点 $A(-1,0,2)$ を通り、$\vec n=(1,2,-2)$ に垂直な平面の方程式を求めなさい。`,steps:[
     {title:"",text:m`平面上の点 $P(x,y,z)$ へ動いても、法線方向には進みません。$P=A$ のときも移動は $\vec0$ で、内積は $0$ です。`,tex:m`\vec n\cdot\overrightarrow{AP}=0`,drawing:{kind:"space-steps",task:{mode:"normal"}}},
     {title:"",text:m`$A$ からの移動は $(x+1,y,z-2)$。法線の成分と組にして内積を作ります。`,tex:m`(x+1)+2y-2(z-2)=0`},
     {title:"",text:m`定数は $1+4=5$。右辺に移します。`,tex:m`x+2y-2z=-5`},
   ]}},
  {...S("sphere","中心と半径から球面へ","距離を式にして二乗します。",nums.map(n=>normal(n,true))),
   example:{title:"球面で変わらないもの",prompt:m`中心 $C(-1,0,2)$、半径 $4$ の球面の方程式を求めなさい。`,steps:[
     {title:"",text:m`球面上で $P(x,y,z)$ を動かすと、$\overrightarrow{CP}$ の向きは変わっても長さは同じです。`,tex:m`CP=4`,drawing:{kind:"space-steps",task:{mode:"sphere"}}},
     {title:"",text:m`中心からの移動は $(x+1,y,z-2)$。各成分の二乗の和が $CP^2$ です。`,tex:m`(x+1)^2+y^2+(z-2)^2=16`},
   ]}}
 ],sec[1])
];
export const spaceChapter=finish(chapter,"space",spaceBanks,sec,{
 family:"projection",
 otherSections:{
  "mc-space-division-division":[
   q(m`$A(0,1,2),B(6,4,5)$ のとき、$P(2,2,4)$ は $AB$ を $1:2$ に内分する点ですか。理由も答えなさい。`,
    m`違います。内分点は $(2,2,3)$ で、$z$ 座標が合いません。`,
    "三方向とも同じ割合で進んでいるかを確かめます。",
    m`$\overrightarrow{AB}=(6,3,3)$ の $\frac13$ は $(2,1,1)$。これを $A$ の座標に足します。`),
   q(m`$A(0,1,2),B(6,4,5)$ のとき、$P(4,3,4)$ は $AB$ を $2:1$ に内分する点ですか。理由も答えなさい。`,
    m`内分します。$\overrightarrow{AP}=\frac23\overrightarrow{AB}$ です。`,
    m`$A$ から $P$ への移動を、$A$ から $B$ への移動と比べます。`,
    m`$\overrightarrow{AP}=(4,2,2)$、$\overrightarrow{AB}=(6,3,3)$。三成分とも同じ割合です。`)
  ]
 },
 review:q(m`点 $P$ は $xy$ 平面より下にあり、平面からの距離は $5$ です。垂線の足が $H(-1,4,0)$ のとき、$P$ の座標を求めなさい。`,
  m`$P(-1,4,-5)$。`,
  m`垂線に沿って変わる座標と、平面のどちら側にあるかを確かめます。`,
  m`$x=-1,y=4$ は変わりません。$|z|=5$ で平面より下にあるので、$z<0$ の候補を選びます。`),
 practice:q(m`点 $P$ から $xy$ 平面に下ろした垂線の足は $H(2,-1,0)$、距離は $PH=3$ です。点 $P$ の座標をすべて求めなさい。`,
  m`$(2,-1,3)$ と $(2,-1,-3)$。`,
  m`垂線に沿って動くと、変わるのはどの座標ですか。距離を絶対値で表します。`,
  m`$P(2,-1,z)$ とおくと $PH=|z|=3$。平面の上にも下にも距離が $3$ の点があります。`)
});
