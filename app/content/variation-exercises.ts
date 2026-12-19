import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
import {polynomialTex,variation,type Cubic,type Variation,type VariationGoal} from "../lib/polynomial-variation";

const m=String.raw;
export type VariationQuestion=Pick<Exercise,"id"|"stage"|"repair"|"lesson">&{
  kind:"paper";family:VariationGoal;curve:Cubic;
};
const factor=(x:number)=>x===0?"x":`(x${x<0?"+":""}${-x})`;
const math=(t:string)=>"$"+t+"$";
const text=(title:string,body:string,tex?:string):Step=>({title,text:body,...(tex?{tex}:{})});

function derivative(curve:Cubic){
  const [a,b,c]=curve;
  const {kind,roots,leading}=variation(curve);
  const expanded=polynomialTex([0,3*a,2*b,c]);
  const multiplier=leading===1?"":leading===-1?"-":String(leading);
  const product=multiplier+roots.map(factor).join("")+(kind==="flat"?"^2":"");
  const formula="f'(x)="+expanded+(roots.length&&product!==expanded?"="+product:"");
  if(kind==="strict"){
    if(b!==0)throw Error("Complete the square before comparing a non-centred derivative");
    return text("二乗の項の符号を見る",
      m`$x^2\ge0$ なので、導関数は $0$ になりません。`,formula+(a>0?m`\ge${c}>0`:m`\le${c}<0`));
  }
  return text("水平な接線の位置",
    `導関数が $0$ になるのは $x=${roots.join(",")}$ です。`,formula);
}

function signReason(curve:Cubic){
  const {kind,leading,roots,signs}=variation(curve);
  const sign=(v:number)=>v===1?"正":"負";
  if(kind==="linear"){
    return `$${factor(roots[0])}$ は左で負、右で正。$${leading}$ を掛けると、左で${sign(signs[0])}、右で${sign(signs[1])}です。`;
  }
  if(kind==="flat"){
    return `$x\\ne${roots[0]}$ なら $${factor(roots[0])}^2>0$。$${leading}$ 倍した導関数は左右とも${sign(signs[0])}です。`;
  }
  if(kind==="strict")return `導関数は常に${sign(signs[0])}です。`;
  return `二つの一次因数は外側で同符号、間で異符号です。係数 $${leading}$ を掛けると、左から${signs.map(sign).join("、")}です。`;
}

function table({curve,goal}:Variation){
  const {roots,heights,signs}=variation(curve);
  const row=(fill:string[],values:number[])=>fill.map((entry,i)=>i?values[i-1]+"&"+entry:entry).join("&");
  const cols="c".repeat(2*roots.length+1);
  const values=goal==="graph-sketch"
    ?m`\\f(x)&${row(signs.map(n=>n>0?m`\nearrow`:m`\searrow`),heights)}`:"";
  return m`\begin{array}{c|${cols}}x&${row(signs.map(()=>m`\cdots`),roots)}\\\hline f'(x)&${row(signs.map(n=>n>0?"+":"-"),roots.map(()=>0))}${values}\end{array}`;
}

function monotone(curve:Cubic){
  const {kind,signs,roots}=variation(curve);
  const verb=signs[0]>0?"増加":"減少";
  if(kind==="strict"||kind==="flat")return `実数全体で${verb}します。`;
  const intervals=roots.length===1?[`x<${roots[0]}`,`x>${roots[0]}`]
    :[`x<${roots[0]}`,`${roots[0]}<x<${roots[1]}`,`x>${roots[1]}`];
  const when=(sign:number)=>intervals.filter((_,i)=>signs[i]===sign).map(math).join(" と ");
  return `${when(1)} で増加し、${when(-1)} で減少します。`;
}

function extremes(curve:Cubic){
  const {kind,roots,heights,signs}=variation(curve);
  if(kind==="flat"||kind==="strict")return "極値はありません。";
  return roots.map((r,i)=>`$x=${r}$ で${signs[i]>0?"極大":"極小"}値 $${heights[i]}$。`).join("")+
    (kind==="linear"?(signs[0]>0?"極小値":"極大値")+"はありません。":"");
}

