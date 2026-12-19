import {defineMathOneLesson,completedQuestion,question as q} from "./math1-authoring";
const m=String.raw;

export const expansion=defineMathOneLesson({
  slug:"m1-distributive-expansion",title:"分配法則と展開",basicsTitle:"一つずつ、すべての項に掛ける",
  description:"一つの項は、もう一方の括弧のどの項と掛け合うだろう？",
  prerequisites:[{slug:"m1-like-terms",label:"同類項と括弧の計算"}],
  introduction:[
    m`積の形の式を、和の形に直すことを展開といいます。基本は分配法則 $a(b+c)=ab+ac$ です。例えば、同じ袋が三つあり、一袋に赤い玉が $x$ 個、白い玉が $2$ 個なら、玉の総数は $3(x+2)$ 個とも $3x+6$ 個とも数えられます。`,
    m`分配法則は負の数や文字の式でも成り立ちます。$-2(x-3)$ は $(-2)x+(-2)(-3)=-2x+6$。括弧の一方の項だけに掛けるのではありません。`,
    m`二つの括弧の積では、まず後ろの括弧を一つのまとまりと見て、$(x+2)(x+3)=x(x+3)+2(x+3)$ とします。もう一度分配すると $x^2+3x+2x+6$。最後に同類項をまとめて $x^2+5x+6$ です。`,
    m`掛け算では、同じ文字の指数を足します。$x^2\cdot x=x\cdot x\cdot x=x^3$。足し算 $x^2+x$ とは操作が違います。展開でも、項を掛ける段階と同類項を足す段階を分けましょう。`,
  ],
  rule:m`一つの項を、相手の括弧のすべての項に掛けます。すべての積を書いてから、同類項をまとめます。`,
  examples:[
    {id:"one",guidedIds:["m1-distributive-expansion-g-one-v1"],title:"負の係数を各項に掛ける",prompt:m`$-3x(2x-5)$ を展開しなさい。`,steps:[
      {title:"",text:m`$-3x$ を両方の項に掛けます。後ろの積は、負の係数どうしを掛けるので係数が正になります。`,tex:m`\begin{aligned}&\textcolor{#176c82}{(-3x)}\cdot2x+\textcolor{#176c82}{(-3x)}\cdot(-5)\\&=-6x^2+15x\end{aligned}`},
    ]},
    {id:"two",guidedIds:["m1-distributive-expansion-g-two-v1"],title:"一次の項を作る二つの積",prompt:m`$(2x+1)(x-3)$ を展開しなさい。`,steps:[
      {title:"",text:m`行と列の項を一つずつ掛けます。一次の項になるのは、$x$ を含む項と定数の積です。`,drawing:{kind:"binomial-product",task:{factors:[2,1,1,-3]}}},
      {title:"",text:m`$-6x$ と $x$ をまとめます。`,tex:m`\begin{aligned}&2x^2-6x+x-3\\&=2x^2-5x-3\end{aligned}`},
    ]},
  ],
  supplements:[
    {id:"three",title:"三項すべてに掛ける",text:m`後ろの括弧に三項あるなら、前の $x$ から三つ、前の $1$ から三つの積を書きます。符号も各項に含めます。`,tex:m`(x+1)(x^2-2x+3)=x^3-2x^2+3x+x^2-2x+3=x^3-x^2+x+3`,check:m`$(x-1)(x^2+x+2)$ を展開しなさい。`,answer:m`$x^3+x^2+2x-x^2-x-2=x^3+x-2$。六つの積を書いてから同類項をまとめます。`},
    {id:"multiply",title:"単項式の掛け算",text:m`数の部分を掛け、同じ文字をまとめます。負と負の積は正です。`,tex:m`(-2x)(-3x^2)=6x^3`,check:m`$(3x)(-2x)$ は？`,answer:m`$-6x^2$。数は $3(-2)=-6$、文字は $x\cdot x=x^2$。`},
    {id:"collect",title:"掛けた後の同類項",text:m`文字の部分が同じ項の係数を足します。次数の異なる項はまとめません。`,tex:m`2x^2+3x-x=2x^2+2x`,check:m`$x^2-4x+6x$ は？`,answer:m`$x^2+2x$。一次の項の係数は $-4+6=2$。`},
    {id:"one",title:"一つの項を配る",text:m`括弧の各項に同じ式を掛けます。符号は項に付けたまま計算します。`,tex:m`-2x(x-4)=(-2x)x+(-2x)(-4)=-2x^2+8x`,check:m`$3x(2x-1)$ は？`,answer:m`$3x\cdot2x+3x\cdot(-1)=6x^2-3x$。`},
    {id:"two",title:"括弧同士のすべての積",text:m`前の括弧の各項を、後ろの括弧の各項に掛けます。二項同士なら積は四つです。三項の括弧なら相手も三つあるので、項の個数に合わせて書き出します。`,tex:m`(x-2)(x+4)=x^2+4x-2x-8=x^2+2x-8`,check:m`$(x+1)(x-3)$ は？`,answer:m`$x^2-3x+x-3=x^2-2x-3$。`},
  ],
},{
  ready:[
    completedQuestion("r-multiply","multiply",m`$(2x)(-3x)$ を計算しなさい。`,m`$-6x^2$。`,m`数の部分と文字の部分を分けて掛けます。`,m`$2(-3)\cdot x\cdot x=-6x^2$。`),
    completedQuestion("r-collect","collect",m`$2x^2+3x+4x$ を簡単にしなさい。`,m`$2x^2+7x$。`,m`一次の項だけをまとめます。`,m`一次の項だけをまとめます。$2x^2+(3+4)x=2x^2+7x$。`),
  ],
  guided:[
    completedQuestion("g-one","one",m`$-2x(3x-4)$ を展開しなさい。`,m`$-6x^2+8x$。`,m`$-2x$ を $3x$ と $-4$ に掛けます。`,m`$(-2x)(3x)+(-2x)(-4)=-6x^2+8x$。`),
    completedQuestion("g-two","two",m`$(3x-2)(x+1)$ を展開しなさい。`,m`$3x^2+x-2$。`,m`$3x(x+1)-2(x+1)$ と分けます。`,m`$3x^2+3x-2x-2=3x^2+x-2$。`),
  ],
  practice:[
    completedQuestion("p-one-a","one",m`$4x(x+2)$ を展開しなさい。`,m`$4x^2+8x$。`,m`$4x$ を両方の項に掛けます。`,m`$4x\cdot x+4x\cdot2=4x^2+8x$。`),
    completedQuestion("p-one-b","one",m`$3x(2x+1)$ を展開しなさい。`,m`$6x^2+3x$。`,m`定数 $1$ にも掛けます。`,m`$3x\cdot2x+3x\cdot1=6x^2+3x$。`),
    completedQuestion("p-negative","one",m`$-4x(x-2)$ を展開しなさい。`,m`$-4x^2+8x$。`,m`二つ目の積では、係数 $-4$ と $-2$ を掛けます。`,m`$(-4x)x+(-4x)(-2)=-4x^2+8x$。`),
    completedQuestion("p-fraction","one",m`$\dfrac12x(4x-6)$ を展開しなさい。`,m`$2x^2-3x$。`,m`係数の分数も各項に掛けます。`,m`$\dfrac12\cdot4x^2-\dfrac12\cdot6x=2x^2-3x$。`),
    completedQuestion("p-two-a","two",m`$(x+2)(x+4)$ を展開しなさい。`,m`$x^2+6x+8$。`,m`まず四つの積を書きます。`,m`$x^2+4x+2x+8=x^2+6x+8$。`),
    completedQuestion("p-two-b","two",m`$(x-3)(x+2)$ を展開しなさい。`,m`$x^2-x-6$。`,m`$-3$ を $x$ と $2$ の両方に掛けます。`,m`$x^2+2x-3x-6=x^2-x-6$。`),
    completedQuestion("p-two-c","two",m`$(2x+1)(x-4)$ を展開しなさい。`,m`$2x^2-7x-4$。`,m`一次の項が二つ生まれます。`,m`$2x^2-8x+x-4=2x^2-7x-4$。`),
    completedQuestion("p-two-d","two",m`$(x-2)(x-5)$ を展開しなさい。`,m`$x^2-7x+10$。`,m`定数同士は負と負の積です。`,m`$x^2-5x-2x+10=x^2-7x+10$。`),
    completedQuestion("p-three","three",m`$(x+2)(x^2-2x+3)$ を展開しなさい。`,m`$x^3-x+6$。`,m`$x$ と $2$ をそれぞれ後ろの三項に掛けます。`,m`$x$ を掛けると $x^3-2x^2+3x$、$2$ を掛けると $2x^2-4x+6$。足すと二次の項が消えて $x^3-x+6$ です。`),
    completedQuestion("p-two-variables","two",m`$(x+2y)(x-y)$ を展開しなさい。`,m`$x^2+xy-2y^2$。`,m`$xy$ と $yx$ は同じなのでまとめられます。`,m`$x^2-xy+2xy-2y^2=x^2+xy-2y^2$。`),
  ],
  review:[
    completedQuestion("v-three","three",m`$(x+2)(x^2-x+1)$ を展開しなさい。`,m`$x^3+x^2-x+2$。`,m`$x$ と $2$ をそれぞれ後ろの三項すべてに掛けます。`,m`$x^3-x^2+x+2x^2-2x+2=x^3+x^2-x+2$。`),
    completedQuestion("v-multiply-a","multiply",m`$(-3x)(-4x^2)$ を計算しなさい。`,m`$12x^3$。`,m`係数 $-3$ と $-4$ を掛け、文字の指数を確認します。`,m`係数は $(-3)(-4)=12$、文字は $x\cdot x^2=x^3$。よって $12x^3$。`),
    completedQuestion("v-multiply-b","multiply",m`$(5x^2)(-2x)$ を計算しなさい。`,m`$-10x^3$。`,m`数を掛け、文字の指数を足します。`,m`係数は $5(-2)=-10$、文字は $x^2\cdot x=x^3$。よって $-10x^3$。`),
    completedQuestion("v-collect-a","collect",m`$3x^2-5x+2x$ を簡単にしなさい。`,m`$3x^2-3x$。`,m`一次の項の係数をまとめます。`,m`一次の項だけをまとめます。$3x^2+(-5+2)x=3x^2-3x$。`),
    completedQuestion("v-collect-b","collect",m`$4x^2+x-2x^2$ を簡単にしなさい。`,m`$2x^2+x$。`,m`二次の項の係数をまとめます。`,m`$(4-2)x^2+x=2x^2+x$。`),
    completedQuestion("v-one","one",m`$-3x(x-6)$ を展開しなさい。`,m`$-3x^2+18x$。`,m`$-3x$ を $-6$ にも掛けます。`,m`$(-3x)x+(-3x)(-6)=-3x^2+18x$。`),
    completedQuestion("v-two","two",m`$(2x-3)(x+2)$ を展開しなさい。`,m`$2x^2+x-6$。`,m`四つの積から同類項をまとめます。`,m`$2x^2+4x-3x-6=2x^2+x-6$。`),
  ],
});

