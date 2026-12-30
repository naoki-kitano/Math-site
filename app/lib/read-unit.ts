import {sitePath} from "./site-path";
import type {StudyUnit} from "./materials";

// A valid JSON response with the right slug can still belong to a different
// publication. Compare the same content tag as the build before caching it.
// Plain HTTP LAN previews may have no Web Crypto. Check the shape as well.
async function readUnit(response:Response,slug:string,file:string){
  if(!response.ok)throw Error("Missing lesson "+slug);
  const bytes=await response.arrayBuffer();
  const unit:StudyUnit=JSON.parse(new TextDecoder().decode(bytes));
  const tag=file.match(/\.([0-9a-f]{16})\.json$/)?.[1];
  if(tag&&globalThis.crypto?.subtle){
    const digest=await crypto.subtle.digest("SHA-256",bytes);
    const actual=Array.from(new Uint8Array(digest,0,8),n=>n.toString(16).padStart(2,"0")).join("");
    if(actual!==tag)throw Error("Different lesson edition "+slug);
  }
  if(unit?.slug!==slug||!Array.isArray(unit.questions)||!unit.questions.length||
    ![unit.pictures,unit.probes,unit.diagrams,unit.supplements,unit.options,unit.routes].every(Array.isArray)||
    ![unit.warmups,unit.reminders,unit.checks,unit.preparation].every(x=>x&&typeof x==="object")||
    unit.questions.length!==unit.options.length||unit.questions.length!==unit.routes.length||
    unit.questions.some((q,i)=>q?.lesson!==slug||!q.id||!Array.isArray(unit.routes[i])||
      !Array.isArray(unit.options[i])||unit.options[i].some(at=>!Number.isInteger(at)||!unit.questions[at]))){
    throw Error("Unexpected lesson "+slug);
  }
  return unit;
}

// Share pending and successful requests. Retry just the failed file,
// bypassing any stale HTTP cache entry on that attempt.
export function createUnitLoader(files:Readonly<Record<string,string>>){
  const cache=new Map<string,Promise<StudyUnit>|null>();
  return async function loadUnit(slug:string){
    if(!Object.hasOwn(files,slug))throw Error("Unknown lesson");
    let result=cache.get(slug);
    if(!result){
      const file=files[slug];
      result=fetch(sitePath(file),result===null?{cache:"reload"}:undefined)
        .then(response=>readUnit(response,slug,file))
        .catch(error=>{
          cache.set(slug,null);
          throw error;
        });
      cache.set(slug,result);
    }
    return result;
  };
}
