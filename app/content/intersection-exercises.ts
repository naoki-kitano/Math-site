import {construction} from "../lib/circle-construction";
import {radiusWork} from "./circle-exercises";
import {amber,crossing,cut,teal,type LinePair,type FixedCut,type ObliqueCut,type Intersection} from "../lib/intersections";
import type {Pair} from "../lib/point-gap";
import type {Exercise,Example,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";

export type IntersectionQuestion=Pick<Exercise,"id"|"lesson"|"family"|"stage"|"repair">&{intersection:Intersection};
type DiameterCut={method:"diameter-cut";a:Pair;b:Pair;axis:"x"|"y";at:number};
export type IntersectionSample=Pick<Example,"title"|"id"|"guidedIds">&{intersection:Intersection|DiameterCut};

const m=String.raw;
const add=(v:number)=>v?(v>0?"+":"")+v:"";
const product=(a:number,x:string)=>!a?"":(a===1?"":a===-1?"-":a)+x;
const linear=([s,b]:Pair)=>s?product(s,"x")+add(b):String(b);
const coord=([x,y]:Pair)=>"("+x+","+y+")";
const sq=(x:string,h:number)=>h?"("+x+add(-h)+")^2":x+"^2";
const both=(u:string,v:string)=>m`{\color{${teal}}{${u}}}={\color{${amber}}{${v}}}`;
const trace=(task:Intersection,tex?:string)=>({kind:"crossing" as const,task,workingTex:tex});
const paper=(guide:boolean)=>guide?"　途中式も書きなさい。":"";
function twoLines(task:LinePair,guide:boolean){
  const p=crossing(task);
  const [a,b]=task.first,[c,d]=task.second;
  const u=linear(task.first),v=linear(task.second);
  const addRows=task.method==="add";
  const sums=[product(-a,"x")+"+y="+b,product(c,"x")+"-y="+(-d)];
  const prompt=(addRows?m`二直線 $${sums[0]}$ と $${sums[1]}$`:m`二直線 $y=${u}$ と $y=${v}$`)
    +" の交点を求めなさい。"+paper(guide);
  const hint=addRows?"二つの式で $y$ の係数を比べます。":"同じ $x$ で、二つの $y$ が等しくなるのはどこですか。";
  if(!p){
    if(addRows||!a)throw Error("Expected a unique solution for addition");
    const size=Math.abs(b-d);
    return {prompt,hint,answer:"交点はありません。",steps:[
      {title:"高さの差",text:"交点では、同じ $x$ に対する高さの差が $0$ になります。",
        tex:both(u,v),drawing:trace(task)},
      {title:"同じ項を消す",text:m`$${product(a,"x")}$ を両辺から引くと $${b}=${d}$ となり、成り立ちません。高さの差は常に $${size}$ で、交点はありません。`}
    ]};
  }
  const [x,y]=p;
  const plug=a===1?x+add(b):a+"("+x+")"+add(b);
  const find=(a-c===1?"":m`$${product(a-c,"x")}=${d-b}$ より `)+m`$x=${x}$`;
  const steps:Step[]=addRows?[
    {title:"加減法",text:"$y$ の係数は $1$ と $-1$。二式を辺々足すと $y$ が消えます。",
      tex:product(c-a,"x")+"="+(b-d)+m`\quad\Longrightarrow\quad x=${x}`},
    {title:"交点の座標",text:m`二つ目の式に戻すと $${c*x}-y=${-d}$ より $y=${y}$。どちらの式も満たす点は $P${coord(p)}$ です。`,
      drawing:trace(task,"")}
  ]:[
    {title:"高さをそろえる",text:"交点 $P$ では、同じ $x$ に対する二つの $y$ が一致します。",
      tex:both(u,v),drawing:trace(task)},
    {title:"一方の式に戻す",text:m`${find}。$y=${plug}=${y}$ なので、交点は $P${coord(p)}$ です。`}
  ];
  return {prompt,hint,steps,answer:"$"+coord(p)+"$。"};
}
function fixed(task:FixedCut,guide:boolean){
  const {points:[p,q]}=cut(task);
  const {center:[a,b],square,axis,at}=task;
  const horizontal=axis==="y";
  const other=horizontal?"x":"y",h=horizontal?a:b,k=horizontal?b:a;
  const radius=square-(at-k)**2;
  const distance=Math.sqrt(radius);
  const base=sq("x",a)+"+"+sq("y",b)+"="+square;
  const prompt=m`円 $${base}$ と直線 $${axis}=${at}$ の交点をすべて求めなさい。`+paper(guide);
  const hint=m`直線上で値が固定されるのは $x,y$ のどちらですか。`;
  const variable=other+add(-h);
  const given=k||at<0?"("+at+add(-k)+")^2":at+"^2";
  const sub=horizontal?sq(other,h)+"+"+given:given+"+"+sq(other,h);
  const direction=horizontal?"左右":"上下";
  const result=m`$P${coord(p)},Q${coord(q)}$`;
  const steps:Step[]=[
    {title:"直線上に絞る",text:m`直線上では $${axis}=${at}$。円の式に代入すると、変わるのは $${other}$ だけです。`,
      tex:sub+"="+square},
    {title:"両側を調べる",text:m`中心 $C$ の $${other}$ 座標から${direction}に $${distance}$ ずつ。差が正でも負でも、二乗すれば $${radius}$ です。`,
      tex:m`${sq(other,h)}=${radius}\quad\Longrightarrow\quad ${variable}=\pm${distance}`,
      drawing:trace(task,sq(other,h)+"="+radius)},
    {title:"交点の座標",text:m`$${other}=${h-distance},${h+distance}$ のどちらでも $${axis}=${at}$。交点は ${result} です。`}
  ];
  // The intermediate equation is itself a junior exercise. A formula with
  // different givens can still disclose exactly the two offsets for this cut.
  const reserveDuringRepair=[m`$x^2=${radius}$ を解きなさい。`];
  return {prompt,hint,steps,reserveDuringRepair,answer:m`$${coord(p)},${coord(q)}$。`};
}
function tilted(task:ObliqueCut){
  const {points:[p,q]}=cut(task),[u,v]=task.line;
  if(Math.abs(u)!==1||!v||!p[0]||!q[0])throw Error("Expected nonzero roots and a unit slope");
  const line=linear(task.line);
  const prompt=m`円 $x^2+y^2=${task.square}$ と直線 $y=${line}$ の交点をすべて求めなさい。`;
  const poly="x^2"+(u*v>0?"+":"")+product(u*v,"x")+add((v*v-task.square)/2)+"=0";
  const steps:Step[]=[
    {title:"直線上に絞る",text:m`直線上では $y=${line}$。円の式の $y$ を、この式で置き換えます。`,tex:m`x^2+(${line})^2=${task.square}`},
    {title:"二つの解",text:"展開して両辺を $2$ で割り、因数分解します。",tex:m`\begin{gathered}${poly}\\(x${add(-p[0])})(x${add(-q[0])})=0\end{gathered}`},
    {title:"直線に戻す",text:m`$x=${p[0]}$ なら $y=${p[1]}$、$x=${q[0]}$ なら $y=${q[1]}$。交点は $P${coord(p)},Q${coord(q)}$ です。`,
      drawing:trace(task,"")}
  ];
  return {prompt,hint:"円の式に直線の条件を入れ、文字を一つにします。",steps,answer:m`$${coord(p)},${coord(q)}$。`};
}
function work(task:Intersection,guide=false){
  return task.method==="fixed"?fixed(task,guide):task.method==="oblique"?tilted(task):twoLines(task,guide);
}
export function intersectionQuestion({intersection,...meta}:IntersectionQuestion):Exercise{
  const {hint,...body}=work(intersection,meta.stage==="guided");
  const prompt=meta.stage==="guided"&&meta.lesson==="chapter-three-check"?body.prompt.replace("途中式も書きなさい。","直線の条件を代入し、二乗の方程式の解をすべて調べなさい。"):body.prompt;
  return {...meta,...body,prompt,hints:[hint],kind:"paper",answerInSteps:true};
}
// The second task uses the actual result of the first. Changing a diameter
// changes the equation, both intersections and the sweep in the diagram.
function throughDiameter({a,b,axis,at}:DiameterCut){
  const {C,square}=construction({method:"diameter",a,b});
  const radius=radiusWork("A",a,C);
  const steps=fixed({method:"fixed",center:C,square,axis,at},false).steps;
  const prompt=m`直径の両端が $A${coord(a)},B${coord(b)}$ の円の方程式と、直線 $${axis}=${at}$ との交点をすべて求めなさい。`;
  const mean=(x:number,y:number)=>m`\frac{${x}${y===0?"+0":add(y)}}{2}`;
  const sum=sq("x",C[0])+"+"+sq("y",C[1]);
  return {prompt,steps:[
    {title:"直径の中点",text:"中心は直径の両端の真ん中です。二つの座標をそれぞれ平均します。",
      tex:m`C=\left(${mean(a[0],b[0])},${mean(a[1],b[1])}\right)=${coord(C)}`},
    {title:"円の方程式",text:radius.text+"半径は $CA$ です。",
      tex:m`\begin{gathered}CA^2=${radius.sum}=${square}\\${sum}=${square}\end{gathered}`},
    ...steps,
  ]};
}
export function intersectionSample({intersection,...meta}:IntersectionSample):Example{
  const {prompt,steps}=intersection.method==="diameter-cut"?throughDiameter(intersection):work(intersection);
  return {...meta,prompt,steps};
}
export function intersectionReview(task:Intersection):ReviewAlternate{
  const body=work(task);
  if(task.method==="fixed")body.prompt+="　円の式に代入して、二乗の方程式を解きなさい。";
  return {...body,kind:"paper"};
}
