import {quadraticTopic as topic,m,w,solved,num,signed,poly,vertexForm,addRepairExamples} from "./math1-quadratic-authoring";
import {addPair,type Worked,type Skill} from "./math1-topic";
export const completionCases:{a:number;b:number;c:number;answer:string}[]=[];
export function complete(a:number,b:number,c:number):Worked{
 const t=b/(2*a),k=c-a*t*t,original=poly(a,b,c),square=`(x${signed(t)})^2`,outside=a===1?"":a===-1?"-":num(a),constant=c===0?"":signed(c);
 completionCases.push({a,b,c,answer:vertexForm(a,-t,k)});
 const steps:string[]=[];
 if(a!==1)steps.push(m`二次と一次の項から $${num(a)}$ をくくると、$${original}=${outside}(${poly(1,b/a,0)})${constant}$。`);
 steps.push(m`$(x+p)^2$ の一次の項は $2px$。$2p=${num(b/a)}$ なので $p=${num(t)}$ です。したがって $${square}=${poly(1,b/a,t*t)}$。`);
 steps.push(a===1?m`平方を作るために増えた $${num(t*t)}$ を引きます。$${original}=${square}-${num(t*t)}${constant}$。`:m`括弧内で増えた $${num(t*t)}$ を引くと、$${original}=${outside}\{${square}-${num(t*t)}\}${constant}$。`);
 if(a!==1)steps.push(m`外の $${num(a)}$ は補正にも掛かるので、$${num(a)}\cdot(-${num(t*t)})=${num(-a*t*t)}$。したがって $${original}=${outside}${square}${signed(-a*t*t)}${constant}$。`);
 if(c!==0)steps.push(m`定数をまとめると $${original}=${vertexForm(a,-t,k)}$。`);
 return solved(m`$${original}$ を平方完成しなさい。`,m`$${vertexForm(a,-t,k)}$。`,a===1?m`平方の中間項 $2px$ を $${poly(0,b,0)}$ に合わせます。`:m`二次と一次の項から $${num(a)}$ をくくり、括弧内の中間項を合わせます。`,steps);
}
const expand=(t:number):Worked=>solved(m`$(x${signed(t)})^2$ を展開しなさい。`,m`$${poly(1,2*t,t*t)}$。`,"同じ括弧を二つ掛け、中間項も計算します。",m`$(x${signed(t)})(x${signed(t)})=x^2${signed(t)}x${signed(t)}x+${num(t*t)}=${poly(1,2*t,t*t)}$。`);
function fraction(a:number,b:number):Worked{
 const left=4*a,right=4*b,terms=[a,b].flatMap(x=>
  Number.isInteger(2*x)?[m`$${num(x)}=\frac{${4*x}}{4}$`]:[]);
 const conversion=terms.length?m`分母を $4$ にそろえると、${terms.join("、")}。`:"";
 return solved(m`$${num(a)}+(${num(b)})$ を計算しなさい。`,m`$${num(a+b)}$。`,
  "分母をそろえてから、分子を足します。",
  m`${conversion}分子をまとめて $\frac{${left}${signed(right)}}{4}=${num(a+b)}$。`);
}
const expandPrep:Skill={id:"expand-square",title:"平方の中間項を確認",why:"平方の公式には、二つの積を合わせた中間項があります。",sample:expand(2),items:[expand(3),expand(-5),expand(-7)]};
const fractionPrep:Skill={id:"fraction-sum",title:"分数の補正を計算",why:"平方完成で生じた分数も、分母をそろえて計算します。",sample:fraction(0.75,0.5),items:[fraction(0.5,0.25),fraction(1,-2.25),fraction(2,-0.25)]};
const readVertex=(a:number,h:number,k:number):Worked=>w(m`$y=${vertexForm(a,h,k)}$ の頂点と軸を答えなさい。`,m`頂点は $(${num(h)},${num(k)})$、軸は $x=${num(h)}$。`,"括弧の中が $0$ になる入力を求め、そのとき残る高さを読みます。",m`$x=${num(h)}$ のとき平方の部分は $0$ で $y=${num(k)}$。$a\ne0$ のとき $y=a(x-h)^2+k$ の頂点は $(h,k)$ です。`);
export const squareBasic=topic("m1-completing-square","平方完成の基本","一次の係数を半分にすると、なぜ平方が作れるのだろう？",[
 m`平方完成は、二次式を平方のまとまりを使う形に直すことです。$x^2+6x+2$ を $(x+3)^2-7$ に直すと、関数 $y=(x+3)^2-7$ の頂点が $(-3,-7)$ と読めます。`,
 m`$(x+3)^2=x^2+6x+9$ なので、$x^2+6x$ を平方にするには $9$ が必要です。ただ足すと値が変わるため、同時に $9$ を引きます。$x^2+6x+2=(x+3)^2-9+2$ です。`,
 m`一次の係数が奇数でも同じです。$x^2+3x+1=(x+\frac32)^2-\frac94+1=(x+\frac32)^2-\frac54$。一次の係数の半分を使い、その二乗を補正します。`,
 m`変形後の式を展開すると元に戻ります。いくつかの数を代入して一致するだけでは、すべての入力で等しい理由にはなりません。`,
],"平方を作るために増えた数を引き、値を変えずに形を直します。",[
 {id:"integer-completion",title:"一次の係数を半分にする",why:m`$(x+p)^2$ を展開したときに $6x$ が現れるように、$p$ を決めます。`,sample:complete(1,6,2),
  example:{title:"負の係数も半分にする",prompt:m`$x^2-8x+6$ を平方完成しなさい。`,steps:[
    {title:"",text:m`$(x+p)^2$ の一次の係数は $2p$。$2p=-8$ から $p=-4$ です。`,drawing:{kind:"complete",task:{half:-4,constant:6}}},
    {title:"",text:m`平方で増えた $16$ を引き、元の $6$ と合わせます。$-16+6=-10$ なので、$x^2-8x+6=(x-4)^2-10$ です。`},
  ]},items:[complete(1,4,1),complete(1,8,3),complete(1,10,4),complete(1,-6,5),complete(1,-4,-2),complete(1,2,0),complete(1,-2,5),complete(1,6,-1)]},
 {id:"fraction-completion",title:"分数でも同じ補正を行う",why:"一次の係数が奇数でも、平方の中に入る数はその半分です。",sample:complete(1,3,1),
  example:{title:"半分にすると分数になるとき",prompt:m`$x^2+3x+1$ を平方完成しなさい。`,steps:[
    {title:"",text:m`$(x+p)^2$ の一次の係数を合わせると $2p=3$。半分にした数を二乗すると $\frac94$ です。`,tex:m`(x+\frac32)^2=x^2+3x+\frac94`,transfer:{"source":"p=3\\div2=\\textcolor{#176c82}{\\frac{3}{2}}","target":"(x+\\textcolor{#176c82}{\\frac{3}{2}})^2=x^2+3x+\\textcolor{#936114}{\\frac{9}{4}}","parts":[{"tex":"\\frac{3}{2}","color":"#176c82"}]}},
    {title:"",text:m`平方で増えた $\frac94$ を両辺から引きます。`,tex:m`x^2+3x=(x+\frac32)^2-\frac94`,transfer:{"source":"(x+\\frac{3}{2})^2=x^2+3x+\\textcolor{#936114}{\\frac{9}{4}}","target":"x^2+3x=(x+\\frac{3}{2})^2-\\textcolor{#936114}{\\frac{9}{4}}","parts":[{"tex":"\\frac{9}{4}","color":"#936114"}]}},
    {title:"",text:m`元の $1$ を戻すと、定数は $-\frac94+1=-\frac54$。よって $x^2+3x+1=(x+\frac32)^2-\frac54$ です。`},
  ]},items:[complete(1,-3,2),complete(1,1,1),complete(1,-5,2),complete(1,5,0),complete(1,-1,-1),complete(1,7,3)]},
],[expandPrep,fractionPrep]);
addPair(squareBasic,"vertex-reading","平方の形から頂点を読む","括弧の符号をそのまま座標にせず、平方の部分が $0$ になる入力を探します。",[readVertex(1,-2,3),readVertex(1,1.5,-0.25)]);
addPair(squareBasic,"completion-check","増えた定数を補正する","等しい式かは展開して係数を比較します。平方を作ったときに増える定数を引きます。",[
 w(m`$x^2+4x+1=(x+2)^2+1$ という変形を直し、理由を答えなさい。`,m`正しくは $(x+2)^2-3$。右辺に余分な $4$ が増えているので引きます。`,"右辺の平方を展開して定数項を比べます。",m`$(x+2)^2+1=x^2+4x+5$ で元より $4$ 大きい。よって定数を $1-4=-3$ にします。`),
 w(m`$x^2-6x+2=(x-3)^2+2$ という変形を直し、理由を答えなさい。`,m`正しくは $(x-3)^2-7$。平方で増えた $9$ を引きます。`,"平方に含まれる $9$ を確かめます。",m`$(x-3)^2=x^2-6x+9$。$2-9=-7$ と補正します。`),
]);
function factor(a:number,b:number):Worked{
 const original=poly(a,b,0);
 const result=m`${a===-1?"-":num(a)}(${poly(1,b/a,0)})`;
 const divisor=a<0?m`(${num(a)})`:num(a);
 return solved(m`$${original}$ から係数 $${a}$ をくくりなさい。`,m`$${result}$。`,
  "それぞれの項を、くくる係数で割ります。",
  m`括弧の中の係数は $${num(a)}\div${divisor}=1$ と $${num(b)}\div${divisor}=${num(b/a)}$。したがって $${original}=${result}$。`);
}
const factorPrep:Skill={id:"factor-leading",title:"二次と一次の項から係数をくくる",why:"括弧の中のすべての項を同じ係数で割ります。",sample:factor(2,8),items:[factor(3,6),factor(-1,8),factor(-2,8)]};
export const squareLeading=topic("m1-completing-square-coefficient","係数をくくる平方完成","括弧の中で増えた数は、式全体ではいくつ分だろう？",[
 m`$ax^2+bx+c$（$a\ne0$）では、まず二次と一次の項から $a$ をくくります。定数項は外に残すと、補正をまとめやすくなります。`,
 m`$2x^2+8x+1=2(x^2+4x)+1=2\{(x+2)^2-4\}+1=2(x+2)^2-7$。括弧の中で引いた $4$ にも $2$ が掛かるので、補正は $-8$ です。`,
 m`$-x^2+4x+3=-(x^2-4x)+3=-\{(x-2)^2-4\}+3=-(x-2)^2+7$。負の係数をくくったときは、一次の項も補正項も符号に注意します。`,
],"外の係数を補正項にも掛け、最後に定数をまとめます。",[
 {id:"positive-leading",title:"括弧の中で平方を作る",why:"くくった後の一次係数を半分にします。元の一次係数をそのまま半分にはしません。",sample:complete(2,8,1),
  example:{title:"外の係数を掛ける",prompt:m`$2x^2-12x+5$ を平方完成しなさい。`,steps:[
    {title:"",text:m`$2$ でくくります。平方にするのは括弧の中です。`,tex:m`2(x^2-6x)+5`},
    {title:"",text:m`$(x+p)^2$ の中間項を合わせると $2p=-6$ で $p=-3$。増えた $9$ を括弧の中で引きます。`,tex:m`2\{(x-3)^2-9\}+5`},
    {title:"",text:m`定数だけをまとめます。$-9$ にも外の $2$ が掛かります。`,tex:m`2\cdot(-9)+5=-13`,transfer:{"source":"\\textcolor{#176c82}{2}\\{(x-3)^2\\textcolor{#936114}{-9}\\}+5","target":"\\textcolor{#176c82}{2}\\cdot(\\textcolor{#936114}{-9})+5=-13","parts":[{"tex":"2","color":"#176c82"},{"tex":"-9","color":"#936114"}]}},
    {title:"",text:m`$2x^2-12x+5=2(x-3)^2-13$ です。展開すると定数は $18-13=5$ に戻ります。`},
  ]},items:[complete(2,4,3),complete(3,6,1),complete(2,-8,5),complete(2,2,1),complete(4,-4,0),complete(0.5,2,-1),complete(3,-12,2),complete(2,6,-2)]},
 {id:"negative-leading",title:"負号を補正項にも掛ける",why:"括弧内で引いた数に負の係数を掛けると、外では正の補正になります。",sample:complete(-1,4,3),
  example:{title:"負の係数を掛ける",prompt:m`$-2x^2+12x+5$ を平方完成しなさい。`,steps:[
    {title:"",text:m`$-2$ でくくります。平方にするのは括弧の中です。`,tex:m`-2(x^2-6x)+5`},
    {title:"",text:m`$(x+p)^2$ の中間項を合わせると $2p=-6$ で $p=-3$。増えた $9$ を括弧の中で引きます。`,tex:m`-2\{(x-3)^2-9\}+5`},
    {title:"",text:m`定数だけに注目すると、$-9$ に $-2$ を掛けるので $+18$ になります。`,tex:m`-2\cdot(-9)+5=23`,transfer:{"source":"\\textcolor{#176c82}{-2}\\{(x-3)^2\\textcolor{#936114}{-9}\\}+5","target":"\\textcolor{#176c82}{-2}\\cdot(\\textcolor{#936114}{-9})+5=23","parts":[{"tex":"-2","color":"#176c82"},{"tex":"-9","color":"#936114"}]}},
    {title:"",text:m`$-2x^2+12x+5=-2(x-3)^2+23$ です。展開すると定数は $-18+23=5$ に戻ります。`},
  ]},items:[complete(-1,-2,3),complete(-2,8,1),complete(-1,3,0),complete(-3,-6,2),complete(-2,2,-1),complete(-0.5,2,1)]},
],[factorPrep,expandPrep]);
addPair(squareLeading,"vertex-reading","係数があっても頂点を読む","平方の係数が変わっても、平方の部分が $0$ になる横座標と残る定数が頂点です。",[readVertex(2,-1,3),readVertex(-2,1,-1)]);
addPair(squareLeading,"outer-factor-check","補正項への掛け忘れを直す","平方にするため括弧内で足して引いた数にも、外の係数が掛かります。",[
 w(m`$2x^2+8x+1=2(x+2)^2-3$ という変形を直し、理由を答えなさい。`,m`$2(x+2)^2-7$。補正は $-4$ ではなく $2\cdot(-4)=-8$ だからです。`,"括弧内の補正に外の $2$ を掛けたか見ます。",m`$2\{(x+2)^2-4\}+1=2(x+2)^2-8+1$。`),
 w(m`$-x^2+4x+3=-(x-2)^2-1$ という変形を直し、理由を答えなさい。`,m`$-(x-2)^2+7$。括弧内の $-4$ に負号を掛けると $+4$ になるからです。`,"外の負号が補正項にも掛かります。",m`$-\{(x-2)^2-4\}+3=-(x-2)^2+4+3$。`),
]);
squareBasic.lesson.prerequisites=[{slug:"m1-parabola-translation",label:"平行移動と対応する点"},{slug:"m1-product-identities",label:"乗法公式と式の形"}];
squareLeading.lesson.prerequisites=[{slug:"m1-completing-square",label:"平方完成の基本"}];
export const completingSquareTopics=[squareBasic,squareLeading];
addRepairExamples(squareBasic,"fraction-sum",["2"]);
addRepairExamples(squareLeading,"factor-leading",["2"]);
