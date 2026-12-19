import {topic,answered,type Worked,type Skill} from "./math1-topic";
const m=String.raw;
const math=(s:string)=>m`$${s}$`;
const sign=(n:number)=>n<0?String(n):m`+${n}`;
const term=(n:number,v:string)=>n===0?"":m`${n<0?"-":""}${Math.abs(n)===1&&v?"":Math.abs(n)}${v}`;
const poly=(a:number,b:number,c:number)=>[term(a,"x^2"),term(b,"x"),term(c,"")].filter(Boolean).map((t,i)=>i&&t[0]!=="-"?"+"+t:t).join("");
const lin=(a:number,b:number)=>term(a,"x")+(b?sign(b):"");
function multiply(a:number,b:number):Worked{return answered([math(m`(${a})(${b})`)+" を計算しなさい。",math(String(a*b))+"。",m`符号を確かめてから ${math(String(Math.abs(a)))} と ${math(String(Math.abs(b)))} を掛けます。`,math(m`(${a})(${b})=${a*b}`)+"。"+(a*b<0?"異符号の積なので負になります。":a<0&&b<0?"負と負の積なので正になります。":"同符号の積なので正になります。") ])}
const prepMultiply:Skill={id:"number-product",title:"符号を含む積",why:"掛ける二数の符号から、積の符号を決めます。",sample:multiply(-2,3),items:[multiply(-3,-4),multiply(2,-5),multiply(-4,-2)]};
function expand(a:number,b:number):Worked{return answered([math(m`${a}x(x${sign(b)})`)+" を展開しなさい。",math(poly(a,a*b,0))+"。",math(m`${a}x`)+" を括弧の両方の項に掛けます。",math(m`${a}x\cdot x+${a}x\cdot(${b})=${poly(a,a*b,0)}`)+"。"])}
const prepExpand:Skill={id:"expand",title:"展開で確かめる",why:"積を各項に配ると元の和へ戻せます。",sample:expand(2,3),items:[expand(3,-2),expand(2,5),expand(4,-1)]};
export {prepMultiply,prepExpand};
function common(k:number,a:number,b:number):Worked {
  const input=poly(k*a,k*b,0),inside=lin(a,b),answer=m`${term(k,"x")}(${inside})`;
  return answered([math(input)+" を因数分解しなさい。",math(answer)+"。",m`両方の項に共通する ${math(term(k,"x"))} を取り出します。`,m`${math(input+"="+term(k,"x")+m`\cdot(${term(a,"x")})+`+(k<0?m`(${term(k,"x")})`:term(k,"x"))+m`\cdot(${b})`)} なので ${math(answer)}。分配法則を逆向きに使いました。`]);
}
function complete(k:number,a:number):Worked {
 const input=m`${term(k,"x^3")}${sign(-k*a*a)}x`,answer=m`${term(k,"x")}(x-${a})(x+${a})`;
 return answered([math(input)+" を整数係数でできるところまで因数分解しなさい。",math(answer)+"。",m`まず ${math(term(k,"x"))} をくくり、残る二乗の差を見ます。`,math(m`${input}=${term(k,"x")}(x^2-${a*a})=${answer}`)+m`。${math(m`${a*a}=${a}^2`)} なので、残った括弧も和と差の積へ直せます。`]);
}
export const factors=topic("m1-common-factors","共通因数と因数分解","どの項にも掛かっている因数を探そう。",[
 m`因数分解は、和の形の式を積の形に直すことです。$6x^2+9x=3x(2x+3)$ の右辺の $3x$ と $2x+3$ は因数です。左辺の $6x^2$ と $9x$ は項であり、因数とは区別します。`,
 m`分配法則 $a(b+c)=ab+ac$ を逆に使います。まず各項を掛け算に分け、共通して掛かっているものを括弧の外へ出します。残りの各項を括弧に入れ、掛け戻して確かめます。`,
 m`$x$ を共通因数としてくくることは、両辺を $x$ で割る操作ではありません。$x=0$ でも因数分解の等式は成り立ちます。くくった後の括弧も、さらに因数分解できるか確認します。`,
 m`例えば $2x^3-8x=2x(x^2-4)=2x(x-2)(x+2)$。共通因数を見つけたところで止めず、二乗の差も使います。ここでは整数係数での因数分解を扱います。`,
],"最初に共通因数を取り出し、残りの式も調べます。",[
 {id:"common",title:"共通因数を取り出す",why:"すべての項に共通する数と文字を、積の形で取り出します。",sample:common(3,2,3),
  example:{title:"共通因数を一つにまとめる",prompt:m`$8x^2-12x$ を因数分解しなさい。`,steps:[
    {title:"",text:m`$8$ と $12$ はともに $4$ の倍数で、両方の項に $x$ があります。共通の $4x$ をくくると、残りが括弧に入ります。`,tex:m`8x^2-12x=4x(2x-3)`,transfer:{"source":"4x\\cdot \\textcolor{#176c82}{2x}-4x\\cdot \\textcolor{#936114}{3}","target":"4x(\\textcolor{#176c82}{2x}-\\textcolor{#936114}{3})","parts":[{"tex":"2x","color":"#176c82"},{"tex":"3","color":"#936114"}]}},
  ]},items:[[2,1,3],[3,1,2],[2,3,-1],[5,2,-3],[-2,1,4],[4,1,-3],[3,2,1]].map(v=>common(v[0],v[1],v[2]))},
 {id:"complete",title:"くくった後も因数分解する",why:"共通因数を取り出した後、二乗の差が残れば和と差の積に直します。",sample:complete(2,2),
  example:{title:"くくった後も分けられるか",prompt:m`$2x^3-8x$ を整数係数でできるところまで因数分解しなさい。`,steps:[
    {title:"",text:m`両方の項に $2x$ があるので、先にくくります。`,tex:m`2x^3-8x=2x(x^2-4)`},
    {title:"",text:m`括弧の中は $x^2-2^2$。二乗の差は和と差の積に直せます。`,tex:m`2x(x^2-4)=2x(x-2)(x+2)`},
  ]},items:[[3,2],[2,3],[1,4],[4,1],[-2,2],[3,3],[2,5]].map(v=>complete(v[0],v[1]))},
],[prepMultiply,prepExpand]);

