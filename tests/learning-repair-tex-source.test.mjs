import assert from "node:assert/strict";
import {readdirSync,readFileSync} from "node:fs";
import {test} from "node:test";
import ts from "typescript";

// KaTeX happily typesets "Delta x" as six variables if JavaScript has
// already consumed the backslash. Check the source before that can happen.
function lostCommands(source,file="example.tsx"){
  const doc=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true);
  const found=[];
  function visit(node){
    if(ts.isStringLiteralLike(node)||ts.isTemplateLiteralToken(node)){
      const parent=node.parent;
      if(ts.isJsxAttribute(parent))return;
      const literal=ts.isTemplateSpan(parent)?parent.parent:ts.isTemplateExpression(parent)?parent:node;
      if(ts.isTaggedTemplateExpression(literal.parent))return;
      const raw=node.getText(doc);
      for(const {0:command,index} of raw.matchAll(/\\\\|\\u[\da-fA-F]{4}|\\x[\da-fA-F]{2}|\\[A-Za-z]{2,}/g)){
        if(command.startsWith("\\\\")||/^\\(?:u[\da-fA-F]{4}|x[\da-fA-F]{2})$/.test(command))continue;
        const {line}=doc.getLineAndCharacterOfPosition(node.getStart(doc)+index);
        found.push(file+":"+(line+1)+" "+command);
      }
    }
    ts.forEachChild(node,visit);
  }
  visit(doc);
  return found;
}

test("keep TeX commands through JavaScript source decoding",()=>{
  assert.deepEqual(lostCommands('const label="$\\Delta x$"; const f=`${a}\\frac12`;'),[
    "example.tsx:1 \\Delta","example.tsx:1 \\frac",
  ]);
  assert.deepEqual(lostCommands('const a=m`$\\sqrt x$`;const f=String.raw`${a}\\frac12`; const b="\\\\Delta x"; <Formula tex="\\alpha"/>;'),[]);
  const app=new URL("../app/",import.meta.url);
  const source=readdirSync(app,{recursive:true}).filter(f=>/\.tsx?$/.test(f));
  assert.ok(source.length);
  assert.deepEqual(source.flatMap(file=>lostCommands(readFileSync(new URL(file,app),"utf8"),file)),[]);
});
