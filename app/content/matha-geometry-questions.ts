import {remainingRatio} from "../lib/triangle-ratios";
import {sideProduct} from "./side-ratios";
import {m,q,f,explained,gcd,skill} from "./matha-authoring";
import type {Q} from "./matha-authoring";
import type {Step} from "./lessons";
import {root} from "./math1-trig-authoring";
const rootCalculation=(n:number)=>{const raw=m`\sqrt{${n}}`,value=root(n);return raw===value?value:m`${raw}=${value}`;};
export const geoAudit:{q:Q;kind:string;args:number[]}[]=[];
// Author each mathematical decision explicitly; the same steps travel with chapter review copies.
const checked=(x:Q,kind:string,args:number[])=>{
 const [a,b,c,d,e]=args;
 const step=(title:string,text:string)=>({title,text});
 const steps:Record<string,()=>Step[]>={
  angle:()=>[step("三つの内角をそろえる",m`三角形の内角の和は $180^\circ$。$\angle C$ は、分かっている二つの角を除いた残りです。`),step("残る角を求める",x.working)],
  similar:()=>[step("頂点から辺へ",m`$A\leftrightarrow D$、$B\leftrightarrow E$、$C\leftrightarrow F$。二つの頂点をそろえると、$AB\leftrightarrow DE$、$BC\leftrightarrow EF$ です。`),step("対応する比をそろえる",m`同じ向きに測った倍率をそろえて、$\frac{DE}{AB}=\frac{EF}{BC}$。したがって $\frac{${c}}{${a}}=\frac{EF}{${b}}$。`),step("長さを求める",m`$EF=${b}\times\frac{${c}}{${a}}=${f(b*c,a)}$。`)],
  parallel:()=>[step("部分から全体を作る",m`$AD=${a}$ と $DB=${b}$ をつなぐと、$AB=${a+b}$ です。`),step("相似の対応をそろえる",m`$DE\parallel BC$ による同位角と共通角から $\triangle ADE\sim\triangle ABC$。$AD\leftrightarrow AB$、$AE\leftrightarrow AC$ です。`),step("部分と全体の比を使う",m`$\frac{AE}{${c}}=\frac{${a}}{${a+b}}$ より、$AE=${f(a*c,a+b)}$。`)],
  area:()=>[
   {title:c?"底辺と高さを対応させる":"共通の高さを見つける",
    text:c?similarHeight(a,b):m`$A$ から直線 $BC$ に垂線 $AH$ を下ろします。足 $H$ が $BD$ の延長上でも、高さ $h$ は共通です。`,
    drawing:{kind:"triangle-measure",task:{mode:c?"similar":"height",a,b}}},
   step(c?"二つの比を掛ける":"同じ高さを消す",x.working)
  ],
  exists:()=>[step("最長辺に届くか","短い二辺の和が最長辺を超えるときだけ、三角形ができます。"),step("二辺の和と比べる",m`$${a}+${b}${a+b===c?"=":a+b>c?">":"<"}${c}$。`+(a+b===c?"等しいと一直線になるので、作れません。":a+b>c?"最長辺より大きいので、作れます。":"二辺をつないでも最長辺の両端に届かず、作れません。"))],
  bisector:()=>[step("二等分線の比",d?m`外角の二等分線より $BE:CE=AB:AC=${a}:${b}$。`:m`内角の二等分線より $BD:DC=AB:AC=${a}:${b}$。`),step(d?"差を元の辺に合わせる":"和を元の辺に合わせる",d?m`$E,B,C$ の順なので $CE=BE+BC$。比の差 $${b}-${a}=${b-a}$ が $BC=${c}$ に対応します。`:m`$B,D,C$ の順なので $BD+DC=BC$。比の和 $${a}+${b}=${a+b}$ が $BC=${c}$ に対応します。`),step("二つの長さ",x.answer)],
  cevian:()=>[
    {title:"点の配置から定理を選ぶ",
     text:e?m`$F$ は $B$ 側の外点で、$D,E,F$ は一直線上です。メネラウスの定理を使います。`:
       m`三辺の内点へ引いた $AD,BE,CF$ が一点で交わるので、チェバの定理を使います。`,
     drawing:{kind:"cevian",task:{bd:a,dc:b,ce:c,ea:d,external:!!e}}},
    {title:"三辺を同じ向きに巡る",
     text:m`$B\to C\to A\to B$ の順に比を書くと、積は $1$ です。`,
     tex:m`\begin{aligned}${sideProduct(m`\frac{BD}{DC}`,m`\frac{CE}{EA}`,m`\frac{AF}{FB}`,true)}\\[4pt]${sideProduct(m`\frac{${a}}{${b}}`,m`\frac{${c}}{${d}}`,m`\frac{AF}{FB}`,true)}\end{aligned}`},
    step("求める比を残す",m`両辺を初めの二つの比の積で割ると、$\frac{AF}{FB}=\frac{${b}\times${d}}{${a}\times${c}}=${f(b*d,a*c)}$。よって `+x.answer+(e?m`$AF=AB+BF>BF$ とも一致します。`:"")),
  ],
  tangent:()=>[step("半径で直角を作る",m`接点 $T$ と中心 $O$ を結ぶと $OT\perp PT$。直角三角形 $OTP$ の斜辺は $OP=${a}$ です。`),step("三平方の定理に対応させる",m`$PT^2+OT^2=OP^2$ なので、$PT^2=${a}^2-${b}^2=${a*a-b*b}$。`),step("正の長さを取る",x.answer)],
  power:()=>[step(d?"起点からの全長を作る":"交点から測る",d?m`起点 $P$ から遠い交点 $B$ までは、$PB=PA+AB=${a}+${b}=${a+b}$。`:m`二つの弦の交点 $P$ から、それぞれ両端までの長さを測ります。`),step("二つの積を対応させる",e?m`接線の長さの二乗は、割線の二つの長さの積に等しく、$PT^2=PA\cdot PB=${a}\times${a+b}$。`:m`方べきの定理より $PA\cdot PB=PC\cdot PD$。与えられた長さを入れると、$${a}\times${d?a+b:b}=${c}\times PD$。`),step("残る長さ",e?m`$PT=${rootCalculation(a*(a+b))}$。長さなので正の平方根を取ります。`:m`$PD=\frac{${a*(d?a+b:b)}}{${c}}=${f(a*(d?a+b:b),c)}$。`)],
  common:()=>[step("接点へ半径を引く","二本の半径はともに接線に垂直です。中心間の線分を斜辺とする直角三角形を作ります。"),step(d?"半径の和を対応させる":"半径の差を対応させる",d?m`中心が接線の反対側にあるので、一辺は半径の和 $${a}+${b}=${a+b}$。もう一辺は接点間の長さです。`:m`中心が接線の同じ側にあるので、一辺は半径の差 $|${a}-${b}|=${Math.abs(a-b)}$。もう一辺は接点間の長さです。`),step("三平方の定理で求める",m`斜辺は中心間距離 $${c}$ です。接点間の長さは $\sqrt{${c}^2-${d?a+b:Math.abs(a-b)}^2}=${root(c*c-(d?a+b:Math.abs(a-b))**2)}$。`)]
 };
 x.model={kind,args};x.steps=steps[kind]?.();x.answerInSteps=true;geoAudit.push({q:x,kind,args});return x;
};
export function angle(a:number,b:number):Q{return checked(q(m`三角形 $ABC$ で $\angle A=${a}^\circ,\angle B=${b}^\circ$。$\angle C$ と理由を答えなさい。`,m`$${180-a-b}^\circ$。三角形の内角の和は $180^\circ$ だからです。`,m`三つの内角で $180^\circ$。分かっている二角がそのうちの何度分かを考えます。`,m`$\angle C=180^\circ-(${a}^\circ+${b}^\circ)=${180-a-b}^\circ$。`,180-a-b),"angle",[a,b]);}
export function crossing(a:number):Q{
 return explained(m`交わる二直線の一つの角が $${a}^\circ$ です。その対頂角と、それに隣り合う角を求め、理由も書きなさい。`,
  "一直線をつくる二つの角を探します。",
  m`隣の角との和は $180^\circ$ なので、隣の角は $180^\circ-${a}^\circ=${180-a}^\circ$。対頂角も同じ隣の角と合わせて $180^\circ$ になるので、元の角と同じ $${a}^\circ$ です。`);
}
export function anglePair(a:number,b:number):Q{
 if(a!==b&&a+b!==180)throw Error("Incompatible angles at a crossing");
 const decision=a!==b?m`対頂角なら等しいはずです。この二つは大きさが違い、$${a}^\circ+${b}^\circ=180^\circ$ なので隣り合います。`:
  a===90?m`二直線は垂直で、四つの角はすべて $90^\circ$。対頂角でも隣り合っていても同じなので、位置は決まりません。`:
   m`隣り合うなら和は $180^\circ$ ですが、$${a}^\circ+${b}^\circ=${a+b}^\circ$。隣り合わないので対頂角です。`;
 return explained(m`交わる二直線がつくる四つの角のうち、二つが $${a}^\circ$ と $${b}^\circ$ です。この二つが対頂角か、隣り合う角かを判定できますか。理由も答えなさい。`,
  m`対頂角は等しく、隣り合う角の和は $180^\circ$ です。両方が成り立つことはありますか。`,decision);
}
export function corresponding(a:number,parallel:boolean):Q{
 const decision=parallel?m`二直線が平行なら同位角は等しいので、もう一方も $${a}^\circ$ です。`:
  m`平行なら同位角は $${a}^\circ$。ただし、もう一方の直線を傾ければ、例えば $${a+10}^\circ$ にもできます。一つに決まりません。`;
 return explained(m`二直線を一本の直線が横切ります。一組の同位角の片方は $${a}^\circ$ です。`+
   (parallel?"二直線が平行なら、もう片方は何度ですか。理由も答えなさい。":"もう片方は決まりますか。平行な場合の値を求め、ほかの値も可能なら一例を挙げなさい。"),
  "同位角が等しくなる条件を確かめます。",decision);
}
export function similar(a:number,b:number,c:number):Q{return checked(q(m`$\triangle ABC\sim\triangle DEF$ で $AB=${a},BC=${b},DE=${c}$。$EF$ を求め、対応する辺も答えなさい。`,m`$AB$ と $DE$、$BC$ と $EF$ が対応し、$EF=${f(b*c,a)}$。`,"相似を表す頂点の順序を、同じ位置どうしで対応させます。",m`$A,B,C$ は順に $D,E,F$ に対応します。倍率は $\frac{DE}{AB}=\frac{${c}}{${a}}$。$EF=${b}\times\frac{${c}}{${a}}=${f(b*c,a)}$。`,b*c/a),"similar",[a,b,c]);}
export function congruence(a:number,b:number,angleGiven:boolean):Q{
 return explained(m`二つの三角形で、それぞれ対応する二辺が $${a}$ と $${b}$ です。${angleGiven?"その二辺の間の角も等しいと分かっています。":"角については何も分かっていません。"}合同といえますか。理由も答えなさい。`,
  "二辺を重ねるために、どこまで決める必要がありますか。",
  angleGiven?"二組の辺とその間の角がそれぞれ等しいので、合同です。":"合同とは限りません。同じ長さの二本の棒でも、開く角を変えると両端の距離が変わるからです。");
}
export function includedAngle(a:number,b:number,first:string,other:string):Q{
 const [s,t,u,v]=[first.slice(0,2),first.slice(1),other.slice(0,2),other.slice(1)];
 const A=first[1],B=other[1];
 return explained(m`$\triangle ABC$ と $\triangle PQR$ で $${s}=${u}=${a},${t}=${v}=${b}$ です。二組の辺とその間の角で合同を示すには、どの角どうしが等しいと分かればよいですか。`,
  "それぞれの三角形で、二辺に共通する頂点を探します。",
  m`$${s}$ と $${t}$ は $${A}$ で、$${u}$ と $${v}$ は $${B}$ で交わります。この二辺の間の角なので、$\angle ${A}=\angle ${B}$ です。`);
}
export function missingAngle():Q{
 return explained(m`$\triangle ABC$ と $\triangle PQR$ で $AB=PQ,BC=QR$ です。$\angle A=45^\circ,\angle C=60^\circ$、$\angle Q=75^\circ$ なら合同といえますか。理由も答えなさい。`,
  m`$AB$ と $BC$ の間の角を、内角の和から求めます。`,
  m`$\angle B=180^\circ-45^\circ-60^\circ=75^\circ$。$\angle B=\angle Q$ なので、二組の辺とその間の角がそれぞれ等しく、合同です。`);
}
export function parallel(a:number,b:number,c:number):Q{return checked(q(m`三角形 $ABC$ の辺 $AB,AC$ の内部に $D,E$ を取り、$DE\parallel BC$ とします。$AD=${a},DB=${b},AC=${c}$ のとき $AE$ を求めなさい。`,m`$AE=${f(a*c,a+b)}$。`,"相似な三角形の、頂点から測った全体と部分を対応させます。",m`平行線の同位角と共通角から $\triangle ADE\sim\triangle ABC$。$AB=${a}+${b}=${a+b}$ なので $\frac{AE}{${c}}=\frac{${a}}{${a+b}}$。したがって $AE=${f(a*c,a+b)}$。`,a*c/(a+b)),"parallel",[a,b,c]);}
export function partRatio(a:number,b:number,parallelGiven=true):Q{
 return explained(m`三角形 $ABC$ で $D,E$ はそれぞれ辺 $AB,AC$ の内部、$AD:DB=${a}:${b}$ です。${parallelGiven?"$DE\\parallel BC$ が分かっています。":"平行であるかは分かりません。"}$AE:EC$ と $AE:AC$ を決められますか。理由も書きなさい。`,
  "平行なら、まず部分と全体の比を比べます。",
  parallelGiven?m`$DE\parallel BC$ より $\triangle ADE\sim\triangle ABC$。$AE:AC=AD:AB=${a}:${a+b}$ です。全体の $${a+b}$ から $${a}$ を引くと残りは $${b}$ なので、$AE:EC=${a}:${b}$ です。`:
   m`$AD:DB$ で $D$ が決まっても、$E$ は辺 $AC$ 上を動けます。$AE:EC$ も $AE:AC$ も一つには決められません。`);
}
export function movePoint(a:number,b:number,whole:number,step:number):Q{
 const values=[step,step+1].map(k=>{
  const d=gcd(k,whole-k);
  return m`$AE=${k}$ なら $AE:EC=${k/d}:${(whole-k)/d}$`;
 });
 return explained(m`$\triangle ABC$ の辺 $AB$ 上に点 $D$、辺 $AC$ 上に点 $E$ を取ります。$AD:DB=${a}:${b}$、$AC=${whole}$。$AE=${step}$ と $AE=${step+1}$ の二通りで $AE:EC$ を求めなさい。$AD:DB$ だけでこの比は決まりますか。`,
  m`$EC=AC-AE$。$D$ を変えずに、$E$ を動かせますか。`,
  m`$EC=${whole}-AE$ より、${values[0]}、${values[1]}。$D$ を固定しても比が変わるので、決まりません。`);
}
export function similarHeight(a:number,b:number){
 const scale=(n:number)=>n===1?"":String(n);
 return m`底辺を $${scale(a)}x,${scale(b)}x$ とおきます。相似なので、高さも同じ比で $${scale(a)}h,${scale(b)}h$ と書けます。`;
}
export function areaRatio(a:number,b:number,similarity=false):Q{return checked(q(similarity?m`二つの相似な三角形の対応する辺の比は $${a}:${b}$ です。面積比と理由を答えなさい。`:m`三角形 $ABC$ の辺 $BC$ 上に $D$ を取り、$BD:DC=${a}:${b}$ とします。$\triangle ABD$ と $\triangle ADC$ の面積比と理由を答えなさい。`,
 similarity?m`$${a*a}:${b*b}$。底辺も高さも同じ相似比で変わるからです。`:m`$${a}:${b}$。同じ直線 $BC$ への高さが共通だからです。`,
 similarity?"面積では、底辺と高さの両方が何倍になるか考えます。":"二つの三角形の高さを、同じ頂点から同じ直線へ下ろします。",
 similarity?m`底辺も高さも $${a}:${b}$。面積比は $(${a}\times${a}):(${b}\times${b})=${a*a}:${b*b}$。`:m`面積の比で共通の $\frac{h}{2}$ を消すと、$\frac{h}{2}BD:\frac{h}{2}DC=BD:DC=${a}:${b}$ です。`,similarity?a*a/(b*b):a/b),"area",[a,b,+similarity]);}
