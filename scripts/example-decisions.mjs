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

// Use the same task sequence as LessonView. An operation can come after
// the first example. A later example can even reuse the guided result.
export function precedingGuided(lesson, path, entries, items) {
  const groups = new Map();
  for (const row of entries) {
    const key = row.stage === "example" || row.stage === "guided" ? row.stage + "/" + row.id
      : row.stage === "warmup" || row.stage === "operation" ? row.stage : "basics";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }
  const earlier = [];
  const add = key => earlier.push(...(groups.get(key) ?? []));
  const result = [];
  for (const {id} of path.tasks) {
    if (id.startsWith("example-")) {
      const i = Number(id.slice(8));
      add("example/" + (lesson.examples[i].id ?? String(i+1)));
    } else if (id.startsWith("guided-")) {
      const questions = id === "guided-all" ? items.filter(q => q.stage === "guided") : path.pairs[Number(id.slice(7))];
      for (const question of questions) {
        result.push({question, earlier:earlier.slice()});
        add("guided/" + question.id);
      }
    } else {
      add(id);
    }
  }
  return result;
}
