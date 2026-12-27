import { exerciseById, exercises, pairedReviews, type Exercise } from "../content/lessons";
import { reviewDecision } from "../content/review-decisions";
import { reviewPromptKey, sameReviewSkill } from "../content/foundation-links";
import {legacyReviewGroups,preferredReviewIds} from "../content/review-family-refinement";
import { legacyReviewFormats } from "../content/legacy-review-formats";
import { STORAGE_KEY } from "./progress-key";
export { STORAGE_KEY };
export type Outcome = "independent" | "assisted" | "seen" | "retry";
export type Attempt = { id:string; exerciseId:string; at:number; outcome:Outcome; method:"auto"|"self"; reviewOf?:string };
// Create an attempt only in response to a learner action. A hint and its
// eventual answer share one ID, even when the exercise is a review variant.
export function makeAttempt(exercise:Exercise,outcome:Outcome,options:{id?:string;reviewOf?:string}={}):Attempt{
  const reviewOf=options.reviewOf??exercise.pairedReviewOf;
  return {id:options.id??crypto.randomUUID(),exerciseId:exercise.id,at:Date.now(),outcome,
    method:exercise.kind==="paper"?"self":"auto",...(reviewOf?{reviewOf}:{})};
}
export const DAY = 86400000;
export const MAX_ATTEMPTS = 20000;
// Allow the original indented v1 export at the record limit, including two long IDs per row.
export const MAX_BACKUP_BYTES = 10_000_000;
export function validAttempt(a: unknown): a is Attempt {
  if (!a || typeof a !== "object") return false;
  const x = a as Attempt;
  if(typeof x.exerciseId!=="string"||!Object.hasOwn(exerciseById,x.exerciseId))return false;
  const requiredSource=exerciseById[x.exerciseId].pairedReviewOf;
  if(requiredSource&&x.reviewOf!==requiredSource)return false;
  if(x.reviewOf!==undefined){
    if(typeof x.reviewOf!=="string"||!Object.hasOwn(exerciseById,x.reviewOf))return false;
    const source=exerciseById[x.exerciseId],target=exerciseById[x.reviewOf];
    if(target.pairedReviewOf)return false;
    const legacy=legacyReviewGroups.has(source.id)&&legacyReviewGroups.get(source.id)===legacyReviewGroups.get(target.id);
    if(source.lesson!==target.lesson||source.family!==target.family&&!legacy)return false;
    // The old review picker could write these exact pairs. Their method
    // must still match the exercise actually answered. sameReviewSkill
    // excludes them from both new reviews and independent credit.
    if(source.kind!==target.kind&&!legacyReviewFormats.get(target.id)?.includes(source.id))return false;
  }
  return typeof x.id==="string" && x.id.length>0 && x.id.length<100 && Number.isFinite(x.at) && x.at>0 && x.at<=Date.now()+DAY
    && ["independent","assisted","seen","retry"].includes(x.outcome) && ["auto","self"].includes(x.method)
    && x.method===(exerciseById[x.exerciseId].kind==="paper"?"self":"auto");
}
export function parseBackup(raw:string):Attempt[] {
  const value=JSON.parse(raw);
  if(value?.version!==1 || !Array.isArray(value.attempts) || value.attempts.length>MAX_ATTEMPTS || !value.attempts.every(validAttempt)) throw new Error("invalid backup");
  return mergeAttempts([],value.attempts);
}
export function mergeAttempts(a:Attempt[],b:Attempt[]) {
  // A preview and its final judgment share an ID. Stale tab/storage copies
  // must not replace the final judgment with the earlier preview.
  const records=new Map<string,Attempt>();
  const rank:Record<Outcome,number>={seen:0,retry:1,assisted:2,independent:3};
  for(const item of [...a,...b]){
    const old=records.get(item.id);
    if(!old||item.at>old.at||(item.at===old.at&&rank[item.outcome]>rank[old.outcome]))records.set(item.id,item);
  }
  const merged=[...records.values()];
  if(merged.length>MAX_ATTEMPTS)throw new RangeError("記録の保存上限に達しました。今ある記録を先に書き出してください。記録は削除していません。");
  return merged.sort((x,y)=>x.at-y.at||x.id.localeCompare(y.id));
}
const chronological=(a:Attempt,b:Attempt)=>a.at-b.at||a.id.localeCompare(b.id);
export function historyFor(id:string, attempts:Attempt[]) {
  return attempts.filter(a=>(a.reviewOf??a.exerciseId)===id).sort(chronological);
}
export function stateFor(id:string,attempts:Attempt[],now=Date.now()) {
  return stateFromHistory(historyFor(id,attempts),now);
}
function stateFromHistory(ordered:Attempt[],now:number) {
  // Preserve old records, but a legacy alternate from a different refined
  // decision is not evidence of independent success on this decision.
  const history=ordered.map(a=>a.reviewOf&&!sameReviewSkill(exerciseById[a.reviewOf],exerciseById[a.exerciseId])?{...a,outcome:"seen" as const}:a), last=history.at(-1);
  if(!last)return {label:"未回答",due:false,dueAt:0,needsHelp:false,retained:false};
  const breakAt=history.findLastIndex(a=>a.outcome!=="independent");
  const wins=history.slice(breakAt+1).filter(a=>a.outcome==="independent");
  const retained=new Set(wins.map(a=>a.exerciseId)).size>=2 && wins.length>=2 && wins.at(-1)!.at-wins[0].at>=DAY;
  const needsHelp=last.outcome!=="independent";
  const dueAt=needsHelp?last.at:last.at+DAY*(retained?7:wins.length>=2?3:1);
  return {label:needsHelp?"もう一度":retained?"日を空けて確認":"自力でできた",due:dueAt<=now,dueAt,needsHelp,retained};
}
export function attemptedExercises(attempts:Attempt[]) {
  const ids=new Set(attempts.map(a=>a.reviewOf??a.exerciseId));
  return exercises.filter(e=>ids.has(e.id));
}
// Group once for the whole record screen. Re-scanning the full history
// inside the due-date comparator makes a long-lived device progressively slower.
export function reviewRecords(attempts:Attempt[],filter:"all"|"due"|"missed",now=Date.now()) {
  if(!attempts.length)return [];
  const groups=new Map<string,Attempt[]>();
  for(const attempt of attempts){
    const id=attempt.reviewOf??attempt.exerciseId;
    const list=groups.get(id);
    if(list)list.push(attempt);
    else groups.set(id,[attempt]);
  }
  // Preserve curriculum order for tied due dates and the unfiltered list.
  const records=exercises.flatMap(exercise=>{
    const history=groups.get(exercise.id);
    if(!history)return [];
    history.sort(chronological);
    const state=stateFromHistory(history,now);
    if(filter==="due"&&!state.due||filter==="missed"&&!state.needsHelp)return [];
    return [{exercise,state,last:history[history.length-1]}];
  });
  return filter==="due"?records.sort((a,b)=>a.state.dueAt-b.state.dueAt):records;
}
export function dueExercises(attempts:Attempt[],now=Date.now()) {
  return reviewRecords(attempts,"due",now).map(r=>r.exercise);
}
// Authored banks also use family neighbours when checking total coverage.
// A learner's review additionally requires the same operation and answer mode.
const sameLesson = new Map<string,typeof exercises>();
for(const exercise of exercises){
  const entries=sameLesson.get(exercise.lesson);
  if(entries)entries.push(exercise);
  else sameLesson.set(exercise.lesson,[exercise]);
}
function familyCandidates(id:string, last:Attempt|undefined, review:boolean):Exercise[] {
  const source=exerciseById[id];
  if(!source||source.pairedReviewOf)return [];
  const paired=review&&pairedReviews.get(id);
  if(paired)return sameReviewSkill(source,paired)?[paired]:[];
  const family=(sameLesson.get(source.lesson)??[]).filter(e=>e.id!==id&&e.family===source.family);
  const compatible=family.filter(e=>(e.stage==="review"||e.stage==="practice")&&(!review||sameReviewSkill(source,e)));
  // A guided exercise can be tried without the worked example on a later
  // day, only where both questions explicitly test the same decision.
  if(review&&!compatible.length&&reviewDecision(id)){
    return family.filter(e=>e.stage==="guided"&&sameReviewSkill(source,e));
  }
  const preferred=compatible.filter(e=>preferredReviewIds.has(e.id));
  const candidates=preferred.length?preferred:compatible;
  const priority=(q:Exercise)=>q.id===last?.exerciseId?2:q.stage==="review"?0:1;
  return candidates.sort((a,b)=>priority(a)-priority(b));
}
export function alternateFor(id:string, attempts:Attempt[] = []){
  return familyCandidates(id,historyFor(id,attempts).at(-1),false).at(0);
}