export function triangleExists(a:number,b:number,c:number):Q{
 const exists=a+b>c;
 return checked(q(m`長さ $${a},${b},${c}$ の三辺で三角形を作れますか。理由も答えなさい。`,exists?m`作れます。短い二辺の和 $${a+b}$ が最長辺 $${c}$ より大きいからです。`:m`作れません。短い二辺の和 $${a+b}$ が最長辺 $${c}$ 以下だからです。`,
 "正の三辺を長さ順にし、短い二辺の和と最長辺を比べます。",
 m`$${a}+${b}=${a+b}$ と $${c}$ を比べます。`+(a+b===c?"等しい場合は一直線になり、三角形ではありません。":exists?"他の二つの和も、それぞれ残る辺より大きいので成立します。":"二辺をつないでも、最長辺の両端に届きません。"),+exists),"exists",[a,b,c]);
}
export function opposite(a:number,b:number,c:number):Q{
 const max=Math.max(a,b,c),sides=["AB","BC","CA"],vertices=["C","A","B"];
 const indices=[0,1,2].filter(i=>[a,b,c][i]===max);
 const longest=indices.map(i=>sides[i]).join("="),angles=indices.map(i=>m`$\angle ${vertices[i]}$`).join("、");
 const decision=indices.length===3?"三辺がすべて等しいので、三つの角も等しく、":indices.length===2?
  m`$${longest}=${max}$ が最長です。等しい二辺の向かいの角は等しく、残る角より大きいので、`:
  m`最長辺は $${longest}=${max}$。長い辺の向かいの角ほど大きいので、`;
 return explained(m`三角形 $ABC$ で $AB=${a},BC=${b},CA=${c}$ です。最大の角をすべて挙げ、理由も答えなさい。`,
  "最長辺に含まれない頂点を探します。最長辺は一本とは限りません。",decision+angles+" が最大です。");
}
export function bisector(a:number,b:number,c:number,external=false):Q{
 if(!(a+b>c&&a+c>b&&b+c>a)||external&&b<=a)throw Error("Invalid bisector triangle");
 const d=external?b-a:a+b,x=a*c/d,y=b*c/d;
 return checked(q(m`三角形 $ABC$ で $AB=${a},AC=${b},BC=${c}$。$A$ の${external?"外角":"内角"}の二等分線が${external?"直線":"辺"} $BC$ と交わる点を $${external?"E":"D"}$ とします。${external?"点は $B$ 側の延長上です。$BE,CE$":"$BD,DC$"} を求めなさい。`,
 external?m`$BE=${f(a*c,d)},CE=${f(b*c,d)}$。`:m`$BD=${f(a*c,d)},DC=${f(b*c,d)}$。`,
 external?"まず $BE:CE=AB:AC$ を書き、点 $E$ が $B$ 側なので $CE-BE=BC$ を使います。":"まず $BD:DC=AB:AC$ を書き、$BD+DC=BC$ を使います。",
 external?m`外角の二等分線より $BE:CE=${a}:${b}$。$CE-BE=${c}$ なので、比の差 $${b-a}$ が $${c}$ に対応します。よって $BE=${f(a*c,d)},CE=${f(b*c,d)}$。`:
 m`内角の二等分線より $BD:DC=AB:AC=${a}:${b}$。和 $BC=${c}$ を比の和 $${a+b}$ で分けて、$BD=${f(a*c,d)},DC=${f(b*c,d)}$。`,x/y),"bisector",[a,b,c,+external]);
}
export function centroid(n:number,part=false):Q{
 const given=part?"GD":"AD";
 const first=part?m`重心 $G$ は中線を $AG:GD=2:1$ に分けます。$GD=${n}$ が一つ分です。`:
  m`$AG:GD=2:1$ なので、$AD=${n}$ は三つ分。中点側の $GD$ はその $\frac13$ です。`;
 const second=part?m`頂点側は $AG=2\times${n}=${2*n}$、全体は $AD=3\times${n}=${3*n}$ です。`:
  m`$GD=${n}\div 3=${f(n,3)}$。頂点側はその $2$ 倍で、$AG=${f(2*n,3)}$ です。`;
 return {
  ...q(m`三角形 $ABC$ の重心を $G$、辺 $BC$ の中点を $D$ とします。$${given}=${n}$ のとき、$AG$ と $${part?"AD":"GD"}$ を求めなさい。`,
   part?m`$AG=${2*n},AD=${3*n}$。`:m`$AG=${f(2*n,3)},GD=${f(n,3)}$。`,
   m`$AG:GD=2:1$。分かっているのは中線全体ですか、中点側ですか。`,first+second),
  steps:[
   {title:part?"中点側の長さを繰り返す":"中線全体を三等分する",text:first,drawing:{kind:"triangle-measure",task:{mode:"median",n,part}}},
   {title:part?"二つ分と三つ分":"一つ分と二つ分",text:second}
  ],answerInSteps:true,answerInWorking:true,
 };
}
export function center(n:number,kind:"in"|"out"|"right"):Q{
 const inner=kind==="in",outer=kind==="out";
 const radius=n%2?f(n,2):m`\frac{${n}}{2}=${n/2}`;
 const first=inner?m`内心 $I$ から辺に下ろした垂線は、内接円の半径です。長さ $${n}$ の半径を回します。`:
  outer?m`外心 $O$ を中心に、半径 $OA=${n}$ の円を描くと、$B,C$ もその円周上にあります。`:
  m`三角形 $ABC$ を長方形 $ABCD$ にします。等しい対角線 $AC,BD$ は互いの中点 $O$ で交わります。`;
 const second=inner?m`接点への半径は辺に垂直です。他の二辺までも、垂直に測った距離はどちらも $${n}$ です。`:
  outer?m`三本とも同じ円の半径なので、$OB=OC=OA=${n}$ です。`:
  m`$OA,OB,OC$ はどれも対角線の半分です。外心は斜辺 $AC$ の中点 $O$、半径は $${radius}$ です。`;
 return {
  ...q(inner?m`三角形の内心 $I$ から一辺に下ろした垂線の長さが $${n}$ です。他の二辺までの距離を求め、距離を測る方向も答えなさい。`:
    outer?m`三角形 $ABC$ の外心 $O$ について $OA=${n}$ です。$OB,OC$ と理由を答えなさい。`:
    m`直角三角形 $ABC$ の斜辺 $AC$ の長さは $${n}$ です。外接円の中心の位置と半径を答えなさい。`,
   inner?m`どちらも $${n}$。辺に垂直に測ります。`:outer?m`$OB=OC=${n}$。外心は三頂点から等距離だからです。`:m`斜辺の中点が中心で、半径は $${f(n,2)}$。`,
   inner?"内心から辺に下ろした垂線は、内接円のどの長さですか。":outer?"外心から三頂点へ線分を引きます。":"斜辺が対角線になるように長方形を補います。",first+second),
  steps:[
   {title:inner?"内心から辺へ":outer?"外心から頂点へ":"長方形を補う",text:first,drawing:{kind:"triangle-center",task:{n,mode:kind}}},
   {title:inner?"接点での向き":outer?"三本の半径":"三頂点までの距離を比べる",text:second},
  ],answerInSteps:true,answerInWorking:true,
 };
}
export function cevian(a:number,b:number,c:number,d:number,menelaus=false):Q{
 const {af:num,fb:den}=remainingRatio({bd:a,dc:b,ce:c,ea:d,external:menelaus});
 if(menelaus&&num<=den)throw Error("Impossible outer point");
 return checked(q(m`三角形 $ABC$ で、$D,E$ はそれぞれ辺 $BC,CA$ の内点です。${menelaus?"$F$ は辺 $AB$ の $B$ 側の延長上で、$D,E,F$ は一直線上にあります。":"$F$ は辺 $AB$ の内部で、$AD,BE,CF$ が一点で交わります。"}$BD:DC=${a}:${b}$、$CE:EA=${c}:${d}$ のとき $AF:FB$ を求めなさい。`,
 m`$AF:FB=${num}:${den}$。`,m`$B\to C\to A\to B$ と一周し、それぞれの辺で手前と先の長さを比にします。`,
 m`${menelaus?"メネラウス":"チェバ"}の定理より $\frac{BD}{DC}\frac{CE}{EA}\frac{AF}{FB}=1$。したがって $\frac{AF}{FB}=\frac{${b}\times${d}}{${a}\times${c}}=${f(num,den)}$。`+(menelaus?"外点なので、全体の線分が部分の線分より長いこととも一致します。":""),num/den),"cevian",[a,b,c,d,+menelaus]);
}
export function outerRatio(a:number,b:number,beyondB:boolean):Q {
 const correct=beyondB?a>b:b>a;
 const order=beyondB?"A,B,F":"F,A,B";
 const longer=beyondB?"AF=AB+FB>FB":"FB=AB+AF>AF";
 const item=q(m`三角形 $ABC$ で、$F$ は辺 $AB$ の $${beyondB?"B":"A"}$ 側の延長上です。$AF:FB=${a}:${b}$ という答えは、この配置であり得ますか。理由も答えなさい。`,
  (correct?"あり得ます。":"あり得ません。")+m`$${beyondB?"AF>FB":"AF<FB"}$ なので、比の前の数は後ろの数より${beyondB?"大きく":"小さく"}なります。`,
  "三点を一直線上に描き、どちらがもう一方を含むか確かめます。",
  "");
 item.steps=[
   {title:"三点を順に並べる",text:m`$${order}$ の順なので、$${longer}$ です。`,drawing:{kind:"triangle-measure",task:{mode:"extension",beyondB,...(correct?{part:Math.min(a,b)/Math.max(a,b)}:{})}}},
   {title:"比の大小と照らす",text:correct?
     m`あり得ます。$AB$ を $${Math.abs(a-b)}$、短い方を $${Math.min(a,b)}$ とすれば、$AF:FB=${a}:${b}$ です。`:
     m`あり得ません。$${a}${a>b?">":"<"}${b}$ では $AF$ と $FB$ の長短が逆になります。`},
 ];
 item.answerInSteps=true;
 item.answerInWorking=true;
 item.working=item.steps.map(s=>s.text).join("");
 return item;
}
function conversePoints(outer:boolean){
 return outer?
   "$D,E$ はそれぞれ辺 $BC,CA$ の内点、$F$ は $AB$ の $B$ 側の延長上":
   "$D,E,F$ はそれぞれ辺 $BC,CA,AB$ の内点";
}

