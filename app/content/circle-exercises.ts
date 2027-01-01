import {construction,type CircleConstruction,type Diameter,type ThroughPoint,type Triple} from "../lib/circle-construction";
import type {Pair} from "../lib/point-gap";
import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";

type Center={method:"radius";center:Pair;radius:number}|ThroughPoint;
type Given=Center|CircleConstruction;
export type CircleQuestion=Pick<Exercise,"id"|"lesson"|"family"|"stage"|"repair">&{circle:Given};
export type CircleExample=Pick<Example,"title"|"id"|"guidedIds">&{circle:Given};
const m=String.raw;
const add=(n:number)=>n?(n>0?"+":"")+n:"";
const point=([x,y]:Pair)=>"("+x+","+y+")";
const signed=(n:number)=>n<0?"("+n+")":String(n);
const shift=(variable:string,c:number)=>c?"("+variable+add(-c)+")":variable;
// Keep the two signed changes visible before squaring. The full
// substitution on one line can run past the edge of a narrow answer card.
export function radiusWork(end:"A"|"P",p:Pair,c:Pair){
  const differences=p.map((value,i)=>value-c[i]);
  const change=(i:0|1)=>c[i] ? `${p[i]}${add(-c[i])}=${differences[i]}` : String(differences[i]);
  return {
    text:m`$C$ から $${end}$ への横の変化は $${change(0)}$、縦の変化は $${change(1)}$ です。`,
    sum:differences.map(value=>signed(value)+"^2").join("+"),
  };
}
function equation([a,b]:Pair,square:number){
  if(!(square>0))throw Error("Expected a positive radius");
  return shift("x",a)+"^2+"+shift("y",b)+"^2="+square;
}
const result=(tex:string)=>"$"+tex+"$。";
const final=(tex:string):Step=>({title:"円の式",text:"中心からの距離の二乗が、この値と等しい点を集めます。",tex});
const question=(guided:boolean)=>"円の方程式は？"+(guided?"　途中式も書きなさい。":"");

function centerWork(task:Center,guided:boolean){
  const C=task.center;
  const hint=task.method==="through"?"通る点と中心を結んだ線分は何ですか。":
    "中心からの横と縦の差を、二点間の距離の式に入れます。";
  if(task.method==="through"){
    const [x,y]=task.point;
    const square=(C[0]-x)**2+(C[1]-y)**2;
    const tex=equation(C,square);
    const radius=radiusWork("P",task.point,C);
    return {prompt:m`中心 $C${point(C)}$ で点 $P${point(task.point)}$ を通る`+question(guided),
      hint,answer:result(tex),steps:[
        {title:"半径の二乗",text:"中心と円周上の点を結ぶ $CP$ が半径です。"+radius.text,
          tex:m`r^2=${radius.sum}=${square}`},
        final(tex)
      ]};
  }
  const {radius:r}=task;
  if(!Number.isInteger(r)||r<=0)throw Error("Expected a positive integer radius");
  const tex=equation(C,r*r);
  return {prompt:m`中心 $C${point(C)}$、半径 $${r}$ の`+question(guided),hint,answer:result(tex),steps:[
    {title:"中心からの差",text:m`円周上の点を $P(x,y)$ とします。中心からの横の差は $${"x"+add(-C[0])}$、縦の差は $${"y"+add(-C[1])}$ です。`},
    {title:"距離の二乗",text:m`$CP=${r}$ なので、差の二乗の和は $${r}^2=${r*r}$ です。`,tex}
  ]};
}

function average(x:number,y:number){
  return x===y?String(x):m`\dfrac{${x}${y===0?"+0":add(y)}}{2}`;
}
function diameterWork(task:Diameter,guided:boolean){
  const {A,B,C,square}=construction(task);
  const tex=equation(C,square);
  const radius=radiusWork("A",A,C);
  const prompt=m`$A${point(A)},B${point(B)}$ が直径の両端となる`+question(guided);
  const steps:Step[]=[
    {title:"",text:"直径を二等分すると、中心 $C$ から両端までが半径です。",tex:"CA=CB",
      drawing:{kind:"circle",task,workingTex:""}},
    {title:"中心の座標",text:"直径の両端の座標をそれぞれ平均します。",
      tex:m`C=\left(${average(A[0],B[0])},${average(A[1],B[1])}\right)=${point(C)}`},
    {title:"半径の二乗",text:radius.text+"半径 $CA$ の二乗を右辺にします。",
      tex:m`\begin{gathered}r^2=${radius.sum}=${square}\\${tex}\end{gathered}`}
  ];
  return {prompt,hint:"両端から同じ距離にある直径上の点を探します。",steps,answer:result(tex)};
}
function tripleWork(task:Triple){
  const {A,B,C,square}=construction(task);
  const [u,v]=B,[a,b]=C;
  const tex=equation(C,square);
  const prompt=m`三点 $O(0,0),A${point(A)},B${point(B)}$ を通る`+question(false);
  const d=-2*a,e=-2*b;
  const plus=(k:number,symbol:string)=>k===0?"":(k===1?"+":k===-1?"-":add(k))+symbol;
  const steps:Step[]=[
    {title:"",text:"中心 $C$ は、線分 $OA$ と $OB$ の垂直二等分線の交点です。三点までの距離が等しくなります。",tex:"CO=CA=CB",
      drawing:{kind:"circle",task,workingTex:""}},
    {title:"原点を通る条件",text:"円の式を展開した形に $O(0,0)$ を代入すると、定数項だけが残ります。",
      tex:m`\begin{gathered}x^2+y^2+Dx+Ey+F=0\\F=0\end{gathered}`},
    {title:"残りの二点を代入",text:"$A$ の縦座標は $0$。先に $D$ を決め、$B$ の式から $E$ を求めます。",
      tex:m`\begin{gathered}${A[0]**2}${plus(A[0],"D")}=0,\quad D=${d}\\${u*u+v*v}${plus(u,"D")}${plus(v,"E")}=0,\quad E=${e}\end{gathered}`},
    {title:"中心に戻す",text:m`中心が $(a,b)$ なら $D=-2a,E=-2b$。よって $C${point(C)}$ です。原点を通るので、半径は $OC$ です。`,
      tex:m`\begin{gathered}r^2=${signed(a)}^2+${signed(b)}^2=${square}\\${tex}\end{gathered}`}
  ];
  return {prompt,hint:"一般形に三点を代入します。どの点なら一つの係数だけが残りますか。",steps,answer:result(tex)};
}
function work(task:Given,guided:boolean){
  if(task.method==="diameter")return diameterWork(task,guided);
  if(task.method==="triple")return tripleWork(task);
  return centerWork(task,guided);
}
export function circleQuestion({circle,...entry}:CircleQuestion):Exercise{
  const {hint,...body}=work(circle,entry.stage==="guided");
  return {...entry,...body,kind:"paper",hints:[hint],answerInSteps:true};
}
export function circleExample({circle,...entry}:CircleExample):Example{
  const {prompt,steps}=work(circle,false);
  if(circle.method==="through"){
    const [first,...rest]=steps;
    const drawing={kind:"radius" as const,task:circle};
    return {...entry,prompt,steps:[{...first,drawing},...rest]};
  }
  return {...entry,prompt,steps};
}
export function circleReview(task:Center):ReviewAlternate{
  return {...centerWork(task,false),kind:"paper"};
}
