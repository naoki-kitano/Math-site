import {powerGraph,type PowerOrder} from "../lib/power-order";
import type {ReviewAlternate} from "./review-alternates";

const m=String.raw;
const e="exponential-equations-",c="chapter-five-check-";

// Identical bases and the same direction of monotonicity can still
// require different decisions after the exponents have been compared.
export const powerGroups:readonly Record<string,string[]>[]=[
  {
    "逆数を負の指数で表す":[e+"ready-exp-equation-1-v1"],
    "指数の定数項を移す":[e+"guided-exp-equation-2-v1"],
    "指数の係数で割る":[e+"practice-exp-equation-3-v1",e+"review-same-base-linear-v1"],
  },
  {
    "底が1より大きいときの比較":[e+"ready-exp-inequality-1-v1",e+"practice-exp-inequality-3-v1"],
    "指数を比べてから負の数で割る":[e+"practice-exp-inequality-5-v1"],
  },
  {
    "二つの正の候補を戻す":[e+"practice-exp-equation-4-v1",e+"review-exp-equation-6-v1"],
    "負の候補を除いて戻す":[e+"practice-exp-equation-5-v1"],
  },
  {
    "指数の係数で割る":[c+"exp-equation-basic-v1"],
    "指数の定数項を移す":[c+"exp-equation-retry-v1"],
  },
  {
    "底が1より大きいときの比較":[c+"exp-increasing-inequality-basic-v1"],
    "指数を比べてから負の数で割る":[c+"exp-increasing-inequality-retry-v1"],
  },
  {
    "二つの正の候補を戻す":[c+"exp-substitution-basic-v1"],
    "負の候補を除いて戻す":[c+"exp-substitution-retry-v1"],
  },
];

function compare(task:PowerOrder,hint:string,first:string,last:string):ReviewAlternate{
  const {lhs,rhs,label,side,closed}=powerGraph(task);
  const op=task.relation.replace("<=","\\le").replace(">=","\\ge");
  const result=side===0?"=":side>0?(closed?"\\ge":">"):(closed?"\\le":"<");
  return {
    kind:"paper",prompt:m`$${lhs}${op}${rhs}$ を解きなさい。`,hint,
    steps:[
      {title:"底をそろえる",text:first},
      {title:side===0?"指数を比べる":task.coefficient===-1?"負の数で割る":"交点より高い部分",
        text:last,drawing:{kind:"power-order",task}},
    ],
    answer:m`$x${result}${label}$。`,
  };
}

function substitute(base:2|3,prompt:string,factors:string,values:[number,number],last:string,answer:string):ReviewAlternate{
  const hint=m`$${base*base}^x=(${base}^x)^2$ と見ます。`;
  return {kind:"paper",prompt,hint,answer:"$"+answer+"$。",steps:[
    {title:"底をそろえる",text:hint+m`$t=${base}^x>0$ と置きます。`},
    {title:"二次方程式を解く",text:factors},
    {title:"正の候補から元に戻す",text:last,tex:answer,
      drawing:{kind:"substitution",task:{expression:"power",base,values},workingTex:""}},
  ]};
}

export const powerAlternates:Record<string,ReviewAlternate>={
  [e+"practice-exp-equation-5-v1"]:substitute(2,
    m`$4^x-6\cdot2^x-16=0$ を解きなさい。`,
    m`$t^2-6t-16=(t-8)(t+2)=0$ より $t=8,-2$ です。`,[-2,8],
    m`$2^x>0$ なので $-2$ を除き、$2^x=8=2^3$ を解きます。`,"x=3"),
  [c+"exp-substitution-basic-v1"]:substitute(3,
    m`$9^x-10\cdot3^x+9=0$ を解きなさい。`,
    m`$t^2-10t+9=(t-1)(t-9)=0$ より $t=1,9$ です。`,[1,9],
    m`どちらも正です。$1=3^0$ と $9=3^2$ から指数を読みます。`,"x=0,2"),
  [c+"exp-substitution-retry-v1"]:substitute(2,
    m`$4^x+3\cdot2^x-4=0$ を解きなさい。`,
    m`$t^2+3t-4=(t-1)(t+4)=0$ より $t=1,-4$ です。`,[-4,1],
    m`$2^x>0$ なので $-4$ を除き、$2^x=1=2^0$ を解きます。`,"x=0"),
  [e+"ready-exp-equation-1-v1"]:compare({base:3,coefficient:1,offset:0,power:-3,relation:"="},
    m`$27$ を $3$ の累乗にし、逆数を取ります。`,
    m`$\frac1{27}=\frac1{3^3}=3^{-3}$ と書けます。`,
    m`$3^x$ は増加するので、$3^x=3^{-3}$ となるのは $x=-3$ だけです。`),
  [e+"guided-exp-equation-2-v1"]:compare({base:5,coefficient:1,offset:4,power:2,relation:"="},
    m`$25$ は $5$ の何乗ですか。`,
    m`$25=5^2$。底が $5>1$ なので、同じ値なら指数も同じです。`,
    m`$x+4=2$ の両辺から $4$ を引くと $x=-2$ です。`),
  [e+"practice-exp-inequality-3-v1"]:compare({base:5,coefficient:1,offset:5,power:2,relation:">"},
    m`右辺を $5$ の累乗に直します。`,
    m`$25=5^2$。底は $5>1$ なので、指数が大きいほど値も大きくなります。`,
    m`$x+5>2$ の両辺から $5$ を引いて $x>-3$ です。`),
  [e+"practice-exp-inequality-5-v1"]:compare({base:5,coefficient:-1,offset:0,power:3,relation:"<="},
    m`まず $-x$ の範囲を求めます。`,
    m`$125=5^3$。底は $5>1$ なので、向きを保って $-x\le3$ です。`,
    m`両辺を $-1$ で割ると、向きが変わって $x\ge-3$ です。`),
  [c+"exp-equation-basic-v1"]:compare({base:3,coefficient:2,offset:0,power:5,relation:"="},
    m`$243$ を $3$ の累乗で表します。`,
    m`$243=3^5$。$3$ の累乗は指数が増えると大きくなるので、$2x=5$ です。`,
    m`$2x=5$ の両辺を $2$ で割ると $x=\frac52$ です。`),
  [c+"exp-equation-retry-v1"]:compare({base:2,coefficient:1,offset:-5,power:2,relation:"="},
    m`指数は $x-5$ 全体です。`,
    m`$4=2^2$。底が $2>1$ なので、同じ値なら指数も同じです。`,
    m`$x-5=2$ の両辺に $5$ を足すと $x=7$ です。`),
  [c+"exp-increasing-inequality-basic-v1"]:compare({base:5,coefficient:1,offset:-3,power:3,relation:">"},
    m`右辺を $5$ の累乗で表します。`,
    m`$125=5^3$。底は $5>1$ なので、値が大きい方の指数も大きくなります。`,
    m`$x-3>3$ の両辺に $3$ を足して $x>6$ です。`),
  [c+"exp-increasing-inequality-retry-v1"]:compare({base:2,coefficient:-1,offset:0,power:5,relation:"<="},
    m`$-x$ を求めるときと $x$ を求めるときを区別します。`,
    m`$32=2^5$。底が $2>1$ なので、向きを保って $-x\le5$ です。`,
    m`両辺を $-1$ で割ると向きが逆になり、$x\ge-5$ です。`),
};
