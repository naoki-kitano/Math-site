import type { Exercise } from "../content/lessons";
import type {PrerequisiteCheck} from "../content/prerequisite-checks";

// These three former first steps still describe the same operation. A saved
// link can follow them without re-asking the full question on a fresh visit.
export const previousOpening:Readonly<Record<string,string>>={
 "m3-sequence-radical-limit-1-v1":"conjugate-product",
 "m3-telescoping-series-2-v1":"telescoping",
 "m3-derivative-definition-ready-1-v1":"input-expression",
};

type ProbeMap=ReadonlyMap<string,PrerequisiteCheck>;
function nextIds(check:PrerequisiteCheck){
  return [...check.requires,...Object.values(check.wrong??{}).flat()];
}
export function prerequisiteChildren(probes:ProbeMap){
  return (check:PrerequisiteCheck,choice:number|null):PrerequisiteCheck[]=>{
    const ids=choice===null?check.requires:check.wrong?.[choice]??check.requires;
    return ids.map(id=>probes.get(id)!).filter(Boolean);
  };
}

// Include the possible detours, not just the probes on the correct path.
export function reachableChecks(probes:ProbeMap,starts:readonly string[]){
  const needed=new Set(starts);
  for(const id of needed){
    const check=probes.get(id);
    if(!check)throw Error("Unknown prerequisite "+id);
    for(const child of nextIds(check))needed.add(child);
  }
  return [...needed].map(id=>probes.get(id)!);
}

// Validate the whole trail, not just its last slug. Unknown/cyclic/unrelated paths are ignored.
export function diagnosticRoutes(prerequisiteById:ProbeMap,diagnosticChecksFor:(q:Exercise)=>PrerequisiteCheck[]) {
  function validDiagnosticTrail(raw:string|null,origin:Exercise|undefined):PrerequisiteCheck[]{
   if(!raw||!origin)return [];
   const ids=raw.split(",");
   if(ids.length>prerequisiteById.size||new Set(ids).size!==ids.length)return [];
   const first=diagnosticChecksFor(origin).find(c=>c.id===ids[0])
     ??(previousOpening[origin.id]===ids[0]?prerequisiteById.get(ids[0]):undefined);
   if(!first)return [];
   const trail=[first];
   for(const id of ids.slice(1)){
    const parent=trail[trail.length-1],permitted=new Set(nextIds(parent));
    const child=prerequisiteById.get(id);
    if(!child||!permitted.has(id))return [];
    trail.push(child);
   }
   return trail;
  }
  function diagnosticTarget(slug:string,raw:string|null,origin:Exercise|undefined){
   const trail=validDiagnosticTrail(raw,origin),last=trail[trail.length-1];
   return last?.lesson===slug?{check:last,trail}:undefined;
  }
  return {validDiagnosticTrail, diagnosticTarget};
}