// Use the same product in the chapter question and its review.
// Moving F beyond B changes which converse applies.
export function compareCevaPositions(bd:number,dc:number,ce:number,ea:number){
 const sides={bd,dc,ce,ea};
 const given=remainingRatio({...sides,external:true});
 const {af,fb}=given;
 if(af<=fb)throw Error("A point past B requires AF longer than FB");
 const product=sideProduct(f(bd,dc),f(ce,ea),f(af,fb));
 function question(external:boolean):Q{
  const task={...sides,external,given,comparePositions:true};
  const conclusion=external?
   "$F$ だけが外点なので、三直線が一点で交わるとはいえません。メネラウスの定理の逆から $D,E,F$ は一直線上に並びます。":
   "三点とも内点なので、チェバの定理の逆から三直線が一点で交わるといえます。";
  const item=q(m`$\triangle ABC$ で、${conversePoints(external)}です。$BD:DC=${bd}:${dc}$、$CE:EA=${ce}:${ea}$、$AF:FB=${af}:${fb}$。チェバの定理の逆で、三直線 $AD,BE,CF$ は一点で交わるといえますか。理由も答えなさい。`,
   external?"いえません。積は $1$ でも、$F$ だけが外点です。":"いえます。三点とも内点で、比の積は $1$ です。",
   "三つの分点のうち、延長上にある点はありますか。",
   m`$${product}$。`+conclusion);
  item.steps=[
   {title:"チェバの定理の逆を使えるか",text:external?"$D,E$ は辺の内点ですが、$F$ は $B$ 側の延長上です。":"三点とも辺の内部にあります。",
    drawing:{kind:"cevian",task}},
   {title:"比の積と分点の位置",text:item.working,
    drawing:{kind:"cevian",task:{...task,conclusion:true}}},
  ];
  item.answerInSteps=true;
  item.answerInWorking=true;
  return item;
 }
 return {...question(false),review:question(true)};
}