function monic(a:number,b:number):Worked {
 const input=poly(1,a+b,a*b),answer=m`(x${sign(a)})(x${sign(b)})`;
 return answered([math(input)+" を因数分解しなさい。",math(answer)+"。",m`和が ${math(String(a+b))}、積が ${math(String(a*b))} になる二数を探します。`,m`${math(m`${a}+(${b})=${a+b}`)}、${math(m`(${a})(${b})=${a*b}`)} なので二数は ${math(String(a))} と ${math(String(b))}。${math(answer+"="+input)} と展開して、一次の係数と定数項の両方を確認します。`]);
}
function nonmonic(a:number,b:number,k=2):Worked {
 const input=poly(k,k*b+a,a*b),answer=m`(${k}x${sign(a)})(x${sign(b)})`;
 return answered([math(input)+" を因数分解しなさい。",math(answer)+"。",m`先頭を ${math(m`${k}x\cdot x`)} とし、交差する積の和が ${math(term(k*b+a,"x"))} になる組を探します。`,m`${math(m`(${k}x)(${b})+(${a})x=${term(k*b+a,"x")}`)}、定数の積は ${math(m`(${a})(${b})=${a*b}`)}。したがって ${math(answer)}。展開すると ${math(input)} です。`]);
}
export const quadratics=topic("m1-quadratic-factorization","二次式の因数分解","括弧を展開し直すと、どの積が一次の項を作るだろう？",[
 m`$(x+a)(x+b)=x^2+(a+b)x+ab$ を逆に読みます。$x^2+px+q$ では、和が $p$、積が $q$ となる二数を探します。積だけが合っても十分ではありません。`,
 m`$x^2+x-6$ なら、積が $-6$ なので二数の符号は反対です。$3$ と $-2$ は和も $1$ なので、$(x+3)(x-2)$ です。`,
 m`定数を入れる順に注意します。$(2x+3)(x+1)$ の一次の項は $2x+3x=5x$。$7x$ を作るには $(2x+1)(x+3)$ とすると $6x+x=7x$ です。`,
 m`ここでは整数係数で因数分解できる基本的な式を扱います。候補を決めたら展開し、二次・一次・定数のすべてを元の式と照合します。`,
],"定数項の積だけでなく、一次の係数も一致させます。",[
 {id:"monic",title:"和と積を満たす二数",why:"共通項のある積の公式を逆向きに読みます。",sample:monic(2,3),
  example:{title:"積で候補を絞り、和で決める",prompt:m`$x^2+5x+6$ を因数分解しなさい。`,steps:[
    {title:"",text:m`$(x+a)(x+b)$ とおくと、$ab=6$、$a+b=5$。積も和も正なので、正の整数の組を探します。`,tex:m`\begin{aligned}1\times6=6 &\quad 1+6=7\\2\times3=6 &\quad 2+3=5\end{aligned}`},
    {title:"",text:m`$2$ と $3$ なら、積も和も合います。`,tex:m`x^2+5x+6=(x+2)(x+3)`},
  ]},items:[[1,4],[2,2],[-2,7],[-3,-1],[4,-1],[5,-2],[-4,-2]].map(v=>monic(v[0],v[1]))},
 {id:"nonmonic",title:"交差する積で一次の項を確認",why:"$2x$ と $x$、$1$ と $3$ を使います。$(2x+3)(x+1)$ では一次の項が $2x+3x=5x$ なので、$1$ と $3$ を入れ替えます。",sample:nonmonic(1,3),
  example:{title:"どちらに定数を入れるか",prompt:m`$3x^2+8x+5$ を因数分解しなさい。`,steps:[
    {title:"",text:m`二次の項は $3x\cdot x$、定数項は $1\cdot5$ です。$(3x+1)(x+5)$ を試すと、一次の係数が大きすぎます。`,tex:m`15x+x=16x`},
    {title:"",text:m`$1$ と $5$ を入れ替えます。二次の項と定数項は同じまま、一次の係数が $8$ になります。`,drawing:{kind:"binomial-product",task:{factors:[3,5,1,1],exchange:true}}},
    {title:"",text:m`$3x+5x=8x$ なので、三つの項がすべて一致します。`,tex:m`3x^2+8x+5=(3x+5)(x+1)`},
  ]},items:[[3,1,2],[1,2,3],[-1,3,2],[3,-2,2],[-3,-1,2],[5,1,4],[-1,-2,3]].map(v=>nonmonic(v[0],v[1],v[2]))},
],[prepMultiply,prepExpand]);