function conclusion({curve,goal}:Variation){
  const {kind,roots,signs,heights}=variation(curve);
  const increases=signs[0]>0;
  if(goal==="monotonicity"){
    const answer=monotone(curve);
    if(kind==="flat"){
      const y=heights[0],h=roots[0],a=curve[0];
      const line=m`f(x)-f(${h})=${a===1?"":a===-1?"-":a}${factor(h)}^3`;
      return {answer:`$x=${h}$ でのみ導関数が $0$ になり、他では${increases?"正":"負"}です。${answer}`,
        last:text("水平になる点をまたぐとき",
          `$x=${h}$ の左では $f(x)${increases?"<":">"}${y}$、右では $f(x)${increases?">":"<"}${y}$。左右の${increases?"増加":"減少"}がつながるので、${answer}`,line)};
    }
    return {answer,last:text("導関数の符号と増減",kind==="strict"
      ?signReason(curve)+answer:"導関数が正なら増加、負なら減少します。"+answer)};
  }
  const changes=kind==="flat"?
    `$x=${roots[0]}$ の前後で${increases?"増加":"減少"}が続くので、極値はありません。`:extremes(curve);
  if(goal==="local-extrema"){
    const reason=kind==="flat"?"":"増加から減少で極大、減少から増加で極小です。";
    return {answer:changes,last:text(kind==="flat"?"前後の増減を比べる":"元の関数で高さを求める",reason+changes)};
  }
  const intercept=`縦軸との交点は $(0,${curve[3]})$。`;
  const ends=curve[0]>0?"左下から右上":"左上から右下";
  const extent=`最高次の項は $${polynomialTex([curve[0],0,0,0])}$。曲線は${ends}へ伸びます。`;
  return {answer:monotone(curve)+changes+intercept+extent,
    last:text("点を通り、増減に沿って結ぶ",changes+intercept+extent)};
}

function statement({curve,goal}:Variation){
  const {kind}=variation(curve),f=math("f(x)="+polynomialTex(curve));
  if(goal==="monotonicity"){
    return kind==="flat"||kind==="strict"
      ?f+" の導関数の符号を調べ、関数全体として増加するか減少するか答えなさい。"
      :f+" の増減を調べなさい。導関数が正または負になる開区間で答えなさい。";
  }
  if(goal==="local-extrema")return f+" の極値を調べなさい。極値があればそのときの $x$ を、なければ理由も答えなさい。";
  return f+" の増減表を作り、極値・縦軸との交点・両端の向きが分かる概形を描きなさい。";
}

function hints({curve,goal}:Variation){
  const {kind}=variation(curve);
  const first=kind==="linear"?"導関数は一次式です。どの点で符号が切り替わりますか。":
    kind==="turns"?"導関数を因数分解して、各因数の符号が切り替わる位置を探します。":
    "導関数に含まれる二乗の項に注目し、$0$ になる点があるか調べます。";
  if(goal==="graph-sketch")return [first,"増減表で傾きの向きを決め、元の式で各点の高さを求めます。"];
  if(goal==="local-extrema")return [first,"導関数が $0$ になる点をはさんで、増加と減少が切り替わりますか。"];
  if(kind==="strict")return [first,"二乗した値が最小のときも、定数項が残ります。"];
  if(kind==="flat")return [first,"二乗する前の式の符号が変わると、二乗した後の符号も変わりますか。"];
  return [first,"各因数の符号と、先頭の係数の符号を合わせて考えます。"];
}

function worked(task:Variation){
  const {curve}=task;
  const {answer,last}=conclusion(task);
  const steps=[derivative(curve)];
  if(variation(curve).roots.length){
    steps.push(text("区間ごとの符号",signReason(curve)+(task.goal==="graph-sketch"?"高さは元の関数に代入します。":""),table(task)));
  }
  steps.push({...last,drawing:{kind:"variation",task}});
  return {prompt:statement(task),answer,hints:hints(task),steps};
}

export function variationExample({variation:task,...meta}:Pick<Example,"title"|"id"|"guidedIds">&{variation:Variation}):Example{
  const {prompt,steps}=worked(task);
  return {...meta,prompt,steps};
}

export function variationExercise(source:VariationQuestion):Exercise{
  const {curve,...base}=source;
  return {...base,...worked({curve,goal:base.family}),answerInSteps:true};
}

// A separate question for each of the two decisions with only one original.
export function monotoneReview(curve:Cubic):ReviewAlternate{
  const work=worked({curve,goal:"monotonicity"});
  return {kind:"paper",prompt:work.prompt,hint:work.hints[0],steps:work.steps,answer:work.answer};
}
