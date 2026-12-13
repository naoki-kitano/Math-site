import {chapterReview} from "./chapter-review";
import { intermediateReview } from "./intermediate-review";
import {algebraReview} from "./algebra-review";
import type { Exercise, Step } from "./lessons";
import { warmupAlternatesM2 } from "./warmup-alternates-m2";
import { warmupAlternatesM3 } from "./warmup-alternates-m3";
import { practiceAlternates } from "./practice-alternates";
import { practiceAlternatesM2 } from "./practice-alternates-m2";
import { practiceAlternatesM3 } from "./practice-alternates-m3";

export type ReviewAlternate = {
  reserveDuringRepair?: string[];
  prompt: string;
  hint: string;
  answer: string;
} & ({title:string;reason:string;first?:Step}|{steps:Step[]}) & (
  | { kind: "paper" }
  | { kind: "number"; correct: number }
  | { kind: "choice"; options: string[]; correct: number }
);

// Keep every step from a shared exercise model, including tables and drawings.
function withSteps(entry:ReviewAlternate){
  if("steps" in entry)return entry;
  const {title,reason,first,...question}=entry;
  const last={title,text:reason};
  return {...question,steps:first?[first,last]:[last]};
}

// A dedicated review tests one particular decision. It has its own statement,
// answer and record, but never enters a lesson or a chapter practice queue.
export function makeReviewBanks(exercises: readonly Exercise[]) {
  const byId = new Map(exercises.map(q => [q.id, q]));
  const pairs = new Map<string, Exercise>();
  const warmups = new Map<string, Exercise>();
  function add(group: Record<string,ReviewAlternate>, warmup = false) {
    for (const [pairedReviewOf, entry] of Object.entries(group)) {
      const source = byId.get(pairedReviewOf);
      const id = "review-" + pairedReviewOf;
      if (!source || (warmup && source.stage !== "ready") || entry.kind !== source.kind ||
          pairs.has(pairedReviewOf) || byId.has(id)) {
        throw Error("Invalid review pair " + pairedReviewOf);
      }
      const { hint, steps, ...question } = withSteps(entry);
      const review: Exercise = {
        id, pairedReviewOf, lesson: source.lesson, family: source.family, repair: source.repair,
        stage: "review", ...question, hints: [hint], steps,
        answerInSteps: true,
      };
      pairs.set(pairedReviewOf, review);
      if (warmup) warmups.set(pairedReviewOf, review);
    }
  }
  add(warmupAlternatesM2, true);
  add(warmupAlternatesM3, true);
  add(chapterReview.alternates);
  add(practiceAlternates);
  add(practiceAlternatesM2);
  add(algebraReview.alternates);
  add(practiceAlternatesM3);
  add(intermediateReview.alternates);
  return {
    pairedReviews: pairs as ReadonlyMap<string, Exercise>,
    warmupReviews: warmups as ReadonlyMap<string, Exercise>,
  };
}
