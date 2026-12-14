import {loadContent} from './content-module.mjs';

const {distinctSteps,stepHeading}=await loadContent('../lib/step-heading');
const compact=text=>(text??'').replace(/\s/g,'');

// Pictures can share a screen with a calculation, or occupy their own
// screen on a short phone. Count the written steps in either arrangement.
export function checkExampleReading(example,frames){
  const steps=distinctSteps(example.steps);
  const failures=[];
  let at=0;
  for(const [position,shown] of frames.entries()){
    const check=(field,expected)=>{
      if(JSON.stringify(shown?.[field])!==JSON.stringify(expected))
        failures.push({type:'example-'+field,detail:{position,expected,shown:shown?.[field]}});
    };
    // The standalone illustration has its own heading. The question stays.
    check('title',shown?.diagram?'':compact(example.title));
    check('prompt',compact(example.prompt));
    check('tex',example.tex??'');
    if(shown?.diagram)continue;
    const step=steps[at++];
    if(!step)continue;
    check('heading',step.title===example.title?'':compact(stepHeading(step.title)));
    check('text',compact(step.text));
    const move=step.transfer;
    const ink=shown?.paired?(step.drawing?.workingTex??step.tex):step.tex;
    check('formulas',(move?[move.source,move.sourceBelow,move.target]:[ink]).filter(Boolean));
  }
  if(at!==steps.length)failures.push({type:'example-step-count',detail:{expected:steps.length,shown:at}});
  return failures;
}
