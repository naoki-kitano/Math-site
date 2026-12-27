import assert from "node:assert/strict";
import test from "node:test";
import {loadContent} from "../scripts/content-module.mjs";

const {cuboidPlanes,pyramidPlanes}=await loadContent("../lib/section-geometry");
const between=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} should equal ${b}`);
const right=(a,b,c)=>near((a[0]-b[0])*(c[0]-b[0])+(a[1]-b[1])*(c[1]-b[1]),0);

test("AC passes from hypotenuse to leg without rescaling, then receives the projection of AG",()=>{
  const last=cuboidPlanes(3);
  for(let i=0;i<=300;i++){
    const t=i/100;
    const {a,b,c,g,scale,foot,pitch,points}=cuboidPlanes(t);
    near(between(a,c),15*last.scale);
    near(a[1],c[1]);
    near(c[0],g[0]);
    near(between(c,g),8*scale*Math.cos(pitch));
    near(b[1]-a[1],7.2*scale*Math.sin(pitch));
    near(between(a,b),between(points.D,c));
    near(between(points.D,points.H),between(c,g));
    if(t>=2){
      near(foot[0],g[0]);
      near(between(c,foot),(3-t)*8*scale);
      near(between(g,foot),(t-2)*8*scale);
    }
  }
  const plan=cuboidPlanes(1),section=cuboidPlanes(2);
  right(plan.a,plan.b,plan.c);
  near(between(plan.a,plan.b),9*plan.scale);
  near(between(plan.b,plan.c),12*plan.scale);
  right(section.a,section.c,section.g);
  near(between(section.a,section.g),17*section.scale);
  near(between(last.c,last.foot),0);
});

test("VOM and VOA use the same VO. The moving point remains on the edge from M to A",()=>{
  const left=pyramidPlanes(1),rightView=pyramidPlanes(3);
  for(let i=0;i<=300;i++){
    const {a,b,c,d,p,m,o,v,travel,scale,pitch}=pyramidPlanes(i/100);
    for(const k of [0,1]){
      near(m[k],(a[k]+b[k])/2);
      near(o[k],(a[k]+c[k])/2);
      near(o[k],(b[k]+d[k])/2);
      near(p[k],m[k]+travel*(a[k]-m[k]));
    }
    near(between(v,o),4*scale*Math.cos(pitch));
  }
  for(const view of [left,rightView]){
    const {o,v,p,scale}=view;
    near(between(left.o,o),0);
    near(between(left.v,v),0);
    near(between(v,o),4*scale);
    right(v,o,p);
    near(between(o,p),(view===left?3:3*Math.SQRT2)*scale);
    near(between(v,p),(view===left?5:Math.sqrt(34))*scale);
  }
});

test("an operation first needed in the second example follows the first guided exercise, including after repair",async()=>{
  const {lessons,exercises,exerciseById}=await loadContent("lessons");
  const {lessonPath,afterRepair}=await loadContent("../lib/lesson-layout");
  for(const slug of ["m1-space-triangles","m1-trig-sides-angles"]){
    const lesson=lessons.find(l=>l.slug===slug);
    const bank=exercises.filter(q=>q.lesson===lesson.slug);
    const path=lessonPath(lesson,bank,true);
    assert.deepEqual(path.tasks.map(t=>t.id),[
      ...(slug==="m1-trig-sides-angles"?["warmup"]:[]),
      "basics","example-0","guided-0","operation","example-1","guided-1","practice","help"
    ]);
    const last=path.pairs[0].at(-1);
    assert.deepEqual(afterRepair(lesson,bank,path,"guided-0",last,[],exerciseById),{task:"operation"});
    assert.throws(()=>lessonPath({...lesson,operationAt:{example:"unknown",position:"before"}},bank,true),/Operation/);
    assert.throws(()=>lessonPath({...lesson,examples:[...lesson.examples,lesson.examples[1]]},bank,true),/Operation/);
  }
});
