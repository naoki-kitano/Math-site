export type TermRule={step:number;constant:number};
export type IndexedRule=TermRule&{index:number};
export type SequenceStepsTask=
  | (IndexedRule&{mode:"index"|"locate"})
  | {mode:"gaps";first:number;step:number;index:number};

export const termAt=({step,constant}:TermRule,n:number)=>step*n+constant;

// Keep the sign and order of the given expression on substitution.
export function termExpression({step,constant}:TermRule,n?:number){
  const arg=n===undefined?"n":String(n);
  const term=Math.abs(step)===1?arg:String(Math.abs(step))+(n===undefined?"":"\\times")+arg;
  if(step===0)return String(constant);
  if(step<0)return (constant||"")+"-"+term;
  return term+(constant>0?"+":"")+(constant||"");
}

export function readBothWays(rule:IndexedRule){
  const {index,step,constant}=rule;
  const value=termAt(rule,index),other=(index-constant)/step;
  if(![step,constant,index,value,other].every(Number.isSafeInteger)||index<1||other<1||!step)
    throw Error("This comparison needs exactly one positive integer index for the given value");
  return {index,value,other,same:other===index};
}

export function compareNext(rule:IndexedRule){
  const {index}=rule;
  const here=termAt(rule,index),next=termAt(rule,index+1);
  return {index,here,next,added:here+1};
}

export function gapValues({first,index,step}:Extract<SequenceStepsTask,{mode:"gaps"}>){
  return Array.from({length:index},(_,i)=>first+step*i);
}
