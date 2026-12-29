import { assessmentRevisions } from "./assessment-revisions";
import { exercises, lessons, pairedReviews, questionBank } from "./lessons";
import { sameReviewSkill } from "./foundation-links";
import { legacyReviewGroups } from "./review-family-refinement";
import { legacyReviewFormats } from "./legacy-review-formats";
import { exercisePromptKey } from "../lib/exercise-prompt";
import type { RecordDirectory } from "../lib/record-directory";

function ordinal() {
  const seen=new Map<string,number>();
  return (key:string)=>{
    if(!seen.has(key))seen.set(key,seen.size);
    return seen.get(key)!;
  };
}

// Build once from the fully assembled banks, after family refinements and
// chapter copies. No question, answer or worked solution is sent in this table.
export function recordDirectory():RecordDirectory {
  const titles=lessons.map(({slug,title,chapter})=>({slug,title,chapter}));
  const units=new Map(titles.map((item,i)=>[item.slug,i]));
  const ids=new Map(questionBank.map((q,i)=>[q.id,i]));
  if(ids.size!==questionBank.length)throw Error("Duplicate exercise ID");
  const position=(id:string)=>{
    const n=ids.get(id);
    if(n===undefined)throw Error("Unknown exercise "+id);
    return n;
  };
  const families=titles.map(ordinal),oldGroups=ordinal(),prompts=new Map<string,number>();
  const byLesson=new Map<string,typeof exercises>();
  for(const q of questionBank){
    if(!byLesson.has(q.lesson))byLesson.set(q.lesson,[]);
    byLesson.get(q.lesson)!.push(q);
  }
  const data:RecordDirectory={
    titles,ids:[],lesson:[],kind:[],family:[],legacy:[],parent:[],
    creditOffsets:[],statementOffset:[],legacyPairs:{},
    revisions:assessmentRevisions.map(({target,alsoChanged=[],alreadyAsked=[],formerlyAsked=[]})=>{
      const paired=pairedReviews.get(target);
      // Review-only IDs first introduced with the new decision have no
      // earlier wording. A repeat must still be linked to its real origin.
      return {
        revised:[target,...alsoChanged].map(position),
        both:[...alreadyAsked,...(paired?[paired.id]:[])].map(position),
        former:formerlyAsked.map(position),
      };
    }),
  };
  for(const [index,q] of questionBank.entries()){
    const unit=units.get(q.lesson);
    if(unit===undefined)throw Error("Unknown lesson "+q.lesson);
    const previous=legacyReviewGroups.get(q.id);
    const key=exercisePromptKey(q);
    if(!prompts.has(key))prompts.set(key,index);
    data.ids.push(q.id);
    data.lesson.push(unit);
    data.kind.push(q.kind==="paper"?0:q.kind==="choice"?1:2);
    data.family.push(families[unit](q.family));
    data.legacy.push(previous===undefined?-1:oldGroups(previous));
    data.parent.push(q.pairedReviewOf?position(q.pairedReviewOf):-1);
    data.statementOffset.push(prompts.get(key)!-index);
    data.creditOffsets.push(byLesson.get(q.lesson)!.filter(alt=>sameReviewSkill(q,alt))
      .map(alt=>position(alt.id)-index));
  }
  for(const [origin,alternates] of legacyReviewFormats)data.legacyPairs[position(origin)]=alternates.map(position);
  return data;
}
