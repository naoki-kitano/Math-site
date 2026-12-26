import {hypotenuseQuestion,legQuestion,squareRemainder} from "./right-triangle-questions";
import {J,S,m,q,ns,finish,illustrated,explained,solved,questionSet} from "./junior-authoring";
const chapter="図形の基礎",sec=["角と図形の関係","長さと面積"];
function angle(n:number,triangle=false){
 const first=30+n,other=triangle?60:0;
 const result=180-first-other;
 return solved(
  triangle?m`三角形の二つの内角が $${first}^\circ,60^\circ$ です。残りの内角を求めなさい。`
   :m`平角を二つに分けた角の一方が $${first}^\circ$ です。もう一方を求めなさい。`,
  m`$${result}^\circ$。`,
  triangle?"三つの内角の和から、二つの角を引きます。":"二つの角を合わせると平角です。",
  triangle?m`三角形の内角の和は $180^\circ$ なので、$180^\circ-${first}^\circ-60^\circ=${result}^\circ$。`
   :m`二つの角で平角になるので、$180^\circ-${first}^\circ=${result}^\circ$。`,
 );
}
function correspondingSides(n:number,order:string,reverse:boolean){
 const [u,v,w]=order;
 const first=u+v,second=v+w;
 // A side can be named from either endpoint. Ask for both lengths in
 // a different order on some checks so the vertex order really matters.
 const left=reverse?w+v:first,right=reverse?v+u:second;
 return solved(
  m`$\triangle ABC\equiv\triangle ${order}$ で $AB=${n+2},BC=${n+3}$ です。$${left},${right}$ を求めなさい。`,
  m`$${left}=${n+(reverse?3:2)},${right}=${n+(reverse?2:3)}$。`,
  m`合同を表す二つの三角形で、同じ位置に書かれた頂点を対応させます。`,
  m`$A\leftrightarrow ${u},B\leftrightarrow ${v},C\leftrightarrow ${w}$。両端が対応する辺を結び付けると、`+
   (reverse?m`$${left}=BC=${n+3}$、$${right}=AB=${n+2}$。`:m`$${left}=AB=${n+2}$、$${right}=BC=${n+3}$。`),
 );
}
const sidePairs=ns.map((n,i)=>correspondingSides(n,["DEF","EDF","FDE","DFE","EFD","FED","DEF","EFD"][i],[2,4,6].includes(i)));
function includedAngle(){
 return solved(
  m`$AB=DE=5,AC=DF=6,\angle BAC=\angle EDF=60^\circ$ です。$\triangle ABC$ と $\triangle DEF$ の合同を示す条件を答えなさい。`,
  "二組の辺とその間の角がそれぞれ等しいので合同です。",
  "等しい角が、等しいと分かっている二辺の間にあるかを確認します。",
  m`等しい二組の辺は $AB,DE$ と $AC,DF$。等しい角も $A$ と $D$ でその二辺に挟まれています。よって二組の辺とその間の角がそれぞれ等しいので合同です。`,
 );
}
const similar=(n:number,area=false)=>q(area?m`相似比が $1:3$ の二図形で、小さい方の面積が $${n}$ です。大きい方の面積を求めなさい。`:m`相似な三角形で、小さい方の辺 $2$ に大きい方の辺 $6$ が対応します。小さい方の別の辺 $${n+2}$ に対応する長さを求めなさい。`,m`$${area?9*n:3*(n+2)}$。`,area?"縦も横も同じ倍率で伸びます。":"対応する長さの倍率を求めます。",area?m`長さは $3$ 倍、面積は $3^2=9$ 倍。$${n}\cdot9=${9*n}$。`:m`倍率は $\frac62=3$。対応する辺は $${n+2}\cdot3=${3*(n+2)}$。`);
function circle(inscribed:number,reverse=false){
 const central=2*inscribed;
 return solved(
  reverse?m`ある弧に対する円周角が $${inscribed}^\circ$ です。その弧に対する中心角を求めなさい。`
   :m`一つの弧に対する中心角が $${central}^\circ$ です。同じ弧に対する円周角を求めなさい。`,
  m`$${reverse?central:inscribed}^\circ$。`,
  "角が見込む弧が同じであることを確かめます。",
  reverse?m`同じ弧の中心角は円周角の2倍なので、$${inscribed}^\circ\times2=${central}^\circ$。`
   :m`同じ弧の円周角は中心角の半分なので、$${central}^\circ\div2=${inscribed}^\circ$。`,
 );
}
function pythagoras(u:number,v:number,leg=false){
 const square=leg?u*u-v*v:u*u+v*v;
 const root=Math.sqrt(square);
 const answer=Number.isInteger(root)?String(root):m`\sqrt{${square}}`;
 const side=leg?"b":"c";
 return solved(
  leg?legQuestion(u,v):hypotenuseQuestion(u,v),m`$${answer}$。`,
  leg?"斜辺の二乗は、ほかの二辺の二乗の和です。どの面積を引きますか。":"直角の向かいが斜辺です。どの二辺の二乗を足しますか。",
  m`${leg?"求める辺":"斜辺"}の長さを $${side}$ とすると、$${side}^2=${u}^2${leg?"-":"+"}${v}^2=${square}$。長さは正なので $${side}=${answer}$。`,
 );
}
const hypotenuses=[[9,12],[2,3],[6,8],[4,5],[12,16],[7,24],[5,6],[20,21]].map(([a,b])=>pythagoras(a,b));
const legs=[[26,10],[25,15],[6,5],[30,24],[9,8],[8,7],[9,4],[34,16]].map(([c,a])=>pythagoras(c,a,true));
function parallelAngles(degrees:number){
 const other=180-degrees;
 const matched=degrees<90?"x":"y";
 const remaining=degrees<90?"y":"x";
 return illustrated(explained(
  m`図の二本の横線は平行です。$${degrees}^\circ$ の角と同位角になるのは $x,y$ のどちらですか。両方の大きさも求めなさい。`,
  "上の交点の角を、向きを変えずに下の交点へ移します。",
  m`二つの交点で同じ位置にあるのは $${matched}$ です。平行線の同位角なので $${matched}=${degrees}^\circ$。隣の角とは合わせて平角なので $${remaining}=180^\circ-${degrees}^\circ=${other}^\circ$ です。`,
 ),{kind:"parallel",angle:degrees});
}
function matchingCondition(n:number,bySides:boolean){
 return bySides?explained(
  m`$\triangle ABC$ と $\triangle DEF$ で、$AB=DE=${n}$、$BC=EF=${n+1}$、$CA=FD=${n+2}$ です。どの合同条件が使えますか。`,
  "六つの辺を、等しい辺どうしで組にします。",
  m`$AB$ と $DE$、$BC$ と $EF$、$CA$ と $FD$ が対応するので、三組の辺がそれぞれ等しいという条件が使えます。`,
 ):explained(
  m`$\triangle ABC$ と $\triangle DEF$ で、$AB=DE=${n}$、$\angle A=\angle D=55^\circ$、$\angle B=\angle E=70^\circ$ です。どの合同条件が使えますか。`,
  "等しい角が、どの辺の両端にあるかを見ます。",
  m`$AB$ と $DE$ が等しく、その両端にある角も対応します。一組の辺とその両端の角がそれぞれ等しいという条件が使えます。`,
 );
}
function smallerArea(k:number,area:number){
 return explained(
  m`相似な二つの図形の長さの比は、小さい方から $1:${k}$ です。大きい方の面積が $${area*k*k}\,\mathrm{cm}^2$ のとき、小さい方の面積を求めなさい。`,
  "大きい方から小さい方へ、縦と横の長さはそれぞれ何倍になりますか。",
  m`長さが $\frac1{${k}}$ 倍なので、面積はその二乗の $\frac1{${k*k}}$ 倍です。$${area*k*k}\div${k*k}=${area}$ より $${area}\,\mathrm{cm}^2$ です。`,
 );
}
function arcEnds(degrees:number,side:"left"|"right"){
 const choices=side==="left"?m`$\angle APC$ と $\angle APB$`:m`$\angle APB$ と $\angle BPC$`;
 return illustrated(explained(
  m`中心角 $\angle AOB=${degrees}^\circ$ と同じ弧を見込むのは、${choices} のどちらですか。その角の大きさも求めなさい。`,
  "中心角の両辺が、円周のどの点で終わるかを見ます。",
  m`弧の両端 $A,B$ を $P$ と結ぶと $\angle APB$ です。同じ弧の中心角の半分なので、$\angle APB=${degrees}^\circ\div2=${degrees/2}^\circ$。`,
 ),{kind:"circle",angle:degrees,side});
}
function chooseHeight(base:number,height:number,slant:number){
 return illustrated(explained(
  m`図の長さの単位は $\mathrm{cm}$ です。長さ $${base}$ の辺を底辺にして、三角形の高さと面積を求めなさい。`,
  "底辺と直角に交わるのは、どの線分でしょう。",
  m`底辺に垂直なのは破線なので、高さは $${height}\,\mathrm{cm}$ です。面積は $\frac{${base}\cdot${height}}2=${base*height/2}$ より $${base*height/2}\,\mathrm{cm}^2$ です。`,
 ),{kind:"altitude",base,height,slant});
}
function proofCheck(){
 const corner=m`四辺が等しくても、角が直角とは限りません。$\alpha,\beta$ は直角三角形の二つの鋭角なので、$\alpha+\beta=90^\circ$。間の角は $180^\circ-(\alpha+\beta)=90^\circ$ です。`;
 const comparison=m`四隅とも直角なので、左の余白は一辺 $c$ の正方形です。同じ枠から同じ4枚を除くので、左右の余白の面積は等しく、$c^2=a^2+b^2$ です。`;
 return illustrated({
  ...explained(
    m`同じ枠で合同な直角三角形4枚を並べ替えます。「左の余白は四辺が $c$ だから正方形」という説明を補い、余白の面積を比べて三平方の定理を示しなさい。`,
    m`左の図で、$\alpha$ と $\beta$ とその間の角の和は何度ですか。`,
    corner+comparison,
  ),
  answerInWorking:true,
  steps:[{title:"間の角を求める",text:corner},{title:"余白の面積を比べる",text:comparison}],
 },{kind:"square-gap"});
}
const areaProof = S("area-proof", "余白の面積を比べる", "余白の面積は、外枠の面積から中に置いた図形の面積を引いたものです。", [
  explained(
    "同じ4枚の三角形を、重ならないように枠の中に置きます。別の枠に置き直しても、余白の面積は必ず等しいでしょうか。",
    "三角形をそのままにして、枠だけ広げたらどうなるでしょう。",
    "枠が広くなれば余白も増えます。引く4枚の面積が同じなので、余白が等しくなるのは外枠の面積も等しいときです。",
  ),
  illustrated(explained(squareRemainder.prompt,squareRemainder.hint,squareRemainder.answer),{kind:"square-areas"}),
  explained(
    m`直角を挟む辺が $2,5$、斜辺が $c$ の合同な三角形4枚を、一辺 $7$ の正方形に重ならないように並べます。余白は一辺 $c$ の正方形です。外枠と三角形の面積から $c^2$ を求めなさい。`,
    "三角形1枚の面積を求め、外枠から4枚分を引きます。",
    m`三角形1枚の面積は $\dfrac{2\cdot5}{2}=5$。余白の面積は $c^2=7^2-4\cdot5=29$ です。`,
  ),
  explained(
    m`直角を挟む辺が $p,q$、斜辺が $r$ の合同な三角形4枚を、一辺 $p+q$ の正方形に重ならないように並べました。中央に残るのは一辺 $r$ の正方形です。余白の面積を引き算で表し、$r^2$ を $p,q$ で表しなさい。`,
    m`一辺 $p+q$ の正方形から、面積 $\dfrac{pq}{2}$ の三角形を4枚分引きます。`,
    m`外枠は $(p+q)^2$、4枚分は $4\cdot\dfrac{pq}{2}=2pq$。余白は $r^2=(p+q)^2-2pq$ なので、展開すると $r^2=p^2+q^2$ です。`,
  ),
  proofCheck(),
]);
function measure(n:number,volume=false){
 return volume?solved(
  m`底面積が $${3*n}\,\mathrm{cm}^2$、高さが $4\,\mathrm{cm}$ の角錐の体積を求めなさい。`,
  m`$${4*n}\,\mathrm{cm}^3$。`,
  "同じ底面積と高さの角柱なら、体積はいくつですか。",
  m`角錐の体積は、底面積と高さが同じ角柱の体積の $\frac13$ です。よって $\frac13\cdot${3*n}\cdot4=${4*n}\,\mathrm{cm}^3$。`,
 ):solved(
  m`底辺が $${2*n}\,\mathrm{cm}$、その底辺への高さが $3\,\mathrm{cm}$ の三角形の面積を求めなさい。`,
  m`$${3*n}\,\mathrm{cm}^2$。`,
  "高さは底辺に垂直な長さです。",
  m`三角形の面積は、底辺と高さが同じ平行四辺形の面積の半分です。よって $\frac12\cdot${2*n}\cdot3=${3*n}\,\mathrm{cm}^2$。`,
 );
}
const straightAngles=questionSet(
 angle(3),angle(1),[angle(2),angle(4),parallelAngles(56),angle(6)],[parallelAngles(110),angle(8)],
);
const conditions=questionSet(
 includedAngle(),
 explained(
  m`$\triangle ABC$ と $\triangle PQR$ で $AB=PQ,BC=PR$ です。二組の辺とその間の角を使うには、どの角とどの角が等しければよいですか。`,
  "それぞれの三角形で、二辺が交わる頂点を探します。",
  m`$AB$ と $BC$ は $B$ で、$PQ$ と $PR$ は $P$ で交わります。間の角は $\angle ABC$ と $\angle QPR$ なので、$\angle ABC=\angle QPR$ が必要です。`,
 ),
 [
  explained(
   m`$AB=EF,BC=FD,\angle ABC=\angle EFD$ です。合同条件を挙げ、$\triangle ABC$ と $\triangle DEF$ の合同を対応順に式で表しなさい。`,
   "二組の辺が交わるのは、どの頂点とどの頂点ですか。",
   m`二辺の間の角は $B$ と $F$ の角です。二組の辺とその間の角がそれぞれ等しいので合同です。$AB$ と $EF$、$BC$ と $FD$ の順に両端を対応させると $\triangle ABC\equiv\triangle EFD$。`,
  ),
  matchingCondition(4,true),matchingCondition(5,false),
  explained(
   m`$\triangle ABC$ と $\triangle DEF$ で $AB=DE,AC=DF,\angle B=\angle E$ です。このまま「二組の辺とその間の角」の条件を使えますか。理由も答えなさい。`,
   "与えられた角は、等しいと分かった二辺に挟まれていますか。",
   m`使えません。$AB$ と $AC$ の間は $\angle A$、$DE$ と $DF$ の間は $\angle D$ です。$\angle B=\angle E$ からは、必要な $\angle A=\angle D$ が分かりません。`,
  ),
 ],
 [
  explained(
   m`$AB=QR=7,BC=RP=8,CA=PQ=9$ です。合同条件を挙げ、$\triangle ABC$ と $\triangle PQR$ の合同を対応順に式で表しなさい。`,
   m`$AB$ と $BC$ に共通する $B$ は、$QR$ と $RP$ のどの頂点に対応しますか。`,
   m`三組の辺がそれぞれ等しいので合同です。$AB$ と $BC$ の交点 $B$ は $QR$ と $RP$ の交点 $R$ に対応します。$A$ は $Q$、$C$ は $P$ に対応するので、$\triangle ABC\equiv\triangle QRP$。`,
  ),
  explained(
   m`$\triangle ABC$ と $\triangle DEF$ で $AC=DF,\angle A=\angle D=50^\circ,\angle B=\angle E=70^\circ$ です。$AC,DF$ のもう一端の角を求め、使える合同条件を答えなさい。`,
   "三角形の内角の和から、残りの角を求めます。",
   m`内角の和から $\angle C=\angle F=180^\circ-50^\circ-70^\circ=60^\circ$。$AC$ と $DF$ が等しく、両端の角も対応するので、一組の辺とその両端の角がそれぞれ等しいという条件が使えます。`,
  ),
 ],
);
const similarAreas=questionSet(
 similar(3,true),similar(1,true),[similar(2,true),similar(4,true),smallerArea(2,9),similar(6,true)],
 [smallerArea(3,6),similar(8,true)],
);
const inscribedAngles=questionSet(
 circle(40),circle(21),[circle(22),circle(24),arcEnds(104,"left"),circle(26)],[arcEnds(96,"right"),circle(28)],
);
const triangleAreas=questionSet(
 measure(3),measure(1),[measure(2),measure(4),chooseHeight(7,3,5),measure(6)],[chooseHeight(10,4,5),measure(8)],
);
const cubeVolume=explained(
 m`一辺 $3\,\mathrm{cm}$ の立方体で、頂点 $O$ を通らない一つの面を底面とし、$O$ を頂点とする角錐の体積を求めなさい。`,
 m`$O$ を通らない面をすべて使うと、合同な角錐がいくつできますか。`,
 m`合同な角錐三つで立方体を埋められます。立方体の体積は $3^3=27$ なので、一つの体積は $27\div3=9$ より $9\,\mathrm{cm}^3$ です。`,
);
const congruenceBank=J(chapter,"congruence","合同と証明の読み方","対応する頂点をそろえ、どの辺と角が等しいかを確かめます。",["合同とは、移動してぴったり重ねられることです。三角形の合同条件は三辺、二辺とその間の角、一辺とその両端の角がそれぞれ等しいことです。","証明では、仮定から分かることを挙げ、合同条件を述べ、その後に対応する辺や角が等しいと結論します。証明したいことを初めから仮定にしません。"],"頂点の対応順を守って合同を書きます。",[
  {...S("correspond","対応を読む","頂点の順序をそろえます。",sidePairs),
   example:{steps:[
     {title:"",text:m`合同を表す順に $A$ と $D$、$B$ と $E$、$C$ と $F$ が対応します。両端が対応する辺は同じ長さです。`,tex:m`DE=AB=5,\quad EF=BC=6`,drawing:{kind:"congruent-triangles",task:{mode:"correspond"}}},
   ]}},
  {...S("condition","合同条件を選ぶ","分かっている辺と角の組数と位置を確かめます。",conditions),
   example:{prompt:m`$AB=DE=5,\ AC=DF=6$、$\angle BAC=\angle EDF=60^\circ$ です。$\triangle ABC$ と $\triangle DEF$ にどの合同条件を使えますか。`,steps:[
     {title:"",text:m`$AB$ と $AC$ が交わるのは $A$、$DE$ と $DF$ は $D$。等しいのは二組の辺とその間の角です。`,drawing:{kind:"congruent-triangles",task:{mode:"included"}}},
   ]}}
 ],sec[0]);
