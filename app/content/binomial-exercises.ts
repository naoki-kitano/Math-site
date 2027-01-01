import {choose as combination} from "./matha-counting-authoring";
import type {Example,Step} from "./lessons";
import {chooseFactors,type BinomialChoice} from "../lib/binomial-choice";

const m=String.raw;
type Goal="term"|"coefficient";

export function binomialItem(n:number,scale:number,constant:number,power:number,goal:Goal="coefficient"){
  const task:BinomialChoice={n,scale,constant,power};
  const {r,xFactor,xPower,binomial,choose,single,count,one,total,term}=chooseFactors(task);
  const coefficient=goal==="coefficient";
  const prompt=m`$${binomial}$ を展開したときの $${xPower}$ の${coefficient?"係数":"項"}を求めなさい。`;
  const hint=power===1?m`$x$ が一つだけ残るように、各括弧から何を選びますか。`:
    m`$${xPower}$ を作るには、$${xFactor}$ を何個選びますか。`;
  const calc=one===1?m`${choose}=${count}`:
    m`${choose}\cdot ${one<0?`(${one})`:one}=${total}`;
  const product=one<0?`(${single})`:single;
  const steps:Step[]=[{
    title:"同じ積になる選び方",
    text:m`$${xFactor}$ を $${power}$ 個、$${constant}$ を $${r}$ 個選びます。各枠は一つの括弧です。`,
    drawing:{kind:"binomial",task},
  },{
    title:coefficient?"係数を求める":"項を求める",
    text:coefficient
      ?m`$${constant}$ の位置は $${count}$ 通り。一通りの積 $${single}$ の係数 $${one}$ を $${count}$ 倍します。`
      :m`$${constant}$ を取る場所は $${choose}=${count}$ 通り。積 $${single}$ を $${count}$ 個分足します。`,
    tex:coefficient?calc:m`${count}\cdot ${product}=${term}`,
  }];
  return {
    prompt,steps,hints:[hint],answerInSteps:true,
    // If every product contributes one, the count is the entire answer.
    ...(coefficient&&one===1&&{reserveDuringRepair:[...new Set([r,power])].map(k=>combination(n,k).prompt)}),
    ...coefficient?{kind:"number" as const,correct:total,answer:m`$${total}$`}:{kind:"paper" as const,answer:m`$${term}$`},
  };
}

export function binomialExample(title:string,...args:Parameters<typeof binomialItem>):Example{
  const {prompt,steps}=binomialItem(...args);
  return {title,prompt,steps};
}
