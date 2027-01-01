import {pictureGroup,type PictureGroup} from "../lib/picture-groups";
import { diagnosticChecksFor } from "./diagnostic-paths";
import {independentChecks} from "./independent-checks";
import {exerciseById, lessons, questionBank, type Exercise} from "./lessons";
import {focusedRepairById} from "./local-repair";
import {previousOpening,reachableChecks} from "../lib/diagnostic-routes";
import {preparationIds} from "./entry-checks";
import {prerequisiteById,preparationChecks} from "./prerequisite-checks";
import {reviewCandidatesFor} from "./review-options";
import {warmupRepairs} from "./warmup-repairs";
import type {StudyUnit} from "../lib/materials";

// Collect at publication time. No browser traverses the full bank to find
// the figures for its next step. This includes a worked check from elsewhere.
function usedPictures(...roots:unknown[]){
  const groups=new Set<PictureGroup>();
  function visit(value:unknown){
    if(!value||typeof value!=="object")return;
    if("drawing" in value && value.drawing){
      const {kind}=value.drawing as {kind:keyof typeof pictureGroup};
      if(!Object.hasOwn(pictureGroup,kind))throw Error("Unknown drawing "+kind);
      groups.add(pictureGroup[kind]);
    }
    for(const child of Object.values(value))visit(child);
  }
  for(const root of roots)visit(root);
  return [...groups];
}

const bySlug=new Map(lessons.map(lesson=>[lesson.slug,lesson]));
const byLesson=new Map<string,Exercise[]>();
for(const question of questionBank){
  if(!byLesson.has(question.lesson))byLesson.set(question.lesson,[]);
  byLesson.get(question.lesson)!.push(question);
}

// The normal route includes the whole lesson, including its in-place repairs.
// A review or a link from another lesson can request this same unit by itself.
export function studyUnit(slug:string):StudyUnit {
  const lesson=bySlug.get(slug);
  if(!lesson)throw Error("Unknown lesson "+slug);
  const questions=byLesson.get(slug)??[];
  const positions=new Map(questions.map((q,i)=>[q.id,i]));
  const preparation:StudyUnit["preparation"]={};
  for(const check of preparationChecks(slug)){
    const repair=bySlug.get(check.lesson)?.supplements.find(s=>s.id===check.repair);
    if(repair)preparation[check.id]=repair;
  }
  const related=new Set<string>();
  const checks:StudyUnit["checks"]={};
  for(const card of [...lesson.supplements,...Object.values(preparation)]){
    if(card.answerExerciseId&&!positions.has(card.answerExerciseId))related.add(card.answerExerciseId);
    const key=slug.endsWith("-check")?card.id:slug+"-"+card.id;
    if(independentChecks[key])checks[key]=independentChecks[key];
  }
  const diagrams=Array.from(related,id=>{
    const question=exerciseById[id];
    if(!question)throw Error("Missing example "+id);
    return question;
  });
  const reminders:StudyUnit["reminders"]={};
  const warmups:StudyUnit["warmups"]={};
  const options=questions.map(q=>{
    const reminder=focusedRepairById.get(q.id);
    if(reminder)reminders[q.id]={title:reminder.title,text:reminder.text};
    const warmup=warmupRepairs.get(q.id);
    if(warmup)warmups[q.id]=warmup;
    // Within one file a local offset is enough. A session always stores IDs.
    return reviewCandidatesFor(q.id).map(alt=>{
      const position=positions.get(alt.id);
      if(position===undefined)throw Error("Review outside "+slug+": "+q.id);
      return position;
    });
  });
  const routes=questions.map(q=>diagnosticChecksFor(q).map(c=>c.id));
  const legacy=questions.flatMap(q=>previousOpening[q.id]?[previousOpening[q.id]]:[]);
  const probes=reachableChecks(prerequisiteById,[...preparationIds(slug),...routes.flat(),...legacy]);
  const pictures=usedPictures(lesson,questions,diagrams,preparation,warmups,checks);
  return {slug,pictures,questions,options,probes,routes,warmups,reminders,checks,preparation,diagrams,
    supplements:lesson.supplements};
}
