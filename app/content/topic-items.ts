import type {Exercise,Example} from "./lessons";

// Each definition in the file is either complete or gives the inputs to
// exactly one construction. Never choose between two sources of the answer
// by the order of a chain of "in" checks.
export function spec<Row extends object,Result>(key:keyof Row & string,read:(row:Row)=>Result){
  return [key,(row:object)=>read(row as Row)] as const;
}
export function reader<Result extends Exercise|Example>(
  meta:(keyof Result & string)[],
  builders:readonly (readonly [string,(row:object)=>Result])[],
){
  const byKey=new Map(builders);
  if(byKey.size!==builders.length)throw Error("Duplicate diagram model");
  const reserved=new Set<string>(meta);
  return (row:Record<string,unknown>):Result=>{
    const keys=Object.keys(row).filter(key=>!reserved.has(key));
    const id="id" in row?row.id:"title" in row?row.title:"?";
    if("prompt" in row){
      if(!keys.some(key=>byKey.has(key))&&typeof row.prompt==="string"&&
         "steps" in row&&Array.isArray(row.steps)&&row.steps.length)return row as Result;
    }else if(keys.length===1){
      const build=byKey.get(keys[0]);
      const value=row[keys[0]];
      if(build&&value&&typeof value==="object"&&!Array.isArray(value))return build(row);
    }
    throw Error("Expected one model or a complete item for "+id+" ("+keys.join(", ")+")");
  };
}
