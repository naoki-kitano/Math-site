import {loadContent} from './content-module.mjs';
import {displayCompiler} from './display-compiler.mjs';
export {displayCompiler};

export const catalogue=await loadContent('lessons');

const compile=displayCompiler({'./Practice':'export const Practice=()=>null;'});
export const loadDisplay=async name=>import(compile(new URL('../app/components/'+name+'.tsx',import.meta.url)));
export const loadOperations=async()=>import(compile(new URL('../app/content/lesson-operations.ts',import.meta.url)));