// The review list, session builder and content audit use the same pool.
export function reviewCandidatesFor(id:string,last?:Attempt){
  return familyCandidates(id,last,true);
}
export function reviewAlternateFor(id:string, attempts:Attempt[] = []){
  return reviewCandidatesFor(id,historyFor(id,attempts).at(-1)).at(0);
}

// Several due records can point to the very same review question. Reserve a
// distinct statement for each of the first five tasks. A learner who needed
// help gets their original question back. Reassign an earlier slot only if
// that is necessary to fit another question, never to award two credits.
type ReviewRow = { exercise:Exercise; last:Attempt };
export function reviewBatch(rows:readonly ReviewRow[]) {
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
  for(const [i,{exercise,last}] of rows.entries()){
    const alternates=last.outcome==="independent"&&last.exerciseId===exercise.id
      ?reviewCandidatesFor(exercise.id,last):[];
    const options=[...alternates,exercise];
    // Use a free option first to keep the earliest record's preferred review.
    const cost=(q:Exercise)=>Number(assigned.has(reviewPromptKey(q)));
    choices.push(options.sort((a,b)=>cost(a)-cost(b)));
    place(i,new Set());
    if(selected.size===5)break;
  }
  return [...selected.entries()].map(([i,exercise])=>{
    const id=rows[i].exercise.id;
    return exercise.id===id?{exercise}:{exercise,reviewOf:id};
  });
}

