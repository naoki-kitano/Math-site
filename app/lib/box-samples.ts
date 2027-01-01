import {fraction} from "./exact-tex";

// Seven sorted records. Omitting the middle value from the two halves
// fixes the box and whiskers at ranks 1, 2, 4, 6 and 7. Change only a
// different rank, keeping its neighbours in order, including ties.
type Seven=[number,number,number,number,number,number,number];
export function changeWithinBox(records:Seven,index:2|4,replacement:number){
  const before=[...records];
  const after=before.map((value,i)=>i===index?replacement:value);
  const from=before[index],delta=replacement-from;
  if(before.length!==7||![2,4].includes(index)||!delta||[before,after].some(row=>
    row.some((n,i)=>!Number.isSafeInteger(n)||(i>0&&n<row[i-1]))
  ))throw Error("Expected one change preserving the seven ranks and the box");
  const five=[before[0],before[1],before[3],before[5],before[6]];
  function describe(values:number[]){
    const total=values.reduce((a,b)=>a+b,0);
    const raw=String.raw`\frac{${total}}{${values.length}}`;
    const mean=fraction(total,values.length);
    return {values,total,mean,formula:raw===mean?raw:raw+"="+mean};
  }
  const count=before.length;
  return {
    before:describe(before),after:describe(after),five,index,count,from,to:replacement,
    rank:index+1,change:Math.abs(delta),meanChange:fraction(Math.abs(delta),count),
    increases:delta>0,
  };
}

// The explanation changes the third value. The worked problem asks the
// learner to find a different change, in the opposite direction.
export const sameBox=changeWithinBox([0,1,2,3,4,5,6],2,1);
export const raiseMean=changeWithinBox([1,2,3,4,5,8,9],4,7);
if(!raiseMean.increases)throw Error("The new record must raise the mean");
