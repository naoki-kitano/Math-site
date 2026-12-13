export type DifferenceWalk={first:number;offset:number;index:number};
export function walk({first,offset,index}:DifferenceWalk){
 const deltas=Array.from({length:index-1},(_,i)=>2*(i+1)+offset);
 const values=[first];
 for(const gap of deltas)values.push(values[values.length-1]+gap);
 const total=values[index-1];
 return {deltas,values,sum:total-first,total};
}
