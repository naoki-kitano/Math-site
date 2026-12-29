import type { Exercise } from "../content/lessons";
import { directory } from "./directory";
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
  if(!directory.accepts(x.exerciseId,x.method,x.reviewOf))return false;
  return typeof x.id==="string" && x.id.length>0 && x.id.length<100 && Number.isFinite(x.at) && x.at>0 && x.at<=Date.now()+DAY
    && ["independent","assisted","seen","retry"].includes(x.outcome);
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
  const history=ordered.map(a=>a.reviewOf&&!directory.sameSkill(a.reviewOf,a.exerciseId)?{...a,outcome:"seen" as const}:a), last=history.at(-1);
  if(!last)return {label:"未回答",due:false,dueAt:0,needsHelp:false,retained:false};
  const breakAt=history.findLastIndex(a=>a.outcome!=="independent");
  const wins=history.slice(breakAt+1).filter(a=>a.outcome==="independent");
  const retained=new Set(wins.map(a=>a.exerciseId)).size>=2 && wins.length>=2 && wins.at(-1)!.at-wins[0].at>=DAY;
  const needsHelp=last.outcome!=="independent";
  const dueAt=needsHelp?last.at:last.at+DAY*(retained?7:wins.length>=2?3:1);
  return {label:needsHelp?"もう一度":retained?"日を空けて確認":"自力でできた",due:dueAt<=now,dueAt,needsHelp,retained};
}
// Group once for the whole record screen. Re-scanning the full history
// inside the due-date comparator makes a long-lived device progressively slower.
export function recordSummaries(attempts:Attempt[],filter:"all"|"due"|"missed",now=Date.now()) {
  if(!attempts.length)return [];
  const groups=new Map<string,Attempt[]>();
  for(const attempt of attempts){
    const id=attempt.reviewOf??attempt.exerciseId;
    const list=groups.get(id);
    if(list)list.push(attempt);
    else groups.set(id,[attempt]);
  }
  // Preserve curriculum order for tied due dates and the unfiltered list.
  const records=Array.from(groups).flatMap(([id,history])=>{
    const exercise=directory.question(id);
    if(!exercise||exercise.pairedReviewOf)return [];
    history.sort(chronological);
    const state=stateFromHistory(history,now);
    if(filter==="due"&&!state.due||filter==="missed"&&!state.needsHelp)return [];
    return [{exercise,state,last:history[history.length-1]}];
  });
  return records.sort((a,b)=>
    (filter==="due"?a.state.dueAt-b.state.dueAt:0) ||
    directory.order(a.exercise.id)!-directory.order(b.exercise.id)!);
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
