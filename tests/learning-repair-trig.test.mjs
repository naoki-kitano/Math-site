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
  assert.equal(items.length,25);
  const unitArcs=items.map(q=>task(q,'angle')).filter(input=>input.given==='unit');
  assert.ok(unitArcs.some(u=>u.radius===2)&&unitArcs.some(u=>u.radius===5));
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
const {pointFromParts,poleAngles,specialPoint,quadrant,triangle}=await loadContent('../lib/trig-point');
const {sameReviewSkill}=await loadContent('foundation-links');
test('the axes and the scaling of a reference triangle require separate independent answers',()=>{
  const items=cases('unit');
  assert.equal(items.length,22);
  const q=s=>items.find(v=>v.id==='trig-unit-circle-'+s+'-v1');
  for(const suffix of ['ready-top','practice-bottom','practice-left']){
    assert.equal(sameReviewSkill(q(suffix),q('practice-quarter')),false);
  }
  assert.equal(sameReviewSkill(q('practice-quarter'),q('practice-third')),true);
  assert.equal(sameReviewSkill(q('practice-bottom'),q('practice-left')),false);
  assert.equal(sameReviewSkill(q('ready-top'),q('practice-bottom')),true);
  const alternate=key=>items.find(a=>a.pairedReviewOf===q(key).id);
  const above=alternate("practice-bottom"),right=alternate("practice-left");
  assert.equal(task(above,"unit").degrees,-270);
  assert.ok(above.prompt.includes(piRatio(-270)));
  assert.ok(above.steps[0].text.includes("時計回り"));
  assert.ok(above.steps[0].text.includes("P(0,1)"));
  assert.match(above.answer,/正接は定義されません/);
  assert.equal(task(right,"unit").degrees,360);
  assert.ok(right.prompt.includes(piRatio(360)));
  assert.ok(right.steps[0].text.includes("反時計回りに一周"));
  assert.ok(right.steps[0].text.includes("P(1,0)"));
  assert.match(right.answer,/正接 \$0\$/);
  assert.throws(()=>pointFromParts([4,4,6]));
  assert.throws(()=>pointFromParts([0,0,0]));
  for(const item of items){
    const v=task(item,'unit');
    if(v.kind==='signs'){
      const {from,to,c,s,tan}=quadrant(v.quadrant);
      for(let i=1;i<64;i++){
        const a=from+(to-from)*i/64;
        assert.equal(c,Math.cos(a)<0?'-':'+');
        assert.equal(s,Math.sin(a)<0?'-':'+');
        assert.equal(tan,Math.tan(a)<0?'-':'+');
      }
    }else if(v.kind==='poles'){
      assert.deepEqual(poleAngles(v.symmetric),v.symmetric?[-90,90]:[90,270]);
    }else{
      const p=v.kind==='given'?pointFromParts(v.point):specialPoint(v.degrees);
      near(p.x*p.x+p.y*p.y,1);
      assert.equal(p.tan===null,p.x===0);
      if(v.kind==='special'&&v.degrees%90!==0){
        const {x,y,r}=triangle(v.degrees);
        for(let i=0;i<=25;i++){
          const k=1-i/25+i/(25*r);
          near(Math.hypot(x*k,y*k),k*r);
          near(x*k/(k*r),p.x);
          near(y*k/(k*r),p.y);
        }
      }
    }
  }
});
test('the signs of the projected coordinates include the quadrant, with exact poles',()=>{
  for(let d=-720;d<=720;d+=15){
    if(d%30!==0&&d%45!==0){assert.throws(()=>specialPoint(d));continue}
    const a=d*Math.PI/180,{x,y,c,s,tan}=specialPoint(d);
    near(x,Math.cos(a));near(y,Math.sin(a));
    assert.equal(x===0,d%180!==0&&d%90===0);
    assert.equal(y===0,d%180===0);
    assert.equal(c.startsWith('-'),x<0);
    assert.equal(s.startsWith('-'),y<0);
    if(d%90===0&&d%180!==0)assert.equal(tan,null);
    else assert.equal(tan.startsWith('-'),x*y<0);
  }
});
const {changeAt,numericChange}=await loadContent('../lib/point-change');
test('reflections bisect perpendiculars and rotations preserve the unit length through the whole arc',()=>{
  const items=cases('change');
  const moves=items.flatMap(q=>q.steps.map(s=>s.drawing).filter(d=>d?.kind==='change'));
  assert.equal(items.length,17);
  assert.equal(moves.length,19);
  const vias=new Set();
  for(const {task} of moves){
    const {p,q,via,angle,foot:[mx,my]}=changeAt(task,0);
    vias.add(via);
    near(p.x*p.x+p.y*p.y,1);
    near(q.x*q.x+q.y*q.y,1);
    if(via==='vertical'){near(mx,0);near(q.y,p.y)}
    if(via==='horizontal'){near(my,0);near(q.x,p.x)}
    if(via==='complement'){near(mx,my);near(q.x,p.y);near(q.y,p.x)}
    if(via==='quarter'){near(q.x,-p.y);near(q.y,p.x)}
    if(task.kind==='value'){
      const d=numericChange(task).degrees*Math.PI/180;
      near(q.x,Math.cos(d));near(q.y,Math.sin(d));
      if(task.ask.includes('tan')){assert.ok(q.x);near(q.y/q.x,Math.tan(d))}
    }
    for(let i=0;i<=32;i++){
      const t=i/32,[x,y]=changeAt(task,t).end;
      if(angle){
        near(Math.hypot(x,y),1);
        near(p.x*x+p.y*y,Math.cos(angle*t));
        near(p.x*y-p.y*x,Math.sin(angle*t));
      }else{
        near((x-p.x)*(q.y-p.y),(y-p.y)*(q.x-p.x));
        near(Math.hypot(x-mx,y-my),Math.abs(t-.5)*Math.hypot(q.x-p.x,q.y-p.y));
      }
      if(i===32){near(x,q.x);near(y,q.y)}
    }
  }
  assert.deepEqual([...vias].sort(),['complement','cycle','half','horizontal','quarter','vertical']);
  assert.throws(()=>numericChange({via:'half',source:90,ask:'tan'}));
  const turn=items.find(q=>q.id==='review-trig-angle-change-practice-turn-v1');
  assert.match(turn.steps[0].text,/2\\pi=/);
  assert.equal(turn.steps[1].drawing.task.via,'cycle');
});
const {constraint,signChoice}=await loadContent('../lib/choose-sign');
test('a known coordinate or slope leaves two points and exactly one is inside the given interval',()=>{
  const items=cases('sign');
  assert.equal(items.length,10);
  for(const item of items){
    const v=task(item,'sign');
    const {x,y,angle,quadrant:q,candidate:[u,w],signed,other}=signChoice(v);
    assert.ok(item.prompt.includes(angle));
    const {from,to}=quadrant(q);
    const within=(x,y)=>{const t=(Math.atan2(y,x)+2*Math.PI)%(2*Math.PI);return from<t&&t<to};
    assert.ok(within(x,y)&&!within(u,w));
    near(Math.hypot(x,y),1);
    near(Math.hypot(u,w),1);
    if(v.given==='tan')near(y/x,w/u);
    else if(v.given==='sin')near(y,w);
    else near(x,u);
    assert.equal(signed.startsWith('-'),(v.given==='cos'?y:x)<0);
    assert.equal(other,signed.startsWith('-')?signed.slice(1):'-'+signed);
    for(let t=0;t<=100;t++){
      const {start:[a,b],end:[c,d],wedge,visible,selected}=constraint(v,t/100);
      near((x-a)*(d-b),(y-b)*(c-a));
      near((u-a)*(d-b),(w-b)*(c-a));
      assert.equal(visible,t>=34);
      assert.equal(selected,t>=88);
      assert.ok(wedge>=0&&wedge<=Math.PI/2);
    }
    const lines=item.steps.map(s=>(s.tex??'')+s.text).join('|');
    assert.ok(lines.includes(signed));
    if(v.given==='tan')assert.match(lines,/\\cos\\theta\\ne0/);
    else if(v.onlySign)assert.ok(lines.includes('象限'));
  }
  assert.throws(()=>signChoice({legs:[0,1],given:'sin'}));
  assert.throws(()=>signChoice({legs:[3,3],given:'tan'}));
});
test('rewriting a square, distributing a product and dividing by a nonzero factor are not interchangeable',async()=>{
  const {divisionParts}=await loadContent('../lib/factor-division');
  const items=cases('trig-cancel');
  assert.equal(items.length,5);
  for(const q of items){
    const step=q.steps.find(s=>s.drawing),{common,upper,lower,domain,result}=divisionParts(task(q,'trig-cancel'));
    assert.equal(common,upper);
    if(lower){
      assert.equal(common,'\\sin\\theta');
      assert.equal(lower,'\\cos\\theta');
      assert.equal(result,m`\frac{\sin\theta}{\cos\theta}`);
      assert.ok(domain.split(',\\quad ').every(test=>q.prompt.includes(test)));
      assert.ok(step.tex.includes(result)&&q.steps.at(-1).tex===result+'=\\tan\\theta');
      continue;
    }
    assert.equal(result,common);
    assert.equal(lower,null);
    assert.equal(domain,common+'\\ne0');
    assert.ok(q.prompt.includes(domain)&&step.tex.includes(domain));
    assert.equal(step.drawing.workingTex,'');
    assert.ok(q.steps.at(-2).tex.includes(common.replace('\\theta','^2\\theta')));
  }
  const find=id=>questionBank.find(v=>v.id==='trig-identities-'+id+'-v1');
  const proof=find('practice-product-identity');
  for(const other of ['review-identity','guided-cancel','practice-ratio-identity']){
    assert.equal(sameReviewSkill(proof,find(other)),false);
  }
  assert.equal(sameReviewSkill(find('guided-sign'),find('practice-sine-given')),false);
});
test("a shifted sine uses the same displacement for its formula, shortest path and point labels",async()=>{
  const {sineTranslation}=await loadContent("../lib/wave-math");
  const questions=cases("shift");
  assert.equal(questions.length,2);
  assert.deepEqual(questions.map(q=>task(q,"shift").degrees).sort((x,y)=>x-y),[-90,135]);
  for(const q of questions){
    const spec=task(q,"shift");
    const {ticks,offset,input,output,argument,value,other,direction,size}=sineTranslation(spec);
    const right=spec.degrees>0;
    near(offset,spec.degrees*Math.PI/180);
    assert.ok(Math.abs(offset)<Math.PI);
    assert.equal(size,piRatio(Math.abs(spec.degrees)));
    assert.equal(direction,right?"右":"左");
    assert.equal(argument,piRatio(-spec.degrees));
    assert.equal(value,right?m`-\frac{\sqrt{2}}{2}`:"1");
    assert.equal(other,piRatio(360-Math.abs(spec.degrees)));
    assert.equal(input,"x"+(right?"-":"+")+size);
    assert.equal(output,"u"+(right?"+":"-")+size);
    assert.ok(q.prompt.includes(input)&&q.steps[0].tex.includes(output));
    assert.ok(q.answer.includes(value)&&q.answer.includes(direction));
    for(const deg of [0,90,spec.degrees,90+spec.degrees]){
      const mark=ticks.find(tick=>tick.tex===piRatio(deg));
      assert.ok(mark,deg+"°");
      near(mark.x,Math.PI*deg/180);
    }
  }
  assert.throws(()=>sineTranslation({degrees:180}));
});

