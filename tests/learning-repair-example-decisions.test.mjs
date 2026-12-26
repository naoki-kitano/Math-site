import test from "node:test";
import assert from "node:assert/strict";
import {precedingGuided,checkExampleDecisions} from "../scripts/example-decisions.mjs";

const tasks=(...ids)=>ids.map(id=>({id}));
const source=(stage,id=stage)=>({stage,id});
const q=id=>({stage:"guided",id});
const entries=[
  source("warmup"),source("formula"),source("notes"),source("operation"),
  source("example","first"),source("example","second"),
  source("guided","a"),source("guided","b"),source("guided","c")
];
const lesson={examples:[{id:"first"},{id:"second"}]};
const shown=items=>items.map(({question,earlier})=>[question.id,earlier.map(e=>e.id)]);

test("compare each guided question with only what the lesson has shown so far",()=>{
  const path={
    tasks:tasks("prepare","warmup","basics","example-0","guided-0","operation","example-1","guided-1","practice","help"),
    pairs:[[q("a"),q("b")],[q("c")]]
  };
  const first=["warmup","formula","notes","first"];
  assert.deepEqual(shown(precedingGuided(lesson,path,entries,[])),[
    ["a",first],["b",[...first,"a"]],["c",[...first,"a","b","operation","second"]]
  ]);
  // Moving the operation in the layout changes history without changing the data.
  path.tasks=tasks("basics","example-0","operation","guided-0");
  assert.deepEqual(shown(precedingGuided(lesson,path,entries,[]))[0],
    ["a",["formula","notes","first","operation"]]);
});

test("a chapter that opens on an example omits skipped introductory material",()=>{
  const path={tasks:tasks("example-0","example-1","guided-all")};
  const original=[{stage:"ready",id:"prep"},q("b"),{stage:"practice",id:"late"},q("a")];
  assert.deepEqual(shown(precedingGuided(lesson,path,entries,original)),[
    ["b",["first","second"]],["a",["first","second","b"]]
  ]);
});

test("a saved decision expires if a worked step, reference or earlier explanation changes",()=>{
  const item={...q("b"),hints:["try"],steps:[{text:"method"}]};
  const before={question:"b",from:"lesson",stage:"example",source:"first",common:[],group:"guided",text:"shown"};
  const check=(rows,record,question=item)=>checkExampleDecisions([],rows,record,new Map([["b",question]]));
  const fresh=check([before],{});
  assert.deepEqual(fresh.pending,["b"]);
  const saved={b:{digest:fresh.rows[0].digest,reason:"Different operation",decision:"compare",watch:["lesson/example/first"]}};
  assert.deepEqual(check([before],saved).pending,[]);
  assert.deepEqual(check([before],saved,{...item,steps:[{text:"new method"}]}).pending,["b"]);
  assert.deepEqual(check([{...before,text:"new answer"}],saved).pending,["b"]);
  assert.equal(check([{...before,source:"second"}],saved).rows[0].state,"missing-reference");
  assert.deepEqual(check([],saved).removed,["b"]);
});
