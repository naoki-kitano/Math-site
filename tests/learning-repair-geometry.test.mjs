import test from 'node:test';
import assert from 'node:assert/strict';
import {loadContent} from '../scripts/content-module.mjs';

const {placeLabels,arcStrokes}=await loadContent('../lib/diagram-labels');
const {cubeSection}=await loadContent('../lib/cube-section');
const {cube,project,hiddenCorner,edges}=await loadContent('../lib/cube-view');
const {sortingPositions,durationTiles}=await loadContent('../lib/data-motion');
const {spaceFigure}=await loadContent('../../tests/fixtures/space-figures');
const {compassPath}=await loadContent('../lib/compass');
const close=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,`${a} differs from ${b}`);
const dist=(p,q)=>Math.hypot(...p.map((x,i)=>x-q[i]));
const closePoint=(p,q)=>close(dist(p,q),0);
const midpoint=(p,q)=>p.map((v,i)=>(v+q[i])/2);
const diff=(p,q)=>p.map((v,i)=>v-q[i]);
const dot=(p,q)=>p.reduce((s,v,i)=>s+v*q[i],0);

test('a label can leave the crossing of a circle and the extended chord without touching another name',()=>{
  const positions=placeLabels({
    width:320,height:300,
    dots:[[160,108],[160,192],[118,150],[202,150]],
    circles:[{center:[118,150],radius:42*Math.SQRT2},{center:[202,150],radius:42*Math.SQRT2}],
    lines:[[[160,66],[160,234]],[[34,192],[286,192]],[[118,66],[118,234]]],
    reserved:[{center:[137,52],width:22,height:22}],
  },[[160,192],[160,108]].map(anchor=>({anchor,offset:[0,-24],width:26,height:21})));
  for (const [x,y] of positions) {
    assert.ok(Math.abs(x-160)>14,'chord through a name');
    assert.ok(Math.abs(y-192)>11,'axis through a name');
    assert.ok(Math.abs(x-118)>13);
    for(const cx of [118,202]) {
      const dx=Math.abs(x-cx),dy=Math.abs(y-150);
      assert.ok(Math.hypot(Math.max(0,dx-13),Math.max(0,dy-10.5))>42*Math.SQRT2||
                Math.hypot(dx+13,dy+10.5)<42*Math.SQRT2);
    }
  }
  assert.ok(positions[0][1]>positions[1][1]);
});

test('compass arcs use mathematical angles and block names only along the visible trace',()=>{
  const q=arcStrokes([80,80],40,0,Math.PI/2);
  closePoint(q[0][0],[120,80]);
  closePoint(q.at(-1)[1],[80,40]);
  const drawing={width:160,height:160,dots:[[80,80]],lines:q};
  const label=offset=>({anchor:[80,80],offset,width:16,height:17});
  const [clear,moved]=placeLabels(drawing,[label([-29,-29]),label([29,-29])]);
  closePoint(clear,[51,51]);
  assert.ok(dist(moved,[109,51])>8);
  assert.ok(compassPath(80,80,40,[[0,90]]).endsWith('80 40'));
});

function onCompass(point,circle) {
  close(dist(point,circle.center),circle.radius);
  const [x,y]=diff(point,circle.center),deg=Math.atan2(y,x)*180/Math.PI;
  assert.ok(!circle.arcs||circle.arcs.some(([a,b])=>[deg-360,deg,deg+360].some(t=>t>=a&&t<=b)), 'intersection outside visible trace');
}

test('each construction draws the two actual intersections used in its argument',()=>{
  const perpendicular=spaceFigure('ma-construction-perpendicular',0);
  const {P,H,A,B,X,Y}=perpendicular.points;
  for(const end of [A,B])onCompass(end,perpendicular.circles[0]);
  closePoint(H,midpoint(A,B));
  close(dot(diff(H,P),diff(A,B)),0);
  for(const c of perpendicular.circles.slice(1))for(const end of [X,Y])onCompass(end,c);
  const parallel=spaceFigure('ma-construction-perpendicular',1);
  const p=parallel.points;
  closePoint(p.P,midpoint(p.A,p.B));
  for(const end of [p.A,p.B])onCompass(end,parallel.circles[0]);
  for(const c of parallel.circles.slice(1))for(const end of [p.C,p.D])onCompass(end,c);
  close(dot(diff(p.A,p.B),diff(p.C,p.D)),0);
  close(dot(diff(p.A,p.B),diff(p.L,p.N)),0);
  closePoint(p.P,midpoint(p.C,p.D));
  assert.notEqual(p.P[1],p.H[1]);
  const angle=spaceFigure('ma-construction-bisectors',1);
  const q=angle.points;
  for(const end of [q.P,q.Q])onCompass(end,angle.circles[0]);
  for(const c of angle.circles.slice(1))onCompass(q.R,c);
  close(dist(q.P,q.R),dist(q.Q,q.R));
  close(dist(q.O,q.P),dist(q.O,q.Q));
});

test('the two cube sections share the projected edge midpoints with the worked examples',()=>{
  for (const parallel of [false,true]) {
    const view=cubeSection(parallel),p=view.points;
    const model={A:cube[0],B:cube[1],C:cube[2],D:cube[3],E:cube[4],F:cube[5],G:cube[6],H:cube[7]};
    const pairs=parallel?['AE','BF','CG','DH']:['AB','AD','AE'];
    const example=spaceFigure('ma-solid-sections',Number(parallel));
    assert.deepEqual(p,example.points);
    const cut=pairs.map(([a,b],i)=>{
      closePoint(p[view.cut[i]],midpoint(p[a],p[b]));
      return midpoint(model[a],model[b]);
    });
    for(const [i,from] of cut.entries()){
      const to=cut[(i+1)%cut.length],prev=cut[(i+cut.length-1)%cut.length];
      close(dist(from,to),parallel?1:Math.SQRT1_2);
      if(parallel)close(dot(diff(to,from),diff(prev,from)),0);
      // Each cut edge lies on a face of the solid.
      assert.ok(from.some((v,j)=>(v===0||v===1)&&v===to[j]));
    }
    assert.equal(new Set([...view.visible,...view.hidden].map(x=>x.slice().sort().join(''))).size,12);
    assert.ok(view.hidden.every(e=>e.includes('G')));
    const [a,b]=diff(p.Q,p.P),[c,d]=diff(p.R,p.P);
    assert.ok(Math.abs(a*d-b*c)>2,'avoid a nearly collapsed projection');
  }
});

test('at both camera positions the back edges face away and AB and CG are skew',()=>{
  const [A,B,C,,,,G]=cube;
  assert.equal(A[1],B[1]);
  assert.equal(C[1],G[1]);
  assert.notEqual(A[1],C[1]);
  close(dot(diff(A,B),diff(G,C)),0);
  for (const yaw of [.57,.25,-.25,-.63]) {
    const eye=[-Math.sin(yaw),-Math.cos(yaw),-40/81];
    const corner=hiddenCorner(yaw);
    const back=cube[corner];
    closePoint(project(back,yaw),project(back.map((v,i)=>v+eye[i]),yaw));
    assert.ok(cube.every(v=>dot(diff(v,back),eye)>=0));
    assert.equal(edges.filter(e=>e.includes(corner)).length,3);
    const [a,b,c]=[A,B,C].map(p=>project(p,yaw));
    if(yaw>0)assert.ok(a[0]<c[0]&&c[0]<b[0]);
    else assert.ok(c[0]>b[0]);
  }
});

test('sorting never hides the middle values of a half, including tied observations',()=>{
  for(const values of [[9,1,7,4,6,2,8,3],[8,1,5,2,7,4,9],[2,1,2,1]]) {
    const j=values.length===8;
    const layout=j?{left:25,step:38,startY:76,endY:76,centerY:76,gap:34}:
      {left:40,step:40,startY:37,endY:59,centerY:61,gap:36};
    for(let f=0;f<=200;f++){
      const rows=sortingPositions(values,f/200,layout);
      for(const [i,row] of rows.entries()){
        assert.ok(row.x>=14&&row.x<=306&&row.y>=14&&row.y<=150);
        for(const other of rows.slice(i+1)){
          assert.ok(Math.hypot(row.x-other.x,row.y-other.y)>30);
          if(row.value===other.value)assert.ok(row.x<other.x);
        }
      }
    }
    const ordered=sortingPositions(values,1,layout).sort((a,b)=>a.x-b.x).map(p=>p.value);
    assert.deepEqual(ordered,[...values].sort((a,b)=>a-b));
    if(j){close((ordered[1]+ordered[2])/2,2.5);close((ordered[5]+ordered[6])/2,7.5);}
  }
});

test('the histogram keeps one visible tile per person, with the left endpoint included',()=>{
  for(let f=0;f<=200;f++){
    const tiles=durationTiles(f/200);
    assert.equal(tiles.length,12);
    for (const [i,item] of tiles.entries()) {
      for (const other of tiles.slice(i+1)){
        assert.ok(Math.abs(item.x-other.x)>(item.width+other.width)/2||Math.abs(item.y-other.y)>21);
      }
      if(f===200){
        assert.ok(item.bin*5<=item.value&&item.value<(item.bin+1)*5);
        close(item.x,55+50*item.bin);
        close(item.y,109-22*item.level);
      }
    }
  }
  assert.deepEqual([...Map.groupBy(durationTiles(1),v=>v.bin).values()].map(a=>a.length),[1,3,3,3,2]);
});

const {boxScene,cubeVertices,movesBox}=await loadContent('../lib/box-geometry');
const {questionBank,lessons}=await loadContent('lessons');
const {localRepairFor}=await loadContent('local-repair');
const boxes=questionBank.filter(q=>q.steps.some(s=>s.drawing?.kind==="box"));
const boxExamples=lessons.flatMap(l=>l.examples).filter(e=>e.steps.some(s=>s.drawing?.kind==="box"));

test('box statements, working, guided questions, chapter copies and diagrams share all givens',()=>{
  const match=q=>/^(?:ma-space-lines(?:-planes)?|ma-space-angle-distance|ma-solid-sections|ma-space-construction-check)$/.test(q.lesson)
   &&/(?:edge-position|diagonal-position|line-plane|two-planes|space-distance|space-projection|corner-section|parallel-section)$/.test(q.family);
  assert.deepEqual(questionBank.filter(match).map(q=>q.id).sort(),boxes.map(q=>q.id).sort());
  assert.ok(boxExamples.length>=8);
  for(const q of [...boxes,...boxExamples]){
    const item=q.steps.find(s=>s.drawing?.kind==="box").drawing.task,proof=q.steps.map(step=>step.text).join("");
    const has=term=>assert.ok(q.prompt.includes(term),q.id+" "+term);
    if(item.kind==="projection"){
      has(item.bottom+item.top);
      const [x,y,z]=cubeVertices[item.top];
      assert.equal(z,1);
      assert.deepEqual(cubeVertices[item.foot],[x,y,0]);
      assert.notEqual(item.bottom,item.foot);
      assert.ok(proof.includes("\\angle "+item.top+item.bottom+item.foot),q.id);
    }else if(item.kind==="distance"){
      has("AB="+item.base+",AE="+item.height);
      assert.ok(proof.includes("="+Math.sqrt(item.base**2+item.height**2)+"$"),q.id);
      assert.ok(proof.includes("EA="+item.height+"$"),q.id);
    }else if(item.kind==="section"){
      has("一辺 $"+item.side+"$");
      has(item.parallel?"縦の四辺":"$P,Q,R$");
      if(!item.parallel){
        has("立方体");has("$AB,AD,AE$");has("中点を順に $P,Q,R$");
        for(const plane of ["ABD","ADE","AEB"])assert.ok(proof.includes(plane),q.id);
      }
    }else if(item.kind==="line-plane"){
      has(item.edge);has(item.face);
      assert.ok(proof.includes("平行")||proof.includes("含まれ")||proof.includes("垂直"));
    }else{
      has(" $"+item.first+"$");has(" $"+item.second+"$");
      if(q.prompt.includes("端点を共有しない")){
        has("底面は $ABCD$");
        if(item.second[1].match(/[EFGH]/))has("$"+item.second[0]+"$ の真上が $"+item.second[1]+"$");
      }
      if(item.kind==="planes"){
        has("直方体");
        const common=[...item.first].filter(v=>item.second.includes(v));
        assert.ok(proof.includes(common.length?"垂直":"平行"));
      }else{
        const [a,b,c,d]=[...item.first,...item.second].map(k=>cubeVertices[k]);
        const u=diff(b,a),v=diff(d,c);
        const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
        const relation=dot(n,n)===0?/平行です/:dot(diff(c,a),n)!==0?/ねじれの位置/:/交わります/;
        assert.match(proof,relation,q.id);
      }
    }
  }
});
test('an oblique line turns to show the acute angle at the given intersection, including alternate edges',()=>{
  const expected={AF:"B",BG:"C",AH:"D"},seen=new Set();
  for(const q of boxes){
    const task=q.steps.find(s=>s.drawing?.kind==="box").drawing.task;
    if(task.kind!=="line-plane")continue;
    const scene=boxScene(task,1),foot=expected[task.edge];
    if(!foot){
      assert.equal(scene.triangle,null,q.id);
      continue;
    }
    const [bottom,top]=task.edge;
    seen.add(task.edge);
    assert.ok(movesBox(task));
    assert.deepEqual(scene.triangle,{kind:"projection",top,bottom,foot});
    assert.ok(q.answer.includes(foot+bottom+top),q.id);
    assert.ok(task.face.includes(bottom)&&task.face.includes(foot));
    const a=scene.screen[bottom],b=scene.screen[foot],c=scene.screen[top];
    const projection=dot(diff(c,a),diff(b,a))/(dist(c,a)*dist(b,a));
    assert.ok(projection>0&&projection<1,q.id);
    close(Math.acos(projection),scene.angle);
    assert.equal(scene.context,0);
  }
  assert.deepEqual([...seen].sort(),Object.keys(expected).sort());
});

test("the hidden vertex does not look like an extra point on the hypotenuse",()=>{
  for(const q of [...boxes,...boxExamples]){
    const task=q.steps.find(s=>s.drawing?.kind==="box").drawing.task;
    if(task.kind!=="distance")continue;
    const {A,B,D,E}=boxScene(task,0).screen;
    const [dx,dy]=diff(B,E),[u,v]=diff(D,E);
    const gap=(dx*v-dy*u)/Math.hypot(dx,dy);
    assert.ok(gap>12,q.id+" corner D lies too close to EB");
    const [x,y]=diff(A,E);
    assert.ok(dx*y-dy*x>0,"D and A are on the same side in this view");
  }
});

test('the rotating view preserves the solid and ends face-on with a true triangle or section',()=>{
  const drawings=[...boxes,...boxExamples].map(q=>q.steps.find(s=>s.drawing?.kind==="box").drawing.task).filter(movesBox);
  assert.ok(drawings.some(d=>d.kind==="section")&&drawings.some(d=>d.kind==="projection")&&drawings.some(d=>d.kind==="distance"));
  for(const task of drawings){
    const before=boxScene(task,0);
    for(let i=0;i<=50;i++){
      const stage=boxScene(task,i/50);
      assert.deepEqual(stage.points,before.points);
      for(const [name,[x,y]] of Object.entries(stage.screen)){
        if(stage.context===0&&!(stage.cut.includes(name)||stage.triangle&&[stage.triangle.foot,stage.triangle.top,stage.triangle.bottom].includes(name)))continue;
        if(stage.guide?.mode==="slice")assert.ok(x>=29&&x<=271&&y>=27&&y<=181,JSON.stringify([task,i,name,x,y]));
        assert.ok(x>5&&x<295&&y>5&&y<203,JSON.stringify([task,i,name,x,y]));
      }
    }
    const {points:p,screen:v,triangle,cut,scale,guide}=boxScene(task,1);
    if(guide?.mode==="drop"){
      const [a,b]=guide.edge,[c,d]=guide.target;
      assert.deepEqual(diff(p[a],p[c]),diff(p[b],p[d]));
      for(const [top,foot] of [[a,c],[b,d]]){
        assert.deepEqual(p[top].slice(0,2),p[foot].slice(0,2));
        assert.ok(p[top][2]>0&&p[foot][2]===0);
      }
      assert.deepEqual(v,before.screen);
    }else if(guide){
      const {origin:o,axis:k,a,b}=guide;
      const u=diff(p[a],p[o]),w=diff(p[b],p[o]),axis=diff(p[k],p[o]);
      for(const [x,y] of [[u,w],[axis,u],[axis,w]])close(dot(x,y),0);
      if(guide.mode==="slice"){
        assert.ok(task.first.includes(o)&&task.first.includes(k)&&task.first.includes(a));
        assert.ok(task.second.includes(o)&&task.second.includes(k)&&task.second.includes(b));
        closePoint(v[o],v[k]);
        close(dot(diff(v[a],v[o]),diff(v[b],v[o])),0,1e-7);
        for(const key of [a,b])close(dist(v[o],v[key])/scale,dist(p[o],p[key]));
      }else{
        assert.ok([o,a,b].every(key=>task.face.includes(key))&&!task.face.includes(k));
        assert.deepEqual(v,before.screen);
      }
    }else if(triangle){
      const {top:a,foot:b,bottom:c}=triangle;
      close(dot(diff(v[a],v[b]),diff(v[c],v[b])),0);
      for(const [l,r] of [[a,b],[b,c],[a,c]])close(dist(v[l],v[r])/scale,dist(p[l],p[r]));
      assert.ok(v[b][1]>v[a][1]);close(v[b][1],v[c][1]);
    }else{
      const pairs=task.parallel?["AE","BF","CG","DH"]:["AB","AD","AE"];
      assert.equal(cut.length,pairs.length);
      for(const [i,key] of cut.entries()){
        const [a,b]=pairs[i],next=cut[(i+1)%cut.length];
        closePoint(p[key],midpoint(p[a],p[b]));
        close(dist(v[key],v[next])/scale,task.parallel?task.side:task.side/Math.SQRT2);
      }
      if(task.parallel)close(dot(diff(v.Q,v.P),diff(v.S,v.P)),0);
    }
  }
});

