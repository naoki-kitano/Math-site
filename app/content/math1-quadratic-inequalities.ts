import {addRepairExamples,quadraticTopic as topic,m,w,solved,num,poly,vertexForm,linearFactor,squarePrep,boundaryPrep} from "./math1-quadratic-authoring";
import {type Worked} from "./math1-topic";
type Rel=">"|"<"|"\\ge"|"\\le";
export const inequalityCases:{a:number;p:number;q:number;rel:Rel;inside:boolean;closed:boolean}[]=[];
function inequality(a:number,p:number,q:number,rel:Rel):Worked{
 const positive=rel===">"||rel==="\\ge",closed=rel==="\\ge"||rel==="\\le",inside=positive?a<0:a>0;
 const edge=closed?"\\le":"<",ans=inside?m`$${p}${edge} x${edge}${q}$。`:m`$x${edge}${p}$ または $${q}${edge} x$。`;
 inequalityCases.push({a,p,q,rel,inside,closed});
 return w(m`$${poly(a,-a*(p+q),a*p*q)}${rel}0$ を解きなさい。`,ans,"因数が $0$ になる境界を求め、区間ごとの積の符号を調べます。",[
 m`左辺を因数分解すると $${a===1?"":a===-1?"-":num(a)}${linearFactor(p)}${linearFactor(q)}$。$0$ になる境界は $${p},${q}$ です。`,
 m`$${p}<x<${q}$ では二つの因数が異符号で、積は負。外側では同符号で、積は正です。${a<0?m`さらに $${num(a)}$ を掛けるので、正負が逆になります。`:a===1?"":m`正の数 $${num(a)}$ を掛けても符号は同じです。`}`,
 m`左辺が${positive?"正":"負"}になるのは、二つの境界の${inside?"内側":"外側"}です。${closed?"等号があるので、両端を含めます。":"等号がないので、両端は除きます。"}`
 ]);
}
const signAt=(a:number,p:number,q:number,x:number):Worked=>{
 const expr=poly(a,-a*(p+q),a*p*q),v=a*(x-p)*(x-q);
 const at=expr.replace(/x/g,`(${x})`);
 const position=v>0?"上":v<0?"下":"軸上";
 return solved(m`$y=${expr}$ で $x=${x}$ の点は、$x$ 軸より上・下・軸上のどれですか。`,
  position+"です。","縦座標を $0$ と比べます。",
  m`$y=${at}=${v}${v>0?">0":v<0?"<0":""}$ なので、`+(v===0?"点は $x$ 軸上です。":m`点は $x$ 軸より${position}です。`));
};
export const quadraticInequality=topic("m1-quadratic-inequality","二次不等式とグラフの符号","曲線が $x$ 軸より上・下にある区間を読もう。",[
 m`$f(x)>0$ はグラフの点が $x$ 軸より上にある入力、$f(x)<0$ は下にある入力を求める問いです。二次方程式の二つの解だけを答えるのではなく、入力の範囲を答えます。`,
 m`$x^2-x-2=(x+1)(x-2)$ では、$x<-1$ と $x>2$ で二因数の符号が同じなので積は正、$-1<x<2$ では符号が逆なので積は負です。`,
 m`二次の係数が負なら符号が逆になり、二つの境界の内側で正、外側で負です。「内側か外側か」を不等号だけで暗記せず、開く向きと軸の上下を確かめます。`,
 m`$\ge,\le$ では関数値ゼロも認めるので境界を含め、$>,<$ では除きます。外側の二つの範囲は「または」で結びます。`,
],"境界、開く向き、等号の有無を確かめて解の範囲を選びます。",[
 {id:"positive-leading-sign",title:"下に凸の放物線で範囲を選ぶ",why:"積が負になるのは、二つの因数の符号が異なるときです。",sample:inequality(1,-1,2,"<"),
  example:{title:"境界も含めるとき",prompt:m`$x^2+2x-3\le0$ を解きなさい。`,steps:[
    {title:"",text:m`符号が変わる境界を調べます。因数分解すると、$x=-3,1$ で積が $0$ です。`,tex:m`x^2+2x-3=(x+3)(x-1)`},
    {title:"",text:m`根の間では $x+3$ は正、$x-1$ は負で、積は負です。等号があるので両端も含めます。`,tex:m`-3\le x\le1`,drawing:{kind:"quadratic-region",task:{mode:"le",a:1,h:-1,k:-4}}},
  ]},items:[inequality(1,-2,3,"<"),inequality(1,1,4,"\\ge"),inequality(2,-1,3,">"),inequality(1,0,3,"\\le"),inequality(1,-3,-1,"\\ge"),inequality(2,1,3,"<"),inequality(1,-2,2,"\\le"),inequality(1,0,2,">")]},
 {id:"negative-leading-sign",title:"上に凸の放物線で範囲を選ぶ",why:"因数の積に負の数を掛けると、正負が逆になります。",sample:inequality(-1,-1,2,">"),
  example:{title:"負号の影響を調べる",prompt:m`$-x^2-2x+3<0$ を解きなさい。`,steps:[
    {title:"",text:m`負号をくくると、$-(x+3)(x-1)$。全体が負になるには、負号を付ける前の積が正になる必要があります。`,tex:m`(x+3)(x-1)>0`},
    {title:"",text:m`$x+3$ と $x-1$ が同符号になるのは根の外側です。両端では値が $0$ なので除きます。`,tex:m`x<-3\quad\text{または}\quad x>1`,drawing:{kind:"quadratic-region",task:{mode:"lt",a:-1,h:-1,k:4}}},
  ]},items:[inequality(-1,0,3,">"),inequality(-1,-2,1,"\\le"),inequality(-2,1,4,"<"),inequality(-1,-3,2,"\\ge"),inequality(-2,-2,2,"\\ge"),inequality(-1,-1,3,"<"),inequality(-1,1,3,"\\le"),inequality(-2,0,2,">")]},
],[boundaryPrep,{id:"graph-sign",title:"関数値の符号と軸の上下",why:"縦座標が正なら上、負なら下、$0$ なら軸上です。",sample:signAt(1,-1,2,0),items:[signAt(1,-1,2,3),signAt(1,-1,2,-1),signAt(-1,0,3,4)]}]);

