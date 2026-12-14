// Node-only loader for the audit and regression tools. Keep one copy of each
// source per process. Embedding another base64 URL at every import used to
// multiply the full question catalogue in each test and its error messages.
import {mkdtempSync,readFileSync,rmSync,writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
import ts from "typescript";

const cache=new Map();
let scratch,counter=0;
export function nextModule(){
  if(!scratch){
    scratch=mkdtempSync(join(tmpdir(),"mathcanvas-check-"));
    process.once("exit",()=>rmSync(scratch,{recursive:true,force:true}));
  }
  return pathToFileURL(join(scratch,++counter+".mjs"));
}

export function contentModule(file){
  if(cache.has(file.href))return cache.get(file.href);
  const target=nextModule();
  cache.set(file.href,target.href);
  const text=readFileSync(file,"utf8");
  const source=file.pathname.endsWith(".json")?"export default "+text:
    ts.transpileModule(text,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
  const js=source.replace(/from\s+["'](\.\.?\/[^"']+)["']/g,(_,p)=>{
    const source=new URL(/\.(ts|json)$/.test(p)?p:p+".ts",file);
    return "from "+JSON.stringify(contentModule(source));
  });
  writeFileSync(target,js);
  return target.href;
}
export const loadContent=async name=>import(contentModule(new URL("../app/content/"+name+".ts",import.meta.url)));