test('a geometry reminder does not classify the lines being retried as an intermediate fact',()=>{
  for(const prefix of ["","ma-space-construction-check-"]){
    for(const [family,n,hidden] of [["edge",prefix?1:7,prefix?"$AB$ と $DH$":"$AB$ と $CG$"],["diagonal",2,"$FH\\parallel BD$"],["diagonal",3,"$AC$ と $BD$"]]){
      const q=boxes.find(q=>q.id===prefix+"ma-space-lines-"+family+"-position-"+n+"-v1");
      const card=localRepairFor(q);
      const beforeRetry=JSON.stringify(card).replaceAll("\\\\","\\");
      assert.ok(!beforeRetry.includes(hidden),q.id);
      if(family==="diagonal")assert.ok(beforeRetry.includes("$BG$ と $CF$"),q.id);
    }
  }
});

const {distinctSteps}=await loadContent('../lib/step-heading');
const {tangentValue,tangentHeight,heightTex,contactValues,contactSweep}=await loadContent('../lib/tangent-height');
test('a drawing follows its own explanation through the removal of redundant lines',()=>{
  const tasks=[...questionBank,...lessons.flatMap(l=>l.examples)];
  for(const q of tasks){
    const drawings=q.steps.filter(s=>s.drawing).map(s=>s.drawing);
    // Each construction stays with its own decision in examples AND answers.
    // Multiple stages are allowed, but copying the same diagram is not.
    assert.equal(new Set(drawings).size,drawings.length,q.id??q.title);
    assert.equal(new Set(drawings.map(d=>JSON.stringify(d))).size,drawings.length,q.id??q.title);
    assert.deepEqual(distinctSteps(q.steps).flatMap(s=>s.drawing?[s.drawing]:[]),drawings,q.id);
  }
  const drawing={kind:'tangent',task:{p:1,q:0,c:0}};
  const intro={title:'準備',text:'接点と指定点を分けます。'};
  const reason={title:'',text:'高さを比べます。',drawing};
  const same={title:'通過条件',text:reason.text};
  assert.deepEqual(distinctSteps([intro,reason,same]),[intro,{...reason,title:same.title}]);
  assert.deepEqual(distinctSteps([intro,{...intro,drawing}]),[intro,{...intro,drawing}]);
});

const contactCases=questionBank.filter(q=>q.steps.some(s=>s.drawing?.kind==='tangent'));
test('point of tangency and given point are independent. Height at the latter gives all and only the required lines',()=>{
  const counts=new Set();
  assert.ok(contactCases.length>=9);
  for(const item of contactCases){
    const step=item.steps.find(s=>s.drawing),target=step.drawing.task;
    const {p,q,c}=target;
    assert.ok(item.prompt.includes(`(${p},${q})`),item.id);
    assert.ok(item.prompt.includes('y=x^2'+(c?'+'+c:'')+'$'),item.id);
    assert.ok(step.text.includes('x='+p+'$')&&step.text.includes('h='+heightTex(target)+'$'),item.id);
    const roots=contactValues(target),gap=p*p+c-q;
    assert.equal(roots.length,Math.sign(gap)+1);
    counts.add(roots.length);
    for(const t of roots){
      close(tangentHeight(target,t),q);
      const k=2*t,b=c-t*t;
      const line="y="+(k?k+"x":"")+(b>0?(k?"+":"")+b:b?String(b):k?"":"0");
      assert.ok(item.answer.includes(line),item.id+" "+line);
    }
    if(!roots.length)assert.match(item.answer,/存在しません/);
    let previous=-Infinity;
    for(let i=0;i<=200;i++){
      const {t,span,low,high,saved}=contactSweep(target,i/200);
      assert.ok(t>=previous-1e-10);
      previous=t;
      close(tangentValue(target,t,t),t*t+c);
      close(tangentValue(target,t,t+1)-tangentValue(target,t,t-1),4*t);
      close(tangentHeight(target,t),p*p+c-(t-p)**2);
      for(const v of [t*t+c,tangentHeight(target,t),q,0])assert.ok(low<v&&v<high);
      assert.ok(p-span<t&&t<p+span);
      assert.deepEqual(saved,roots.filter(v=>v<=t+1e-9));
      if(i===200)assert.deepEqual(saved,roots);
    }
  }
  assert.deepEqual([...counts].sort(),[0,1,2]);
});

const {confidenceSweep,criticalValue,rounded}=await loadContent('../lib/confidence');
test('two-sided confidence levels are areas. The same quantile sets the two margins around the unchanged sample mean',()=>{
  const density=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
  for(const [n,z] of Object.entries(criticalValue)){
    // Independent composite Simpson integral, without using the normal table.
    const steps=2000;
    let area=density(0)+density(z);
    for(let i=1;i<steps;i++)area+=(i%2?4:2)*density(z*i/steps);
    close(2*area*z/(3*steps),Number(n)/100,2e-12);
  }
  const items=questionBank.filter(q=>q.family.endsWith('interval-confidence'));
  assert.ok(items.length>=8);
  const pairs=new Set();
  for(const q of items){
    const {kind,task}=q.steps[0].drawing;
    assert.equal(kind,'confidence');
    const {from,to}=task;
    assert.notEqual(from,to);
    pairs.add([from,to].join('-'));
    assert.ok(q.prompt.includes("母平均")&&q.prompt.includes("両側")&&q.prompt.includes("正規分布"));
    const givens=Array.from(q.prompt.matchAll(/(\d+)\\%/g),m=>Number(m[1]));
    if(givens.length)assert.deepEqual(givens,[from,to],q.id);
    else assert.ok(to<from,q.id);
    let previous=criticalValue[from];
    for(let i=0;i<=200;i++){
      const {before,current,level,progress}=confidenceSweep(task,i/200);
      close((current.left+current.right)/2,50);
      close(current.right-current.left,2*current.k);
      close(before.k,criticalValue[from]);
      assert.ok((current.k-previous)*(to-from)>=-1e-10);
      previous=current.k;
      if(progress===0)assert.equal(level,from);
      else if(progress===1)assert.equal(level,to);
      else assert.equal(level,null);
      if(i===200){
        close(current.k,criticalValue[to]);
        for(const s of [-1,1])close(50+s*Number(rounded(current.k)),Number(rounded(s<0?current.left:current.right)));
      }
    }
  }
  assert.deepEqual([...pairs].sort(),['90-95','95-90','95-99','99-95']);
});

const {variationPlot,variationSweep}=await loadContent('../lib/variation-motion');
const {variation,polynomialTex}=await loadContent('../lib/polynomial-variation');
const variationCases=questionBank.filter(q=>q.steps.some(s=>s.drawing?.kind==='variation'));

test('the equation, derivative, sign table and the final drawing share the same polynomial for every variation task',()=>{
  const counts=new Map();
  assert.equal(variationCases.length,44);
  assert.equal(variationCases.filter(q=>q.pairedReviewOf).length,2);
  assert.equal(variationCases.filter(q=>q.lesson==="chapter-six-check").length,6);
  assert.throws(()=>variation([1,0,-5,2]),/integer roots/);
  assert.throws(()=>variation([0,0,2,1]),/quadratic or cubic/);
  for(const q of variationCases){
    const steps=distinctSteps(q.steps);
    const {goal,curve}=steps.at(-1).drawing.task;
    assert.equal(goal,q.family);
    counts.set(goal,(counts.get(goal)??0)+1);
    const [a,b,c,d]=curve;
    const f=x=>a*x**3+b*x**2+c*x+d,df=x=>3*a*x**2+2*b*x+c;
    const p=variationPlot(curve);
    assert.ok(q.prompt.startsWith("$f(x)="+polynomialTex(curve)+"$"),q.id);
    assert.ok(steps[0].tex.startsWith("f'(x)="+polynomialTex([0,3*a,2*b,c])),q.id);
    if(goal==="graph-sketch")assert.ok(steps.at(-1).text.includes("(0,"+d+")"),q.id);
    assert.ok(q.answerInSteps&&steps.length===(p.roots.length?3:2),q.id);
    assert.equal(p.roots.length,a?1+Math.sign(b*b-3*a*c):1);
    const last=steps.at(-1).text;
    const row=[],changes=[];
    for(const [i,s] of p.signs.entries()){
      const x0=p.edges[i],x1=p.edges[i+1];
      for(const fraction of [.001,.2,.5,.9,.999]){
        const t=x0+(x1-x0)*fraction;
        assert.equal(s,Math.sign(df(t)),q.id);
      }
      if(i){
        close(df(x0),0);
        close(p.heights[i-1],f(x0));
        row.push("0");
        changes.push(String(f(x0)));
        if(goal!=="monotonicity"){
          const label=p.signs[i-1]===s?"極値はありません":
            "$x="+x0+"$ で極"+(s<0?"大":"小")+"値 $"+f(x0)+"$";
          assert.ok(last.includes(label),q.id);
        }
      }
      row.push(s>0?"+":"-");
      changes.push(s>0?"\\nearrow":"\\searrow");
    }
    if(p.roots.length){
      assert.ok(steps[1].tex.includes("f'(x)&"+row.join("&")),q.id);
      if(goal==="graph-sketch")assert.ok(steps[1].tex.includes("f(x)&"+changes.join("&")),q.id);
    }
    if(p.kind==="flat"||p.kind==="strict")assert.ok(last.includes(p.signs[0]===1?"増加":"減少"),q.id);
    if(q.pairedReviewOf){
      const original=questionBank.find(other=>other.id===q.pairedReviewOf).steps.at(-1).drawing.task;
      assert.equal(variation(original.curve).kind,p.kind);
      assert.notDeepEqual(original.curve,curve);
    }
  }
  assert.deepEqual(Object.fromEntries(counts),{monotonicity:16,"local-extrema":14,"graph-sketch":14});
});

test('the moving tangent pauses on every zero and the exact graph does not turn at a double root',()=>{
  const kinds=new Set();
  for(const q of variationCases){
    const {curve}=q.steps.at(-1).drawing.task;
    const p=variationPlot(curve);
    kinds.add(p.kind);
    const [a,b,c,d]=curve;
    const f=t=>a*t**3+b*t**2+c*t+d;
    assert.ok(p.from<0&&0<p.to,q.id);
    assert.ok(p.x(0)>p.left+15&&p.x(0)<p.right-15,q.id);
    let last=p.from;
    const paused=p.roots.map(()=>0);
    for(let i=0;i<=200;i++){
      const t=variationSweep(p,i/200);
      assert.ok(t>=last&&t<p.to,q.id);
      if(t===last&&p.roots.includes(t)){
        close(p.slope(t),0);
        paused[p.roots.indexOf(t)]++;
      }
      close(p.point(t),p.y(f(t)));
      last=t;
    }
    assert.ok(paused.every(n=>n>=20));
    for(const [i,r] of p.roots.entries()){
      const x=p.x(r);
      assert.ok(x>=p.left+50&&x<=p.right-50);
      assert.equal(p.signs[i]===p.signs[i+1],p.kind==="flat");
    }
    const bezier=(t,a,b,c,d)=>a*(1-t)**3+3*b*t*(1-t)**2+3*c*t*t*(1-t)+d*t**3;
    for(const [i,l] of p.edges.slice(0,-1).entries()){
      const r=p.edges[i+1];
      const [x0,y0,x1,y1,x2,y2,x3,y3]=p.path(l,r).replace(/[MC]/g,"").split(" ").map(Number);
      for(const k of [0,.05,.25,.5,.85,1]){
        const t=l+(r-l)*k;
        close(bezier(k,x0,x1,x2,x3),p.x(t));
        close(bezier(k,y0,y1,y2,y3),p.y(f(t)));
      }
    }
  }
  assert.deepEqual([...kinds].sort(),["flat","linear","strict","turns"]);
});

const {areaBands,curveFormula,fractionText}=await loadContent("../lib/area-gap");
const {areaPlot}=await loadContent("../lib/area-motion");
const areaDrawing=q=>q.steps.find(s=>s.drawing?.kind==="gap")?.drawing;
const areaQuestions=questionBank.filter(areaDrawing);
const areaExamples=lessons.flatMap(l=>l.examples).filter(areaDrawing);

test("the same curves give the question, its height on each interval, and its exact area",()=>{
  const split=q=>q.lesson==="m3-area-splitting"||q.lesson==="m3-integral-applications-check";
  assert.equal(areaQuestions.filter(q=>!split(q)).length,46);
  assert.equal(areaQuestions.filter(split).length,13);
  assert.equal(areaExamples.length,7);
  const value=([a,b,c],x)=>a*x*x+b*x+c;
  const signed=[];
  for(const q of [...areaQuestions,...areaExamples]){
    const task=areaDrawing(q).task;
    if(!task.signed)assert.equal(areaDrawing(q).keepWithText,true,q.id);
    const {left,right,first,second,pieces,contacts,integral,area}=areaBands(task);
    const f=x=>value(first,x),g=x=>value(second,x);
    if(q.tex&&!task.signed){
      // Here the integral is the question and the triangle checks its value.
      assert.ok(q.tex.includes(curveFormula(first)));
      assert.ok(q.tex.startsWith("\\int_"+left+"^"+right));
      assert.equal(area/24,4);
      assert.equal(integral,area);
      assert.equal(q.steps[1].transfer.target.slice(-2),"=4");
    }else if(task.signed){
      signed.push([integral/24,area/24]);
      assert.ok(q.tex.includes(curveFormula(first)));
    }else{
      assert.ok(q.prompt.includes("$y="+curveFormula(first)+"$"));
      if(task.second)assert.ok(q.prompt.includes("$y="+curveFormula(second)+"$"));
      else assert.match(q.prompt,/\$x\$ 軸/);
      if(split(q)){
        assert.ok(q.prompt.includes("$["+left+","+right+"]$")||
          q.prompt.replaceAll(" ","").startsWith("$"+left+"\\lex\\le"+right+"$"),q.id);
        if(q.family.endsWith("split-setup")){
          const integrals=[...q.answer.matchAll(/\\int_(?:\{(-?\d+)\}|(\d))\^(\d)(.*?)\\,dx/g)];
          assert.equal(integrals.length,pieces.length,q.id);
          for(const [i,p] of pieces.entries()){
            // A computed root of 0 can have either IEEE sign.
            const [,braced,plain,end]=integrals[i];
            assert.ok(Number(braced??plain)===p.from&&Number(end)===p.to,q.id);
            // The two terms may be written in endpoint order, e.g. x−x².
            const height=integrals[i][4].replace(/[()]/g,"").trim();
            assert.ok([curveFormula(p.height),curveFormula(p.upper)+"-"+curveFormula(p.lower)].includes(height),q.id+" "+height);
          }
        }else{
          assert.ok(q.family.endsWith("split-value"));
          const normalized=tex=>tex.replaceAll("\\dfrac","\\frac").replace(/[{}]/g,"");
          assert.equal(normalized(q.answer),normalized("$"+fractionText(area)+"$。"),q.id);
        }
      }else{
        if(q.answer)assert.equal(q.answer,"$S="+fractionText(area)+"$。");
        if(task.interval)assert.ok(q.prompt.startsWith("$"+left+"\\le x\\le "+right+"$"),q.prompt);
        else {close(f(left),g(left));close(f(right),g(right));}
      }
    }
    for(const u of contacts)close(f(u),g(u));
    let net=0,total=0;
    for(const [j,p] of pieces.entries()){
      assert.ok(p.from<p.to&&p.amount>0);
      close(p.from,j?pieces[j-1].to:left);
      if(j)assert.notEqual(p.above,pieces[j-1].above);
      // Simpson integration of the signed difference is exact here.
      const diff=x=>f(x)-g(x);
      const result=(p.to-p.from)*(diff(p.from)+4*diff((p.to+p.from)/2)+diff(p.to))/6;
      close(result,(p.above?1:-1)*p.amount/24);
      net+=result;total+=Math.abs(result);
      for(let k=0;k<=50;k++){
        const x=p.from+(p.to-p.from)*k/50;
        close(Math.abs(diff(x)),value(p.height,x));
        close(Math.max(f(x),g(x)),value(p.upper,x));
        close(Math.min(f(x),g(x)),value(p.lower,x));
      }
    }
    close(pieces.at(-1).to,right);
    close(integral/24,net);close(area/24,total);
  }
  assert.deepEqual(signed,[[-6,6],[-3,3],[0,1],[5/2,5/2],[0,4],[-3,5]]);
  const contact=areaBands({first:[-1,0,0],interval:[-1,1]});
  assert.equal(contact.pieces.length,1);
  assert.ok(!contact.pieces[0].above);
  assert.deepEqual(contact.contacts,[0]);
  assert.throws(()=>areaBands({first:[1,0,-2]}),/limits/);
  assert.throws(()=>areaBands({first:[0,1,2],interval:[2,1]}),/limits/);
  assert.throws(()=>areaBands({first:[1,0,0],second:[1,0,0],interval:[0,1]}),/Distinct/);
});