function grouped(a:number,b:number):Worked {
 const common=m`x${sign(a)}`,bx=term(b,"x"),input=m`${bx}(${common})+(${common})`,answer=m`(${common})(${bx}+1)`;
 return answered([math(input)+" を因数分解しなさい。",math(answer)+"。",math(m`(${common})`)+" 全体が両方の項にあります。",m`${math(m`${bx}(${common})+1(${common})=${answer}`)}。共通の括弧に掛かる係数 ${math(bx)} と $1$ をまとめます。`]);
}
function groupFour(a:number,b:number):Worked {
 const signedTerm=(n:number,v:string)=>n<0?term(n,v):"+"+term(n,v);
 const input=m`xy${signedTerm(a,"x")}${signedTerm(b,"y")}${sign(a*b)}`,answer=m`(x${sign(b)})(y${sign(a)})`;
 return answered([math(input)+" を因数分解しなさい。",math(answer)+"。",math("x")+" を含む二項と、含まない二項に分けます。",math(m`${input}=x(y${sign(a)})+(${b})(y${sign(a)})=${answer}`)+"。二つの組から同じ括弧が現れるようにまとめます。"]);
}
export const grouping=topic("m1-grouping","まとまりに注目する式変形","同じ形の括弧を、一つの文字のように見よう。",[
 m`共通因数は一文字とは限りません。$2x(x+1)+(x+1)$ では $x+1$ 全体が共通因数なので、$(x+1)(2x+1)$ とできます。最初からすべてを展開しなくてもよいのです。`,
 m`まとまりを一時的に $A$ と置いても構いません。ただし、最後は元の式に戻します。$A=x+1$ なら $2xA+A=A(2x+1)$ です。`,
 m`四つの項も、共通の括弧が現れるよう組にできます。$xy+2x+3y+6=x(y+2)+3(y+2)=(x+3)(y+2)$。$x$ を含む項と含まない項に分けると見つけやすくなります。`,
],"同じ括弧を一つのまとまりと見て、共通因数を探します。",[
 {id:"group",title:"括弧全体を共通因数にする",why:"展開する前に、同じ括弧が掛かっているかを見ます。",sample:grouped(1,2),
  example:{title:"括弧の前にある負号",prompt:m`$4x(x-3)-(x-3)$ を因数分解しなさい。`,steps:[
    {title:"",text:m`$-(x-3)$ は $-1$ と $(x-3)$ の積です。共通の $(x-3)$ に掛かるものをまとめます。`,tex:m`4x(x-3)-(x-3)=(4x-1)(x-3)`,transfer:{"source":"\\textcolor{#176c82}{4x}(x-3)\\textcolor{#936114}{-1}(x-3)","target":"(\\textcolor{#176c82}{4x}\\textcolor{#936114}{-1})(x-3)","parts":[{"tex":"4x","color":"#176c82"},{"tex":"-1","color":"#936114"}]}},
  ]},items:[[2,3],[-1,2],[3,1],[-2,4],[4,2],[5,3],[-3,2]].map(v=>grouped(v[0],v[1]))},
 {id:"four",title:"項を組にして同じ括弧を作る",why:m`$x$ を含む二項と含まない二項に分け、それぞれ共通因数でくくると、同じ括弧が現れます。`,sample:groupFour(2,3),
  example:{title:"どの二項を組にするか",prompt:m`$xy-4x+3y-12$ を因数分解しなさい。`,steps:[
    {title:"",text:m`$x$ のある二項を $x$ で、残りを $3$ でくくると、同じ括弧が現れます。`,tex:m`\begin{aligned}&xy-4x+3y-12\\&=x(y-4)+3(y-4)\end{aligned}`},
    {title:"",text:m`$y-4$ 全体を一つの共通因数として扱います。`,tex:m`x(y-4)+3(y-4)=(x+3)(y-4)`,transfer:{"source":"\\textcolor{#176c82}{x}(y-4)\\textcolor{#936114}{+3}(y-4)","target":"(\\textcolor{#176c82}{x}\\textcolor{#936114}{+3})(y-4)","parts":[{"tex":"x","color":"#176c82"},{"tex":"+3","color":"#936114"}]}},
  ]},items:[[1,2],[2,1],[-1,3],[3,-2],[-2,-1],[4,2],[-3,1]].map(v=>groupFour(v[0],v[1]))},
],[prepMultiply,prepExpand]);
