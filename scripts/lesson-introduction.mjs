// Only a paragraph shown on its own needs a carry-over from the last screen.
// The text inside a folded set of notes is not the current explanation.
import {loadContent} from './content-module.mjs';

const {lessonStarts}=await loadContent('lesson-starts');
const {formulaCorrespondence}=await loadContent('formula-correspondence');
const {readingPassages}=await loadContent('reading-passages');

export function expectedIntroduction(lesson,basicsEntry){
  const {slug,introduction,rule}=lesson;
  if(basicsEntry!=='basics')return {mode:'example',steps:[]};
  const visual=formulaCorrespondence[slug];
  if(visual)return {
    mode:'formula',
    steps:visual.steps.map(({text,question,formulas,diagram,motion,condition})=>({
      // A step may have a narrower condition than the whole lesson.
      text,context:condition??visual.check??'',...(question?{question}:{}),
      // A transfer shows its two sides in place of the plain formula list.
      formulas:motion?[motion.source,motion.sourceBelow,motion.target].filter(Boolean):formulas,
      ...(diagram?{diagram:diagram.kind,diagramStage:diagram.stage}:{}),
    })),
  };
  if(lessonStarts[slug])return {mode:'visual',steps:[]};
  return {mode:'passage',steps:readingPassages(slug,introduction,rule)};
}

// Compare the same fields on a live walkthrough and when reusing a saved
// browser report. A route can be unchanged while a premise has changed.
export function checkIntroductionStep(intro,index,screen){
  const expected=intro.steps[index];
  const keys=intro.mode==='formula'?['text','context','question','formulas']:['text','context'];
  return keys.flatMap(key=>{
    const want=key==='formulas'?(expected?.formulas??[]):(expected?.[key]??'').replace(/\s/g,'');
    return expected&&JSON.stringify(want)===JSON.stringify(screen?.[key])?[]:
      [{type:'wrong-'+intro.mode+'-'+key,detail:[want,screen?.[key]]}];
  });
}

export function observedIntroduction(row){
  if(row.afterEntry?.startsWith('example-'))return 'example';
  const steps=row.states.filter(s=>/^basics-\d+$/.test(s.kind));
  if(!steps.length)return 'missing';
  const modes=new Set(steps.map(s=>s.reading?'passage':s.formulaStep?'formula':'visual'));
  return modes.size===1?[...modes][0]:'mixed';
}
