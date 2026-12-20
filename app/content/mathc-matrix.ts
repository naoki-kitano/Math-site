import {m,q,S,type Q} from "./mathc-authoring";
import type {Step} from "./lessons";
import {columnTex,matrixTex,orderedProducts,pairings,sumMatrix,type MatrixSum,type Order,type Sales,type SquareArray} from "../lib/matrix-task";

// The same store and product must occupy the same slot before any two
// values can be added. Vary all four slots, including the location of 0.
type Day={morning:SquareArray;afternoon:SquareArray;cell:number;prices:[number,number]};
const days:Day[]=[
 {morning:[3,2,3,4],afternoon:[1,0,2,1],cell:2,prices:[200,100]},
 {morning:[2,5,1,3],afternoon:[3,2,0,4],cell:1,prices:[150,100]},
 {morning:[4,1,6,3],afternoon:[0,3,1,2],cell:3,prices:[200,120]},
 {morning:[5,4,2,6],afternoon:[2,3,4,0],cell:0,prices:[180,150]},
 {morning:[3,7,5,2],afternoon:[4,1,1,3],cell:2,prices:[150,200]},
 {morning:[7,2,1,4],afternoon:[1,4,2,3],cell:1,prices:[120,180]},
 {morning:[4,3,2,1],afternoon:[2,0,5,7],cell:0,prices:[250,120]},
 {morning:[2,1,5,4],afternoon:[3,6,0,2],cell:3,prices:[160,100]},
];
const shops=["本店","支店"],breads=["食パン","菓子パン"];
const description="販売個数を、行は本店・支店、列は食パン・菓子パンの順に並べます。";
function complete(prompt:string,hint:string,answer:string,steps:Step[]):Q{
 const working=steps.map(s=>[s.text,s.tex?"$"+s.tex+"$。":""].filter(Boolean).join(" ")).join("\n");
 return {...q(prompt,answer,hint,working),steps,answerInSteps:true};
}
function read({morning:a,cell}:Day){
 const i=Math.floor(cell/2),j=cell%2,other=1-i;
 const what=m`${shops[i]}の${breads[j]}が $${a[cell]}$ 個。`;
 const amount=a[2*other]+a[2*other+1];
 const shown=a.map((n,k)=>k===cell?m`\boxed{${n}}`:String(n));
 return complete(
   m`${description}行列 $${matrixTex(a)}$ の第 $${i+1}$ 行第 $${j+1}$ 列の数は何を表しますか。${shops[other]}の合計も答えなさい。`,
   "行で店を、列で商品を選びます。",
   m`${what}${shops[other]}の合計は $${amount}$ 個。`,
   [{title:"",text:m`第 $${i+1}$ 行は${shops[i]}、第 $${j+1}$ 列は${breads[j]}です。${what}`,
     tex:m`\begin{array}{c|cc}&\text{食パン}&\text{菓子パン}\\\hline\text{本店}&${shown[0]}&${shown[1]}\\\text{支店}&${shown[2]}&${shown[3]}\end{array}`},
    {title:"",text:m`${shops[other]}の合計は、第 $${other+1}$ 行の二つを足して $${a[2*other]}+${a[2*other+1]}=${amount}$ 個です。`}],
 );
}
function add({morning:a,afternoon:b}:Day){
 const task:MatrixSum={op:"sum",a,b};
 const value=matrixTex(sumMatrix(task));
 const terms=a.map((u,i)=>u+"+"+b[i]);
 const sums=m`\begin{pmatrix}${terms[0]}&${terms[1]}\\${terms[2]}&${terms[3]}\end{pmatrix}`;
 return complete(
  m`${description}午前が $${matrixTex(a)}$、午後が $${matrixTex(b)}$ のとき、一日の販売個数を行列で表しなさい。`,
  "本店の食パンの個数は、どちらの行列でも同じ位置にあります。",
  m`$${value}$。`,
  [{title:"",text:"同じ位置の数は同じ店の同じ商品を表すので、その二つを足します。",
    tex:m`${sums}=${value}`,drawing:{kind:"matrix",task,workingTex:""}}],
 );
}
function sales({morning:a,prices:b}:Day){
 const task:Sales={op:"sales",a,b};
 const [shop,branch]=pairings(task);
 const times=({u,p,v,q}:typeof shop)=>m`${u}\cdot${p}+${v}\cdot${q}`;
 const result=columnTex([shop.total,branch.total]);
 const work=m`\begin{pmatrix}${times(shop)}\\${times(branch)}\end{pmatrix}`;
 const answer=m`$Ap=${result}$ 円。`;
 return complete(
  m`${description}販売個数は $A=${matrixTex(a)}$、同じ商品順の単価は $p=${columnTex(b)}$ 円です。各店の売上を行列の積で求めなさい。`,
  "一つの店の行を選び、商品ごとに個数と単価を対応させます。",
  answer,
  [{title:"",text:m`店ごとに行を選び、同じ商品の個数と単価を掛けて足します。`,
    tex:m`Ap=${work}`,drawing:{kind:"matrix",task,workingTex:""}},
   {title:"",text:m`上が本店、下が支店の売上です。${answer}`}],
 );
}
const products:Order[]=[
 {op:"order",a:[1,3,0,1],b:[1,0,1,1]},
 {op:"order",a:[2,1,1,0],b:[0,1,2,1]},
 {op:"order",a:[1,2,3,1],b:[2,0,0,1]},
 {op:"order",a:[0,2,1,1],b:[1,2,1,2]},
 {op:"order",a:[1,0,2,3],b:[2,1,0,1]},
 {op:"order",a:[2,1,0,1],b:[1,3,2,0]},
 {op:"order",a:[1,2,1,0],b:[2,2,1,1]},
 {op:"order",a:[1,3,2,0],b:[0,2,1,1]},
];
function compare(task:Order){
 const {ab,ba,equal,row,col}=orderedProducts(task);
 const [first,second]=pairings(task);
 const term=({u,v,p,q,total}:typeof first)=>m`${u}\cdot${p}+${v}\cdot${q}=${total}`;
 const results=m`$AB=${matrixTex(ab)}$、$BA=${matrixTex(ba)}$。`;
 const reason=equal?m`四つの成分がすべて一致するので、この二つの行列では $AB=BA$ です。`:
  m`対応する成分が異なるので、$AB\ne BA$ です。`;
 const place=m`第 $${row+1}$ 行第 $${col+1}$ 列`;
 return complete(
  m`$A=${matrixTex(task.a)}$、$B=${matrixTex(task.b)}$ のとき、$AB$ と $BA$ を求め、二つの積が等しいか答えなさい。`,
  "順序を入れ替えたとき、どちらの行とどちらの列を使うでしょうか。",
  results+reason,
  [{title:"",text:m`${place}を比べます。積の左側から行を、右側から列を取ります。`,
    tex:m`\begin{aligned}(AB)_{${row+1}${col+1}}&=${term(first)}\\(BA)_{${row+1}${col+1}}&=${term(second)}\end{aligned}`,
    drawing:{kind:"matrix",task,workingTex:""}},
   {title:"",text:results+reason}],
 );
}
// The three examples use one shop ledger. Leave the practice and
// review questions independent of this demonstration.
const ledger:Day={morning:[4,3,5,2],afternoon:[2,1,0,5],cell:3,prices:[150,100]};
function worked({prompt,steps}:Q){
 if(!steps)throw Error("Expected a worked matrix example");
 return {prompt,steps};
}
function tableExample(day:Day){
 const {morning:a,cell}=day;
 const {prompt,steps}=worked(read(day));
 return {prompt,steps:steps.map(({title,text},i):Step=>({
    title,text,drawing:{kind:"chart-steps",task:{mode:"table",a,cell,shops,breads,whole:i===1}}
 }))};
}
function salesExample(day:Day){
 const {steps}=worked(sales(day));
 const prompt=m`行は本店・支店、列は食パン・菓子パンの順です。個数 $A=${matrixTex(day.morning)}$ と同じ商品順の単価 $p=${columnTex(day.prices)}$ 円から、各店の売上を積 $Ap$ で求めなさい。`;
 return {prompt,steps};
}
export const shopWorked={
 read:tableExample(ledger),sum:worked(add(ledger)),sales:salesExample(ledger)
};

export const matrixReading=S("read","成分の意味を読む","行と列の順に対象を選びます。",days.map(read));
export const matrixAddition=S("sum","同じ数量を合わせる","同じ位置が同じ店・同じ商品を示すかを確かめます。",days.map(add));
export const matrixSales=S("sales","売上をまとめる","店ごとに、各商品の個数と単価を掛けて足します。",days.map(sales));
export const matrixOrder=S("order","順序を確かめる","等しいというには、対応する成分がすべて等しいことが必要です。",products.map(compare));
