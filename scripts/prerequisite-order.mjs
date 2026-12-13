// Use Home → SubjectIndex order. Every check shown before the explanation
// must lead strictly back. After an attempt, a local explanation is also
// allowed. A nested repair can never take the learner forward again.
export function checkPrerequisiteOrder({subjectOrder,chapters,lessons,questionBank,preparationChecks,diagnosticChecksFor,prerequisiteChecks,targetPractice}){
  const order=new Map(),errors=[];
  for(const subject of subjectOrder){
    for(const chapter of chapters.filter(c=>c.subject===subject)){
      for(const lesson of lessons.filter(l=>l.chapter===chapter.name)){
        if(order.has(lesson.slug)||(lesson.subject??"数学II")!==subject)errors.push({reason:"ambiguous-placement",lesson:lesson.slug});
        order.set(lesson.slug,order.size);
      }
    }
  }
  for(const l of lessons)if(!order.has(l.slug))errors.push({reason:"missing-lesson",lesson:l.slug});
  const checks=new Map(prerequisiteChecks.map(c=>[c.id,c]));
  const summary={lessons:order.size,questions:questionBank.length,paired:0,linked:0,entryLessons:0,entryChecks:0,entryVisits:0,reviewVisits:0,localVisits:0,childEdges:0,practiceLinks:0,maxDepth:0};
  const children=c=>new Set([...c.requires,...Object.values(c.wrong??{}).flat()]);
  // Also guard unused edges and all optional practices before they are enabled.
  for(const c of prerequisiteChecks){
    for(const id of children(c)){
      summary.childEdges++;
      const to=checks.get(id)?.lesson;
      if(!order.has(c.lesson)||!order.has(to)||order.get(c.lesson)<order.get(to)){
        errors.push({reason:"child",from:c.lesson,to,trail:[c.id,id]});
      }
    }
    for(const q of targetPractice(c)){
      summary.practiceLinks++;
      if(q.lesson!==c.lesson)errors.push({reason:"practice",from:c.lesson,to:q.lesson,check:c.id,exercise:q.id});
    }
  }
  function visit(mode,origin,id,check,trail=[]){
    const to=check?.lesson;
    if(!order.has(origin)||!order.has(to)||trail.includes(check?.id)){
      errors.push({reason:"invalid-path",origin,id,to,trail:[...trail,check?.id]});
      return;
    }
    const path=[...trail,check.id];
    summary.maxDepth=Math.max(summary.maxDepth,path.length);
    if(mode==="entry")summary.entryVisits++;
    else{
      summary.reviewVisits++;
      if(origin===to)summary.localVisits++;
    }
    if(order.get(to)>order.get(origin)||(mode==="entry"&&origin===to)){
      errors.push({reason:mode,origin,id,to,trail:path});
    }
    for(const child of children(check))visit(mode,origin,id,checks.get(child),path);
  }
  for(const {slug} of lessons){
    const entry=preparationChecks(slug);
    if(entry.length)summary.entryLessons++;
    summary.entryChecks+=entry.length;
    for(const c of entry)visit("entry",slug,c?.id,c);
  }
  for(const q of questionBank){
    if(q.pairedReviewOf)summary.paired++;
    const links=diagnosticChecksFor(q);
    if(links.length)summary.linked++;
    for(const c of links)visit("review",q.lesson,q.id,c);
  }
  return {subjectOrder,summary,errors};
}