export const identities=defineMathOneLesson({
  slug:"m1-product-identities",title:"乗法公式と式の形",basicsTitle:"何を一つのまとまりと見るか",
  description:"二つの括弧で、同じ部分と符号が変わる部分を探そう。",
  prerequisites:[{slug:"m1-distributive-expansion",label:"分配法則と展開"}],
  introduction:[
    m`乗法公式は、分配法則で展開した結果を使いやすくまとめたものです。$(a+b)^2=(a+b)(a+b)=a^2+ab+ba+b^2=a^2+2ab+b^2$。交差する二つの積があるので、中間の項 $2ab$ が必要です。`,
    m`同じように $(a-b)^2=(a-b)(a-b)=a^2-ab-ab+b^2=a^2-2ab+b^2$。差の平方でも最後の項は $+b^2$ です。$(a+b)(a-b)=a^2-ab+ab-b^2=a^2-b^2$ では、交差する項が打ち消し合います。`,
    m`$a,b$ は一文字だけとは限りません。$(2x-3)^2$ なら $a=2x,b=3$ と見ます。$(2x)^2=4x^2$ のように係数まで二乗し、真ん中は $-2\cdot2x\cdot3=-12x$ です。`,
    m`共通する項をもつ積も、$(x+a)(x+b)=x^2+bx+ax+ab=x^2+(a+b)x+ab$ とまとめられます。どの公式も、対応するまとまりが一致することを確認して使います。$(2x+1)(3x-1)$ は和と差の積の形ではないので、各項を掛けて展開します。`,
  ],
  rule:m`平方なら交差する積を二つ、和と差の積なら同じ二つのまとまりを確認します。公式の形に合わなければ、分配法則で展開できます。`,
  examples:[
    {id:"square",guidedIds:["m1-product-identities-g-square-v1"],title:"同じ積が二つある理由",prompt:m`$(3x-4)^2$ を展開しなさい。`,steps:[
      {title:"",text:m`$(3x-4)(3x-4)$ と考えます。どちらの括弧から $3x$ を選んでも、もう一方の $-4$ との積は同じです。`,drawing:{kind:"binomial-product",task:{factors:[3,-4,3,-4]}}},
      {title:"",text:m`$3x$ と $-4$ の積を $2$ 回足すので、一次の項は $-24x$ です。`,tex:m`\begin{aligned}&(3x)^2-2\cdot3x\cdot4+4^2\\&=9x^2-24x+16\end{aligned}`},
    ]},
    {id:"conjugates",guidedIds:["m1-product-identities-g-conjugates-v1","m1-product-identities-g-choice-v1"],title:"和と差の積の公式を使えるか",prompt:m`$(2x+5)(2x-5)$ と $(2x+5)(x-5)$ に和と差の積の公式を直接使えますか。理由を述べ、それぞれ展開しなさい。`,steps:[
      {title:"",text:m`一つ目は $2x$ と $5$ の和と差なので、公式を使えます。一次の項は打ち消し合います。`,tex:m`\begin{aligned}&4x^2-\cancel{10x}+\cancel{10x}-25\\&=4x^2-25\end{aligned}`},
      {title:"",text:m`二つ目は $2x$ と $x$ が違うので、公式を直接使えません。一次の項も残ります。`,drawing:{kind:"binomial-product",task:{factors:[2,5,1,-5]}}},
      {title:"",text:m`二つ目では $-10x+5x=-5x$ です。`,tex:m`(2x+5)(x-5)=2x^2-5x-25`},
    ]},
    {id:"common",guidedIds:["m1-product-identities-g-common-v1"],title:"定数の和と積の行き先",prompt:m`$(x+2)(x+5)$ を、定数部分の和と積に注目して展開しなさい。`,steps:[
      {title:"",text:m`$5x$ と $2x$ をまとめると、$x$ の係数は $5$ と $2$ の和になります。定数項は二つの定数の積です。`,tex:m`\begin{aligned}&x^2+5x+2x+2\cdot5\\&=x^2+(2+5)x+2\cdot5\end{aligned}`},
      {title:"",text:m`和は一次の係数、積は定数項です。`,tex:m`x^2+7x+10`,transfer:{"source":"2+5=\\textcolor{#176c82}{7},\\quad 2\\cdot5=\\textcolor{#936114}{10}","target":"x^2+\\textcolor{#176c82}{7}x+\\textcolor{#936114}{10}","parts":[{"tex":"7","color":"#176c82"},{"tex":"10","color":"#936114"}],"template":"x^2+\\textcolor{#176c82}{(2+5)}x+\\textcolor{#936114}{2\\cdot5}"}},
    ]},
  ],
  supplements:[
    {id:"common",title:"一次の係数は和、定数項は積",text:m`$(x+a)(x+b)$ を展開すると $x^2+bx+ax+ab$。一次の項をまとめると $(a+b)x$ になるため、二数の和と積を使えます。負の数は符号も含めます。`,tex:m`(x-2)(x+5)=x^2+(-2+5)x+(-2)\cdot5=x^2+3x-10`,check:m`$(x-3)(x+4)$ を和と積に注目して展開しなさい。`,answer:m`和は $-3+4=1$、積は $(-3)\cdot4=-12$ なので $x^2+x-12$。`},
    {id:"multiply",title:"文字を含む積の計算",text:m`数の係数も掛け、同じ文字をまとめます。二乗なら、括弧の中の係数も二乗します。`,tex:m`(3x)^2=(3x)(3x)=9x^2`,check:m`$(2x)(4x)$ は？`,answer:m`$8x^2$。係数は $2\cdot4=8$、文字は $x\cdot x=x^2$。`},
    {id:"distribute",title:"公式を使わず展開する",text:m`前の括弧の各項を後ろの各項に掛け、同類項をまとめます。`,tex:m`(2x+1)(x+3)=2x^2+6x+x+3=2x^2+7x+3`,check:m`$(3x-1)(x+2)$ は？`,answer:m`$3x^2+6x-x-2=3x^2+5x-2$。`},
    {id:"square",title:"平方の中間項",text:m`同じ括弧を二つ掛けると、交差する積が二つ生まれます。$(a-b)^2$ では $-ab$ と $-ab$ になり、合わせて $-2ab$ です。`,tex:m`(x-4)^2=x^2-4x-4x+16=x^2-8x+16`,check:m`$(x+3)^2$ は？`,answer:m`$x^2+3x+3x+9=x^2+6x+9$。`},
    {id:"conjugates",title:"交差する項が消える形",text:m`同じ二つのまとまりの和と差を掛けると、交差する積 $-ab$ と $ab$ を足した結果が $0$ になります。`,tex:m`(2x+5)(2x-5)=4x^2-10x+10x-25=4x^2-25`,check:m`$(x+6)(x-6)$ は？`,answer:m`$x^2-36$。交差する $-6x$ と $6x$ が消えます。`},
    {id:"choice",title:"公式を使う前の対応確認",text:m`正負の符号だけで決めず、両方のまとまりが一致しているか見ます。$(x+2)(x-2)$ は同じ $x,2$ の和と差なので $x^2-4$。$(x+2)(x-3)$ は相手の数が違うので公式を直接使えません。`,tex:m`(x+2)(x-3)=x^2-3x+2x-6=x^2-x-6`,check:m`$(2x+3)(x-3)$ は和と差の積の公式を直接使えますか。理由を述べ、展開しなさい。`,answer:m`使えません。$2x$ と $x$ が一致しないからです。分配すると $2x^2-6x+3x-9=2x^2-3x-9$。`},
  ],
},{
  ready:[
    completedQuestion("r-multiply","multiply",m`$(2x)^2$ を計算しなさい。`,m`$4x^2$。`,m`$2x$ を二つ掛け合わせます。`,m`$(2x)(2x)=2\cdot2\cdot x\cdot x=4x^2$。`),
    completedQuestion("r-distribute","distribute",m`$(x+1)(x+2)$ を展開しなさい。`,m`$x^2+3x+2$。`,m`四つの積を先に書きます。`,m`$x^2+2x+x+2=x^2+3x+2$。`),
  ],
  guided:[
    completedQuestion("g-square","square",m`$(3x-2)^2$ を展開しなさい。`,m`$9x^2-12x+4$。`,m`$a=3x,b=2$ として三つの項を書きます。`,m`$(3x)^2-2\cdot3x\cdot2+2^2=9x^2-12x+4$。`),
    completedQuestion("g-conjugates","conjugates",m`$(2x+3)(2x-3)$ を展開しなさい。`,m`$4x^2-9$。`,m`同じまとまり $2x$ と $3$ の和と差です。`,m`$(2x)^2-3^2=4x^2-9$。`),
    q("g-choice","choice",m`$(x+2)(2x-2)$ に和と差の積の公式を直接使えますか。理由を述べ、展開しなさい。`,m`使えません。$x$ と $2x$ が一致しません。展開すると $2x^2+2x-4$。`,m`符号が反対の $2$ 以外の部分も比べます。`,m`$2x^2-2x+4x-4=2x^2+2x-4$。二つのまとまりの一方が一致しないので分配法則を使いました。`),
    completedQuestion("g-common","common",m`$(x-2)(x+3)$ を、定数部分の和と積に注目して展開しなさい。`,m`$x^2+x-6$。和は $1$、積は $-6$ です。`,m`二数は $-2$ と $3$ です。`,m`定数どうしの和 $-2+3=1$ が一次の係数、積 $(-2)\cdot3=-6$ が定数項です。よって $(x-2)(x+3)=x^2+x-6$。`),
  ],
  practice:[
    completedQuestion("p-square-a","square",m`$(x+4)^2$ を展開しなさい。`,m`$x^2+8x+16$。`,m`真ん中は $2\cdot x\cdot4$ です。`,m`$x^2+2\cdot x\cdot4+4^2=x^2+8x+16$。`),
    completedQuestion("p-square-b","square",m`$(x+5)^2$ を展開しなさい。`,m`$x^2+10x+25$。`,m`両端だけでなく、交差する積も書きます。`,m`$x^2+2\cdot x\cdot5+5^2=x^2+10x+25$。`),
    completedQuestion("p-square-minus","square",m`$(x-3)^2$ を展開しなさい。`,m`$x^2-6x+9$。`,m`中間の項は $-2\cdot x\cdot3$、最後の項は $3^2$ です。`,m`$x^2-2\cdot x\cdot3+3^2=x^2-6x+9$。`),
    completedQuestion("p-square-coefficient","square",m`$(2x+1)^2$ を展開しなさい。`,m`$4x^2+4x+1$。`,m`$2x$ 全体を二乗します。`,m`$(2x)^2+2\cdot2x\cdot1+1^2=4x^2+4x+1$。`),
    completedQuestion("p-square-fraction","square",m`$\left(x-\dfrac12\right)^2$ を展開しなさい。`,m`$x^2-x+\dfrac14$。`,m`中間項の係数は $-2\cdot\dfrac12$。`,m`$x^2-2\cdot x\cdot\dfrac12+\left(\dfrac12\right)^2=x^2-x+\dfrac14$。`),
    completedQuestion("p-conjugates-a","conjugates",m`$(x+7)(x-7)$ を展開しなさい。`,m`$x^2-49$。`,m`二つのまとまり $x$ と $7$ を二乗します。`,m`$x^2-7^2=x^2-49$。`),
    completedQuestion("p-conjugates-b","conjugates",m`$(4x-1)(4x+1)$ を展開しなさい。`,m`$16x^2-1$。`,m`括弧の順序が逆でも積は同じです。`,m`$(4x+1)(4x-1)=(4x)^2-1^2=16x^2-1$。`),
    completedQuestion("p-conjugates-y","conjugates",m`$(x+2y)(x-2y)$ を展開しなさい。`,m`$x^2-4y^2$。`,m`二つ目のまとまりは $2y$ 全体です。`,m`$x^2-(2y)^2=x^2-4y^2$。`),
    q("p-choice-a","choice",m`$(x+3)(x-2)$ に和と差の積の公式を直接使えますか。理由を述べ、展開しなさい。`,m`使えません。$3$ と $2$ が違うからです。展開すると $x^2+x-6$。`,m`符号だけでなく数の大きさも比べます。`,m`$x^2-2x+3x-6=x^2+x-6$。交差する項は消えません。`),
    q("p-choice-b","choice",m`$(5x+1)(5x-1)$ に和と差の積の公式を直接使えますか。理由を述べ、展開しなさい。`,m`使えます。同じ $5x$ と $1$ の和と差だからです。展開すると $25x^2-1$。`,m`両方のまとまりが一致するか確認します。`,m`$a=5x,b=1$ と対応するので、$(5x)^2-1^2=25x^2-1$。`),
    completedQuestion("p-common","common",m`$(x+3)(x+5)$ を、定数部分の和と積に注目して展開しなさい。`,m`$x^2+8x+15$。和は $8$、積は $15$。`,m`二数の和が一次の係数になります。`,m`定数どうしの和 $3+5=8$ が一次の係数、積 $3\cdot5=15$ が定数項です。よって $(x+3)(x+5)=x^2+8x+15$。`),
  ],
  review:[
    completedQuestion("v-multiply-a","multiply",m`$(4x)^2$ を計算しなさい。`,m`$16x^2$。`,m`係数も二乗します。`,m`$(4x)(4x)=16x^2$。`),
    completedQuestion("v-multiply-b","multiply",m`$(-3x)^2$ を計算しなさい。`,m`$9x^2$。`,m`負号も二乗の範囲に含まれます。`,m`$(-3x)(-3x)=9x^2$。`),
    completedQuestion("v-distribute-a","distribute",m`$(2x+3)(x+1)$ を展開しなさい。`,m`$2x^2+5x+3$。`,m`前の二項を後ろの二項にそれぞれ掛けます。`,m`$2x^2+2x+3x+3=2x^2+5x+3$。`),
    completedQuestion("v-distribute-b","distribute",m`$(3x-2)(x-1)$ を展開しなさい。`,m`$3x^2-5x+2$。`,m`定数同士の積は正です。`,m`$3x^2-3x-2x+2=3x^2-5x+2$。`),
    completedQuestion("v-square-a","square",m`$(x-6)^2$ を展開しなさい。`,m`$x^2-12x+36$。`,m`中間項は $-2\cdot x\cdot6$。`,m`$x^2-2\cdot x\cdot6+6^2=x^2-12x+36$。`),
    completedQuestion("v-square-b","square",m`$(3x+1)^2$ を展開しなさい。`,m`$9x^2+6x+1$。`,m`$3x$ を一つのまとまりと見ます。`,m`$(3x)^2+2\cdot3x\cdot1+1=9x^2+6x+1$。`),
    completedQuestion("v-conjugates-a","conjugates",m`$(5x+2)(5x-2)$ を展開しなさい。`,m`$25x^2-4$。`,m`$5x$ と $2$ の二乗の差です。`,m`$(5x)^2-2^2=25x^2-4$。`),
    completedQuestion("v-conjugates-b","conjugates",m`$(x-3y)(x+3y)$ を展開しなさい。`,m`$x^2-9y^2$。`,m`$3y$ 全体を二乗します。`,m`$x^2-(3y)^2=x^2-9y^2$。`),
    q("v-choice-a","choice",m`$(x+4)(x-1)$ に和と差の積の公式を直接使えますか。理由を述べ、展開しなさい。`,m`使えません。$4$ と $1$ が一致しません。展開すると $x^2+3x-4$。`,m`定数の符号だけでなく、大きさも見ます。`,m`$x^2-x+4x-4=x^2+3x-4$。和と差の公式の対応が違うので各項を掛けます。`),
    q("v-choice-b","choice",m`$(3x-4)(3x+4)$ に和と差の積の公式を使えますか。理由を述べ、展開しなさい。`,m`使えます。括弧の順序を入れ替えると同じ $3x$ と $4$ の和と差だからです。答えは $9x^2-16$。`,m`積の順序は入れ替えられます。`,m`$(3x+4)(3x-4)=(3x)^2-4^2=9x^2-16$。`),
    completedQuestion("v-common","common",m`$(x-4)(x-1)$ を、定数部分の和と積に注目して展開しなさい。`,m`$x^2-5x+4$。和は $-5$、積は $4$。`,m`二数は $-4$ と $-1$ です。`,m`定数どうしの和 $-4+(-1)=-5$ が一次の係数、積 $(-4)(-1)=4$ が定数項です。よって $(x-4)(x-1)=x^2-5x+4$。`),
  ],
});
