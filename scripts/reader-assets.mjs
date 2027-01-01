// Static exports and the dev server publish the very same data. Neither a
// request-time database nor a module for every question is required.
import {emitPictureRetries} from "./retry-pictures.mjs";
import {execFile} from "node:child_process";
import {createHash} from "node:crypto";
import {resolve} from "node:path";
import {promisify} from "node:util";

const run=promisify(execFile);
// Vite's module graph uses slash-separated IDs, even when resolve() and
// file watchers return Windows paths.
const moduleId=path=>path.replaceAll("\\","/");
function assets({index,units}){
  const files={},contents=new Map();
  for(const [slug,unit] of Object.entries(units)){
    const json=JSON.stringify(unit);
    const tag=createHash("sha256").update(json).digest("hex").slice(0,16);
    const path="/study-data/"+slug+"."+tag+".json";
    files[slug]=path;
    contents.set(path,json);
  }
  return {index,files,contents};
}

/** @returns {import("vite").Plugin} */
export function readerAssets(){
  let root,indexFile,loaderFile,galleryFile,source,build;
  function publication(){
    // Keep the Node-only TypeScript loader outside the Cloudflare worker.
    // A fresh process also avoids cached lesson data after a source edit.
    source??=run(process.execPath,["scripts/compile-reader.mjs"],{cwd:root,maxBuffer:64*1024*1024})
      .then(({stdout})=>assets(JSON.parse(stdout)))
      .catch(error=>{source=undefined;throw error;});
    return source;
  }
  return {
    name:"mathcanvas-reader-files",
    enforce:"pre",
    applyToEnvironment:env=>env.name==="client",
    configResolved(config){
      root=config.root;
      build=config.command==="build";
      indexFile=moduleId(resolve(root,"app/content/reader-index.ts"));
      galleryFile=moduleId(resolve(root,"app/components/pictures/library.ts"));
      loaderFile=moduleId(resolve(root,"app/content/reader-files.ts"));
    },
    async load(file){
      const id=moduleId(file);
      if(id===galleryFile)return 'export {renderers,preloadPictures,panels,preloadPanels} from "./deferred";';
      if(id===indexFile)return "export const index=JSON.parse("+JSON.stringify(JSON.stringify((await publication()).index))+");";
      if(id===loaderFile){
        const {files,contents}=await publication();
        if(build)for(const [path,source] of contents)this.emitFile({type:"asset",fileName:path.slice(1),source});
        return 'import {createUnitLoader} from "../lib/read-unit";export const loadUnit=createUnitLoader('+JSON.stringify(files)+');';
      }
    },
    async generateBundle(_,bundle){
      // An accidental value import from any client component would ship
      // the entire question bank again, even if all 466 files still exist.
      for(const chunk of Object.values(bundle)){
        if(chunk.type!=="chunk")continue;
        if(chunk.moduleIds.some(id=>/\/app\/content\/lessons\.ts(?:\?|$)/.test(moduleId(id)))){
          throw Error("Full question bank in client script "+chunk.fileName+". Use the lesson unit or record directory.");
        }
        if(chunk.moduleIds.some(id=>/\/app\/content\/opening-pictures\.ts(?:\?|$)/.test(moduleId(id)))){
          throw Error("Opening picture table in client script "+chunk.fileName+". Pass only the lesson's drawing.");
        }
      }
      await emitPictureRetries(bundle,asset=>this.emitFile(asset));
    },
    configureServer(server){
      server.middlewares.use(async(req,res,next)=>{
        const path=req.url?.split("?")[0];
        if(!path?.startsWith("/study-data/"))return next();
        try{
          const file=(await publication()).contents.get(path);
          if(file===undefined){res.writeHead(404).end();return;}
          res.writeHead(200,{"Content-Type":"application/json;charset=utf-8"}).end(file);
        }catch(error){next(error);}
      });
    },
    handleHotUpdate({file,server}){
      if(!moduleId(file).includes("/app/")||!/\.(json|ts|tsx)$/.test(file))return;
      source=undefined;
      const graph=server.environments.client.moduleGraph;
      for(const id of [indexFile,loaderFile]){
        const mod=graph.getModuleById(id);
        if(mod)graph.invalidateModule(mod);
      }
      server.ws.send({type:"full-reload"});
    },
  };
}

// The server page receives a table of stills. Each lesson passes just one
// to its client view. The complete table is never a browser import.
/** @returns {import("vite").Plugin} */
export function openingPictures(){
  let root,table,content;
  return {
    name:"mathcanvas-opening-pictures",
    enforce:"pre",
    applyToEnvironment:env=>env.name==="rsc",
    configResolved(config){
      root=config.root;
      table=moduleId(resolve(root,"app/content/opening-pictures.ts"));
    },
    async load(file){
      if(moduleId(file)!==table)return;
      // Vinext analyses the server component tree before compiling it.
      // Reuse that exact drawing set until the input changes.
      return content??=run(process.execPath,["scripts/compile-opening-pictures.mjs"],{cwd:root,maxBuffer:8*1024*1024})
        .then(({stdout})=>"export const openingPictures="+stdout+";")
        .catch(error=>{content=undefined;throw error;});
    },
    hotUpdate({file,server}){
      if(!moduleId(file).includes("/app/")||!/\.(json|ts|tsx)$/.test(file))return;
      content=undefined;
      const graph=server.environments.rsc.moduleGraph;
      const item=graph.getModuleById(table);
      if(item)graph.invalidateModule(item);
    },
  };
}
