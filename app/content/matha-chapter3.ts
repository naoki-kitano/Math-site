import {mathAOpening} from "./matha-opening";
import {topic,chapterCheck,m,skill,range,q,solved,addRepairExample} from "./matha-authoring";
import type {Q} from "./matha-authoring";
import * as g from "./matha-geometry-questions";
const S=(id:string,title:string,why:string,qs:Q[])=>skill(id,title,why,qs[0],qs.slice(1));
const sections=["対応と比","三角形の性質","円の性質","短い証明"];
const T=(slug:string,title:string,description:string,intro:string[],rule:string,skills:ReturnType<typeof S>[],section:string)=>topic("平面図形の性質","ma-"+slug,title,description,intro,rule,skills,g.geoPrep,section);
const ratios=[[2,3],[3,5],[1,4],[3,4],[1,3],[2,5],[4,5],[1,2],[3,7]];
const triples=[[3,4,5],[5,3,4],[4,5,5],[5,12,13],[13,5,12],[7,7,7],[6,8,10],[8,5,8],[8,10,6]];
const angles=[50,40,60,80,100,120,70,110,130];
const bisectors=[[6,9,10],[4,6,8],[3,6,7],[5,7,8],[6,8,10],[5,10,12],[4,8,10],[6,9,12],[8,12,15]];
const ratios4=[[2,3,3,4],[1,2,3,1],[2,1,1,3],[1,3,2,1],[3,2,1,2],[2,5,3,2],[3,4,2,3],[1,4,3,2],[2,3,1,4]];
export const mathAGeometryTopics=[
 T("figure-angles","図の条件と角","与えられた角と、性質から求められる角を区別します。",[
 "図の大きさや傾きは、与えられた角度を保証しません。問題に書かれた条件と、それから性質を使って求めたことを分けて書き込みます。",
 m`三角形の一頂点を通って対辺と平行な線を引くと、錯角により三つの内角が一直線上に並びます。したがって内角の和は $180^\circ$ です。`,
 "二直線が交わるときは対頂角が等しくなります。同位角や錯角が等しいといえるのは、二直線が平行という条件があるときです。"
 ],"見た目ではなく、与条件と角の性質を根拠にします。",[
 {...S("triangle-angle","内角の和から求める","三角形の内角を三つそろえて考えます。",[[50,60],[35,70],[40,80],[45,45],[70,55],[25,90],[80,20],[60,65],[55,85]].map(([a,b])=>g.angle(a,b))),
  example:{title:"三つの内角を一直線に並べる",prompt:m`三角形 $ABC$ で $\angle A=54^\circ$、$\angle B=64^\circ$ です。$\angle C$ とその理由は？`,steps:[
    {title:"",text:m`$C$ を通る $AB$ の平行線を引くと、錯角が等しいので三つの内角が一直線に並びます。`,tex:m`\angle C=180^\circ-54^\circ-64^\circ=62^\circ`,drawing:{kind:"corner",task:{a:54,b:64,cross:false}}},
  ]}},
 {...S("crossing-angles","対頂角と隣の角を比べる","対頂角は等しく、隣り合う角の和は平角です。どちらが成り立つかを確かめます。",[
   g.crossing(50),g.crossing(40),g.anglePair(50,130),g.anglePair(90,90),g.crossing(100),
   g.anglePair(110,110),g.crossing(70),g.crossing(80),g.crossing(137)
  ]),
  example:{title:"向かい合う角と隣の角",prompt:m`$\angle ACB=62^\circ$ です。二辺を $C$ の先に延ばし、この角の対頂角と隣の角を理由とともに求めなさい。`,steps:[
    {title:"",text:m`半回転で二直線は元の直線に重なるので、対頂角も $62^\circ$ です。隣の角とは一直線の角を作ります。`,tex:m`180^\circ-62^\circ=118^\circ`,drawing:{kind:"corner",task:{a:54,b:64,cross:true}}},
  ]}},
 {...S("parallel-condition","平行の条件を確かめる","平行な二直線を一本の直線が横切ると、同位角は等しくなります。",range(9).map(i=>g.corresponding(40+i*5,[0,3,4,6,8].includes(i)))),
  example:{title:"同じ位置の角は等しいか",prompt:m`平行な二直線を一本の直線が横切ります。同位角の一方が $62^\circ$ のとき、もう一方の角 $x$ とその理由は？`,steps:[
    {title:"",text:m`上の交点を下の交点まで平行移動すると、平行な二直線が重なります。同位角は重なるので等しくなります。`,tex:m`x=62^\circ`,drawing:{kind:"figure-match",task:{mode:"parallel"}}},
  ]}}
 ],sections[0]),
 T("congruence-similarity","合同・相似と辺の対応","対応する頂点をそろえて、角や辺の比を調べます。",[
 m`$\triangle ABC\sim\triangle DEF$ は、$A$ と $D$、$B$ と $E$、$C$ と $F$ が対応するという意味です。辺の長さ順で勝手に対応を変えてはいけません。`,
 "合同条件は三辺、二辺とその間の角、一辺とその両端の角がそれぞれ等しいこと。相似条件は、対応する三組の辺の比がすべて等しいこと、対応する二組の辺の比が等しくその間の角も等しいこと、対応する二組の角がそれぞれ等しいことのいずれかです。",
 "二辺だけでは、その間の角を変えられます。「図が似ている」ではなく、どの条件がそろっているかを言葉と記号で示します。"
 ],"頂点の対応を先に決め、対応する辺どうしを比べます。",[
 {...S("correspondence","頂点の順序から辺を対応させる","同じ位置の文字どうしが対応します。",[[4,6,10],[3,5,6],[5,7,15],[4,7,8],[6,8,9],[3,4,9],[5,6,10],[4,5,6],[6,7,12]].map(([a,b,c])=>g.similar(a,b,c))),
  example:{title:"頂点の順から倍率を読む",prompt:m`$\triangle ABC\sim\triangle DEF$ で $AB=6,\, BC=10,\, EF=15$ です。辺の対応を示し、$DE=x$ を求めなさい。`,steps:[
    {title:"",text:m`$BC$ と $EF$ が対応するので倍率は $\frac{15}{10}$。$AB$ と $DE$ にも同じ倍率を使います。`,tex:m`\textcolor{#936114}{DE}=6\times\textcolor{#176c82}{\dfrac{15}{10}}=9`,drawing:{kind:"figure-match",task:{mode:"scale"}}},
  ]}},
 {...S("congruence-condition","合同条件の不足を調べる","二辺の長さだけでなく、それらの間の角まで決まるかを確認します。",[
    g.congruence(2,3,true),g.congruence(3,5,false),g.includedAngle(3,4,"BAC","PQR"),
    g.includedAngle(4,5,"ABC","QPR"),g.includedAngle(2,5,"ACB","PRQ"),g.missingAngle(),
    g.includedAngle(7,3,"ABC","PRQ"),g.includedAngle(3,7,"ACB","PQR"),g.includedAngle(6,8,"BAC","QPR")
  ]),
  example:{title:"二辺とその間の角",prompt:m`二つの三角形で、対応する二辺の長さがどちらも $2$ と $3$ です。その間の角も等しければ合同ですか。理由も答えなさい。`,steps:[
    {title:"",text:m`長さ $3$ の辺を重ねても、長さ $2$ の辺の先は動きます。間の角も合わせれば頂点が重なるので、合同です。`,drawing:{kind:"figure-match",task:{mode:"hinge"}}},
  ]}}
 ],sections[0]),
 T("parallel-ratios","平行線と線分の比","平行な線から相似な三角形を見つけ、辺の長さを求めます。",[
 m`三角形 $ABC$ の辺 $AB,AC$ の内部に、それぞれ $D,E$ を取ります。$DE\parallel BC$ なら、同位角と共通角から $\triangle ADE\sim\triangle ABC$。したがって $\frac{AD}{AB}=\frac{AE}{AC}$ です。`,
 m`$AD:DB=2:3$ なら、全体 $AB$ は比で $5$。対応する $AE:AC$ は $2:5$、部分どうしの $AE:EC$ は $2:3$ です。`,
 "$AD:DB$ と $AE:AC$ のように、部分どうしの比と部分・全体の比を等しいとしてはいけません。対応する量をそろえます。"
 ],"相似な三角形を選び、部分と全体の対応をそろえます。",[
 {...S("parallel-length","相似比から長さを求める","頂点から測る二辺を対応させます。",[[2,3,10],[3,2,15],[1,3,12],[2,5,14],[3,4,14],[1,4,15],[4,3,21],[2,1,12],[3,5,16]].map(([a,b,c])=>g.parallel(a,b,c))),
  example:{title:"小さい三角形から全体へ",prompt:m`$\triangle ABC$ で $D,E$ は辺 $AB,AC$ の内点。$DE\parallel BC$ で $AD=3,DB=2,AE=6$ なら $AC$ は？`,steps:[
    {title:"",text:m`平行線の同位角から $\triangle ADE\sim\triangle ABC$。$AD$ が $3$、$AB$ が $5$ なので、倍率は $\frac53$ です。`,tex:m`AC=6\times\dfrac53=10`,drawing:{kind:"parallel-cut",task:{mode:"length"}}},
  ]}},
 {...S("part-whole","部分の比と全体の比を区別する","平行があるときだけ、相似比をこの形で使います。",ratios.map(([a,b],i)=>
    i%3===2?g.movePoint(a,b,5+i,(i+1)/3+1):g.partRatio(a,b))),
  example:{title:"比が決まるための条件",prompt:m`$\triangle ABC$ の辺 $AB,AC$ の内点を $D,E$ とします。$AD=3,DB=2$ だけで $AE:EC$ は決まりますか。$DE\parallel BC$ なら？`,steps:[
    {title:"",text:m`決まりません。$D$ を固定しても、$E$ は $E'$ の位置にも動かせます。`,drawing:{kind:"parallel-cut",task:{mode:"free"}}},
    {title:"",text:m`平行なら相似で $AE:AC=3:5$。残りは二つ分なので $AE:EC=3:2$ です。`,drawing:{kind:"parallel-cut",task:{mode:"parts"}}},
  ]}}
 ],sections[0]),
 T("area-ratios","線分の比と面積比","高さが共通か、相似で変わるかを確かめて面積を比べます。",[
 m`三角形の面積は $\frac12\times\text{底辺}\times\text{高さ}$。高さが共通なら、面積の比は底辺の比と同じです。`,
 "高さは頂点から底辺を含む直線までの垂直な距離です。鈍角三角形で足が辺の外に出ても、同じ直線に対する高さは変わりません。",
 "相似な図形では高さも底辺と同じ倍率で変わります。長さの倍率を二回掛けるので、面積比は相似比の二乗になります。"
 ],"面積の式に戻り、共通する量と変わる量を分けます。",[
 {...S("common-height","共通の高さを使う","同じ直線への高さを使う二つの三角形を比べます。",ratios.map(([a,b])=>g.areaRatio(a,b))),
  example:{title:"高さが共通のとき",prompt:m`$\triangle ABC$ の辺 $BC$ を $BD:DC=4:7$ に分けます。$\triangle ABD$ と $\triangle ADC$ の面積比と理由は？`,steps:[
    {title:"",text:m`垂線の足 $H$ が $BD$ の延長上でも高さ $AH$ は共通です。面積比は底辺の比 $BD:DC=4:7$ です。`,drawing:{kind:"triangle-measure",task:{mode:"height",a:4,b:7}}},
  ]}},
 {...S("squared-ratio","長さの比を二回掛ける","相似なら底辺と高さが両方同じ比になります。",ratios.map(([a,b])=>g.areaRatio(a,b,true))),
  example:{title:"相似な三角形のとき",prompt:m`二つの相似な三角形で、対応する辺の比は $4:7$ です。面積比とその理由は？`,steps:[
    {title:"",text:m`底辺も高さも $4:7$ なので、面積比は $4^2:7^2=16:49$ です。`,drawing:{kind:"triangle-measure",task:{mode:"similar",a:4,b:7}}},
  ]}}
 ],sections[0]),
 T("triangle-sides-angles","三角形の成立と辺・角の大小","三辺で三角形ができるか、どの角が大きいかを調べます。",[
 "正の三つの長さで三角形をつくるには、短い二辺の和が最長辺より大きいことが必要十分です。等しいと一直線になり、三角形にはなりません。",
 "三角形では、長い辺の向かいの角ほど大きく、等しい辺の向かいの角は等しくなります。角の向かいの辺は、その角の頂点を含まない辺です。",
 m`大小の理由は二等辺三角形と外角で説明できます。例えば $AB>AC$ なら辺 $AB$ 上に $AD=AC$ となる $D$ を取ります。$\angle ACD=\angle ADC$ で、外角 $\angle ADC>\angle ABC$。さらに $\angle ACB>\angle ACD$ なので $\angle C>\angle B$ です。`
 ],"成立条件を確かめてから、辺と向かいの角を対応させます。",[
 {...S("triangle-existence","短い二辺の和を比べる","等号では三角形がつぶれることに注意します。",[[2,3,5],[3,4,8],[4,5,9],[3,6,8],[4,5,6],[3,5,7],[2,4,7],[5,6,8],[3,6,9]].map(([a,b,c])=>g.triangleExists(a,b,c))),
  example:{title:"短い二辺は届くか",prompt:m`長さ $9,15,16$ の三辺で三角形を作れますか。理由も答えなさい。`,steps:[
    {title:"",text:m`作れます。$9+15>16$ なので、最長辺の両端から二辺を回すと、一直線になる前に先端が合います。`,drawing:{kind:"triangle-sides",task:{mode:"meet"}}},
  ]}},
 {...S("opposite-angle","最長辺の向かいを探す","角の名前は、その頂点で答えます。",triples.map(([a,b,c])=>g.opposite(a,b,c))),
  example:{title:"最長辺の向かいはどこか",prompt:m`$\triangle ABC$ で $AB=9,AC=15,BC=16$ です。最大の角とその理由は？`,steps:[
    {title:"",text:m`長い辺ほど向かいの角が大きくなります。最長辺 $BC$ の両端 $B,C$ を除くと、向かいの頂点は $A$。最大は $\angle A$ です。`,drawing:{kind:"triangle-sides",task:{mode:"opposite"}}},
  ]}}
 ],sections[1]),
 T("angle-bisector","角の二等分線と辺の比","内側と外側の分け方を区別して、線分の長さを求めます。",[
 m`三角形 $ABC$ で、$A$ の内角の二等分線と辺 $BC$ との交点を $D$ とします。$BD:DC=AB:AC$ です。$D$ から直線 $AB,AC$ に下ろす垂線の長さは等しいので、三角形 $ABD,ACD$ の面積比は $AB:AC$。一方、底辺を $BD,DC$ とすると高さが共通で、同じ面積比は $BD:DC$ です。`,
 m`$AB\ne AC$ のとき、$A$ の外角の二等分線と直線 $BC$ との交点を $E$ とします。$E$ から二直線 $AB,AC$ への垂線距離も等しく、三角形 $ABE,ACE$ の面積比を二通りに表すと $BE:CE=AB:AC$。内側なら和、外側なら差が $BC$ です。`,
 m`$AB=AC$ のとき外角の二等分線は $BC$ と平行になり、有限の交点はありません。比の差で割る前に、等しくないことを確認します。`
 ],"内分では和、外分では差が元の辺に等しくなります。",[
 {...S("internal-bisector","二つの部分の和を使う","内角の二等分線による比に、辺全体を対応させます。",bisectors.map(([a,b,c])=>g.bisector(a,b,c))),
  example:{title:"二つの部分の和",prompt:m`$\triangle ABC$ で $AB=9,AC=15,BC=16$。$\angle A$ の二等分線 $AD$ が辺 $BC$ を分けるとき、$BD,DC$ は？`,steps:[
    {title:"",text:m`二等分線より $BD:DC=3:5$。一つ分は $16\div(3+5)=2$ です。`,tex:m`\textcolor{#176c82}{BD=6},\quad \textcolor{#936114}{DC=10}`,drawing:{kind:"triangle-sides",task:{mode:"inside"}}},
  ]}},
 {...S("external-bisector","二つの長さの差を使う","外点から測る長短二線分の差が、元の辺になります。",bisectors.map(([a,b,c])=>g.bisector(a,b,c,true))),
  example:{title:"二つの長さの差",prompt:m`$AB=9,AC=15,BC=16$。$A$ の外角の二等分線と $BC$ の $B$ 側の延長の交点を $E$ とします。$BE,CE$ は？`,steps:[
    {title:"",text:m`二等分線より $BE:CE=3:5$。差の二つ分が $16$ なので一つ分は $8$ です。`,tex:m`\textcolor{#176c82}{BE=24},\quad \textcolor{#936114}{CE=40}`,drawing:{kind:"triangle-sides",task:{mode:"outside"}}},
  ]}}
 ],sections[1]),
 T("centroid","三角形の重心","頂点と向かいの辺の中点を結ぶ中線に注目します。",[
 "頂点と向かいの辺の中点を結ぶ線分が中線です。三本の中線は一点で交わり、その点を重心といいます。",
 m`二本の中線 $AD,BE$ の交点を $G$ とします。$D,E$ は中点なので $DE\parallel AB$、$DE=\frac12 AB$。よって $\triangle GDE\sim\triangle GAB$ から $AG:GD=BG:GE=2:1$。`,
 m`三本目と $AD$ の交点についても同じく $2:1$ と分かります。一本の線分を同じ比に内分する点は一つなので、その点も $G$ です。単に内側にある点を重心としてはいけません。`
 ],"頂点側が二、中点側が一です。全体は三に対応します。",[
 {...S("whole-median","中線全体を三つに分ける","頂点と中点のどちらから測った長さかを確かめます。",[3,4,5,33,7,8,36,10,11].map(n=>g.centroid(n))),
  example:{title:"中線全体が分かるとき",prompt:m`$\triangle ABC$ の重心を $G$、辺 $BC$ の中点を $D$ とします。$AD=42$ のとき $AG,GD$ は？`,steps:[
    {title:"",text:m`$AG:GD=2:1$ なので、全体の $42$ が三つ分です。中点側は $GD=42\div3=14$、頂点側は $AG=2\times14=28$ です。`,drawing:{kind:"triangle-measure",task:{mode:"median",n:42,part:false}}},
  ]}},
 {...S("part-median","中点側から全体を求める","中点側が一に対応することを使います。",range(9,1).map(n=>g.centroid(n,true))),
  example:{title:"中点側が分かるとき",prompt:m`$\triangle ABC$ の重心を $G$、辺 $BC$ の中点を $D$ とします。$GD=13$ のとき $AG,AD$ は？`,steps:[
    {title:"",text:m`$AG:GD=2:1$ なので、今度は $13$ が一つ分。頂点側は $AG=2\times13=26$、全体は $AD=3\times13=39$ です。`,drawing:{kind:"triangle-measure",task:{mode:"median",n:13,part:true}}},
  ]}}
 ],sections[1]),
 T("incenter-circumcenter","三角形の内心と外心","辺までの距離と、頂点までの距離を区別します。",[
 "角の二等分線上の点は、その角の二辺から等距離です。直角三角形の合同で分かります。二本の内角二等分線の交点は三辺から等距離になり、三本目にも属します。これが内心で、内接円の中心です。",
 "辺の垂直二等分線上の点は、両端から等距離です。二辺の垂直二等分線の交点は三頂点から等距離なので、第三の垂直二等分線にも属します。これが外心で、外接円の中心です。",
 "内心は常に三角形の内部です。外心は鋭角三角形では内部、鈍角三角形では外部にあります。直角三角形では、長方形を補うと、斜辺の中点が三頂点から等距離だと分かります。"
 ],"辺への垂直距離なのか、頂点への距離なのかを先に確かめます。",[
 {...S("incenter-distance","辺まで垂直に測る","内心から三辺に下ろす垂線の長さは等しいです。",range(9,1).map(n=>g.center(n,"in"))),
  example:{title:"内心から辺へ",steps:[
    {title:"",text:m`内接円の半径は接点で辺に垂直です。どの辺にも半径が届くので、他の二辺への距離もどちらも $1$ です。`,drawing:{kind:"triangle-center",task:{mode:"in",n:1}}},
  ]}},
 {...S("circumcenter-distance","三頂点まで測る","外心と三頂点を結ぶ線分は同じ円の半径です。",range(9,2).map(n=>g.center(n,"out"))),
  example:{title:"外心から頂点へ",steps:[
    {title:"",text:m`$A,B,C$ は同じ外接円の上にあります。三本とも半径なので、$OB=OC=OA=2$ です。`,drawing:{kind:"triangle-center",task:{mode:"out",n:2}}},
  ]}},
 S("right-circumcenter","直角三角形の斜辺を見る","長方形の等しい対角線は、互いの中点で交わります。",range(9,3).map(n=>g.center(n,"right")))
 ],sections[1]),
 T("ceva","チェバの定理","三本の線が一点で交わるときの、辺の比を調べます。",[
 m`$D,E,F$ を辺 $BC,CA,AB$ の内部に取ります。$AD,BE,CF$ が一点で交わるなら、$\frac{BD}{DC}\frac{CE}{EA}\frac{AF}{FB}=1$ です。比は三辺を同じ向きに巡る順序で書きます。`,
 m`交点を $P$、三角形の面積を角括弧で表します。共通の高さから $[ABD]:[ACD]=[PBD]:[PCD]=BD:DC$。同じ比の面積を引くと $[PAB]:[PCA]=BD:DC$ です。`,
 m`同様に $CE:EA=[PBC]:[PAB]$、$AF:FB=[PCA]:[PBC]$。三つの面積比を掛けるとすべて約分されて一になります。ここでは辺内部の配置を扱います。`
 ],"三辺を巡る比の順序をそろえ、積が一になることを使います。",[
 {...S("ceva-ratio","残る一つの比を求める","どの線がどの頂点から出るかを図と対応させます。",ratios4.map(([a,b,c,d])=>g.cevian(a,b,c,d))),
  example:{title:"三辺を同じ向きにたどる",prompt:m`$\triangle ABC$  で $D,E,F$ は辺 $BC,CA,AB$ の内点。$AD,BE,CF$ は一点で交わります。$BD:DC=4:7$、$CE:EA=7:9$ のとき $AF:FB$ は？`,steps:[
    {title:"",text:m`$B\to C\to A\to B$  と巡り、先の部分を分子にします。`,drawing:{kind:"cevian",task:{bd:4,dc:7,ce:7,ea:9,external:false}}},
    {title:"",text:m`三本が一点で交わるので、チェバの定理より比の積は $1$ です。`,tex:m`\textcolor{#006c74}{\dfrac47}\cdot \textcolor{#94500a}{\dfrac79}\cdot \textcolor{#68468e}{\dfrac{AF}{FB}}=1`},
    {title:"",text:m`初めの二つの積は $\frac49$ です。逆数を掛けると $1$ なので、$AF:FB=9:4$ です。`},
  ]}},
 {...S("ceva-middle","中点の比を使う","中点なら、その辺の二つの部分は等しくなります。",ratios.map(([a,b])=>g.cevian(a,b,1,1))),
  example:{title:"中点はどんな比になるか",prompt:m`$\triangle ABC$  で $D,E,F$ は辺 $BC,CA,AB$ の内点。$AD,BE,CF$ は一点で交わります。$BD:DC=4:7$、$E$ は辺 $CA$ の中点です。$AF:FB$ は？`,steps:[
    {title:"",text:m`$E$ は中点なので、$CE:EA=1:1$ です。`,drawing:{kind:"cevian",task:{bd:4,dc:7,ce:1,ea:1,external:false}}},
    {title:"",text:m`チェバの定理で、$\frac47$ と $1$ に掛けて積が $1$ になるのは $\frac74$。よって $AF:FB=7:4$ です。`,tex:m`\textcolor{#006c74}{\dfrac47}\cdot \textcolor{#94500a}{1}\cdot \textcolor{#68468e}{\dfrac{AF}{FB}}=1`},
  ]}}
 ],sections[1]),
 T("menelaus","メネラウスの定理","一直線上の三点が、辺とその延長をどう分けるか調べます。",[
 m`$D$ は辺 $BC$ の内部、$E$ は辺 $CA$ の内部、$F$ は $AB$ の $B$ 側延長上とします。三点が一直線なら、長さの比について $\frac{BD}{DC}\frac{CE}{EA}\frac{AF}{FB}=1$。`,
 m`理由を見るため、$C$ を通り $AB$ に平行な線を引き、直線 $DEF$ との交点を $G$ とします。$\triangle BDF\sim\triangle CDG$ から $\frac{BD}{DC}=\frac{BF}{CG}$、$\triangle ECG\sim\triangle EAF$ から $\frac{CE}{EA}=\frac{CG}{AF}$。この二式と $\frac{AF}{FB}$ を掛けると一です。`,
 m`外点では $AF=AB+BF$ なので $AF>BF$ です。比の計算だけが合っていても、この配置と矛盾する値は使えません。`
 ],"外点では全体の線分と部分の線分を区別します。",[
 {...S("menelaus-ratio","一直線の三点から比を求める","相似をつくる平行な補助線が、比の積の根拠です。",ratios.map(([a,b])=>g.cevian(1,a,1,b,true))),
  example:{title:"延長上の点までたどる",prompt:m`$\triangle ABC$  で $D,E$ は辺 $BC,CA$ の内点、$F$ は $AB$ の $B$ 側の延長上です。$D,E,F$ が一直線上にあり、 $BD:DC=3:5$、$CE:EA=2:3$ なら $AF:FB$ は？`,steps:[
    {title:"",text:m`$A$ から $F$ へ進み、$B$ に戻るので $\frac{AF}{FB}$ です。`,drawing:{kind:"cevian",task:{bd:3,dc:5,ce:2,ea:3,external:true}}},
    {title:"",text:m`三点が一直線上なので、メネラウスの定理を使います。`,tex:m`\textcolor{#006c74}{\dfrac35}\cdot \textcolor{#94500a}{\dfrac23}\cdot \textcolor{#68468e}{\dfrac{AF}{FB}}=1`},
    {title:"",text:m`初めの二つの積は $\frac25$。逆数を取って $AF:FB=5:2$ です。$F$ は $B$ の先なので $AF>FB$ とも一致します。`},
  ]}},
 S("outer-ratio","外点側の長短を確かめる","外点がどちら側にあるかを見て、二つの線分の長短を比べます。",[[1,4,1],[3,1,1],[1,5,0],[2,3,1],[4,3,0],[5,2,1],[3,4,0],[2,7,1],[5,3,0]].map(([a,b,side])=>g.outerRatio(a,b,!!side)))
 ],sections[1]),
 T("geometry-converses","辺の比による図形の証明","辺の比を使って、三本の線が一点で交わることや三点が一直線上にあることを示します。",[
 "チェバやメネラウスの逆は、比の積が一であることから、それぞれ三線が一点で交わる、三点が一直線に並ぶと結論する定理です。各定理の点の配置も確認します。",
 m`チェバの逆では、$AD,BE$ の交点を $P$ とし、$CP$ と辺 $AB$ の交点を $F'$ とします。順方向の定理より $AF':F'B$ は与えられた $AF:FB$ と同じ。同じ辺を同じ比に内分する点は一つなので $F'=F$ です。`,
 m`メネラウスの逆も、直線 $DE$ と直線 $AB$ の交点を $F'$ とし、順方向の定理で比を比べます。指定された外側で同じ比をつくる点は一つなので $F'=F$。比の積が一でなければ、順方向の必要条件に反して結論は成り立ちません。`
 ],"結論に合う逆を選び、配置・比の積・点の一意性を確かめます。",[
 {...S("converse-ceva","一点で交わることを示す","三辺内部という条件と比の積を合わせて確認します。",ratios.map(([a,b],i)=>g.converse(a,b,false,i%3!==2))),
  example:{title:"三点が辺の内側のとき",prompt:m`$\triangle ABC$  で $D,E,F$ は辺 $BC,CA,AB$ の内点です。$BD:DC=2:3$、$CE:EA=1:2$、$AF:FB=3:1$ なら、$AD,BE,CF$ は一点で交わりますか。`,steps:[
    {title:"",text:m`$B\to C\to A\to B$ と巡り、順に比を掛けます。`,tex:m`\textcolor{#006c74}{\dfrac23}\cdot \textcolor{#94500a}{\dfrac12}\cdot \textcolor{#68468e}{3}=1`},
    {title:"",text:m`すべて内点で積は $1$。チェバの定理の逆より一点で交わります。`,drawing:{kind:"cevian",task:{bd:2,dc:3,ce:1,ea:2,external:false,given:{af:3,fb:1},conclusion:true}}},
  ]}},
 {...S("converse-menelaus","一直線上にあることを示す","内点二つと外点一つという配置で比を調べます。",ratios.map(([a,b],i)=>g.converse(a,b,true,i%3!==2))),
  example:{title:"一点だけが外側のとき",prompt:m`$\triangle ABC$  で $D,E$ は辺 $BC,CA$ の内点、$F$ は $AB$ の $B$ 側の延長上です。$BD:DC=2:3$、$CE:EA=1:2$、$AF:FB=3:1$ なら、$D,E,F$ は一直線上に並びますか。`,steps:[
    {title:"",text:m`$B\to C\to A\to B$ と巡り、順に比を掛けます。`,tex:m`\textcolor{#006c74}{\dfrac23}\cdot \textcolor{#94500a}{\dfrac12}\cdot \textcolor{#68468e}{3}=1`},
    {title:"",text:m`外点は $F$ だけで積は $1$。メネラウスの定理の逆より一直線上です。`,drawing:{kind:"cevian",task:{bd:2,dc:3,ce:1,ea:2,external:true,given:{af:3,fb:1},conclusion:true}}},
  ]}}
 ],sections[3]),
 T("inscribed-angle","円周角と弧","角の両端と、頂点を含まない弧を確かめます。",[
 "同じ弧に対する円周角は中心角の半分です。角の両端だけでなく、どちらの弧を見込んでいるかを確認します。",
 m`理由の出発点は、円周角の頂点 $C$ と中心 $O$ を結んだ直線が、角の一辺になっている場合です。半径でできる二等辺三角形の底角を $\alpha$ とすると、対応する中心角は外角で $2\alpha$。一般の角も、この基本の場合を足すか引くかして同じ関係が得られます。`,
 m`直径に対する円周角は $90^\circ$。同じ弦でも頂点が反対側なら違う弧を見るため、二つの円周角の和は $180^\circ$ になります。`
 ],"頂点を含まない弧を選び、中心角と対応させます。",[
 {...S("half-central","中心角の半分を求める","角の頂点がどの弧の外にあるかを確かめます。",angles.map(a=>g.circleAngle(a))),
  example:{title:"同じ弧をたどる",prompt:m`円周上に三点 $A,B,C$ があります。$C$ を含まない弧 $AB$ の中心角が $124^\circ$ のとき、$\angle ACB$ は？`,steps:[
    {title:"",text:m`中心と $C$ から同じ弧 $AB$ を見ます。円周角は中心角の半分で、$\angle ACB=124^\circ\div2=62^\circ$ です。`,drawing:{kind:"angle-arcs",task:{mode:"center"}}},
  ]}},
 {...S("opposite-arc","反対側の円周角を求める","二つの弧で一周になることを使います。",angles.map(a=>g.circleAngle(a,true))),
  example:{title:"反対側から見ると",prompt:m`円周上の四点 $A,B,C,D$ のうち、$C,D$ は直線 $AB$ を挟んで反対側にあります。$\angle ACB=62^\circ$ のとき、$\angle ADB$ は？`,steps:[
    {title:"",text:m`二つの弧で一周、円周角の和はその半分です。$\angle ADB=180^\circ-62^\circ=118^\circ$。`,drawing:{kind:"angle-arcs",task:{mode:"opposite"}}},
  ]}}
 ],sections[2]),
 T("cyclic-quadrilateral","円に内接する四角形","向かい合う角から、四点が同じ円周上にあるか調べます。",[
 m`円に内接する凸四角形では、向かい合う角が見込む弧を合わせると一周です。円周角は中心角の半分なので、対角の和は $180^\circ$ です。`,
 m`逆に、凸四角形の対角の和が $180^\circ$ なら円に内接します。これは円周角の定理の逆でも説明できます。線分 $BD$ の同じ側で、それを同じ角で見込む点は同じ円弧上にあります。反対側では補角となる円弧を選びます。`,
 "凸であること、向かい合う二角であることを確認します。隣の角の和が平角というだけでは、この条件にはなりません。"
 ],"対角の和で角を求めることと、逆で内接を判定することを区別します。",[
 {...S("cyclic-angle","向かいの角を求める","一周の弧を分け合う二つの円周角を使います。",angles.map(a=>g.cyclic(a,0))),
  example:{title:"向かい合う角と弧",prompt:m`円に内接する凸四角形 $ABCD$ で、$\angle A=68^\circ$ のとき、$\angle C$ は？`,steps:[
    {title:"",text:m`$A,C$ が見込む二つの弧 $BD$ を合わせると一周です。二角の和は $180^\circ$ なので、$\angle C=180^\circ-68^\circ=112^\circ$ です。`,drawing:{kind:"angle-arcs",task:{mode:"cyclic"}}},
  ]}},
 {...S("cyclic-judgment","対角の和から内接を判定する","凸四角形という条件の下で逆を使います。",angles.map((a,i)=>
   i===3||i===7?g.adjacentAngles(a):g.cyclic(a,180-a+(i===2?10:i===5?-10:i===8?1:0),true))),
  example:{title:"四点は同じ円周上にあるか",prompt:m`凸四角形 $ABCD$ で $\angle A=68^\circ$、$\angle C=86^\circ$ です。円に内接しますか。理由も答えなさい。`,steps:[
    {title:"",text:m`内接するなら対角の和は $180^\circ$ です。$68^\circ+86^\circ=154^\circ$ なので内接しません。`,drawing:{kind:"angle-arcs",task:{mode:"test"}}},
  ]}}
 ],sections[2]),
 T("circle-tangent","円の接線と半径","接点と中心を結び、直角や等しい長さを見つけます。",[
 "円の接線は、接点を通る半径に垂直です。中心から直線への最短距離を測る足が接点になります。半径より近ければ二交点、遠ければ交点がないため、接線では距離が半径に等しくなります。",
 "外点・中心・接点を結ぶと直角三角形ができ、三平方の定理で接線の長さを求められます。",
 "同じ外点からの二本の接線は等しい長さです。中心と外点を結ぶ共通の斜辺、等しい半径から直角三角形の合同を示せます。"
 ],"半径を引いて直角三角形をつくり、長さを比べます。",[
 {...S("tangent-length","半径に垂直な接線を使う","中心と外点を結ぶ辺が斜辺です。",[[5,3],[13,5],[10,6],[17,8],[25,7],[15,9],[20,12],[26,10],[29,20]].map(([h,r])=>g.tangent(h,r))),
  example:{title:"接点に半径を引く",prompt:m`円 $O$ の外の点 $P$ から接線 $PT$ を引きます。$T$ が接点で $OP=15$、$OT=12$ のとき、$PT$ は？`,steps:[
    {title:"",text:m`接点で $OT\perp PT$。斜辺は $OP$ なので、三平方の定理より $PT=\sqrt{15^2-12^2}=9$ です。`,drawing:{kind:"tangent-contact",task:{mode:"leg"}}},
  ]}},
 {...S("equal-tangents","接線の長さを比べる","同じ外点なら、二つの直角三角形は合同です。外点が違うときは、斜辺の長さを比べます。",[
   g.equalTangents(3),g.equalTangents(4),g.equalTangents(7,true),g.tangentComparison(8,12),
   g.equalTangents(5),g.tangentComparison(13,10),g.equalTangents(9,true),g.equalTangents(8,true),g.tangentComparison(6,9)
  ]),
  example:{title:"二つの接点を重ねる",prompt:m`円 $O$ の外の点 $P$ から引いた二本の接線の接点を $T,U$ とします。$PT=12$ のとき、$PU$ と理由は？`,steps:[
    {title:"",text:m`接点に半径を引くと、斜辺 $OP$ を共有する二つの直角三角形ができます。$OT=OU$ で合同なので、$PU=PT=12$ です。`,drawing:{kind:"tangent-contact",task:{mode:"reflect"}}},
  ]}}
 ],sections[2]),
 T("tangent-chord","接弦定理","接線と弦のつくる角を、対応する円周角に結び付けます。",[
 "接線は両方向へ伸びています。どちらの半直線との角かを指定しないと、求める角が決まりません。",
 m`円上の $A,B,C$ について、直線 $AB$ に対して $C$ と反対側にある接線の半直線を $AT$ とすると、$\angle TAB=\angle ACB$。これが接弦定理です。`,
 m`中心を $O$ とします。$AB$ が直径でないとき、小さい接弦角は $90^\circ$ から二等辺三角形 $OAB$ の底角を引いた角で、小さい中心角の半分です。反対向きの接弦角はその補角で、大きい弧に対する円周角に等しくなります。$AB$ が直径なら、接弦角も円周角も $90^\circ$ です。`
 ],"接線の向きと円周角の頂点の側を確認します。",[
 {...S("tangent-chord-angle","対応する円周角を求める","接線の半直線と円周上の頂点は、弦を含む直線の反対側です。",angles.map(a=>g.tangentChord(a))),
  example:{title:"弦を動かして角を比べる",prompt:m`円周上に三点 $A,B,C$ があり、$A$ での接線上の点 $T$ は直線 $AB$ を挟んで $C$ の反対側です。$\angle TAB=64^\circ$ のとき、$\angle ACB$ は？`,steps:[
    {title:"",text:m`弦 $AB$ の両側に $T,C$ があります。接弦定理より $\angle ACB=\angle TAB=64^\circ$ です。`,drawing:{kind:"tangent-contact",task:{mode:"chord"}}},
  ]}},
 {...S("tangent-opposite-ray","反対向きの接線との角を求める","一直線の二つの半直線がつくる補角を考えます。",angles.map(a=>g.tangentChord(a,true))),
  example:{title:"接線の反対側の角",prompt:m`弦 $AB$ の端 $A$ での接線上に $S,A,T$ がこの順に並びます。$\angle TAB=64^\circ$ のとき、$\angle SAB$ は？`,steps:[
    {title:"",text:m`$AT$ と $AS$ は反対向きです。二つの角を合わせると平角なので、$\angle SAB=180^\circ-64^\circ=116^\circ$ です。`,drawing:{kind:"tangent-contact",task:{mode:"straight"}}},
  ]}}
 ],sections[2]),
 T("power-of-point","方べきの定理","同じ点から測った線分の長さの積を使います。",[
 m`円内で弦 $AB,CD$ が点 $P$ で交わるとき、$PA\cdot PB=PC\cdot PD$。$\triangle APC$ と $\triangle DPB$ は対頂角と同じ弧の円周角により相似なので、$\frac{PA}{PD}=\frac{PC}{PB}$ が成り立ちます。`,
 m`円外の $P$ から二本の割線を引く場合も、円周角による相似で同じ積になります。$P,A,B$ の順なら遠い交点までの長さは $PB=PA+AB$。弦 $AB$ をそのまま使いません。`,
 m`一方が接線 $PT$ なら、接弦定理を使う相似から $PT^2=PA\cdot PB$。長さを求めるときは正の平方根を選びます。`
 ],"近い交点までと遠い交点までを、同じ点から測ります。",[
 {...S("internal-power","円内で交わる弦の積を使う","二つの積を等しくし、分かっている長さで割ります。",[[2,6,3],[3,8,4],[2,10,5],[4,9,6],[3,10,5],[4,6,3],[5,8,4],[6,8,4],[3,12,6]].map(([a,b,c])=>g.power(a,b,c))),
  example:{title:"交点から両端まで",prompt:m`円内の点 $P$ で弦 $AB,CD$ が交わります。$PA=6,PB=10,PC=5$ なら $PD$ は？`,steps:[
    {title:"",text:m`$P$ から同じ弦の両端までの長さを掛けます。$6\times10=5\times PD$ より $PD=12$ です。`,drawing:{kind:"power-of-point",task:{mode:"inside"}}},
  ]}},
 {...S("external-power","遠い交点までの全長を作る","外側の部分と円内の弦を足してから積にします。",[[3,5,2],[4,5,3],[2,6,1],[3,9,2],[5,7,3],[4,8,2],[2,10,3],[6,6,4],[3,12,5]].map(([a,b,c])=>g.power(a,b,c,true))),
  example:{title:"遠い交点までの長さ",prompt:m`円外の $P$ から二本の割線を引きます。交点は近い順に $A,B$ と $C,D$。$PA=4,AB=6,PC=5$ なら $PD$ は？`,steps:[
    {title:"",text:m`$P$ から $B$ までは $4+6=10$。方べきの定理で $4\times10=5\times PD$ より $PD=8$。`,drawing:{kind:"power-of-point",task:{mode:"outside"}}},
  ]}},
 {...S("tangent-power","接線の長さを平方根で求める","接線の長さの二乗が割線の二つの長さの積です。",[[3,5],[4,5],[2,6],[3,9],[5,15],[4,12],[2,16],[6,18],[8,10]].map(([a,b])=>g.power(a,b,1,true,true))),
  example:{title:"二つの交点が重なるとき",prompt:m`円外の $P$ から引く割線の交点は近い順に $A,B$。$PA=4,AB=6$ なら接線の長さ $PT$ は？`,steps:[
    {title:"",text:m`二つの交点が接点 $T$ に重なり、積は $PT^2$。$PB=4+6=10$ より $PT=\sqrt{4\times10}=2\sqrt{10}$ です。`,drawing:{kind:"power-of-point",task:{mode:"tangent"}}},
  ]}}
 ],sections[2]),
 T("two-circles","二つの円の位置関係","中心間の距離を半径の和・差と比べます。",[
 "円が外側から触れるとき、二中心と接点が一直線上に並び、中心間距離は半径の和です。内側から触れるときは半径の差になります。",
 m`半径を $r,s$、中心間距離を $d$ とすると、$|r-s|<d<r+s$ で二交点、$d>r+s$ なら外で離れ、$d<|r-s|$ なら内側で離れています。`,
 m`$d=0,r=s$ は同じ円です。差が$0$だから内接と処理せず、最初に一致を確かめます。共有点は一つではありません。`
 ],"一致を先に確認し、和と差の境界も区別します。",[
 {...S("circle-contact","半径の和・差の境界を調べる","和で外接、$0$でない差で内接です。",[[5,2,7],[4,1,5],[6,2,8],[8,3,5],[4,1,3],[6,2,4],[7,3,10],[7,3,4],[8,2,6]].map(([r,s,d])=>g.circles(r,s,d))),
  example:{title:"中心を近づけると",prompt:m`半径 $5,3$ の二円 $O,P$ で $OP=2$ です。二円の位置関係と共有点の数は？`,steps:[
    {title:"",text:m`中心間の距離が半径の差 $5-3=2$ に等しいので内接します。共有点は接点 $T$ だけです。`,drawing:{kind:"two-circles",task:{mode:"touch"}}},
  ]}},
 {...S("circle-position","二交点・離れ・一致を区別する","同心円でも、半径が同じかどうかで共有点が変わります。",[
   g.circles(5,2,4),g.circles(5,2,8),g.circles(5,2,2),g.circles(4,1,4),g.sameCircle(6),
   g.circles(4,2,0),g.circles(4,4,0),g.circles(6,2,5),g.circles(6,2,9),
  ]),
  example:{title:"中心を離すと",prompt:m`半径 $5,3$ の二円 $O,P$ で $OP=6$ です。二円の位置関係と共有点の数は？`,steps:[
    {title:"",text:m`中心間の距離が半径の差と和の間にあります。$2<6<8$ なので、二点 $A,B$ で交わります。`,drawing:{kind:"two-circles",task:{mode:"cross"}}},
  ]}}
 ],sections[2]),
 T("common-tangents","二円の共通接線","半径を引き、接点間の長さを直角三角形で求めます。",[
 "半径を $r,s$、中心間距離を $d$ とし、二円が一致する場合は除きます。接点から中心へ引いた二本の半径は、両方とも接線に垂直です。一方の中心から接線に平行な補助線を引いて、半径の和や差を一辺とする直角三角形を考えます。",
 m`中心が接線の同じ側なら垂直方向の距離は $|r-s|$、反対側なら $r+s$。接点間の長さは、それぞれ $\sqrt{d^2-(r-s)^2}$、$\sqrt{d^2-(r+s)^2}$ です。半径が等しい外共通接線では三角形がつぶれますが、二本の半径と接点間・中心間の線分が長方形をつくるので、接点間の長さは $d$ です。`,
 m`正の接点間距離を求めるには、前者は $d>|r-s|$、後者は $d>r+s$ が必要です。等号では接点が一致する接触境界であり、通常の正の線分とは区別します。`
 ],"二中心が接線の同じ側か反対側かを確かめます。",[
 {...S("external-common","半径の差を一辺にする","外共通接線では二中心が同じ側です。",[[3,1,5],[5,1,5],[4,1,5],[6,2,6],[5,2,5],[4,2,4],[6,3,5],[7,2,13],[8,3,13]].map(([r,s,d])=>g.commonTangent(r,s,d))),
  example:{title:"中心が接線の同じ側なら",prompt:m`半径 $5,3$ の二円 $O,P$ で $OP=10$ です。外共通接線の接点を $T,U$ とすると、$TU$ は？`,steps:[
    {title:"",text:m`$U$ を $P$ に重ねると、線分 $TU$ は $HP$ に平行移動します。中心が同じ側なので、$OH=5-3=2$ です。`,drawing:{kind:"two-circles",task:{mode:"same"}}},
    {title:"",text:m`半径と接線は垂直なので $OH\perp PH$。斜辺は $OP$、$PH=TU$ なので、$TU=\sqrt{10^2-2^2}=4\sqrt6$ です。`},
  ]}},
 {...S("internal-common","半径の和を一辺にする","内共通接線では二中心が反対側です。",[[3,1,5],[2,1,5],[2,2,5],[4,1,13],[3,2,13],[4,2,10],[5,3,17],[2,3,6],[3,3,10]].map(([r,s,d])=>g.commonTangent(r,s,d,true))),
  example:{title:"中心が接線の反対側なら",prompt:m`半径 $5,3$ の二円 $O,P$ で $OP=10$ です。内共通接線の接点を $T,U$ とすると、$TU$ は？`,steps:[
    {title:"",text:m`$U$ を $P$ に重ねると、線分 $TU$ は $HP$ に平行移動します。中心が反対側なので、$OH=5+3=8$ です。`,drawing:{kind:"two-circles",task:{mode:"opposite"}}},
    {title:"",text:m`半径と接線は垂直なので $OH\perp PH$。斜辺は $OP$、$PH=TU$ なので、$TU=\sqrt{10^2-8^2}=6$ です。`},
  ]}}
 ],sections[2])
];
// Retain every readiness question, and present only preparation relevant to this lesson.
const ratioWarmup=new Set(['parallel-ratios','angle-bisector','centroid']);
for(const bank of mathAGeometryTopics){
 const needsRatio=ratioWarmup.has(bank.lesson.slug.slice(3));
 bank.lesson.warmupIds=needsRatio?[`${bank.lesson.slug}-ratio-prep-1-v1`]:[];
}
addRepairExample(mathAGeometryTopics,"ma-congruence-similarity","congruence-condition",g.congruence(3,5,false));
addRepairExample(mathAGeometryTopics,"ma-parallel-ratios","part-whole",g.partRatio(2,3,false));
addRepairExample(mathAGeometryTopics,"ma-triangle-sides-angles","triangle-existence",g.triangleExists(2,3,4));
addRepairExample(mathAGeometryTopics,"ma-geometry-converses","converse-ceva",g.converse(2,3,false,false));
addRepairExample(mathAGeometryTopics,"ma-geometry-converses","converse-menelaus",g.converse(2,3,true,false));
addRepairExample(mathAGeometryTopics,"ma-cyclic-quadrilateral","cyclic-judgment",g.cyclic(80,110,true));
addRepairExample(mathAGeometryTopics,"ma-two-circles","circle-contact",g.circles(5,2,3));
addRepairExample(mathAGeometryTopics,"ma-two-circles","circle-position",g.circles(3,3,0));
const positionHelp=mathAGeometryTopics.find(b=>b.lesson.slug==="ma-two-circles")!.lesson.supplements.find(h=>h.id==="circle-position")!;
positionHelp.text+="\n"+m`半径を $r,s$、中心間距離を $d$ とすると、$d>r+s$ で外側に離れ、$|r-s|<d<r+s$ で二交点、$d<|r-s|$ で一方が内部にあり交点なしです。同心でも半径が違えば交わりません。`;
function combinedArea(scale:number):Q{
 const first=g.similarHeight(2,3);
 const area=m`底辺も高さも $2:3$ なので、面積比は $2^2:3^2=4:9$。`;
 const smaller=m`小さい方は全体の $\frac{4}{4+9}$ です。$${13*scale}\times\frac{4}{13}=${4*scale}$ より、$${4*scale}\,\mathrm{cm}^2$ です。`;
 return {
  ...q(m`相似な二つの三角形の相似比は $2:3$、面積の和は $${13*scale}\,\mathrm{cm}^2$ です。小さい方の面積は何 $\mathrm{cm}^2$ ですか。`,
   m`$${4*scale}\,\mathrm{cm}^2$ です。`,"相似な三角形では、底辺の比と高さの比はどうなりますか。",area+smaller),
  steps:[
   {title:"底辺と高さの比をそろえる",text:first,drawing:{kind:"triangle-measure",task:{mode:"similar",a:2,b:3}}},
   {title:"面積の和を分ける",text:area+smaller},
  ],answerInSteps:true,answerInWorking:true,
 };
}
function compareTangents(r:number,s:number,d:number):Q{
 const diff=r-s;
 return solved(m`半径 $${r},${s}$、中心間距離 $${d}$ の二円に外共通接線と内共通接線を引きます。接点間の長さが長い方を理由とともに答え、その長さを求めなさい。`,
  m`外共通接線の方が長くなります。長さは $\sqrt{${d}^2-${diff}^2}=${Math.sqrt(d*d-diff*diff)}$ です。`,
  "二つの直角三角形で、斜辺が同じときに他の二辺の長さがどう変わるか考えます。",
  m`斜辺はどちらも $${d}$。半径の差 $${diff}$ は和 $${r+s}$ より小さいので、もう一辺は差を使う外共通接線の方が長くなります。長さは $\sqrt{${d}^2-${diff}^2}=${Math.sqrt(d*d-diff*diff)}$ です。`);
}
function chooseConverse(outer:boolean):Q{
 const item=q(m`三角形 $ABC$ で $D,E$ はそれぞれ辺 $BC,CA$ の内部、$F$ は${outer?"辺 $AB$ の $B$ 側の延長上":"辺 $AB$ の内部"}です。$BD:DC=1:2$、$CE:EA=2:5$、$AF:FB=5:1$ です。チェバの定理の逆から $AD,BE,CF$ が一点で交わるといえますか。理由も答えなさい。`,
  outer?"いえません。$F$ が辺の外側なので、ここで使えるのはメネラウスの定理の逆です。":"いえます。三点とも辺の内部にあり、比の積が $1$ なので、$AD,BE,CF$ は一点で交わります。",
  "比の積のほかに、三つの分点が辺の内側にあるか確かめます。",
  m`$\frac12\cdot\frac25\cdot5=1$。`+(outer?"二点は辺の内部で、$F$ だけが延長上です。":"三点とも辺の内部です。"));
 item.steps=[
  {title:"分点の位置を確かめる",text:outer?"$D,E$ は辺の内点ですが、$F$ は $B$ 側の延長上です。":"三点とも辺の内部にあります。",
   drawing:{kind:"cevian",task:{bd:1,dc:2,ce:2,ea:5,external:outer,given:{af:5,fb:1}}}},
  {title:"比の積と点の位置を比べる",text:m`$\frac12\cdot\frac25\cdot5=1$。`+(outer?
    "いえません。$F$ だけが外点なので、メネラウスの定理の逆から分かるのは $D,E,F$ が一直線上にあることです。":
    "いえます。三点が内点なので、チェバの定理の逆より $AD,BE,CF$ は一点で交わります。")},
 ];
 item.answerInSteps=true;
 return item;
}
const check=chapterCheck("平面図形の性質","ma-plane-geometry-check",mathAGeometryTopics,sections,mathAOpening.plane,{
 "ma-two-circles-circle-position":[1,2,3,4,5,6,7,8],
 "ma-triangle-sides-angles-triangle-existence":[1,2,3,4,7,8],
 "ma-geometry-converses-converse-ceva":[1,2,3,4,7,8],
 "ma-geometry-converses-converse-menelaus":[1,2,3,4,7,8]
},{
 "ma-menelaus-outer-ratio":{...g.outerRatio(7,4,false),review:g.outerRatio(7,4,true)},
 "ma-area-ratios-squared-ratio":{...combinedArea(3),review:combinedArea(5)},
 "ma-common-tangents-external-common":{...compareTangents(6,1,13),review:compareTangents(7,1,10)},
 "ma-geometry-converses-converse-ceva":{...chooseConverse(false),review:chooseConverse(true)}
},{
 "ma-figure-angles-triangle-angle":g.angle(48,73),
 "ma-figure-angles-crossing-angles":g.crossing(124)
});
export const mathAChapter3Lessons=[...mathAGeometryTopics.map(b=>b.lesson),{
 ...check.lesson,
 basicsTitle:"点の並びから使える性質を選ぶ",
 description:"角・辺・点の配置から、使える定理を選びます。",
 introduction:["二つの三角形を比べるときは、等しい角から頂点の相手を決めます。","三辺上の比では、頂点から引いた三線が一点に集まるか、三つの分点が一直線に並ぶかに注目します。"],
 rule:"辺の比が同じ式を満たしても、使える定理は点の配置で決まります。"
}];
export const mathAChapter3Exercises=[...mathAGeometryTopics.flatMap(b=>b.exercises),...check.exercises];
