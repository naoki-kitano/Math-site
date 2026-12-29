import type {Exercise} from "../content/lessons";
import type {Repair} from "./repair-reading";
import type {StudyLibrary} from "./study-library";

export function localRepair(
  exercise:Exercise,pending:readonly (Exercise|undefined)[],
  reminder:Pick<Repair,"title"|"text">|undefined,
  source:Repair|undefined,studyRepair:StudyLibrary["studyRepair"],
):Repair {
  if (reminder) {
    return { id: exercise.repair, title: reminder.title, text: reminder.text, tex: "", check: "", answer: "" };
  }
  if (!source) throw Error("Missing supplement for " + exercise.id);
  return studyRepair(exercise.lesson, source, [exercise, ...pending]);
}
