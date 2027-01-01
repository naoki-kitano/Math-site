import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import ts from 'typescript';
import {contentModule,nextModule} from './content-module.mjs';

const lessonsFile=new URL('../app/content/lessons.ts',import.meta.url);

// Write once per source. Nesting encoded modules at every import caused
// a lesson view to expand to gigabytes as it gained shared illustrations.
export function displayCompiler(stubs={}){
  const cache=new Map();
  function compile(file){
    if(file.href===lessonsFile.href)return contentModule(file);
    if(cache.has(file.href))return cache.get(file.href);
    const target=nextModule();
    cache.set(file.href,target.href);
    const js=ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{
      module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,
    }}).outputText;
    writeFileSync(target,js.replace(/from\s+["']([^"']+)["']/g,(_,p)=>{
      const stub=stubs[p];
      if(stub)return 'from '+JSON.stringify('data:text/javascript,'+encodeURIComponent(stub));
      if(!p.startsWith('.'))return 'from '+JSON.stringify(import.meta.resolve(p));
      const ext=existsSync(new URL(p+'.tsx',file))?'.tsx':'.ts';
      return 'from '+JSON.stringify(compile(new URL(p+ext,file)));
    }));
    return target.href;
  }
  return compile;
}
