import type {Example,Exercise,Step} from "./lessons";

export type Q=Pick<Exercise,"prompt"|"answer"|"steps"|"hints"|"tex"|"options"|"correct"|"answerInSteps"> &
  Partial<Pick<Exercise,"family"|"stage"|"kind">>;

export const s=(title:string,text:string,tex?:string):Step=>({title,text,tex});
export const ex=(title:string,prompt:string,tex:string,...steps:Step[]):Example=>({title,prompt,tex,steps});

// Keep the answer for checking and records. Print it on a separate line
// only when the explanation has not yet stated the complete result.
export const p=(prompt:string,tex:string,answer:string,hints:string[],...steps:Step[]):Q=>
  ({prompt,tex,answer,hints,steps});
export const worked=(...args:Parameters<typeof p>):Q=>({...p(...args),answerInSteps:true});
export const n=(prompt:string,correct:number,hint:string,solution:string):Q=>({
  prompt,correct,kind:"number",answer:`$${correct}$`,hints:[hint],
  steps:[s("考え方",solution)],answerInSteps:true,
});
export const c=(prompt:string,options:string[],correct:number,hint:string,solution:string):Q=>({
  prompt,options,correct,kind:"choice",answer:options[correct],hints:[hint],
  steps:[s("考え方",solution)],answerInSteps:true,
});
