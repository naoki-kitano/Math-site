import type { Lesson } from "../content/lessons";

// Only IDs cross storage boundaries. These positions, including offsets to
// matching questions, are local to the current build. Storing each field
// together lets HTTP compression take advantage of long runs of equal values.
export type LessonTitle = Pick<Lesson, "slug" | "title" | "chapter">;
export type RecordDirectory = {
  titles:LessonTitle[];
  ids:string[];
  lesson:number[];
  kind:number[];
  family:number[];
  legacy:number[];
  parent:number[];
  creditOffsets:number[][];
  statementOffset:number[];
  legacyPairs:Record<number,number[]>;
  revisions:{revised:number[];both:number[];former:number[]}[];
};

export function openDirectory(data:RecordDirectory) {
  const {titles,ids,lesson,kind,family,legacy,parent,creditOffsets,statementOffset,legacyPairs}=data;
  const positions = new Map(ids.map((id,i)=>[id,i]));
  // The first revised ID receives the one-off check. Other exercises can
  // establish the same decision without becoming attempts on that ID.
  const revised=new Map<string,string>(),both=new Map<string,string>(),former=new Map<string,string>();
  for(const row of data.revisions){
    const target=ids[row.revised[0]];
    for(const group of ["revised","both","former"] as const){
      for(const i of row[group]){
        const id=ids[i];
        if(!target||!id||revised.has(id)||both.has(id)||former.has(id))throw Error("Invalid assessment revision: "+id);
        ({revised,both,former})[group].set(id,target);
      }
    }
  }
  function editionFor(id:string) {
    return revised.has(id)||former.has(id)?2:undefined;
  }
  function evidenceFor(id:string,edition?:number) {
    return both.get(id)??(edition===2?revised:former).get(id);
  }
  function question(id:string) {
    const i=positions.get(id);
    if(i===undefined)return;
    return {id,lesson:titles[lesson[i]].slug,pairedReviewOf:ids[parent[i]]};
  }
  function accepts(id:string,method:string,reviewOf?:string) {
    const at=positions.get(id);
    if(at===undefined || method!==(kind[at]===0?"self":"auto"))return false;
    if(reviewOf===undefined)return parent[at]===-1;
    const origin=positions.get(reviewOf);
    if(origin===undefined || (parent[at]!==-1 && origin!==parent[at]))return false;
    if(parent[origin]!==-1 || lesson[at]!==lesson[origin])return false;
    if(family[at]!==family[origin] && (legacy[at]===-1||legacy[at]!==legacy[origin]))return false;
    // Exact historical pairs are accepted for reading only. A link with
    // a different decision is never grounds for awarding independent credit.
    return kind[at]===kind[origin] || !!legacyPairs[origin]?.includes(at);
  }
  function sameSkill(origin:string,attempted:string) {
    const source=positions.get(origin),candidate=positions.get(attempted);
    return source!==undefined && candidate!==undefined && creditOffsets[source].includes(candidate-source);
  }
  function statement(id:string) {
    const i=positions.get(id);
    return i===undefined ? undefined : i+statementOffset[i];
  }
  return {
    titles,question,accepts,sameSkill,statement,order:(id:string)=>positions.get(id),
    editionFor,evidenceFor,revisionFor:(id:string)=>revised.get(id),
  };
}