congruenceBank.lesson.supplements.push({
 id:"vertex-order",title:"合同の式で頂点を対応させる",
 text:m`$\triangle ABC\equiv\triangle QRP$ なら、同じ位置にある頂点どうしが対応します。`,
 tex:m`A\leftrightarrow Q,\quad B\leftrightarrow R,\quad C\leftrightarrow P`,
 check:m`$\triangle XYZ\equiv\triangle FDE$ のとき、$Z$ に対応する頂点は？`,
 answer:m`左の $Z$ は三番目なので、右の三番目の $E$ です。`,
});
export const geometryBanks=[
 J(chapter,"angles","角と平行線の基本","一直線に並ぶ角、平行線にできる角、三角形の内角を見分けます。",[m`一直線の角は $180^\circ$。対頂角は等しく、平行線では同位角・錯角が等しくなります。`,"三角形の頂点を通って対辺に平行な直線を引くと、錯角によって三つの内角を一直線上に並べられます。これが内角の和が平角になる理由です。"],"等しい理由と、足すと平角になる理由を区別します。",[
  {...S("straight","平角と同位角","平行線の同位角は等しく、一直線に並ぶ二つの角の和は平角です。",straightAngles),
   example:{title:"一直線に並ぶ角",prompt:m`一直線上に $A,B,C$ がこの順にあります。$\angle DBC=50^\circ$ のとき、$\angle ABD$ を求めなさい。`,steps:[
     {title:"",text:m`二つの角を合わせると平角なので、$180^\circ$ から分かっている角を引きます。`,tex:m`180^\circ-50^\circ=130^\circ`,drawing:{kind:"straight-angle",task:{side:"right",angle:50},workingTex:""}},
   ]}},
  {...S("triangle","三角形の内角","三つの角の和を使います。",ns.map(n=>angle(n,true))),
   example:{prompt:m`$\triangle ABC$ で $\angle A=50^\circ,\ \angle B=60^\circ$ です。$\angle C$ を求めなさい。`,steps:[
     {title:"",text:m`$C$ を通り $AB$ に平行な直線を引きます。錯角が等しいので、三つの内角が一直線に並びます。`,tex:m`180^\circ-50^\circ-60^\circ=70^\circ`,drawing:{kind:"corner",task:{a:50,b:60,cross:false}}},
   ]}}
 ],sec[0]),
 congruenceBank,
 J(chapter,"similarity","相似と長さ・面積の比","相似な図形では、対応する辺の倍率はどの組でも同じです。",["相似は形が同じで大きさが違ってもよい関係です。三角形は次のいずれかで相似と判断できます。①対応する三辺の比がすべて等しい。②対応する二辺の比が等しく、その間の角が等しい。③対応する二角がそれぞれ等しい。",m`相似な図形で、対応する長さが $k$ 倍（$k>0$）なら面積は $k^2$ 倍、体積は $k^3$ 倍。面積や体積を長さと同じ倍率にしてはいけません。`],"どの辺が対応しているかを先に書きます。",[
  {...S("length","対応する長さ","同じ倍率を掛けます。",ns.map(n=>similar(n))),
   example:{prompt:m`$\triangle ABC\sim\triangle DEF$ で、$AB=4,\ DE=6,\ BC=8$ です。$EF$ を求めなさい。`,steps:[
     {title:"",text:m`$AB$ から $DE$ への倍率は $\dfrac64=\dfrac32$ です。$BC$ にも同じ倍率を掛けます。`,tex:m`EF=8\times\dfrac32=12`,drawing:{kind:"figure-match",task:{mode:"scale",givenShort:true}}},
   ]}},
  {...S("area","面積の倍率","長さの倍率を二乗します。",similarAreas),
   example:{prompt:m`縦 $1$、横 $3$ の長方形を、縦も横も $3$ 倍に拡大します。拡大後の面積を求めなさい。`,steps:[
     {title:"",text:m`元の長方形が横に $3$ 枚、その列が $3$ 段できます。面積は $3\times3=9$ 倍です。`,tex:m`(1\times3)\times9=27`,drawing:{kind:"figure-match",task:{mode:"area"}}},
   ]}}
 ],sec[0]),
 J(chapter,"circle-angles","円周角と中心角","角の両辺を円周までたどり、どの弧を見込むかを確かめます。",["円周上を頂点とする円周角は、同じ弧に対する中心角の半分です。円の中心と頂点を結び、半径でできる二等辺三角形の角を使って説明できます。",m`同じ弧に対する円周角は等しく、半円に対する円周角は $90^\circ$。弧が違う二つの角を、見た目だけで等しいとしないようにします。`],"まず弧の両端を特定します。",[
  {...S("inscribed","円周角を求める","同じ弧の中心角を半分にします。",inscribedAngles),
   example:{prompt:m`$PA$ は中心 $O$ の円の直径、$B$ は円周上の点です。$\angle AOB=110^\circ$ のとき、$\angle APB$ を求めなさい。`,steps:[
     {title:"",text:m`$OP=OB$ より $\angle APB=\angle PBO$。内角の和と平角から同じ $\angle POB$ を引くと、この二角の和が $\angle AOB$ です。`,tex:m`\angle APB=110^\circ\div2=55^\circ`,drawing:{kind:"inscribed-angle",task:{mode:"inscribed",half:55},workingTex:""}},
   ]}},
  {...S("central","中心角を求める","同じ弧の円周角を二倍にします。",[23,30,35,44,18,62,36,70].map(n=>circle(n,true))),
   example:{prompt:m`$PA$ は中心 $O$ の円の直径、$B$ は円周上の点です。$\angle APB=23^\circ$ のとき、$\angle AOB$ を求めなさい。`,steps:[
     {title:"",text:m`半径 $OP$ と $OB$ が等しいので、$\angle PBO$ も $23^\circ$ です。外角は等しい二つの角の和です。`,tex:m`\angle AOB=23^\circ+23^\circ=46^\circ`,drawing:{kind:"inscribed-angle",task:{mode:"central",half:23},workingTex:""}},
   ]}}
 ],sec[0]),
 J(chapter,"pythagoras","三平方の定理","同じ4枚の直角三角形を使って、斜辺とほかの二辺を結ぶ式を導きます。",[m`直角を挟む辺を $a,b$、斜辺を $c$ とすると $a^2+b^2=c^2$。直角でない三角形にそのまま使うことはできません。`,m`逆に、三角形の最も長い辺を $c$ として $a^2+b^2=c^2$ なら、辺 $c$ の向かいの角は直角です。`],"斜辺の長さを求めるときは残りの二辺の二乗を足し、他の辺なら斜辺の二乗から引きます。長さなので正の平方根をとります。",[
  {...areaProof,example:{prompt:"同じ4枚の三角形を、重ならないように別の枠に並べ直します。余白の面積は必ず等しくなりますか。",steps:[
     {title:"",text:"いいえ。枠だけを広げると帯の分だけ余白が増えます。引く面積が同じなので、枠の面積も等しくする必要があります。",drawing:{kind:"pythagoras-use",task:{mode:"frame"}}},
   ]}},
  {...S("hypotenuse","斜辺を求める","二つの二乗を足します。",hypotenuses),
   example:{prompt:m`直角を挟む二辺が $5,\ 12$ の三角形で、斜辺の長さ $c$ を求めなさい。`,steps:[
     {title:"",text:m`直角の向かいが斜辺です。斜辺上の正方形の面積は、ほかの二つの和です。長さは正の値を取ります。`,tex:m`c^2=5^2+12^2=169,\quad c=13`,drawing:{kind:"pythagoras-use",task:{mode:"hypotenuse",a:5,b:12}}},
   ]}},
  {...S("leg","直角を挟む辺","斜辺の二乗から引きます。",legs),
   example:{prompt:m`直角三角形の斜辺が $17$、ほかの一辺が $8$ です。残りの辺の長さ $b$ を求めなさい。`,steps:[
     {title:"",text:m`斜辺に作った正方形の面積から $8^2$ を引きます。$b$ は長さなので正です。`,tex:m`b^2=17^2-8^2=225,\quad b=15`,drawing:{kind:"pythagoras-use",task:{mode:"leg",a:8,b:15}}},
   ]}}
 ],sec[1]),
 J(chapter,"area-volume","面積・体積と高さ","底辺や底面を決めると、高さを測る向きはそれに垂直です。",["三角形の面積は、底辺の長さと高さの積の半分です。",m`柱の体積は底面積と高さの積です。底面積と高さが同じなら、錐の体積は柱の $\frac13$ です。`],"三角形や角錐の高さは、頂点から底辺を含む直線や底面を含む平面に下ろした垂線の長さです。",[
  {...S("area","三角形の面積","底辺に対応する高さを使います。",triangleAreas),
   example:{title:"頂点を横に動かす",prompt:m`底辺 $6\,\mathrm{cm}$、高さ $3\,\mathrm{cm}$ の三角形で、底辺の向かいの頂点を底辺と平行に動かします。移動後の面積は？`,steps:[
     {title:"",text:m`底辺を延ばした先に垂線を下ろしても、高さは $3\,\mathrm{cm}$ のままです。`,tex:m`6\times3\div2=9\,\mathrm{cm}^2`,drawing:{kind:"height-change",task:{mode:"height"}}},
   ]}},
  {...S("volume","錐の体積",m`錐の体積は、底面積と高さが同じ柱の体積の $\frac13$ です。立方体から作れる角錐でこの割合を確かめます。`,[cubeVolume,...ns.slice(1).map(n=>measure(n,true))]),
   example:{title:"角錐を切り取る",prompt:m`一辺 $3\,\mathrm{cm}$ の立方体で、頂点 $O$ と、$O$ を通らない一つの面を結ぶ角錐を切り取ります。残りの体積を求めなさい。`,steps:[
     {title:"",text:m`合同な角錐三つで立方体ができます。残るのはそのうち二つです。`,tex:m`3^3\times\dfrac23=18\,\mathrm{cm}^3`,drawing:{kind:"height-change",task:{mode:"cut"}}},
   ]}}
 ],sec[1])
];
function matchingAngle(order:string,a:number,c:number){
 const [first,second]=order;
 return explained(
  m`$\triangle ABC\equiv\triangle ${order}$ で、$\angle A=${a}^\circ$、$\angle C=${c}^\circ$ です。辺 $AB$ に対応する辺と、$\angle ${second}$ の大きさを求めなさい。`,
  "合同を表す式で、同じ順番にある頂点を組にします。",
  m`$A$ は $${first}$、$B$ は $${second}$ に重なるので、$AB$ に対応するのは $${first}${second}$ です。三角形の内角の和から $\angle ${second}=\angle B=180^\circ-${a}^\circ-${c}^\circ=${180-a-c}^\circ$ です。`,
 );
}
const sameVolume=(height:number)=>explained(
 m`底面積が等しい角柱と角錐があります。高さ $${height}\,\mathrm{cm}$ の角柱と同じ体積にするには、角錐の高さを何 $\mathrm{cm}$ にしますか。`,
 "高さも同じにしたときの体積を比べます。",
 m`高さも同じなら、角錐の体積は角柱の $\frac13$ です。同じ体積にするには高さを $3$ 倍にするので、$${height}\times3=${3*height}$ より $${3*height}\,\mathrm{cm}$ です。`,
);
export const geometryChapter=finish(chapter,"geometry",geometryBanks,sec,[
 {lesson:"angles",skill:"triangle",
  example:{title:"対応する辺と角を読む",sample:matchingAngle("DEF",60,75),guided:matchingAngle("EFD",65,40)},
  practice:matchingAngle("FDE",55,65),review:matchingAngle("DFE",70,60)},
 {lesson:"area-volume",skill:"volume",practice:sameVolume(4),review:sameVolume(7)},
]);