export function matchesNumber(input:string, expected:number) {
  const normalized=input.normalize("NFKC").replace(/−/g,"-").trim();
  return /^[+-]?\d+(?:\.\d+)?$/.test(normalized) && Number(normalized)===expected;
}

export function backupJSON(attempts:Attempt[]){return JSON.stringify({version:1,attempts});}
export function downloadBackup(attempts:Attempt[]){
  const url=URL.createObjectURL(new Blob([backupJSON(attempts)],{type:"application/json"}));
  const link=document.createElement("a");link.href=url;link.download="mathcanvas-record.json";link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export function persistAttempts(current:Attempt[],incoming:Attempt[],storage:()=>Pick<Storage,"getItem"|"setItem">){
  const failure="このブラウザに記録を保存できません。別のページへ移動したり画面を閉じたりする前に、下のボタンから書き出してください。";
  let merged:Attempt[];
  try{merged=mergeAttempts(current,incoming);}catch(e){return {attempts:current,saved:false,error:e instanceof Error?e.message:"記録を追加できませんでした。"};}
  try{
    const raw=storage().getItem(STORAGE_KEY);
    if(raw!==null)merged=mergeAttempts(merged,parseBackup(raw));
  }catch(e){
    return e instanceof RangeError?{attempts:current,saved:false,error:e.message}:{attempts:merged,saved:false,error:failure};
  }
  try{storage().setItem(STORAGE_KEY,backupJSON(merged));return {attempts:merged,saved:true,error:""};}
  catch{return {attempts:merged,saved:false,error:failure};}
}
