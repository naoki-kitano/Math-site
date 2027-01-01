// A busy browser can be network-idle before the lesson's effects run.
// Use the built file names as a lower bound. Count every actual JS response,
// including scripts which are not part of the lesson's explicit preloads.
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {join} from "node:path";

export function requiredScripts(manifest,entries){
  const files=new Set();
  function visit(key){
    const chunk=manifest[key];
    assert.ok(chunk,"Missing entry in the Vite manifest: "+key);
    if(files.has(chunk.file))return;
    files.add(chunk.file);
    // Other dynamic imports belong to later tasks, not this entry.
    for(const name of chunk.imports??[])visit(name);
  }
  for(const key of entries)visit(key);
  return [...files].map(file=>"/"+file);
}

// Both artifacts in a size comparison must have the same lesson entry order.
// Older builds include the pictures in the lesson instead of separate chunks.
export async function entryAssets(client,slugs){
  const manifest=JSON.parse(await readFile(join(client,".vite/manifest.json"),"utf8"));
  const separate=Object.keys(manifest).some(name=>name.startsWith("app/components/pictures/"));
  const {loadContent}=await import("./content-module.mjs");
  const {loadOperations}=await import("./test-display-module.mjs");
  const {lessons,exercises}=await loadContent("lessons");
  const {subjectForChapter}=await loadContent("chapters");
  const {lessonPath}=await loadContent("../lib/lesson-layout");
  const {lessonOperations}=await loadOperations();
  const {lessonPanels}=await loadContent("../lib/lesson-pictures");
  const {formulaCorrespondence}=await loadContent("formula-correspondence");
  const {studyUnit}=await loadContent("unit-source");
  const bank=Map.groupBy(exercises,q=>q.lesson);
  const lookup=new Map(lessons.map(l=>[l.slug,l]));
  const plan=new Map();
  for(const slug of slugs){
    const lesson=lookup.get(slug);
    assert.ok(lesson,"Unknown lesson: "+slug);
    const entries=["app/components/LessonView.tsx"];
    if(separate){
      for(const name of studyUnit(slug).pictures)entries.push("app/components/pictures/"+name+".tsx");
      for(const name of lessonPanels(slug,lesson.chapter,formulaCorrespondence[slug]))entries.push("app/components/"+name+".tsx");
    }
    const op=lessonOperations[slug];
    const {tasks}=lessonPath(lesson,bank.get(slug),!!op&&op!=="existing");
    if(tasks[1]?.id==="operation"){
      const subject=subjectForChapter(lesson.chapter);
      const code=subject==="中学数学"?"jr":subject.replace(/^数学/,"").toLowerCase();
      entries.push("app/content/operations-"+code+".tsx");
    }
    plan.set(slug,requiredScripts(manifest,entries));
  }
  return plan;
}

export async function waitForEntry(page,required=[]){
  // Preserve the time of the first usable control. This second observation
  // only determines when it is safe to total bytes or start a repeat visit.
  await page.evaluate(async()=>{
    await document.fonts.ready;
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  });
  if(required.length){
    try{
      await page.waitForFunction(files=>{
        const fetched=new Set(performance.getEntriesByType("resource").map(r=>new URL(r.name).pathname));
        return files.every(file=>fetched.has(file));
      },required,{timeout:20000});
    }catch(error){
      const fetched=await page.evaluate(()=>performance.getEntriesByType("resource").map(r=>new URL(r.name).pathname));
      throw new Error("Missing initial scripts at "+page.url()+": "+required.filter(file=>!fetched.includes(file)).join(", "),{cause:error});
    }
  }
  await page.waitForLoadState("networkidle");
}
