import type {Exercise,Example,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
import {fraction} from "../lib/exact-tex";
import {signChoice,type SignTask} from "../lib/choose-sign";
type Question=Pick<Exercise,"id"|"lesson"|"stage"|"family"|"repair">&{sign:SignTask};
type Sample=Pick<Example,"id"|"title"|"guidedIds">&{sign:SignTask};
const m=String.raw;
const sin=m`\sin\theta`,cos=m`\cos\theta`,tan=m`\tan\theta`;
const s2=m`\sin^2\theta`,c2=m`\cos^2\theta`;
const factor=(s:string)=>s.startsWith("-")?m`\left(${s}\right)`:s;
function recover(task:SignTask){
  const {given,legs:[a,b]}=task;
  const {d,angle,quadrant,vertical,squared,signed,s,c,tan:k}=signChoice(task);
  const slope=given==="tan",single=!slope&&task.onlySign;
  const name=vertical?"正弦":"余弦";
  const missing=vertical?sin:cos;
  const known=vertical?cos:sin;
  const square=vertical?s2:c2;
  const value=vertical?c:s;
  const ask=single?name+"を求め、符号を選んだ理由も答えなさい。":
    (slope?"正弦と余弦":name+"と正接")+"を求めなさい。";
  const prompt=m`$${angle}$、$${slope?tan:known}=${slope?k:value}$ のとき、`+ask;
  const hint=slope?m`単位円の式を $${c2}$ で割ると、正接の二乗はどこに現れますか。`:
    m`単位円上で同じ${vertical?"横":"縦"}の座標をもつ二点のうち、角の範囲に合うのはどちらですか。`;
  const steps:Step[]=[];
  if(slope){
    const v=fraction(b*b,a*a);
    steps.push({title:"傾きから余弦の二乗へ",text:m`正接が定義されるので $${cos}\ne0$。二乗の和を $${c2}$ で割ると、左辺を正接で表せます。`,
      tex:m`1+\tan^2\theta=\frac{1}{${c2}}`});
    steps.push({title:"逆数を取る",text:m`$1+${v}=${fraction(d,a*a)}$ は、余弦の二乗の逆数です。`,tex:m`${c2}=${squared}`});
    if(!Number.isInteger(Math.sqrt(d)))steps.push({title:"大きさを求める",text:"二乗から分かるのは絶対値です。分母を有理化します。",
      tex:m`|${cos}|=\frac{${Math.abs(a)}}{\sqrt{${d}}}=${c.replace(/^-/,"")}`});
  }else{
    const v=fraction(vertical?a*a:b*b,d);
    steps.push({title:name+"の二乗",text:m`単位円では横と縦の二乗の和が $1$。${vertical?"横":"縦"}の二乗を引きます。`,
      tex:m`${square}=1-${v}=${squared}`});
  }
  const choices=vertical?b>0?"上側":"下側":a>0?"右側":"左側";
  const reason=m`第${quadrant}象限では${vertical?"縦":"横"}の座標が${signed.startsWith("-")?"負":"正"}`;
  const line=slope?m`原点を通る傾き $${k}$ の直線と単位円の交点は二つ。`:
    "同じ"+(vertical?"横":"縦")+"の座標をもつ点は二つ。";
  steps.push({title:choices+"の点を選ぶ",text:line+reason+"です。",
    tex:m`${missing}=${signed}`,drawing:{kind:"sign",task}});
  if(single)return {prompt,hint,steps,answer:m`${reason}なので $${missing}=${signed}$。`};
  if(slope){
    steps.push({title:"傾きに横の座標を掛ける",text:m`$${tan}=\dfrac{${sin}}{${cos}}$ の両辺に $${cos}$ を掛けます。`,
      tex:m`${sin}=${factor(k)}\cdot ${factor(c)}=${s}`});
    return {prompt,hint,steps,answer:m`$${sin}=${s}$、$${cos}=${c}$。`};
  }
  steps.push({title:"傾きを求める",text:m`横の座標は $0$ でないので、縦を横で割れます。`,
    tex:m`${tan}=${s}\div ${factor(c)}=${k}`});
  return {prompt,hint,steps,answer:m`$${missing}=${signed}$、$${tan}=${k}$。`};
}
export function signQuestion({sign,...meta}:Question):Exercise{
  const {hint,...fields}=recover(sign);
  return {...meta,...fields,hints:[hint],answerInSteps:true,kind:"paper"};
}
export function signReview(task:SignTask):ReviewAlternate{
  return {...recover(task),kind:"paper"};
}
export function signSample({sign,...meta}:Sample):Example{
  const {prompt,steps}=recover(sign);
  return {...meta,prompt,steps};
}