test("the moving strip stops at the crossing or tangency and magnifies only a very thin first interval",()=>{
  let enlarged=0,middle=0;
  for(const q of [...areaQuestions,...areaExamples]){
    const task=areaDrawing(q).task;
    const {left,right,contacts}=areaBands(task);
    const stops=new Set();
    let previous=left;
    for(let k=0;k<=100;k++){
      const {t,x,y,detail,first,second,curve,patch}=areaPlot(task,k/100);
      assert.ok(t>=previous&&t<=right);
      previous=t;
      stops.add(t);
      for(const path of [curve(first),curve(second),patch(left,t)])assert.doesNotMatch(path,/NaN|Infinity/);
      if(detail){
        if(detail.middle){
          assert.ok(left<0);
          assert.equal(detail.scaleX,1);
          assert.ok(detail.scaleY>1);
          close(detail.left,x(0));close(detail.right,x(detail.to));
          if(k===100)middle++;
        }else assert.equal(left,0);
        close(detail.scaleX*(x(detail.to)-x(0)),detail.right-detail.left);
        close(detail.scaleY*(y(0)-y(detail.height)),detail.bottom-detail.top);
        close(detail.at,t<=detail.to?Math.max(t,0):detail.to/2);
        close(detail.end,Math.min(detail.to,Math.max(0,t)));
        assert.ok(detail.at>=0&&detail.at<=detail.to);
        if(k===100&&!detail.middle)enlarged++;
      }
    }
    for(const point of [left,...contacts,right])assert.ok(stops.has(point),q.prompt);
  }
  assert.equal(enlarged,2);
  assert.equal(middle,5);
});

test('the common quotient equals one on the original domain and leaves exactly the printed answer',async()=>{
  const {divisionParts,divisionFrame}=await loadContent('../lib/factor-division');
  const pictured=p=>p.steps.at(-1)?.drawing?.kind==='cancel';
  const exercises=questionBank.filter(pictured),examples=lessons.flatMap(l=>l.examples).filter(pictured);
  assert.deepEqual([exercises.length,examples.length],[7,2]);
  const signed=n=>n<0?String(n):n>0?'+'+n:'';
  const factor=n=>'x'+signed(-n);
  const product=(a,b)=>'('+factor(a)+')('+factor(b)+')';
  const expand=(a,b)=>'x^2'+(a+b===0?'':(Math.abs(a+b)===1?(a+b>0?'-':'+'):signed(-a-b))+'x')+signed(a*b);
  for(const p of [...exercises,...examples]){
    const step=p.steps.at(-1);
    const task=step.drawing.task;
    assert.equal(step.drawing.workingTex,"");
    const {shared:a,top:b,bottom:c}=task;
    const {common,upper,lower,result,domain}=divisionParts(task);
    assert.deepEqual([common,upper,lower],[factor(a),factor(b),c===undefined?null:factor(c)]);
    const raw=p.tex??p.prompt;
    const pairs=[expand(a,b),product(a,b)].flatMap(num=>
      (c===undefined?[factor(a)]:[expand(a,c),product(a,c)]).map(den=>'frac{'+num+'}{'+den+'}'));
    assert.ok(pairs.some(tex=>raw.includes(tex)),raw);
    assert.equal(domain,'x\\ne'+(c===undefined?[a]:[a,c]).join(','));
    assert.equal(result,c===undefined?factor(b):'\\dfrac{'+factor(b)+'}{'+factor(c)+'}');
    assert.equal(step.tex,result+'\\quad('+domain+')');
    if(p.answer)assert.ok(p.answer.includes('$'+result+'$')&&p.answer.includes('$'+domain+'$'),p.id);
    for(let x=-9;x<=9;x+=.5){
      const q=(x-a)*(c===undefined?1:x-c),n=x*x-(a+b)*x+a*b;
      assert.equal(q===0,x===a||x===c);
      if(q!==0)close(n/q,(x-b)/(c===undefined?1:x-c));
    }
    for(let i=0;i<=240;i++){
      const t=divisionFrame(task,i/240);
      if(t.y>24)assert.equal(t.tail,0);
      if(t.unit>0)assert.equal(t.common,t.denominator);
      if(t.done>0)assert.equal(t.unit,1);
    }
  }
  assert.throws(()=>divisionParts({shared:1,top:2,bottom:1}));
});

test('a signed displacement and its distance have the same endpoints and units',async()=>{
  const {gapFrame,displacement}=await loadContent("../lib/point-gap");
  const {sameReviewSkill}=await loadContent("foundation-links");
  const {diagnosticChecksFor}=await loadContent("diagnostic-paths");
  const items=questionBank.filter(q=>q.steps.some(s=>s.drawing?.kind==="displacement"));
  assert.equal(items.length,12);
  const guided=new Set();
  for(const q of items){
    const task=q.steps[0].drawing.task;
    const [a,b,c,d]=q.prompt.match(/-?\d+/g).map(Number);
    assert.deepEqual(task,{a:[a,b],b:[c,d]});
    const {dx,dy,squared,axis}=displacement(task);
    assert.equal(dx,c-a);assert.equal(dy,d-b);
    close(Math.hypot(c-a,d-b)**2,squared);
    const value=q.answer.match(/^\$(\d+)?(?:\\sqrt\{(\d+)\})?\$。$/);
    assert.ok(value&&q.answerInSteps&&q.steps.at(-1).tex.endsWith("="+value[0].slice(1,-2)),q.id);
    assert.equal(Number(value[1]??1)**2*Number(value[2]??1),squared,q.id);
    if(q.stage==="guided")guided.add(squared);
    if(axis){
      assert.deepEqual(diagnosticChecksFor(q).map(p=>p.id),["distance-sign"]);
      assert.equal(q.steps.length,1);
      const lead=q.steps[0].drawing.workingTex;
      assert.ok(lead.startsWith(dx?"\\Delta x=":"\\Delta y=")&&lead.endsWith("="+(dx||dy)));
      const peers=items.filter(v=>sameReviewSkill(q,v));
      assert.equal(peers.length,1);
      assert.equal(displacement(peers[0].steps[0].drawing.task).axis,true);
    }
    for(let i=0;i<=128;i++){
      const t=i/128;
      const {ax,ay,bx,by,x,y,scale}=gapFrame(task,t);
      close(bx-ax,scale*dx);close(ay-by,scale*dy);
      if(y!==ay)close(x,bx);
      if(t>=.68){assert.equal(x,bx);assert.equal(y,by);}
    }
  }
  assert.equal(guided.size,2);
  assert.throws(()=>displacement({a:[1,2],b:[1,2]}));
});

test('an internal point uses the sum and an external point uses the difference, including the far side of A',async()=>{
  const {sectionPlan,sectionFrame}=await loadContent("../lib/segment-division");
  const {diagnosticChecksFor}=await loadContent("diagnostic-paths");
  const {fraction}=await loadContent("../lib/exact-tex");
  const items=questionBank.filter(q=>q.steps[0].drawing?.kind==="section");
  assert.equal(items.length,20);
  assert.equal(items.filter(q=>q.pairedReviewOf).length,4);
  const patterns=new Set();
  for(const q of items){
    const task=q.steps[0].drawing.task;
    const {a,b,m,n,external}=task;
    const line=typeof a==="number";
    const values=q.prompt.match(/-?\d+/g).map(Number);
    assert.deepEqual(values,[a,b,m,n].flat(),q.id);
    assert.equal(external,q.prompt.includes('外分'));
    assert.deepEqual(diagnosticChecksFor(q).map(p=>p.id),line?[]:[
      external?'ratio-difference':'divide-ratio','coordinate-change'
    ]);
    // Independent check using weighted endpoints, including a negative denominator.
    const w=external?-n:n;
    const part=(a,b)=>fraction(a*w+b*m,w+m);
    if(line){
      assert.ok(q.answer.endsWith("$"+part(a,b)+"$。"));
      if(external)assert.ok(q.answer.includes(m>n?"$B$ の先":"$A$ の外側"));
    }else{
      const point="P=("+part(a[0],b[0])+","+part(a[1],b[1])+")";
      const middle=midpoint(a,b).map(x=>fraction(2*x,2)).join(",");
      assert.equal(q.answer,"$"+point+(external?"":",\\quad M=("+middle+")")+"$。",q.id);
      assert.ok(q.steps.at(-1).tex.replaceAll('&','').includes(point),q.id);
    }
    assert.ok(q.answerInSteps);
    const {ab,p,order}=sectionPlan(task);
    assert.equal(Math.abs(p),m);
    assert.equal(Math.abs(p-ab),n);
    assert.equal(order,external?m<n?"PAB":"ABP":"APB");
    assert.equal(ab,Math.abs(m+w));
    patterns.add([line,order].join());
    for(let i=0;i<=128;i++){
      const {bands,points,unit}=sectionFrame(task,i/128);
      const {A,P,B}=points;
      close(B-A,ab*unit);
      close(P-A,p*unit);
      const lengths=[m,n,ab];
      for(const [k,{key,start,end,tip,ticks}] of bands.entries()){
        close(start,points[key[0]]);close(end,points[key[1]]);
        close(tip,Math.max(Math.min(start,end),Math.min(tip,Math.max(start,end))));
        if(i===0)close(tip,start);
        if(i===128)close(tip,end);
        if(k&&tip!==start)close(bands[k-1].tip,bands[k-1].end);
        assert.equal(ticks.length,lengths[k]+1);
        ticks.slice(1).forEach((x,j)=>close(Math.abs(x-ticks[j]),unit));
      }
    }
  }
  assert.equal(patterns.size,6);
  assert.throws(()=>sectionPlan({m:2,n:2,external:true}));
  assert.throws(()=>sectionPlan({m:0,n:2,external:false}));
});

test('two signed differences determine a finite slope only if the horizontal change is nonzero',async()=>{
  const {slopeRule}=await loadContent("../lib/point-gap");
  const {fraction}=await loadContent("../lib/exact-tex");
  const cases=questionBank.filter(q=>q.steps[0].drawing?.kind==="slope");
  assert.equal(cases.length,10);
  const situations=new Set();
  for(const q of cases){
    const {a,b}=q.steps[0].drawing.task;
    assert.deepEqual(q.prompt.match(/-?\d+/g).map(Number),a.concat(b));
    const dx=b[0]-a[0],dy=b[1]-a[1];
    situations.add(!dx?"vertical":!dy?"horizontal":dx<0?"backwards":"forwards");
    if(!dx){
      assert.equal(q.answer,"$x="+a[0]+"$。");
      assert.throws(()=>slopeRule(dx,dy));
      continue;
    }
    const ratio=slopeRule(dx,dy);
    assert.ok(q.answerInSteps&&q.steps[0].tex.includes(ratio),q.id);
    assert.ok(ratio.endsWith(fraction(dy,dx))||fraction(dy,dx).replace("\\frac","\\dfrac")===ratio.slice(2),q.id);
    assert.equal(slopeRule(-dx,-dy).split("=").at(-1).replace("\\dfrac","\\frac"),fraction(dy,dx));
    if(!dy)assert.equal(q.answer,"$y="+a[1]+"$。");
  }
  assert.equal(situations.size,4);
  assert.equal(slopeRule(2,3),"m=\\dfrac{3}{2}");
  assert.equal(slopeRule(-2,3),"m=\\dfrac{3}{-2}=-\\frac{3}{2}");
});
test('a line at right angles to an axis-parallel line never earns credit for multiplying slopes',async()=>{
  const {fixedFrame}=await loadContent("../lib/fixed-line");
  const {sameReviewSkill}=await loadContent("foundation-links");
  const {reviewAlternateFor}=await loadContent("../lib/progress");
  const cases=questionBank.filter(q=>q.steps[0].drawing?.kind==="fixed");
  assert.equal(cases.length,9);
  const axes=new Set();
  for(const q of cases){
    const task=q.steps[0].drawing.task;
    const {point:[a,b],normal}=task;
    assert.deepEqual(q.prompt.match(/-?\d+/g).map(Number),[a,b,...(normal?[normal.value]:[])]);
    const t=fixedFrame(task,1);
    if(normal){
      axes.add(normal.fixed);
      const x=normal.fixed==="x";
      close(t.u,t.x+(x?normal.value-a:0)*t.unit);
      close(t.v,t.y-(x?0:normal.value-b)*t.unit);
      assert.equal(q.answer,"$"+(x?"y="+b:"x="+a)+"$。");
      const peers=questionBank.filter(other=>sameReviewSkill(q,other));
      if(q.pairedReviewOf){
        assert.equal(peers.length,0,q.id); // a companion never creates a second review record
        assert.equal(reviewAlternateFor(q.pairedReviewOf).id,q.id);
      }else{
        assert.equal(peers.length,1,q.id);
        assert.equal(peers[0].steps[0].drawing.task.normal.fixed,x?"y":"x");
        assert.equal(reviewAlternateFor(q.id).id,peers[0].id);
      }
    }else{
      close(t.u,t.x);close(t.v,t.y);
      assert.ok(q.answer.includes("$x="+a+"$")&&q.answer.includes("$y="+b+"$"));
    }
    assert.ok(t.verticalTip<t.v&&t.horizontalTip>t.u);
  }
  assert.equal(axes.size,2);
});

test('a translated arrow retains both projections and a quarter turn swaps them with the correct sign',async()=>{
  const {directions,directionFrame}=await loadContent("../lib/line-direction");
  const {directionQuestion}=await loadContent("direction-exercises");
  const {fraction}=await loadContent("../lib/exact-tex");
  const items=questionBank.filter(q=>q.steps.some(s=>s.drawing?.kind==="direction"));
  assert.equal(items.length,17);
  for(const q of items){
    const {task}=q.steps.find(s=>s.drawing).drawing;
    const {run,rise,turn}=task;
    assert.equal(q.prompt.includes("垂直"),turn);
    const d=directions(task);
    assert.equal(d.result,turn?fraction(-run,rise):fraction(rise,run));
    if(turn)assert.equal(d.dx*run+d.dy*rise,0);
    else assert.deepEqual([d.dx,d.dy],[run,rise]);
    const original=directionFrame(task,0);
    const vector=({start,tip})=>diff(tip,start);
    closePoint(vector(original.source),vector(original.moving));
    for(let i=0;i<=100;i++){
      const {source,moving,target,scale}=directionFrame(task,i/100);
      closePoint(vector(source),[run*scale,-rise*scale]);
      closePoint(vector(target),[d.dx*scale,-d.dy*scale]);
      close(dist(moving.start,moving.vertex),run*scale);
      close(dist(moving.vertex,moving.tip),Math.abs(rise)*scale);
      close(dot(diff(moving.vertex,moving.start),diff(moving.tip,moving.vertex)),0);
      close(dist(moving.start,moving.tip),92);
      if(!turn||i<45)closePoint(vector(moving),vector(source));
      if(i>=90)closePoint(moving.tip,target.tip);
    }
    if(!q.prompt.includes("通り"))assert.equal(q.answer,"$"+d.result+"$。");
    else assert.ok(q.steps.at(-1).tex.includes(q.answer.slice(1,-2)),q.id);
    assert.ok(q.answerInSteps);
  }
  for(const q of questionBank.filter(q=>q.id.endsWith("chapter-three-check-guided-perpendicular-v1"))){
    assert.equal(q.steps[0].title,"傾きの積を使う");
    assert.equal(q.steps[0].drawing,undefined);
    assert.equal(q.steps.length,2);
  }
  assert.throws(()=>directions({run:0,rise:1,turn:true}));
  // y=2x+1 already passes through (1,3). No distinct parallel through it.
  assert.throws(()=>directionQuestion({direction:{run:1,rise:2,turn:false,intercept:1,point:[1,3]}}),/parallel/);
});

