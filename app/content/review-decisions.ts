import {chapterReview} from "./chapter-review";
import { reviewGroups } from "./review-decisions-other";
import { reviewGroupsM2 } from "./review-decisions-m2";
import { reviewGroupsM3 } from "./review-decisions-m3";

// A family may contain more than one decision, even with the same input
// method, supplement and prerequisite. Partition those families explicitly.
// The descriptions are editorial notes. Only membership authorizes a pair.
export type ReviewDecision = { label:string; ids:readonly string[] };
export const reviewGroupsByFamily: readonly Record<string,string[]>[] = [
  ...chapterReview.groups, ...reviewGroups, ...reviewGroupsM2, ...reviewGroupsM3,
];
const byQuestion = new Map<string,ReviewDecision>();
for (const family of reviewGroupsByFamily) {
  for (const [label,ids] of Object.entries(family)) {
    const decision = {label,ids};
    for (const id of ids) {
      if (byQuestion.has(id)) throw Error("Multiple review decisions for " + id);
      byQuestion.set(id,decision);
    }
  }
}

export function reviewDecision(id:string) {
  return byQuestion.get(id);
}