export function converse(a:number,b:number,menelaus=false,valid=true):Q{
 const r=valid?a*b:a*b+1;
 const position=conversePoints(menelaus);
 const claim=menelaus?"三点 $D,E,F$ は一直線上にある":"三直線 $AD,BE,CF$ は一点で交わる";
 const theorem=menelaus?"メネラウス":"チェバ";
 const condition=menelaus?"外点は $F$ だけ":"三点とも内点";
 const product=m`$\frac1{${a}}\times\frac1{${b}}\times${r}=${f(r,a*b)}$`;
 const reason=valid?`${condition}で、比の積は $1$。${theorem}の定理の逆からいえます。`:
   `いえません。${menelaus?"一直線上にある":"一点で交わる"}なら、${theorem}の定理より積は $1$ です。`;
 const judgment=valid?`${condition}なので、${theorem}の定理の逆からいえます。`:reason;
 const item=q(m`$\triangle ABC$ で、${position}です。$BD:DC=1:${a}$、$CE:EA=1:${b}$、$AF:FB=${r}:1$。${claim}といえますか。理由も答えなさい。`,
   reason,"三つの比を掛ける前に、分点が辺の上にあるか、延長上にあるかを見ます。",product+"。"+judgment);
 item.steps=[
   {title:"比の向きをそろえる",text:menelaus?
     m`最後は $A\to F\to B$ と折り返すので、比は $AF:FB$ です。`:
     m`$B\to C\to A\to B$ と巡り、先に通る部分を分子にします。`,
    drawing:{kind:"cevian",task:{bd:1,dc:a,ce:1,ea:b,external:menelaus,given:{af:r,fb:1}}}},
   {title:"比の積で判断する",text:item.working},
 ];
 item.answerInSteps=true;
 item.answerInWorking=true;
 return item;
}
export function circleAngle(a:number,opposite=false):Q{return q(opposite?m`同じ円周上の点 $C,D$ が、弦 $AB$ を含む直線の反対側にあります。四点は異なります。$\angle ACB=${a}^\circ$ のとき $\angle ADB$ を求めなさい。`:m`円で、頂点 $C$ を含まない弧 $AB$ に対する中心角は $${a}^\circ$ です。円周角 $\angle ACB$ を求めなさい。`,
 m`$${opposite?180-a:a/2}^\circ$。`,opposite?"反対側の頂点は、互いに違う弧を見込んでいます。":"同じ弧に対する中心角と円周角を対応させます。",
 opposite?m`二つの弧の中心角の和は $360^\circ$。円周角はそれぞれ半分なので、和は $180^\circ$。よって $180^\circ-${a}^\circ=${180-a}^\circ$。`:
 m`同じ弧に対する円周角は中心角の半分なので、$\angle ACB=\frac{${a}^\circ}2=${a/2}^\circ$。`);}