test('each quarter turn moves first to its new input, then through the vertical changes',async()=>{
  const {waveData,waveMotion}=await loadContent('../lib/wave-math');
  const waves=cases("wave");
  assert.equal(waves.length,13);
  for(const q of waves){
    const w=task(q,"wave");
    const {a,b,d,fn}=w,{landmarks,period,expr,lo,hi}=waveData(w);
    assert.equal(period,piRatio(360/b));
    assert.ok(q.prompt.includes(expr),q.id);
    assert.deepEqual([lo,hi],[Math.min(...landmarks.map(v=>v.end)),Math.max(...landmarks.map(v=>v.end))]);
    for(let i=0;i<=120;i++){
      const {width,factor,offset}=waveMotion(w,i/120);
      assert.ok(width>0);
      if(factor!==1)near(width,1/b);
      if(offset!==0)near(factor,a);
      for(const [j,p] of landmarks.entries()){
        const x=j*Math.PI/2*width;
        const v=fn==="sin"?Math.sin(x/width):Math.cos(x/width);
        near(v,p.start);
        const y=factor*v+offset;
        if(!i)near(y,p.start);
        if(i===120){
          near(x*b,j*Math.PI/2);
          near(y,a*v+d);
          assert.equal(p.x,piRatio(j*90/b));
          near(y,p.end);
        }
      }
    }
  }
  const {reviewAlternateFor}=await loadContent('../lib/progress');
  for(const id of ["negative","frequency","amplitude"]){
    const key="trig-graphs-practice-"+id+"-v1";
    const a=task(waves.find(q=>q.id===key),"wave");
    const b=task(reviewAlternateFor(key),"wave");
    assert.equal(a.ask,b.ask);
    assert.notEqual(a.fn,b.fn);
  }
});
test('a zero of cosine in the specified interval cuts the tangent into separate pieces',async()=>{
  const {bound,poleData,pieces,poleHeight}=await loadContent('../lib/pole-graph');
  const all=cases("poles");
  assert.equal(all.length,9);
  for(const q of all){
    const u=task(q,"poles"),{b,lo,hi,open}=u;
    const {poles,angle,period,points,ends}=poleData(u);
    assert.equal(period,piRatio(180/b));
    const exact=[];
    for(let i=-10;i<=10;i++){
      const k=1+2*i;
      if((open?k>lo:k>=lo)&&k<hi)exact.push(k);
    }
    assert.deepEqual(poles,exact);
    for(const k of poles){
      near(Math.cos(k*Math.PI/2),0);
      assert.equal(angle(k),piRatio(k*90/b));
      assert.ok(q.steps.at(-1).tex.includes(angle(k)));
    }
    for(const p of points)near(poleHeight(p.k),p.value);
    assert.equal(pieces(ends,1).length,ends.length-1);
    for(let i=0;i<=100;i++)for(const {left,right} of pieces(ends,i/100)){
      assert.ok(left<right&&right<=hi&&left>=lo);
      assert.ok(poleHeight(left)<poleHeight(right));
      assert.ok(poleHeight(left)>=-bound-1e-9&&poleHeight(right)<=bound+1e-9);
      for(const k of exact)assert.ok(left>k||right<k);
    }
  }
  const clipped=all.find(q=>q.id==="trig-synthesis-check-check-review-tangent-graph-v1");
  assert.deepEqual(poleData(task(clipped,"poles")).poles,[-1,1]);
});
test('a circle sweep visits exactly the permitted level or slope, never the right endpoint',async()=>{
  const {circleSolutions,repeatedSolutions,sweepAngle,solutionProgress}=await loadContent('../lib/trig-equation');
  const all=cases("solutions");
  assert.equal(all.length,24);
  let cutCount=0,returns=0;
  assert.throws(()=>circleSolutions({fn:"tan",at:90}));
  for(const item of all){
    const stages=item.steps.filter(s=>s.drawing).map(s=>s.drawing.task);
    for(const {show,cut} of stages){
      const {fn,at}=cut;
      const f=a=>Math[fn](a*Math.PI/180);
      const hits=[];
      for(let i=0;i<360;i++)if(Math.abs(f(i)-f(at))<1e-9)hits.push(i);
      const {angles,coordinate}=circleSolutions(cut);
      assert.deepEqual(angles,hits);
      near(coordinate,f(at));
      if(show==="circle"){
        cutCount++;
        const visits=new Map(hits.map(a=>[a,0]));
        let previous=-1;
        for(let i=0;i<=200;i++){
          const angle=sweepAngle(angles,i/200);
          assert.ok(angle>=previous&&angle<=360);
          if(visits.has(angle))visits.set(angle,visits.get(angle)+1);
          previous=angle;
        }
        near(previous,360);
        assert.ok([...visits.values()].every(k=>k>=25));
      }else{
        returns++;
        const {points,second}=repeatedSolutions(cut);
        assert.deepEqual(second,cut.turns===2?hits.map(a=>a+360):[]);
        assert.deepEqual(points.map(p=>p.a),hits.concat(second));
        for(const {a,u,theta} of points){
          near(f(a),f(at));
          assert.equal(u,piRatio(a));
          assert.equal(theta,piRatio(a,cut.scale*180));
          assert.ok(item.steps.at(-1).tex.includes(theta));
        }
        for(let i=0;i<=100;i++){
          for(const [j,{position,drop}] of solutionProgress(cut,i/100).entries()){
            assert.ok(position<cut.turns*360);
            if(drop>0)near(position,points[j].a);
            if(i===100)near(drop,1);
          }
        }
      }
    }
  }
  assert.equal(cutCount,26);
  assert.equal(returns,7);
});
test('solution diagrams stay with their own decision in both practice and the full answer',async()=>{
  const {loadDisplay}=await import('../scripts/test-display-module.mjs');
  const {answerPicture,answerGraph}=await loadDisplay("ExerciseAnswerDiagram");
  const {renderToStaticMarkup}=await import("react-dom/server");
  const {distinctSteps}=await loadContent('../lib/step-heading');
  const items=questionBank.filter(q=>task(q,'solutions'));
  const both=items.filter(q=>q.steps.filter(s=>s.drawing).length===2);
  assert.equal(both.length,8);
  for(const q of both){
    const steps=distinctSteps(q.steps);
    const seen=answerPicture(q).comparisons;
    assert.deepEqual([...seen.keys()],steps.flatMap((s,i)=>s.drawing?[i]:[]));
    for(const node of seen.values())assert.equal(renderToStaticMarkup(node).match(/<svg\b/g)?.length,1,q.id);
    const full=renderToStaticMarkup(answerGraph(q));
    assert.equal(full.match(/<svg\b/g)?.length,2,q.id);
    assert.doesNotMatch(full,/math-error|katex-error/);
    assert.equal(full.match(/data-time="1"/g)?.length,2,q.id);
  }
});
test('an arc can cross zero while the written interval cannot cross its excluded upper end',async()=>{
  const {bandData,bandSpan,bandAngle}=await loadContent('../lib/trig-band');
  const all=cases("band");
  assert.equal(all.length,24);
  for(const q of all){
    const exercise=task(q,"band");
    const {fn,op,at,twice}=exercise;
    const {points,spans,singles,roots,poles,end}=bandData(exercise);
    assert.equal(end,exercise.half?180:360);
    assert.deepEqual(singles,[]);
    assert.equal(points[0].a,0);
    assert.equal(points.at(-1).a,end);
    assert.equal(points.at(-1).included,false);
    const f=d=>Math[fn](d*Math.PI/180),k=f(at);
    if(twice)assert.match(q.prompt,/2\\(?:sin|cos)/);
    for(const d of poles)assert.equal(fn==='tan'&&d%180===90,true);
    for(const d of roots)near(f(d),k);
    const steps=q.steps.map(s=>s.text+(s.tex||"")).join("");
    if(!spans.length){
      assert.equal(k===1&&op==="gt"||k===-1&&op==="lt",true);
      assert.ok(steps.includes("解はありません"));
    }
    for(const s of spans){
      assert.ok(s.lo<s.hi&&s.lo>=0&&s.hi<=end);
      assert.ok(steps.includes(bandSpan(s)),q.id??q.title);
    }
    for(let i=0;i<=4*end;i++){
      const d=i/4;
      const v=f(d)-k;
      const yes=d!==end&&(fn!=="tan"||d%180!==90)&&
        (Math.abs(v)<1e-10?op.endsWith('e'):op.startsWith('g')?v>0:v<0);
      const hit=spans.filter(s=>(d>s.lo||d===s.lo&&s.left)&&(d<s.hi||d===s.hi&&s.right));
      assert.equal(hit.length,Number(yes),(q.id??q.title)+" / "+d);
      if(points.some(p=>p.a===d))assert.equal(points.find(p=>p.a===d).included,yes);
    }
    const progress=Array.from({length:251},(_,i)=>bandAngle(points,i/250));
    assert.equal(progress.at(-1),end);
    assert.ok(progress.every((v,i)=>v>=0&&v<=end&&(!i||progress[i-1]<=v)));
    for(const p of points)assert.ok(progress.includes(p.a));
  }
  assert.deepEqual(bandData({fn:"cos",op:"gt",at:60}).spans,[
    {lo:0,hi:60,left:true,right:false},{lo:300,hi:360,left:false,right:false}
  ]);
  assert.deepEqual(bandData({fn:"cos",op:"ge",at:0}).singles,[0]);
  assert.deepEqual(bandData({fn:"sin",op:"ge",at:270}).spans,[{lo:0,hi:360,left:true,right:false}]);
  assert.throws(()=>bandData({fn:"tan",op:"lt",at:90}));
});
test('a branch, a pole, a sign and an unattainable height are not interchangeable review tasks',async()=>{
  const {reviewAlternateFor}=await loadContent('../lib/progress');
  const classify=q=>{
    const a=task(q,"band"),level=Math[a.fn](a.at*Math.PI/180);
    const sign=Math.abs(level)<1e-9;
    return a.fn==="tan"?["slope",!!a.half,sign]:[
      "coordinate",!!a.twice,sign,Math.abs(level)===1,
      !sign&&Math.abs(level)<1&&(a.op.startsWith("g")?(a.fn==="cos"?1:0)>level:(a.fn==="cos"?1:0)<level),
    ];
  };
  for(const q of questionBank.filter(q=>!q.pairedReviewOf&&task(q,"band"))){
    const other=reviewAlternateFor(q.id);
    assert.ok(task(other,"band"));
    assert.deepEqual(classify(other),classify(q),q.id);
    assert.notEqual(other.prompt,q.prompt);
  }
});
const {partsAt,turnParts,slopes}=await loadContent("../lib/compound-angle");
test("the signed projections of both legs reach the same unit point throughout each turn",()=>{
  const items=cases("addition");
  assert.equal(items.length,25);
  const signs=new Set();
  for(const q of items){
    const c=task(q,"addition"),{a,b}=turnParts(c);
    for(let i=0;i<=100;i++){
      const t=i/100,{hx,hy,x,y}=partsAt(c,t);
      near(x,Math.cos(a+t*b));
      near(y,Math.sin(a+t*b));
      near(Math.hypot(hx,hy),Math.cos(a));
      near(Math.hypot(x-hx,y-hy),Math.sin(a));
      near(hx*(x-hx)+hy*(y-hy),0);
    }
    const {hx,hy,x,y}=partsAt(c,1);
    if(c.fn==="tan"){
      if("check" in c)near(x,0);
      else if("first" in c){
        const [p,r]=c.first,[s,d]=c.second;
        const value=(p*d+c.sign*s*r)/(d*r-c.sign*s*p);
        near(value,y/x);
        assert.ok(q.answer.includes(slopes(c).answer));
      }else{
        near(y/x,Math.tan((45+c.sign*c.b)*Math.PI/180));
      }
    }else{
      signs.add(c.fn+Math.sign(b));
      if(c.fn==="cos")assert.equal(Math.sign(x-hx),-Math.sign(b));
      else assert.equal(Math.sign(hy),Math.sign(b));
    }
  }
  assert.deepEqual(signs,new Set(["sin1","cos1","sin-1","cos-1"]));
  assert.equal(slopes({fn:"tan",first:[1,2],second:[2,1],sign:1}).answer,null);
});
test("angle choice, tangent validity and known values stay distinct at review",()=>{
  const q=name=>questionBank.find(x=>x.id==="trig-addition-"+name+"-v1");
  const a=q("practice-sine-difference"),b=q("practice-cosine-sum");
  assert.ok(sameReviewSkill(a,q("practice-degree")));
  assert.ok(!sameReviewSkill(a,b));
  assert.ok(!sameReviewSkill(b,q("guided-cosine-difference")));
  assert.ok(!sameReviewSkill(q("ready-tan-denominator"),q("guided-tan-sum")));
  assert.ok(!sameReviewSkill(q("practice-tan-known"),q("practice-tan-difference")));
});
const {halfValues,anglePairs,signedRoot}=await loadContent("../lib/scaled-angle");
test("rotation preserves both candidates and the sign of the half angle",()=>{
  const items=cases("scaled");
  assert.equal(items.length,27);
  const seen=new Set();
  for(const q of items){
    const c=task(q,"scaled");
    seen.add(c.mode);
    const half=["wedge","half"].includes(c.mode);
    const tips=anglePairs(c,1);
    assert.equal(tips.length,c.mode==="value"||c.mode==="slope"?2:1);
    for(const {angle:a,image:b} of tips){
      near(b,a*(half ? .5 : 2));
      const x=Math.cos(a),y=Math.sin(a),u=Math.cos(b),v=Math.sin(b);
      if(c.mode==="wedge"){near(a,c.hi*Math.PI/180);near(b,c.hi*Math.PI/360);}
      if(c.mode==="value"||c.mode==="slope"){
        const p=c.ratio[0]/c.ratio[1];
        near(c.mode==="slope"?y/x:c.given==="sin"?y:x,p);
        near(u,Math.cos(tips[0].image));
        if(c.mode==="slope")near(v,Math.sin(tips[0].image));
      }
      if(c.mode==="double"){
        const [p,z,r]=c.point;
        near(x,p/r);near(y,z/r);
        near(v,2*p*z/r**2);near(u,(p*p-z*z)/r**2);
      }
      if(c.mode==="exists")assert.equal(Math.abs(u)<1e-9,c.angle!==90);
      if(c.mode!=="half")continue;
      const [p,z]=c.cos;
      near(x,p/z);near(v**2,(z-p)/(2*z));near(u**2,(z+p)/(2*z));
      assert.equal(u<0,c.below);
      assert.ok(v>0);
      const values=halfValues(c);
      assert.equal(values.cos.startsWith("-"),c.below);
      assert.equal(values.tan.startsWith("-"),c.below);
      assert.ok(!values.sin.startsWith("-"));
    }
  }
  assert.equal(seen.size,6);
  assert.equal(signedRoot(4,9,true),m`-\frac{2}{3}`);
  assert.equal(signedRoot(8,9,true),m`-\frac{2\sqrt{2}}{3}`);
  assert.equal(signedRoot(4,8),m`\frac{\sqrt{2}}{2}`);
  assert.equal(signedRoot(3,1),m`\sqrt{3}`);
});

