export type Bag={red:number;blue:number};
export type Ball="red"|"blue";
export type TreeTask=Bag&{mode:"red"|"mixed"|"mixed-out"};
export type ReplacementTask=Bag&{mode:"return"|"keep-out"};
export type DrawTask=TreeTask|ReplacementTask;

export const drawColours=["red","blue"] as const;
export function afterDraw(bag:Bag,first:Ball,replace:boolean) {
  const red=bag.red-Number(!replace&&first==="red");
  const blue=bag.blue-Number(!replace&&first==="blue");
  return {red,blue,total:red+blue};
}

// Count ordered physical pairs, then group the mutually exclusive routes.
// The second denominator and the two colour counts come from the same bag.
export function drawPaths(task:DrawTask) {
  if(!drawColours.every(colour=>Number.isSafeInteger(task[colour])&&task[colour]>0))
    throw Error("Each colour needs a positive integer count");
  const replace=task.mode!=="keep-out"&&task.mode!=="mixed-out";
  const mixed=task.mode==="mixed"||task.mode==="mixed-out";
  const total=task.red+task.blue;
  const branches=drawColours.map(first=>{
    const remaining=afterDraw(task,first,replace);
    const leaves=drawColours.map(second=>({
      second,selected:mixed?first!==second:first==="red"&&second==="red",
      ways:task[first]*remaining[second],
    }));
    return {first,remaining,leaves};
  });
  const selected=branches.flatMap(b=>b.leaves.filter(l=>l.selected));
  const numerator=selected.reduce((n,leaf)=>n+leaf.ways,0);
  return {replace,mixed,total,branches,selected,numerator,denominator:total*branches[0].remaining.total};
}

// Retain unreduced counts on a branch. Both denominators can have
// multiple digits, so do not concatenate ungrouped TeX arguments.
export function drawFraction(numerator:number,denominator:number,style:"dfrac"|"frac"="dfrac"){
  const arg=(n:number)=>n<10?String(n):"{"+n+"}";
  return "\\"+style+arg(numerator)+arg(denominator);
}

// The first tree is deliberately different from the worked example.
// The comparison in each picture keeps its own starting bag unchanged.
export const firstTree={red:1,blue:3,mode:"mixed"} as const;
export const firstBlueBag={red:2,blue:2};
export const initialBag={red:3,blue:2};
export const bagBalls=drawColours.flatMap(colour=>
  Array.from({length:initialBag[colour]},(_,i)=>(colour==="red"?"R_":"B_")+(i+1)));

export function contentsAfterRed(stage:number) {
  return afterDraw(initialBag,"red",stage!==1);
}

export function redDrawProbability(stage:number) {
  const {red,total} = contentsAfterRed(stage);
  const draw = stage===0 ? "最初" : "次";
  return String.raw`\text{${draw}に赤を引く確率}=${drawFraction(red,total,"frac")}`;
}
