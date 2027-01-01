import type {StepDrawing} from "./lessons";
import type {Q} from "./matha-counting-authoring";

// The slot stays attached to its original skill and record. Use the source
// pair only when the chapter bank already contains a purpose-written pair.
export type OpeningCase = { family:string } & (
  | { fromChapterBank:true }
  | { title:string; sample:Q; guided:Q }
);
export type ChapterOpening = readonly [OpeningCase, OpeningCase];

type Figures=StepDrawing|readonly (StepDrawing|undefined)[];
function complete(prompt:string,hint:string,steps:string[],figures?:Figures):Q {
  if(figures&&!("kind" in figures)&&figures.length!==steps.length)throw Error("Missing explanation drawing "+prompt);
  const solution=steps.join(" ");
  return {
    prompt, hint, working:solution, answer:solution, answerInSteps:true,
    steps:steps.map((text,i)=>{
      const drawing=!figures?undefined:"kind" in figures?(i===steps.length-1?figures:undefined):figures[i];
      return {title:"",text,...(drawing?{drawing}:{})};
    }),
  };
}

// Keep the conclusion in the last worked line, including units and conditions.
export function openingCase(
  family:string,
  title:string,
  [example,...reason]:[prompt:string,first:string,...rest:string[]],
  [prompt,hint,...solution]:[prompt:string,hint:string,first:string,...rest:string[]],
  figures?:{sample?:Figures;guided?:Figures},
): OpeningCase {
  return {family, title, sample:complete(example,"",reason,figures?.sample), guided:complete(prompt,hint,solution,figures?.guided)};
}