test("line distance is unchanged by rescaling, includes incidence, and only credits the same operation",async()=>{
  const {lineGap,footFrame}=await loadContent("../lib/line-gap");
  const {reviewAlternateFor}=await loadContent("../lib/progress");
  const {diagnosticChecksFor}=await loadContent("diagnostic-paths");
  const {requestedCalculations,calculationKeys}=await import("../scripts/review-overlap.mjs");
  const distances=questionBank.filter(q=>q.family==="point-line-distance"&&q.lesson==="point-line-distance"&&q.repair!=="standard-form");
  const axis=distances.filter(q=>q.repair==="vertical-distance");
  const asSlope=distances.filter(q=>q.repair==="rearrange-distance");
  const onLine=distances.filter(q=>q.answer==="$0$。");
  for(const items of [axis,asSlope,onLine]){
    assert.equal(items.length,2);
    assert.ok(items.includes(reviewAlternateFor(items[0].id)));
  }
  for(const q of axis) {
    const [x,y,k]=q.prompt.match(/-?\d+/g).map(Number);
    assert.equal(q.answer,"$"+Math.abs(x-k)+"$。");
    const request=requestedCalculations(q.prompt);
    assert.equal(request.size,1);
    for(const check of diagnosticChecksFor(q)){
      for(const field of [check.prompt,check.explanation]){
        for(const k of request.keys())assert.ok(!calculationKeys(field).has(k),field);
      }
    }
    assert.deepEqual(q.steps[0].drawing.task.point,[x,y]);
  }
  assert.equal(lineGap({a:1,b:-1,c:1,point:[1,0]}).answer,"\\sqrt{2}");
  assert.equal(lineGap({a:2,b:2,c:-1,point:[0,0]}).answer,"\\frac{\\sqrt{2}}{4}");
  assert.throws(()=>lineGap({point:[0,1],a:0,b:0,c:2}));
  const compare=distances.filter(q=>q.steps[0].drawing?.kind==="foot");
  assert.equal(compare.length,4);
  for(const task of [...compare.map(q=>q.steps[0].drawing.task),{point:[-1,-1],a:3,b:4,c:1}]){
    const {point,a,b,c}=task;
    const {answer,foot}=lineGap(task);
    close(a*foot[0]+b*foot[1]+c,0);
    close(dot(diff(point,foot),[b,-a]),0);
    for(const k of [-3,2]){
      const scaled=lineGap({point,a:a*k,b:b*k,c:c*k});
      assert.equal(scaled.answer,answer);
      closePoint(scaled.foot,foot);
    }
    for(let i=0;i<=40;i++){
      const {P,H,Q,moving}=footFrame(task,i/40);
      close(dot(diff(P,H),diff(Q,H)),0);
      close(dist(P,moving),Math.hypot(dist(P,H),dist(H,Q)*(1-i/40)));
    }
  }
});

test("the circle keeps its givens as the radius turns or the center finds the third point",async()=>{
  const {circleFrame,construction}=await loadContent("../lib/circle-construction");
  const {diagnosticChecksFor}=await loadContent("diagnostic-paths");
  const {entryChecks}=await loadContent("prerequisite-checks");
  assert.deepEqual(entryChecks["circle-equation"],["distance","square-expand"]);
  const questions=questionBank.filter(q=>q.steps.some(s=>s.drawing?.kind==="circle"));
  const examples=lessons.find(l=>l.slug==="circle-equation").examples.filter(q=>q.steps.some(s=>s.drawing?.kind==="circle"));
  assert.equal(questions.length,11);
  assert.equal(examples.length,2);
  const observations=new Set();
  for(const q of [...questions,...examples]){
    const step=q.steps.find(s=>s.drawing?.kind==="circle");
    const t=step.drawing.task;
    const {A,B,C,square,radius}=construction(t);
    assert.deepEqual(q.prompt.match(/-?\d+/g).map(Number),[...t.method==="triple"?[0,0]:[],...A,...B]);
    close(dist(C,A),radius);close(dist(C,B),radius);
    if("family" in q){
      assert.deepEqual(diagnosticChecksFor(q).map(v=>v.id),
        t.method==="triple"?["point","square-expand"]:["coordinate-change","distance"]);
      const shift=(x,n)=>n?"("+x+(n<0?"+":"-")+Math.abs(n)+")":x;
      const answer=shift("x",C[0])+"^2+"+shift("y",C[1])+"^2="+square;
      assert.equal(q.answer,"$"+answer+"$。");
      assert.ok(q.steps.at(-1).tex.includes(answer));
    }
    if(t.method==="triple"){
      close(C[0]**2+C[1]**2,square);
      for(const [x,y] of [A,B])close(x*x+y*y-2*C[0]*x-2*C[1]*y,0);
      observations.add(B[0]?"oblique":"vertical");
    }else{
      closePoint(midpoint(A,B),C);
      const last=q.steps.at(-1);
      const dx=A[0]-C[0],dy=A[1]-C[1];
      const withSign=n=>n<0?"("+n+")":String(n);
      assert.match(last.text,/横の変化.*縦の変化.*半径 \$CA\$/);
      assert.ok(last.tex.includes(`r^2=${withSign(dx)}^2+${withSign(dy)}^2=${dx*dx+dy*dy}`),last.tex);
      observations.add("diameter-"+Math.sign((B[0]-A[0])*(B[1]-A[1])));
    }
    const initial=circleFrame(t,0);
    for(let j=0;j<=100;j++){
      const f=circleFrame(t,j/100);
      closePoint(f.a,initial.a);closePoint(f.b,initial.b);
      close(dist(f.c,f.a),f.r);
      assert.ok(f.c[1]-f.r>1.5&&f.c[1]+f.r<270.5);
      if(f.method==="diameter"){
        close(dist(f.c,f.b),f.r);close(dist(f.c,f.tip),f.r);
        close(dist(f.a,f.start),dist(f.b,f.end));
        if(j===100)closePoint(f.tip,f.b);
      }else{
        closePoint(f.o,initial.o);close(dist(f.c,f.o),f.r);
        closePoint(midpoint(f.o,f.b),f.n);
        close(dot(diff(f.end,f.n),diff(f.b,f.o)),0);
        if(j>=83)close(dist(f.c,f.b),f.r);
        else assert.ok(dist(f.c,f.b)>f.r);
      }
    }
  }
  assert.equal(observations.size,5);
  assert.throws(()=>construction({method:"triple",base:4,b:[-1,0]}));
  assert.throws(()=>construction({method:"diameter",a:[2,3],b:[2,3]}));
});

test("the completed squares stay with the center or the reason there is no circle",()=>{
  const qs=questionBank.filter(q=>q.family==="circle-completing-square"&&!q.pairedReviewOf&&
    q.prompt.includes("$x^2+y^2"));
  assert.ok(qs.some(q=>q.lesson==="chapter-three-check"));
  const signs=new Set();
  for(const q of qs){
    const [,d,e,f]=q.prompt.match(/\$x\^2\+y\^2(?:([+-]\d+)x)?(?:([+-]\d+)y)?([+-]\d+)?=0\$/)??[];
    assert.ok(f||d||e,q.id);
    const h=-Number(d||0)/2,k=-Number(e||0)/2,r2=h*h+k*k-Number(f||0);
    const square=(v,n)=>n===0?v+"^2":`(${v}${n<0?"+":""}${-n})^2`;
    const last=q.steps.at(-1);
    assert.equal(last.tex,`${square("x",h)}+${square("y",k)}=${r2}`,q.id);
    signs.add(Math.sign(r2));
    if(r2>=0)assert.ok(last.text.includes(`(${h},${k})`),q.id);
    if(r2>0)assert.match(last.text,/距離の二乗.*半径/,q.id);
    if(r2===0)assert.match(last.text,/一点/,q.id);
    if(r2<0)assert.match(last.text,/二乗の和.*点はありません/,q.id);
  }
  assert.deepEqual(signs,new Set([-1,0,1]));
});

test("a circle, a single point and an empty set require the same decision before naming the figure",async()=>{
  const {reviewCandidatesFor}=await loadContent("../lib/progress");
  const {sameReviewSkill}=await loadContent("foundation-links");
  const all=questionBank.filter(q=>q.lesson==="circle-completing-square"&&!q.pairedReviewOf);
  const classify=all.filter(q=>q.prompt.includes("表す図形"));
  assert.equal(classify.length,3);
  for(const q of classify){
    const choices=classify.filter(c=>c!==q).map(c=>c.id).sort();
    assert.deepEqual(all.filter(c=>sameReviewSkill(q,c)).map(c=>c.id).sort(),choices);
    assert.deepEqual(reviewCandidatesFor(q.id).map(c=>c.id).sort(),choices);
    assert.ok(q.answerInSteps);
  }
});

test("both equations hold at each intersection. Parallel lines never earn credit for a unique crossing",async()=>{
  const {crossing,cut,chord}=await loadContent("../lib/intersections");
  const {reviewCandidatesFor}=await loadContent("../lib/progress");
  const taskFor=q=>q.steps.find(s=>s.drawing?.kind==="crossing")?.drawing.task;
  const questions=questionBank.filter(taskFor);
  const tasks=new Set();
  assert.equal(questions.length,21);
  for(const q of questions){
    const task=taskFor(q);
    tasks.add(task.method);
    assert.ok(q.answerInSteps);
    const work=q.steps.map(s=>s.text+(s.tex??"")).join(" ");
    if(!q.pairedReviewOf){
      const next=reviewCandidatesFor(q.id);
      assert.ok(next.length,q.id);
      for(const v of next){
        const t=taskFor(v);
        assert.equal(t.method,task.method);
        if("first" in task)assert.equal(t.first[0]===t.second[0],task.first[0]===task.second[0]);
      }
    }
    const verify=p=>{
      assert.ok(q.answer.includes("("+p.join(",")+")"),q.id);
      assert.ok(work.includes("("+p.join(",")+")"),q.id);
    };
    if(task.first){
      const p=crossing(task);
      if(!p){
        assert.match(work,/交点はありません/);
        assert.equal(task.first[0],task.second[0]);
        assert.notEqual(task.first[1],task.second[1]);
        continue;
      }
      for(const [m,b] of [task.first,task.second])close(p[1],m*p[0]+b);
      verify(p);continue;
    }
    const {center,square,foot,line,points}=cut(task);
    assert.equal(points.length,2);
    close(dist(foot,points[0])**2+dist(foot,center)**2,square);
    closePoint(midpoint(...points),foot);
    for(const p of points){
      close(dist(center,p)**2,square);
      close(line.a*p[0]+line.b*p[1]+line.c,0);
      verify(p);
    }
    for(const k of [-3,2]){
      const other=chord(center,square,{a:k*line.a,b:k*line.b,c:k*line.c});
      other.points.forEach((p,i)=>closePoint(p,points[i]));
    }
  }
  assert.equal(tasks.size,4);
  assert.throws(()=>crossing({first:[1,0],second:[1,0]}));
  assert.throws(()=>chord([0,0],0,{a:1,b:0,c:-1}));
});

test("an opposite sign in the fixed coordinate can still disclose both unknown coordinates",async()=>{
  const {requestedCalculations,calculationKeys}=await import("../scripts/review-overlap.mjs");
  const request=text=>[...requestedCalculations(text).keys()];
  const equivalent=(left,right)=>request(left).some(k=>calculationKeys(right).has(k));
  const task="円 $x^2+y^2=5$ と直線 $y=-1$ の交点をすべて求めなさい。";
  assert.ok(equivalent(task,"$x^2+y^2=5$ と $y=1$ の交点は？"));
  assert.ok(equivalent(task,"$x^2+1=5$ です。"));
  const guided=task+"　直線の条件を代入し、二乗の方程式の解をすべて調べなさい。";
  assert.ok(equivalent(guided,"$x^2=4$"));
  assert.ok(!equivalent(guided,"$y=-1$"));
  assert.ok(!equivalent(guided,"円 $x^2+y^2=65$ と直線 $y=-1$ の交点は？"));
  assert.ok(!equivalent(task,"$x^2+y^2=5$ と $x=1$ の交点は？"));
  assert.ok(!equivalent(task,"$(x+1)^2+y^2=5$ と $y=1$ の交点は？"));
  assert.ok(equivalent("円 $(x+1)^2+(y-2)^2=5$ と直線 $x=-2$ の交点は？","$(y-2)^2=4$"));
  assert.deepEqual(request(task.replace("交点をすべて","共有点の個数を")),[]);
  const {repairForCheck}=await loadContent("targeted-repair");
  const {diagnosticChecksFor}=await loadContent("diagnostic-paths");
  const {reviewCandidatesFor}=await loadContent("../lib/progress");
  const fixed=q=>q.steps.some(s=>s.drawing?.kind==="crossing"&&s.drawing.task.method==="fixed");
  for(const q of questionBank.filter(fixed)){
    for(const r of [q,...reviewCandidatesFor(q.id)]){
      for(const c of diagnosticChecksFor(r)){
        const {repair,practice}=repairForCheck(c,[q,r]);
        for(const pending of [q,r]){
          for(const row of [repair.text,repair.check,repair.answer,...practice.map(e=>e.prompt)])
            assert.ok(!equivalent(pending.prompt,row),pending.id+" / "+row);
        }
      }
    }
  }
});

test("a moving radius reaches the perpendicular foot at a double root and falls short beyond it",async()=>{
  const {comparisonExamples,contactFrame,contact}=await loadContent("../lib/circle-contact");
  const {reviewCandidatesFor}=await loadContent("../lib/progress");
  const select=q=>q.steps.find(s=>s.drawing?.kind==="contact")?.drawing.task;
  const all=questionBank.filter(select);
  assert.equal(all.length,14);
  const cases=new Set();
  const through=l=>l.examples.filter(select);
  const examples=lessons.flatMap(through);
  assert.equal(examples.length,2);
  for(const q of [...all,...examples]){
    const task=select(q);
    const {radius,center,line:{a,b,c}}=task;
    const {d,count,foot}=contact(task);
    close(a*foot[0]+b*foot[1]+c,0);
    close(dist(foot,center),d);
    const determinant=radius**2*(a*a+b*b)-(a*center[0]+b*center[1]+c)**2;
    assert.equal(count,1+Math.sign(determinant));
    if(q.answer){
      assert.ok(q.answerInSteps);
      if(count)assert.ok(q.answer.includes("$"+count+"$ 個"),q.id);else assert.match(q.answer,/共有点はありません/);
      if(!q.pairedReviewOf){
        for(const v of reviewCandidatesFor(q.id))assert.equal(!!a,!!select(v).line.a,q.id);
      }
    }
    cases.add(a?"sloped":d===0?"diameter":String(count));
    for(let j=0;j<=100;j++){
      const {C,H,A,B,R,line,level}=contactFrame(task,j/100);
      close(level*radius,d);
      close(dist(C,H),level*R);
      close(dist(A,C),R);close(dist(B,C),R);
      close(dot(diff(line[1],line[0]),diff(C,H)),0);
      close(dot(diff(A,B),diff(C,H)),0);
      if(j===100){
        if(count){
          closePoint(midpoint(A,B),H);
          close(dist(A,H)**2+dist(C,H)**2,R*R);
        }else{
          closePoint(A,B);
          close(dist(A,H),dist(C,H)-R);
        }
      }
    }
  }
  assert.deepEqual([...cases].sort(),["0","1","2","diameter","sloped"]);
  for(const [i,sample] of comparisonExamples.entries()){
    for(let j=0;j<=100;j++){
      const {C,A,B,H,level,R}=contactFrame(sample,j/100,true);
      close(dist(C,H),level*R);
      if(i<2){
        closePoint(midpoint(A,B),H);
        close(dist(A,H)**2,R**2-dist(C,H)**2);
      }
      if(i===2)close(dist(A,H),R*j/200);
      if(i>0&&j===0)assert.deepEqual([C,A,B,H],["C","A","B","H"].map(k=>contactFrame(comparisonExamples[i-1],1,true)[k]));
    }
  }
});

test("a line turns around a fixed point. Both tangent feet reach the circle, including a vertical tangent",async()=>{
  const {pivotFrame,pivotNames,throughContact,throughOutside,tangentData}=await loadContent("../lib/circle-tangents");
  const {reviewCandidatesFor}=await loadContent("../lib/progress");
  const get=q=>q.steps.find(s=>s.drawing?.kind==="pivot")?.drawing.task;
  const cases=questionBank.filter(get);
  assert.equal(cases.length,16);
  const examples=lessons.find(l=>l.slug==="circle-tangents").examples;
  assert.deepEqual(examples.map(e=>e.steps.findIndex(s=>s.drawing)+1),[3,4]);
  const decision=t=>{
    const {external,a,b,vertical}=tangentData(t);
    return external?(vertical?"one vertical":"two slopes"):a&&b?"oblique":"fixed coordinate";
  };
  for(const q of cases){
    const task=get(q);
    assert.ok(q.answerInSteps);
    const result=q.steps.at(-1).tex;
    assert.ok(result);
    assert.equal(result.replace(/\\quad|[,\s]/g,""),q.answer.replace(/[\s$と、。]|の二本/g,""));
    if(!q.pairedReviewOf){
      for(const other of reviewCandidatesFor(q.id))assert.equal(decision(get(other)),decision(task),q.id);
    }
  }
  for(const task of [throughContact,throughOutside,...examples.map(get),...cases.map(get)]){
    const d=dist(task.center,task.point);
    const count=d>task.radius?2:1;
    const names=pivotNames(task);
    let previous=-1;
    for(let j=0;j<=100;j++){
      const {C,P,R,unit,branches}=pivotFrame(task,j/100);
      closePoint(diff(P,C),diff(task.point,task.center).map((v,i)=>unit*v*(i?-1:1)));
      assert.equal(branches.length,count);
      for(const {H,line,second} of branches){
        const [e,f]=line;
        for(const {name,x,y} of names){
          // A and B are revealed only after the turn. The line must miss P throughout.
          if(j<100&&(name==="A"||name==="B"))continue;
          for(const [a,b] of [line,[C,H]]){
            const dx=b[0]-a[0],dy=b[1]-a[1];
            const horizontal=Math.abs(a[0]+b[0]-2*x)>20+Math.abs(dx);
            const vertical=Math.abs(a[1]+b[1]-2*y)>22+Math.abs(dy);
            const normal=Math.abs((x-a[0])*dy-(y-a[1])*dx)>10*Math.abs(dy)+11*Math.abs(dx);
            assert.ok(horizontal||vertical||normal,`${name} touches the line at ${j}/100`);
          }
        }
        close(dist(e,P)+dist(P,f),dist(e,f));
        close(dist(e,H)+dist(H,f),dist(e,f));
        close(dot(diff(e,f),diff(H,C)),0);
        assert.ok(dist(C,H)>previous);
        if(j<100)assert.ok(dist(C,H)<R);else close(dist(C,H),R);
        if(count===1){
          close(dist(C,second),R);
          closePoint(midpoint(P,second),H);
          if(j===100)closePoint(P,H);
        }
      }
      previous=dist(C,branches[0].H);
      if(count===2){
        const [a,b]=branches.map(s=>s.H);
        assert.ok(dist(a,b)>0);
        close(dist(C,a),dist(C,b));
        if(j===100){
          const vertical=branches.filter(({line:[u,v]})=>Math.abs(u[0]-v[0])<1e-8);
          assert.equal(vertical.length,Number(Math.abs(task.point[0]-task.center[0])===task.radius));
          if(task===throughOutside)closePoint(b,[P[0],C[1]]);
        }
      }
    }
  }
  assert.throws(()=>pivotFrame({center:[0,0],point:[0,1],radius:2},.4));
});

