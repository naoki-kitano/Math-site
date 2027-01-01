import type {Example,Exercise,Step} from "./lessons";

type Explanation=string|Omit<Step,"title">;
function exampleStep(title:string,body:Explanation):Step{
  return typeof body==="string"?{title,text:body}:{title,...body};
}

// A calculation can keep its diagram or typeset equation on the very step
// that uses it. The original three headings also remain in the summary.
export const threeStepExample=(workingTitle:string)=>
  (title:string,prompt:string,focus:Explanation,working:Explanation,answer:Explanation):Example=>({
    title,prompt,steps:[
      exampleStep("着目する",focus),
      exampleStep(workingTitle,working),
      exampleStep("答えと確認",answer),
    ]
  });

// Keep the independently checkable answer even when a derivation reaches it
// in context. An occurrence of the result in the premise is not a conclusion.
export type Calculation = {
  prompt:string; answer:string; hint:string; working:string; steps?:Step[]; sameCalculation?:string;
};
export type CalculusQuestion = Calculation & {family:string};
export const calculation=(prompt:string,answer:string,hint:string,working:string):Calculation=>
  ({prompt,answer,hint,working});
export const q=(family:string,...args:Parameters<typeof calculation>):CalculusQuestion=>
  ({family,...calculation(...args)});

export function withResult<T extends Calculation>(item:T,first?:Step):T{
  const result={title:"",text:item.working};
  return {...item,steps:first?[first,result]:[result]};
}
export function solutionSteps(item:Pick<Calculation,"working"|"answer"|"steps">,title?:string):Step[]{
  if(!item.steps)return [{title:title??"考えて進める",text:item.working},{title:"答え",text:item.answer}];
  return item.steps.map(step=>title&&step.title==="考えて進める"?{...step,title}:{...step});
}
export function problemContent(item:Calculation,title?:string){
  return {prompt:item.prompt,...(item.sameCalculation&&{sameCalculation:item.sameCalculation}),answer:item.answer,hints:[item.hint],steps:solutionSteps(item,title)};
}

// Keep the reasoning in the order in which it is read. A diagram belongs to
// its particular step, and the final line includes the independent answer.
export function chapterTask(family:string,prompt:string,hint:string,...lines:[string|Step,...(string|Step)[]]):CalculusQuestion{
  const steps=lines.map((line):Step=>typeof line==="string"?{title:"",text:line}:line);
  const last=steps[steps.length-1];
  return {family,prompt,hint,working:steps.map(s=>s.text).join(" "),steps,
    answer:last.text+(last.tex?" $"+last.tex+"$":"")};
}

// Reuse the complete reasoning (including any diagram) for chapter checks.
export function copyCalculation(source:Exercise):CalculusQuestion{
  return {...q(source.family,source.prompt,source.answer,source.hints[0],source.steps[0].text),
    ...(source.sameCalculation&&{sameCalculation:source.sameCalculation}),steps:source.steps};
}
