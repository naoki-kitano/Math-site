import {compareNext,termAt,termExpression,type IndexedRule} from "./sequence-steps";

const positions=[1,2,3,4];
export function indexTable(rule:IndexedRule){
  const {index,here,next,added}=compareNext(rule);
  if(!positions.includes(index+1)||index<1||![rule.step,rule.constant].every(Number.isSafeInteger))
    throw Error("Use an index and its successor inside the four displayed terms");
  return {
    index,here,next,added,formula:termExpression(rule),substitution:termExpression(rule,index),
    terms:positions.map(n=>({n,value:termAt(rule,n)})),
  };
}

export const indexDemo=indexTable({step:2,constant:-1,index:3});

export function differences(values:number[]){
  const gaps=values.slice(1).map((v,i)=>v-values[i]);
  return {values,gaps,operations:gaps.map(d=>(d>=0?"+":"")+d)};
}

// The first row has one common difference. The second uses the same
// subtraction between adjacent positions even though the difference varies.
export const arithmeticDemo=differences(positions.map(n=>termAt({step:2,constant:1},n)));
export const squareDemo=differences(positions.map(n=>n*n));

const ratio=-2,first=2;
export const ratioDemo={
  ratio,values:positions.map(n=>first*ratio**(n-1)),
  operations:positions.slice(1).map(()=>"\\times("+ratio+")"),
};