test('synthesizing follows both signs, shifted heights and the stated interval',async()=>{
  const {coefficients,heightValue,extrema,intersections}=await loadContent('../lib/harmonic-angle');
  const harmonic=cases("harmonic");
  assert.equal(harmonic.length,19);
  const value=v=>({"1":1,"-1":-1,"2":2,"-2":-2,"\\sqrt2":Math.SQRT2,"-\\sqrt2":-Math.SQRT2,"\\sqrt3":Math.sqrt(3),"-\\sqrt3":-Math.sqrt(3)})[v];
  const quarters=new Set();
  const point=t=>t*Math.PI/180;
  for(const q of harmonic){
    const input=task(q,"harmonic"),{mode,phase}=input;
    const {a,b,R,cos,sin,r}=coefficients(input);
    const x=value(a),y=value(b);
    assert.ok(q.prompt.includes(coefficients(input).value),q.prompt);
    near(Math.hypot(x,y),value(R));near(value(R),r);
    near(x/r,Math.cos(point(phase)));near(y/r,Math.sin(point(phase)));
    assert.equal(x<0,cos.startsWith("-"));assert.equal(y<0,sin.startsWith("-"));
    if(mode==='combine'){
      quarters.add([Math.sign(x),Math.sign(y)].join(","));
      assert.ok(q.steps.at(-1).tex.includes(coefficients(input).combined));
      continue;
    }
    const end=input.end??360;
    const original=t=>x*Math.sin(point(t))+y*Math.cos(point(t));
    // The current examples have their critical angles and intersections at
    // exact integer degrees. Scan the original function, not the transformed one.
    const sampled=[];
    for(let k=0;k<=end*4;k++){
      const t=k/4;
      if(t===360&&mode!=="unrestricted")continue;
      const h=original(t);near(h,heightValue(input,t));sampled.push([t,h]);
    }
    const visits=level=>sampled.filter(([,h])=>Math.abs(h-level)<1e-8).map(([t])=>t);
    if(mode==="roots"){
      const {roots,target}=intersections(input);
      near(target,input.level==="sqrt3"?Math.sqrt(3):input.level);
      assert.deepEqual(roots,visits(target));
      assert.ok(roots.every(n=>n>=0&&n<360));
    }else{
      const {max,min,top,bottom}=extrema(input);
      assert.deepEqual(max,visits(value(top)));
      assert.deepEqual(min,visits(value(bottom)));
      assert.ok(sampled.every(([,h])=>h<value(top)+1e-8&&h>value(bottom)-1e-8));
    }
  }
  assert.equal(quarters.size,4);
  const [reflected,,eq]=lessons.find(l=>l.slug==='trig-synthesis').examples;
  const intro=coefficients({phase:30});
  const example=coefficients(task(reflected,"harmonic"));
  assert.equal(example.a,"-"+intro.a);
  assert.equal(example.b,intro.b);
  assert.equal(example.R,intro.R);
  assert.match(reflected.steps[2].text,/第2象限/);
  assert.ok(reflected.steps[3].text.includes(m`\pi-\frac\pi6=\frac{5\pi}6`));
  const answers=intersections(task(eq,'harmonic'));
  assert.deepEqual(answers.all,[0,90,360]);
  assert.deepEqual(answers.roots,[0,90]);
  const restricted=harmonic.find(q=>q.id==='trig-synthesis-check-review-synthesis-range-v1');
  const {max,top}=extrema(task(restricted,'harmonic'));
  assert.deepEqual(max,[30]);assert.equal(top,m`\sqrt3`);
  assert.doesNotMatch(restricted.answer,/最大値\s*\$2\$/);
  assert.throws(()=>intersections({mode:"roots",phase:45,level:"sqrt3"}));
});
