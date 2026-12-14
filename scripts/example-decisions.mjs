import {createHash} from "node:crypto";

// A teacher's judgment applies to one question and the exact collection
// of earlier examples it was compared with. Another example can change
// the judgment even if the exercise itself was never edited.
export const exampleReference=({from,stage,source})=>[from,stage,source].join("/");

export function checkExampleDecisions(matches,retained,records,byId){
  const groups=Map.groupBy([...matches,...retained],q=>q.question);
  const rows=[];
  for(const [id,earlier] of groups){
    const first=earlier[0],exercise=byId.get(id);
    const references=[...new Set(earlier.map(exampleReference))].sort();
    const input=JSON.stringify([
      earlier.map(row=>JSON.stringify(row)).sort(),
      exercise.hints,exercise.steps,exercise.options,
    ]);
    const digest=createHash("sha256").update(input).digest("hex").slice(0,24);
    const previous=Object.hasOwn(records,id)?records[id]:undefined;
    const state=!previous?"new"
      :previous.watch?.some(ref=>!references.includes(ref))?"missing-reference"
      :previous.digest!==digest?"changed"
      :!previous.reason?.trim()||!previous.decision?.trim()?"missing-reason"
      :"reviewed";
    rows.push({
      question:id,lesson:first.lesson,subject:first.subject,group:first.group,
      prompt:first.prompt,answer:first.answer,references,digest,state,
      detected:earlier.some(row=>row.common.length),
      decision:state==="reviewed"?previous.decision:null,
      reason:state==="reviewed"?previous.reason:null,
    });
  }
  const removed=Object.keys(records).filter(id=>!groups.has(id));
  const pending=rows.filter(row=>row.state!=="reviewed").map(row=>row.question);
  return {rows,pending,removed};
}
