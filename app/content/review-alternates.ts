import type { Exercise } from "./lessons";
import { warmupAlternatesM2 } from "./warmup-alternates-m2";
import { warmupAlternatesM3 } from "./warmup-alternates-m3";
import { practiceAlternates } from "./practice-alternates";
import { practiceAlternatesM2 } from "./practice-alternates-m2";
import { practiceAlternatesM3 } from "./practice-alternates-m3";

export type ReviewAlternate = {
  prompt: string;
  hint: string;
  title: string;
  reason: string;
  answer: string;
  first?: { title:string; text:string };
} & (
  | { kind: "paper" }
  | { kind: "number"; correct: number }
  | { kind: "choice"; options: string[]; correct: number }
);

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
      const { hint, title, reason, first, ...question } = entry;
      const step = { title, text: reason };
      const review: Exercise = {
        id, pairedReviewOf, lesson: source.lesson, family: source.family, repair: source.repair,
        stage: "review", ...question, hints: [hint], steps: first ? [first, step] : [step],
        answerInSteps: true,
      };
      pairs.set(pairedReviewOf, review);
      if (warmup) warmups.set(pairedReviewOf, review);
    }
  }
  add(warmupAlternatesM2, true);
  add(warmupAlternatesM3, true);
  add(practiceAlternates);
  add(practiceAlternatesM2);
  add(practiceAlternatesM3);
  return {
    pairedReviews: pairs as ReadonlyMap<string, Exercise>,
    warmupReviews: warmups as ReadonlyMap<string, Exercise>,
  };
}
