import type {Example,Exercise,Step} from "./lessons";
import {defineMathOneLesson,question} from "./math1-authoring";
export type Worked = [prompt:string,answer:string,hint:string,working:string] & {first?:Step;steps?:Step[];answerPlot?:Exercise["answerPlot"];sameCalculation?:string;answerInWorking?:true};
// A full formula in the working can already be the conclusion. Never infer
// this from a shorter string also occurring in the input, e.g. an exponent.
export function answered(item:Worked):Worked{
 return Object.assign(item,{answerInWorking:true as const});
}
export type Skill = {
  id:string;title:string;why:string;sample:Worked;repairExample?:Worked;items:Worked[];
  example?:Pick<Example,"title"|"prompt"|"steps">;
};
// Use a separate check when even the other member of the pair gives away the same result.
export type PairCheck={check:string;answer:string};
export function addPair(bank:ReturnType<typeof topic>,id:string,title:string,why:string,pair:[Worked,Worked],answerInWorking=false,drill?:PairCheck) {
 const [a,b]=pair;
 const shown=(example:Worked)=>answerInWorking||example.answerInWorking;
 const supplement=drill?{id,title,text:why,tex:"",...drill}:{id,title,text:[why,a[0],a[3],...(shown(a)?[]:[a[1]])].join("\n"),tex:"",check:b[0],answer:[b[3],...(shown(b)?[]:[b[1]])].join("\n")};
 const existing=bank.lesson.supplements.findIndex(s=>s.id===id);
 if(existing<0)bank.lesson.supplements.push(supplement);
 else bank.lesson.supplements[existing]=supplement;
 pair.forEach(([prompt,answer,hint,working],i)=>bank.exercises.push({id:`${bank.lesson.slug}-${id}-extra-${i+1}-v1`,lesson:bank.lesson.slug,stage:i===0?"practice":"review",family:id,repair:id,kind:"paper",prompt,answer,hints:[hint],...(shown(pair[i])&&{answerInSteps:true}),steps:[{title:"考えて進める",text:working}]}));
}
// Each bank is authored for one mathematical decision. No hints are inherited.
export function topic(slug:string,title:string,description:string,introduction:string[],rule:string,main:Skill[],preparation:Skill[]) {
  const stages={ready:[],guided:[],practice:[],review:[]} as Parameters<typeof defineMathOneLesson>[1];
  // A worked example can use a new case or a diagram. Its practice link
  // and the separate help for a missed prerequisite stay with the skill.
  const examples=main.map(s=>({
    id:s.id,title:s.example?.title??s.title,prompt:s.example?.prompt??s.sample[0],
    guidedIds:[`${slug}-${s.id}-1-v1`],steps:s.example?.steps??[
      s.sample.first??{title:"着目する",text:s.why},
      {title:"途中式",text:s.sample[3]},
      ...(s.sample.answerInWorking?[]:[{title:"答えと確認",text:s.sample[1]}])
    ]
  }));
  for(const s of [...main,...preparation]) {
    const isPreparation=preparation.includes(s);
    s.items.forEach((item,i)=>{
      const [prompt,answer,hint,working]=item;
      const stage=i===0?(isPreparation?"ready":"guided"):i>=s.items.length-(isPreparation?1:2)?"review":"practice";
      const draft=question(`${s.id}-${i+1}`,s.id,prompt,answer,hint,working);
      if(item.steps)draft.steps=item.steps;
      if(item.first)draft.first=item.first;
      if(item.answerPlot)draft.answerPlot=item.answerPlot;
      if(item.sameCalculation)draft.sameCalculation=item.sameCalculation;
      if(item.answerInWorking)draft.answerInWorking=true;
      stages[stage].push(draft);
    });
  }
  return defineMathOneLesson({slug,title,basicsTitle:title,description,introduction,rule,examples,
    supplements:[...main,...preparation].map(s=>{
      const example=s.repairExample??s.sample;
      const solution=(x:Worked)=>x.answerInWorking?[x[3]]:[x[3],x[1]];
      return {id:s.id,title:s.title,text:[s.why,example[0],...solution(example)].join("\n"),tex:"",check:s.items[0][0],answer:solution(s.items[0]).join("\n")};
    })},stages);
}