test("a translation, reflection or dilation can preserve the same pair of tangent slopes in a repair",async()=>{
  const {requestedCalculations,calculationKeys}=await import("../scripts/review-overlap.mjs");
  const {localRepairFor}=await loadContent("local-repair");
  const key=q=>[...requestedCalculations(q).keys()].find(k=>k.startsWith("external-slopes:"));
  const example="円 $(x-1)^2+(y-1)^2=9$ に、点 $P(6,1)$ から引ける接線をすべて求めなさい。";
  assert.equal(key(example),"external-slopes:16,0,-9");
  for(const s of ["円 $x^2+y^2=9$ に点 $(5,0)$ から引いた接線は？",
                  "円 $x^2+(y+1)^2=36$ に点 $(-10,-1)$ から引く接線は？",
                  String.raw`$\dfrac{10|m|}{\sqrt{m^2+1}}=6$`])
    assert.ok(calculationKeys(s).has(key(example)),s);
  assert.notEqual(key(example),key(example.replace("=9","=16")));
  assert.notEqual(key(example),key(example.replace("(6,1)","(6,2)")));
  assert.notEqual(key("円 $x^2+y^2=1$ に点 $(1,2)$ から引く接線を求める。"),
                  key("円 $x^2+y^2=1$ に点 $(-1,2)$ から引く接線を求める。"));
  const candidates=questionBank.filter(q=>q.family==="tangents-from-point"&&q.steps.some(s=>s.drawing?.kind==="pivot"));
  assert.equal(candidates.length,7);
  for(const q of candidates){
    const expected=key(q.prompt);
    assert.ok(expected,q.id);
    const repair=localRepairFor(q);
    for(const line of [repair.text,repair.check,repair.tex,repair.answer]){
      assert.ok(!calculationKeys(line??"").has(expected),q.id);
    }
  }
});

test("two radii agree on their common points and only a shared center with equal radii has infinitely many",async()=>{
  const {position,shared,circleStops,circlePairFrame,circlePairNames}=await loadContent("../lib/two-circles");
  const {reviewCandidatesFor}=await loadContent("../lib/progress");
  const get=q=>q.steps.find(s=>s.drawing?.kind==="circles")?.drawing.task;
  const items=questionBank.filter(get),counts=new Set();
  assert.equal(items.length,15);
  const examples=lessons.find(l=>l.slug==="two-circle-position").examples;
  assert.deepEqual(examples.map(e=>e.steps.findIndex(s=>s.drawing)+1),[3,2]);
  for(const q of items){
    const {a,b,r,s}=get(q);
    const n=shared(r,s,b-a)?.length??Infinity;
    counts.add(n);
    if(!n)assert.match(q.answer,/共有点はありません/);
    else if(n===Infinity)assert.match(q.answer,/無数/);
    else assert.ok(q.answer.includes("$"+n+"$ 個"),q.id);
    if(a===b&&!q.pairedReviewOf){
      const peers=reviewCandidatesFor(q.id);
      assert.equal(peers.length,1);
      const alt=get(peers[0]);
      assert.equal(alt.a,alt.b);
      assert.notEqual(alt.r===alt.s,r===s);
    }
  }
  assert.deepEqual([...counts].sort((x,y)=>x-y),[0,1,2,Infinity]);
  assert.ok(items.some(q=>get(q).r<get(q).s));
  const lengths=({A,B,R,S,U,V,points,d,unit})=>{
    close(dist(A,B),d*unit);
    close(dist(A,U),R);close(dist(B,V),S);
    for(const p of points??[]){close(dist(A,p),R);close(dist(B,p),S);}
    if(points===null){close(R,S);closePoint(A,B);}
    if(points?.length===2)close(points[0][1]+points[1][1],2*A[1]);
  };
  for(const [intro,tasks] of [[false,[...items,...examples].map(get)],[true,circleStops]]){
    for(const [i,task] of tasks.entries()){
      const names=circlePairNames(task,intro);
      assert.ok(names.some(p=>p.name==="A"||p.name==="C"));
      for(let j=0;j<=100;j++){
        const f=circlePairFrame(task,j/100,intro);
        const {A,B,R,S,U,V}=f;
        lengths(f);
        if(j===100||intro)close(dist(U,V),Math.max(0,dist(A,B)-R-S,Math.abs(R-S)-dist(A,B)),1e-6);
        if(intro&&i>0&&j===0){
          const prev=circlePairFrame(tasks[i-1],1,true);
          for(const p of ["A","B","U","V"])closePoint(f[p],prev[p]);
          close(f.R,prev.R);close(f.S,prev.S);
        }
      }
      const {A,B,R,S}=circlePairFrame(task,1,intro);
      for(const {name,x,y} of names)for(const [[cx,cy],radius] of [[A,R],[B,S]]){
        const dx=Math.abs(x-cx),dy=Math.abs(y-cy);
        const far=Math.hypot(dx+8,dy+9);
        const near=Math.hypot(Math.max(0,dx-8),Math.max(0,dy-9));
        assert.ok(radius>far||radius<near,name+" on circle "+JSON.stringify(task));
      }
    }
  }
  // Check the exceptional cases independently of the order of the radii.
  for(let r=1;r<=6;r++)for(let s=1;s<=6;s++)for(let d=0;d<=13;d++){
    assert.equal(position(r,s,d),position(s,r,d));
    const pts=shared(r,s,d);
    const disc=4*d*d*r*r-(d*d+r*r-s*s)**2;
    const count=!d&&r===s?Infinity:1+Math.sign(disc);
    assert.equal(pts?.length??Infinity,count);
    for(const p of pts??[]){close(dist(p,[0,0]),r);close(dist(p,[d,0]),s);}
  }
});

test("the difference line is necessary, and only zero residuals on that line give common points",async()=>{
  const {commonDrawing,commonLine,chordEquation,residual,equalCircles}=await loadContent("../lib/common-chord");
  const {reviewCandidatesFor}=await loadContent("../lib/progress");
  const examples=lessons.find(l=>l.slug==="circle-common-chord").examples;
  const get=q=>q.steps.find(s=>s.drawing?.kind==="chord")?.drawing.task;
  const items=questionBank.filter(get),counts=new Set(),coordinates=new Set();
  assert.equal(items.length,14);
  assert.deepEqual(examples.map(e=>e.steps.findIndex(s=>s.drawing)+1),[5,4]);
  assert.equal(commonDrawing(equalCircles).sample(0).offset,-4);
  assert.throws(()=>commonLine({first:equalCircles.first,second:equalCircles.first}));
  const decision=question=>{
    const {first:a,second:b}=get(question);
    if(question.prompt.includes("ありますか"))return "existence";
    if(a.scale||b.scale)return "scale";
    if(a.square!==b.square)return "constant";
    return chordEquation(get(question)).variable==="x+y"?"diagonal":"parallel";
  };
  for(const q of items){
    if(q.pairedReviewOf)continue;
    const peers=reviewCandidatesFor(q.id);
    assert.ok(peers.length,q.id);
    for(const other of peers)assert.equal(decision(other),decision(q),q.id);
  }
  for(const task of [equalCircles,...[...examples,...items].map(get)]){
    const {first,second}=task;
    const {points,dots,frame,circles,sample}=commonDrawing(task);
    const {line:{a,b,c}}=commonLine(task);
    const count=points.length;
    counts.add(count);
    const d2=dist(first.at,second.at)**2;
    const prod=4*first.square*second.square;
    const delta=prod-(d2-first.square-second.square)**2;
    assert.equal(count,Math.abs(delta)<1e-8?1:1+Math.sign(delta));
    const key=JSON.stringify(points.map(p=>p.map(Math.round)).sort());
    assert.ok(!coordinates.has(key),key);
    coordinates.add(key);
    for(const dot of dots)for(const {center,radius} of circles)close(dist(dot,center),radius);
    for(let i=0;i<=100;i++){
      const {low,high,offset}=sample(i/100);
      if(i<100)assert.equal(Math.sign(offset),count===2?-1:1);
      else if(count)close(offset,0);
      else assert.ok(offset>0);
      for(const p of [low,high]){
        close(a*p[0]+b*p[1]+c,0);
        for(const condition of [first,second]){
          close(residual(condition,p),offset);
          const [x,y]=p,[u,v]=condition.at,k=condition.scale??1;
          close(k*((x-u)**2+(y-v)**2)-k*condition.square,k*offset);
        }
        if(count&&i===100)assert.ok(dots.some(q=>dist(q,frame.project(p))<1e-9));
      }
    }
  }
  assert.deepEqual([...counts].sort(),[0,1,2]);
});

test("both directions of a locus hold throughout the trace, including its exact interval limits",async()=>{
  const {distanceDrawing,middleDrawing,placement}=await loadContent("../lib/locus");
  const {reviewCandidatesFor}=await loadContent("../lib/progress");
  const examples=lessons.find(l=>l.slug==="locus-equations").examples;
  const get=q=>q.steps.find(s=>s.drawing?.kind==="locus")?.drawing.task;
  const items=questionBank.filter(get);
  assert.equal(items.length,17);
  assert.deepEqual(examples.map(e=>e.steps.findIndex(s=>s.drawing)+1),[3,3,4]);
  const tasks=[...examples,...items].map(get);
  assert.equal(new Set(tasks.map(task=>JSON.stringify(task))).size,tasks.length);
  const contrast=new Set(),ratios=new Set();
  for(const q of items){
    if(q.pairedReviewOf)continue;
    const work=t=>t.kind==="middle"?(t.exclude?"excluded":"closed"):t.ratio===1?"bisector":"ratio";
    const peers=reviewCandidatesFor(q.id);
    assert.ok(peers.length,q.id);
    for(const other of peers)assert.equal(work(get(other)),work(get(q)),q.id);
  }
  for(const task of tasks){
    const mid=task.kind==="middle",f=mid?middleDrawing(task):distanceDrawing(task);
    const {ox,oy,s}=f.frame;
    const read=([u,v])=>[(u-ox)/s,(oy-v)/s];
    const show=p=>placement(f.frame,p);
    if(mid)contrast.add(task.exclude??"none");
    else ratios.add(task.ratio);
    for(let j=0;j<=200;j++){
      const t=j/200,sample=f.sample(t);
      const {P}=sample,[x,y]=read(P);
      let names,dots;
      if(mid){
        const {Q,active,pName,qName}=sample;
        const {slope:m,intercept:b,lo,hi,exclude}=task;
        assert.equal(active,!exclude||j>0);
        close(y,m*x+b/2);
        closePoint(read(Q),[2*x,2*y]);
        closePoint(midpoint(f.O,Q),P);
        if(j===0||j===200)close(2*x,(j===0)!==(exclude==="right")?lo:hi);
        if(active){
          assert.ok(2*x>=lo-1e-9&&2*x<=hi+1e-9);
          if(exclude==="right")assert.ok(2*x<hi);
          if(exclude==="left")assert.ok(2*x>lo);
        }
        names=[f.origin,pName,qName];
        dots=[f.O,...f.domain,...f.image,P,Q];
      }else{
        const {A,B,C,R,barScale}=f;
        const {ratio:k,axis,a,b}=task;
        closePoint(read(A),axis==="x"?[a,0]:[0,a]);
        closePoint(read(B),axis==="x"?[b,0]:[0,b]);
        close(dist(P,A),k*dist(P,B));
        close(sample.pa,barScale*dist(P,A));
        close(sample.pb,barScale*dist(P,B));
        assert.ok(0<sample.pb&&sample.pa<=225+1e-9);
        if(k>1){
          close(dist(P,C),R);
          if(!j)closePoint(P,f.sample(1).P);
        }else close(axis==="x"?x:y,(a+b)/2);
        names=[show(f.first),show(f.second),show(sample.label)];
        dots=[A,B,P];
      }
      names.push([327,oy],[ox,13]);
      for(const [i,[u,v]] of names.entries()){
        for(const [x,y] of names.slice(i+1))assert.ok(Math.abs(u-x)>20||Math.abs(v-y)>21);
        for(const [x,y] of dots)assert.ok(Math.hypot(Math.max(0,Math.abs(u-x)-8),Math.max(0,Math.abs(v-y)-10))>6);
      }
    }
  }
  assert.deepEqual([...contrast].sort(),["left","none","right"]);
  assert.deepEqual([...ratios].sort(),[1,2,3]);
});

test("a moving locus keeps each letter next to its point and leaves the midpoint connector legible",async()=>{
  const {distanceDrawing,middleDrawing,placement}=await loadContent("../lib/locus");
  const figures=[...lessons.flatMap(l=>l.examples),...questionBank]
    .flatMap(q=>q.steps.map(s=>s.drawing).filter(d=>d?.kind==="locus"));
  assert.equal(figures.length,21);
  for(const {task} of figures){
    const mid=task.kind==="middle",f=mid?middleDrawing(task):distanceDrawing(task);
    const show=p=>placement(f.frame,p);
    let prev;
    for(let i=0;i<=400;i++){
      const sample=f.sample(i/400);
      const {P,Q}=sample;
      const marks=mid?[f.O,P,Q]:[f.A,f.B,P];
      const names=mid?[f.origin,sample.pName,sample.qName]:[show(f.first),show(f.second),show(sample.label)];
      const id=JSON.stringify(task)+" "+i;
      for(const [j,name] of names.entries()){
        if(prev)assert.ok(dist(prev[j],name)<3,id);
        const dots=mid?marks.concat(f.domain,f.image):marks;
        for(const point of dots)assert.ok(dist(point,name)>19.5,id);
        for(const point of marks)assert.ok(dist(point,name)>=dist(marks[j],name),id);
        for(const other of names.slice(j+1))assert.ok(dist(other,name)>=26,id);
        if(!mid)continue;
        // A white gap round a letter is no substitute for preserving OQ.
        for(const [a,b] of [[f.O,Q],f.domain,f.image]){
          const u=b[0]-a[0],v=b[1]-a[1];
          const [x,y]=name.map((n,k)=>n-a[k]);
          if(x*u+y*v<0||x*u+y*v>u*u+v*v)continue;
          assert.ok(Math.abs(x*v-y*u)>14.5*Math.hypot(u,v),id);
        }
      }
      prev=names;
    }
  }
});

test("a new diameter determines the entire example up to both roots and the matching drawing",async()=>{
  const {intersectionSample}=await loadContent("intersection-exercises");
  const {cut}=await loadContent("../lib/intersections");
  const {examples}=lessons.find(l=>l.slug==="chapter-three-check");
  const sample=(a,b,axis,at)=>intersectionSample({title:examples[0].title,
    intersection:{method:"diameter-cut",a,b,axis,at}});
  assert.deepEqual(examples[0],sample([-1,2],[3,0],"y",3));
  for(const [a,b,axis,at] of [
    [[-1,2],[3,0],"y",3],[[1,-3],[3,1],"x",4],
  ]){
    const e=sample(a,b,axis,at);
    const task=e.steps.find(s=>s.drawing).drawing.task;
    const center=a.map((v,i)=>(v+b[i])/2);
    const squared=p=>p.reduce((z,x,i)=>z+(x-center[i])**2,0);
    assert.deepEqual(task.center,center);
    assert.equal(task.square,squared(a));
    assert.equal(task.square,squared(b));
    assert.ok(e.prompt.includes('A('+a+'),B('+b+')'));
    assert.ok(e.prompt.includes(axis+'='+at));
    assert.ok(e.steps[0].tex.endsWith('=('+center+')'));
    const points=cut(task).points;
    assert.equal(points.length,2);
    for(const [i,p] of points.entries()){
      assert.equal(squared(p),task.square);
      assert.equal(p[axis==='x'?0:1],at);
      assert.ok(e.steps.at(-1).text.includes((i?'Q':'P')+'('+p+')'));
      assert.notDeepEqual(p,a);
      assert.notDeepEqual(p,b);
    }
  }
  assert.throws(()=>sample([0,0],[2,2],"x",4));
  const t=examples[1].steps.at(-1).drawing.task;
  assert.equal(t.kind,"middle");
  const {middleDrawing}=await loadContent("../lib/locus");
  const {sample:position,frame}=middleDrawing(t);
  for(const x of [0,.25,1,1.625,2]){
    const {P,Q,active}=position(x/2);
    assert.ok(active);
    assert.deepEqual(P,frame.project([x,2-x]));
    assert.deepEqual(Q,frame.project([2*x,4-2*x]));
  }
});

