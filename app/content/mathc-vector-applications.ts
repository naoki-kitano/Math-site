import {solved} from "./matha-authoring";
import {C,S,m,q,nums,f} from "./mathc-authoring";
function independent(s:number,t:number){
 const x=s+t,y=s-t;
 return solved(m`$\vec a=(1,1),\vec b=(1,-1)$ のとき、$(${x},${y})=s\vec a+t\vec b$ となる実数 $s,t$ を求めなさい。`,
  m`$s=${s},t=${t}$。`,"横と縦で成分を比べます。二式を足すと、どちらの文字が消えますか。",
  m`横から $s+t=${x}$、縦から $s-t=${y}$。二式を足すと $t$ が消え、$2s=${2*s}$。よって $s=${s}$、最初の式に戻すと $t=${t}$。`);
}
const independentQuestions=[[3,2],[1,2],[2,-1],[-1,3],[0,4],[3,-2],[4,0],[5,-1]]
 .map(([s,t])=>independent(s,t));
function dependent(n:number){
 const pairs=m`$(s,t)=(${n},0),(${n-2},1)$`;
 return solved(m`$\vec a=(1,2),\vec b=(2,4)$ とします。$s\vec a+t\vec b=(${n},${2*n})$ を満たす実数の組 $(s,t)$ は一通りですか。一通りでなければ二組挙げなさい。`,
  m`一通りではありません。例えば ${pairs}。`,
  m`$\vec b$ を $\vec a$ の実数倍で表すと、条件はいくつ残りますか。`,
  m`$\vec b=2\vec a$ なので、条件は $s+2t=${n}$ の一つです。$t=0,1$ とすると ${pairs}。一通りではありません。`);
}
function intersection(n:number,range=false){
 if(!range&&(n===3||n===1)){
  // Match the two endpoint displacements in the demonstration. A unit
  // direction would rescale t and s, obscuring the segment comparison.
  const d=2*n;
  return q(m`直線 $l:(x,y)=t(${d},${d})$ と $m:(x,y)=(${d},0)+s(-${d},${d})$ の交点を求めなさい。`,
   m`$(${n},${n})$。`,
   "同じ交点を表すので、横と縦の成分をそれぞれ等しく置きます。",
   m`$${d}t=${d}-${d}s$、$${d}t=${d}s$。両辺を $${d}$ で割ると $t=1-s$、$t=s$ なので $t=s=\frac12$。どちらも、基準点から方向ベクトルの半分だけ進んだ点です。`);
 }
 if(!range&&[2,4,7].includes(n)){
  // Shorten only CD. The supporting lines meet at (n,n) in both cases.
  const short=n!==4,step=short?1:2*n;
  const s=short?String(n):m`\frac12`;
  return q(m`$A(0,0),B(${2*n},${2*n})$、$C(${2*n},0),D(${2*n-step},${step})$ とします。直線 $AB,CD$ の交点を求め、線分 $AB,CD$ も交わるか判定しなさい。`,
   m`交点は $(${n},${n})$。${short?m`線分は交わりません。交点は $D$ の先です。`:"両方の線分上にあります。"}`,
   m`$A$ から $B$ へ進む割合を $t$、$C$ から $D$ へ進む割合を $s$ とします。二つの割合を別々に調べます。`,
   m`$(${2*n}t,${2*n}t)=(${2*n}-${step===1?"":step}s,${step===1?"":step}s)$。右辺の二成分が等しいので $s=${s}$、$t=\frac12$。${short?m`$t$ は $0$ から $1$ の間ですが、$s>1$ です。`:m`どちらも $0$ から $1$ の間です。`}`);
 }
 if(range){
  const t=n===5?0:n===6?1:n===7?-1:n%2?2:0.5;
  const parameter=t===0.5?f(1,2):String(t);
  const verdict=t<0?m`線分の外です。$t<0$ なので $A$ の手前です。`:
   t>1?m`線分の外です。$t>1$ なので $B$ の先です。`:
   t===0||t===1?m`線分上です。端点 $${t===0?"A":"B"}$ も線分に含まれます。`:
    m`線分上です。$0<t<1$ なので両端の間です。`;
  return q(m`$A(0,0),B(${2*n},2)$ に対し、$P(${t*2*n},${t*2})$ は直線 $AB$ 上です。線分 $AB$ 上でもありますか。理由を答えなさい。`,
   verdict,
   m`$A$ から $B$ へ進む割合を求め、両端も含む範囲にあるか調べます。`,
   m`$P(${2*n}t,2t)$ の縦の成分を比べると $2t=${2*t}$。$t=${parameter}$ を $0\leqq t\leqq1$ と比べます。`);
 }
 return solved(m`直線 $l:(x,y)=t(1,1)$ と $m:(x,y)=(${2*n},0)+s(-1,1)$ の交点を求めなさい。`,m`$(${n},${n})$。`,"二つの直線には別々の実数を使い、同じ点になる条件を立てます。",m`$t=${2*n}-s,t=s$ より $2t=${2*n}$。$s=t=${n}$ をどちらの直線に入れても $(${n},${n})$ です。`);
}
export const vectorApplicationBanks=[
 C("平面ベクトル","vector-basis","二つのベクトルによる表示","成分を比べ、どれだけずつ使うかを求めます。",[m`$\vec0$ でなく平行でない二つの平面ベクトル $\vec a,\vec b$ があれば、任意のベクトルを $s\vec a+t\vec b$ と一通りに表せます。`,m`同じベクトルに二組の係数 $(s,t),(s',t')$ があるとします。二つの式を引くと $(s-s')\vec a=(t'-t)\vec b$。平行でない二方向で同じベクトルを作れるのは $\vec0$ だけなので、$s=s',t=t'$ です。`],m`平行でない二方向なら、同じベクトルを表す係数は一致します。平行な場合は、別の係数でも同じベクトルを表せます。`,[
  {...S("independent","成分から係数を求める","横と縦の連立方程式を解きます。",independentQuestions),
   example:{title:"二つの成分をそろえる",prompt:m`$\vec a=(1,1),\ \vec b=(2,-1)$ のとき、$(7,1)=s\vec a+t\vec b$ を満たす $s,t$ を求めなさい。`,steps:[
     {title:"",text:m`横は $s+2t$、縦は $s-t$。目標の $(7,1)$ と成分をそろえます。`,tex:m`s+2t=7,\quad s-t=1`},
     {title:"",text:m`二式の差から $3t=6$。よって $t=2,\ s=3$。二本は平行でないので、この組だけです。`,drawing:{kind:"vector-routes",task:{mode:"independent"}}},
   ]}},
  {...S("dependent","係数が決まらない場合","平行だと一つの条件にまとまります。",nums.map(dependent)),
   example:{title:"係数は一通り？",prompt:m`$\vec a=(1,2),\ \vec b=(2,4)$ とします。$s\vec a+t\vec b=(3,6)$ の $(s,t)$ は一通りですか。理由も答えなさい。`,steps:[
     {title:"",text:m`一通りではありません。$\vec b=2\vec a$ なので、$\vec a$ 二本を $\vec b$ に替えても終点は同じです。`,tex:m`(s,t)=(3,0),\ (1,1)`,drawing:{kind:"vector-routes",task:{mode:"dependent"}}},
   ]}}
 ],"点と図形"),
 C("平面ベクトル","vector-intersection","交点と線分上の条件","同じ点を二通りに表し、範囲の条件も確かめます。",[m`二つの直線の交点では、両方の表示が同じ座標になります。それぞれ別の実数 $s,t$ を使って連立します。`,m`$\vec p=\vec a+t(\vec b-\vec a)$ では、$t=0$ で $\vec p=\vec a$、$t=1$ で $\vec p=\vec b$。点 $A$ から $B$ までの線分は、両端を含む $0\leqq t\leqq1$ に対応します。`],m`連立で求まるのは直線の交点です。線分どうしの交点なら、両方の媒介変数がそれぞれ $0$ から $1$ に入ります。`,[
  {...S("intersection","直線の交点","交点の二つの表示を連立します。線分なら、どちらも両端の間にあるか調べます。",nums.map(n=>intersection(n))),
   example:{title:"二つの直線が出会う点",prompt:m`直線 $\ell:(x,y)=t(6,3)$ と $m:(x,y)=(6,0)+s(-6,6)$ の交点を求めなさい。`,steps:[
     {title:"",text:m`交点では、横と縦の座標がそれぞれ一致します。`,tex:m`6t=6-6s,\quad 3t=6s`},
     {title:"",text:m`$t=1-s$ と $t=2s$ から $s=\frac13,\ t=\frac23$。進む割合は違っても、着く点は同じです。`,tex:m`\frac23(6,3)=(4,2)`,drawing:{kind:"vector-routes",task:{mode:"meet"}}},
   ]}},
  {...S("segment","線分上にあるか","端点に対応する範囲で判定します。",nums.map(n=>intersection(n,true))),
   example:{title:"線分のどこまで進む？",prompt:m`$A(0,0), B(6,3)$ について、$P(8,4)$ は線分 $AB$ 上にありますか。理由も答えなさい。`,steps:[
     {title:"",text:m`横も縦も $B$ までの $\frac43$ 倍。直線上ですが、$t=1$ の端点 $B$ を越えるので線分の外です。`,tex:m`(8,4)=\frac43(6,3)`,drawing:{kind:"vector-routes",task:{mode:"segment"}}},
   ]}}
 ],"点と図形")
];
