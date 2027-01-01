import type {Exercise,Lesson,StepDrawing} from "../content/lessons";
import {distinctSteps} from "./step-heading";

export type Repair=Lesson["supplements"][number];
export type RepairPage=
  |{part:"idea";text:string;tex?:string}
  |{part:"check";prompt:string}
  |{part:"solution";prompt:string;text:string;showPrompt:boolean;heading?:string;drawing?:StepDrawing}
  |{part:"diagram"};

// Single-digit TeX arguments may be written with or without braces.
// Only normalize one token: \frac12 and \frac{12}3 must remain different.
export const repairKey=(text:string)=>text.replace(/\s/g,"").replace(/\\[dt]frac(?![a-zA-Z])/g,"\\frac")
 .replace(/\\(frac|sqrt)(\d)/g,"\\$1{$2}").replace(/(\\frac\{[^{}]*\})(\d)/g,"$1{$2}")
 .replace(/([\^_])([a-zA-Z0-9])/g,"$1{$2}").replace(/。$/,"");
export const questionStatement=(q:Exercise)=>q.prompt+(q.tex?" $"+q.tex+"$":"");
export const pendingStatements=(questions:readonly (Exercise|undefined)[])=>new Set(
  questions.flatMap(q=>{
    if(!q)return [];
    const cases=[repairKey(questionStatement(q))];
    if(q.sameCalculation)cases.push(repairKey(q.sameCalculation));
    for(const statement of q.reserveDuringRepair??[])cases.push(repairKey(statement));
    return cases;
  })
);

export type ReservedWork={statements:ReadonlySet<string>;ids:ReadonlySet<string>};
export function reserveWork(questions:readonly (Exercise|undefined)[]):ReservedWork{
  return {statements:pendingStatements(questions),ids:new Set(questions.flatMap(q=>q?[q.id]:[]))};
}
export function holdsCheck(source:Repair,work:readonly ReservedWork[]){
  const check=repairKey(source.check);
  return work.some(w=>(source.answerExerciseId&&w.ids.has(source.answerExerciseId))||w.statements.has(check));
}

// Use the same inline math boundaries as MathText. A TeX line break in
// an aligned system is not a new explanation or a new question.
export function proseLines(text:string):string[]{
  if(!text.includes("\n"))return [text];
  const lines:string[]=[];
  let start=0;
  for(const token of text.matchAll(/\$[^$]+\$|\n/g)){
    if(token[0]!=="\n")continue;
    lines.push(text.slice(start,token.index));
    start=token.index+1;
  }
  lines.push(text.slice(start));
  return lines;
}

// Search the exact retry, the questions due in this detour, and the lesson's
// own practice and review sets. Never split an explanation inside a formula.
export function repairForStudent(source:Repair,pending:readonly (Exercise|undefined)[],later:readonly ReservedWork[]=[]){
  const work=[reserveWork(pending),...later];
  const repeated=(row:string)=>{
    const key=repairKey(row);
    return work.some(w=>w.statements.has(key));
  };
  const lines=proseLines(source.text);
  const current=lines.findIndex(repeated);
  const omit=holdsCheck(source,work);
  // Some authors put the statement on the disclosure itself and only the
  // solution in the body. Inspect both forms, including a separately set TeX line.
  const additionalExamples=source.additionalExamples?.filter(e=>
    ![e.title,e.text].some(value=>value&&proseLines(value).some(repeated))
    &&!(e.tex&&repeated(e.title+" $"+e.tex+"$"))
  );
  return {
    ...source,additionalExamples,
    ...(current<0?{}:{text:lines.slice(0,current).join("\n").trim(),tex:""}),
    ...(omit?{check:"",answer:"",answerExerciseId:undefined,answerPlot:undefined}:{}),
  };
}

// Authored line breaks separate the prompt, the worked example and its
// result. Never divide an inline expression at punctuation inside TeX.
function sentences(line:string):string[] {
  const parts:string[]=[];
  let start=0,inMath=false;
  for(let i=0;i<line.length;i++){
    if(line[i]==="$")inMath=!inMath;
    if(!inMath&&(line[i]==="。"||line[i]==="？")){
      parts.push(line.slice(start,i+1));
      start=i+1;
    }
  }
  if(start<line.length)parts.push(line.slice(start));
  return parts;
}
function readingUnits(text:string){
  const noCommands=text.replace(/\\(?:left|right|displaystyle|textstyle|,|!|;)/g,"")
    .replace(/\\(?:d|t)?frac/g,"分数").replace(/\\[a-zA-Z]+/g,"□").replace(/[{}$]/g,"");
  return noCommands.replace(/[ -~]/g,"").length+noCommands.replace(/[^ -~]/g,"").length*.56;
}
function passages(text:string){
  const lines=proseLines(text.trim()).filter(line=>line.trim());
  const steps=distinctSteps(lines.map((line,i)=>({text:line,title:i===lines.length-1?"答え":""})));
  // Group short connected sentences, with a separate screen for long
  // reasoning. These are reading breaks, never a height or a clipping limit.
  const groups:string[]=[];
  for(const step of steps){
    const chunks=readingUnits(step.text)>104?sentences(step.text):[step.text];
    for(const [i,line] of chunks.entries()){
      const previous=groups.at(-1);
      const together=previous+(i?"":"\n")+line;
      if(previous&&readingUnits(together)<=104&&together.split("\n").length<=5){
        groups[groups.length-1]=together;
      }else groups.push(line);
    }
  }
  return groups;
}
export function repairPages(repair:Repair,diagram:boolean,question?:Exercise):RepairPage[]{
  const intro=passages(repair.text);
  const pages:RepairPage[]=intro.map(text=>({part:"idea",text}));
  if(repair.tex){
    const last=pages.at(-1);
    if(last?.part==="idea"&&readingUnits(last.text+repair.tex)<=105)last.tex=repair.tex;
    else pages.push({part:"idea",text:"",tex:repair.tex});
  }
  if(repair.check){
    const prompt=repair.check;
    pages.push({part:"check",prompt});
    // One construction accumulates over several steps. Keep its drawing
    // beside each explanation, only for the exact authored answer.
    if(diagram&&question?.id===repair.answerExerciseId&&question?.steps.length&&
        question.steps.every(s=>s.drawing?.kind==="compass"&&!s.tex)&&
        repairKey(questionStatement(question))===repairKey(prompt)&&
        repairKey(question.steps.map(s=>s.text).join("\n"))===repairKey(repair.answer)){
      for(const step of question.steps)pages.push({
        part:"solution",prompt,text:step.text,heading:step.title,drawing:step.drawing,showPrompt:false,
      });
      return pages;
    }
    for(const text of passages(repair.answer)){
      pages.push({part:"solution",prompt,text,showPrompt:readingUnits(prompt+text)<=106});
    }
    if(diagram)pages.push({part:"diagram"});
  }
  return pages;
}
