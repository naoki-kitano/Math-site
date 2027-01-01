// Reproducible computer simulation. These are counts, not exact probabilities.
const seed=20260922,trials=10000,tosses=10;
export function simulateFairCoins(start=seed,repetitions=trials){
  let state=start>>>0;
  const counts=Array<number>(tosses+1).fill(0);
  for(let i=0;i<repetitions;i++){
    let heads=0;
    for(let j=0;j<tosses;j++){
      state=(Math.imul(state,1664525)+1013904223)>>>0;
      if(state<2147483648)heads++;
    }
    counts[heads]++;
  }
  return counts;
}
export const coinSimulation={seed,trials,tosses,counts:simulateFairCoins()};

// Start at the observed outcome. The question decides which end to
// approach. A table can sort the same columns by number of heads.
export function countCoinTail(observed:number,side:"upper"|"lower",counts=coinSimulation.counts){
  if(!Number.isInteger(observed)||observed<0||observed>=counts.length
    ||counts.some(n=>!Number.isSafeInteger(n)||n<0))throw Error("Invalid coin observation");
  const total=counts.reduce((a,b)=>a+b,0);
  if(!total)throw Error("A coin experiment needs at least one trial");
  const bins=Array.from({length:side==="upper"?counts.length-observed:observed+1},
    (_,i)=>side==="upper"?observed+i:observed-i);
  const frequencies=bins.map(i=>counts[i]);
  const count=frequencies.reduce((a,b)=>a+b,0);
  return {observed,bins,frequencies,count,trials:total,percent:100*count/total};
}

export const upperCoinExample=countCoinTail(tosses-1,"upper");
export const lowerCoinExample=countCoinTail(2,"lower");
export const coinThreshold=5;

export function coinDecision({count,trials,percent}:ReturnType<typeof countCoinTail>){
  const rare=100*count<=coinThreshold*trials;
  return {
    comparison:String.raw`${percent}\%${rare?"\\le ":">"}${coinThreshold}\%`,
    conclusion:rare
      ?"割合は基準以下なので、仮定を疑う材料になります。偶然でも起こるため、仮定が誤りとは断定できません。"
      :"割合は基準を超えるので、仮定を疑うには至りません。公平だと証明されたわけでもありません。",
  };
}
