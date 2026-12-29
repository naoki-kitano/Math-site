import {sitePath} from "./site-path";
import type {StudyUnit} from "./materials";

// An unsuccessful module import can stay rejected for the lifetime of an
// iPhone tab. Fetch data as JSON and keep only successful/pending requests.
export function createUnitLoader(files:Readonly<Record<string,string>>){
  const cache=new Map<string,Promise<StudyUnit>>();
  async function request(slug:string){
    const response=await fetch(sitePath(files[slug]));
    if(!response.ok)throw Error("Missing lesson "+slug);
    const unit:StudyUnit=await response.json();
    if(unit?.slug!==slug||!Array.isArray(unit.questions)||unit.questions.some(q=>q.lesson!==slug)){
      throw Error("Unexpected lesson "+slug);
    }
    return unit;
  }
  return async function loadUnit(slug:string){
    if(!Object.hasOwn(files,slug))throw Error("Unknown lesson");
    let result=cache.get(slug);
    if(!result){
      result=request(slug).catch(error=>{
        cache.delete(slug);
        throw error;
      });
      cache.set(slug,result);
    }
    return result;
  };
}
