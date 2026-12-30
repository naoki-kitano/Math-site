import {sideProduct} from "./side-ratios";
import {menelausExample,remainingRatio} from "../lib/triangle-ratios";
import {fraction} from "../lib/exact-tex";
import type {FormulaLesson,FormulaStep} from './formula-correspondence';
const m=String.raw;
const diagram=(kind:string,stage:number)=>({kind:'ma-geometry-'+kind,stage,animated:false,...(['converse','ceva','menelaus'].includes(kind)?{beforeText:true}:{})});
const s=(label:string,text:string,formulas:string[]=[],kind?:string,stage=0):FormulaStep=>({label,text,formulas,...(kind?{diagram:diagram(kind,stage)}:{})});
const blue=(tex:string)=>m`{\color{#176c82}{${tex}}}`;
const gold=(tex:string)=>m`{\color{#936114}{${tex}}}`;
const {bd,dc,ce,ea}=menelausExample;
const {af,fb}=remainingRatio(menelausExample);
const knownRatios=m`$BD:DC=${bd}:${dc}$、$CE:EA=${ce}:${ea}$`;
const thirdRatio=m`AF:FB=${af}:${fb}`;
function compareSides(kind:'ceva'|'menelaus'):FormulaStep[]{
 const outside=kind==='menelaus';
 return [
  {...s('三辺で比べる長さ',m`三角形 $ABC$ で ${knownRatios}。$AF:FB$ は？`,[],kind,0),
   condition:outside?m`$D,E$ は辺 $BC,CA$ の内点、$F$ は $AB$ の $B$ 側延長上。$D,E,F$ は一直線上です。`:
    m`$D,E,F$ は辺 $BC,CA,AB$ の内点。$AD,BE,CF$ は一点で交わります。`},
  {label:'辺を順にたどる',text:outside?
    m`$B\to C\to A\to B$ の順に辺をたどります。最後は $A$ から $F$ まで進み、$B$ に戻ります。`:
    m`$B\to C\to A\to B$ と巡り、各辺で先に通る部分を分子にします。`,
   formulas:[outside?m`AF=AB+BF`:m`AF+FB=AB`],diagram:{...diagram(kind,1),animated:true}},
  {label:'比の積を使う',text:outside?
    m`$D,E,F$ が一直線上なので、メネラウスの定理で三つの比の積は $1$ です。`:
    m`$AD,BE,CF$ が一点で交わるので、チェバの定理で三つの比の積は $1$ です。`,
   formulas:[
    sideProduct(m`\frac{BD}{DC}`,m`\frac{CE}{EA}`,m`\frac{AF}{FB}`),
    sideProduct(fraction(bd,dc),fraction(ce,ea),m`\frac{AF}{FB}`),
    m`\frac{AF}{FB}=${fraction(af,fb)}\quad\Rightarrow\quad ${thirdRatio}`,
   ],condition:outside?m`$AF$ は $FB$ を含むので、$AF:FB$ は前の数が大きくなります。`:
    m`初めの二つの積は $${fraction(fb,af)}$。これに逆数を掛けると $1$ です。`},
 ];
}
export const mathAGeometryCorrespondence:Record<string,FormulaLesson>={
 'ma-figure-angles':{title:'三つの角を内角の和へ',goal:'求める角を三角形の内角に対応させます。',check:'',steps:[
  s('三角形の内角をそろえる',m`$\angle A=50^\circ,\angle B=60^\circ$。三角形 $ABC$ の残る $\angle C$ を求めます。`,[], 'angles',0),
  s('三つで平角になる',m`頂点 $C$ を通り $AB$ に平行な線を引くと、錯角で $A,B$ の角を移せます。三つの角が一直線に並びます。`,[], 'angles',1),
  s('分かっている角を引く','三つの内角の和から、分かっている二つを引きます。',[m`\angle C=180^\circ-(50^\circ+60^\circ)=70^\circ`]),
  s('条件から角を決める','対頂角は二直線が交われば等しくなります。同位角・錯角を等しいとするには、二直線が平行であることが必要です。')
 ]},
 'ma-congruence-similarity':{title:'頂点から辺の対応へ',goal:'相似な三角形の対応をそろえます。',check:'',steps:[
  s('同じ位置の頂点',m`$\triangle ABC\sim\triangle DEF$ の文字の順序が、頂点の対応を表します。`,[], 'correspondence',0),
  s('二つの頂点で一つの辺',m`$A$ の相手は $D$、$B$ の相手は $E$。両端をたどると、$AB$ の相手は $DE$ です。`,[], 'correspondence',1),
  s('次の辺も同じ順序',m`$B\leftrightarrow E$、$C\leftrightarrow F$ から、辺 $BC$ に対応するのは $EF$ です。`,[], 'correspondence',2),
  s('同じ倍率を使う',m`$AB=4,DE=10,BC=6$ なら、二組とも同じ相似比です。`,[m`\frac{${blue('DE')}}{${blue('AB')}}=\frac{${gold('EF')}}{${gold('BC')}}`,m`\frac{10}{4}=\frac{EF}{6}\quad\Rightarrow\quad EF=15`]),
  s('合同をいうための条件','二辺が等しいだけでは、その間の角を変えられます。二辺とその間の角もそれぞれ等しければ、合同といえます。')
 ]},
 'ma-parallel-ratios':{title:'部分を合わせて全体へ',goal:'平行線から相似比を作ります。',check:m`$D,E$ は辺 $AB,AC$ の内部、$DE\parallel BC$ です。`,steps:[
  s('部分と全体',m`$AD=2,DB=3,AC=10$ のとき、$AE,EC$ を求めます。まず、相似比に使う辺全体の長さ $AB$ を求めます。`,[m`AB=AD+DB=2+3=5`], 'parallel',0),
  s('小さい三角形と大きい三角形',m`同位角と共通角が等しいので $\triangle ADE\sim\triangle ABC$。$AD$ の相手は全体の $AB$ です。`,[], 'parallel',1),
  s('同じ役割の比をそろえる',m`全体 $AC$ が分かるので、$AE:AC$ に対応する $AD:AB$ を使います。`,[m`\frac{${blue('AD')}}{${gold('AB')}}=\frac{${blue('AE')}}{${gold('AC')}}`,m`\frac25=\frac{AE}{10}\quad\Rightarrow\quad AE=4`]),
  s('残りの部分',m`$EC=AC-AE=6$。部分どうしの比 $AE:EC=2:3$ と、部分・全体の比 $AE:AC=2:5$ を区別します。`)
 ]},
 'ma-area-ratios':{title:'高さが同じなら、底辺の比',goal:'長さの比と面積比を区別します。',check:'',steps:[
  s('高さを一本で表す',m`辺 $BC$ を $BD:DC=2:3$ に分ける点を $D$ とします。$\triangle ABD$ と $\triangle ADC$ の高さは、どちらも $A$ から直線 $BC$ までの距離です。`,[], 'area',0),
  s('共通の量が消える',m`面積を角括弧で表します。高さ $h$ が同じなので、面積の比には底辺の比だけが残ります。`,[m`[ABD]:[ADC]`,m`=\left(\frac12 BDh\right):\left(\frac12 DCh\right)=2:3`], 'area',1),
  s('相似なら高さも変わる',m`今度は相似比が $2:3$ の二つの三角形です。面積を $S_1,S_2$ とします。対応する底辺の比も、高さの比も $2:3$ です。`,[], 'area',2),
  s('二つの倍率を掛ける','三角形の面積は底辺と高さの積の半分です。共通の半分は比で消えるので、底辺の比と高さの比を掛けます。',[m`S_1:S_2=(2\times2):(3\times3)=4:9`])
 ]},
 'ma-triangle-sides-angles':{title:'辺と向かいの角',goal:'三角形の成立と角の大小を確かめます。',check:'辺の長さは正です。',steps:[
  s('等号では一直線',m`長さ $2,3,5$ では、短い二辺をつないでも一直線になるだけです。`,[m`2+3=5`], 'triangle',0),
  s('三角形になる範囲',m`正の三辺を長さ順にすると、短い二辺の和が最長辺より大きいことが必要十分です。`,[m`2+3>4`], 'triangle',1),
  s('辺の向かいの頂点',m`次は $AB=3,BC=4,CA=5$ の三角形です。最長辺 $CA$ の両端にない頂点は $B$ です。`,[], 'triangle',2),
  s('大小を対応させる',m`長い辺の向かいの角ほど大きいので、最大の角は $\angle B$ です。`,[m`AB<BC<CA`,m`\angle C<\angle A<\angle B`],'triangle',2)
 ]},
 'ma-angle-bisector':{title:'内側は和、外側は差',goal:'二等分線の比を元の辺の長さに結び付けます。',check:'',steps:[
  s('内側の二つの部分',m`$\angle A$ の二等分線と辺 $BC$ の交点を $D$ とします。$BC$ は、$A$ から出る二辺と同じ比に分かれます。`,[m`BD:DC=AB:AC=2:3`], 'bisector',0),
  s('比の和に全体を当てる',m`$BD$ と $DC$ をつなぐと $BC$ です。長さ $10$ が比の和 $2+3=5$ に当たるので、一目盛りは $2$ です。`,[m`BD=2\times2=4`,m`DC=3\times2=6`], 'bisector-units',0),
  s('外点から同じ方向に測る',m`今度は $A$ の外角の二等分線と直線 $BC$ の交点を $E$ とします。$BE<CE$ なので、$E$ は $B$ 側の延長上です。`,[m`BE:CE=AB:AC=2:3`], 'bisector',1),
  s('比の差に元の辺を当てる',m`$E$ から測ると、$CE$ と $BE$ の差が $BC$ です。比の差 $3-2=1$ に長さ $10$ が当たります。`,[m`CE-BE=10`,m`BE=20,\qquad CE=30`], 'bisector-units',1)
 ]},
 'ma-centroid':{title:'重心が中線を分ける比',goal:'重心の比と測る線分を対応させます。',check:m`$G$ は重心、$D$ は辺 $BC$ の中点です。`,steps:[
  {...s('頂点から中点へ',m`辺 $BC$ の中点を $D$ とします。重心 $G$ は中線 $AD$ を、$AG:GD=2:1$ に分けます。`,[], 'centroid',0),condition:''},
  s('部分から全体へ',m`$AG$ は二つ分、$GD$ は一つ分。中線全体 $AD$ は三つ分です。`,[], 'centroid',1),
  s('与えられた長さを置く',m`例えば $AD=30$ なら、三つ分が $30$。一つ分は $10$ です。`,[m`AG=\frac23\times30=20`,m`GD=\frac13\times30=10`]),
  s('中点側が分かる場合',m`$GD=t$ と分かっていれば、それが一つ分です。頂点側と全体を組み立てます。`,[m`AG=2t,\qquad AD=3t`])
 ]},
 'ma-incenter-circumcenter':{title:'何までの距離か',goal:'内心と外心の距離を見分けます。',check:'',steps:[
  s('内心から辺へ',m`内心 $I$ から三辺に垂線を下ろすと、三本とも内接円の半径になります。`,[], 'centers',0),
  s('外心から頂点へ',m`外心 $O$ から三頂点へ引いた線分は、同じ外接円の半径です。`,[m`OA=OB=OC`], 'centers',1),
  s('直角三角形では',m`斜辺 $AC$ を直径とする円は、直角の頂点 $B$ を通ります。外心 $O$ は $AC$ の中点、半径は $AC$ の半分です。`,[], 'centers',2)
 ]},
 'ma-ceva':{title:'三辺を同じ向きに巡る',goal:'辺の各部分を分子と分母に対応させます。',check:'',steps:compareSides('ceva')},
 'ma-menelaus':{title:'外点を通るときの比',goal:'外点を含む三つの比をそろえます。',check:'',steps:compareSides('menelaus')},
 'ma-geometry-converses':{title:'同じ比で点の位置を変える',goal:'定理とその逆を区別します。',check:'',steps:[
  s('分かっていること',m`$\triangle ABC$ の辺 $BC,CA$ の内点を $D,E$、直線 $AB$ 上の点を $F$ とします。${knownRatios}、$${thirdRatio}$。三つの比を掛けます。`,[m`${fraction(bd,dc)}\cdot ${fraction(ce,ea)}\cdot ${fraction(af,fb)}=1`]),
  s('三辺の内部なら',m`比の積が $1$ で、$D,E,F$ が各辺の内部なら、チェバの定理の逆から $AD,BE,CF$ は一点で交わります。`,[], 'converse',0),
  s('内点二つと外点一つなら',m`$F$ だけを $B$ 側の延長上に取り直し、$${thirdRatio}$ にします。積は同じ $1$。メネラウスの定理の逆より、$D,E,F$ は一直線上です。`,[], 'converse',1),
  s('積が一でなければ',m`三直線が一点で交わる場合も、三点が一直線上に並ぶ場合も、定理から比の積は必ず $1$ です。積が $1$ でなければ、どちらも起こりません。`)
 ]},
 'ma-inscribed-angle':{title:'同じ弧を見る二つの角',goal:'中心角と円周角が見込む弧をそろえます。',check:'',steps:[
  s('角の両端をたどる',m`円周角 $\angle ACB$ の二辺が円に届く点は $A,B$。頂点 $C$ を含まない弧 $AB$ を選びます。`,[], 'arc',0),
  s('中心から同じ両端へ',m`同じ弧 $AB$ を見込む中心角が $50^\circ$ なら、円周角はその半分です。`,[m`\angle ACB=\frac{50^\circ}{2}=25^\circ`], 'arc',1),
  s('頂点が反対側なら',m`短い弧 $AB$ 上に点 $D$ を取ると、$\angle ADB$ は長い弧を見込みます。二つの弧で一周なので、円周角の和は $180^\circ$ です。`,[m`\angle ADB=180^\circ-25^\circ=155^\circ`], 'arc',2)
 ]},
 'ma-cyclic-quadrilateral':{title:'対角が見込む弧',goal:'対角の和が平角になる理由を確かめます。',check:'',steps:[
  s('一方の対角から弧を見る',m`円に内接する四角形 $ABCD$ で、向かい合う $\angle A$ と $\angle C$ の和を考えます。$\angle A$ が見込むのは弧 $BCD$ です。`,[], 'cyclic',0),
  s('向かいの角から残りを見る',m`$\angle C$ が見込む弧 $BAD$ と合わせると、一周になります。`,[], 'cyclic',1),
  s('一周の半分',m`円周角は、それぞれの弧に対する中心角の半分です。`,[m`\angle A+\angle C=\frac{360^\circ}{2}=180^\circ`]),
  s('逆を使う場合',m`凸四角形で向かい合う二角の和が $180^\circ$ なら、四点は同じ円周上にあります。`)
 ]},
 'ma-circle-tangent':{title:'半径から直角を作る',goal:'接線の長さを三平方の定理に対応させます。',check:'',steps:[
  s('接点と中心を結ぶ',m`円外の点 $P$ からの接点を $T$ とします。半径 $OT$ を引くと、接線 $PT$ と直角になります。`,[], 'tangent',0),
  s('斜辺を確かめる',m`$OP=5,OT=3$。直角の向かいにある $OP$ が斜辺で、求める $PT$ は残る一辺です。`,[], 'tangent',1),
  s('対応する辺を式に置く',m`三平方の定理より $PT^2+OT^2=OP^2$。長さなので正の平方根を取ります。`,[m`PT^2=5^2-3^2=16`,m`PT=4`]),
  s('もう一本の接線',m`もう一つの接点を $U$ とします。直角三角形 $OTP,OUP$ は斜辺 $OP$ が共通で半径も等しいので合同です。対応する接線の長さは $PT=PU$ です。`,[], 'tangent',2)
 ]},
 'ma-tangent-chord':{title:'接線の向きと円周角',goal:'接弦角に対応する円周角を選びます。',check:m`$A,B,C$ は円上の異なる点です。`,steps:[
  s('弦を先に選ぶ',m`円周角 $ACB$ の両端は $A,B$。対応させる接線との角も、この弦 $AB$ を一辺にします。`,[], 'tangent-chord',0),
  s('接線の半直線を選ぶ',m`接線のうち、直線 $AB$ を挟んで $C$ と反対側にある半直線を $AT$ とすると、$\angle TAB=\angle ACB$ です。`,[], 'tangent-chord',1),
  s('反対向きの半直線',m`図のように $\angle TAB=50^\circ$ とします。$AS$ は $AT$ の反対向きなので、二つの接弦角の和は $180^\circ$ です。`,[m`\angle SAB=180^\circ-50^\circ=130^\circ`], 'tangent-chord',2)
 ]},
 'ma-power-of-point':{title:'同じ起点から測る積',goal:'割線の全長を作ってから方べきに対応させます。',check:'',steps:[
  s('円内の交点から両端へ',m`二つの弦 $AB,CD$ が円内の点 $P$ で交わります。各弦の両端までを、どちらも $P$ から測ります。`,[], 'power',3),
  s('相似の比を積に直す',m`$P$ の対頂角と、弧 $BC$ に対する円周角が等しいので $\triangle APC\sim\triangle DPB$。相似比を積に直します。`,[m`\frac{PA}{PD}=\frac{PC}{PB}`,m`PA\cdot PB=PC\cdot PD`], 'power',3),
  s('二つの部分から全長へ',m`円外の $P$ から順に $A,B$ と交わる割線で、$PA=3$、$AB=5$。遠い交点までの長さを求めます。`,[m`PB=PA+AB=3+5=8`], 'power',0),
  s('同じ起点の二組を対応',m`もう一本の割線が円と順に $C,D$ で交わります。$P$ の角は共通で、弧 $AC$ に対する円周角も等しいので $\triangle PBC\sim\triangle PDA$。`,[m`\frac{PB}{PD}=\frac{PC}{PA}`,m`${blue('PA')}\cdot${gold('PB')}=${blue('PC')}\cdot${gold('PD')}`], 'power',1),
  s('残る長さを求める',m`$PC=2$ なら、$PA\cdot PB=3\times8$ をもう一方の積へ入れます。`,[m`3\times8=2\times PD\quad\Rightarrow\quad PD=12`]),
  s('接線の場合',m`接線 $PT$ を引くと、接弦定理より $\angle PTA=\angle PBT$。$P$ の角も共通なので $\triangle PTA\sim\triangle PBT$。`,[m`PT:PB=PA:PT`,m`PT^2=3\times8=24\ \Rightarrow\ PT=2\sqrt6`], 'power',2)
 ]},
 'ma-two-circles':{title:'半径の和と差',goal:'中心間距離を二つの境界と比べます。',check:'半径は正です。中心と半径がともに同じ場合は、同じ円です。',steps:[
  s('外側で触れるとき',m`半径 $5,2$ の円が外接すると、接点を挟んだ二つの半径で中心間をつなぎます。`,[m`d=5+2=7`], 'circles',0),
  s('内側で触れるとき',m`内接では、大きい半径から小さい半径を除いた長さが中心間距離です。`,[m`d=5-2=3`], 'circles',1),
  s('二つの境界の間',m`中心間距離が差より大きく、和より小さいと二点で交わります。境界より外なら交わりません。`,[m`3<d<7`], 'circles',2),
  s('一致は別に確かめる',m`$r=s=3,d=0$ では中心も半径も同じです。二つの円は重なり、全ての点を共有します。`,[], 'circles',3)
 ]},
 'ma-common-tangents':{title:'半径から直角三角形へ',goal:'共通接線で現れる半径の差・和を対応させます。',check:'',steps:[
  s('二本とも接線に垂直',m`中心が $O,P$ の二円の外共通接線で、接点間の長さ $TU$ を求めます。$OT=3,PU=1,OP=5$。両方の半径が接線に垂直なので、平行です。`,[], 'common',0),
  s('同じ長さを差し引く',m`$OT$ 上に $TH=PU=1$ となる $H$ を取ると、$HTUP$ は長方形です。$OH=3-1=2$、$HP=TU$ になります。`,[], 'common',1),
  s('斜辺と一辺に対応させる',m`直角三角形 $OHP$ の斜辺は $OP=5$。接点間の長さ $TU$ は $HP$ に対応します。`,[m`TU=HP=\sqrt{5^2-2^2}=\sqrt{21}`], 'common',2),
  s('中心が反対側なら和',m`内共通接線では二つの中心が接線の反対側にあります。$OT$ を $T$ の先へ $PU=1$ だけ延ばした点が $H$。今度は $OH=3+1=4$ です。`,[m`TU=HP=\sqrt{5^2-4^2}=3`], 'common',3),
  s('一般の長さ',m`二円の半径を $r,s$、中心間距離を $d$ とします。外側は $d>|r-s|$、内側は $d>r+s$ なら、次の長さの線分ができます。`,[m`\text{外：}\sqrt{d^2-(r-s)^2}`,m`\text{内：}\sqrt{d^2-(r+s)^2}`])
 ]}
};
