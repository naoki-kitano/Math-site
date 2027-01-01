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

const sampleTimes = [2, 0, 8, 6];
const meanTime = sampleTimes.reduce((a,b)=>a+b,0)/sampleTimes.length;
const distances = sampleTimes.map(x=>Math.abs(x-meanTime));
export const standardSample = {
  records:sampleTimes, mean:meanTime, gaps:distances,
  area:distances.reduce((sum,n)=>sum+n*n,0)/distances.length,
};

// Move area between the four squares. Linear interpolation of the
// side lengths would change the total area in intermediate frames.
export function levelSquares(values:number[],t:number) {
  const meanArea=values.reduce((sum,n)=>sum+n*n,0)/values.length;
  return {meanArea,sides:values.map(n=>Math.sqrt(mix(n*n,meanArea,t)))};
}

// The three experiments are alternatives. Starting at the previous result
// would make a reflection look like a reflection of the translated sample.
export const affineRecords=[0,3,4,5];
const frameRules=[[1,0],[1,4],[-2,0],[0,6]] as const;
export function transformRecord(stage:number,t:number) {
  const [a,b]=frameRules[stage];
  const values=affineRecords.map(x=>mix(x,a*x+b,t));
  const mean=values.reduce((sum,x)=>sum+x,0)/values.length;
  return {values,mean};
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

// In both moves the sum increases by five. The middle value depends on
// whether the changing observation passes the other values.
export function movingRecord(time:number) {
  const high=progress(time), low=progress(time-1);
  const values=[1+5*low, 2, 3, 4, 5+5*high];
  const mean=values.reduce((a,b)=>a+b,0)/values.length;
  const median=[...values].sort((a,b)=>a-b)[2];
  const points=values.map((value,index)=>({
    value, lift:index===0?29*Math.sin(Math.PI*low):0,
  }));
  return {points,mean,median};
}

// Patches have a fixed area. Separate horizontally before lowering a stack
// to avoid occluding a smaller amount with a larger one while sharing.
export function shareIncrease(time:number) {
  const unit=6.5, baseline=136, width=37;
  const x=(column:number)=>44+59*column;
  const y=(height:number)=>baseline-unit*height;
  const shift=progress(time/.65), lower=progress((time-.65)/.35);
  const first=[
    {from:5,to:3,size:2,destination:1},
    {from:7,to:4,size:1,destination:3},
  ].map(({from,to,size,destination})=>({
    x:x(destination*shift), y:y(mix(from,to,lower)+size), height:size*unit,
  }));
  const across=progress((time-2)/.65), down=progress((time-2.65)/.35);
  const extra=[0,1,2,3].map(i=>({
    x:x(i*across),y:mix(y(8+3*i)-8,y(8),down),height:unit*3,
  }));
  return {unit,baseline,width,x,y,first,extra,reveal:progress(time-1)};
}