export function cyclic(a:number,b:number,judge=false):Q{
 if(!judge)return explained(m`円に内接する凸四角形 $ABCD$ で $\angle A=${a}^\circ$。$\angle C$ を求めなさい。`,
  "向かい合う角が見込む二つの弧を合わせると、円一周です。",
  m`向かい合う円周角の和は、一周の半分の $180^\circ$。$\angle C=180^\circ-${a}^\circ=${180-a}^\circ$ です。`);
 return explained(m`凸四角形 $ABCD$ で $\angle A=${a}^\circ,\angle C=${b}^\circ$ です。この四角形は円に内接しますか。理由も答えなさい。`,
  "向かい合う角の和を調べます。",
  m`$\angle A+\angle C=${a}^\circ+${b}^\circ=${a+b}^\circ$。`+
    (a+b===180?"対角の和が平角なので、内接四角形の性質の逆から円に内接します。":"対角の和が平角にならないので、円に内接しません。"));
}
export function adjacentAngles(a:number):Q{
 if(a===90)throw Error("Use a non-rectangular parallelogram");
 return explained(m`凸四角形 $ABCD$ で $\angle A=${a}^\circ,\angle B=${180-a}^\circ$ です。この二角の和が $180^\circ$ なので円に内接するといえますか。理由も答えなさい。`,
  m`$\angle A$ の向かいはどの角ですか。平行四辺形でも考えてみます。`,
  m`いえません。$A$ と $B$ は隣り合います。例えば、この二角をもつ平行四辺形では $\angle C=\angle A$。対角の和は $${a}^\circ+${a}^\circ=${a+a}^\circ$ で、$180^\circ$ になりません。`);
}
export function tangent(h:number,r:number):Q{
 const sq=h*h-r*r,s=Math.sqrt(sq);
 return checked(q(m`中心 $O$、半径 $${r}$ の円の外に点 $P$ があり、$OP=${h}$。$P$ からの接点を $T$ とするとき、接線の長さ $PT$ を求めなさい。`,
 m`$PT=${Number.isInteger(s)?s:`\\sqrt{${sq}}`}$。`,"中心と接点を結ぶと、接線に垂直な半径ができます。",
 m`$OT\perp PT$ なので三平方の定理より $PT^2=OP^2-OT^2=${h}^2-${r}^2=${sq}$。長さは正だから $PT=${Number.isInteger(s)?s:`\\sqrt{${sq}}`}$。`,s),"tangent",[h,r]);
}
export function equalTangents(n:number,sum=false):Q{
 return explained(m`同じ円の外の点 $P$ から二本の接線を引き、接点を $T,U$ とします。${sum?m`$PT+PU=${2*n}$`:m`$PT=${n}$`} なら $PU$ はいくつですか。理由も説明しなさい。`,
  "中心から二つの接点と外点へ線を引き、二つの直角三角形を比べます。",
  m`接点で半径と接線は垂直です。中心を $O$ とすると、直角三角形 $OPT$ と $OPU$ は斜辺 $OP$ が共通で $OT=OU$ なので合同です。`+
   (sum?m`$PT=PU$ より $PU=${2*n}\div 2=${n}$ です。`:m`対応する辺は等しいので、$PU=PT=${n}$ です。`));
}
export function tangentComparison(p:number,q:number):Q{
 const longer=p>q?"PT":"QU";
 return explained(m`円 $O$ の外に二点 $P,Q$ があり、$OP=${p},OQ=${q}$ です。それぞれから接線を引き、接点を $T,U$ とします。$PT$ と $QU$ のどちらが長いですか。理由も答えなさい。`,
  "外点は別々です。接点に半径を引いて、二つの直角三角形を比べます。",
  m`半径を $r$ とすると、接点で半径と接線は垂直なので $PT^2=${p}^2-r^2$、$QU^2=${q}^2-r^2$。同じ $r^2$ を引くので、中心から遠い点から引いた $${longer}$ の方が長くなります。`);
}
export function tangentChord(a:number,other=false):Q{return q(m`円上に異なる三点 $A,B,C$ があります。$A$ の接線の半直線 $AT$ は、直線 $AB$ に対して $C$ と反対側にあります。$\angle TAB=${a}^\circ$ のとき、${other?"$AT$ と反対向きの接線の半直線を $AS$ として、$\\angle SAB$":"$\\angle ACB$"}を求めなさい。`,
 m`$${other?180-a:a}^\circ$。`,other?"接線上の二つの半直線は、一直線をつくります。":"接線のどちら側との角かを確かめ、対応する円周角を探します。",
 other?m`$\angle SAB+\angle TAB=180^\circ$ なので $\angle SAB=${180-a}^\circ$。`:
 m`指定された側の接弦角と、それに対応する円周角は等しいので $\angle ACB=\angle TAB=${a}^\circ$。`);}
