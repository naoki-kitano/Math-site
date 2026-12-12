import type { Exercise } from "./lessons";
import { warmupAlternatesM2 } from "./warmup-alternates-m2";
import { warmupAlternatesM3 } from "./warmup-alternates-m3";

export type WarmupAlternate = {
  prompt: string;
  hint: string;
  title: string;
  reason: string;
  answer: string;
} & (
  | { kind: "paper" }
  | { kind: "number"; correct: number }
  | { kind: "choice"; options: string[]; correct: number }
);

// In the older II and III banks the same family can contain both a
// prerequisite and its application. Bind a review to the exact source
// and keep it out of the lesson, chapter and follow-up practice queues.
export function warmupReviewBank(exercises: readonly Exercise[]) {
  const byId = new Map(exercises.map(q => [q.id, q]));
  const bank = new Map<string, Exercise>();
  for (const group of [warmupAlternatesM2, warmupAlternatesM3]) {
    for (const [warmupOf, entry] of Object.entries<WarmupAlternate>(group)) {
      const source = byId.get(warmupOf);
      const id = "review-" + warmupOf;
      if (!source || source.stage !== "ready" || entry.kind !== source.kind ||
          bank.has(warmupOf) || byId.has(id)) {
        throw Error("Invalid warm-up review " + warmupOf);
      }
      const { hint, title, reason, ...question } = entry;
      bank.set(warmupOf, {
        id, warmupOf, lesson: source.lesson, family: source.family, repair: source.repair,
        stage: "review", ...question, hints: [hint], steps: [{ title, text: reason }],
        answerInSteps: true,
      });
    }
  }
  return bank as ReadonlyMap<string, Exercise>;
}
