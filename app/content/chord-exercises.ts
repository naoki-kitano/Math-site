import {chordEquation,commonLine,residual,type CommonLine,type CircleCondition} from "../lib/common-chord";
import {teal,amber} from "../lib/intersections";
import type {Pair} from "../lib/point-gap";
import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";

type Given=CommonLine&{verify?:boolean};
export type ChordQuestion=Pick<Exercise,"id"|"lesson"|"family"|"stage"|"repair">&{chord:Given};
export type ChordSample=Pick<Example,"id"|"title"|"guidedIds">&{chord:Given};
const m=String.raw;
const plus=(v:number)=>v?(v>0?"+":"")+v:"";
const square=(x:string,k:number)=>(k?"("+x+plus(-k)+")":x)+"^2";
const coord=([x,y]:Pair)=>"("+x+","+y+")";
const coeff=(n:number)=>n===1?"":n===-1?"-":String(n);
const combine=(a:number,b:number,c:number)=>
  (a?coeff(a)+"x":"")+(b?(a&&b>0?"+":"")+coeff(b)+"y":"")+plus(c);
function equation({at:[x,y],square:q,scale=1}:CircleCondition){
  const factor=coeff(scale);
  return factor+square("x",x)+"+"+factor+square("y",y)+"="+q*scale;
}
function expanded(c:CircleCondition){
  const [u,v]=c.at;
  const lower=combine(-2*u,-2*v,residual(c,[0,0]));
  return "x^2+y^2"+(lower&&!/^[+-]/.test(lower)?"+":"")+lower+"=0";
}
function isolate({first,second}:Given,steps:Step[]){
  if((first.scale??1)>1&&(second.scale??1)>1)throw Error("Only one scaled equation is used in this exercise");
  for(const [i,c] of [first,second].entries()){
    if(c.scale&&c.scale!==1)steps.push({title:"二乗の係数をそろえる",
      text:m`そのまま引くと二乗の項が残ります。${i?"二つ目":"一つ目"}の式を $${c.scale}$ で割ります。`,
      tex:equation({...c,scale:1})});
  }
  steps.push({title:"右辺を0にする",text:"共通点では、同じ座標で両方の式が成り立ちます。展開し、右辺の数も左辺に移します。",
    tex:m`\begin{gathered}{\color{${teal}}{${expanded(first)}}}\\{\color{${amber}}{${expanded(second)}}}\end{gathered}`});
}

function solve(given:Given,guided=false){
  const {verify,first,second}=given;
  const {points,line:{a,b,c}}=commonLine(given);
  const {variable,value,tex}=chordEquation(given);
  if(!points.flat().every(v=>Math.abs(v-Math.round(v))<1e-9)||points.length!==2&&!verify)
    throw Error("Check the common points requested by this exercise");
  const coords=points.map(p=>p.map(Math.round) as Pair);
  const prompt=m`二円 $${equation(first)}$ と $${equation(second)}$`+(verify?
    "の共通弦はありますか。共有点を調べ、共通弦があればそれを含む直線も求めなさい。":
    "の二つの共通点と、それらを通る直線を求めなさい。")+(guided?"途中式も書きなさい。":"");
  const hint=verify?"式を引いて得た直線上に、円の条件も満たす点がいくつありますか。":
    (first.scale??1)!==(second.scale??1)?"二つの式で、二乗の項の係数はそろっていますか。":
    first.square!==second.square?"左辺どうしを引いたら、右辺どうしの差はいくつですか。":
    "共通点では両方の式が成り立ちます。二乗の項を消すにはどうしますか。";
  const steps:Step[]=[];
  isolate(given,steps);
  steps.push({title:"共通点が乗る直線",text:"上の式から下の式を引くと、二乗の項が消えます。共通点があれば、この直線上です。",
    tex:m`${combine(a,b,c)}=0\ \Rightarrow\ ${tex}`});
  const reserveDuringRepair:string[]=[];
  if(variable==="x+y"){
    if(first.at[0]||first.at[1]||!coords.length)throw Error("This diagonal series starts at the origin");
    const [p,q]=coords;
    const y=value+"-x";
    const factor=(v:number)=>v?"(x"+plus(-v)+")":"x";
    const condition="2"+(q?factor(p[0])+factor(q[0]):factor(p[0])+"^2")+"=0";
    const result="x="+(q?p[0]+","+q[0]:String(p[0]));
    steps.push({title:"円に戻す",text:m`$y=${y}$ を一つ目の円に代入し、左辺にまとめて因数分解します。`,
      tex:m`\begin{gathered}x^2+(${y})^2=${first.square}\\${condition}\ \Rightarrow\ ${result}\end{gathered}`});
    reserveDuringRepair.push(m`$${condition}$ を解きなさい。`);
  }else{
    const vertical=variable==="x";
    const other=vertical?"y":"x";
    const v=first.at[vertical?0:1],u=first.at[vertical?1:0];
    const left=first.square-(value-v)**2;
    const term=square(other,u);
    const sub=(v||value<0?"("+value+plus(-v)+")":value)+"^2";
    const reduced=term+"="+left;
    steps.push({title:"円に戻す",text:m`$${tex}$ を一つ目の円に代入します。`,
      tex:m`${sub}+${term}=${first.square}\ \Rightarrow\ ${reduced}`});
    if(left>0){
      const distinct=coords.map(p=>p[vertical?1:0]);
      steps.push({title:"二乗の式を解く",text:m`二乗して $${left}$ になる数は $${Math.sqrt(left)}$ と $-${Math.sqrt(left)}$ です。`,
        tex:m`${other}${plus(-u)}=\pm${Math.sqrt(left)}\ \Rightarrow\ ${other}=${distinct}`});
    }
    reserveDuringRepair.push(m`$${reduced}$ を解きなさい。`);
  }
  const drawing={kind:"chord" as const,task:{first,second}};
  const [p,q]=coords;
  const answer=q?m`直線は $${tex}$。共通点は $${coord(p)},${coord(q)}$ です。`:
    p?m`共通点は $${coord(p)}$ だけなので、二つの共通点を通る直線はありません。`:
      "共通点がないため、二つの共通点を通る直線はありません。";
  const reason=variable==="x+y"?m`$y=${value}-x$ に戻して座標をそろえます。`:
    "差が $0$ なので、一方の式が成り立つ点では他方も成り立ちます。";
  const text=q?m`${reason}$P${coord(p)}, Q${coord(q)}$ を通る直線は $${tex}$ です。`:
    p?m`${reason}共通点は接点 $T${coord(p)}$ だけです。直線 $${tex}$ はありますが、二点を結ぶ共通弦はありません。`:
    m`実数の二乗は $0$ 以上です。直線 $${tex}$ 上に円の条件を満たす点はなく、共通弦はありません。`;
  steps.push({title:q?"二つの共通点":p?"接点だけの場合":"共有点がない場合",text,drawing});
  return {prompt,hint,steps,answer,reserveDuringRepair};
}

export function chordQuestion({chord,...meta}:ChordQuestion):Exercise{
  const {hint,...body}=solve(chord,meta.stage==="guided");
  return {...meta,...body,hints:[hint],kind:"paper",answerInSteps:true};
}
export function chordSample({chord,...meta}:ChordSample):Example{
  const {prompt,steps}=solve(chord);
  return {...meta,prompt,steps};
}
export function chordReview(task:Given):ReviewAlternate{
  return {...solve(task),kind:"paper"};
}
