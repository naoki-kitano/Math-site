// Reproducible computer simulation, not observed student data and not an exact probability table.
export function simulateFairCoins(seed=20260922,trials=10000){
 let state=seed>>>0;const counts=Array<number>(11).fill(0);
 for(let i=0;i<trials;i++){let heads=0;for(let j=0;j<10;j++){state=(Math.imul(state,1664525)+1013904223)>>>0;if(state<2147483648)heads++;}counts[heads]++;}
 return counts;
}
export const coinSimulation={seed:20260922,trials:10000,tosses:10,counts:simulateFairCoins()};
