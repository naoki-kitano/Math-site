import {lineGap,type LineGap} from "../lib/line-gap";
import type {Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";

type Given=LineGap&{form?:"vertical"|"intercept"};
export type LineGapQuestion=Pick<Exercise,"id"|"lesson"|"family"|"stage"|"repair">&{gap:Given};
const m=String.raw;
const add=(n:number)=>n?(n>0?"+":"")+n:"";
const term=(n:number)=>n===1?"":n===-1?"-":String(n);
const factor=(n:number)=>n<0?"("+n+")":String(n);
function work(task:Given,guided:boolean){
  const {a,b,c,point:[x,y],form}=task;
  if(a<=0||form==="vertical"&&(a!==1||b!==0)||form==="intercept"&&b!==-1||!form&&!b)
    throw Error("Check coefficients and the stated line");
  const {numerator,denominator,answer,residual}=lineGap(task);
  const linear=term(a)+"x";
  const standard=linear+(b?(b>0?"+":"")+term(b)+"y":"")+add(c)+"=0";
  const line=form==="intercept"?"y="+linear+add(c):form==="vertical"?"x="+(-c):standard;
  const prompt=m`点 $P(${x},${y})$ と直線 $${line}$ の距離は？`+(guided?"　途中式も書きなさい。":"");
  const steps:Step[]=[];
  let hint="点の座標を使う部分と、直線の係数だけで決まる部分を分けます。";
  if(form==="vertical"){
    hint="垂線の足で、点と同じになる座標はどちらですか。";
    const workingTex=m`d=|${x}-${factor(-c)}|`;
    steps.push({
      title:"横の差で測る",
      text:m`縦線への垂線は横向きなので、垂線の足は $H(${-c},${y})$ です。`,
      tex:workingTex+"="+answer,drawing:{kind:"foot",task,workingTex}
    });
  }else{
    if(form==="intercept"){
      hint="右辺を $0$ にすると、どの係数に負号が付きますか。";
      steps.push({title:"係数を読む",text:m`両辺から $y$ を引いて、左辺に項を集めます。`,tex:standard});
    }
    if(guided)steps.push({
      title:"",text:m`直線上で垂線の足 $H$ と異なる点 $Q$ へ結ぶと、$PQ$ は斜辺です。`,
      tex:"PQ^2=PH^2+HQ^2>PH^2",drawing:{kind:"foot",task,workingTex:"PQ^2=PH^2+HQ^2"}
    });
    const value=term(a)+(a===1?"":m`\cdot`)+factor(x)+(b>0?"+":"")+term(b)+(Math.abs(b)===1?"":m`\cdot`)+factor(y)+add(c);
    if(!numerator){
      steps.push({
        title:"直線上か調べる",text:"点の座標が直線の式を満たすので、距離は $0$ です。",
        tex:value+"=0"
      });
    }else{
      const rule=m`\dfrac{${numerator}}{${denominator}}`;
      const result=answer.replace("\\frac","\\dfrac");
      steps.push({
        title:"直線の式に代入する",
        text:residual<0?"左辺の値が負でも、距離に使うのはその絶対値です。":"直線上では左辺が $0$ なので、代入した値の絶対値が差の大きさです。",
        tex:m`|${value}|=${residual<0?"|"+residual+"|=":""}${numerator}`
      },{
        title:"垂直な方向の長さに直す",
        text:"垂直に $1$ 進んだときの、左辺の変化の大きさで割ります。",
        tex:m`\begin{gathered}\sqrt{${a}^2+${factor(b)}^2}=${denominator}\\d=${rule}${result===rule?"":"="+result}\end{gathered}`
      });
    }
  }
  return {prompt,hint,steps,answer:"$"+answer+"$。"};
}
export function lineGapQuestion({gap,...entry}:LineGapQuestion):Exercise{
  const {hint,...body}=work(gap,entry.stage==="guided");
  return {...entry,...body,hints:[hint],kind:"paper",answerInSteps:true};
}
export function lineGapReview(task:Given):ReviewAlternate{
  return {...work(task,false),kind:"paper"};
}
