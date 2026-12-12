import type { Exercise } from "../content/lessons";
import type { JuniorIllustration } from "../content/junior-authoring";

// Compare the question the pupil actually saw, never its solution. A new
// diagram or a different answer format can change the decision being tested.
export function exercisePromptKey(item:Exercise & JuniorIllustration) {
  const normalize=(s:string)=>s.replace(/\\[dt]frac(?![a-zA-Z])/g,"\\frac").trim();
  return JSON.stringify([item.kind,normalize(item.prompt),normalize(item.tex??""),
    item.options?.map(normalize),item.juniorDiagram]);
}
