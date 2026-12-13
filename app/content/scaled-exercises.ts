import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
import {fraction} from "../lib/exact-tex";
import {piRatio} from "../lib/radians";
import {pointFromParts,quadrant} from "../lib/trig-point";
import {halfValues,type ScaledAngle} from "../lib/scaled-angle";

const m=String.raw;
type Question=Pick<Exercise,"id"|"lesson"|"stage"|"family"|"repair">&{scaled:ScaledAngle};
type Sample=Pick<Example,"id"|"title"|"guidedIds">&{scaled:ScaledAngle};
type Input<K extends ScaledAngle["mode"]>=Extract<ScaledAngle,{mode:K}>;
const drawing=(task:ScaledAngle)=>({kind:"scaled" as const,task});
const half=m`\frac{\theta}2`;
const square=(x:string)=>m`\left(${x}\right)^2`;

function wedge(task:Input<"wedge">){
  const {lo,hi}=task;
  const left=lo===180;
  const range=m`${piRatio(lo/2)}<${half}<${piRatio(hi/2)}`;
  const sign=m`\cos${half}${left?"<":">"}0`;
  const prompt=m`$${piRatio(lo)}<\theta<${piRatio(hi)}$ のとき、$${half}$ の範囲と余弦の符号を答えなさい。`;
  const steps:Step[]=[
    {title:"両端の角も半分にする",text:m`正の数 $2$ で各辺を割るので、不等号の向きは変わりません。`,tex:range,drawing:drawing(task)},
    {title:"半角の横の座標",text:left?"第2象限にあるので、横の座標は負です。":"第1象限にあるので、横の座標は正です。",tex:sign}];
  return {prompt,hint:"小さい方と大きい方の角を半分にすると、どの象限に入りますか。",steps,answer:m`$${range}$、$${sign}$。`};
}

