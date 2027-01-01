// Only the first task gets a drawing. No tracking data or URL
// values are inputs to this renderer. Later frames stay in the player.
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {loadContent} from "./content-module.mjs";
import {displayCompiler} from "./display-compiler.mjs";

const compile=displayCompiler();
const component=name=>import(compile(new URL("../app/components/"+name+".tsx",import.meta.url)));
const {default:StructureDiagram}=await component("StructureDiagram");
const {default:BaseChangeDiagram}=await component("BaseChangeDiagram");
const {default:Concept}=await component("ConceptExplorer");
const {default:Parabola}=await component("ParabolaExplorer");
const {default:Rotation}=await component("ComplexRotationExplorer");
const {Extrema}=await component("VisualLessonExplorer");
const {lessons,exercises}=await loadContent("lessons");
const {lessonPath}=await loadContent("../lib/lesson-layout");
const {formulaCorrespondence}=await loadContent("formula-correspondence");
const {lessonOperations}=await import(compile(new URL("../app/content/lesson-operations.ts",import.meta.url)));
const bank=Map.groupBy(exercises,question=>question.lesson);

function picture(slug,reduce){
  switch(slug){
    case "logarithm-base-change":return createElement(BaseChangeDiagram,{stage:0,reduce});
    case "jr-linear-equation":return createElement(Concept,{slug,drawingOnly:true});
    case "mc-complex-rotation":return createElement(Rotation,{drawingOnly:true});
    case "m1-parabola-translation":return createElement(Parabola,{drawingOnly:true});
    case "m1-interval-extrema":return createElement(Extrema,{stage:0,choice:0});
  }
  const step=formulaCorrespondence[slug]?.steps[0]?.diagram;
  if(step)return createElement(StructureDiagram,{kind:step.kind,stage:step.stage,reduce});
}

function render(slug,view,identifierPrefix="opening-"){
  const html=renderToStaticMarkup(view,{identifierPrefix});
  if(!html||/math-error|katex-error|\bNaN\b|\bInfinity\b|<(?:script|iframe|object|input|button|select|a)\b|\s(?:on\w+|href|src)=/i.test(html))
    throw Error("Expected one self-contained opening drawing for "+slug);
  return html;
}

const pictures={};
for(const lesson of lessons){
  const slug=lesson.slug;
  const operation=lessonOperations[slug];
  const {tasks}=lessonPath(lesson,bank.get(slug),!!operation&&operation!=="existing");
  if(tasks[0]?.id!=="basics")continue;
  const view=picture(slug,false);
  if(!view)continue;
  const start=render(slug,view);
  const complete=picture(slug,true);
  // Never show a finished construction and then rewind it on first play.
  // When both states exist, keep references to SVG markers local to each.
  pictures[slug]=render(slug,complete)===start?{start}:
    {start,still:render(slug,complete,"still-")};
}
process.stdout.write(JSON.stringify(pictures));