export const specialSignCases:{a:number;h:number;k:number;rel:Rel;answer:string}[]=[];
function special(a:number,h:number,k:number,rel:Rel):Worked{
 const positive=rel===">"||rel==="\\ge",closed=rel==="\\ge"||rel==="\\le",same=positive===(a>0);
 const answer=k===0?(same?(closed?"すべての実数。":m`$x\ne${h}$ のすべての実数。`):(closed?m`$x=${h}$。`:"解なし。")):(same?"すべての実数。":"解なし。");
 specialSignCases.push({a,h,k,rel,answer});
 const estimate=`${vertexForm(a,h,k)}${a>0?"\\ge":"\\le"}${k}`;
 const bound=m`実数の平方は非負なので、$${estimate}$ です。`;
 const reason=k!==0?`左辺は常に${a>0?"正":"負"}なので、求める不等式は${same?"すべての実数で成り立ちます。":"成り立たず、解はありません。"}`:same?(closed?"したがって、すべての実数が解です。":m`等号を含まないので、解は $x=${h}$ を除くすべての実数です。`):(closed?m`求める向きと両立するのは左辺が $0$ のときだけです。平方の中を $0$ にすると $x=${h}$。`:`左辺が${a>0?"負":"正"}になることはないので、解はありません。`);
 const problem=m`$${vertexForm(a,h,k)}${rel}0$`;
 return solved(k===0?m`${problem} を解きなさい。`:m`${problem} を解き、左辺の符号を使って理由を説明しなさい。`,
  k===0?answer:m`$${estimate}${a>0?">":"<"}0$ なので、${answer}`,
  k===0&&closed&&!same?"平方の非負性と求める不等号を両立する値は何か考えます。":"平方の非負性から、左辺が求める符号になれるか考えます。",bound+reason);
}
export const specialInequality=topic("m1-quadratic-inequality-boundaries","接する・交わらない場合の不等式","軸に接するとき、接点の前後で符号は変わるだろうか？",[
 m`実数解のない方程式と、解のない不等式は同じ意味ではありません。$x^2+1=0$ の実数解はありませんが、$x^2+1>0$ はすべての実数で成り立ちます。`,
 m`$(x-1)^2$ は $x=1$ でだけゼロ、それ以外で正です。したがって $(x-1)^2\ge0$ はすべての実数、$(x-1)^2>0$ は $x\ne1$、$(x-1)^2\le0$ は $x=1$、$(x-1)^2<0$ は解なしです。`,
 m`負の係数を掛ければ符号は逆になります。例えば $-(x-1)^2\ge0$ は $x=1$ のみ。$0$ になる点だけでなく、$0$ になる点以外の符号を必ず調べます。`,
],"ゼロになる点と、それ以外の符号を分けて判断します。",[
 {id:"tangent-sign",title:"接点で等号になるかを確かめる",why:"平方がゼロになる一点と、それ以外を分ければ四種類の不等号を判断できます。",sample:special(1,1,0,">"),
  example:{title:"接点の両側を調べる",prompt:m`$-(x-3)^2<0$ を解きなさい。`,steps:[
    {title:"",text:m`平方は $x=3$ のときだけ $0$。その左右ではどちらも正なので、負号を付けるとどちらも負です。`,tex:m`x<3\quad\text{または}\quad x>3`,drawing:{kind:"quadratic-region",task:{mode:"lt",a:-1,h:3,k:0}}},
  ]},items:[special(1,2,0,"\\le"),special(1,-1,0,"<"),special(-1,4,0,"\\ge"),special(2,3,0,"\\ge"),special(-2,-1,0,"<"),special(-1,-3,0,">"),special(1,-2,0,">"),special(-2,0,0,"\\le")]},
 {id:"no-intersection-sign",title:"0になる点がなくても符号は判断できる",why:"$a(x-h)^2+k$ の形で、$a,k$ がともに正なら全体は常に正、ともに負なら常に負です。",sample:special(1,0,1,">"),
  example:{title:"一番低い点で確かめる",prompt:m`$x^2+2x+2>0$ を解きなさい。`,steps:[
    {title:"",text:m`平方完成すると、一番小さい値が分かります。`,tex:m`x^2+2x+2=(x+1)^2+1`},
    {title:"",text:m`$(x+1)^2$ は $0$ 以上。最小値でも $1$ なので、すべての実数が解です。`,drawing:{kind:"quadratic-region",task:{mode:"gt",a:1,h:-1,k:1}}},
  ]},items:[special(-1,2,-3,"<"),special(-1,2,-1,"\\le"),special(2,-1,1,"\\ge"),special(-2,0,-3,">"),special(1,-2,3,"\\le"),special(2,-3,1,"<"),special(2,0,1,">"),special(-1,-1,-1,"\\ge")]},
],[squarePrep,boundaryPrep]);
quadraticInequality.lesson.prerequisites=[{slug:"m1-equation-graph",label:"二次方程式とグラフ"}];
specialInequality.lesson.prerequisites=[{slug:"m1-quadratic-inequality",label:"二次不等式とグラフの符号"}];
export const quadraticInequalityTopics=[quadraticInequality,specialInequality];
addRepairExamples(quadraticInequality,"positive-leading-sign",["2","4"]);
addRepairExamples(quadraticInequality,"negative-leading-sign",["2","4"]);
addRepairExamples(specialInequality,"tangent-sign",["2","3","4","5","6","8"]);
addRepairExamples(specialInequality,"no-intersection-sign",["2","4"]);
