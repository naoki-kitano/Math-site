// Authoring and full-bank audits. The learner's browser uses records.ts
// and loads only the lessons needed on the current page of the review.
import {exerciseById,exercises} from "../content/lessons";
import {firstAlternative,reviewCandidatesFor} from "../content/review-options";
import {chooseBatch,type ReviewRow} from "./review-batch";
import {
  historyFor, recordSummaries, STORAGE_KEY, DAY, MAX_ATTEMPTS, MAX_BACKUP_BYTES,
  backupJSON, downloadBackup, makeAttempt, matchesNumber, mergeAttempts, parseBackup,
  persistAttempts, stateFor, validAttempt, type Attempt, type Outcome,
} from "./records";
export {
  historyFor, STORAGE_KEY, DAY, MAX_ATTEMPTS, MAX_BACKUP_BYTES,
  backupJSON, downloadBackup, makeAttempt, matchesNumber, mergeAttempts, parseBackup,
  persistAttempts, stateFor, validAttempt, reviewCandidatesFor, type Attempt, type Outcome,
};

export function attemptedExercises(attempts:Attempt[]) {
  const ids=new Set(attempts.map(a=>a.reviewOf??a.exerciseId));
  return exercises.filter(e=>ids.has(e.id));
}
export function reviewRecords(attempts:Attempt[],filter:"all"|"due"|"missed",now=Date.now()) {
  return recordSummaries(attempts,filter,now).map(row=>({...row,exercise:exerciseById[row.exercise.id]}));
}
export function dueExercises(attempts:Attempt[],now=Date.now()) {
  return reviewRecords(attempts,"due",now).map(r=>r.exercise);
}
export function alternateFor(id:string,attempts:Attempt[]=[]){
  return firstAlternative(id,historyFor(id,attempts).at(-1));
}
export function reviewAlternateFor(id:string,attempts:Attempt[]=[]){
  if(attempts.length&&stateFor(id,attempts).revision)return;
  return reviewCandidatesFor(id,historyFor(id,attempts).at(-1)).at(0);
}
export function reviewBatch(rows:readonly ReviewRow[]){
  return chooseBatch(rows,reviewCandidatesFor);
}
