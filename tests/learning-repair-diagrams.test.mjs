import test from 'node:test';
import assert from 'node:assert/strict';
import {loadContent} from '../scripts/content-module.mjs';
import {loadDisplay} from '../scripts/test-display-module.mjs';

const {exerciseById}=await loadContent('lessons');
const {math1AlgebraAnswerCases}=await loadContent('math1-algebra-answer-cases');
const {math1DataAnswerFigures}=await loadContent('math1-data-answer-figures');
const {math1QuadraticAnswerCases}=await loadContent('math1-chapter3');
const {math1LogicRootAnswerIds}=await loadDisplay('Math1LogicAnswerDiagram');
const {math2ExplogAnswerFigures}=await loadDisplay('Math2ExplogAnswerDiagram');
const {limitAndRangeFigures}=await loadDisplay('Math3AnswerDiagram');
const {slices,roundTrips}=await loadContent('../lib/integral-pictures');
const near=(a,b,id)=>assert.ok(Math.abs(a-b)<1e-9,`${id}: ${a} vs ${b}`);
const signed=x=>x>0?'+'+x:x<0?String(x):'';
const clean=text=>text.replace(/\s/g,'').replace(/\\[dt]frac/g,'\\frac')
  .replace(/\\frac\{(\d+)\}(?:\{(\d+)\}|(\d))|\\frac(\d)(\d)/g,
    (_,a,b,c,d,e)=>String(Number(a??d)/Number(b??c??e))).replace(/[{}]/g,'');
const formula=id=>clean(exerciseById[id].prompt.split('$')[1]);

test('one source for each answer figure, even when a chapter question is replaced',()=>{
  // Number lines, slices and retraced paths have additional semantic tests in
  // learning-repair and learning-repair-m3-integrals.
  const ids=new Set();
  for(const list of [math1AlgebraAnswerCases,math1DataAnswerFigures,math1QuadraticAnswerCases,
    math2ExplogAnswerFigures,limitAndRangeFigures,slices,roundTrips,math1LogicRootAnswerIds]){
    for(const id of Object.keys(list)){
      assert.ok(!ids.has(id),id);
      ids.add(id);
      const q=exerciseById[id];
      assert.ok(q,id);
      assert.ok(!q.steps.some(s=>s.drawing),id+' also has its own moving picture');
    }
  }
  assert.equal(ids.size,137);
});

test('each histogram, box plot or scatter plot preserves the given data and pairings',()=>{
  for(const [id,fig] of Object.entries(math1DataAnswerFigures)){
    const text=exerciseById[id].prompt;
    const data=text.split('$').filter((_,i)=>i%2).join(' ').match(/\d+/g).map(Number);
    switch(fig.kind){
      case 'bars':
        assert.deepEqual(data,[...fig.bars.flatMap(b=>[b.lo,b.hi]),...fig.bars.map(b=>b.value)],id);
        assert.match(fig.xLabel,/分/,id);
        assert.match(fig.yLabel,/人/,id);
        break;
      case 'box': {
        data.sort((a,b)=>a-b);
        assert.equal(data.length,7,id);
        assert.deepEqual(fig.five,[data[0],data[1],data[3],data[5],data[6]],id);
        break;
      }
      case 'points':
        // A counterexample also gives a second list of *broken* pairs.
        assert.deepEqual(fig.points.flat(),data.slice(0,6),id);
        break;
      default:assert.fail(id);
    }
  }
});

test('a root proof uses the divisibility lemma actually invoked in its solution',()=>{
  for(const [id,p] of Object.entries(math1LogicRootAnswerIds)){
    const n=Number(formula(id).replace('\\sqrt',''));
    assert.equal(n%p,0,id);
    assert.notEqual(n%(p*p),0,id);
    assert.match(exerciseById[id].answer,p===2?/偶数/:/三の倍数/,id);
  }
});

test('both expanded and vertex forms describe the actual parabola',()=>{
  for(const [id,{a,h,k}] of Object.entries(math1QuadraticAnswerCases)){
    const factor=x=>x===1?'':x===-1?'-':String(x);
    const vertex=`y=${factor(a)}${h?'(x'+signed(-h)+')':'x'}^2${signed(k)}`;
    const b=-2*a*h;
    const linear=b?(b>0?'+':'')+factor(b)+'x':'';
    const expanded=`y=${factor(a)}x^2${linear}${signed(k+a*h*h)}`;
    assert.ok([expanded,vertex].includes(formula(id)),id);
  }
});
test('keep the parabola caption available to screen readers without repeating the answer above the drawing',async()=>{
  const {createElement:h}=await import('react');
  const {renderToStaticMarkup:render}=await import('react-dom/server');
  const {default:Diagram}=await loadDisplay('Math1QuadraticAnswerDiagram');
  for(const [id,graph] of Object.entries(math1QuadraticAnswerCases)){
    const markup=render(h(Diagram,{exercise:exerciseById[id]}));
    assert.doesNotMatch(markup,/<h3\b/,id);
    const desc=markup.match(/<p id="([^"]+)" class="sr-only">/);
    assert.ok(desc&&markup.includes('aria-describedby="'+desc[1]+'"'),id);
    assert.ok(markup.includes((graph.a>0?'上':'下')+'向きに開く放物線'),id);
    assert.ok(markup.includes('頂点')&&markup.includes('軸'),id);
  }
});
test('the prompt, graph, asymptote and every labelled point describe the same function',()=>{
  for(const [id,{kind,base,dx,dy,tex,points,xRange,yRange}] of Object.entries(math2ExplogAnswerFigures)){
    const argument='x'+signed(-dx);
    const factor=base>1?base:'('+base+')';
    const expected=kind==='exp'?factor+'^'+argument:'\\log_'+base+(dx?'('+argument+')':argument);
    assert.equal(clean(tex),'y='+expected+signed(dy),id);
    assert.equal(formula(id),clean(tex),id);
    assert.equal(new Set(points.map(([x])=>x)).size,3,id);
    for(const [x,y,name] of points){
      near(kind==='exp'?base**(x-dx)+dy:Math.log(x-dx)/Math.log(base)+dy,y,id);
      assert.ok(xRange[0]<=x&&x<=xRange[1]&&yRange[0]<=y&&y<=yRange[1],id);
      const [u,v]=clean(name).slice(1,-1).split(',').map(Number);
      near(u,x,id);
      near(v,y,id);
    }
    const [at,range]=kind==='exp'?[dy,yRange]:[dx,xRange];
    assert.ok(range[0]<=at&&at<=range[1],id);
  }
});

