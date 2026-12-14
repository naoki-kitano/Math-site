import {chapterReview} from "./chapter-review";
import { lessons, type Exercise } from "./lessons";
import type { Repair } from "../lib/repair-reading";
import { studyRepair } from "./study-repair";
import { focusedRepairs } from "./focused-repairs";
import { focusedRepairsM2 } from "./focused-repairs-m2";
import { focusedRepairsM3 } from "./focused-repairs-m3";

// When a shared lesson supplement teaches a different decision, give the
// learner a short worked reminder of the one they actually need. A paired
// question uses the same reminder without showing either question's answer.
export type FocusedRepair = { ids: readonly string[]; title: string; text: string };
const reminders = new Map<string, FocusedRepair>();
for (const item of [...chapterReview.reminders, ...focusedRepairs, ...focusedRepairsM2, ...focusedRepairsM3]) {
  for (const id of item.ids) {
    if (reminders.has(id)) throw Error("Two reminders for " + id);
    reminders.set(id, item);
  }
}
export const focusedRepairById: ReadonlyMap<string, FocusedRepair> = reminders;

const lessonById = new Map(lessons.map(lesson => [lesson.slug, lesson]));
export function localRepairFor(exercise: Exercise, pending: readonly (Exercise|undefined)[] = []): Repair {
  const reminder = reminders.get(exercise.pairedReviewOf ?? exercise.id);
  if (reminder) {
    return { id: exercise.repair, title: reminder.title, text: reminder.text, tex: "", check: "", answer: "" };
  }
  const source = lessonById.get(exercise.lesson)?.supplements.find(s => s.id === exercise.repair);
  if (!source) throw Error("Missing supplement for " + exercise.id);
  return studyRepair(exercise.lesson, source, [exercise, ...pending]);
}
