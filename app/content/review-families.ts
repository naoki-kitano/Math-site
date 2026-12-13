import type { FocusedRepair } from "./local-repair";
import type { ReviewAlternate } from "./review-alternates";

// Keep the reason to choose a step beside the questions that need it.
// A decision practised only once needs a second, independently authored
// problem. Larger groups use one of their existing questions for review.
type LessonDecision = ({ text: string } | { useLessonRepair: true }) & (
  | { id: string; alternate: ReviewAlternate }
  | { ids: [string, string, ...string[]] }
);
type Family = Record<string, LessonDecision>;

export function reviewFamilies(...families: Family[]) {
  const reminders: FocusedRepair[] = [];
  const alternates: Record<string, ReviewAlternate> = {};
  const groups = families.map(family => {
    const group: Record<string, string[]> = {};
    for (const [title, item] of Object.entries(family)) {
      const ids = "ids" in item ? item.ids : [item.id];
      group[title] = ids;
      if ("text" in item) reminders.push({ids, title, text: item.text});
      if ("alternate" in item) alternates[item.id] = item.alternate;
    }
    return group;
  });
  return {groups, reminders, alternates};
}
