import test from 'node:test';
import assert from 'node:assert/strict';
import {loadContent} from '../scripts/content-module.mjs';
const {questionBank,lessons}=await loadContent('lessons');
const {piRatio,turn,sector,sameLength}=await loadContent('../lib/radians');
const m=String.raw;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} vs ${b}`);
const task=(q,key)=>q.steps.find(s=>s.drawing?.kind===key)?.drawing.task;
const cases=key=>[...questionBank,...lessons.flatMap(l=>l.examples)].filter(q=>task(q,key));

test('one radius is bent without stretching, then scaled at constant angle',()=>{
  for(let i=0;i<=200;i++){
    const t=i/200;
    for(const growing of [false,true]){
      const {c,r,tip,start,u}=sameLength(t,growing);
      near(r,growing?44+44*t:88);
      near(Math.hypot(c[0]-start[0],c[1]-start[1]),r);
      const chord=Math.hypot(tip[0]-start[0],tip[1]-start[1]);
      near(u?2*r/u*Math.asin(chord*u/(2*r)):chord,r);
      if(growing||t===1){
        near(Math.atan2(c[1]-tip[1],tip[0]-c[0]),1);
        near(Math.hypot(tip[0]-c[0],tip[1]-c[1]),r);
      }
    }
  }
});

test('angle conversion, direction and arc or area use one exact fraction of a turn',()=>{
  assert.equal(piRatio(-135),m`-\frac{3\pi}{4}`);
  assert.equal(piRatio(180),m`\pi`);
  assert.equal(piRatio(0),'0');
  assert.equal(piRatio(390),m`\frac{13\pi}{6}`);
  assert.throws(()=>piRatio(30.1));
  assert.throws(()=>turn({kind:'turn',degrees:750,ask:'wrap'}));
  assert.throws(()=>sector({kind:'sector',radius:0,given:'arc',arcPi:2,ask:'inverse'}));
  const items=cases('angle');
  assert.equal(items.length,24);
  const arcs=new Set();
  for(const q of items){
    const input=task(q,'angle');
    const lines=q.steps.map(s=>s.tex).join('\n');
    if(input.kind==='turn'){
      const {angle,positive,wrap,converted,result,original}=turn(input);
      near(Math.abs(angle-positive),wrap?2*Math.PI:0);
      near(Math.sin(angle),Math.sin(positive));
      near(Math.cos(angle),Math.cos(positive));
      assert.ok(positive>=0&&positive<2*Math.PI);
      assert.ok(q.prompt.includes(original)&&lines.includes(converted)&&lines.includes(result),q.prompt);
    }else{
      const {arc,area,theta,angle}=sector(input);
      assert.ok(angle>0&&angle<2*Math.PI);
      const r=input.radius;
      if(input.given==='arc'){
        near(angle*r,Math.PI*input.arcPi);
        assert.ok(lines.includes(theta));
      }else if(input.given==='unit'){
        assert.equal(arc,String(r));
      }else{
        assert.equal(arc,piRatio(r*input.degrees));
        assert.equal(area,piRatio(r*r*input.degrees,360));
      }
      if(input.ask!=='area') {
        const signature=r+':'+arc;
        assert.ok(!arcs.has(signature),signature);
        arcs.add(signature);
        if(input.given!=='arc')assert.ok(lines.includes(arc));
      }
      if(input.ask!=='arc')assert.ok(lines.includes(area));
    }
  }
});
