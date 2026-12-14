// A whole median determines both segments. Compare in units of half a
// whole to keep every key integral, even when AG is an odd integer.
export function medianLengths(keys,text){
  for(const [,line] of text.matchAll(/\$([^$]+)\$/g)){
    for(const term of line.split(/[,、]/)){
      const raw=term.replace(/\s/g,"");
      const match=/^(AD|AG|GD)=(?:[^=]+=)*(\d+)$/.exec(raw);
      if(match)keys.set("median:"+Number(match[2])*({AD:2,AG:3,GD:6})[match[1]],line);
    }
  }
}
export function relativeCuts(keys,steps){
  for(const step of steps){
    const t=step.drawing?.task;
    if(step.drawing?.kind!=="crossing"||t?.method!=="fixed")continue;
    // A translation alone can leave exactly the same subtraction,
    // even though the remaining unknown has a different center.
    const delta=t.at-t.center[t.axis==="x"?0:1];
    keys.set(`fixed-cut:${t.square}:${delta**2}`,`${t.square}-${delta**2}=${t.square-delta**2}`);
  }
}

// Keep repeated values (including n = variance) and their order. A
// collection of single numbers taken from different steps is not a task.
export function givenExpressions(text,normalize){
  const out=[];
  for(const [,formula] of text.matchAll(/\$([^$]+)\$/g)){
    const key=normalize(formula.replace(/\\(?:text)?color\{[^}]+\}/g,"")
      .replace(/\\(?:left|right)(?![a-zA-Z])/g,"").replace(/\\[,;!]/g,""));
    // A function definition can be the main given even when it contains
    // no number. Otherwise sqrt(x) at the endpoint x=0 can match the
    // right branch condition and evaluation point of a different function.
    if(/\d/.test(key)||/^[a-zA-Z]\([a-zA-Z]\)=/.test(key))out.push([key,formula]);
  }
  return out;
}

export function sharedGivens(previous,request){
  if(!request.length||previous.length<request.length)return false;
  const tokens=request.map(([key])=>key).join(" ");
  if((tokens.match(/\d+/g)?.length??0)<2&&!/\\(?:sum|int|log|sqrt|sin|cos|tan|lim)|[a-zA-Z]\^/.test(tokens))
    return false;
  // Do not infer a connection just because 1 and 2 both occurred in
  // another, longer problem. For formulas allow a contiguous excerpt.
  if(request.every(([key])=>/^[+-]?\d+(?:\.\d+)?$/.test(key))&&previous.length!==request.length)
    return false;
  return previous.some((_,i)=>request.every(([key],j)=>key===previous[i+j]?.[0]));
}
