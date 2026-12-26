import {tangents,divisions,checkPartition,bisectors,straightLines,angleBisector,segmentBisector} from "./matha-constructions";
import {mathAOpening} from "./matha-opening";
import {topic,chapterCheck,m,skill,range,addRepairExample} from "./matha-authoring";
import type {Q} from "./matha-authoring";
import {geoPrep} from "./matha-geometry-questions";
import * as s from "./matha-space-questions";
const S=(id:string,title:string,why:string,qs:Q[])=>skill(id,title,why,qs[0],qs.slice(1));
const sections=["基本の作図","空間の位置関係","空間の角・距離・切り口"];
const T=(slug:string,title:string,description:string,intro:string[],rule:string,skills:ReturnType<typeof S>[],section:string)=>topic("作図と空間図形","ma-"+slug,title,description,intro,rule,skills,geoPrep,section);
export const mathASpaceTopics=[
 T("construction-bisectors","垂直二等分線と角の二等分線","等しい半径の円弧を使って、線分や角を二等分します。",[
 "目盛りを使わない定規は二点を結ぶ直線を引くため、コンパスは中心から同じ距離の点を取るために使います。測って半分の印を付ける操作とは区別します。",
 "二点から等距離の点を二つ作ると、垂直二等分線が引けます。角では、三辺がそれぞれ等しい二つの三角形を作り、合同から二等分を説明します。",
 "円弧は等しい距離を表すため、根拠とともに図に残します。"
 ],"等距離の条件を円弧で作り、合同を使って理由を説明します。",[
 {...S("construct-segment","両端から等距離の二点を作る","二つの交点を作るため、円の半径は元の線分の半分より大きくします。",bisectors("bisect-segment")),
  example:{title:"円弧が二か所で交わるには",prompt:m`線分 $AB$ の垂直二等分線を作ります。なぜコンパスを $AB$ の半分より広く開きますか。`,steps:[
    {title:"",text:m`半分だと二円は一点で接します。二点で交わるように、$A,B$ を中心に $AB$ の半分より大きい同じ半径で円弧を描き、交点 $P,Q$ を結びます。`,drawing:{kind:"compass",task:{kind:"bisect-segment",angle:0,step:0}}},
    {title:"",text:m`$PA=PB$、$QA=QB$、$PQ$ は共通。三辺が等しく $\triangle APQ\equiv\triangle BPQ$ なので、$\angle APQ=\angle BPQ$ です。`,drawing:{kind:"compass",task:{kind:"bisect-segment",angle:0,step:1}}},
    {title:"",text:m`$PQ$ と $AB$ の交点を $M$ とします。$PA=PB$、$PM$ は共通で挟む角も等しく、$\triangle APM\equiv\triangle BPM$。よって $AM=BM$ で、$M$ の等しい二角は和が $180^\circ$ なので各 $90^\circ$ です。`,drawing:{kind:"compass",task:{kind:"bisect-segment",angle:0,step:2}}},
  ]}},
 {...S("construct-angle","合同な三角形を作る","頂点から等距離の二点と、そこから等距離の交点を使います。",bisectors("bisect-angle")),
  example:{title:"開きを変えずに角を二等分する",prompt:m`鈍角 $\angle AOB$ の二等分線を、目盛りのない定規とコンパスで作ります。どうすれば合同な三角形ができますか。`,steps:[
    {title:"",text:m`$O$ を中心に円弧を描き、両辺との交点を $P,Q$ とします。同じ半径なので $OP=OQ$ です。`,drawing:{kind:"compass",task:{kind:"bisect-angle",angle:55,opening:110,step:0}}},
    {title:"",text:m`開きを変えず、$P,Q$ を中心に角の内側で円弧を交わらせます。$O$ 以外の交点を $R$ とし、半直線 $OR$ を引きます。`,drawing:{kind:"compass",task:{kind:"bisect-angle",angle:55,opening:110,step:1}}},
    {title:"",text:m`$OP=OQ$、$PR=QR$、$OR$ は共通。三辺が等しく $\triangle OPR\equiv\triangle OQR$ なので、$\angle POR=\angle ROQ$ です。`,drawing:{kind:"compass",task:{kind:"bisect-angle",angle:55,opening:110,step:2}}},
  ]}}
 ],sections[0]),
 T("construction-perpendicular","垂線と平行線の作図","直角を作り、必要な点を通る直線を引きます。",[
 "直線外の点から円を描き、直線上に等距離の二点を取ります。その二点の垂直二等分線が、元の点を通る垂線になります。接するだけでなく二交点を取れる半径を選びます。",
 "直線上の点で垂線を作るには、その点を中心とする円で直線上に等距離の二点を取り、二点の垂直二等分線を作ります。",
 "同じ平面で同じ直線に垂直な二直線は平行です。外点から垂線を作り、その点でもう一度垂線を作ると平行線になります。"
 ],"同じ距離を円で取り、垂直を二回使えば平行線になります。",[
 {...S("construct-perpendicular","外点を通る垂線を作る","元の直線上に、外点から等距離の二点を作ります。",straightLines("perpendicular")),
  example:{title:"垂線を引くための二点",prompt:m`右上がりの直線と、その上側に点 $P$ があります。定規とコンパスで $P$ から垂線を引くには、直線上にどんな二点を取りますか。`,steps:[
    {title:"",text:m`$P$ から等距離の二点です。直線と二点 $A,B$ で交わるまでコンパスを開き、$P$ を中心に円弧を描くと $PA=PB$ です。`,drawing:{kind:"compass",task:{kind:"perpendicular",angle:23,side:1,step:0}}},
    {title:"",text:m`同じ開きで $A,B$ を中心に円弧を描き、直線を挟んで $P$ と反対側に交点 $Q$ を作ります。$P,Q$ を結びます。`,drawing:{kind:"compass",task:{kind:"perpendicular",angle:23,side:1,step:1}}},
    {title:"",text:m`$PA=PB$、$QA=QB$ なので、$P,Q$ はともに $AB$ の垂直二等分線上にあります。したがって $PQ\perp AB$ です。`,drawing:{kind:"compass",task:{kind:"perpendicular",angle:23,side:1,step:2}}},
  ]}},
 {...S("construct-parallel","垂直を二回使う","二回目の垂線も、指定された点を通るように作ります。",straightLines("parallel")),
  example:{title:"垂線を二度引く理由",prompt:m`右上がりの直線と、その上側に点 $P$ があります。$P$ を通る平行な直線を、垂線の作図でどう作りますか。`,steps:[
    {title:"",text:m`まず $P$ から元の直線に垂線を引きます。$P$ を中心に円弧を描き、直線上に $PA=PB$ となる二点 $A,B$ を取ります。`,drawing:{kind:"compass",task:{kind:"parallel",angle:23,side:1,step:0}}},
    {title:"",text:m`同じ開きで $A,B$ を中心に円弧を描き、$P$ と反対側に交点 $Q$ を作ります。$P,Q$ は $A,B$ から等距離なので $PQ\perp AB$ です。`,drawing:{kind:"compass",task:{kind:"parallel",angle:23,side:1,step:1}}},
    {title:"",text:m`今度は $P$ で $PQ$ に垂線を引きます。中心 $P$ の円と直線 $PQ$ の交点を $T,U$ とし、$T,U$ を中心に $PT$ より大きい同じ半径の円弧を描きます。`,drawing:{kind:"compass",task:{kind:"parallel",angle:23,side:1,step:2}}},
    {title:"",text:m`円弧の交点 $C,D$ を結ぶと、$TU$ の垂直二等分線が中点 $P$ を通ります。同じ平面で $CD$ と $AB$ はともに $PQ$ に垂直なので、$CD\parallel AB$ です。`,drawing:{kind:"compass",task:{kind:"parallel",angle:23,side:1,step:3}}},
  ]}}
 ],sections[0]),
 T("construction-division","線分の等分と内分の作図","等しい間隔と平行線を使って、線分を分けます。",[
 "元の線分をいきなり等分する代わりに、別の半直線上に等しい区間を並べます。コンパスの幅を変えなければ、等しい長さを繰り返し取れます。",
 "最後の点と元の線分の端を結び、それに平行な線を途中の点から作ります。相似により、等しい区間が元の線分上でも等しい区間に対応します。",
 m`$2:3$ に分けるなら、全体に対応する区間数は $2+3=5$。始点から二つ分の位置を移します。`
 ],"比の和を全体に対応させ、平行線で位置を移します。",[
 {...S("construct-equal-parts","等間隔を平行線で移す",m`点 $A$ から、直線 $AB$ 上にない半直線を引きます。`,divisions("divide")),
  example:{title:"等間隔を平行線で移す",prompt:m`目盛りのない定規とコンパスで線分 $AB$ を $4$ 等分します。$A$ から三つ目の分点を $P$ とすると、$AP:PB$ は？`,steps:[
    {title:"",text:m`別の半直線なら、区間の長さを自由に選べます。$A$ から 直線 $AB$ 上にない半直線を引き、同じ開きで四つの等しい区間を取ります。`,drawing:{kind:"compass",task:{kind:"divide",angle:0,count:4,part:3,step:0}}},
    {title:"",text:m`最後の印 $C$ と $B$ を結び、途中の各印から $CB$ に平行な直線を引きます。三つ目の印 $D$ を通る平行線と $AB$ の交点が $P$ です。`,drawing:{kind:"compass",task:{kind:"divide",angle:0,count:4,part:3,step:1}}},
    {title:"",text:m`$DP\parallel CB$ より $\triangle ADP\sim\triangle ACB$。$AP:AB=AD:AC$ なので、印が一つ進むと $AB$ の $\frac{1}{4}$ ずつ進みます。三つ目なら $AP:PB=3:1$ です。`,drawing:{kind:"compass",task:{kind:"divide",angle:0,count:4,part:3,step:2}}},
  ]}},
 {...S("construct-ratio","比の和で全体を分ける","指定の比に対応する位置から平行線を作ります。",divisions("ratio")),
  example:{title:"比の和で全体を分ける",prompt:m`線分 $AB$ を $AP:PB=3:5$ に内分する点 $P$ を作ります。補助の半直線に同じ長さを何回取りますか。`,steps:[
    {title:"",text:m`全体は $3+5=8$ 区間です。$A$ から直線 $AB$ 上にない半直線を引き、コンパスで同じ長さを $8$ 回取ります。`,drawing:{kind:"compass",task:{kind:"ratio",angle:0,count:8,part:3,step:0}}},
    {title:"",text:m`三つ目の印を $D$、最後を $C$ とします。$C,B$ を結び、$D$ を通る $CB$ の平行線と $AB$ の交点を $P$ とします。`,drawing:{kind:"compass",task:{kind:"ratio",angle:0,count:8,part:3,step:1}}},
    {title:"",text:m`$DP\parallel CB$ より $\triangle ADP\sim\triangle ACB$。$AP:AB=AD:AC=3:8$ です。残りの $5$ 区間が $PB$ に当たるので、$AP:PB=3:5$ です。`,drawing:{kind:"compass",task:{kind:"ratio",angle:0,count:8,part:3,step:2}}},
  ]}}
 ],sections[0]),
 T("construction-tangents","円の接線の作図","接点で半径に垂直になることを使って、接線を引きます。",[
 "円上の点が接点として分かっているなら、その点で半径に垂線を作れば接線です。",
 "円外の点から引く場合は、接点そのものを見つける必要があります。中心と外点を直径の両端とする円を描くと、元の円との交点で直角ができます。",
 "外点からは二本の接線が引けます。円上なら一本、円内からは引けません。点の位置の条件を確認してから作図します。"
 ],"求める接点で、半径と接線の直角を作ります。",[
 {...S("construct-tangent-at","円上の点で垂線を作る","接点が分かっているときは半径から始めます。",tangents("tangent-point")),
  example:{title:"接点が分かるとき",prompt:m`中心 $O$ の円で、円周上の点 $T$ に接線を引きます。どの直線に垂線を引きますか。`,steps:[
    {title:"",text:m`接線は接点で半径に垂直です。まず直線 $OT$ を引きます。`,drawing:{kind:"compass",task:{kind:"tangent-point",angle:0,far:false,step:0}}},
    {title:"",text:m`$T$ を中点にするため、中心 $T$ の円と直線 $OT$ の交点を $A,B$ とします。$A,B$ を中心に、$AT$ より大きい同じ半径で円弧を描きます。`,drawing:{kind:"compass",task:{kind:"tangent-point",angle:0,far:false,step:1}}},
    {title:"",text:m`二つの交点を結ぶ直線は $AB$ の垂直二等分線です。中点 $T$ を通り、$OT$ に垂直なので接線です。`,drawing:{kind:"compass",task:{kind:"tangent-point",angle:0,far:false,step:2}}},
  ]}},
 {...S("construct-tangent-from","直径に対する直角を使う","中心と外点を結ぶ線分の中点が、補助円の中心です。",tangents("tangent-outside")),
  example:{title:"接点を探すとき",prompt:m`中心 $O$ の円に外点 $P$ から接線を引きます。中心 $O$、半径 $OP$ の円との交点を接点にできますか。`,steps:[
    {title:"",text:m`半径の違う同心円なので交わりません。接点で直角を作るには $OP$ を直径にします。$OP$ の垂直二等分線で中点 $M$ を取ります。`,drawing:{kind:"compass",task:{kind:"tangent-outside",angle:0,far:false,step:0}}},
    {title:"",text:m`中心 $M$、半径 $MO$ の円を描き、元の円との交点を $T,U$ とします。$PT,PU$ を引きます。`,drawing:{kind:"compass",task:{kind:"tangent-outside",angle:0,far:false,step:1}}},
    {title:"",text:m`直径 $OP$ に対して $\angle OTP=\angle OUP=90^\circ$。$PT,PU$ は接点で半径に垂直なので、どちらも接線です。`,drawing:{kind:"compass",task:{kind:"tangent-outside",angle:0,far:false,step:2}}},
  ]}}
 ],sections[0]),
 T("space-lines","空間の二直線","同じ平面にあるかどうかも確かめ、二直線の位置を調べます。",[
 s.cubeIntro,
 "異なる二直線が同じ平面内にあれば、交わるか平行です。同じ平面内になく、交わらず平行でもない場合を「ねじれの位置」といいます。",
 "見取図は立体を平面へ写した図です。図上で線が交差しても、空間で同じ点を通るとは限りません。線分が離れているというだけでも判定できません。"
 ],"平行・共有点・同じ平面という三つの観点で確かめます。",[
 {...S("edge-position","辺を含む直線を分類する","対応する辺、共通の端点、属する面を調べます。",[["AB","EF"],["AD","EH"],["AD","AB"],["AD","BF"],["BC","FG"],["BC","CD"],["BC","AE"],["AB","CG"],["CD","EF"]].map(([a,b])=>s.lines(a,b))),
  example:{title:"底面の辺を使って比べる",prompt:m`直方体の底面 $ABCD$ の真上に順に $E,F,G,H$ があります。直線 $AB$ と $GH$ は平行ですか。`,steps:[
    {title:"",text:m`$GH$ の真下は $CD$。$GH\parallel CD$、$CD\parallel AB$ より、$GH$ と $AB$ は平行です。`,drawing:{kind:"box",task:{kind:"lines",first:"AB",second:"GH"}}},
  ]}},
 // The main AC/FH proof uses two of the pairs assessed later. Use a
 // different face for help so neither of those conclusions is supplied.
 {...S("diagonal-position","対角線の位置も確かめる","上下面の線は、見取図の重なりだけで交点を決めません。",[["AC","FH"],["AC","EG"],["BD","FH"],["AC","BD"],["EG","FH"],["AF","BE"],["AH","DE"],["AC","EF"],["BD","FG"]].map(([a,b])=>s.lines(a,b))),repairExample:s.lines("BG","CF"),
  example:{title:"交わるのはどの線か",prompt:m`直方体の底面 $ABCD$ の真上に順に $E,F,G,H$ があります。直線 $BD$ と $EG$ は交わりますか。`,steps:[
    {title:"",text:m`平行な上下面にあり交わりません。$EG$ の真下の $AC$ は $BD$ と交わるので、向きも違い、ねじれの位置です。`,drawing:{kind:"box",task:{kind:"lines",first:"BD",second:"EG"}}},
  ]}}
 ],sections[1]),
 T("space-lines-planes","直線と平面・二平面","面に対して平行・垂直といえる条件を確かめます。",[
 s.cubeIntro,
 "直線と平面は、直線が平面に含まれる、一点で交わる、交わらず平行という三つに分けます。一点で交わる場合の特別なものが垂直です。",
 "平面への垂直を示すには、その平面内で交わる二本の直線の両方に垂直であることを使います。一方の直線との直角だけでは不十分です。",
 "二平面が交わるとき、交線上の一点からそれぞれの面内で交線に垂線を引き、その二本の角で二面の角を測ります。"
 ],"面内の一本だけでなく、交わる二本の直線との関係を見ます。",[
 {...S("line-plane","面に含まれる・平行・交わるを分ける","一点で交わる場合も、垂直かどうかは別に確かめます。",[
 s.linePlane("AE","ABCD","垂直","$AE$ は、底面内で交わる $AB,AD$ の両方に垂直です。"),
 s.linePlane("BF","ABCD","垂直","$BF$ は、底面内で交わる $BA,BC$ の両方に垂直です。"),
 s.linePlane("CG","ABCD","垂直","$CG$ は、底面内で交わる $CB,CD$ の両方に垂直です。"),
 s.linePlane("EF","ABCD","平行","$EF$ は上面にあり、底面とは交わりません。したがって底面に平行です。"),
 s.linePlane("GH","ABCD","平行","$GH$ は上面にあり、底面とは交わりません。したがって底面に平行です。"),
 s.linePlane("BC","ABCD","含まれる","$B,C$ がともに底面上にあるので、直線 $BC$ 全体が底面に含まれます。"),
 s.linePlane("AF","ABCD","一点で交わるが、垂直ではない","$A$ は底面上、$F$ は底面の外なので、交点は $A$ だけです。直角三角形 $ABF$ の $\\angle BAF$ は鋭角です。$AF$ は底面上の $AB$ に垂直でないので、底面にも垂直ではありません。"),
 s.linePlane("DH","ABCD","垂直","$DH$ は、底面内で交わる $DA,DC$ の両方に垂直です。"),
 s.linePlane("AD","ABCD","含まれる","$A,D$ が底面内にあるので、直線全体が底面に含まれます。")
 ]),
  example:{title:"直角をもう一つ探す",prompt:m`直方体の辺 $DH$ が底面 $ABCD$ に垂直だと示すには、$DA$ のほかにどの辺との直角を確かめますか。`,steps:[
    {title:"",text:m`$DH\perp DC$ です。底面で交わる $DA,DC$ の両方に垂直なので、$DH$ は底面に垂直です。`,drawing:{kind:"box",task:{kind:"line-plane",edge:"DH",face:"ABCD"}}},
  ]}},
 {...S("two-planes","二平面の平行と垂直","向かい合う二面は、広げても交わらないので平行です。交わる二面では、交線に各面内で垂直な二本を取り、その角を調べます。",[["ABCD","EFGH",0],["ABFE","BCGF",1],["ABCD","BCGF",1],["ABFE","DCGH",0],["ADHE","BCGF",0],["EFGH","ABFE",1],["EFGH","ADHE",1],["ABFE","ADHE",1],["BCGF","DCGH",1]].map(([a,b,c])=>s.planes(String(a),String(b),!!c))),
  example:{title:"交線に沿って見る",prompt:m`直方体の面 $ABCD$ と面 $ADHE$ のなす角を、頂点 $A$ の角で表すと？`,steps:[
    {title:"",text:m`交線 $AD$ に垂直な辺を各面で取ると $AB$ と $AE$。二面の角は $\angle BAE=90^\circ$ で、二面は垂直です。`,drawing:{kind:"box",task:{kind:"planes",first:"ABCD",second:"ADHE"}}},
  ]}}
 ],sections[1]),
 T("space-angle-distance","空間の角と距離","垂線の足や正射影を取り、必要な直角三角形を見つけます。",[
 s.cubeIntro,
 "点から平面までの距離は、平面への垂線の長さです。斜めに結んだ線分の長さと区別します。",
 m`直線が平面に斜めに交わるとき、なす角は、その直線と平面への正射影（垂直に写した影）がつくる小さい方の角です。平面に垂直なら $90^\circ$、平行または平面内にあるなら $0^\circ$ です。見取図で近くに見える辺を選ぶのではなく、垂線の足から影を決めます。`
 ],"まず垂線の足を決め、点への距離・面への距離・角を区別します。",[
 {...S("space-distance","斜めの距離と垂直距離を分ける","三平方を使う面を、立体から取り出します。",[[3,4],[5,12],[6,8],[8,15],[7,24],[9,12],[12,16],[10,24],[20,21]].map(([a,h])=>s.spaceDistance(a,h))),
  example:{title:"斜めの長さを高さにできるか",prompt:m`直方体の底面の一辺が $AB$ で、$A$ の真上に $E$ があります。$AB=12,AE=9$。$EB$ は高さよりいくつ長いですか。`,steps:[
    {title:"",text:m`底面に垂直な $EA$ が最短で、高さは $EA=9$ です。`,drawing:{kind:"box",task:{kind:"distance",base:12,height:9}}},
    {title:"",text:m`直角三角形 $EAB$ の斜辺は $EB=\sqrt{12^2+9^2}=15$。高さより $15-9=6$ 長くなります。`},
  ]}},
 {...S("space-projection","正射影との角を選ぶ","上下を結ぶ辺が底面への垂線です。",[["G","A","C"],["H","B","D"],["E","C","A"],["F","D","B"],["F","A","B"],["E","B","A"],["G","B","C"],["H","C","D"],["G","D","C"]].map(([a,b,c])=>s.projection(a,b,c))),
  example:{title:"角の頂点はどこか",prompt:m`直方体の底面 $ABCD$ の真上に順に $E,F,G,H$ があります。$DF$ と底面への正射影のなす角を $\angle DFB$ と書いてよいですか。`,steps:[
    {title:"",text:m`$F$ を底面に垂直に下ろすと $B$ です。$D$ は動かないので、$DF$ の正射影は $DB$ です。`,drawing:{kind:"box",task:{kind:"projection",top:"F",bottom:"D",foot:"B"}}},
    {title:"",text:m`$DF$ と $DB$ が出会う $D$ が頂点です。求める角は $\angle FDB$。$\angle DFB$ は垂線 $FB$ との角です。`},
  ]}}
 ],sections[2]),
 T("solid-sections","立体の切り口","同じ面にある点を結び、切り口を順に描きます。",[
 s.cubeIntro,
 "一つの平面で切ったとき、各面に現れる切り口の辺は線分です。同じ面にある切断面上の二点を見つけ、その二点を結ぶところから始めます。",
 "隣の面へ移り、最初の点まで閉じた図形になったか確かめます。異なる面にある点を、理由なく斜めに結んではいけません。",
 "底面に平行な平面で切る場合は、各側面で同じ高さの点を結びます。四点が同じ平面にある理由も、底面との平行から説明します。"
 ],"各線分がどの面にあるかを確認しながら、閉じた切り口を描きます。",[
 {...S("corner-section","一つの頂点に近い三点を結ぶ","三つの隣り合う面で、それぞれ二点ずつ結びます。",range(9,2).map(n=>s.cut(n))),
  example:{title:"中点を結ぶと一辺は半分か",prompt:m`一辺 $12$ の立方体で、三辺 $AB,AD,AE$ の中点を順に $P,Q,R$ とします。切り口 $PQR$ の一辺は $6$ ですか。`,steps:[
    {title:"",text:m`平面 $ABD$ で $PQ$、平面 $ADE$ で $QR$、平面 $AEB$ で $RP$ を結びます。`,drawing:{kind:"box",task:{kind:"section",side:12,parallel:false}}},
    {title:"",text:m`長さ $6$ なのは $AP,AQ,AR$ です。切り口の三辺はどれも直角二等辺三角形の斜辺。切り口は一辺 $6\sqrt2$ の正三角形です。`,tex:m`PQ=\sqrt{6^2+6^2}=6\sqrt2`},
  ]}},
 {...S("parallel-section","同じ高さの四点を結ぶ","底面に平行な切り口は、側面内でも底辺に平行です。",range(9,2).map(n=>s.cut(n,false))),
  example:{title:"変わるのは高さか一辺か",prompt:m`一辺 $12$ の立方体で、縦の四辺の中点を通る切り口の一辺は $6$ ですか。`,steps:[
    {title:"",text:m`$6$ は底面からの高さ。切り口は底面を真上に $6$ だけ平行移動した正方形なので、一辺は $12$ のままです。`,drawing:{kind:"box",task:{kind:"section",side:12,parallel:true}}},
  ]}}
 ],sections[2]),
 T("polyhedron-counts","多面体の頂点・辺・面","見えない部分も含め、重複しないように数えます。",[
 "角柱は二つの底面とそれらをつなぐ辺、角錐は底面と一つの頂点へつなぐ辺に分けて数えます。見取図の線の本数だけを数えてはいけません。",
 m`凸多面体には、頂点数 $V$、辺数 $E$、面数 $F$ について $V-E+F=2$ が成り立ちます。これがオイラーの多面体の関係式です。`,
 m`一面を外し、残りを重ならない平面の網として表します。外した面を外側の領域として数えると、頂点・辺・領域の数は元の $V,E,F$ と同じです。`,
 m`二領域を隔てる辺を除くと、辺と領域が一つずつ減り、$V-E+F$ は変わりません。内側の領域がなくなるまで続けます。`,
 m`残る枝状の図では、端の頂点と辺を一組ずつ除きます。このときも $V-E+F$ は不変。最後は頂点一つと外側の領域一つなので、値は $2$ です。凸という条件を外し、穴のある立体にそのまま使うことはできません。`
 ],"底面と側面に分けて数え、凸多面体では関係式でも確かめます。",[
 {...S("prism-count","二つの底面と側面に分ける","上下で対応する頂点と辺を整理します。",[3,12,5,6,7,8,9,10,11].map(n=>s.polyhedron(n))),
  example:{title:"五角柱を作って数える",prompt:m`五角柱の辺は上下の五角形の $10$ 本だけですか。頂点と面も数えましょう。`,steps:[
    {title:"",text:m`上下の頂点を結ぶ辺があと $5$ 本あります。頂点は上下に $5$ 個ずつ。底面の各辺に側面が一枚ずつ付きます。`,drawing:{kind:"solid-counts",task:{mode:"prism"}}},
  ]}},
 {...S("pyramid-count","底面と一つの頂点に分ける","底面の各頂点から、上の頂点へ一本ずつ辺が伸びます。",range(9,3).map(n=>s.polyhedron(n,true))),
  example:{title:"上面を一点に縮める",prompt:m`五角柱の上面を一点に縮めて五角錐にします。頂点・辺・面はそれぞれいくつ残りますか。`,steps:[
    {title:"",text:m`上の $5$ 頂点は一つにまとまり、上面とその $5$ 辺は消えます。側面は三角形に変わり、枚数は $5$ 枚のままです。`,drawing:{kind:"solid-counts",task:{mode:"pyramid"}}},
  ]}},
 {...S("euler-count","不足する個数を関係式で求める","使う式は凸多面体の頂点・辺・面の関係です。",[[6,5],[8,6],[5,5],[4,4],[10,7],[12,8],[7,7],[8,8],[14,9]].map(([v,f])=>s.euler(v,f))),
  example:{title:"頂点が同じ数なら辺も同じか",prompt:m`頂点が $6$ 個、面が $8$ 枚の凸多面体です。五角錐と頂点の数が同じなら、辺も $10$ 本ですか。`,steps:[
    {title:"",text:m`オイラーの関係式 $V-E+F=2$ に、頂点 $6$ 個と面 $8$ 枚を入れます。`,tex:m`6-E+8=2\quad\Rightarrow\quad E=12`},
    {title:"",text:m`例えば、正方形の上下に頂点がある八面体です。正方形の $4$ 辺と、上下の頂点へ伸びる辺が $4$ 本ずつあります。`,drawing:{kind:"solid-counts",task:{mode:"octahedron"}}},
  ]}}
 ],sections[2])
];
// Keep every ready/review question, while showing only preparation used by this lesson.
for(const bank of mathASpaceTopics){
 const slug=bank.lesson.slug;
 bank.lesson.warmupIds=slug==="ma-construction-division"?[slug+"-ratio-prep-1-v1"]:[];
}
const planeHelp=mathASpaceTopics.find(b=>b.lesson.slug==="ma-space-lines-planes")!;
for(const key of [4,5,6]){
 const example=planeHelp.skills[0].items[key-1];
 addRepairExample(mathASpaceTopics,"ma-space-lines-planes","line-plane",example);
}
addRepairExample(mathASpaceTopics,"ma-space-lines-planes","two-planes",s.planes("ABCD","ABFE",true));
addRepairExample(mathASpaceTopics,"ma-space-lines","edge-position",s.lines("AB","BC"));
addRepairExample(mathASpaceTopics,"ma-space-lines","edge-position",s.lines("AB","CG"));
addRepairExample(mathASpaceTopics,"ma-space-lines","diagonal-position",s.lines("AC","EG"));
addRepairExample(mathASpaceTopics,"ma-space-lines","diagonal-position",s.lines("AC","BD"));
const check=chapterCheck("作図と空間図形","ma-space-construction-check",mathASpaceTopics,sections,mathAOpening.construction,{
 "ma-space-lines-planes-line-plane":[1,3,5,6,7,8],
 "ma-space-lines-edge-position":[1,2,3,4,7,8],
 "ma-space-lines-diagonal-position":[1,2,3,4,7,8]
},{
 "ma-construction-division-construct-ratio":{...checkPartition(2,5,false),review:checkPartition(3,4,true)},
 "ma-space-lines-edge-position":{...s.checkParallelEdges(true),review:s.checkParallelEdges(false)},
 "ma-solid-sections-corner-section":{...s.sectionPerimeter(6),review:s.sectionPerimeter(4)}
},{
 "ma-construction-bisectors-construct-segment":segmentBisector("ほぼ縦で右上がりの",75),
 "ma-construction-bisectors-construct-angle":angleBisector("左に開く鈍角",180,104)
});
export const mathAChapter4Lessons=[...mathASpaceTopics.map(b=>b.lesson),{
 ...check.lesson,
 basicsTitle:"一本の線を引ける理由",
 description:"等距離な点や同じ面にある点を探します。",
 introduction:["二つの円が交わる点は、両方の半径の条件を同時に満たします。","立体の切り口では、同じ面上の二点を結ぶと一辺が決まります。"],
 rule:"見取図で交差する二直線が空間でも交わるには、同じ平面上にある必要があります。"
}];
export const mathAChapter4Exercises=[...mathASpaceTopics.flatMap(b=>b.exercises),...check.exercises];
