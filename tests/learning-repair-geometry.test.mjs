import test from 'node:test';
import assert from 'node:assert/strict';
import {loadContent} from '../scripts/content-module.mjs';

const {placeLabels,arcStrokes}=await loadContent('../lib/diagram-labels');
const {cubeSection}=await loadContent('../lib/cube-section');
const {cube,project,hiddenCorner,edges}=await loadContent('../lib/cube-view');
const {sortingPositions,durationTiles}=await loadContent('../lib/data-motion');
const {spaceFigure}=await loadContent('matha-space-figures');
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
const boxes=questionBank.filter(q=>q.steps[0]?.box);
const boxExamples=lessons.flatMap(l=>l.examples).filter(e=>e.steps[0]?.box);

test('box statements, working, guided questions, chapter copies and diagrams share all givens',()=>{
  const match=q=>/^(?:ma-space-lines(?:-planes)?|ma-space-angle-distance|ma-solid-sections|ma-space-construction-check)$/.test(q.lesson)
   &&/(?:edge-position|diagonal-position|line-plane|two-planes|space-distance|space-projection|corner-section|parallel-section)$/.test(q.family);
  assert.deepEqual(questionBank.filter(match).map(q=>q.id).sort(),boxes.map(q=>q.id).sort());
  assert.ok(boxExamples.length>=8);
  for(const q of [...boxes,...boxExamples]){
    const item=q.steps[0].box,proof=q.steps.map(step=>step.text).join("");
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
    }else if(item.kind==="line-plane"){
      has(item.edge);has(item.face);
      assert.ok(proof.includes("平行")||proof.includes("含まれ")||proof.includes("垂直"));
    }else{
      has(" $"+item.first+"$");has(" $"+item.second+"$");
      if(item.kind==="planes"){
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
test('the rotating view preserves the solid and ends face-on with a true triangle or section',()=>{
  const drawings=[...boxes,...boxExamples].map(q=>q.steps[0].box).filter(movesBox);
  assert.ok(drawings.some(d=>d.kind==="section")&&drawings.some(d=>d.kind==="projection")&&drawings.some(d=>d.kind==="distance"));
  for(const task of drawings){
    const before=boxScene(task,0);
    for(let i=0;i<=50;i++){
      const stage=boxScene(task,i/50);
      assert.deepEqual(stage.points,before.points);
      for(const [name,[x,y]] of Object.entries(stage.screen)){
        if(stage.context===0&&!(stage.cut.includes(name)||stage.triangle&&[stage.triangle.foot,stage.triangle.top,stage.triangle.bottom].includes(name)))continue;
        assert.ok(x>5&&x<295&&y>5&&y<203,JSON.stringify([task,i,name,x,y]));
      }
    }
    const {points:p,screen:v,triangle,cut,scale}=boxScene(task,1);
    if(triangle){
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
    for(const [family,n,hidden] of [["edge",prefix?1:7,"$AB$ と $CG$"],["diagonal",2,"$FH\\parallel BD$"],["diagonal",3,"$AC$ と $BD$"]]){
      const q=boxes.find(q=>q.id===prefix+"ma-space-lines-"+family+"-position-"+n+"-v1");
      const card=localRepairFor(q);
      const beforeRetry=JSON.stringify(card).replaceAll("\\\\","\\");
      assert.ok(!beforeRetry.includes(hidden),q.id);
      if(family==="diagonal")assert.ok(beforeRetry.includes("$BG$ と $CF$"),q.id);
    }
  }
});
