const progress = (t:number) => Math.max(0,Math.min(1,t));
const mix = (from:number,to:number,t:number) => from+(to-from)*progress(t);

type SortLayout = {
  left:number;
  step:number;
  startY:number;
  endY:number;
  centerY:number;
  gap:number;
};

// Keep equal values in their original order. An item cannot travel in
// the same row as an earlier item that has to pass it. Separate rows
// before moving horizontally, and only then bring them back together.
export function sortingPositions(values:number[],time:number,layout:SortLayout) {
  const {left,step,startY,endY,centerY,gap}=layout;
  const lanes:number[]=[];
  const ordered=values.map((_,i)=>i).sort((a,b)=>values[a]-values[b]);
  for (const [i,value] of values.entries()) {
    let lane=0;
    for (let j=0;j<i;j++) if(values[j]>value) lane=Math.max(lane,lanes[j]+1);
    lanes.push(lane);
  }
  const middle=Math.max(0,...lanes)/2;
  return values.map((value,i)=>{
    const rank=ordered.indexOf(i);
    const row=centerY+(lanes[i]-middle)*gap;
    const x=left+step*mix(i,rank,(time-.2)/.6);
    const y=time<.2?mix(startY,row,time/.2):mix(row,endY,(time-.8)/.2);
    return {value,rank,x,y};
  });
}

// Start with observations sorted by duration. First assign a separate
// level to each observation in its class. Only widen the bars once
// the observations are aligned. Each person adds one equal-height tile.
export function durationTiles(time:number) {
  const values=[2,5,5,8,10,12,14,15,18,19,21,24];
  const counts=[0,0,0,0,0];
  return values.map((value,i)=>{
    const bin=Math.floor(value/5),level=counts[bin]++;
    return {
      value,bin,level,
      x:mix(39+21*i,55+50*bin,(time-.54)/.31),
      y:mix(30,109-22*level,(time-.06*level-.009*i)/.31),
      width:mix(18,49,(time-.85)/.15),
    };
  });
}
