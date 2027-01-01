type Group={part:number;total:number};
export type CompareShares={mode:"compare";unit:"students"|"balls";groups:[Group,Group]};
export type CountedGroup=Group&{mode:"class"|"red"};
export type ShareTask=CountedGroup|{mode:"complement"|"estimate"}|CompareShares;

export function compareShares({groups:[a,b]}:CompareShares){
  for(const {part,total} of [a,b]){
    if(!Number.isSafeInteger(total)||!Number.isSafeInteger(part)||total<=0||part<0||part>total)
      throw Error("The part must be a count inside a nonempty whole");
  }
  const difference=a.part*b.total-b.part*a.total;
  return difference===0?"equal":difference>0?"A":"B";
}

// Start with the same length per person or ball. At the end both wholes
// have length 1. At all times the marked and unmarked units scale together.
export function shareFrame(task:CompareShares,t:number){
  const largest=Math.max(...task.groups.map(g=>g.total));
  const u=Math.max(0,Math.min(1,(t-.22)/(.77-.22)));
  const stretch=u*u*(3-2*u);
  const rows=task.groups.map(({part,total},i)=>{
    const unit=(1-stretch)/largest+stretch/total;
    return {name:i?"B":"A",part,total,unit,whole:total*unit,marked:part*unit};
  });
  return {rows,aligned:stretch===1};
}
