import {valueAt,polynomialTex,type Cubic} from "../lib/polynomial-variation";
import type {Example,Step} from "./lessons";

// The drawing and question always refer to the same polynomial. Numerical
// positions of crossings are for drawing only. The proof counts the roots
// using signs, strict monotonicity and continuity.
export const levelProblems={
  count:{curve:[1,0,-3,1],left:-2.1,right:2.1},
  decreasing:{curve:[-1,0,-2,0],left:-1.6,right:1.6},
  minimum:{curve:[1,0,-3,2],left:0,right:2.1},
} as const satisfies Record<string,{curve:Cubic;left:number;right:number}>;
export type LevelTask={goal:keyof typeof levelProblems};

export function crossing(curve:Cubic,left:number,right:number){
  const sign=Math.sign(valueAt(curve,left));
  if(!sign||Math.sign(valueAt(curve,right))!==-sign)throw Error("A crossing needs a sign change");
  for(let i=0;i<48;i++){
    const mid=(left+right)/2;
    if(Math.sign(valueAt(curve,mid))===sign)left=mid;
    else right=mid;
  }
  return (left+right)/2;
}

const m=String.raw;
export function levelExample({comparison,...meta}:Pick<Example,"id"|"title"|"guidedIds">&{comparison:LevelTask}):Example{
  const {goal}=comparison;
  const {curve}=levelProblems[goal];
  const [a,b,c]=curve;
  const fx=polynomialTex(curve),df=polynomialTex([0,3*a,2*b,c]);
  const drawing={kind:"cubic-level",task:comparison} as const;
  const step=(text:string,tex?:string):Step=>({title:"",text,...(tex?{tex}:{})});
  if(goal==="count"){
    const prompt=m`$${fx}=0$ の異なる実数解の個数を、関数の増減から求めなさい。`;
    return {...meta,prompt,steps:[
      step(m`$f(x)=${fx}$ とおきます。増加または減少し続ける区間では、横軸との交点は多くても $1$ 個です。`,
        m`f'(x)=${df}=3(x+1)(x-1)`),
      step("導関数の符号は左から正、負、正。$x=-1$ で極大、$x=1$ で極小です。",
        m`f(-1)=${valueAt(curve,-1)},\quad f(1)=${valueAt(curve,1)}`),
      {...step("多項式のグラフは連続です。左下から山、山から谷、谷から右上へ進むたびに高さの符号が変わります。交点は各区間に $1$ 個ずつ、実数解は $3$ 個です。"),drawing}
    ]};
  }
  if(goal==="decreasing"){
    const boundary=valueAt(curve,-1);
    const prompt=m`微分を利用して、$${fx}\ge ${boundary}$ を実数の範囲で解きなさい。`;
    return {...meta,prompt,steps:[
      step("左辺を $f(x)$ とおきます。導関数は常に負なので、$f$ は実数全体で減少します。",
        m`f'(x)=${df}<0`),
      step(m`右辺の高さ $${boundary}$ になる位置を探します。`,m`f(-1)=-(-1)^3-2(-1)=${boundary}`),
      {...step(m`右へ進むほど低くなります。高さが $${boundary}$ 以上なのは、境目 $-1$ とその左側です。`,m`x\le -1`),drawing}
    ]};
  }
  const prompt=m`微分を利用して、すべての $x\ge0$ で $${fx}\ge0$ が成り立つことを証明し、等号成立条件も答えなさい。`;
  return {...meta,prompt,steps:[
    step("左辺の最小値が $0$ 以上なら、指定範囲のすべての点で不等式が成り立ちます。",
      m`\begin{aligned}g(x)&=${fx}\\g'(x)&=3(x+1)(x-1)\end{aligned}`),
    {...step("導関数は $0<x<1$ で負、$x>1$ で正。減少から増加に変わる $x=1$ だけで最小になり、ここで等号が成り立ちます。",
      m`g(x)\ge g(1)=1-3+2=0\quad(x\ge0)`),drawing}
  ]};
}
