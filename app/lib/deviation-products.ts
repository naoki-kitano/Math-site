export type Pair=[number,number];
export type Pairs=[Pair,Pair,Pair,Pair];

export function deviations(pairs:Pairs){
  const mean=(col:0|1)=>pairs.reduce((total,p)=>total+p[col],0)/pairs.length;
  const x=mean(0),y=mean(1);
  const rows=pairs.map(([u,v])=>({dx:u-x,dy:v-y,product:(u-x)*(v-y)}));
  const scale=52/Math.max(1,...rows.flatMap(r=>[Math.abs(r.dx),Math.abs(r.dy)]));
  return {x,y,scale,rows};
}