test('the graph uses the actual endpoints, open circles and defined values of the exercise',()=>{
  for(const [id,{curves,points}] of Object.entries(limitAndRangeFigures)){
    const prompt=clean(exerciseById[id].prompt);
    const [[x,y,open],other]=points.map(p=>[p.x,p.y,!!p.open]);
    const [a,b]=curves;
    const at=value=>assert.ok(prompt.includes(value),id+' needs '+value);
    const interval=()=>at(`$${a.from}${open?'<':'\\le'}x${points.at(-1).open?'<':'\\le'}${a.to}$`);
    if(id.includes('domain-range')){
      interval();
      assert.equal(formula(id),'y=x^2',id);
      assert.deepEqual(points.map(p=>p.x),[a.from,0,a.to],id);
      for(const p of points)near(p.y,p.x**2,id);
    }else if(id.includes('radical-functions')){
      if(!b){
        interval();
        assert.equal(formula(id),'y=\\sqrtx'+signed(-a.from),id);
        for(const p of points)near(p.y,Math.sqrt(p.x-a.from),id);
      }else{
        for(const curve of curves)at(clean(curve.label));
        if(x===0){
          near(a.value(4),2,id);
          near(b.value(4),2+other[1],id);
        }else{
          assert.deepEqual(other,[-x,y,false],id);
          near(a.value(-x),y,id);
          near(b.value(x),y,id);
        }
      }
    }else{
      at('x\\to'+x);
      assert.ok(open,id);
      if(b){
        at('x'+signed(-x));
        assert.deepEqual([y,other,a.to,b.from],[-1,[x,1,true],x,x],id);
        near(a.value(x-1),-1,id);
        near(b.value(x+1),1,id);
      }else if(other){
        const slope=a.value(1)-a.value(0);
        at(`$f(x)=${slope}x${signed(a.value(0))}$`);
        at(`$f(${x})=${other[1]}$`);
        near(y,a.value(x),id);
        assert.deepEqual(other,[x,other[1],false],id);
      }else{
        at(`$f(x)=\\fracx^2-${x*x}x${signed(-x)}$`);
        near(y,2*x,id);
        for(const u of [x-1,x+1])near(a.value(u),(u*u-x*x)/(u-x),id);
      }
    }
  }
});
test('the original and inverse keep their roles, coordinate scales and reflected points',async()=>{
  const {math3Figures}=await loadDisplay('Math3FunctionDiagrams');
  const [first,second]=Object.values(math3Figures['m3-inverse-functions']);
  for(const [figure,xy] of [[first,[3,5]],[second,[2,4]]]){
    const [original,inverse,mirror]=figure.curves;
    const [x,y]=xy;
    assert.deepEqual(figure.keyTicks,{x:xy,y:xy});
    assert.deepEqual(figure.points.map(p=>[p.x,p.y]),[xy,[y,x]]);
    near(original.value(x),y,original.label);
    near(inverse.value(y),x,inverse.label);
    assert.equal(original.color,first.curves[0].color);
    assert.equal(inverse.color,first.curves[1].color);
    assert.equal(mirror.value(y),y);
    assert.equal(mirror.dashed,true);
    assert.deepEqual(figure.xRange,figure.yRange);
  }
  const {math3IntegralFigures}=await loadDisplay('Math3IntegralDiagrams');
  const unit=math3IntegralFigures['m3-trig-substitution'][0];
  assert.equal(unit.axisLabels.x,'$\\cos\\theta$');
  assert.equal(unit.axisLabels.y,'$\\sin\\theta$');
  const theta=unit.arcs[1].to;
  near(unit.points[0].x,Math.cos(theta),unit.title);
  near(unit.points[0].y,Math.sin(theta),unit.title);
});

