import type { Lesson } from "./lessons";
import { warmupRepairsM1 } from "./warmup-repairs-m1";
import { warmupRepairsM2 } from "./warmup-repairs-m2";
import { warmupRepairsM3First } from "./warmup-repairs-m3-first";
import { warmupRepairsM3Integrals } from "./warmup-repairs-m3-integrals";
import { warmupRepairsA } from "./warmup-repairs-a";

// The skill required *before* the lesson may be different even when two
// exercises share the same family, supplement, or legacy "ready" stage.
export type WarmupRepair = Pick<
  Lesson["supplements"][number],
  "title" | "text" | "tex" | "check" | "answer"
> & { diagram?: "hypotenuse" | "sine" };

const cards = new Map<string, WarmupRepair>();
for (const group of [warmupRepairsM1, warmupRepairsM2, warmupRepairsM3First, warmupRepairsM3Integrals, warmupRepairsA]) {
  for (const [id, repair] of Object.entries(group)) {
    if (cards.has(id)) throw Error("Duplicate warmup repair " + id);
    cards.set(id, repair);
  }
}

export const warmupRepairs: ReadonlyMap<string, WarmupRepair> = cards;
