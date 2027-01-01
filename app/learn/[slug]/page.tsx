import {openingPictures} from "../../content/opening-pictures";
import {lessonStarts} from "../../content/lesson-starts";
import { formulaCorrespondence } from "../../content/formula-correspondence";
import { lessonTables } from "../../content/lesson-tables";
import { studyUnit } from "../../content/unit-source";
import { ProgressProvider } from "../../components/Progress";
import { notFound } from "next/navigation";
import LessonView from "../../components/LessonView";
import { operationOpening } from "../../lib/lesson-operation";
import { lessonOperations } from "../../content/lesson-operations";
import { lessons } from "../../content/lessons";

// Position a tall opening step before React starts. Align to the panel
// so a formula wrapping as its fonts load still has room. An explorer
// reserves extra rows below its diagram. Keep their usual spacing when
// the step fits by scrolling only past the introduction.
// Keep the same clearance for the motion control as useStepAlignment.
// Leave links and restored scroll positions alone. useStepAlignment
// handles later changes.
// This is a static script with no lesson or URL data interpolated into it.
const positionFirstPicture=`(()=>{
  if(location.hash || location.search || scrollY) return;
  const panel=document.querySelector("main[data-resolving-lesson] #basics > :is(.formula-correspondence,.opening-visual)");
  const step=panel?.querySelector("[data-step-content],.formula-correspondence-readout");
  const bar=panel?.querySelector(".learning-step-controls");
  if(!step || !bar || getComputedStyle(bar).position!=="fixed") return;
  const box=element=>element.getBoundingClientRect();
  const top=box(document.querySelector(".topbar")).bottom;
  const dock=box(bar).top;
  const gap=8;
  const motion=panel.querySelector(":scope > .formula-reduced,:scope > .unit-reduced");
  const work=box(step).bottom+gap-dock;
  const toggle=motion ? box(motion).bottom-dock : -gap;
  const shift=Math.max(work,toggle+gap);
  const explorer=panel.hasAttribute("data-opening");
  if(shift<=0 && !explorer) return;
  const intro=box(document.querySelector(".focused-hero")).bottom-top;
  const limit=box(panel.querySelector("h3")).top-top-gap;
  const edge=box(panel).top-top-gap;
  const align=needed=>explorer && needed<=intro ? intro : Math.min(limit,Math.max(edge,needed));
  // A formula switch includes some space below its text. If aligning
  // the panel already clears the full target, keep its top padding.
  const required=explorer ? shift : Math.max(work,toggle);
  let distance=shift>0 ? align(required) : 0;
  // Only reserve a closed row if it meets the dock and its full height
  // can fit below the heading. Moving past the introduction can expose
  // the next row, so measure in reading order.
  if(explorer){
    const rows=[...panel.querySelectorAll(":scope > details:not([open]) > summary")];
    const note=panel.nextElementSibling;
    const summary=note?.matches("details.original-explanation:not([open])") && note.querySelector("summary");
    if(summary) rows.push(summary);
    for(const row of rows){
      const rect=box(row);
      const needed=rect.bottom+gap-dock;
      if(rect.height && rect.top<dock+distance && needed>distance && needed<=limit){
        distance=align(needed);
      }
    }
  }
  if(distance>0) scrollBy({top:distance,behavior:"instant"});
})();`;

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;const lesson=lessons.find(l=>l.slug===slug);
  return {title:lesson?.title??"見つかりません",description:lesson?.description};
}
export default async function Page({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;const lesson=lessons.find(l=>l.slug===slug);
  if(!lesson)notFound();
  const firstPicture=openingPictures[slug];
  return <ProgressProvider>
    <LessonView lesson={lesson} unit={studyUnit(slug)}
      start={lessonStarts[slug]} formula={formulaCorrespondence[slug]} tables={lessonTables[slug]}
      firstPicture={firstPicture} operation={operationOpening(lessonOperations[slug])}/>
    {firstPicture&&<script data-position-picture="" dangerouslySetInnerHTML={{__html:positionFirstPicture}}/>}
  </ProgressProvider>;
}
