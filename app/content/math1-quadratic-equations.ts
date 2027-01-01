import {addRepairExamples,quadraticTopic as topic,m,w,solved,num,poly,signed,linearFactor,squarePrep,substitutionPrep} from "./math1-quadratic-authoring";
import {addPair,type Worked,type Skill} from "./math1-topic";
export const rootCases:{p:number;q:number;a:number;expression:string}[]=[];
function factorSolve(p:number,q:number,a=1):Worked{
 const expr=poly(a,-a*(p+q),a*p*q);rootCases.push({p,q,a,expression:expr});
 const product=p===q?m`(x${signed(-p)})^2`:`${linearFactor(p)}${linearFactor(q)}`;
 const division=a===1?"":m`両辺を $${num(a)}$ で割ると $${product}=0$。`;
 const condition=p===q?m`平方がゼロなので $x${p===0?"":signed(-p)}=0$。`:m`積がゼロなので $x${p===0?"":signed(-p)}=0$ または $x${q===0?"":signed(-q)}=0$。`;
 return w(m`$${expr}=0$ を解きなさい。`,m`$x=${[...new Set([p,q])].sort((a,b)=>a-b).map(num).join(",")}$。`,"左辺を因数分解し、積がゼロになる条件を調べます。",m`$${a===1?"":num(a)}${product}=0$。`+division+condition);
}
function squareSolve(h:number,c:number):Worked{
 const inner=h===0?"x":`x${signed(-h)}`,left=h===0?"x^2":`(${inner})^2`;
 const prompt=m`$${left}=${c}$ を実数の範囲で解きなさい。`;
 if(c<0)return solved(prompt,"実数解はありません。","実数の二乗が取れる値を考えます。",
  m`実数の二乗は $0$ 以上です。右辺は $${c}<0$ なので、実数解はありません。`);
 if(c===0)return solved(prompt,m`$x=${num(h)}$。`,"二乗して $0$ になる数を考えます。",
  m`二乗して $0$ になるのは $0$ だけ。$${inner}=0$`+(h===0?" です。":m` より $x=${num(h)}$。`));
 const r=Math.sqrt(c),root=Number.isInteger(r)?num(r):m`\sqrt{${c}}`;
 const answer=Number.isInteger(r)?m`$x=${num(h-r)},${num(h+r)}$。`:m`$x=${h===0?"":num(h)}\pm${root}$。`;
 const sign=m`正負どちらも二乗すると $${c}$ になるので、$${inner}=\pm${root}$`;
 return solved(prompt,answer,"二乗して同じ値になる数を、符号に注意して考えます。",
  sign+(h!==0?(h>0?m`。両辺に $${num(h)}$ を足すと、`:m`。両辺から $${num(-h)}$ を引くと、`)+answer
    :Number.isInteger(r)?"。つまり "+answer:"。"));
}
const zeroProduct=(p:number,q:number):Worked=>w(m`$${linearFactor(p)}${linearFactor(q)}=0$ から、それぞれの因数について成り立つ条件を書きなさい。`,m`$x${p===0?"":signed(-p)}=0$ または $x${q===0?"":signed(-q)}=0$。`,"どちらの因数も $0$ でないとすると、積は $0$ になりますか。","二つとも $0$ でなければ積も $0$ にはなりません。積が $0$ なら、少なくとも一方の因数は $0$ です。");
const zeroPrep:Skill={id:"zero-product",title:"積がゼロになる条件",why:"少なくとも一方がゼロという、またはの条件に分けます。",sample:zeroProduct(1,-2),items:[zeroProduct(2,-3),zeroProduct(0,4),zeroProduct(-1,3)]};
export const factorEquation=topic("m1-quadratic-factor-equation","因数分解・平方根と二次方程式","積が $0$ になる条件と、二乗して同じ値になる数を調べよう。",[
 m`二次方程式は $ax^2+bx+c=0$（$a\ne0$）の形に整理できる方程式です。ここでは実数の解をすべて求めます。`,
 m`積 $AB=0$ なら $A=0$ または $B=0$。例えば $(x-2)(x+3)=0$ なら $x=2,-3$。積がゼロでない場合には同じ分け方はできません。`,
 m`$x^2=9$ の解は $x=\pm3$。記号 $\sqrt9$ 自体は正の平方根 $3$ ですが、方程式の解は負の平方根も含みます。`,
 m`$x^2=3x$ で両辺を $x$ で割ると $x=0$ の可能性を失います。$x(x-3)=0$ と整理して $x=0,3$ を求めます。ゼロかもしれない式では、そのまま割りません。`,
],"ゼロの積か平方の形に直し、すべての実数解を残します。",[
 {id:"factor-equation",title:"ゼロの積へ直す",why:"右辺をゼロにして積の形にすると、二つの一次方程式へ分けられます。",sample:factorSolve(2,-3),
  example:{title:"積が 0 になるとき",prompt:m`$x^2-x-12=0$ を解きなさい。`,steps:[
    {title:"",text:m`掛けて $-12$、足して $-1$ になる $3$ と $-4$ を使って因数分解します。`,tex:m`(x+3)(x-4)=0`},
    {title:"",text:m`積が $0$ なので、少なくとも一方の因数が $0$。$x=-3$ または $x=4$ です。`,tex:m`x+3=0\quad\text{または}\quad x-4=0`,transfer:{"source":"(\\textcolor{#176c82}{x+3})(\\textcolor{#936114}{x-4})=0","target":"\\textcolor{#176c82}{x+3}=0\\ \\text{または}\\ \\textcolor{#936114}{x-4}=0","parts":[{"tex":"x+3","color":"#176c82"},{"tex":"x-4","color":"#936114"}]}},
  ]},items:[factorSolve(1,4),factorSolve(-2,3),factorSolve(0,7),factorSolve(-1,-4),factorSolve(1,3,2),factorSolve(2,2),factorSolve(-3,1),factorSolve(0,-2)]},
 {id:"square-equation",title:"平方根の正負を残す",why:"中身の二乗が正の数なら、中身は正負二つの平方根です。",sample:squareSolve(0,9),
  example:{title:"二乗する前の二つの値",prompt:m`$(x+1)^2=9$ を実数の範囲で解きなさい。`,steps:[
    {title:"",text:m`二乗して $9$ になるのは $3$ と $-3$ です。どちらからも $1$ を引きます。`,tex:m`x+1=\pm3\quad\Longrightarrow\quad x=-1\pm3`},
    {title:"",text:m`$x=-1\pm3$ は、$-1$ から左右に $3$ ずつ進んだ二点です。`,tex:m`x=-4,\ 2`,drawing:{kind:"measure-distance",task:{mode:"points",center:-1,distance:3}}},
  ]},items:[squareSolve(1,4),squareSolve(-2,9),squareSolve(0,5),squareSolve(2,3),squareSolve(-1,16),squareSolve(0,7)]},
],[zeroPrep,squarePrep]);
addPair(factorEquation,"square-zero","平方がゼロの解","正負に書いてもゼロは同じ数です。中身がゼロになる一つの値を求めます。",[squareSolve(3,0),squareSolve(-2,0)]);
addPair(factorEquation,"square-negative","実数の平方の符号","実数の平方は非負なので、負の値にはなりません。",[squareSolve(1,-1),squareSolve(0,-4)]);
addPair(factorEquation,"unsafe-division","未知数で割る前にゼロを残す","ゼロで割れないため、未知数で割る操作はゼロの解を失うことがあります。移項して共通因数を取り出します。",[
 w(m`$x^2=4x$ を $x$ で割って $x=4$ とした解答を直しなさい。`,m`$x=0,4$。$x=0$ も元の式を満たします。`,m`両辺から $4x$ を引き、左辺の共通因数 $x$ をくくります。`,m`$x(x-4)=0$。$x=0$ と $x=4$ の両方を残します。`),
 w(m`$x^2+2x=0$ を $x$ で割って $x=-2$ とした解答を直しなさい。`,m`$x=0,-2$。`,"共通因数をくくっても、それで割らなければゼロの解が残ります。",m`$x(x+2)=0$ より $x=0$ または $x=-2$。`),
]);
function discriminant(a:number,b:number,c:number):string{
 const factor=(v:number)=>v<0?`(${v})`:String(v);
 const product=4*a*c;
 return m`\begin{aligned}D&=${factor(b)}^2-4\cdot${factor(a)}\cdot${factor(c)}\\&=${b*b}${signed(-product)}=${b*b-product}\end{aligned}`;
}
function formula(a:number,b:number,c:number):Worked{
 const D=b*b-4*a*c;
 let simplified="",factor=1,reduction=1;
 if(D>0){
  for(let s=1;s*s<=D;s++)if(D%(s*s)===0)factor=s;
  const radicand=D/(factor*factor),gcd=(u:number,v:number):number=>v===0?Math.abs(u):gcd(v,u%v);
  const divisor=gcd(gcd(b,factor),2*a),u=-b*Math.sign(a)/divisor,v=factor/divisor,den=2*Math.abs(a)/divisor;
  reduction=divisor;
  const radical=radicand===1?String(v):`${v===1?"":v}\\sqrt{${radicand}}`;
  const numerator=`${u===0?"":u}\\pm${radical}`;
  simplified=den===1?numerator:m`\frac{${numerator}}{${den}}`;
 }
 const answer=D<0?"実数解はありません。":D===0?m`$x=${num(-b/(2*a))}$。`:m`$x=${simplified}$。`;
 return solved(m`$${poly(a,b,c)}=0$ を解の公式で解きなさい。`,answer,"係数を符号ごと読み、判別式を計算します。",[
 m`$ax^2+bx+c=0$ と比べて $a=${a},b=${b},c=${c}$。
$${discriminant(a,b,c)}$`,
 D<0?m`$D<0$ なので実数の平方根がなく、実数解はありません。`:D===0?m`$\sqrt D=0$ なので、$+\sqrt D$ と $-\sqrt D$ は同じ値です。$x=\frac{-(${b})}{2\cdot(${a})}=${num(-b/(2*a))}$。`:m`$x=\frac{-b\pm\sqrt D}{2a}$ に同じ係数を入れると、$x=\frac{-(${b})\pm\sqrt{${D}}}{2\cdot(${a})}$。`,
 ...(D>0?[m`${factor>1?m`$\sqrt{${D}}=${factor}\sqrt{${D/(factor*factor)}}$。`:""}${reduction>1?"分子全体と分母を共通因数で割ると":"符号と分母を整理すると"} $x=${simplified}$。${a<0?"分母の符号を直すと正負の対応は入れ替わりますが、二つの解は同じです。":""}`]:[])
 ]);
}
function countRoots(a:number,b:number,c:number):Worked{
 const D=b*b-4*a*c,n=D>0?2:D===0?1:0;
 const reason=D>0?m`$+\sqrt D$ と $-\sqrt D$ が異なるので、実数解は $2$ 個です。`
  :D===0?m`$\sqrt D=0$ なので、二つの解は重なり、異なる実数解は $1$ 個です。`
  :m`根号の中が負なので、実数解は $0$ 個です。`;
 return solved(m`$${poly(a,b,c)}=0$ の異なる実数解の個数を判別式で調べなさい。`,
  m`$${n}$ 個。`,m`解の公式で、$\pm\sqrt D$ は何通りの実数になりますか。`,
  m`$${discriminant(a,b,c)}$
${reason}`);
}
export const formulaEquation=topic("m1-quadratic-formula","解の公式と実数解の個数","平方根の中を見ると、実数解がいくつあるか分かるだろうか？",[
 m`$ax^2+bx+c=0$（$a\ne0$）を $a$ で割って平方完成すると、$(x+\frac b{2a})^2=\frac{b^2-4ac}{4a^2}$。分母 $4a^2$ は正なので、右辺の符号は $b^2-4ac$ で決まります。`,
 m`$D=b^2-4ac\ge0$ のとき、両辺を $4a^2$ 倍して $(2ax+b)^2=D$。よって $2ax+b=\pm\sqrt D$、$x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$ が解の公式です。$a$ が負でも使えます。`,
 m`$D>0$ なら異なる実数解が二つ、$D=0$ なら一つ（重解）、$D<0$ なら実数解はありません。`,
],"係数を符号ごと代入し、根号の中の値から実数解の個数を調べます。",[
 {id:"quadratic-formula",title:"符号を保って公式へ代入する",why:m`公式の分子にある $-b$ は、一次の係数 $b$ の符号を反転したものです。根号の項と分けて計算します。`,sample:formula(1,-2,-1),repairExample:formula(1,-6,2),
  example:{title:"符号と分母を確かめる",prompt:m`$2x^2-4x-1=0$ を解の公式で解きなさい。`,steps:[
    {title:"",text:m`$a=2,\ b=-4,\ c=-1$。まず根号の中を求めます。`,tex:m`D=(-4)^2-4\cdot2\cdot(-1)=24`},
    {title:"",text:m`$-b$ は $-4$ の符号を変えた $4$。$\sqrt{24}=2\sqrt6$ です。分母は $2a=4$ です。`,tex:m`x=\dfrac{4\pm2\sqrt6}{4}`,transfer:{"source":"-b=\\textcolor{#176c82}{4},\\quad\\sqrt D=\\textcolor{#936114}{2\\sqrt6}","target":"x=\\dfrac{\\textcolor{#176c82}{4}\\pm \\textcolor{#936114}{2\\sqrt6}}{4}","parts":[{"tex":"4","color":"#176c82"},{"tex":"2\\sqrt6","color":"#936114"}]}},
    {title:"",text:m`分子の両方の項と分母を $2$ で割ります。`,tex:m`x=\dfrac{4\pm 2\sqrt6}{4}=\dfrac{2\pm\sqrt6}{2}`},
  ]},items:[formula(1,2,-1),formula(2,-2,-5),formula(1,-1,-1),formula(3,2,-2),formula(2,1,-2),formula(1,4,1),formula(-1,4,3),formula(-2,2,1)]},
 {id:"discriminant-count",title:"判別式の符号で個数を決める",why:"平方に等しい数が正・ゼロ・負のどれかを調べます。",sample:countRoots(1,-10,25),
  example:{title:"二つの解が重なるとき",prompt:m`$x^2-10x+25=0$ の異なる実数解の個数を判別式で調べなさい。`,steps:[
    {title:"",text:m`判別式は $0$。解の公式の $+\sqrt D$ と $-\sqrt D$ はともに $0$ なので、異なる実数解は $1$ 個です。`,tex:m`D=(-10)^2-4\cdot1\cdot25=0`},
  ]},items:[countRoots(2,3,-2),countRoots(1,2,1),countRoots(1,0,2),countRoots(-1,2,-1),countRoots(2,1,-1),countRoots(2,0,3)]},
],[squarePrep,substitutionPrep]);
addPair(formulaEquation,"formula-no-real","公式と実数の範囲","根号内が負なら実数の平方根がなく、実数解はありません。",[formula(1,2,3),formula(2,2,2)]);
addPair(formulaEquation,"formula-double","重解を一つの値として書く",m`判別式がゼロなら $\sqrt D=0$ で、二つの符号から同じ値が得られます。`,[formula(1,-4,4),formula(2,4,2)]);
function intercept(p:number,q:number):Worked{
 const expression=poly(1,-p-q,p*q),roots=[...new Set([p,q])].sort((a,b)=>a-b),answer=roots.map(x=>m`$(${x},0)$`).join("、")+"。";
 return solved(m`$y=${expression}$ と $x$ 軸の共有点を求めなさい。`,answer,m`$x$ 軸上では $y=0$ です。`,[
 m`$x$ 軸上では $y=0$ なので、$${expression}=0$ を解きます。`,factorSolve(p,q)[3],m`$x=${roots.join(",")}$ と $y=0$ を組にすると、共有点は ${answer}`]);
}
function interceptCount(a:number,b:number,c:number):Worked{
 const D=b*b-4*a*c,n=D>0?2:D===0?1:0;
 const reason=D>0?m`正負の平方根から異なる二つの解が得られるので、共有点は $2$ 個です。`
  :D===0?m`重解なので、共有点は $1$ 個です。ここで放物線は $x$ 軸に接します。`
  :m`実数解がないので、共有点は $0$ 個です。`;
 return solved(m`$y=${poly(a,b,c)}$ と $x$ 軸の共有点の個数を、判別式で説明しなさい。`,m`$D${D>0?">":D===0?"=":"<"}0$ なので共有点は $${n}$ 個。`,m`$y=0$ の方程式の異なる実数解一つが、一つの共有点に対応します。`,[
  m`$x$ 軸上の点の縦座標は $0$ です。共有点の横座標は $${poly(a,b,c)}=0$ の解なので、異なる実数解を数えます。`,
  m`$${discriminant(a,b,c)}$
${reason}`,
 ]);
}
export const equationGraph=topic("m1-equation-graph","二次方程式とグラフ","解を、グラフと $x$ 軸が交わる点の横座標として読もう。",[
 m`$y=f(x)$ と $x$ 軸の共有点では $y=0$。したがって $f(x)=0$ の実数解は、共有点の横座標を表します。方程式の解と点の座標は答えの種類が違います。`,
 m`$y=x^2-x-2$ なら $(x-2)(x+1)=0$ より $x=-1,2$。共有点は $(-1,0),(2,0)$。実数解が二つなら二点で交わり、重解なら一点で接します。実数解がなければ共有点がありません。`,
],"方程式の解を横座標として読み、グラフとの対応を確かめます。",[
 {id:"x-intercepts",title:"横座標に縦座標ゼロを添える",why:"共有点は、横と縦の座標の組です。",sample:intercept(-1,2),
  example:{title:"解を横軸上の点に戻す",prompt:m`$y=x^2+2x-3$ と $x$ 軸の共有点を求めなさい。`,steps:[
    {title:"",text:m`$x$ 軸上では $y=0$。高さが $0$ になる横座標を探します。`,tex:m`x^2+2x-3=(x+3)(x-1)=0`},
    {title:"",text:m`$x=-3,1$ のそれぞれに、縦座標 $0$ を添えます。`,tex:m`(-3,0),\quad(1,0)`,drawing:{kind:"quadratic-region",task:{mode:"zeros",a:1,h:-1,k:-4}}},
  ]},items:[intercept(1,6),intercept(-2,1),intercept(0,4),intercept(-1,-3),intercept(2,2),intercept(-2,4)]},
 {id:"intercept-count",title:"解の個数を共有点の個数へ",why:"異なる実数解と共有点が一対一に対応します。",sample:interceptCount(1,-2,1),
  example:{title:"重なる解と接点",prompt:m`$y=x^2-6x+9$ と $x$ 軸の共有点は何個ですか。判別式を使って説明しなさい。`,steps:[
    {title:"",text:m`$y=0$ とした二次方程式の解の個数を調べます。`,tex:m`D=(-6)^2-4\cdot1\cdot9=0`},
    {title:"",text:m`$D=0$ なので、異なる実数解は一つ。$y=(x-3)^2$ だから、共有点は接点 $(3,0)$ 一つです。`,drawing:{kind:"quadratic-region",task:{mode:"zeros",a:1,h:3,k:0}}},
  ]},items:[interceptCount(1,-4,6),interceptCount(1,2,1),interceptCount(1,0,1),interceptCount(-1,0,2),interceptCount(-1,2,-1),interceptCount(-2,0,-1)]},
],[zeroPrep,substitutionPrep]);
export const quadraticEquationTopics=[factorEquation,formulaEquation,equationGraph];
addRepairExamples(factorEquation,"factor-equation",["3","5","6"]);
addRepairExamples(factorEquation,"square-equation",["3","4"]);
addRepairExamples(formulaEquation,"discriminant-count",["3"]);
addRepairExamples(formulaEquation,"quadratic-formula",["7"]);
addRepairExamples(equationGraph,"x-intercepts",["5"]);
addRepairExamples(equationGraph,"intercept-count",["3","4"]);
