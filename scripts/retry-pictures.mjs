import {posix as path} from "node:path";
import {rolldown} from "rolldown";

// WebKit keeps failed imports in the document's module map, including a
// failed *dependency* of a diagram. On a manual retry request just one file.
// Reuse React, the lesson contexts and the rest of the already mounted page.
function importsOf(bundle,file,found=new Set()){
  if(found.has(file))return found;
  if(bundle[file]?.type!=="chunk")throw Error("Missing diagram module "+file);
  found.add(file);
  for(const source of bundle[file].imports)importsOf(bundle,source,found);
  return found;
}

async function standalone(bundle,entry,page){
  const folder=path.dirname(entry);
  const files=importsOf(bundle,entry);
  for(const file of files){
    if(path.dirname(file)!==folder||(!page.has(file)&&bundle[file].dynamicImports.length)){
      throw Error("Unexpected dependency of "+entry+" in "+file);
    }
  }
  if(bundle[entry].imports.every(file=>page.has(file)))return bundle[entry].code;

  const build=await rolldown({
    input:entry,preserveEntrySignatures:"strict",
    plugins:[{
      name:"mathcanvas-picture-recovery",
      resolveId(source,importer){
        if(!importer)return entry;
        const file=path.join(folder,source);
        if(!files.has(file))throw Error("Unknown picture dependency "+source);
        return page.has(file)?{id:source,external:true}:file;
      },
      load:id=>bundle[id].code,
    }],
  });
  try{
    const {output}=await build.generate({format:"es",minify:true,codeSplitting:false});
    if(output.length!==1||output[0].type!=="chunk")throw Error("Expected one file for "+entry);
    const [recovery]=output;
    if(recovery.dynamicImports.length||recovery.imports.some(source=>!page.has(path.join(folder,source))))
      throw Error("Recovery still relies on an unloaded module for "+entry);
    const signature=chunk=>JSON.stringify(chunk.exports.toSorted());
    if(signature(recovery)!==signature(bundle[entry]))throw Error("Changed exports for "+entry);
    return recovery.code;
  }finally{await build.close();}
}

export async function emitPictureRetries(bundle,emit){
  const names=new Set();
  for(const chunk of Object.values(bundle)){
    if(chunk.type!=="chunk"||!chunk.moduleIds.some(id=>
      /\/app\/components\/(pictures\/deferred|SubjectOperation)\.tsx$/.test(id.replaceAll("\\","/"))
    ))continue;
    const page=importsOf(bundle,chunk.fileName);
    for(const entry of chunk.dynamicImports){
      const {name}=bundle[entry];
      if(names.has(name)||!path.basename(entry).startsWith(name+"-")||!entry.endsWith(".js"))
        throw Error("No unique module name for "+entry);
      names.add(name);
      emit({type:"asset",fileName:entry.slice(0,-3)+".retry.js",source:await standalone(bundle,entry,page)});
    }
  }
  if(!names.has("Sequences")||!names.has("operations-jr"))throw Error("Missing picture recovery files");
}
