import type { Exercise } from "../content/lessons";

// A new ID or a change of option order is not a second problem.
export function reviewPromptKey(q:Exercise){
 const clean=(s:string)=>s.replace(/\\[dt]frac/g,"\\frac").replace(/\s+/g,"");
 return JSON.stringify([clean(q.sameCalculation??q.prompt),clean(q.tex??""),(q.options??[]).map(clean).sort()]);
}