test("an exercise or example has one complete source and its figure cannot be silently discarded",async()=>{
  const {readGeometryExample,readGeometryExercise}=await loadContent("chapter-three");
  const {loadDisplay}=await import("../scripts/test-display-module.mjs");
  const {stepPicture}=await loadDisplay("StepPicture");
  const region={kind:'half-plane',slope:1,side:'above',closed:false,intercept:0};
  const prompt={title:'A',prompt:'B',steps:[{title:'C',text:'D'}]};
  assert.equal(readGeometryExample(prompt),prompt);
  assert.throws(()=>readGeometryExample({...prompt,region}),/one model/);
  assert.throws(()=>readGeometryExample({title:'A',region,circle:{}}),/one model/);
  for(const row of [{regoin:region},{region:null},{steps:[]},{region,answer:'D'}]){
    assert.throws(()=>readGeometryExercise({id:'B',...row}),/one model/);
  }
  const ex=readGeometryExample({title:'A',region});
  assert.equal(stepPicture(ex.steps,'A').after,2);
  assert.throws(()=>stepPicture([...ex.steps,...ex.steps],'A'),/Multiple diagrams/);
});

test("reading a point keeps a proposed height distinct from the value of the function",async()=>{
  const {heightData,ordinateFrame}=await loadContent("../lib/ordinate");
  const cases=questionBank.filter(q=>q.steps.some(s=>s.drawing?.kind==="point-read"));
  const examples=lessons.find(l=>l.slug==="points").examples;
  assert.equal(cases.length,13);
  assert.equal(examples.length,2);
  const comparisons=new Set();
  for(const q of [...cases,...examples]){
    const task=q.steps.find(s=>s.drawing?.kind==="point-read").drawing.task;
    const {x,h,y,intercept,slope,f}=heightData(task);
    assert.equal(h,(slope===undefined?x*x:x*slope)+intercept);
    if(task.mode==="compare"){
      comparisons.add(h===y);
      if(q.kind==="choice")assert.equal(q.correct,h===y?0:1);
      if(q.kind==="number")assert.equal(q.correct,h);
    }else if(task.mode==="read"){
      if(q.kind)assert.equal(q.correct,h);
    }else if(task.mode==="level"){
      assert.equal(f(-x),h);
      assert.equal(f(x),h);
      if(q.kind)assert.equal(q.options[q.correct],`$(${x},${h})$ と $(${-x},${h})$`);
    }else{
      const start=ordinateFrame(task,0);
      if(q.kind)assert.equal(q.correct,y-x*slope);
      for(const t of [0,.35,.5,.95,1]){
        const frame=ordinateFrame(task,t);
        close(frame.X(x),start.X(x));
        close(frame.Y(y),start.Y(y));
        close(frame.c,t*(y-x*slope));
        if(t===1)close(slope*x+frame.c,y);
      }
    }
    if(!slope){
      const end=ordinateFrame(task,1);
      const [a,b,c,d,e,g]=end.path.slice(1).split(/[ Q]+/).map(Number);
      for(const t of [0,.15,.5,.8,1]){
        const u=(a*(1-t)**2+2*t*(1-t)*c+e*t*t-end.X(0))/end.dx;
        close(b*(1-t)**2+2*t*(1-t)*d+g*t*t,end.Y(u*u+intercept));
      }
    }
  }
  assert.equal(comparisons.size,2);
  assert.throws(()=>heightData({mode:"level",root:-1}));
});

test("coordinate preparation models another input before the student tries the point",async()=>{
  const {coordinates}=await loadContent("warmup-arithmetic");
  const ready=questionBank.filter(q=>q.id.endsWith("p-ready-order-v1"));
  assert.equal(ready.length,2);
  for(const q of ready)assert.ok(!JSON.stringify(coordinates).includes(`(${q.correct},`));
  const guided=questionBank.find(q=>q.id==="p-guide-2-v1");
  assert.equal(guided.options[guided.correct],guided.answer);
  assert.equal(guided.answer,String.raw`$b=3\cdot(-4)+1$`);
});

test("a reading figure belongs only to its own passage, and moving to the graph leaves it fixed",async()=>{
  const {readingPassages}=await loadContent("reading-passages");
  const {ordinateFrame}=await loadContent("../lib/ordinate");
  for(const lesson of lessons.filter(l=>l.readingFigures?.length)){
    const passages=readingPassages(lesson.slug,lesson.introduction,lesson.rule);
    const targets=new Set();
    for(const {text} of lesson.readingFigures){
      assert.equal(passages.filter(p=>p.text===text).length,1,lesson.slug);
      assert.ok(!targets.has(text),lesson.slug);
      targets.add(text);
    }
  }
  const lesson=lessons.find(l=>l.slug==="points");
  const [start,end]=lesson.readingFigures;
  const a=start.drawing.task,b=end.drawing.task;
  const f=ordinateFrame(a,1),g=ordinateFrame(b,0);
  assert.equal(f.x,g.x);
  assert.equal(f.path,g.path);
  assert.equal(g.Y(b.fromY),f.Y(a.y));
  assert.equal(f.h-f.y,1);
  assert.equal(g.h,g.y);
  for(const [p,model] of [[start,f],[end,g]]){
    assert.ok(p.text.includes(`$(${model.x},${model.y})$`));
  }
});

test("the two cubic identities rearrange solids rigidly, without overlap or hidden volumes",async()=>{
  const {cubeVolumes,corners,visibleSides}=await loadContent("../lib/cube-volumes");
  const edges=v=>[1,2,4].map(i=>diff(v[i],v[0]));
  const span=vv=>Array.from({length:3},(_,i)=>Math.max(...vv.map(v=>v[i]))-Math.min(...vv.map(v=>v[i])));
  const disjoint=(a,b)=>{
    // Face normals already suffice here. A separating plane is a witness
    // that no interior points of these two boxes coincide.
    return [...edges(a),...edges(b)].some(n=>{
      const A=a.map(v=>dot(n,v)),B=b.map(v=>dot(n,v));
      return Math.max(...A)<=Math.min(...B)+1e-8||Math.max(...B)<=Math.min(...A)+1e-8;
    });
  };
  for(const [kind,last,count] of [["expand",1,8],["factor",3,4]]){
    const start=cubeVolumes(kind,0);
    const initial=new Map(start.pieces.map(p=>[p.key,p.size]));
    assert.equal(initial.size,count);
    for(const p of start.pieces)for(const v of corners(p))for(const x of v)assert.ok(x>=0&&x<=3);
    assert.equal(start.pieces.reduce((v,p)=>v+p.size.reduce((a,b)=>a*b),0),27);
    for(let i=0;i<=last*100;i++){
      const t=i/100;
      const {pieces,project}=cubeVolumes(kind,t);
      assert.equal(pieces.length,count-Number(kind==="factor"&&t>=2));
      for(const [j,p] of pieces.entries()){
        const v=corners(p);
        const E=edges(v);
        for(const [k,e] of E.entries()){
          close(Math.hypot(...e),initial.get(p.key)[k]);
          close(dot(e,E[(k+1)%3]),0);
        }
        assert.ok(visibleSides(p).length>=2);
        for(const point of v){
          const [x,y]=project(point);
          assert.ok(point[2]>=-1e-8,`${kind} ${t} below floor`);
          assert.ok(x>2&&x<358&&y>2&&y<238);
        }
        for(const q of pieces.slice(j+1))assert.ok(disjoint(v,corners(q)),`${kind} ${t} ${p.key} ${q.key}`);
      }
    }
    const {pieces,project}=cubeVolumes(kind,last);
    const rects=pieces.map(p=>corners(p).map(project));
    for(const [i,a] of rects.entries())for(const b of rects.slice(i+1)){
      const interval=(u,j)=>u.map(p=>p[j]);
      assert.ok([0,1].some(j=>{
        const A=interval(a,j),B=interval(b,j);
        return Math.max(...A)+4<Math.min(...B)||Math.max(...B)+4<Math.min(...A);
      }),kind+" must leave room to count each piece");
    }
    const byGroup=[...pieces].sort((a,b)=>a.group-b.group);
    if(kind==="expand"){
      assert.deepEqual(byGroup.map(p=>p.group),[0,1,1,1,2,2,2,3]);
      for(const p of pieces)assert.equal(p.size.filter(v=>v===1).length,p.group);
    }else{
      assert.deepEqual(byGroup.map(p=>p.key),["slab","strip","small"]);
      for(const p of pieces){
        const [a,b,h]=span(corners(p));
        close(h,2);
        close(a*b,[9,3,1][p.group]);
        close(Math.min(...corners(p).map(v=>v[2])),0);
      }
    }
  }
});

test("a distance review solves a different triangle before returning to the two points",async()=>{
 const {exerciseById}=await loadContent("lessons");
 const {repairForCheck}=await loadContent("targeted-repair");
 const {diagnosticChecksFor}=await loadContent("diagnostic-paths");
 const {requestedCalculations,calculationKeys}=await import("../scripts/review-overlap.mjs");
 for(const [id,key] of [
  ["point-distance-guided-point-distance-2-v1","legs:6,8"],
  ["point-distance-practice-point-distance-1-v1","legs:5,12"],
  ["mc-space-check-guided-2-v1","legs:5,6"],
 ]){
  const q=exerciseById[id],check=diagnosticChecksFor(q).find(c=>c.id==="distance");
  assert.ok(check&&requestedCalculations(q.prompt).has(key),id);
  const {repair,practice}=repairForCheck(check,[q]);
  assert.ok(repair.text.trim()&&practice.length,id);
  for(const line of [check.prompt,repair.text,repair.check,repair.answer,...practice.map(e=>e.prompt)]){
   assert.ok(!calculationKeys(line).has(key),id+" "+line);
  }
 }
});

test("turn the plane edge on to read the true lengths of PH, HQ and PQ",async()=>{
 const {planeDistanceFrame}=await loadContent("../lib/plane-distance");
 const {lessons,exerciseById}=await loadContent("lessons");
 const chapter=lessons.find(l=>l.slug==="mc-space-check");
 const [projections,triangles]=chapter.examples.map(e=>[e,exerciseById[e.guidedIds[0]]]);
 for(const [i,case_] of triangles.entries()){
  const task=case_.steps[0].drawing.task,source=projections[i].steps[0].drawing.task;
  assert.deepEqual(source.p,task.p);
  const {p:[x,y,z],q:[u,v]}=task;
  assert.ok(case_.prompt.includes("P("+task.p+")")&&case_.prompt.includes("Q("+task.q+",0)"));
  closePoint(planeDistanceFrame(source,0).tip,planeDistanceFrame(source,0).point);
  closePoint(planeDistanceFrame(source,1).tip,planeDistanceFrame(source,1).foot);
  for(let j=0;j<=100;j++){
   const {point:p,foot:h,target:q,scale,base,total,floor}=planeDistanceFrame(task,j/100);
   close(p[0],h[0]);
   close(base,Math.hypot(u-x,v-y));
   close(total,(u-x)**2+(v-y)**2+z*z);
   assert.ok(p[1]>h[1]&&q[0]>h[0]);
   if(j===100){
    for(const [,height] of [...floor,q])close(height,h[1]);
    close(dist(q,p)/scale,Math.sqrt(total));
    close(dist(q,h)/scale,base);
    close(dist(h,p)/scale,-z);
   }
  }
 }
});

test("the angles turn rigidly about their side midpoints and line up on the parallel",async()=>{
 const {cornerFrame,offset}=await loadContent("../lib/chapter-geometry");
 for(const [a,b] of [[46,59],[52,63]])for(let k=0;k<=100;k++){
  const {A,B,C,left,right,c,translatedA:U,translatedB:V}=cornerFrame({a,b,cross:false},k/100);
  close(c+a+b,180);
  for(const [p,q,turn,base] of [[A,U,left,0],[B,V,right,180]]){
   const center=midpoint(p,C);
   close(dist(center,p),dist(center,q));
   close(dist(center,offset(p,23,base)),dist(center,offset(q,23,turn+base)));
   if(k===100){closePoint(q,C);close(offset(q,23,turn+base)[1],C[1]);}
  }
  const cross=cornerFrame({a,b,cross:true},k/100);
  if(k>=35){
   closePoint(midpoint(cross.A,cross.D),cross.C);
   closePoint(midpoint(cross.B,cross.E),cross.C);
  }
 }
});

test("equal openings give the perpendicular bisector and a fold along OR exchanges P and Q",async()=>{
 const {bisectorFrame,foldPoint}=await loadContent("../lib/chapter-geometry");
 for(let k=0;k<=100;k++){
  const t=k/100;
  for(const mode of ["expand","segment"]){
   const {A,B,P,Q,r}=bisectorFrame({mode},t);
   closePoint(midpoint(P,Q),midpoint(A,B));
   for(const x of [A,B])for(const y of [P,Q])close(dist(x,y),r);
   close(dot(diff(P,Q),diff(A,B)),0);
   if(k===0&&mode==="expand")closePoint(P,Q);
   if(k===100)assert.ok(dist(P,Q)>0);
  }
  for(const angle of [70,110]){
   const {O,P,Q,R}=bisectorFrame({mode:"angle",angle,proof:true},t);
   close(dist(O,P),dist(O,Q));close(dist(P,R),dist(Q,R));
   const H=midpoint(P,Q),F=foldPoint(P,Q,t);
   close(dot(diff(P,Q),diff(R,O)),0);
   const z=Math.sin(t*Math.PI)*dist(P,H);
   for(const v of [O,R])close(Math.hypot(dist(v,F),z),dist(v,P));
   if(k===0)closePoint(P,F);
   if(k===100)closePoint(Q,F);
  }
 }
});

test('a vertical interval sweeps the two circular boundaries, not a disk of radius R-r',async()=>{
 const {washerFrame,radii}=await loadContent('../lib/washer');
 for(const profile of ["level","diagonal"]){
  for(let k=0;k<=100;k++){
   const x=k/50,{outer,inner}=radii(profile,x);
   close(inner,x*x);
   close(outer,profile==="level"?4:2*x);
   assert.ok(outer>=inner&&inner>=0);
  }
  const {outer,inner}=radii(profile,1);
  let angle=0,view=0;
  for(let j=0;j<=128;j++){
   const f=washerFrame(profile,j/128);
   assert.ok(f.turn>=angle&&f.view>=view);
   angle=f.turn;view=f.view;
   for(const [arc,radius] of [[f.outerArc,outer],[f.innerArc,inner]]){
    closePoint(arc[0],[0,radius]);
    for(const [k,[u,v]] of arc.entries()){
     const a=angle*k/(arc.length-1);
     close(u,radius*Math.sin(a)*Math.sin(view));
     close(v,radius*Math.cos(a));
     if(j===128)close(Math.hypot(u,v),radius);
    }
   }
  }
  close(angle,2*Math.PI);close(view,Math.PI/2);
  close(outer**2-inner**2,profile==="level"?15:3);
 }
});
test("a prescribed contact and a pair of unknown contacts use distinct compass constructions",async()=>{
 const {lessons,questionBank}=await loadContent("lessons");
 const {constructionPlan,onCircle}=await loadContent("../lib/construction");
 const entries=[...lessons.flatMap(l=>l.examples),...questionBank].filter(q=>
    q.steps.some(s=>s.drawing?.kind==="compass"&&s.drawing.task.kind.startsWith("tangent-")));
 const seen=new Set();
 for(const q of entries){
   const steps=q.steps.map(s=>s.drawing.task);
   assert.deepEqual(steps.map(s=>s.step),[0,1,2],q.id);
   const [task]=steps;
   const plan=constructionPlan(task);
   for(const item of steps.slice(1)){
     assert.deepEqual(item,{...task,step:item.step});
     assert.deepEqual(constructionPlan(item),plan);
   }
   const path=id=>plan.paths.find(p=>p.id===id);
   const pt=id=>plan.labels.find(p=>p.id===id).at;
   const O=pt("O"),r=path("given").radius;
   const supplied=task.kind==="tangent-point";
   const goal=pt(supplied?"T":"P");
   closePoint(goal,onCircle(O,dist(goal,O),task.angle));
   seen.add(JSON.stringify(task));
   for(const {at,position:[x,y]} of plan.labels){
     assert.ok(0<=at[0]&&at[0]<=plan.width&&0<=at[1]&&at[1]<=plan.height);
     assert.ok(x>=10&&x<=plan.width-10&&y>=10&&y<=plan.height-10,q.id);
     for(const p of plan.labels)if(p.at!==at)assert.ok(dist([x,y],p.at)>dist([x,y],at)+3,q.id);
     assert.ok(dist([x,y],at)<32,q.id);
   }
   const center=supplied?pt("T"):pt("M");
   const [a,b]=supplied?[pt("A"),pt("B")]:[O,pt("P")];
   closePoint(midpoint(a,b),center);
   const radius=path("cross-0").radius;
   assert.ok(radius>dist(a,b)/2);
   const hits=Array.from({length:4},(_,i)=>{
     const arc=path("cross-"+i);
     closePoint(arc.center,i<2?a:b);
     close(arc.radius,radius);
     return onCircle(arc.center,radius,(arc.from+arc.to)/2);
   });
   closePoint(hits[0],hits[2]);closePoint(hits[1],hits[3]);
   assert.ok(dist(hits[0],hits[1])>0);
   closePoint(midpoint(hits[0],hits[1]),center);
   const right=(a,b,c)=>close(dot(diff(a,b),diff(c,b)),0,1e-7);
   if(supplied){
     assert.match(q.prompt,/円周上/);
     close(dist(O,pt("T")),r);
     close(dist(a,center),path("equal").radius);
     close(path("equal").radius,path("same-opening").radius);
     const {a:start,b:end}=path("tangent");
     closePoint(midpoint(start,end),center);
     right(O,center,end);
     assert.match(q.steps[1].text,/より大きい同じ半径/);
   }else{
     assert.match(q.prompt,/外点/);
     assert.ok(dist(O,pt("P"))>r);
     close(dist(a,center),path("aux").radius);
     closePoint(path("aux").center,center);
     for(const name of ["T","U"]){
       const X=pt(name);
       close(dist(O,X),r);
       close(dist(center,X),path("aux").radius);
       right(O,X,pt("P"));
       closePoint(path("tangent-"+name).a,pt("P"));
     }
     assert.ok(dist(pt("T"),pt("U"))>0);
   }
 }
 assert.equal(seen.size,18);
 assert.equal(entries.length,26);
});

