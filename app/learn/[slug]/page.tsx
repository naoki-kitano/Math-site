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
  return <ProgressProvider><LessonView lesson={lesson} unit={studyUnit(slug)}
    start={lessonStarts[slug]} formula={formulaCorrespondence[slug]} tables={lessonTables[slug]}
    firstPicture={openingPictures[slug]} operation={operationOpening(lessonOperations[slug])}/></ProgressProvider>;
}