export function power(a:number,b:number,c:number,external=false,tangentCase=false):Q{
 const product=external?a*(a+b):a*b,ans=tangentCase?Math.sqrt(product):product/c;
 const tex=tangentCase?root(product):f(product,c);
 return checked(q(external?m`円外の点 $P$ から引く割線は $A,B$ の順に円と交わり、$PA=${a},AB=${b}$。${tangentCase?"接点 $T$ への接線の長さ $PT$ を求めなさい。":m`別の割線は $C,D$ の順に交わり、$PC=${c}$ です。$PD$ を求めなさい。`}`:
 m`円内の点 $P$ で二つの弦 $AB,CD$ が交わります。$PA=${a},PB=${b},PC=${c}$ のとき $PD$ を求めなさい。`,
 m`$${tangentCase?"PT":"PD"}=${tex}$。`,external?m`$P$ から近い交点、遠い交点までの長さをそれぞれ測ります。遠い方には弦の長さも含まれます。`:m`それぞれの弦を $P$ で二つに分け、両端までの長さを掛けます。`,
 (external?m`$PB=PA+AB=${a+b}$。`:"")+m`方べきの定理から ${tangentCase?"$PT^2=PA\\cdot PB$":"$PA\\cdot PB=PC\\cdot PD$"}。`+
 (tangentCase?m`$PT^2=${a}\times${a+b}=${product}$。正の根を取り $PT=${rootCalculation(product)}$。`:m`$PD=\frac{${product}}{${c}}=${tex}$。`),ans),"power",[a,b,c,+external,+tangentCase]);
}
export function sameCircle(r:number):Q{
 return explained(m`半径がともに $${r}$ で、中心間の距離が $0$ の二円があります。「半径の差も $0$ だから内接する」と言えますか。共有点にも触れて説明しなさい。`,
  "中心間の距離が0のとき、二つの中心はどこにありますか。",
  "中心と半径が同じなので、二円は一致します。円周上のすべての点が共有点です。共有点が一つの内接とは異なります。");
}
export function circles(r:number,s:number,d:number):Q{
 const sum=r+s,diff=Math.abs(r-s);
 const prompt=m`二円の半径は $${r},${s}$、中心間の距離は $${d}$ です。二円の位置関係と共有点を答えなさい。`;
 const hint="中心が同じなら半径を比べます。違うなら、中心間の距離と半径の和・差を比べます。";
 if(!d)return explained(prompt,hint,r===s?"中心も半径も同じなので、一致します。円周上のすべての点が共有点です。":"中心が同じで半径が違うので、小さい円が大きい円の内側にあり、共有点はありません。");
 const boundaries=m`半径の和は $${r}+${s}=${sum}$、差の絶対値は $|${r}-${s}|=${diff}$。中心間の距離は、この二つの値の間にありますか。`;
 const answer=d>sum?m`$${d}>${sum}$ なので、二円は離れ、共有点はありません。`
  :d===sum?"中心間の距離は半径の和に等しいので、外接します。共有点は接点だけです。"
  :d>diff?m`$${diff}<${d}<${sum}$ なので、二点で交わります。`
  :d===diff?"中心間の距離は半径の差の絶対値に等しいので、内接します。共有点は接点だけです。"
  :m`$${d}<${diff}$ なので、一方がもう一方の内側にあり、共有点はありません。`;
 return {...q(prompt,answer,hint,boundaries),steps:[{title:"半径の和と差",text:boundaries},{title:"中心間の距離と比べる",text:answer}],answerInSteps:true};
}
export function commonTangent(r:number,s:number,d:number,inner=false):Q{
 const leg=inner?r+s:Math.abs(r-s),sq=d*d-leg*leg;
 if(sq<=0)throw Error("No positive common tangent segment");
 return checked(q(m`二円の半径は $${r},${s}$、中心間距離は $${d}$ です。${inner?"二つの中心が接線の反対側にある内共通接線":"二つの中心が接線の同じ側にある外共通接線"}の、二つの接点間の長さを求めなさい。`,
 m`$${root(sq)}$。`,
 inner?"二本の半径は接線の反対側なので、垂直方向の長さは和になります。":"二本の半径は接線の同じ側なので、垂直方向の長さは差になります。",
 m`半径は接線に垂直です。中心間を斜辺とする直角三角形をつくると、一辺は $${inner?`${r}+${s}`:`|${r}-${s}|`}=${leg}$。$${d}>${leg}$ なので接点間の長さは正です。三平方の定理で $\sqrt{${d}^2-${leg}^2}=${rootCalculation(sq)}$。`,Math.sqrt(sq)),"common",[r,s,d,+inner]);
}
function divideRatio(a:number,b:number,part:number):Q{
 const whole=(a+b)*part;
 return explained(m`$${whole}$ を $${a}:${b}$ に分けなさい。`,
  m`全体は $${a}+${b}=${a+b}$ 個分です。まず一個分を求めます。`,
  m`一個分は $${whole}\div(${a}+${b})=${part}$。$${a}$ 個分は $${a*part}$、$${b}$ 個分は $${b*part}$ です。`);
}
export const geoPrep=[
 skill("angle-prep","三角形の内角を確かめる","三角形の内角の和を使います。",angle(50,60),[angle(40,70),angle(35,65),angle(45,75)]),
 skill("ratio-prep","比から全体を分ける","比の和に全体が対応します。",divideRatio(2,3,2),[divideRatio(2,3,3),divideRatio(3,4,4),divideRatio(5,3,2)])
];