test("a moving parallel keeps the same fraction on both rays, even in an incorrect proposal",async()=>{
  const {lessons,questionBank}=await loadContent("lessons");
  const {constructionPlan,onCircle,towards}=await loadContent("../lib/construction");
  // The worked example now uses the third of four marks. Keep testing the two-part construction too.
  const {divisions}=await loadContent("matha-constructions");
  const entries=[...lessons.flatMap(l=>l.examples),...questionBank,divisions("divide")[0]].filter(q=>
    q.steps.some(s=>s.drawing?.kind==="compass"&&"count" in s.drawing.task));
  const counts=new Set(),proposals=[];
  for(const q of entries){
    const [task]=q.steps.map(s=>s.drawing.task);
    const {count:n,part:k,kind}=task;
    const plan=constructionPlan(task);
    assert.deepEqual(q.steps.map(s=>s.drawing.task),[0,1,2].map(step=>({...task,step})));
    const path=id=>plan.paths.find(p=>p.id===id);
    const pt=id=>plan.labels.find(p=>p.id===id).at;
    const A=pt("A"),B=pt("B"),C=pt("C");
    closePoint(B,onCircle(A,dist(A,B),task.angle));
    assert.ok(k>0&&k<n);
    for(const {text,at,position} of plan.labels){
      if(!text)continue;
      for(const p of plan.labels)if(p.at!==at)assert.ok(dist(position,p.at)>dist(position,at)+3,q.id);
      assert.ok(dist(position,at)<32,q.id);
    }
    for(let i=1;i<=n;i++){
      const arc=path("tick-"+i);
      const point=pt(i===k?"D":i===n?"C":"tick-"+i);
      closePoint(arc.center,towards(A,C,(i-1)/n));
      close(arc.radius,dist(A,C)/n);
      closePoint(point,towards(A,C,i/n));
      closePoint(point,onCircle(arc.center,arc.radius,(arc.from+arc.to)/2));
    }
    closePoint(path("join").a,C);
    closePoint(path("join").b,B);
    const slide=path("slide"),stop=kind==="divide"?1:k;
    closePoint(slide.origin,A);closePoint(slide.a,C);closePoint(slide.b,B);
    close(slide.scale,stop/n);
    for(let i=stop;i<n;i++){
      const line=path("parallel-"+i);
      if(kind==="ratio"&&i!==k){assert.equal(line,undefined);continue;}
      const t=(line.time[0]-slide.time[0])/(slide.time[1]-slide.time[0]);
      close(1+(slide.scale-1)*t,i/n);
      closePoint(line.a,towards(A,C,i/n));
      closePoint(line.b,towards(A,B,i/n));
      closePoint(line.b,pt(i===k?"P":"part-"+i));
    }
    close(dist(A,pt("P"))/dist(pt("P"),B),k/(n-k));
    if(kind==="divide"){
      counts.add(n);
      assert.ok(q.prompt.includes("$"+n+"$ 等分"),q.id);
      assert.ok(q.steps[2].text.includes("\\frac{1}{"+n+"}"),q.id);
    }else{
      const [,a,b]=q.prompt.match(/AP:PB=(\d+):(\d+)/);
      const ok=a*(n-k)===b*k;
      assert.deepEqual(task.goal,[Number(a),Number(b)],q.id);
      if(task.compare){
        // Identify a proposal by its construction, not the wording of the question.
        assert.match(q.prompt,/正誤.*理由|作れますか。理由/,q.id);
        assert.ok(q.prompt.includes("$"+n+"$ 回")&&q.prompt.includes("$"+k+"$ 番目"),q.id);
        assert.ok(q.steps[0].text.includes("AD:AC="+k+":"+n),q.id);
        assert.ok(q.steps[1].text.includes("AP:AB="+k+":"+n),q.id);
        proposals.push(ok);
        assert.ok(q.answer.startsWith(ok?"作れます":"作れません"));
      }else assert.ok(ok,q.id);
      assert.ok(q.steps.at(-1).text.includes("AP:PB="+k+":"+(n-k)),q.id);
    }
  }
  assert.deepEqual([...counts].sort((a,b)=>a-b),[2,3,4,5,6,7,8,9,10]);
  assert.deepEqual(proposals.sort(),[false,true]);
  assert.equal(entries.length,27);
});

test("bisectors fold about the common side, with each compass arc passing through its named point",async()=>{
  const {lessons,questionBank}=await loadContent("lessons");
  const {constructionPlan,onCircle}=await loadContent("../lib/construction");
  const {foldPoint}=await loadContent("../lib/chapter-geometry");
  const entries=[...lessons.flatMap(l=>l.examples),...questionBank].filter(q=>
    q.steps.some(s=>s.drawing?.kind==="compass"&&s.drawing.task.kind.startsWith("bisect-")));
  const angleKinds=new Set();
  for(const q of entries){
    const [task]=q.steps.map(s=>s.drawing.task);
    assert.deepEqual(q.steps.map(s=>s.drawing.task),[0,1,2].map(step=>({...task,step})));
    const plan=constructionPlan(task);
    const path=id=>plan.paths.find(p=>p.id===id);
    const pt=id=>plan.labels.find(p=>p.id===id).at;
    const A=pt("A"),B=pt("B"),P=pt("P"),Q=pt("Q");
    const {a,b,p,q:end}=path("fold");
    const axis=path("axis");
    closePoint(axis.a,a);
    close(dot(diff(a,b),diff(p,end)),0,1e-7);
    close(dist(a,p),dist(a,end));close(dist(b,p),dist(b,end));
    closePoint(foldPoint(p,end,0),p);
    closePoint(foldPoint(p,end,.5),midpoint(p,end));
    closePoint(foldPoint(p,end,1),end);
    assert.ok(dist(p,end)>0&&dist(a,b)>0);
    for(const {id,at,position} of plan.labels){
      for(const l of plan.labels)if(l.id!==id)assert.ok(dist(position,l.at)>dist(position,at)+3,q.id);
      assert.ok(dist(position,at)<32,q.id);
    }
    const cross=(id,from,reach)=>{
      const arc=path(id);
      closePoint(arc.center,from);
      closePoint(onCircle(from,arc.radius,(arc.from+arc.to)/2),reach);
    };
    if(task.kind==="bisect-segment"){
      const M=pt("M");
      closePoint(midpoint(A,B),M);closePoint(midpoint(P,Q),M);
      closePoint(a,P);closePoint(b,Q);closePoint(p,A);closePoint(end,B);
      closePoint(axis.b,Q);
      for(let i=0;i<4;i++){
        cross("cross-"+i,i<2?A:B,i%2?Q:P);
        assert.ok(path("cross-"+i).radius>dist(A,B)/2);
      }
      assert.match(q.steps[0].text,/半分より大きい/);
    }else{
      const O=pt("O"),R=pt("R");
      closePoint(a,O);closePoint(b,R);closePoint(p,P);closePoint(end,Q);
      const k=Math.sign(task.opening-90);
      angleKinds.add(k);
      assert.ok(q.prompt.includes(k>0?"鈍角":k<0?"鋭角":"直角"));
      const r=path("given").radius;
      for(const [point,tip,sign] of [[P,A,-1],[Q,B,1]]){
        const theta=task.angle+sign*task.opening/2;
        closePoint(point,onCircle(O,r,theta));
        closePoint(tip,onCircle(O,dist(O,tip),theta));
        assert.ok(dist(O,tip)>r);
      }
      cross("p",P,R);cross("q",Q,R);
      close(dist(P,R),r);close(dist(Q,R),r);
      closePoint(R,onCircle(O,dist(O,R),task.angle));
      assert.ok(dist(axis.b,O)>dist(R,O));
      closePoint(axis.b,onCircle(O,dist(axis.b,O),task.angle));
      close(path("upper").to-path("upper").from,task.opening/2);
      close(path("lower").to-path("lower").from,task.opening/2);
    }
  }
  assert.equal(angleKinds.size,3);
  assert.deepEqual(entries.filter(q=>q.stage==="ready").map(q=>q.id),[
    "ma-space-construction-check-ready-1-v1","ma-space-construction-check-ready-2-v1",
  ]);
  assert.equal(entries.length,28);
});

test("two successive perpendiculars produce a parallel through the indicated exterior point",async()=>{
  const {lessons,questionBank}=await loadContent("lessons");
  const {constructionPlan,onCircle}=await loadContent("../lib/construction");
  const entries=[...lessons.flatMap(l=>l.examples),...questionBank].filter(q=>
    q.steps.some(s=>s.drawing?.kind==="compass"&&"side" in s.drawing.task));
  const orientations=new Set();
  for(const q of entries){
    const [task]=q.steps.map(s=>s.drawing.task);
    const parallel=task.kind==="parallel",s=task.side;
    const plan=constructionPlan(task);
    assert.deepEqual(q.steps.map(s=>s.drawing.task),(parallel?[0,1,2,3]:[0,1,2]).map(step=>({...task,step})));
    orientations.add(JSON.stringify(task));
    const path=id=>plan.paths.find(p=>p.id===id);
    const pt=id=>plan.labels.find(p=>p.id===id).at;
    for(const {id,at,position} of plan.labels){
      for(const l of plan.labels)if(l.id!==id)assert.ok(dist(position,l.at)>dist(position,at)+3,q.id);
      assert.ok(dist(position,at)<32,q.id);
    }
    const A=pt("A"),B=pt("B"),P=pt("P"),Q=pt("Q"),M=midpoint(A,B);
    const where=task.angle===90?(s===1?"左":"右"):(s===1?"上":"下");
    assert.ok(q.prompt.includes("その"+where+"側に点 $P$"),q.id);
    closePoint(B,onCircle(A,dist(A,B),task.angle));
    closePoint(P,onCircle(M,dist(M,P),task.angle+90*s));
    const base=path("base");
    close(dist(base.a,A)+dist(A,B)+dist(B,base.b),dist(base.a,base.b));
    closePoint(midpoint(P,Q),M);
    const checkArc=(id,from,to,r)=>{
      const arc=path(id);
      closePoint(arc.center,from);close(arc.radius,r);
      closePoint(onCircle(from,r,(arc.from+arc.to)/2),to);
    };
    const r=dist(P,A);
    for(const id of ["A","B"]){
      checkArc("base-"+id,P,pt(id),r);
      checkArc("other-"+id,pt(id),Q,r);
    }
    close(dot(diff(A,B),diff(P,Q)),0,1e-7);
    closePoint(path("axis").a,P);closePoint(path("axis").b,Q);
    assert.ok(path("right-1"));
    if(!parallel){
      assert.ok(!path("parallel"));
      assert.match(q.prompt,/垂線/);
      const {a,b,p,q:end}=path("fold");
      closePoint(a,P);closePoint(b,Q);closePoint(p,A);closePoint(end,B);
      continue;
    }
    const T=pt("T"),U=pt("U"),C=pt("C"),D=pt("D");
    closePoint(midpoint(T,U),P);
    close(dist(Q,U)+dist(U,P)+dist(P,T),dist(Q,T));
    checkArc("top",P,T,dist(P,T));checkArc("bottom",P,U,dist(P,T));
    for(let i=0;i<4;i++)checkArc("cross-"+i,i<2?T:U,i%2?D:C,dist(T,C));
    assert.ok(dist(T,C)>dist(T,P));
    closePoint(path("parallel").a,C);closePoint(path("parallel").b,D);
    close(dist(C,P)+dist(P,D),dist(C,D));
    close(dot(diff(C,D),diff(P,Q)),0,1e-7);
    assert.ok(path("parallel-right-2"));
    assert.match(q.prompt,/平行な直線/);
    assert.match(q.steps.at(-1).text,/同じ平面/);
  }
  assert.equal(entries.length,26);
  assert.equal(orientations.size,18);
});

test("the moving compass arm leaves the visible point names clear without shortening its radius",async()=>{
  const {lessons,questionBank}=await loadContent("lessons");
  const {constructionPlan,onCircle,towards,armDashes}=await loadContent("../lib/construction");
  const {bisectors,divisions,straightLines}=await loadContent("matha-constructions");
  const generated=[...bisectors("bisect-angle"),...divisions("divide"),...divisions("ratio"),
    ...straightLines("perpendicular"),...straightLines("parallel")];
  const seen=new Set();
  let sweeps=0,readings=0,middle=0;
  for(const q of [...lessons.flatMap(l=>l.examples),...questionBank,...generated]){
    const drawing=q.steps[0]?.drawing;
    if(drawing?.kind!=="compass")continue;
    const key=JSON.stringify(drawing.task);
    if(seen.has(key))continue;
    seen.add(key);
    const {paths,labels}=constructionPlan(drawing.task);
    for(const {kind,compass,time:[lo,hi],center,radius,from,to,id} of paths){
      if(kind!=="arc"||!compass||hi<=lo)continue;
      sweeps++;
      const frames=Math.ceil(to-from);
      for(let i=0;i<=frames;i++){
        readings++;
        const f=i/frames,now=lo+(hi-lo)*f;
        const b=onCircle(center,radius,from+(to-from)*f);
        const strokes=armDashes(center,b,labels,now);
        if(id==="aux"&&strokes!=="5 3")middle++;
        const dash=strokes.split(" ").map(Number);
        assert.ok(dash.length%2===0&&dash.every(n=>n>=0&&Number.isFinite(n)));
        let drawn=0;
        for(let t=0,j=0;t<radius;j=(j+2)%dash.length){
          const end=Math.min(radius,t+dash[j]);
          if(end>t){
            // Gaps must not restart the pattern or move later dashes.
            const origin=8*Math.floor((t+1e-8)/8);
            assert.ok(t>=origin-1e-8&&end<=origin+5.00001,q.id+" "+id+" "+t+" to "+end);
            drawn+=end-t;
            const p=towards(center,b,t/radius),v=towards(center,b,end/radius);
            const dx=v[0]-p[0],dy=v[1]-p[1];
            for(const {text,start,position:[x,y]} of labels){
              if(!text||start>now)continue;
              const w=text==="M"?14:11,h=11;
              const clear=Math.abs(p[0]+v[0]-2*x)>2*w+Math.abs(dx)||
                Math.abs(p[1]+v[1]-2*y)>2*h+Math.abs(dy)||
                Math.abs((x-p[0])*dy-(y-p[1])*dx)>w*Math.abs(dy)+h*Math.abs(dx);
              assert.ok(clear,q.id+" "+id+" crossed "+text);
            }
          }
          t=end+dash[j+1];
        }
        assert.ok(drawn>0,q.id+" empty compass arm");
      }
    }
  }
  // A five-mark proposal for 2:5 and a correct 2:3 drawing are separate tasks.
  assert.equal(seen.size,81);
  assert.ok(middle>0&&sweeps>250&&readings>5000);
});

