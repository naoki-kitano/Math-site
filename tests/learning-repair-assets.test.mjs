import test from "node:test";
import assert from "node:assert/strict";
import {resolve} from "node:path";
import {readerAssets} from "../scripts/reader-assets.mjs";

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
