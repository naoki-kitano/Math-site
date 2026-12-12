import type {Exercise,Lesson} from "../content/lessons";
import {distinctSteps} from "./step-heading";

export type Repair=Lesson["supplements"][number];
export type RepairPage=
  |{part:"idea";text:string;tex?:string}
  |{part:"check";prompt:string}
  |{part:"solution";prompt:string;text:string;showPrompt:boolean}
  |{part:"diagram"};

export const repairKey=(text:string)=>text.replace(/\s/g,"").replace(/\\[dt]frac(?![a-zA-Z])/g,"\\frac").replace(/。$/,"");
export const questionStatement=(q:Exercise)=>q.prompt+(q.tex?" $"+q.tex+"$":"");
export const pendingStatements=(questions:readonly (Exercise|undefined)[])=>new Set(
  questions.flatMap(q=>q?[repairKey(questionStatement(q))]:[])
);

// Both the worked example and the follow-up can be exercises in the same
// lesson. Keep the concise explanation before the example. Reserve a pending
// statement for its retry, including an identical chapter copy.
export function repairForStudent(source:Repair,pending:readonly (Exercise|undefined)[]){
  const reserved=pendingStatements(pending);
  const repeated=(row:string)=>reserved.has(repairKey(row));
  const lines=source.text.split("\n");
  const current=lines.findIndex(repeated);
  const omit=!!source.answerExerciseId&&pending.some(q=>q?.id===source.answerExerciseId)||repeated(source.check);
  const additionalExamples=source.additionalExamples?.filter(e=>!e.text.split("\n").some(repeated));
  return {
    ...source,additionalExamples,
    ...(current<0?{}:{text:lines.slice(0,current).join("\n").trim(),tex:""}),
    ...(omit?{check:"",answer:"",answerExerciseId:undefined}:{}),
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
  const lines=text.trim().split("\n").filter(line=>line.trim());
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
export function repairPages(repair:Repair,diagram:boolean):RepairPage[]{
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
    for(const text of passages(repair.answer)){
      pages.push({part:"solution",prompt,text,showPrompt:readingUnits(prompt+text)<=106});
    }
    if(diagram)pages.push({part:"diagram"});
  }
  return pages;
}
