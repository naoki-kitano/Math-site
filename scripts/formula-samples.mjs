// Collect the same immutable examples, checks, practice and repair text
// for narrow-column tests. Formula transfers have their own layout tests.
import {loadContent} from "./content-module.mjs";
import {catalogue} from "./test-display-module.mjs";
const {lessons,questionBank}=catalogue;
const {formulaCorrespondence}=await loadContent("formula-correspondence");
const {focusedRepairById}=await loadContent("local-repair");
const {warmupRepairs}=await loadContent("warmup-repairs");
const {prerequisiteChecks}=await loadContent("prerequisite-checks");
const {reviewChecks}=await loadContent("review-checks");

export function visitFormulas(add){
  function collect(node,source){
    if(typeof node==="string")add(node,source,false);
    else if(node&&typeof node==="object"){
      for(const [key,value] of Object.entries(node)){
        if((key==="tex"||key==="workingTex")&&typeof value==="string"){
          if(!node.transfer)add(value,source,true);
        }else if(!["transfer","motion","drawing"].includes(key))collect(value,source);
      }
    }
  }
  for(const l of lessons){
    const {examples,...other}=l;
    examples.forEach((ex,i)=>collect(ex,l.slug+" example "+(i+1)));
    collect(other,l.slug);
    collect(formulaCorrespondence[l.slug],l.slug);
  }
  for(const q of [...questionBank,...prerequisiteChecks,...reviewChecks])collect(q,q.id);
  for(const rows of [focusedRepairById,warmupRepairs])for(const [id,v] of rows)collect(v,id);
}
