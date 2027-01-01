import test from "node:test";
import assert from "node:assert/strict";
import {resolve} from "node:path";
import {openingPictures,readerAssets} from "../scripts/reader-assets.mjs";
import {requiredScripts} from "../scripts/entry-assets.mjs";

test("the size check includes dependencies of the chosen drawing without requesting every later drawing",()=>{
  const manifest={
    lesson:{file:"lesson.js",imports:["core"],dynamicImports:["bag","cone"]},
    bag:{file:"bag.js",imports:["core","fraction"]},
    cone:{file:"cone.js"},
    core:{file:"core.js"},
    fraction:{file:"fraction.js",imports:["core"]},
  };
  assert.deepEqual(requiredScripts(manifest,["lesson","bag"]),["/lesson.js","/core.js","/bag.js","/fraction.js"]);
  assert.throws(()=>requiredScripts(manifest,["missing"]),/missing/);
});

test("the gallery and both lesson data modules use Vite IDs for either path separator",async()=>{
  const plugin=readerAssets();
  const root=resolve("数学 教材");
  const id=root.replaceAll("\\","/")+"/app/";
  const windows=path=>path.replaceAll("/","\\");
  plugin.configResolved({root,command:"serve"});
  const gallery=id+"components/pictures/library.ts";
  const loader=await plugin.load(gallery);
  assert.match(loader,/from "\.\/deferred"/);
  assert.equal(await plugin.load(windows(gallery)),loader);
  assert.equal(await plugin.load(gallery+".bak"),undefined);

  const invalidated=[],messages=[];
  const moduleGraph={getModuleById:key=>({id:key}),invalidateModule:m=>invalidated.push(m.id)};
  const server={environments:{client:{moduleGraph}},ws:{send:m=>messages.push(m)}};
  plugin.handleHotUpdate({file:windows(id+"content/lessons.ts"),server});
  assert.deepEqual(invalidated,[id+"content/reader-index.ts",id+"content/reader-files.ts"]);
  assert.deepEqual(messages,[{type:"full-reload"}]);
});

test("a client script must never include the full authored question bank",async()=>{
  const plugin=readerAssets();
  assert.equal(plugin.applyToEnvironment({name:"client"}),true);
  assert.equal(plugin.applyToEnvironment({name:"ssr"}),false);
  for(const file of ["/src/app/content/lessons.ts","D:\\src\\app\\content\\lessons.ts?import"]){
    const chunk={type:"chunk",fileName:"Review.js",moduleIds:["/src/app/content/reader-index.ts",file]};
    await assert.rejects(plugin.generateBundle({},{"Review.js":chunk}),/Full question bank in client script Review\.js/);
  }
});

test("opening pictures follow source edits, and only the current picture may cross the server boundary",async()=>{
  const plugin=openingPictures();
  assert.equal(plugin.applyToEnvironment({name:"rsc"}),true);
  for(const name of ["ssr","client"])assert.equal(plugin.applyToEnvironment({name}),false);
  const root=resolve("数学 教材");
  plugin.configResolved({root});
  const table=root.replaceAll("\\","/")+"/app/content/opening-pictures.ts";
  const invalidated=[];
  const moduleGraph={getModuleById:id=>({id}),invalidateModule:m=>invalidated.push(m.id)};
  const server={environments:{rsc:{moduleGraph}}};
  plugin.hotUpdate({file:"D:\\site\\app\\components\\Diagram.tsx",server});
  plugin.hotUpdate({file:"D:\\site\\app\\content\\data.json",server});
  plugin.hotUpdate({file:"D:\\site\\app\\globals.css",server});
  assert.deepEqual(invalidated,[table,table]);
  assert.equal(await plugin.load(table+".bak"),undefined);
  const chunk={type:"chunk",fileName:"LessonView.js",moduleIds:[table+"?import"]};
  await assert.rejects(readerAssets().generateBundle({},{"LessonView.js":chunk}),/Opening picture table in client script/);
});
