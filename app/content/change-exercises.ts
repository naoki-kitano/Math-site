import type {Exercise,Example,Step} from "./lessons";
import {numericChange,pointChange,type NumericChange,type Change,type Exchange,type RelatedAngles} from "../lib/point-change";
import type {Acute,Triple} from "../lib/trig-point";
import {piRatio} from "../lib/radians";
import type {ReviewAlternate} from "./review-alternates";
type Question=Pick<Exercise,"id"|"lesson"|"stage"|"family"|"repair">&{change:Change};
type Comparison={kind:"mirrors";reference:Acute}|{kind:"swap";point:Triple};
type Sample=Pick<Example,"id"|"title"|"guidedIds">&{change:Comparison};
const m=String.raw;
const drawing=(task:Change)=>({kind:"change" as const,task});
const token=(f:"cos"|"sin"|"tan",a:string)=>`\\${f}\\left(${a}\\right)`;
const halfPi=m`\frac{\pi}{2}`;
const interval=m`$0<\theta<\frac{\pi}{2}$`;
function value(task:NumericChange){
  const {via,ask,source}=task;
  const {p,q,original:a,target:d}=numericChange(task);
  const args=ask==="sin-cos"?["sin","cos"] as const:ask==="cos-tan"?["cos","tan"] as const:[ask] as const;
  const askText=args.map(f=>m`$${token(f,d)}$`).join(" と ");
  const prompt=(via==="horizontal"&&ask==="sin"?m`$x$ 軸に関する対称移動を使い、`:"")+askText+" を求めなさい。";
  const hint=via==="cycle"?"何周分を除くと、知っている角と同じ位置まで戻れますか。":
    via==="horizontal"?"対称移動で符号が変わる座標はどちらですか。":
    "近くの横軸までの角を考えます。終辺はどの象限にありますか。";
  const steps:Step[]=[];
  if(source>90){
    const u=piRatio(180-source);
    const reduce=via==="cycle"?m`$${d}-2\pi=${a}$。`:"";
    steps.push({title:"出発点の座標",text:reduce+m`$${a}=\pi-${u}$ は第2象限です。角 $${u}$ の点と比べ、横の符号だけが変わります。`,
      tex:m`P\left(${p.c},${p.s}\right)`});
  }
  const [title,why]=via==="horizontal"?["横軸に映す",m`$${a}$ の点 $P$ を $x$ 軸に関して反転します。横は同じで、縦の符号が変わります。`]:
    via==="vertical"?["縦軸に映す",m`$${d}=\pi-${a}$。$${a}$ の点 $P$ を $y$ 軸に関して反転すると、横の符号だけが変わります。`]:
    via==="half"?["半回転する",m`$${d}=\pi+${a}$。$${a}$ の点 $P$ から半回転すると、横と縦の符号がともに変わります。`]:
    source>90?["同じ点の座標","一周して同じ点に戻るので、座標は変わりません。"]:
    ["一周を取り除く",m`$${d}=2\pi+${a}$。一周して同じ点に戻るので、座標は変わりません。`];
  const answer=args.map(f=>f==="cos"?q.c:f==="sin"?q.s:q.tan);
  if(answer.includes(null))throw Error("Undefined tangent");
  const tex=ask==="tan"||ask==="cos-tan"?m`Q\left(${q.c},${q.s}\right)`:
    args.map((f,i)=>token(f,d)+"="+answer[i]).join(m`,\quad `);
  steps.push({title,text:why,tex,drawing:drawing(task)});
  if(ask==="tan"||ask==="cos-tan"){
    const div=q.c.startsWith("-")?m`\left(${q.c}\right)`:q.c;
    const text=(ask==="cos-tan"?m`余弦は $${q.c}$。`:"")+"横が $0$ でないので、縦を横で割れます。";
    steps.push({title:"座標の商",text,tex:m`${token("tan",d)}=${q.s}\div ${div}=${q.tan}`});
  }
  return {prompt,hint,steps,answer:args.map((f,i)=>m`$${token(f,d)}=${answer[i]}$`).join("、")+"。"};
}

function exchange(task:Exchange){
  const {p,q}=pointChange(task);
  const quarter=task.kind==="quarter";
  const sine=task.given==="sin";
  const given=sine?p.s:p.c;
  const original=sine?m`\sin\theta`:m`\cos\theta`;
  const name=token(sine?"cos":"sin",halfPi+(quarter?"+":"-")+m`\theta`);
  const start=m`${interval}、$${original}=${given}$ のとき、`;
  const prompt=start+m`$${name}$ を求めなさい。`;
  const hint=quarter?"直角だけ反時計回りに回すと、右向きと上向きはそれぞれどちらを向きますか。":
    "直角三角形を、もう一方の鋭角から見ます。横と縦の役割はどう変わりますか。";
  const title=quarter?"直角だけ回す":"横と縦を入れ替える";
  const text=quarter?m`$P$ を反時計回りに直角だけ回します。右向きは上向き、上向きは左向きに変わります。`:
    m`$y=x$ は角 $\frac{\pi}{4}$ の直線です。この線に映すと二つの角の和は $\frac{\pi}{2}$。横と縦が入れ替わります。`;
  const answer=sine?q.c:q.s;
  const tex=name+"="+(quarter&&sine?"-":"")+original+"="+answer;
  const step={title,text,tex,drawing:drawing(task)};
  return {prompt,start,name,hint,step,answer:m`$${answer}$。`};
}

function related(task:RelatedAngles){
  const {q}=pointChange(task);
  const a=piRatio(task.reference),b=piRatio(360-task.reference);
  const prompt=m`$\sin ${b}$ と $\cos\left(-${a}\right)$ を求めなさい。`;
  const hint="二つの角の差は、一周の何倍ですか。";
  const steps:Step[]=[
    {title:"終辺をそろえる",text:m`一周の差なので、どちらも同じ点を表します。`,tex:m`${b}-2\pi=-${a}`},
    {title:"一つの点から二つの値を読む",text:m`$${a}$ の点 $P$ を $x$ 軸に関して反転すると、縦だけが負になります。`,
      tex:m`\sin ${b}=${q.s},\quad\cos\left(-${a}\right)=${q.c}`,drawing:drawing(task)},
  ];
  return {prompt,hint,steps,answer:m`正弦は $${q.s}$、余弦は $${q.c}$。`};
}
function body(task:Change){
  if(task.kind==="pair")return related(task);
  if(task.kind==="value")return value(task);
  const {prompt,hint,step,answer}=exchange(task);
  return {prompt,hint,steps:[step],answer};
}
export function changeQuestion({change,...meta}:Question):Exercise{
  const {hint,...fields}=body(change);
  return {...meta,...fields,hints:[hint],answerInSteps:true,kind:"paper"};
}
export function changeReview(task:Change):ReviewAlternate{
  return {...body(task),kind:"paper"};
}
export function changeSample({change,...meta}:Sample):Example{
  if(change.kind==="mirrors"){
    const a=change.reference;
    const steps=(["vertical","horizontal"] as const).flatMap(via=>
      value({kind:"value",via,source:a,ask:"cos"}).steps);
    return {...meta,prompt:m`$\cos ${piRatio(180-a)}$ と $\cos\left(-${piRatio(a)}\right)$ を求めなさい。`,steps};
  }
  const minus=exchange({kind:"complement",point:change.point,given:"sin"});
  const plus=exchange({kind:"quarter",point:change.point,given:"sin"});
  return {...meta,prompt:minus.start+m`$${minus.name}$ と $${plus.name}$ を求めなさい。`,
    steps:[minus.step,plus.step]};
}