function halve(task:Input<"half">){
  const {cos:[p,q],below,ask,rangeFirst}=task;
  const {sin2,cos2,sin,cos,tan}=halfValues(task);
  const single=ask==="sin"||ask==="cos",sine=ask==="sin";
  const range=below?m`\pi<\theta<2\pi`:m`0<\theta<\pi`;
  const short=below?m`\frac\pi2<${half}<\pi`:m`0<${half}<\frac\pi2`;
  const askFor=single?"$\\"+ask+half+"$":ask==="both"?"半角の正弦と余弦":"半角の正弦・余弦・正接";
  const prompt=m`$${range}$ で $\cos\theta=${fraction(p,q)}$ です。`+
    (rangeFirst?"半角の範囲を書き、":"")+askFor+(single?" ":"")+"を求めなさい。";
  const position=below?"第2象限":"第1象限";
  const evidence=single?(sine?"縦の座標は正":below?"横の座標は負":"横の座標は正"):
    below?"縦の座標は正、横は負":"縦の座標も横の座標も正";
  const steps:Step[]=[{title:"角の範囲から符号を決める",text:m`各辺を $2$ で割ると半角は${position}。${evidence}です。`,
    tex:short,drawing:drawing(task)}];
  const hint="二乗の値だけでは符号は決まりません。半角はどの象限にありますか。";
  const s=m`\sin${half}=${sin}`,c=m`\cos${half}=${cos}`;
  const signText=(sine?"縦の座標": "横の座標")+"は"+(sine||!below?"正":"負")+"なので、その符号を付けます。";
  const sq=(isSin:boolean)=>m`${isSin?"\\sin":"\\cos"}^2${half}=\frac{1${isSin?"-":"+"}\cos\theta}{2}=${isSin?sin2:cos2}`;
  let answer=rangeFirst?m`$${short}$、`:"";
  if(single){
    const only=sine?s:c;
    steps.push({title:"半角の二乗",text:m`$\cos\theta=${fraction(p,q)}$ を代入します。`,tex:sq(sine)},
      {title:"平方根を選ぶ",text:position+"で"+signText,tex:only});
    answer+=m`$${only}$。`;
  }else{
    steps.push({title:"半角の二乗",text:m`$\cos\theta=${fraction(p,q)}$ を代入します。`,
      tex:m`\begin{aligned}&${sq(true)}\\&${sq(false)}\end{aligned}`},
      {title:"平方根を選ぶ",text:position+"なので、"+(below?"正弦は正、余弦は負です。":"どちらも正です。"),
        tex:m`\begin{aligned}&${s}\\&${c}\end{aligned}`});
    answer+=m`$${s}$、$${c}$`;
    if(ask==="all"){
      const t=m`\tan${half}=${tan}`;
      steps.push({title:"正接は二つの値の商",text:m`余弦は $0$ でないので、正弦を余弦で割れます。`,
        tex:m`\tan${half}=\dfrac{${sin}}{${cos}}=${tan}`});
      answer+=m`、$${t}$`;
    }
    answer+="。";
  }
  return {prompt,hint,steps,answer};
}
function givenOne(task:Input<"value">){
  const {ratio:[p,q],given,supplied}=task;
  const sin=given==="sin",name=sin?"正弦":"余弦";
  const input=fraction(p,q);
  const answer=fraction(sin?q*q-2*p*p:2*p*p-q*q,q*q);
  const form=sin?m`1-2\sin^2\theta`:m`2\cos^2\theta-1`;
  const prompt=m`$${"\\"+given}\theta=${input}$ のとき、`+(supplied?name+"だけの式で":"")+m`$\cos 2\theta$ を求めなさい。`;
  const steps:Step[]=[
    {title:"二つの候補と同じ余弦",text:(sin?"高さ":"横の座標")+"が同じ二点は、角を倍にすると横の座標がそろいます。",drawing:drawing(task)},
    {title:name+"だけで表す",text:m`$\cos2\theta=\cos^2\theta-\sin^2\theta$ で、`+
      (sin?m`$\cos^2\theta$ を $1-\sin^2\theta$ に替えます。`:m`$\sin^2\theta$ を $1-\cos^2\theta$ に替えます。`),
      tex:m`\begin{aligned}\cos2\theta&=${form}\\&=${sin?"1-2"+square(input):"2"+square(input)+"-1"}=${answer}\end{aligned}`}];
  return {prompt,hint:name+"の二乗だけを使えば、もう一つの値の符号を決めずに済みます。",steps,answer:m`$${answer}$。`};
}
function twice(task:Input<"double">){
  const {point:[p,q,r],given}=task;
  const {s,c}=pointFromParts(task.point);
  const k=q>0?(p>0?1:2):p>0?4:3;
  const sin=given==="sin",v=sin?s:c,missing=sin?c:s;
  const prompt=m`$${quadrant(k).range}$ で $${"\\"+given}\theta=${v}$ です。$\sin2\theta$ と $\cos2\theta$ を求めなさい。`;
  const a=fraction(2*p*q,r*r),b=fraction(p*p-q*q,r*r);
  const sign=(sin?p:q)<0?"-":"";
  const name=sin?"横":"縦";
  const steps:Step[]=[
    {title:"足りない座標の符号",text:m`第${k}象限なので、${name}の座標は${sign?"負":"正"}です。二乗の和が $1$ になることを使います。`,
      tex:m`${sin?"\\cos":"\\sin"}\theta=${sign}\sqrt{1-${square(v)}}=${missing}`},
    {title:"同じ角をもう一度回す",text:m`二倍角は $\theta+\theta$。加法定理で二つの角を同じにします。`,
      tex:m`\sin2\theta=2\sin\theta\cos\theta`,drawing:drawing(task)},
    {title:"二つの座標を計算する",text:m`余弦は $\cos2\theta=\cos^2\theta-\sin^2\theta$ です。`,
      tex:m`\begin{aligned}\sin2\theta&=\frac{2\cdot${p*q<0?"("+p*q+")":p*q}}{${r*r}}=${a}\\\cos2\theta&=\frac{${p*p}-${q*q}}{${r*r}}=${b}\end{aligned}`}];
  return {prompt,hint:"もとの角の象限から、もう一方の座標の符号を決めます。",steps,
    answer:m`$\sin2\theta=${a}$、$\cos2\theta=${b}$。`};
}
function slope(task:Input<"slope">){
  const {ratio:[p,q]}=task;
  const v=fraction(p,q),n=fraction(2*p,q),d=fraction(q*q-p*p,q*q),answer=fraction(2*p*q,q*q-p*p);
  const prompt=m`$\tan\theta=${v}$ のとき、$\tan 2\theta$ を求めなさい。`;
  const steps:Step[]=[
    {title:"同じ傾きの二点",text:m`同じ傾きをもつ二点は半回転ずれています。角を倍にすると差は一回転になり、同じ点に重なります。`,drawing:drawing(task)},
    {title:"分母が0でないか",text:m`和の公式に $\theta$ を二つ入れます。分母は $1-${square(v)}=${d}\ne0$ です。`,
      tex:m`\tan2\theta=\frac{2\tan\theta}{1-\tan^2\theta}=\frac{${n}}{${d}}=${answer}`}];
  return {prompt,hint:"正接の和の公式に同じ角を入れると、分母はどんな式になりますか。",steps,answer:m`$${answer}$。`};
}
function exists(task:Input<"exists">){
  const {angle}=task,known=angle===90;
  const prompt=m`$\theta=${piRatio(angle)}$ のとき、$\tan 2\theta$ は定義されますか。理由も答えなさい。`;
  const reason=known?m`$\cos2\theta=-1$ なので、正接は定義され、値は $0$ です。`:
    m`$\cos2\theta=0$ なので、正接は定義されません。`;
  const steps:Step[]=[{title:"倍にした角の半径",text:m`$2\theta=${piRatio(2*angle)}$。正接は半径の傾きなので、半径が垂直になるかを調べます。`,drawing:drawing(task)},
    {title:"割る数は余弦",text:reason+(known?m`もとの $\tan\theta$ は定義されないため、二倍角の公式は使えません。`:""),
      tex:m`\tan 2\theta=\frac{\sin 2\theta}{\cos 2\theta}\quad(\cos2\theta\ne0)`}];
  return {prompt,hint:"必要なのは、もとの角と倍にした角のどちらの余弦ですか。",steps,answer:reason};
}
function solve(task:ScaledAngle){
  switch(task.mode){
    case "wedge":return wedge(task);
    case "half":return halve(task);
    case "value":return givenOne(task);
    case "double":return twice(task);
    case "slope":return slope(task);
    case "exists":return exists(task);
  }
}
export function scaledQuestion({scaled,...meta}:Question):Exercise{
  const {hint,...fields}=solve(scaled);
  return {...meta,...fields,hints:[hint],kind:"paper",answerInSteps:true};
}
export function scaledSample({scaled,...meta}:Sample):Example{
  const {prompt,steps}=solve(scaled);
  return {...meta,prompt,steps};
}
export function scaledReview(task:ScaledAngle):ReviewAlternate{
  return {...solve(task),kind:"paper"};
}