test("the exponential curve, threshold and projected interval solve the displayed question",async()=>{
 const {powerGraph}=await loadContent("../lib/power-order");
 const {lessons,questionBank}=await loadContent("lessons");
 const {exponentialRelation,polynomialRelation}=await import("../scripts/review-overlap.mjs");
 const selected=[...lessons.flatMap(l=>l.examples),...questionBank].filter(q=>q.steps.some(s=>s.drawing?.kind==="power-order"));
 assert.equal(selected.length,27);
 for(const q of selected){
   const task=q.steps.at(-1).drawing.task;
   const {point,cut,lhs,rhs,label,height,span,side,closed}=powerGraph(task);
   const {base,coefficient:m,offset:k,relation:op}=task;
   const b=typeof base==="number"?base:1/base.reciprocalOf;
   const tex=expression=>expression.replaceAll("\\tfrac","\\frac").replace(/\^\{x\}/g,"^x")
     .replace(/\\ge/g,">=").replace(/\\le/g,"<=");
   assert.equal(tex(lhs+op+rhs),tex(q.prompt.split("$")[1]),q.prompt);
   const polynomial=exponentialRelation(q.prompt.split("$")[1]);
   assert.ok(polynomial,q.prompt);
   close(b**(m*cut+k),height);
   const normalize=s=>s.replace(/\\frac\{(\d)\}\{(\d)\}/g,"\\frac$1$2");
   const operator=side===0?"=":(side>0?"\\ge":"\\le");
   const result="x"+(closed?operator:side===1?">":"<")+normalize(label);
   assert.ok(normalize(q.steps.at(-1).text).includes("$"+result+"$"),q.prompt+" "+result);
   if(q.answer)assert.equal(normalize(q.answer),"$"+result+"$。",q.id);
   const ratio=label.match(/^(-?)\\frac\{(\d+)\}\{(\d+)\}$/);
   const [p,d]=ratio?[Number(ratio[1]+ratio[2]),Number(ratio[3])]:[Number(label),1];
   const opX=side===0?"=":(side>0?">":"<")+(closed?"=":"");
   assert.equal(polynomial,polynomialRelation(d+"x"+opX+p),q.prompt);
   assert.ok(cut===0||Math.abs(cut)>span);
   for(let i=-80;i<=80;i++){
     const u=i/80,{x,y}=point(u);
     const v=b**(m*(cut+span*u)+k);
     close(166+135*u,x);close((167-y)*height/53,v);
     assert.ok(x>0&&x<345&&y>0&&y<167);
     if(i===0)continue;
     const holds={">":v>height,">=":v>=height,"<":v<height,"<=":v<=height,"=":v===height}[op];
     assert.equal(Math.sign(u)===side,holds,q.prompt);
   }
 }
});

test("substitution candidates sit at the correct scale and only admissible values return to x",async()=>{
  const {substitutionPlan}=await loadContent("../lib/substitution-roots");
  const {lessons,questionBank}=await loadContent("lessons");
  const selected=[...lessons.flatMap(l=>l.examples),...questionBank].filter(q=>q.steps.some(s=>s.drawing?.kind==="substitution"));
  assert.equal(selected.length,14);
  for(const q of selected){
    const step=q.steps.at(-1),task=step.drawing.task;
    const {base,values:[a,b],expression}=task;
    const {zero,entries}=substitutionPlan(task);
    assert.equal(step.drawing.workingTex,"");
    const qa=q.prompt.split("$")[1];
    const linear=expression==="power"?base+"^x":"\\log_"+base+" x";
    const quadratic=expression==="power"?base*base+"^x":"("+linear+")^2";
    const k=-a-b, c=a*b;
    const term=k===0?"":(k>0?"+":"-")+(Math.abs(k)===1?"":Math.abs(k)+(expression==="power"?"\\cdot":""))+linear;
    assert.equal(qa,quadratic+term+(c>0?"+":"")+(c?String(c):"")+"=0",q.prompt);
    const unit=(entries[1].pos-entries[0].pos)/(b-a);
    assert.ok(unit>0);
    for(const {v,result,pos} of entries){
      close(v*unit,pos-zero);
      assert.equal(result===null,expression==="power"&&v<=0);
      if(result===null)continue;
      const normalized=s=>s.replaceAll("\\tfrac","\\frac").replace(/\\frac\{1\}\{(\d)\}/g,"\\frac1$1");
      assert.ok(normalized(step.tex).includes(normalized(result)),q.prompt+" solution "+result);
      if(q.answer)assert.ok(normalized(q.answer).includes(normalized(result)));
      const x=result.startsWith("\\frac")?1/Number(result.match(/\{(\d+)\}$/)[1]):Number(result);
      if(expression==="log")assert.ok(x>0);
      close(expression==="log"?Math.log(x)/Math.log(base):base**x,v);
    }
  }
  assert.throws(()=>substitutionPlan({base:3,expression:"power",values:[1,8]}));
});

test("a final drawing carries the full answer without printing it ahead of the animation",async()=>{
  const {questionBank}=await loadContent("lessons");
  for(const q of questionBank){
    const last=q.steps.at(-1);
    if(!last?.drawing||last.drawing.workingTex!==""||!last.tex)continue;
    assert.ok(q.answerInSteps||q.steps.some(s=>s.text.trim()===q.answer.trim()),q.id);
  }
});

test("logarithmic intervals keep all original arguments positive and project the correct endpoint",async()=>{
 const {logIntervals}=await loadContent("../lib/log-interval");
 const {questionBank,lessons}=await loadContent("lessons");
 const {reviewCandidatesFor}=await loadContent("../lib/progress");
 const compare=(a,b,op)=>{
   if(Math.abs(a-b)<1e-9)return op.endsWith("=");
   return op.startsWith("<")?a<b:a>b;
 };
 const canonical=s=>s.replace(/\s/g,"").replace(/\\[dt]frac/g,"\\frac")
    .replace(/\\frac\{1\}\{(\d)\}/g,"\\frac1$1").replace(/\\le/g,"<=").replace(/\\ge/g,">=");
 const selected=[...lessons.flatMap(l=>l.examples),...questionBank].filter(q=>q.steps.some(s=>s.drawing?.kind==="log-interval"));
 assert.equal(selected.length,18);
 for(const q of selected){
   const step=q.steps.at(-1),task=step.drawing.task;
   const {left,base,relation,right}=task;
   const b=typeof base==="number"?base:1/base.reciprocalOf;
   const log=typeof base==="object"?"\\log_{\\frac1"+base.reciprocalOf+"}":"\\log_"+base;
   const lhs=left===0?"x":"(x"+(left<0?"+":"")+(-left)+")";
   const rhs="end" in right?log+"("+right.end+"-x)":String(right.power);
   assert.equal(canonical(q.prompt.split("$")[1]),log+lhs+relation+rhs,q.prompt);
   const g=logIntervals(task);
   assert.equal(canonical(step.tex),canonical(g.solution),q.prompt);
   assert.equal(step.drawing.workingTex,"");
   if(q.answer)assert.ok(canonical(q.answer).includes(canonical(g.solution)),q.id);
   for(const i of [-.5,0,.5,1,1.5,2,2.5]){
     const x=left+i*(g.cut-left),inDomain=x>left&&(g.end===null||x<g.end);
     const a=Math.log(x-left)/Math.log(b);
     const v="power" in right?right.power:Math.log(right.end-x)/Math.log(b);
     const actual=inDomain&&compare(a,v,relation);
     const projected=g.below?x>left&&(g.closed?x<=g.cut:x<g.cut):
       (g.closed?x>=g.cut:x>g.cut)&&(g.end===null||x<g.end);
     assert.equal(projected,actual,q.prompt+" at "+x);
   }
   if(g.end!==null)close(g.mark,(g.lower+g.upper)/2);
   assert.ok(g.mark>g.lower);
   if(!q.id||q.pairedReviewOf||!q.family)continue;
   for(const next of reviewCandidatesFor(q.id)){
     const alt=next.steps.at(-1).drawing.task;
     assert.equal("end" in alt.right,"end" in right,q.id);
     assert.equal(logIntervals(alt).below,g.below,q.id);
   }
 }
});

test("the radius through the given point is the hypotenuse of the two coordinate changes",async()=>{
  const {throughFrame}=await loadContent("../lib/circle-construction");
  const {steps,prompt}=lessons.find(l=>l.slug==="circle-equation").examples[0];
  const {kind,task}=steps[0].drawing;
  assert.equal(kind,"radius");
  assert.deepEqual(prompt.match(/-?\d+/g).map(Number),[...task.center,...task.point]);
  const [dx,dy]=diff(task.point,task.center);
  close(dx*dx+dy*dy,34);
  assert.equal(steps[0].tex,"r^2=5^2+3^2=34");
  assert.equal(steps[1].tex,"(x+1)^2+(y+2)^2=34");
  const start=throughFrame(task,0);
  closePoint(diff(start.p,start.c),[dx,-dy].map(k=>81*k/Math.sqrt(34)));
  let last=0;
  for(let i=0;i<=200;i++){
    const {c,p,tip,turn,along,rise}=throughFrame(task,i/200);
    closePoint(c,start.c);closePoint(p,start.p);
    close(dist(c,p),dist(c,tip));
    assert.ok(turn>=last);
    if(rise>0)close(along,1);
    if(turn>0)close(rise,1);
    if(turn===0||i===200)closePoint(tip,p);
    last=turn;
  }
  close(last,2*Math.PI);
  assert.throws(()=>throughFrame({...task,point:task.center},0));
});

test("coordinate examples draw the signed changes and the two distinct section rules they use",async()=>{
  const {sectionFrame}=await loadContent("../lib/segment-division");
  const {directions}=await loadContent("../lib/line-direction");
  const drawing=(slug,i,kind)=>{
    const {prompt,steps}=lessons.find(l=>l.slug===slug).examples[i];
    assert.equal(steps[0].drawing.kind,kind);
    const {task}=steps[0].drawing;
    if(task.a)assert.deepEqual(prompt.match(/-?\d+/g).map(Number).slice(0,4),[...task.a,...task.b]);
    return {task,steps};
  };
  const gap=drawing("point-distance",1,"displacement");
  assert.deepEqual(diff(gap.task.b,gap.task.a),[-4,5]);
  assert.equal(gap.steps.at(-1).tex,"AB=\\sqrt{41}");
  const slope=drawing("line-equations",0,"slope");
  for(const [x,y] of [slope.task.a,slope.task.b])close(y,-2*x-2);
  const {task}=drawing("parallel-perpendicular",1,"direction");
  const {dx,dy}=directions(task);
  close(dot([dx,dy],[task.run,task.rise]),0);
  for(const [i,q] of [[0,[0,1]],[1,[-2,3]]]){
    const {task}=drawing("section-points",i,"section");
    const {points:{A,B,P}}=sectionFrame(task,1);
    close(Math.abs((P-A)/(B-P)),task.m/task.n);
    assert.equal(i===1,(P-A)*(P-B)>0);
    closePoint(task.a.map((v,j)=>v+(task.b[j]-v)*(P-A)/(B-A)),q);
  }
});

test("the proposed partition counts the intervals drawn, leaving the requested ratio unchanged",async()=>{
  const {checkPartition,ratioExample,equalPartsExample}=await loadContent("matha-constructions");
  const {constructionPlan,partitionCounts,towards}=await loadContent("../lib/construction");
  for(const [a,b,n] of [[2,5,5],[3,4,7],[2,5,7],[4,3,6],[3,3,8]]){
    const q=checkPartition(a,b,n);
    assert.ok(q.prompt.includes("AP:PB="+a+":"+b));
    assert.ok(q.steps[2].text.includes("AP:PB="+a+":"+(n-a)));
    assert.equal(q.answer.startsWith("作れます"),n===a+b);
    for(const [i,s] of q.steps.entries()){
      const item=s.drawing.task;
      assert.deepEqual(item.goal,[a,b]);
      assert.equal(item.count,n);
      assert.equal(item.step,i);
      const plan=constructionPlan(item);
      if(i<2){
        for(const time of [i,i+0.999,i+1])assert.deepEqual(partitionCounts(plan,item,time),[]);
        continue;
      }
      const [first,last]=partitionCounts(plan,item,3);
      assert.deepEqual([first.units,last.units],[a,n-a]);
      const xy=name=>plan.labels.find(label=>label.id===name).at;
      for(const [result,origin,end] of [[first,"A","P"],[last,"P","B"]]){
        assert.ok(result.complete);
        assert.equal(result.points.length,result.units-1);
        closePoint(result.middle,towards(xy(origin),xy(end),0.5));
        for(const [j,point] of result.points.entries()){
          closePoint(point,towards(xy(origin),xy(end),(j+1)/result.units));
        }
      }
      for(let i=0;i<=100;i++){
        const now=2+i/100;
        for(const result of partitionCounts(plan,item,now)){
          const segment=plan.paths.find(line=>line.id===result.id);
          const [start,end]=segment.time;
          assert.equal(result.complete,now>=end);
          for(const p of result.points){
            const fraction=dist(p,segment.a)/dist(segment.a,segment.b);
            assert.ok(fraction<=(now-start)/(end-start)+1e-8);
          }
        }
      }
    }
  }
  for(const [a,b] of [[3,5],[6,4],[4,6],[1,3]]){
    const q=ratioExample(a,b);
    const {part,count}=q.steps[0].drawing.task;
    assert.equal(a*(count-part),b*part);
    assert.ok(q.steps[2].text.includes("AP:PB="+a+":"+b));
    const equal=equalPartsExample(a+b,a);
    assert.equal(equal.steps[1].drawing.task.count,a+b);
    assert.ok(equal.steps[2].text.includes("AP:PB="+a+":"+b));
  }
  assert.throws(()=>checkPartition(3,4,3));
  assert.throws(()=>ratioExample(-2,5));
  assert.throws(()=>equalPartsExample(4,4));
});

test("use a common foot for the two signs, then enforce only the side that the question specifies",async()=>{
 const {exerciseById}=await loadContent("lessons");
 const {heightFrame,planeHeights}=await loadContent("../lib/plane-distance");
 const {localRepairFor}=await loadContent("local-repair");
 const {recoverPoint,sameFoot,fromBelow}=await loadContent("mathc-plane-questions");
 const id="mc-space-check-mc-space-coordinates-projection-";
 const cases=[
  [exerciseById["mc-space-coordinates-projection-2-v1"],3,4,3,"points"],
  [exerciseById[id+"2-v1"],2,-1,3,"both"],
  [exerciseById[id+"6-v1"],-1,4,5,"below"],
  [exerciseById["review-"+id+"2-v1"],-2,1,4,"both"],
  [exerciseById["review-"+id+"6-v1"],3,-2,2,"above"],
  [sameFoot(0,-2,7),0,-2,7,"points"],
  ...["above","below","both"].map(side=>[recoverPoint(-4,-5,6,side),-4,-5,6,side]),
 ];
 for(const [q,x,y,d,mode] of cases){
  assert.ok(q,mode);
  const [step]=q.steps;
  assert.equal(step.drawing.kind,"plane-distance");
  const task=step.drawing.task,points=mode==="points";
  const {h,solutions,candidates}=planeHeights(task);
  assert.equal(h,`H(${x},${y},0)`);
  const zs=mode==="above"?[d]:mode==="below"?[-d]:[d,-d];
  assert.deepEqual(solutions.map(p=>p.z),zs);
  assert.deepEqual(candidates.map(p=>p.name),points?["Q","P"]:["",""]);
  if(points){
   assert.ok(q.prompt.includes(`P(${x},${y},-${d})`)&&q.prompt.includes(`Q(${x},${y},${d})`));
   assert.ok(step.text.includes(h)&&step.text.includes(`PH=|-${d}-0|=${d}`)&&step.text.includes(`QH=|${d}-0|=${d}`));
  }else{
   assert.ok(q.prompt.includes(h)&&q.prompt.includes(`PH=${d}`));
   assert.ok(step.text.includes(`|z|=${d}`));
   if(q.id){
    const repair=localRepairFor(q);
    assert.ok(repair.text.includes("|z|=6")&&repair.text.includes("z=-6"));
    assert.ok(!repair.text.includes(`|z|=${d}`));
   }
   for(const z of [d,-d]){
    const coord=`(${x},${y},${z})`;
    assert.equal(q.prompt.includes(coord),false);
    for(const s of [step.text,q.answer])assert.equal(s.includes(coord),zs.includes(z),s);
   }
  }
  for(let j=0;j<=100;j++){
   const {foot,branches,arrived}=heightFrame(task,j/100);
   closePoint(foot,[160,116]);
   closePoint(midpoint(...branches.map(b=>b.tip)),foot);
   closePoint(midpoint(...branches.map(b=>b.end)),foot);
   if(!points){
    const visible=branches.filter(b=>b.opacity>0);
    assert.deepEqual(visible.map(b=>b.name),visible.length===1?["P"]:["",""]);
   }
   for(const b of branches){
    close(b.end[1],116-85*b.z/d);
    assert.equal(b.point,`(${x},${y},${b.z})`);
    closePoint(b.from,points?b.end:foot);
    close(b.tip[0],160);
    assert.ok(dist(b.tip,foot)<=85+1e-9);
    if(!j)closePoint(b.tip,b.from);
    if(arrived)closePoint(b.tip,points?foot:b.end);
    if(!arrived||zs.includes(b.z))close(b.opacity,1);
    if(j===100)close(b.opacity,zs.includes(b.z)?1:0);
   }
  }
 }
 assert.throws(()=>sameFoot(1,2,0));
 const {foot,slant}=fromBelow([3,-3,-2],[0,-7]);
 assert.ok(foot.text.includes("H(3,-3,0)")&&foot.text.includes("PH=|0-(-2)|=2"));
 assert.ok(slant.text.includes("HQ^2=(-3)^2+(-4)^2=25")&&slant.text.includes("\\sqrt{29}"));
 assert.deepEqual(slant.drawing.task.p,foot.drawing.task.p);
 assert.deepEqual(slant.drawing.task.q,[0,-7]);
});
