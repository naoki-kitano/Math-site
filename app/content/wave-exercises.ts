import type {Exercise,Example,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
import {sineTranslation,waveData,type Shift,type Wave} from "../lib/wave-math";
const m=String.raw;
type Question=Pick<Exercise,"id"|"lesson"|"stage"|"family"|"repair">&{wave:Wave};
type Sample=Pick<Example,"id"|"title"|"guidedIds">&{wave:Wave};
function transform(wave:Wave){
  const {fn,a,b,d,ask}=wave;
  const {source,expr,input,period,lo,hi,landmarks}=waveData(wave);
  const reflect=ask==="reflect",range=ask==="range"||ask==="full",short=ask==="period";
  const name=fn==="sin"?"正弦":"余弦";
  const domain=m`$0\le x\le ${period}$`;
  const prompt=m`$y=${expr}$ の`+(short?m`周期を、中の角が $2\pi$ 増える条件から求めなさい。`:
    ask==="range"?"周期、最大値、最小値を求めなさい。":
    (reflect?"":range?"周期、最大値、最小値を求め、":"周期を求め、")+domain+" のグラフを五つの基準点とともにかきなさい。");
  const hint=reflect?m`同じ $x$ で、$y=${source}$ の高さはどう変わりますか。`:
    short?m`$x$ が $T$ 増えると、$${input}$ はどれだけ増えますか。`:
    b===1?m`式の係数は角と高さのどちらに掛かっていますか。`:
    "中の角が一周する間に、横にどれだけ進みますか。";
  const steps:Step[]=[];
  const drawing={kind:"wave",task:wave} as const;
  const power=b===.5?m`\frac{T}{2}`:b+"T";
  const times=m`周期 $${period}$`;
  const limits=m`最大値 $${hi}$、最小値 $${lo}$`;
  if(!reflect){
    if(b===1){
      steps.push({title:"一周の幅",text:m`変わるのは高さだけです。${name}が一周する横幅は変わらないので、${times} です。`});
    }else{
      steps.push({title:"一周の幅",text:m`$x$ が周期 $T$ だけ増えると、中の角 $${input}$ は一周します。`,
        tex:m`${power}=2\pi\quad\Rightarrow\quad T=${period}`,...(short?{drawing}:{})});
    }
    if(short)return {prompt,hint,steps,answer:times+"。"};
  }
  if(range){
    const shift=d===0?"すると":d>0?m`して $${d}$ を足すと`:m`して $${-d}$ を引くと`;
    steps.push({title:"高さの範囲",text:m`${name}の値は $-1$ から $1$ まで。両端を $${a}$ 倍${shift}、${limits} です。`,
      tex:m`${lo}\le ${expr}\le ${hi}`,...(ask==="range"?{drawing}:{})});
  }
  const points=landmarks.map(p=>m`$(${p.x},${p.end})$`).join("、");
  const heights=landmarks.map(p=>p.end).join(",");
  if(ask!=="range"){
    const title=reflect?"高さの符号を変える":"四分の一周ずつ進む";
    const spacing=landmarks[1].x;
    const text=reflect?m`$y=${source}$ の各点で $x$ は同じまま、縦の符号だけを変えます。`:
      b===1?m`$x$ が $${spacing}$ ずつ増えると、${name}は $${landmarks.map(v=>v.start).join(",")}$ と変わります。`:
      m`中の角が $\dfrac{\pi}{2}$ ずつ増えるように、$x$ を $${spacing}$ ずつ増やします。`;
    steps.push({title,text,tex:m`y:\quad ${heights}`,drawing});
  }
  const prefix=reflect?"":times+(range?"、"+limits:"")+"。";
  return {prompt,hint,steps,answer:prefix+(ask==="range"?"":points+" を通る波形。")};
}
export function waveQuestion({wave,...meta}:Question):Exercise{
  const {hint,...fields}=transform(wave);
  return {...meta,...fields,hints:[hint],answerInSteps:true,kind:"paper"};
}
export function waveReview(task:Wave):ReviewAlternate{
  return {...transform(task),kind:"paper"};
}
export function waveSample({wave,...meta}:Sample):Example{
  const {prompt,steps}=transform(wave);
  return {...meta,prompt,steps};
}

export function shiftReview(shift:Shift){
  const {direction,size,input,output,value,other,argument}=sineTranslation(shift);
  return {
    kind:"paper" as const,
    prompt:m`$y=\sin\left(${input}\right)$ は $y=\sin x$ を左右のどちらへどれだけ動かしたグラフですか。最も短い移動で答え、周期と $x=0$ での値も求めなさい。`,
    hint:m`移動前の角を $u$ とし、移動後に中の角が $u$ になる $x$ を求めます。`,
    steps:[
      {title:"同じ高さの点を追う",text:m`中の角が $u$ なら高さは $\sin u$ のまま。どの点も${direction}へ $${size}$ 移ります。`,
        tex:m`{${input}=u}\Rightarrow{x=${output}}`,
        drawing:{kind:"shift" as const,task:shift}},
      {title:"周期と縦軸との交点",text:m`点の間隔が変わらないので周期は $2\pi$。逆向きの最短距離は $2\pi-${size}=${other}$。$x=0$ では中の角が $${argument}$ です。`,
        tex:m`\sin\left(${argument}\right)=${value}`},
    ],
    answer:m`${direction}へ $${size}$。周期 $2\pi$、$x=0$ で $${value}$。`,
  };
}
export function shiftQuestion({shift,...meta}:Omit<Question,"wave">&{shift:Shift}):Exercise{
  const {hint,...fields}=shiftReview(shift);
  return {...meta,...fields,hints:[hint],answerInSteps:true};
}
