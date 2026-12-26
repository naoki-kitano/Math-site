import {valueAt,polynomialTex,variation,type Cubic} from "../lib/polynomial-variation";
import type {Example,Step,Exercise} from "./lessons";

// The drawing and question always refer to the same polynomial. Numerical
// positions of crossings are for drawing only. The proof counts the roots
// using signs, strict monotonicity and continuity.
export const levelProblems={
  count:{curve:[1,0,-3,1],left:-2.1,right:2.1},
  decreasing:{curve:[-1,0,-2,0],left:-1.6,right:1.6},
  minimum:{curve:[1,0,-3,2],left:0,right:2.1},
} as const satisfies Record<string,{curve:Cubic;left:number;right:number}>;
export type FixedLevel={goal:keyof typeof levelProblems};
export type RootCount={goal:"roots";curve:Cubic};
export type LevelTask=FixedLevel|RootCount;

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

// The three branches meet at the two stationary points. A zero at such
// a point is one root shared by two branches, not two sign changes.
function turnData(curve:Cubic){
  const {roots:turns,heights}=variation(curve);
  if(curve[0]!==1||turns.length!==2)throw Error("A monic cubic with two turning points is required");
  const [high,low]=heights;
  const count=high===0||low===0?2:high>0&&low<0?3:1;
  return {turns,high,low,count};
}

export function rootPlot(curve:Cubic){
  const {turns,high,low,count}=turnData(curve);
  const [a,b]=turns;
  const top=Math.max(high,0),bottom=Math.min(low,0);
  const middle=(a+b)/2,half=(b-a)/2;
  const x=(u:number)=>161+54*(u-middle)/half;
  const scale=114/(top-bottom);
  const y=(v:number)=>49+scale*(top-v);
  // Clip each unbounded tail where it leaves the vertical plotting range.
  const boundary=(v:number,l:number,r:number)=>
    crossing([curve[0],curve[1],curve[2],curve[3]-v],l,r);
  const left=boundary(bottom-26/scale,middle-3*half,a);
  const right=boundary(top+33/scale,b,middle+3*half);
  const cuts=[left,a,b,right];
  const zeros=turns.filter(u=>valueAt(curve,u)===0);
  for(const [i,r] of cuts.slice(1).entries()){
    const l=cuts[i];
    if(valueAt(curve,l)*valueAt(curve,r)<0)zeros.push(crossing(curve,l,r));
  }
  if(zeros.length!==count)throw Error("Not all crossings fit on the three branches");
  return {turns,cuts,x,y,zeros:zeros.sort((u,v)=>u-v)};
}

export function countReview(curve:Cubic){
  const {turns:[a,b],high,low,count}=turnData(curve);
  const factor=(v:number)=>v===0?"x":v<0?`(x+${-v})`:`(x-${v})`;
  const hint=m`$x$ 軸を横切る点のほかに、接する点はありませんか。`;
  const height=high===0?m`極大値が $0$ です。$x=${a}$ で接した後、極小点から右上へ向かう間に一度横切ります。`:
    low===0?m`左下から極大点に向かう間に一度横切り、極小値が $0$ になる $x=${b}$ で接します。`:
    low>0?m`極小値も正なので、$x\ge ${a}$ では常に正です。左下から極大点に向かう間に一度だけ横切ります。`:
    high<0?m`極大値も負なので、$x\le ${b}$ では常に負です。極小点から右上へ向かう間に一度だけ横切ります。`:
    m`極大値は正、極小値は負です。左下から山、山から谷、谷から右上の各区間で一度ずつ横切ります。`;
  const steps:Step[]=[
    {title:"増減が変わる点",text:m`左辺を $f(x)$ とおくと、導関数の符号は $x=${a},${b}$ を境に正、負、正です。`,
     tex:m`f'(x)=3${factor(a)}${factor(b)}`},
    {title:"極値と0を比べる",text:m`最高次の項が $x^3$ なので、両端は左下と右上に伸びます。各区間で連続に増加または減少するので、符号が変われば一度だけ $x$ 軸を横切ります。`,
     tex:m`f(${a})=${high},\quad f(${b})=${low}`},
    {title:count===2?"接点は一度だけ数える":"横軸との交点を数える",
     text:height+m`異なる実数解は $${count}$ 個です。`,drawing:{kind:"cubic-level",task:{goal:"roots",curve}}}
  ];
  return {
    kind:"paper" as const,hint,steps,answer:m`$${count}$ 個。`,
    prompt:m`$${polynomialTex(curve)}=0$ の異なる実数解の個数を、関数の増減から求めなさい。`,
  };
}

export type RootQuestion=Pick<Exercise,"id"|"lesson"|"stage"|"family"|"repair">&{countRoots:Cubic};
export function rootQuestion({countRoots,...meta}:RootQuestion):Exercise{
  const {hint,...result}=countReview(countRoots);
  return {...meta,...result,hints:[
    m`左辺を $f(x)$ とし、$f'(x)$ の符号が変わる点で区間を分けます。`,hint
  ],answerInSteps:true};
}

export function levelExample({comparison,...meta}:Pick<Example,"id"|"title"|"guidedIds">&{comparison:FixedLevel}):Example{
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
      {...step("最高次の項は $x^3$ で、グラフは左下と右上に伸びます。山の前、山と谷の間、谷の後でそれぞれ符号が変わります。連続なので各区間に交点が $1$ 個ずつあり、実数解は $3$ 個です。"),drawing}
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
    {...step("導関数は $0<x<1$ で負、$x>1$ で正。最小値 $0$ をとる $x=1$ だけで等号が成り立ちます。",
      m`g(x)\ge g(1)=0\quad(x\ge0)`),drawing}
  ]};
}
