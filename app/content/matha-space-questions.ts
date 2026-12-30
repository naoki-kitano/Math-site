import {cubeVertices,sideDistances,baseProjection,type BoxTask} from "../lib/box-geometry";
import {m,q,f,explained,solved} from "./matha-authoring";
import type {Q} from "./matha-authoring";
// Carry the drawing with the mathematics. The same data travel with
// chapter copies, reminders, worked examples and the independent retry.
function pictured(box:BoxTask,item:Q):Q{
 if(!item.steps?.length)throw Error("A box needs an explanation");
 const [first,...rest]=item.steps;
 return {...item,steps:[{...first,drawing:{kind:"box",task:box}},...rest]};
}
const boxVertices=m`底面は $ABCD$、上面は $EFGH$、縦の辺は $AE,BF,CG,DH$ です。`;
const boxIntro="直方体の"+boxVertices;
export const cubeIntro=boxIntro+"辺を含む直線は、両方向へ延長して考えます。";
type V=[number,number,number];
const sub=(a:V,b:V):V=>a.map((v,i)=>v-b[i]) as V;
const cross=(a:V,b:V):V=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a:V,b:V)=>a.reduce((s,v,i)=>s+v*b[i],0);
const lineReasons:Record<string,string>={
 "AB/BC":"どちらも点 $B$ を通るので、$B$ で交わります。",
 "AB/EF":"長方形 $ABFE$ の向かい合う辺なので平行です。",
 "AD/EH":"長方形 $ADHE$ の向かい合う辺なので平行です。",
 "AD/AB":"どちらも点 $A$ を通るので、$A$ で交わります。",
 "AD/BF":"$BF$ が底面と交わる点は $B$ だけで、$B$ は $AD$ 上にありません。また $BF$ は底面に垂直なので、底面内の $AD$ と平行でもありません。よって、ねじれの位置です。",
 "BC/FG":"長方形 $BCGF$ の向かい合う辺なので平行です。",
 "BC/CG":"どちらも点 $C$ を通るので、$C$ で交わります。長方形 $BCGF$ の隣り合う辺なので垂直です。",
 "BC/CD":"どちらも点 $C$ を通るので、$C$ で交わります。",
 "BC/AE":"$AE$ が底面と交わる点は $A$ だけで、$A$ は $BC$ 上にありません。また $AE$ は底面に垂直なので、底面内の $BC$ と平行でもありません。よって、ねじれの位置です。",
 "AB/CG":"$CG$ が底面と交わる点は $C$ だけで、$C$ は $AB$ 上にありません。また $CG$ は底面に垂直なので、底面内の $AB$ と平行でもありません。よって、ねじれの位置です。",
 "CD/EF":m`$CD\parallel AB$、$AB\parallel EF$ なので、$CD$ と $EF$ も平行です。`,
 "AC/FH":m`$AC$ と $FH$ は平行な上下面にあるので交わりません。また $FH\parallel BD$ ですが、$AC$ と $BD$ は底面の対角線で交わるため、$AC$ と $FH$ は平行でもありません。よって、ねじれの位置です。`,
 "AC/EG":"上面は底面をそのまま上へ平行移動したものなので、対応する対角線 $AC$ と $EG$ は平行です。",
 "BD/FH":"上面は底面をそのまま上へ平行移動したものなので、対応する対角線 $BD$ と $FH$ は平行です。",
 "BG/CF":"長方形 $BCGF$ の対角線どうしなので、それぞれの中点で交わります。",
 "AC/BD":"長方形 $ABCD$ の対角線どうしなので、それぞれの中点で交わります。",
 "EG/FH":"長方形 $EFGH$ の対角線どうしなので、それぞれの中点で交わります。",
 "AF/BE":"長方形 $ABFE$ の対角線どうしなので、それぞれの中点で交わります。",
 "AH/DE":"長方形 $ADHE$ の対角線どうしなので、それぞれの中点で交わります。",
 "AC/EF":m`平行な上下面にあるので交わりません。$EF\parallel AB$ で、$AC$ と $AB$ は平行でないため、この二直線も平行ではありません。よって、ねじれの位置です。`,
 "BD/FG":m`平行な上下面にあるので交わりません。$FG\parallel BC$ で、$BD$ と $BC$ は平行でないため、この二直線も平行ではありません。よって、ねじれの位置です。`,
};
export function lines(a:string,b:string):Q{
 const av=cubeVertices[a[0]],bv=cubeVertices[b[0]],u=sub(cubeVertices[a[1]],av),v=sub(cubeVertices[b[1]],bv),normal=cross(u,v),parallel=normal.every(x=>x===0),samePlane=dot(sub(bv,av),normal)===0;
 const reason=lineReasons[`${a}/${b}`]??(parallel?"対応する辺や対角線の向きが同じなので平行です。":samePlane?"同じ平面上で平行でないので、延長すると一点で交わります。":"交わらず、平行でもないのでねじれの位置です。");
 return pictured({kind:"lines",first:a,second:b},explained(boxIntro+m`直線 $${a}$ と $${b}$ の位置関係を、理由とともに答えなさい。`,
  "向きが同じか調べます。違う向きなら、延長したときに同じ点を通るか考えます。",reason));
}
export function linePlane(edge:string,face:string,relation:string,reason:string):Q{
 const proof=relation==="垂直"?reason+m`したがって、$${edge}$ は平面 $${face}$ に垂直です。`:reason;
 return pictured({kind:"line-plane",edge,face},explained(boxIntro+m`直線 $${edge}$ と平面 $${face}$ の位置関係を答え、理由も説明しなさい。`,
  "直線と平面の共有点はいくつありますか。一点なら、面内で交わる二直線との角を調べます。",proof));
}
export function planes(face:string,other:string,perp:boolean):Q{
 const shared=[...face].filter(point=>other.includes(point)),vertex=shared[0];
 const side=(polygon:string)=>{
  const i=polygon.indexOf(vertex);
  return vertex+[polygon[(i+1)%polygon.length],polygon[(i+polygon.length-1)%polygon.length]].find(point=>!shared.includes(point))!;
 };
 const edge=shared.join(""),first=perp?side(face):"",second=perp?side(other):"";
 const reason=perp?m`交線は $${edge}$ です。点 $${vertex}$ から、平面 $${face}$ 内では $${first}$、平面 $${other}$ 内では $${second}$ を取ります。両方とも交線に垂直なので、この二辺の角が二面の角です。直方体の辺 $${first},${second}$ は垂直だから、二面も垂直です。`:
 m`$${face}$ と $${other}$ は直方体の向かい合う二面です。面を広げても交わらないので平行です。`;
 return pictured({kind:"planes",first:face,second:other},explained(m`直方体の面 $${face}$ と面 $${other}$ を含む二平面は平行ですか、垂直ですか。理由も答えなさい。`,
 "共通の辺があれば、各面でそれに垂直な辺を探します。",reason));
}
export function spaceDistance(a:number,h:number):Q{
 const {task,given,calculation}=sideDistances(a,h);
 const prompt=m`直方体の底面の一辺を $AB$、$A$ の真上の頂点を $E$ とします。$${given}$。点 $E$ から点 $B$ までと、底面までの距離を求めなさい。`;
 const hint="面までの距離は、どの向きに測ると最も短くなりますか。";
 const height=m`底面への垂線は $EA$。斜めに結ぶと直角三角形の斜辺になるので、最短の距離は $EA=${h}$ です。`;
 const direct=m`点 $B$ までは側面の直角三角形 $EAB$ の斜辺なので、$${calculation}$ です。`;
 return pictured(task,{...q(prompt,height+direct,hint,height+direct),answerInSteps:true,
  steps:[{title:"底面まで",text:height},{title:"点まで",text:direct}]});
}
export function projection(top:string,bottom:string):Q{
 const {task,segment,shadow:projected,angle,reversed}=baseProjection(top,bottom);
 const {foot}=task;
 const prompt=boxIntro+m`線分 $${segment}$ と底面のなす角を、三文字で答えなさい。`;
 const hint="端点をそれぞれ底面に垂直に写します。動かないのはどちらですか。";
 const shadow=m`$${top}$ を底面に垂直に下ろすと $${foot}$ に移り、$${bottom}$ は動きません。正射影は $${projected}$ です。`;
 const read=m`元の線分と正射影のなす角なので、頂点を $${bottom}$ として $\angle ${angle}$（または $\angle ${reversed}$）。`;
 return pictured(task,{...q(prompt,read,hint,shadow),
  steps:[{title:"正射影を作る",text:shadow},{title:"二つの線分のなす角",text:read}],answerInSteps:true});
}
export function checkParallelEdges(skew:boolean):Q{
 const second=skew?"DH":"CD";
 const given=skew?m`直方体の底面は $ABCD$ で、$D$ の真上が $H$ です。`:m`直方体の底面は $ABCD$ です。`;
 const item=explained(given+m`端点を共有しない辺 $AB$ と $${second}$ を含む二直線は平行ですか。理由も答えなさい。`,
  "端点の有無だけでなく、二直線の向きも比べます。",
  skew?"$DH$ は底面に垂直なので、底面上の $AB$ と平行ではありません。底面との交点 $D$ は $AB$ 上にないので、二直線はねじれの位置です。":"長方形 $ABCD$ の向かい合う辺なので、二直線は平行です。");
 return pictured({kind:"lines",first:"AB",second},{...item,reserveDuringRepair:[lines("AB",second).prompt]});
}
const cubeDescription=(n:number)=>m`一辺 $${n}$ の立方体の${boxVertices}`;
function cornerCut(n:number,perimeter:boolean):Q{
 const length=m`${n===2?"":f(n,2)}\sqrt2`;
 const prompt=m`一辺 $${n}$ の立方体で、頂点 $A$ から出る三辺 $AB,AD,AE$ の中点を順に $P,Q,R$ とします。`+(perimeter
  ?m`この三点を通る平面で切ったとき、切り口の周の長さを求めなさい。`
  :m`この三点を通る切り口を描き、形と辺の長さを理由とともに答えなさい。`);
 const hint="同じ面にある二つの中点を結ぶと、どんな三角形ができますか。";
 const trace=m`$PQ$ は平面 $ABD$、$QR$ は平面 $ADE$、$RP$ は平面 $AEB$ 上です。この三辺で切り口が閉じます。`;
 const lengthProof=m`$AP=AQ=AR=${f(n,2)}$。三辺はそれぞれ同じ大きさの直角二等辺三角形の斜辺です。`;
 const sum=perimeter?m`周の長さは $3\times ${length}=${f(n*3,2)}\sqrt2$。`:"";
 const answer=m`三平方の定理より $PQ=\sqrt{AP^2+AQ^2}=${length}$。三辺が等しいので正三角形です。`+sum;
 return pictured({kind:"section",side:n,parallel:false},{...q(prompt,answer,hint,trace+lengthProof),
   steps:[{title:"同じ面で結ぶ",text:trace},{title:"切り口の一辺を求める",text:lengthProof+answer}],answerInSteps:true});
}
export const sectionPerimeter=(n:number)=>cornerCut(n,true);
export function cut(n:number,corner=true):Q{
 if(corner)return cornerCut(n,false);
 return pictured({kind:"section",side:n,parallel:true},explained(
  cubeDescription(n)+"縦の四辺の中点を通る切り口を描き、形と辺の長さを理由とともに答えなさい。",
  "縦の四辺の中点は、底面からどの高さにありますか。",
  m`四つの中点は、底面の各頂点を真上に $${f(n,2)}$ だけ移した点です。切り口は底面を平行移動したものなので、一辺 $${n}$ の正方形です。`));
}
export function polyhedron(n:number,pyramid=false):Q{
 const v=pyramid?n+1:2*n,e=pyramid?2*n:3*n,faces=n+2-(+pyramid);
 return solved(m`$${n}$ 角${pyramid?"錐":"柱"}の頂点・辺・面の数をそれぞれ答え、数え方も説明しなさい。`,
 m`頂点 $${v}$、辺 $${e}$、面 $${faces}$。`+(pyramid?m`底面と上の頂点に分け、頂点は $${n}+1$、辺は $${n}+${n}$、面は $1+${n}$ と数えます。`:m`二つの底面とそれらをつなぐ部分に分け、頂点は $2\times${n}$、辺は $2\times${n}+${n}$、面は $2+${n}$ と数えます。`),
 pyramid?"底面の各頂点から、上の頂点へ一本ずつ辺が伸びます。":"上下の底面を数えたら、対応する頂点どうしを結ぶ辺も数えます。",
 pyramid?m`頂点は底面と頂上で $${n}+1=${v}$ 個。辺は底面と頂上に伸びる分で $${n}+${n}=${e}$ 本。面は底面と側面で $1+${n}=${faces}$ 枚です。`:
 m`上下の底面で頂点は $2\times${n}=${v}$ 個。辺は上下を結ぶ分も含めて $2\times${n}+${n}=${e}$ 本。面は底面と側面で $2+${n}=${faces}$ 枚です。`);
}
export function euler(v:number,faces:number):Q{return solved(m`凸多面体の頂点は $${v}$ 個、面は $${faces}$ 枚です。辺の本数を求めなさい。`,
 m`$${v+faces-2}$ 本。`,"凸多面体ではオイラーの関係式が使えます。",
 m`オイラーの関係式 $V-E+F=2$ から、辺の本数は $E=V+F-2$。頂点と面の数を入れると $${v}+${faces}-2=${v+faces-2}$ 本です。`);}
