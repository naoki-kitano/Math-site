import {compareNext,gapValues,readBothWays,termExpression,type IndexedRule} from "../lib/sequence-steps";
import {m,solved,type Q} from "./matha-authoring";

// Both readings start at the same number. In one it is n, in the other a_n.
export function compareNumberAndTerm(rule:IndexedRule):Q {
  const {index:n,value,other,same}=readBothWays(rule);
  const expr=termExpression(rule);
  const prompt=m`$a_n=${expr}$ です。第 $${n}$ 項と、値が $${n}$ の項は同じですか。番号と値を示して答えなさい。`;
  const hint=m`第 $${n}$ 項では、$n$ と $a_n$ のどちらが $${n}$ ですか。`;
  const answer=m`$a_{${n}}=${termExpression(rule,n)}=${value}$。値が $${n}$ なら $${expr}=${n}$ から $n=${other}$。`+
    (same?"同じ項です。":m`第 $${other}$ 項なので、別の項です。`);
  return {...solved(prompt,answer,hint,answer),steps:[
    {title:"",text:answer,drawing:{kind:"sequence-steps",task:{mode:"locate",...rule}}},
  ]};
}

export function indexedExamples(rule:IndexedRule){
  const {index:n,here,next,added}=compareNext(rule);
  const given=m`$a_n=${termExpression(rule)}$ のとき、`;
  return {
    read:{title:"番号から値を求める",prompt:given+m`$a_{${n}}$ は何番目の項で、値はいくつですか。`,steps:[
      {title:"",text:m`添字が $${n}$ なので第 $${n}$ 項です。$n$ に $${n}$ を入れます。`,tex:m`a_{${n}}=${termExpression(rule,n)}=${here}`},
    ]},
    next:{title:"何に 1 を足すか",prompt:given+m`$a_{${n}+1}$ と $a_{${n}}+1$ はどちらが大きいですか。`,steps:[
      {title:"",text:m`番号を進めると $a_{${n+1}}=${next}$。値に足すと $${here}+1=${added}$ です。`,
        tex:m`a_{${n}+1}${next<added?"<":next>added?">":"="}a_{${n}}+1`,
        drawing:{kind:"sequence-steps" as const,task:{mode:"index" as const,...rule}}},
    ]},
  };
}

export function gapExample(first:number,step:number,index:number){
  if(![first,step,index].every(Number.isSafeInteger)||index<2||index>5||step===0)
    throw Error("The gap illustration shows two to five distinct terms");
  const task={mode:"gaps" as const,first,step,index};
  const values=gapValues(task),move=step<0?"下がる":"上がる";
  const change=step<0?m`(${step})`:String(step);
  return {title:"何回"+move+"か",prompt:m`初項 $${first}$、公差 $${step}$ の等差数列の第 $${index}$ 項を求めなさい。`,steps:[
    {title:"",text:m`第 $1$ 項から第 $${index}$ 項までの間は $${index-1}$ 区間です。$${Math.abs(step)}$ ずつ $${index-1}$ 回${step<0?"下がり":"上がり"}ます。`,
      tex:m`a_{${index}}=${first}+${index-1}\times${change}=${values.at(-1)}`,
      drawing:{kind:"sequence-steps" as const,task}},
  ]};
}
