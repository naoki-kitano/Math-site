import type { Exercise } from "../content/lessons";
import type { Attempt, recordSummaries, stateFor } from "./records";
import { reviewPromptKey } from "./review-prompt";

export const reviewSize=5;

// Several due records can point to the very same review question. Reserve a
// distinct statement for each of the first five tasks. A learner who needed
// help gets their original question back. Reassign an earlier slot only if
// that is necessary to fit another question, never to award two credits.
export type ReviewRow = { exercise:Exercise; last:Attempt; state?:ReturnType<typeof stateFor> };
export function chooseBatch(rows:readonly ReviewRow[], optionsFor:(id:string)=>Exercise[]) {
  const choices:Exercise[][]=[];
  const assigned=new Map<string,number>();
  const selected=new Map<number,Exercise>();
  function place(index:number, visited:Set<string>):boolean {
    const options=choices[index];
    for(const exercise of options){
      const key=reviewPromptKey(exercise);
      if(visited.has(key))continue;
      visited.add(key);
      const other=assigned.get(key);
      if(other!==undefined&&!place(other,visited))continue;
      assigned.set(key,index);
      selected.set(index,exercise);
      return true;
    }
    return false;
  }
  for(const [i,{exercise,last,state}] of rows.entries()){
    const alternates=!state?.revision&&last.outcome==="independent"&&last.exerciseId===exercise.id
      ?optionsFor(exercise.id):[];
    const options=[...alternates,exercise];
    // Use a free option first to keep the earliest record's preferred review.
    const cost=(q:Exercise)=>Number(assigned.has(reviewPromptKey(q)));
    choices.push(options.sort((a,b)=>cost(a)-cost(b)));
    place(i,new Set());
    if(selected.size===reviewSize)break;
  }
  return [...selected.entries()].map(([i,exercise])=>{
    const id=rows[i].exercise.id;
    return exercise.id===id?{exercise}:{exercise,reviewOf:id};
  });
}

// Only offer a partial page when it gives exactly the same first batch as
// the complete page. Never jump over a missing row. Five loaded rows alone
// are insufficient when two of them would disclose the same calculation.
type AvailableQuestions={
  knownExercise:(id:string)=>Exercise|undefined;
  reviewOptions:(id:string)=>Exercise[];
};
export function reviewPage(summaries:ReturnType<typeof recordSummaries>,available?:AvailableQuestions){
  const rows=[];
  if(available)for(const row of summaries){
    const exercise=available.knownExercise(row.exercise.id);
    if(!exercise)break;
    rows.push({...row,exercise});
  }
  const batch=available?chooseBatch(rows,available.reviewOptions):[];
  if(rows.length<summaries.length&&batch.length<reviewSize)return {rows:[],batch:[]};
  return {rows,batch};
}