test('log laws and change of base do not mount a second, persistent solution',async()=>{
  const {lessons}=await loadContent('lessons');
  const {default:Diagram}=await loadDisplay('ExampleDiagram');
  const {createElement:h}=await import('react');
  const {renderToStaticMarkup:render}=await import('react-dom/server');
  const bySlug=slug=>lessons.find(l=>l.slug===slug).examples[1].steps;
  for(const slug of ['logarithm-base-change','logarithm-laws']){
    const steps=bySlug(slug);
    for(let step=0;step<steps.length;step++){
      assert.equal(render(h(Diagram,{slug,index:1,step,complete:step===steps.length-1})),'',slug);
    }
  }
  const [power,quotient,result]=bySlug('logarithm-laws');
  assert.ok(power.transfer);
  assert.equal(quotient.transfer,undefined);
  assert.equal(result.transfer,undefined);
  const [root,inverse]=bySlug('exponent-extension');
  assert.deepEqual(root.transfer.parts.map(v=>v.tex),['3','-2']);
  const symbols=(root.transfer.source+root.transfer.target).replace(/\\textcolor\{#[a-f0-9]+\}\{(-?\d+)\}/gi,'$1');
  assert.equal(symbols,root.tex.replace(String.raw`\frac{-2}3`,String.raw`\frac{-2}{3}`));
  assert.equal(inverse.tex,String.raw`4^{-2}=\frac{1}{4^2}=\frac{1}{16}`);
  const [first,second]=lessons.find(l=>l.slug==='logarithm-base-change').examples;
  for(const [e,a,b] of [[first,"4","8"],[second,"3","4"]]){
    const {transfer,tex}=e.steps[0];
    assert.equal(transfer.source+transfer.target,tex);
    const [argument,base]=transfer.parts;
    assert.deepEqual([argument.tex,argument.around,base.tex,base.around],[b,"above",a,"below"]);
    const uncolored=s=>s.replace(/\\textcolor\{#[a-f0-9]+\}\{(\d+)\}/gi,'$1');
    assert.equal(uncolored(transfer.source),`\\log_{${a}}${b}`);
    assert.equal(uncolored(transfer.target),`=\\dfrac{\\log_{2}${b}}{\\log_{2}${a}}`);
  }
  const [base,cancel]=bySlug('logarithm-base-change');
  assert.doesNotMatch(base.tex,/\\cancel|=2$/);
  assert.equal(cancel.tex.match(/\\cancel/g).length,2);
  assert.ok(cancel.tex.endsWith('=\\log_2 4=2'));
  const {exponentialFigures}=await loadDisplay('ExponentialDiagrams');
  for(const [slug,figures] of Object.entries(exponentialFigures)){
    const examples=lessons.find(l=>l.slug===slug).examples;
    for(const [index,figure] of Object.entries(figures)){
      const {value,label}=figure.curves[0];
      assert.equal(clean(label.split('$')[1]),clean(examples[index].prompt.split('$')[1]),slug);
      for(const {x,y} of figure.points)near(value(x),y,slug);
    }
  }
});
test('Ceva and Menelaus diagrams follow the actual edge ratios, including the false converses',async()=>{
  const {lessons,questionBank}=await loadContent('lessons');
  const {ratioTriangle}=await loadContent('../lib/triangle-ratios');
  const sub=([x,y],[a,b])=>[x-a,y-b],dist=(a,b)=>Math.hypot(...sub(a,b));
  const det=([x,y],[a,b])=>x*b-y*a;
  const total={given:0,unknown:0};
  for(const e of [...lessons.flatMap(l=>l.examples),...questionBank]){
    const drawing=e.steps.find(s=>s.drawing?.kind==='cevian')?.drawing;
    if(!drawing)continue;
    const {id,prompt}=e;
    const {bd,dc,ce,ea,external,given}=drawing.task;
    const {A,B,C,D,E,F}=ratioTriangle(drawing.task);
    assert.ok(prompt.includes(`BD:DC=${bd}:${dc}`),id);
    if(prompt.includes("中点")){
      assert.ok(prompt.includes("$E$ は辺 $CA$ の中点"),id);
      assert.deepEqual([ce,ea],[1,1]);
    }else assert.ok(prompt.includes(`CE:EA=${ce}:${ea}`),id);
    assert.equal(!!drawing.task.conclusion,id==="converse-ceva"||id==="converse-menelaus",id);
    assert.equal(prompt.includes('延長上'),external,id);
    near(dist(B,D)/dist(D,C),bd/dc,id);
    near(dist(C,E)/dist(E,A),ce/ea,id);
    const r=dist(A,F)/dist(F,B);
    near(dist(A,B),dist(A,F)+(external?-1:1)*dist(F,B),id);
    const u=sub(D,A),v=sub(E,B),t=det(sub(B,A),v)/det(u,v);
    const P=A.map((x,k)=>x+t*u[k]);
    const concurrent=Math.abs(det(sub(P,C),sub(F,C)))<1e-8;
    const collinear=Math.abs(det(sub(E,D),sub(F,D)))<1e-8;
    const productOne=Math.abs(bd/dc*ce/ea*r-1)<1e-9;
    assert.equal(concurrent,!external&&productOne,id);
    assert.equal(collinear,external&&productOne,id);
    const conclusion=e.steps.at(-1).text;
    if(given){
      total.given++;
      const {af,fb}=given;
      assert.ok(prompt.includes(`AF:FB=${af}:${fb}`),id);
      near(r,af/fb,id);
      if(drawing.task.conclusion){
        assert.equal(productOne,true);
        assert.throws(()=>ratioTriangle({...drawing.task,given:{af:af+1,fb}}),/product one/);
      }
      const yes=prompt.includes("一直線上")?collinear:concurrent;
      if(drawing.task.conclusion){
        assert.ok(yes,id);
        assert.ok(conclusion.endsWith(external?"一直線上です。":"一点で交わります。"),id);
      }else{
        assert.ok(conclusion.includes(yes?'いえます。':'いえません。'),id);
        // The two chapter questions have the same product. Moving F past
        // B changes which converse applies, even when the prompt asks for Ceva.
        const theorem=external?"メネラウスの定理":"チェバの定理";
        assert.ok(conclusion.includes(theorem),id);
        assert.equal(conclusion.includes(theorem+"の逆"),productOne,id);
        if(productOne)assert.match(conclusion,external?/外点.*\$F\$|\$F\$.*外点/:/内点/,id);
        else assert.match(conclusion,/なら.*\$1\$/,id);
      }
    }else{
      total.unknown++;
      const [a,b]=conclusion.match(/AF:FB=(\d+):(\d+)/).slice(1).map(Number);
      near(a/b,r,id);
      assert.equal(productOne,true,id);
    }
  }
  assert.deepEqual(total,{given:30,unknown:39});
});
test('the highlighted whole, part, perpendicular or radius is the one in this prompt',async()=>{
  const {lessons,questionBank}=await loadContent('lessons');
  const counts={};
  for(const e of [...lessons.flatMap(l=>l.examples),...questionBank]){
    const task=e.steps.find(s=>['triangle-center','triangle-measure'].includes(s.drawing?.kind))?.drawing.task;
    if(!task)continue;
    const {id,prompt}=e;
    const {n,a,b,mode}=task;
    const result=e.steps.at(-1).text;
    counts[mode]=(counts[mode]??0)+1;
    if(mode==='median'){
      assert.ok(prompt.includes(`${task.part?'GD':'AD'}=${n}`),id);
      const fields=[...result.matchAll(/\$(AG|GD|AD)=([^$]+)\$/g)];
      assert.equal(fields.length,2,id);
      const answers=Object.fromEntries(fields.map(([,key,tex])=>[key,Number(clean(tex).split('=').at(-1))]));
      near(answers.AG,task.part?2*n:2*n/3,id);
      if(task.part)near(answers.AD,3*n,id);else near(answers.GD,n/3,id);
    }else if(mode==='extension'){
      const [,first,last]=prompt.match(/AF:FB=(\d+):(\d+)/).map(Number);
      assert.equal(task.beyondB,prompt.includes('$B$ 側'),id);
      const possible=task.beyondB?first>last:first<last;
      assert.equal(result.startsWith("あり得ます。"),possible,id);
      if(possible)near(task.part,Math.min(first,last)/Math.max(first,last),id);
      else assert.equal(task.part,undefined,id);
    }else if(mode==='height'||mode==='similar'){
      const common=mode==='height';
      assert.ok(prompt.includes(`${common?"BD:DC=":""}${a}:${b}`),id);
      assert.ok(result.includes(common?`BD:DC=${a}:${b}`:`=${a*a}:${b*b}`),id);
      if(common){
        // H must be on DC, beyond D as seen from B.
        assert.ok(a/(a+b)<190/298,id);
        assert.ok(e.steps[0].text.includes("延長上"),id);
      }else assert.ok(prompt.includes("相似"),id);
    }else if(mode==='right'){
      assert.ok(prompt.includes(`斜辺 $AC$ の長さは $${n}$`),id);
      assert.match(e.steps[0].text,/長方形/);
      const eq=clean(result.split('$').at(-2)).split('=');
      near(Number(eq.at(-1)),n/2,id);
      assert.equal(eq.length,n%2?1:2,id);
    }else if(mode==='out'){
      assert.ok(prompt.includes(`OA=${n}`)&&result.includes(`OB=OC=OA=${n}`),id);
    }else{
      assert.ok(prompt.includes(`垂線の長さが $${n}$`),id);
      assert.ok(result.includes('垂直')&&result.includes(`どちらも $${n}$`),id);
    }
  }
  assert.deepEqual(counts,{height:13,similar:13,median:26,extension:13,in:13,out:13,right:13});
});
test("an area strip follows the stated parameter and always has positive physical width",async()=>{
 const {pointAlong,stripInterval}=await loadContent("../lib/parametric-strip");
 const {lessons,questionBank}=await loadContent("lessons");
 const examples=lessons.find(l=>l.slug==="m3-parametric-area").examples;
 const items=questionBank.filter(q=>q.steps.some(s=>s.drawing?.kind==="parametric-strip"));
 assert.equal(items.length,17);
 for(const q of [...examples,...items]){
  const {kind,task}=q.steps[0].drawing;
  assert.equal(kind,"parametric-strip");
  const {width:w,height:h,left}=task,isArc=task.kind==="ellipse";
  const power=(v,n)=>(v===1?"":v)+"t"+(n===1?"":"^"+n);
  const x=isArc?(w===1?"":w)+(left?"\\cos":"\\sin")+"t":(left?w+"-":"")+power(w,task.xPower);
  const y=isArc?(h===1?"":h)+(left?"\\sin":"\\cos")+"t":power(h,task.yPower);
  const prompt=q.prompt.replace(/[\\]\s|\s/g,"");
  assert.ok(prompt.includes("x="+x)&&prompt.includes("y="+y),q.prompt+" vs "+x+","+y);
  assert.ok(prompt.includes(isArc?"0\\let\\le\\dfrac\\pi2":"0\\let\\le1"),q.id);
  if(!isArc&&!left)assert.ok(prompt.includes("直線$x="+w+"$"),q.id);
  else assert.ok(prompt.includes("両座標軸"),q.id);
  const start=pointAlong(task,0),end=pointAlong(task,1);
  assert.ok(Math.abs(start.x-(left?w:0))<1e-9&&Math.abs(end.x-(left?0:w))<1e-9);
  const {enter,exit}=stripInterval(task);
  assert.ok(0<enter&&enter<exit&&exit<1);
  const dx=pointAlong(task,exit).x-pointAlong(task,enter).x;
  assert.ok(Math.abs((left?-dx:dx)-.22*w)<1e-9);
  let prev=start,signed=0;
  for(let i=1;i<=1024;i++){
   const p=pointAlong(task,i/1024),delta=p.x-prev.x;
   assert.ok((left?delta<0:delta>0)&&p.y>=0);
   signed+=delta*(prev.y+p.y)/2;
   prev=p;
  }
  const measured=left?-signed:signed;
  const expected=isArc?w*h*Math.PI/4:w*h*task.xPower/(task.xPower+task.yPower);
  assert.ok(Math.abs(measured-expected)<1e-5,q.id);
  if(q.family?.endsWith("param-area-direction")){
   const integral=q.steps[1].tex;
   assert.ok(integral.startsWith(left?"S=-":"S=\\int"));
   assert.equal("$"+integral.slice(2)+"$。",q.answer);
  }
 }
});

test('one legend swatch identifies one item, including a split curve or a pair of asymptotes',async()=>{
  const {createElement:h}=await import('react');
  const {renderToStaticMarkup:render}=await import('react-dom/server');
  const {default:Graph}=await loadDisplay('CoordinateDiagram');
  const collections=[
    'DerivativeDiagrams','IntegralDiagrams','ExponentialDiagrams',
    'Math3FunctionDiagrams','Math3DerivativeDiagrams','Math3LimitDiagrams','Math3ApplicationDiagrams',
    'Math3IntegralDiagrams','Math3DefiniteDiagrams','Math3IntegralApplicationDiagrams'
  ];
  let n=0;
  for(const name of collections){
    const source=await loadDisplay(name);
    const tables=Object.entries(source).filter(([key])=>key.endsWith('Figures'));
    assert.ok(tables.length,name);
    for(const [,table] of tables)for(const [slug,rows] of Object.entries(table)){
      for(const [i,figure] of Object.entries(rows)){
        if(!figure)continue;
        const html=render(h(Graph,figure));
        const keys=Array.from(html.matchAll(/<span [^>]*class="figure-key"[^>]*>/g),([span])=>
          span.match(/color:([^";]+)/)[1]+(span.includes('data-dashed="true"')?' dashed':' solid'));
        assert.equal(new Set(keys).size,keys.length,slug+' '+i+' '+keys);
        n+=keys.length;
      }
    }
  }
  assert.ok(n>100);
});

test('compact paired captions leave the full reading available in a separate drawing',async()=>{
  const {createElement:h}=await import('react');
  const {renderToStaticMarkup:render}=await import('react-dom/server');
  const {DiagramLayoutContext:Layout}=await loadDisplay('DiagramLayout');
  const {default:Graph}=await loadDisplay('CoordinateDiagram');
  const {math3IntegralApplicationFigures:figures}=await loadDisplay('Math3IntegralApplicationDiagrams');
  const {integralFigures}=await loadDisplay('IntegralDiagrams');
  for(const figure of [figures['m3-signed-area'][0],figures['m3-disk-volume'][1],...Object.values(integralFigures.antiderivatives)]){
    const draw=value=>render(h(Layout.Provider,{value},h(Graph,figure)));
    const pair=draw('paired'),separate=draw('separate');
    assert.match(separate,/<h3>/);
    assert.doesNotMatch(figure.title,/\$/,"plain SVG titles must not contain TeX delimiters");
    assert.doesNotMatch(pair,/<h3>/);
    assert.match(pair,/aria-describedby=/);
    assert.equal(pair.includes('class="sr-only"'),!figure.pairedDescription);
    assert.doesNotMatch(separate,/<p [^>]*class="sr-only"/);
    assert.equal(pair.split('<svg')[1],separate.split('<svg')[1]);
  }
});

test("negative powers exchange the common-log bounds and change which place is read",async()=>{
  const {lessons}=await loadContent("lessons");
  const {logBounds,hundredths}=await loadContent("decade");
  const [whole,decimal]=lessons.find(l=>l.slug==="common-logarithm").examples;
  for(const [q,n,span,k] of [[whole,21,[630,651],6],[decimal,-21,[-630,-651],-7]]){
    const {kind,task}=q.steps[1].drawing;
    assert.equal(kind,"decade");
    assert.equal(task.power,n);
    const {endpoints,low,high,floor,places}=logBounds(task);
    assert.deepEqual(endpoints,span);
    const v=n*Math.log10(2);
    assert.ok(low/100<v&&v<high/100);
    assert.equal(floor,k);
    assert.ok(10**k<2**n&&2**n<10**(k+1));
    assert.equal(places,7);
    const power=`2^{${n}}`;
    assert.ok(q.prompt.includes(power));
    assert.equal(q.steps[1].tex,`${hundredths(low)}<\\log(${power})<${hundredths(high)}`);
    assert.equal(q.steps[2].tex,`10^{${k}}<${power}<10^{${k+1}}`);
  }
  assert.ok(decimal.steps.at(-1).text.includes("0.0000001"));
  assert.throws(()=>logBounds({power:0}));
});

test("signed vertical change and secant limits agree with the polynomial on either side",async()=>{
  const {lessons}=await loadContent("lessons");
  const {rateValues}=await loadContent("rate");
  const {polynomialTex}=await loadContent("../lib/polynomial-variation");
  const cases=["average-rate","derivative-at-point"].flatMap(slug=>lessons.find(l=>l.slug===slug).examples);
  for(const [i,q] of cases.entries()){
    const {kind,task}=q.steps.at(-1).drawing;
    assert.equal(kind,"rate");
    const v=rateValues(task),[a,b,c,d]=task.curve;
    const f=x=>a*x**3+b*x**2+c*x+d;
    assert.ok(q.prompt.includes(polynomialTex(task.curve)));
    assert.equal(v.start,f(task.at));
    if(i<2){
      assert.equal(v.mode,"average");
      assert.equal(v.rise,f(task.end)-v.start);
      assert.equal(v.run,task.end-task.at);
      assert.equal(v.mean,[2,-1][i]);
      assert.equal(v.mean,v.rise/v.run);
      assert.ok(q.steps[1].tex.endsWith("="+v.mean));
      assert.ok(f(-c/(2*b))<Math.min(v.start,v.finish));
    }else{
      assert.equal(v.mode,"limit");
      assert.equal(v.slope,[3,-2][i-2]);
      for(const h of [-1,-.25,.125,1]){
        assert.equal((f(v.at+h)-f(v.at))/h,v.slope+h);
      }
      assert.ok(q.steps[1].text.includes("h\\ne0"));
      assert.ok(q.steps[2].tex.endsWith("="+v.slope));
    }
  }
  assert.throws(()=>rateValues({curve:[0,1,2,3],at:1,end:1}));
  assert.throws(()=>rateValues({curve:[1,0,0,0],at:2}));
});

test("the derivative graph and the two slots of a tangent agree with point and slope",async()=>{
  const {lessons}=await loadContent("lessons");
  const reads=lessons.find(l=>l.slug==="derivative-function").examples;
  for(const [i,q] of reads.entries()){
    const step=q.steps.at(-1);
    const {kind,task:{at,curve:[a,b,c,d],mode}}=step.drawing;
    assert.equal(kind,"slope-graph");
    assert.equal(mode,i===0?"trace":"translate");
    const f=x=>a*x**3+b*x*x+c*x+d;
    const m=(f(at+.5)-f(at-.5));
    assert.equal(f(at),[6,3][i]);assert.equal(m,[5,-2][i]);
    assert.ok(step.tex.includes(`f(${at})=${f(at)}`));
    assert.ok(step.tex.includes(`f'(${at})=${m}`));
    assert.ok(q.steps[1].text.includes("h\\ne0"));
    assert.ok(q.steps[2].tex.endsWith(i?"=2x":"=2x+1"));
  }
  const tangents=lessons.find(l=>l.slug==="tangent-line").examples;
  for(const [i,q] of tangents.entries()){
    const [a,y,m]=i?[1,2,0]:[-2,5,-4];
    const f=i?x=>x*x-2*x+3:x=>x*x+1;
    assert.equal(f(a),y);assert.equal((f(a+1)-f(a-1))/2,m);
    const {source,template,target,parts}=q.steps[1].transfer;
    const plain=tex=>tex.replace(/\\textcolor\{#[0-9a-f]+\}\{([^{}]+)\}/g,"$1");
    const dx=i?"x-1":"x+2";
    assert.deepEqual(parts.map(p=>p.tex),[String(y),String(m)]);
    assert.equal(plain(source),`f(${a})=${y},\\quad f'(${a})=${m}`);
    assert.equal(plain(template),`y-f(${a})=f'(${a})(${dx})`);
    assert.equal(plain(target),`y-${y}=${m}(${dx})`);
    assert.equal(q.steps[2].tex,i?"y=2":"y=-4x-3");
  }
});

test("variation and closed-interval examples use the roots of the actual polynomial",async()=>{
  const {lessons}=await loadContent("lessons");
  const {variation,polynomialTex}=await loadContent("../lib/polynomial-variation");
  const {intervalValues}=await loadContent("interval-values");
  const find=slug=>lessons.find(l=>l.slug===slug).examples;
  const graphs=["derivative-sign","local-extrema","graph-sketch"].flatMap(find);
  assert.equal(graphs.length,7);
  for(const q of graphs){
    const {kind,task:{curve,goal}}=q.steps.at(-1).drawing;
    assert.equal(kind,"variation");
    assert.ok(q.prompt.includes("f(x)="+polynomialTex(curve)));
    const {roots,heights,signs}=variation(curve);
    const [a,b,c,d]=curve;
    const f=x=>a*x**3+b*x*x+c*x+d;
    assert.deepEqual(roots.map(f),heights);
    for(const [i,x] of roots.entries()){
      assert.equal(3*a*x*x+2*b*x+c,0);
      assert.equal(Math.sign(f(x)-f(x-.05)),signs[i]);
      assert.equal(Math.sign(f(x+.05)-f(x)),signs[i+1]);
    }
    if(goal==="graph-sketch")assert.ok(q.steps.at(-1).text.includes(`(0,${d})`));
    if(roots.length===1)assert.ok(q.steps.at(-1).text.includes("極値はありません"));
  }
  const closed=[...find("closed-interval-extrema"),find("chapter-six-check")[1]];
  for(const [i,q] of closed.entries()){
    const end=q.steps.at(-1),task=end.drawing.task;
    const {xs,lowAt,highAt,heights}=intervalValues(task);
    assert.deepEqual(xs,[[-1,0,1],[-2,-1,1,2],[-3,-2,0,1]][i]);
    assert.deepEqual(highAt,[[0],[-1,2],[-2,1]][i]);
    assert.deepEqual(lowAt,[[-1],[-2,1],[-3,0]][i]);
    assert.ok(q.steps[1].tex.includes(xs.join("&"))&&q.steps[1].tex.includes(heights.join("&")));
    assert.ok([lowAt,highAt].every(set=>end.tex.includes(`(x=${set.join(",")})`)));
  }
  // A stationary endpoint must not appear a second time among interior points.
  const curve=[1,0,-3,0];
  assert.deepEqual(intervalValues({curve,bounds:[-1,1]}).xs,[-1,1]);
  assert.throws(()=>intervalValues({curve,bounds:[1,-1]}));
});

test("closed-interval exercises and next-day tasks include every tied point and no exterior critical points",async()=>{
  const {questionBank}=await loadContent("lessons");
  const {polynomialTex}=await loadContent("../lib/polynomial-variation");
  const rows=questionBank.filter(q=>q.family==="closed-interval-extrema");
  assert.equal(rows.length,16);
  const counts=new Set();
  for(const q of rows){
    const {kind,task}=q.steps.at(-1).drawing;
    assert.equal(kind,"interval-values");
    const {curve,bounds:[l,r]}=task;
    const [a,b,c,d]=curve;
    const f=x=>a*x**3+b*x*x+c*x+d;
    const delta=Math.sqrt(b*b-3*a*c);
    const roots=[(-b-delta)/(3*a),(-b+delta)/(3*a)].sort((u,v)=>u-v);
    const xs=[l,...roots.filter(x=>l<x&&x<r),r],ys=xs.map(f);
    counts.add(xs.length);
    assert.ok(q.prompt.includes(polynomialTex(curve))&&q.prompt.includes(`${l}\\le x\\le ${r}`),q.id);
    const table=q.steps[1].tex;
    assert.ok(table.includes("x&"+xs.join("&"))&&table.includes("f(x)&"+ys.join("&")),q.id);
    const answer=[Math.max(...ys),Math.min(...ys)].map((v,i)=>{
      const locations=xs.filter(x=>f(x)===v).join(",");
      assert.ok(q.steps.at(-1).tex.includes(`{${v}}\\ (x=${locations})`),q.id);
      return (i?"最小":"最大")+`値 $${v}$（$x=${locations}$）`;
    }).join("、")+"。";
    assert.equal(q.answer,answer,q.id);
  }
  assert.deepEqual(counts,new Set([2,3,4]));
});

test("each crossing or contact on a monotone cubic is counted exactly once, including chapter and review questions",async()=>{
  const {questionBank}=await loadContent("lessons");
  const {rootPlot}=await loadContent("cubic-level");
  const {polynomialTex}=await loadContent("../lib/polynomial-variation");
  const qs=questionBank.filter(q=>q.family==="equation-root-count");
  assert.equal(qs.length,9);
  const totals=new Set();
  const contacts=new Set();
  for(const q of qs){
    const {kind,task}=q.steps.at(-1).drawing;
    assert.equal(kind,"cubic-level");assert.equal(task.goal,"roots");
    const [a,b,c,d]=task.curve;
    const f=x=>a*x**3+b*x*x+c*x+d;
    const {turns,cuts,zeros,x,y}=rootPlot(task.curve);
    assert.equal(q.prompt.split("$")[1],polynomialTex(task.curve)+"=0");
    const [l,r]=turns;
    assert.ok(l<r&&f(l)>f(r));
    for(const u of turns){
      assert.equal(3*a*u*u+2*b*u+c,0);
      assert.ok(q.steps[1].tex.includes(`f(${u})=${f(u)}`));
    }
    assert.ok(x(cuts[0])>8&&x(cuts[3])<310);
    assert.ok(Math.abs(y(f(cuts[0]))-189)<1e-7);
    assert.ok(Math.abs(y(f(cuts[3]))-16)<1e-7);
    const count=f(l)===0||f(r)===0?2:f(l)*f(r)<0?3:1;
    assert.equal(zeros.length,count);
    assert.equal(zeros.length,new Set(zeros).size);
    assert.equal(q.answer,`$${count}$ 個。`);
    assert.ok(q.steps.at(-1).text.includes(`$${count}$ 個`));
    for(const u of zeros)assert.ok(Math.abs(f(u))<1e-7);
    totals.add(count);
    if(count===2){
      const touch=f(l)===0?l:r;
      assert.equal(zeros.filter(u=>u===touch).length,1);
      assert.ok(q.steps.at(-1).text.includes(`$x=${touch}$`));
      contacts.add(touch===l?"max":"min");
    }
  }
  assert.equal(totals.size,3);assert.equal(contacts.size,2);
});

test("the crossings, answer ray and equality case agree with the cubic in each prompt",async()=>{
  const {lessons}=await loadContent("lessons");
  const {polynomialTex,valueAt,slopeAt}=await loadContent("../lib/polynomial-variation");
  const {levelProblems,crossing}=await loadContent("cubic-level");
  const examples=lessons.find(l=>l.slug==="derivative-applications").examples;
  for(const [i,q] of examples.entries()){
    const step=q.steps.at(-1),{goal}=step.drawing.task;
    assert.equal(step.drawing.kind,"cubic-level");
    assert.equal(goal,["count","decreasing","minimum"][i]);
    const {curve,left,right}=levelProblems[goal];
    const f=x=>valueAt(curve,x),df=x=>slopeAt(curve,x);
    assert.ok(q.prompt.includes(polynomialTex(curve)));
    if(goal==="count"){
      const cuts=[left,-1,1,right];
      assert.deepEqual(cuts.map(f).map(Math.sign),[-1,1,-1,1]);
      for(const [j,b] of cuts.slice(1).entries()){
        const root=crossing(curve,cuts[j],b);
        assert.ok(root>cuts[j]&&root<b&&Math.abs(f(root))<1e-12);
      }
      assert.throws(()=>crossing(curve,0,.1));
      assert.ok(step.text.includes("$3$ 個"));
    }else if(goal==="decreasing"){
      assert.equal(f(-1),3);
      for(let i=-16;i<=16;i++){
        assert.ok(df(i/10)<0);
        assert.equal(f(i/10)>=3,i<=-10);
      }
      assert.equal(step.tex,String.raw`x\le -1`);
    }else{
      assert.equal(left,0);assert.equal(f(0),2);assert.equal(f(1),0);
      for(let i=0;i<=20;i++){
        assert.equal(Math.sign(df(i/10)),Math.sign(i-10));
        assert.equal(f(i/10)>0,i!==10);
      }
      assert.ok(step.text.includes("$x=1$"));
    }
  }
});

test("an initial value fixes the signed shift, not generally the constant itself",async()=>{
  const {lessons}=await loadContent("lessons");
  const {fitted}=await loadContent("constant-fit");
  const bySlug=slug=>lessons.find(l=>l.slug===slug).examples;
  const items=[...bySlug("integral-constant"),bySlug("chapter-seven-check")[0]];
  for(const [i,q] of items.entries()){
    const {kind,task}=q.steps[1].drawing;
    assert.equal(kind,"fit-constant");
    const {at,linear,target}=task;
    const {height,shift,result}=fitted(task);
    const value=x=>x*x+linear*x+shift;
    assert.equal(height,at*at+linear*at);
    assert.equal(value(at),target);assert.equal(shift,[-1,2,2][i]);
    assert.equal(q.steps.at(-1).tex,`F(x)=${result}`);
    assert.equal(q.prompt.includes(`F(${at})=${target}`),true);
    assert.equal(value(at+.5)-value(at-.5),2*at+linear);
  }
  assert.throws(()=>fitted({linear:2,at:1,target:3}));
  const first=bySlug("antiderivatives")[0];
  assert.equal(first.steps[0].tex,String.raw`F'(x)=2x-1\ne2x`);
  assert.match(first.steps.at(-1).text,/原始関数ではありません/);
  const powers=bySlug("polynomial-integrals")[0];
  assert.ok(powers.tex.includes("2x^2-3x+4"));
  assert.ok(powers.steps.at(-1).tex.includes(powers.steps[1].tex));
});

test("equal time intervals use the same parametric path as the height, width and worked area",async()=>{
 const {wideningStrip,introductoryStrip}=await loadContent("parametric-area");
 const {formulaCorrespondence}=await loadContent("formula-correspondence");
 const {lessons}=await loadContent("lessons");
 const {pointAlong}=await loadContent("../lib/parametric-strip");
 const scene=formulaCorrespondence["m3-parametric-area"];
 const [,height,width,combined]=scene.steps;
 const sample=lessons.find(l=>l.slug==="m3-parametric-area").examples[0];
 const given=exerciseById["m3-parametric-area-ready-1-v1"];
 const actual=exerciseById["m3-parametric-area-guided-2-v1"];
 const {path,product,region,dx}=introductoryStrip;
 assert.deepEqual(actual.steps[0].drawing.task,path);
 assert.ok(actual.prompt.startsWith(region)&&scene.steps[0].text.startsWith(region));
 assert.equal(given.answer,"$dx="+dx+"$。");
 assert.equal(actual.answer,"$\\dfrac{2}{3}$。");
 assert.ok(height.motion.target.includes("\\cdot x'(t)"));
 for(const tex of [width.motion.template,width.motion.target])assert.ok(tex.includes("t\\cdot "));
 assert.ok(width.motion.parts[0].tex.includes("{2t\\,dt}"));
 assert.ok(combined.formulas[0].includes(product));
 assert.ok(!JSON.stringify(scene).includes("\\dfrac{2}{3}"),"leave the evaluation to the learner");
 for(const [w,h,a,b,value] of [[1,1,"\\frac{1}{4}","\\frac{3}{4}","\\dfrac{2}{3}"],
    [2,3,"\\frac{1}{2}","\\frac{3}{2}","4"],[4,3,"1","3","8"]]){
   const q=wideningStrip(w,h);
   assert.deepEqual(q.middle,{x:w/4,y:h/2});
   assert.deepEqual([q.firstWidth,q.lastWidth,q.area],[a,b,value]);
   for(const t of [0,.25,.5,.75,1]){
     const {x,y}=pointAlong(q.path,t);
     near(x,w*t*t,t);near(y,h*t,t);
   }
 }
 const scaled=wideningStrip(2,3);
 assert.ok(sample.prompt.startsWith(scaled.region));
 assert.deepEqual(sample.steps[0].drawing.task,scaled.path);
 assert.equal(scaled.product,"3t\\cdot 4t\\,dt");
 assert.equal(scaled.integrand,"12t^2");
 assert.ok(JSON.stringify(sample.steps).includes("12t^2"));
 assert.throws(()=>wideningStrip(0,1));
});

test('the opening quadratic graphs keep the coordinates used by the explanation through each step',async()=>{
  const {createElement:h}=await import('react');
  const {renderToStaticMarkup}=await import('react-dom/server');
  const {default:Graph}=await loadDisplay('Math1QuadraticDiagram');
  for(const [kind,x,y] of [
    ['m1-quadratic-conditions',[1,2],[-2,1]],
    ['m1-quadratic-boundaries',[1],[2]],
    ['m1-quadratic-intersections',[-1,2],[6]],
  ]){
    let first;
    for(const stage of [0,1,2]){
      const html=renderToStaticMarkup(h(Graph,{kind,stage,reduce:true}));
      const labels=[...html.matchAll(/<text\b[^>]*text-anchor="([^"]+)"[^>]*>(-?\d+)<\/text>/g)];
      const axis=horizontal=>labels.filter(m=>(m[1]==='middle')===horizontal).map(m=>Number(m[2]));
      for(const value of x)assert.ok(axis(true).includes(value),kind+' x='+value);
      for(const value of y)assert.ok(axis(false).includes(value),kind+' y='+value);
      const ticks=labels.map(m=>m[0]);
      first??=ticks;
      assert.deepEqual(ticks,first,kind+' scale must stay fixed');
    }
  }
});
