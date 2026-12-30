import type {Exercise,Example,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
import {coordinateTerms,slopes,splitAngle,type Compound,type CoordinateSum,type TangentSum} from "../lib/compound-angle";

const m=String.raw;
type Question=Pick<Exercise,"id"|"lesson"|"stage"|"family"|"repair">&{addition:Compound};
type Sample=Pick<Example,"id"|"title"|"guidedIds">&{addition:Compound};
const drawing=(task:Compound)=>({kind:"addition" as const,task});
const blue=(tex:string)=>m`{\color{#176c82}{${tex}}}`;
const brown=(tex:string)=>m`{\color{#936114}{${tex}}}`;
const mark=(s:number)=>s>0?"+":"-";
function decomposition(task:Extract<Compound,{b:number}>){
  const {total,split,name}=splitAngle(task);
  const supplied=task.supplied?m`$${total}=${split}$ として、`:"";
  const prompt=supplied+m`$${name}$ を`+("specified" in task&&task.specified?"加法定理で":"")+"求めなさい。";
  const steps:Step[]=[];
  if(!supplied){
    const text="degrees" in task&&task.degrees?"正弦と余弦が分かる角を組み合わせます。":
      m`$\frac\pi4=\frac{3\pi}{12}$ と $${task.b===30?m`\frac\pi6=\frac{2\pi}{12}`:m`\frac\pi3=\frac{4\pi}{12}`}$ なら、分母がそろいます。`;
    steps.push({title:task.sign===1?"知っている角の和":"知っている角の差",text,tex:total+"="+split});
  }
  return {prompt,steps};
}
function coordinate(task:CoordinateSum){
  const {work,answer}=coordinateTerms(task);
  const cos=task.fn==="cos",s="sign" in task?task.sign:1;
  const head=cos?m`\cos\alpha\cos\beta`:m`\sin\alpha\cos\beta`;
  const tail=cos?m`\sin\alpha\sin\beta`:m`\cos\alpha\sin\beta`;
  const value=(cos?blue(head):brown(head))+mark(cos?-s:s)+(cos?brown(tail):blue(tail));
  const turn=s>0?"反時計回り":"時計回り";
  const text=cos?
    m`$\beta$ だけ${turn}に回すと、もとの縦の辺は${s>0?"左":"右"}に傾きます。その横の移動を${s>0?"引き":"足し"}ます。`:
    m`$\beta$ だけ${turn}に回すと、もとの横の辺は${s>0?"上":"下"}に傾きます。その縦の移動を${s>0?"足し":"引き"}ます。`;
  const show:Step={title:cos?"横の移動と余弦":"縦の移動と正弦",text,tex:value,drawing:drawing(task)};
  if("given" in task){
    const {first,second}=coordinateTerms(task);
    const prompt=m`$\alpha,\beta$ は鋭角で、$\sin\alpha=${first}$、$\cos\beta=\frac{12}{13}$ です。$\sin(\alpha+\beta)$ を求めなさい。`;
    const missing:Step={title:"足りない二つの値",text:m`$\sin^2\theta+\cos^2\theta=1$ を使います。どちらも鋭角なので、正の平方根を選びます。`,
      tex:m`\cos\alpha=${second},\quad\sin\beta=\frac{5}{13}`};
    return {prompt,hint:"和の公式に必要な四つの値のうち、どれが分かっていますか。",
      steps:[show,missing,{title:"和の公式に代入する",text:m`$\sin\alpha\cos\beta+\cos\alpha\sin\beta$ に四つの値を入れます。`,tex:work}],answer:m`$${answer}$。`};
  }
  const {prompt,steps}=decomposition(task);
  const hint=task.supplied?"余弦は横の座標です。回した二辺の横の移動は同じ向きですか。":
    task.degrees?m`$45^\circ$ と、どの角を組み合わせられますか。`:
    m`$\frac\pi4$ を分母が $12$ の分数に直すと、何を足すか引くかが見えます。`;
  const {a,b}=splitAngle(task);
  // Keep each product the color of its displacement until it has been evaluated.
  const substitute=(part:string)=>part.replaceAll("\\alpha",a).replaceAll("\\beta",b);
  const pieces=(cos?blue(substitute(head)):brown(substitute(head)))+mark(cos?-s:s)+
    (cos?brown(substitute(tail)):blue(substitute(tail)));
  const result:Step={title:"二つの積をまとめる",text:m`$\alpha=${a}$、$\beta=${b}$ とすると、$${pieces}$`,
    tex:m`\begin{aligned}&=${work}\\&=${answer}\end{aligned}`};
  return {prompt,hint,steps:[...steps,show,result],answer:m`$${answer}$。`};
}
function tangent(task:TangentSum){
  if("check" in task){
    const zero=task.check===45;
    const values=zero?m`$\alpha=\beta=\frac\pi4$`:m`$\alpha=\frac\pi4,\ \beta=0$`;
    const prompt=values+m` のとき、$1-\tan\alpha\tan\beta$ を求め、正接の和の公式を使えるか答えなさい。`;
    const steps:Step[]=[{title:"二つの正接を確かめる",text:m`どちらの正接も定義されています。`,
      tex:m`\tan\alpha=1,\quad\tan\beta=${zero?1:0}`}];
    steps.push(zero?{title:"横の移動が0になる",text:m`分母は $1-1\cdot1=0$。半径が垂直になり、$\tan\frac\pi2$ は定義されません。公式は使えません。`,drawing:drawing(task)}:
      {title:"分母が0でないか",text:m`分母は $1-1\cdot0=1$。両方の正接が定義され、分母も $0$ でないので、公式を使えます。`});
    const answer=zero?m`分母は $0$。公式は使えません。`:m`分母は $1$。公式を使えます。`;
    return {prompt,hint:"二つの正接が定義されていても、最後にどの値で割るかを確かめます。",steps,answer};
  }
  const op=mark(task.sign),flip=mark(-task.sign);
  const form=m`\frac{${brown(m`\tan\alpha${op}\tan\beta`)}}{${blue(m`1${flip}\tan\alpha\tan\beta`)}}`;
  const angle=m`(\alpha${op}\beta)`;
  const riseOverRun=m`\frac{${brown(m`\sin`+angle)}}{${blue(m`\cos`+angle)}}`;
  const show:Step={title:"縦の移動を横の移動で割る",
    text:m`加法定理で展開し、分子と分母を $\cos\alpha\cos\beta$ で割ります。`,
    tex:riseOverRun+"="+form,drawing:drawing(task)};
  if("first" in task){
    const {first,second,numerator,denominator,answer}=slopes(task);
    const prompt=m`$\alpha,\beta$ は鋭角で、$\tan\alpha=${first}$、$\tan\beta=${second}$ です。$\tan(\alpha${op}\beta)$ を求めなさい。`;
    const value=m`$1${flip}${first}\cdot${second}=${denominator}$`;
    // A vertical radius explains why even two known, finite tangents
    // cannot be combined by division. Do not display an undefined ratio.
    if(answer===null){
      const reason="正接は定義されません。";
      return {prompt,hint:"公式の分母はいくつになりますか。",answer:reason,
        steps:[{title:"横の移動が0になる",text:value+" なので、半径は垂直です。"+reason,drawing:drawing(task)}]};
    }
    const quotient=m`\frac{${numerator}}{${denominator}}`;
    const steps:Step[]=[show,
      {title:"分母を先に確かめる",text:value+m` なので、割り算ができます。分子は $${first}${op}${second}=${numerator}$ です。`,
        tex:quotient===answer?answer:quotient+"="+answer}];
    return {prompt,hint:"分子と分母のどちらで足し算をしますか。",steps,answer:m`$${answer}$。`};
  }
  const {prompt,steps}=decomposition(task);
  const small=task.b===30;
  const b=small?m`\frac\pi6`:m`\frac\pi3`;
  const v=small?m`\frac1{\sqrt3}`:m`\sqrt3`;
  const a=small?m`\sqrt3`:"1",z=small?"1":m`\sqrt3`;
  const n=a+op+z,d=a+flip+z;
  const answer=(small?"":"-")+"2"+(small?op:flip)+m`\sqrt3`;
  steps.push(show,{title:"二つの正接を代入する",
    text:m`$\tan\frac\pi4=1$、$\tan${b}=${v}$。`+(small?m`分母と分子に $\sqrt3$ を掛けます。`:""),
    tex:m`\frac{1${op}${v}}{1${flip}${v}}`+(small?m`=\frac{${n}}{${d}}`:"")},
    {title:"分母を有理化する",text:m`分母は $${d}\ne0$。分母と分子に $${n}$ を掛けると、分母は $${small?"3-1=2":"1-3=-2"}$ です。`,
      tex:m`\frac{(${n})^2}{${small?2:-2}}=${answer}`});
  return {prompt,hint:m`二つの正接の値と、公式の分母が $0$ でないことを確かめます。`,steps,answer:m`$${answer}$。`};
}
const solve=(task:Compound)=>task.fn==="tan"?tangent(task):coordinate(task);
export function additionQuestion({addition,...meta}:Question):Exercise{
  const {hint,...rest}=solve(addition);
  return {...meta,...rest,kind:"paper",answerInSteps:true,hints:[hint]};
}
export function additionSample({addition,...meta}:Sample):Example{
  const {prompt,steps}=solve(addition);
  return {...meta,prompt,steps};
}
export function additionReview(task:Compound):ReviewAlternate{
  return {...solve(task),kind:"paper"};
}
