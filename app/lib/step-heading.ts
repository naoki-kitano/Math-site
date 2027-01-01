import type {Step} from "../content/lessons";
// These headings repeat the function of a worked solution but name no operation.
const emptyGuidance=new Set(["順に進める","考えて進める","まず考えること","着目する","途中式","途中式を書く","考え方","式をつなぐ","注目する","式を書いて進める","注目するものを決める","式にして進める","条件と使う方法",
  "計算して確かめる","式と条件を確かめる","確かめる","結論を確かめる","使う考えを選ぶ"]);
export const stepHeading=(title:string)=>emptyGuidance.has(title)?"":title;
const genericAnswer=new Set(["答え","答えと確認","答えと条件を確かめる"]);
// A last line such as "$6$。" adds no decision after "$4+2=6$。".
// Only join an explicit answer to the exact same final expression. Keep
// new conditions, a proof, a different form and a different unit intact.
function workingWithResult(working:Step,answer:Step):Step|undefined {
 if(answer.title!=="答え"||answer.tex)return;
 const parts=/^\$([^$]+)\$(?:\s*(人|通り|円|メートル))?。?$/.exec(answer.text.trim());
 if(!parts)return;
 const [,result,unit]=parts;
 // A final 「です」 is part of the sentence, not a new mathematical
 // conclusion. If a unit still needs adding, keep its own sentence intact.
 const spoken=/\$([^$]+)\$\s*(です|となります)?。?$/.exec(working.text.trimEnd());
 if(!working.tex&&spoken?.[2]&&unit)return;
 const expression=working.tex??spoken?.[1];
 if(!expression)return;
 if(expression!==result){
  const prefix=expression.slice(0,-result.length);
  if(!expression.endsWith(result)||!/(?:[^\s<>=!:]|\d!)=$/.test(prefix))return;
 }
 if(!unit)return working;
 if(working.tex)return {...working,tex:working.tex+`\\;(\\text{${unit}})`};
 return {...working,text:working.text.trimEnd().replace(/。?$/,` ${unit}。`)};
}

// Preserve distinct mathematical headings, even when the body happens to match.
export function distinctSteps(steps:Step[]){
 const result:Step[]=[];
 for(const [index,step] of steps.entries()){
  const previous=result.at(-1),plain=(s:Step)=>!stepHeading(s.title)||genericAnswer.has(s.title);
  if(previous&&!step.drawing&&index===steps.length-1){
   const combined=workingWithResult(previous,step);
   if(combined){result[result.length-1]=combined;continue;}
  }
  if(previous&&!step.drawing&&previous.text===step.text&&previous.tex===step.tex&&(previous.title===step.title||plain(previous)||plain(step))){
   if(plain(previous)&&!plain(step))result[result.length-1]={...previous,title:step.title};
  }else result.push(step);
 }
 return result;
}
