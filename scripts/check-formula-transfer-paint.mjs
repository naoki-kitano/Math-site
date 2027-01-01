import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import {loadContent} from './content-module.mjs';
import katex from 'katex';

const require=createRequire(process.env.MATHCANVAS_PLAYWRIGHT_PACKAGE??import.meta.url);
const engine=process.env.MATHCANVAS_ENGINE??'chromium';
const executablePath=process.env.MATHCANVAS_BROWSER??(engine==='chromium'?'/usr/bin/chromium':undefined);
const browser=await require('playwright')[engine].launch({executablePath});
const {formulaCorrespondence}=await loadContent('formula-correspondence');
const {lessons}=await loadContent('lessons');
// Exercise the transfers from the same worked steps that students see.
// The logarithm law has an additional assertion about the following step.
const exampleScenes=lessons.flatMap(l=>l.examples.flatMap((example,i)=>example.steps.flatMap((step,j)=>
  step.transfer&&!(l.slug==="logarithm-laws"&&i===1&&j===0)?[{
    slug:l.slug,hash:i===0?"first-example":"example-"+(i+1),step:j,
    colors:step.transfer.parts.map(p=>p.color),
    integral:step.transfer.sourceBelow&&step.tex?.includes("\\int")?step.tex:null
  }]:[])));
const filter=process.env.MATHCANVAS_SLUGS?.split(',');
const base=process.env.MATHCANVAS_CHECK_URL??'http://localhost:3000';
const url=(slug,hash)=>base+'/learn/'+slug+(process.env.MATHCANVAS_STATIC==='1'?'.html':'')+'#'+hash;
const output=process.env.MATHCANVAS_SCREENSHOTS;
if(output)await mkdir(output,{recursive:true});
const issues=[];
let scenes=0,tracks=0;

// The formula must remain readable while the general term gives way to
// the value. Sample between the usual travel and arrival screenshots.
function checkHandoff(root){
  const old=root.querySelector(".transfer-template");
  if(!old)return null;
  const result=root.querySelector(".transfer-result");
  const arrows=["template","final"].map(which=>root.querySelector(".transfer-"+which+"-arrows"));
  const effects=root.getAnimations({subtree:true});
  const opacity=el=>Number(getComputedStyle(el).opacity);
  const leading=el=>el.querySelector(".katex-html>.base");
  const a=leading(old),b=leading(result);
  const match=a&&b&&a.isEqualNode(b);
  let before=true,exchanges=0,previous;
  for(let step=0;step<=80;step++){
    for(const effect of effects)effect.currentTime=effect.effect.getTiming().duration*step/100;
    const first=opacity(old),second=opacity(result);
    if((first!==0&&first!==1)||second!==1-first)return "two equations or no equation during substitution";
    if(opacity(arrows[0])!==first||opacity(arrows[1])!==second)return "pointer and equation change at different times";
    const box=match?(first?a:b).getBoundingClientRect():null;
    if(before!==!!first){
      exchanges++;
      if(previous&&box&&Math.abs(previous.top-box.top)<box.height*.65
        &&Math.hypot(previous.left-box.left,previous.top-box.top)>1)
        return "the unchanged left side jumps at substitution";
    }
    before=!!first;
    previous=box;
  }
  return exchanges===1?null:"missing formula exchange";
}

// Reading the PNG independently catches WebKit painting a correctly measured box elsewhere.
async function inspect(scene,colors,fraction,integralReference) {
  await scene.evaluate((root,t)=>{
    for(const animation of root.getAnimations({subtree:true})){
      animation.pause();animation.currentTime=Number(animation.effect.getTiming().duration)*t;
    }
  },fraction);
  const shot=await scene.screenshot({scale:'css'});
  const isolate=fraction===(colors.length>1 ? .5 : .26);
  // Check the full route independently, then compare it to the painted
  // trace that follows the moving glyph in the actual frame.
  // Retain the composited layer. Removing it can re-rasterize the KaTeX
  // overbraces in Chromium and change pixels far from the moving term.
  const stationary=fraction<1?await scene.screenshot({scale:'css',style:'.formula-flight{opacity:0!important}.transfer-arrows{clip-path:none!important}'}):null;
  const noArrows=fraction===.5?await scene.screenshot({scale:'css',style:'.transfer-arrows{visibility:hidden!important}'}):null;
  const bareResult=await scene.screenshot({scale:'css',style:'.formula-flight{opacity:0!important}.transfer-arrows{visibility:hidden!important}'});
  const result=await scene.evaluate(async(root,{colors,png,background,noArrows,onlyText,fraction,integralReference,isolate})=>{
    const canvas=document.createElement('canvas');
    async function decode(base64){
      const image=new Image();image.src='data:image/png;base64,'+base64;await image.decode();
      canvas.width=image.width;canvas.height=image.height;
      const context=canvas.getContext('2d');context.drawImage(image,0,0);
      return context.getImageData(0,0,canvas.width,canvas.height).data;
    }
    const pixels=await decode(png),stationary=background?await decode(background):null,textPixels=onlyText?await decode(onlyText):null;
    const errors=[],limitGaps={};
    const noLines=noArrows?await decode(noArrows):null;
    const origin=root.getBoundingClientRect();
    function changedPixels(b,comparison){
      let changed=0;
      for(let y=Math.max(0,Math.ceil(b.top-origin.top));y<Math.min(canvas.height,Math.floor(b.bottom-origin.top));y++){
        for(let x=Math.max(0,Math.ceil(b.left-origin.left));x<Math.min(canvas.width,Math.floor(b.right-origin.left));x++){
          const index=(y*canvas.width+x)*4;
          if([0,1,2].some(i=>Math.abs(pixels[index+i]-comparison[index+i])>12))changed++;
        }
      }
      return changed;
    }
    if(noLines){
      for(const base of root.querySelectorAll('.formula-flight .katex-html>.base')){
        if(Number(getComputedStyle(base.closest('.formula-flight')).opacity)<.99)continue;
        const changed=changedPixels(base.getBoundingClientRect(),noLines);
        if(changed)errors.push('connector visible through a moving term ('+changed+' px)');
      }
    }
    if(stationary){
      for(const base of root.querySelectorAll('.transfer-source .katex-html>.base')){
        // Integral limits extend below adjacent terms. A moving power can
        // pass through that empty space while the source stays untouched.
        // Check the individual atoms, including the integral and its bounds.
        const regions=base.matches(':has(>.op-limits,>.mop>.op-symbol)')
          ? [...base.children].filter(el=>!el.classList.contains('strut')):[base];
        for(const region of regions){
          const changed=changedPixels(region.getBoundingClientRect(),stationary);
          if(changed)errors.push('source obscured during transfer ('+changed+' px)');
        }
      }
    }
    const colored=(where,rgb)=>{
      const nodes=[...where.querySelectorAll('.katex-html [style]')].filter(n=>n.style.color===rgb);
      if(!nodes.length)return null;
      const rects=nodes.map(n=>n.getBoundingClientRect());
      return {left:Math.min(...rects.map(r=>r.left)),right:Math.max(...rects.map(r=>r.right)),top:Math.min(...rects.map(r=>r.top)),bottom:Math.max(...rects.map(r=>r.bottom))};
    };
    function coloredPixel(paint,i,rgb){
      const darkest=rgb.indexOf(Math.min(...rgb));
      const alpha=(255-paint[i+darkest])/(255-rgb[darkest]);
      return alpha>.4&&alpha<=1&&rgb.every((c,k)=>Math.abs(255+(c-255)*alpha-paint[i+k])<8);
    }
    function hasInk(box,rgb,tolerance=50,isolated=false,paint=pixels){
      for(let y=Math.max(0,Math.floor(box.top-origin.top)-1);y<Math.min(canvas.height,Math.ceil(box.bottom-origin.top)+1);y++){
        for(let x=Math.max(0,Math.floor(box.left-origin.left)-1);x<Math.min(canvas.width,Math.ceil(box.right-origin.left)+1);x++){
          const i=(y*canvas.width+x)*4;
          // A small root index may contain only antialiased pixels at a 1x device scale.
          if((coloredPixel(paint,i,rgb)||rgb.every((channel,k)=>Math.abs(channel-paint[i+k])<tolerance))&&
            (!isolated||rgb.some((_,k)=>Math.abs(paint[i+k]-stationary[i+k])>20)))return true;
        }
      }
      return false;
    }
    // Inspect stationary ink too. An opaque moving digit may otherwise
    // cover a stroke of the fraction bar or a raised power on the way in.
    if(textPixels){
      const b=root.querySelector(".transfer-target").getBoundingClientRect();
      let overwritten=0;
      for(let y=Math.max(0,Math.floor(b.top-origin.top));y<Math.min(canvas.height,Math.ceil(b.bottom-origin.top));y++){
        for(let x=0;x<canvas.width;x++){
          const offset=(y*canvas.width+x)*4;
          if(Math.min(textPixels[offset],textPixels[offset+1],textPixels[offset+2])<180&&
             [0,1,2].some(i=>Math.abs(textPixels[offset+i]-pixels[offset+i])>28))overwritten++;
        }
      }
      if(overwritten)errors.push("receiving expression obscured ("+overwritten+" px)");
    }
    const source=root.querySelector('.transfer-source'),target=root.querySelector('.transfer-result');
    if(integralReference&&fraction===1){
      const reference=target.cloneNode(true);
      reference.style.cssText='position:absolute;inset:0;visibility:hidden;pointer-events:none';
      reference.querySelector('.formula').innerHTML=integralReference;
      target.after(reference);
      // Compare the actual positions relative to the operator, independent of centering and color.
      const offsets=(formula)=>{
        const sign=formula.querySelector('.katex-html .op-symbol');
        const operator=sign.getBoundingClientRect();
        // Count the sign of a negative bound as part of its typeset limit.
        return [...sign.nextElementSibling.querySelectorAll('.mord')].filter(el=>!el.children.length).map(glyph=>{
          const box=glyph.getBoundingClientRect();
          return {x:box.left-operator.left,y:box.top-operator.top,text:glyph.textContent};
        });
      };
      const actual=offsets(target),standard=offsets(reference);
      reference.remove();
      if(standard.length<2||actual.length!==standard.length||actual.some((p,i)=>p.text!==standard[i].text)){
        errors.push("integral limits do not match the written solution");
      }else for(const [i,point] of actual.entries()){
        if(Math.hypot(point.x-standard[i].x,point.y-standard[i].y)>.75)errors.push('limit '+(i+1)+' differs from the normal integral limits');
      }
    }
    const template=root.querySelector('.transfer-template');
    const showingTemplate=template&&Number(getComputedStyle(template).opacity)>.5;
    const displayedGroup=root.querySelector(showingTemplate?'.transfer-template-arrows':'.transfer-final-arrows');
    if(displayedGroup&&Number(getComputedStyle(displayedGroup).opacity)<.99)errors.push('the connector does not match the displayed equation');
    const arrows=[...(displayedGroup?.querySelectorAll('path')??root.querySelectorAll('.transfer-arrows g > path'))];
    // The terms can pass a crossing at different times. Inspect the two
    // traces as well as checking the painted labels at the sampled frames.
    if(arrows.length>1&&(fraction===1||showingTemplate)){
      const traces=arrows.map(arrow=>{
        const length=arrow.getTotalLength(),n=Math.max(1,Math.ceil(length/3));
        return Array.from({length:n+1},(_,i)=>arrow.getPointAtLength(length*i/n));
      });
      const side=(a,b,p)=>(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);
      const crosses=(a,b,c,d)=>{
        const left=side(a,b,c),right=side(a,b,d);
        // A crossing may land exactly on a sample. Ignore collinear
        // extensions of disjoint segments.
        return left!==right&&left*right<=0&&side(c,d,a)*side(c,d,b)<=0;
      };
      for(let i=0;i<traces.length;i++)for(let j=0;j<i;j++){
        const a=traces[i],b=traces[j];
        if(a.some((p,k)=>k&&b.some((q,l)=>l&&crosses(a[k-1],p,b[l-1],q))))errors.push('arrows '+(j+1)+' and '+(i+1)+' cross');
      }
    }
    const flights=[...root.querySelectorAll('.formula-flight')];
    const flightBoxes=[];
    if(colors.length!==arrows.length||colors.length!==flights.length)return {errors:['Missing arrow or moving copy'],limitGaps};
    for(const [i,color] of colors.entries()){
      const rgb=color.slice(1).match(/../g).map(x=>parseInt(x,16)),css='rgb('+rgb.join(', ')+')';
      const s=colored(source,css),t=colored(target,css),flight=flights[i],arrow=arrows[i];
      if(!s||!t){errors.push(color+' missing colored source/destination');continue;}
      const close=(a,b)=>Math.hypot((a.left+a.right-b.left-b.right)/2,(a.top+a.bottom-b.top-b.bottom)/2)<2.5;
      const transform=arrow.getScreenCTM();
      const hasTip=getComputedStyle(arrow).markerEnd!=="none";
      if(hasTip!==(fraction===1))errors.push(color+(hasTip?' premature arrowhead':' missing final arrowhead'));
      if(!hasInk(s,rgb))errors.push(color+' missing painted source');
      if(fraction<1){
        const ink=colored(flight,css);
        if(!ink){errors.push(color+' missing matching color on moving symbol');continue;}
        flightBoxes.push(ink);
        const clip=getComputedStyle(root.querySelector('.transfer-arrows')).clipPath;
        const tracing=clip!=="none";
        if(fraction===.19&&flight.querySelector('.mfrac')){
          const top=flight.querySelector('.katex-html>.base').getBoundingClientRect().top;
          const edge=Math.max(...[...source.querySelectorAll('.katex-html>.base')].map(b=>b.getBoundingClientRect().bottom));
          if(top<edge||Number(getComputedStyle(flight).opacity)<.99)errors.push(color+' fraction partly hidden at departure');
        }
        // Both probability factors should travel as intact fractions. A
        // connector that overtakes one of them leaves a stray diagonal.
        if(fraction===.65){
          const start=arrow.getPointAtLength(0).matrixTransform(transform);
          const end=arrow.getPointAtLength(arrow.getTotalLength()).matrixTransform(transform);
          const progress=((ink.left+ink.right)/2-start.x)/(end.x-start.x);
          const y=origin.bottom-parseFloat(clip.match(/[-.\d]+px/g)?.[2]);
          if(!Number.isFinite(y)||Math.abs(y-start.y-progress*(end.y-start.y))>2)
            errors.push(color+' connector does not end at the moving fraction');
        }
        if(fraction===.78&&Math.abs((ink.left+ink.right-t.left-t.right)/2)>1)
          errors.push(color+' fraction descends before reaching its column');
        if(tracing&&fraction===.5){
          const start=arrow.getPointAtLength(0).matrixTransform(transform);
          const end=arrow.getPointAtLength(arrow.getTotalLength()).matrixTransform(transform);
          const painted=(y)=>{
            const x=start.x+(end.x-start.x)*(y-start.y)/(end.y-start.y);
            return hasInk({left:x-1,right:x+1,top:y-1,bottom:y+1},rgb,75);
          };
          if(ink.top>start.y+14&&!painted(start.y+5))errors.push(color+" missing trace behind label");
          if(ink.bottom<end.y-14&&painted(end.y-5))errors.push(color+" stray trace ahead of label");
        }
        // Follow the displayed curve even when its receiving slot is a
        // longer expression before substitution. Correct endpoints alone
        // would allow a denominator to fly through the numerator.
        if(arrow.getAttribute("d").includes("C")&&fraction===.5){
          const center={x:(ink.left+ink.right)/2,y:(ink.top+ink.bottom)/2};
          const length=arrow.getTotalLength();
          let distance=Infinity;
          for(let j=0;j<=120;j++){
            const p=arrow.getPointAtLength(length*j/120).matrixTransform(transform);
            distance=Math.min(distance,Math.hypot(p.x-center.x,p.y-center.y));
          }
          if(distance>2.5)errors.push(color+" moving label "+distance.toFixed(1)+" px from its curve");
        }
        if(!hasInk(ink,rgb))errors.push(color+' missing paint at moving glyph');
        if(isolate&&stationary&&!close(ink,s)&&!close(ink,t)&&!hasInk(ink,rgb,60,true))errors.push(color+' missing moving ink against stationary comparison');
        if(fraction>.98&&!hasInk(t,rgb))errors.push(color+' moving term not painted in receiving slot');
        const destination=[...target.querySelectorAll('.katex-html [style]')].find(node=>node.style.color===css);
        if(destination.checkVisibility({checkVisibilityCSS:true,checkOpacity:true}))errors.push(color+' duplicate destination during transfer');
        if(textPixels&&(!template||!showingTemplate)&&hasInk(t,rgb,10,false,textPixels))errors.push(color+' extra painted copy at the destination');
        if(template&&fraction>.75&&template.checkVisibility({checkVisibilityCSS:true,checkOpacity:true}))errors.push(color+' placeholder still visible on arrival');
        if(template&&fraction>.75&&!target.checkVisibility({checkVisibilityCSS:true,checkOpacity:true}))errors.push(color+' surrounding equation disappeared on arrival');
        const animation=flight.getAnimations()[0];const duration=Number(animation.effect.getTiming().duration);
        const centerAt=progress=>{animation.currentTime=duration*progress;return colored(flight,css);};
        const from=centerAt(0),to=centerAt(.9999);animation.currentTime=duration*fraction;
        if(!close(from,s)||!close(to,t))errors.push(color+' displaced flight endpoint');
      }else if(!hasInk(t,rgb))errors.push(color+' missing painted destination');
      const edgeDistance=(point,box)=>Math.hypot(Math.max(box.left-point.x,0,point.x-box.right),Math.max(box.top-point.y,0,point.y-box.bottom));
      const displayedTerm=(showingTemplate&&colored(template,css))||t;
      if(showingTemplate&&!hasInk(displayedTerm,rgb))errors.push(color+' unpainted placeholder');
      for(const [f,box] of [[0,s],[1,displayedTerm]]){
        const p=arrow.getPointAtLength(arrow.getTotalLength()*f).matrixTransform(transform);
        const gap=edgeDistance(p,box);
        if(!(integralReference&&f===1)&&(gap<4||gap>12))errors.push(color+' connector detached from its term');
        if(integralReference&&f===1&&fraction===1){
          // Measure the visible space between the two sets of painted pixels, not the font line box.
          const digit=[],tip=[];
          const x0=Math.floor(p.x-origin.left),y0=Math.floor(p.y-origin.top);
          const left=Math.max(0,Math.min(x0-8,Math.floor(box.left-origin.left)-2));
          const right=Math.min(canvas.width,Math.max(x0+9,Math.ceil(box.right-origin.left)+2));
          const top=Math.max(0,Math.min(y0-8,Math.floor(box.top-origin.top)-2));
          const bottom=Math.min(canvas.height,Math.max(y0+9,Math.ceil(box.bottom-origin.top)+2));
          for(let y=top;y<bottom;y++){
            for(let x=left;x<right;x++){
              const j=(y*canvas.width+x)*4;
              if(coloredPixel(textPixels,j,rgb))digit.push([x,y]);
              if(Math.abs(x-x0)<=8&&Math.abs(y-y0)<=8&&coloredPixel(pixels,j,rgb)&&
                rgb.some((_,n)=>Math.abs(textPixels[j+n]-pixels[j+n])>55))tip.push([x,y]);
            }
          }
          let distance=Infinity;
          for(const [x,y] of digit)for(const [a,b] of tip){
            distance=Math.min(distance,Math.hypot(Math.max(0,Math.abs(x-a)-1),Math.max(0,Math.abs(y-b)-1)));
          }
          limitGaps[i===0?'lower':'upper']=Number(distance.toFixed(1));
          if(distance<1.5||distance>5.5)errors.push(color+' arrowhead-to-digit gap '+distance.toFixed(1)+'px (expected about 2–5px)');
        }
      }
      for(const f of [.12,.4,.75,.98]){
        const p=arrow.getPointAtLength(arrow.getTotalLength()*f).matrixTransform(transform);
        if(!hasInk({left:p.x-1,right:p.x+1,top:p.y-1,bottom:p.y+1},rgb,75,false,stationary??pixels)){
          errors.push(color+' unpainted connector at '+f);break;
        }
      }
    }
    for(const [i,a] of flightBoxes.entries())for(const b of flightBoxes.slice(i+1)){
      const dx=Math.min(a.right,b.right)-Math.max(a.left,b.left),dy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
      if(dx>2&&dy>2)errors.push('moving terms overlap');
    }
    return {errors,limitGaps};
  },{colors,png:shot.toString('base64'),isolate,noArrows:noArrows?.toString('base64'),background:stationary?.toString('base64'),onlyText:bareResult?.toString('base64'),fraction,integralReference});
  return {...result,shot};
}

try{
  for(const width of (process.env.MATHCANVAS_WIDTHS??'320,390').split(',').map(Number)){
    const page=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:engine==='webkit',hasTouch:engine==='webkit',reducedMotion:'no-preference'});
    // Pause the real effect on creation, including the stage already open at navigation.
    await page.addInitScript(()=>{
      const animate=Element.prototype.animate;
      Element.prototype.animate=function(...args){
        const effect=animate.apply(this,args);
        if(this.closest('.formula-transfer'))effect.pause();
        return effect;
      };
    });
    async function inspectScene(scene,colors,label,integral=null){
      await scene.waitFor();await scene.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
      try{
        await page.waitForFunction(node=>node.querySelector('.formula-flight')?.getAnimations().length,await scene.elementHandle(),{timeout:10000});
      }catch{issues.push({width,label,errors:['expected active transfer']});return;}
      // Exercise the same late remeasurement as font loading on a narrow screen.
      if(label==='definite-integrals-2'||label==='m1-function-values-example-2'){
        const continued=await scene.evaluate(async(root,formulaOnly)=>{
          const copy=root.querySelector('.formula-flight');
          const first=copy.getAnimations()[0];
          for(const animation of root.getAnimations({subtree:true}))animation.currentTime=330;
          const formula=root.querySelector('.transfer-source .katex-html>.base');
          const panel=root.getBoundingClientRect();
          const width=root.style.width,padding=formula.style.paddingLeft;
          // Change the width of the typeset line while the panel stays put.
          if(formulaOnly)formula.style.paddingLeft='12px';
          else root.style.width=(panel.width-12)+'px';
          for(let i=0;i<8&&copy.getAnimations()[0]===first;i++)await new Promise(requestAnimationFrame);
          const current=copy.getAnimations()[0];
          const result={remeasured:!!current&&current!==first,time:current?.currentTime};
          if(formulaOnly&&panel.width!==root.getBoundingClientRect().width)throw Error("panel width must be unchanged");
          formula.style.paddingLeft=padding;
          root.style.width=width;
          for(let i=0;i<8&&copy.getAnimations()[0]===current;i++)await new Promise(requestAnimationFrame);
          return result;
        },label==='m1-function-values-example-2');
        assert.ok(continued.remeasured&&Math.abs(continued.time-330)<2,'remeasuring a formula must preserve the moving term and its progress '+JSON.stringify(continued));
      }
      const handoff=await scene.evaluate(checkHandoff);
      if(handoff)issues.push({width,label,errors:[handoff]});
      const curved=await scene.locator('.transfer-final-arrows path[d*="C"]').count()>0;
      const frames=colors.length>1&&await scene.locator('.transfer-template').count()?[.24,.5,.999,1]:colors.length>1?[.5,.999,1]:[.26,.5,.999,1];
      if(curved)frames.splice(frames.indexOf(.5)+1,0,.55,.71,.8,.9);
      else if(await scene.locator('.formula-flight .mfrac').count()&&await scene.locator('.transfer-arrows').evaluate(el=>el.getAnimations().length)){
        frames.unshift(.19);
        // Sample both sides of the handoff, when a descending denominator
        // comes closest to a still-visible placeholder (e.g. d/dx).
        if(await scene.locator('.transfer-template').count())frames.splice(frames.indexOf(.5)+1,0,.624,.626);
        if(label==='ma-probability-multiplication-1')frames.splice(frames.indexOf(.5)+1,0,.65,.78);
      }
      for(const t of frames){
        if(t===1)await scene.evaluate(async root=>{
          root.getAnimations({subtree:true}).forEach(animation=>animation.finish());
          await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);
        });
        const plain=integral??(label==='m3-definite-substitution-1'?String.raw`\int_1^2\sqrt t\,dt`:null);
        const reference=plain?katex.renderToString(plain,{displayMode:true}):null;
        const {errors,limitGaps,shot}=await inspect(scene,colors,t,reference);
        if(Object.keys(limitGaps).length)console.log(JSON.stringify({width,label,limitGaps}));
        if(errors.length){issues.push({width,label,t,errors});console.warn(JSON.stringify(issues.at(-1)));}
        if(output)await writeFile(output+'/'+label+'-'+width+'-'+t+'.png',shot);
      }
      scenes++;tracks+=colors.length;
    }
    for(const [slug,{steps}] of Object.entries(formulaCorrespondence)){
      if(!steps.some(s=>s.motion)||(filter&&!filter.includes(slug)))continue;
      await page.goto(url(slug,'basics'),{waitUntil:'domcontentloaded'});
      const panel=page.locator('[data-formula-lesson]');await panel.waitFor();
      await page.waitForFunction(()=>{const button=document.querySelector('[data-formula-lesson] button');return button&&Object.keys(button).some(k=>k.startsWith('__reactProps$'));});
      await page.evaluate(()=>document.fonts.ready);
      for(const [stage,step] of steps.entries()){
        if(stage){
          // A hydrated panel can still be waiting for its illustration.
          // Click only when the visible control actually accepts input.
          await panel.getByRole('button',{name:'次へ',exact:true}).click();
          await page.waitForFunction(n=>Number(document.querySelector('[data-formula-lesson]')?.getAttribute('data-stage'))===n,stage);
        }
        if(step.motion){
          const scene=panel.locator('.formula-transfer');
          await inspectScene(scene,step.motion.parts.map(p=>p.color),slug+'-'+stage);
          const reduce=panel.getByLabel('動きを減らす');
          await reduce.evaluate(input=>input.click());
          assert.ok(await scene.evaluate(el=>!el.getAnimations({subtree:true}).length&&el.querySelector('.transfer-result').checkVisibility({checkOpacity:true})),slug+' reduced motion shows the completed formula');
          await reduce.evaluate(input=>input.click());
        }
      }
    }
    for(const {slug,hash,step,colors,integral} of exampleScenes){
      if(filter&&!filter.includes(slug))continue;
      await page.emulateMedia({reducedMotion:"no-preference"});
      // A same-document hash navigation can retain the previous example
      // step in Chromium. Start each measurement at the first screen.
      if(page.url()===url(slug,hash))await page.reload({waitUntil:"networkidle"});
      else await page.goto(url(slug,hash),{waitUntil:"networkidle"});
      async function toStep(){
        // A short viewport can put a figure on its own screen between two
        // written steps. Count only the written steps that were actually read.
        const panel=page.locator('.task-pane:visible .example .example-walkthrough:visible');
        let written=0;
        for(let frame=0;;frame++){
          const visual=await panel.getAttribute('data-visual-step')==='true';
          if(!visual&&written===step)break;
          assert.ok(frame<step+10,'missing transfer at '+slug+' '+hash+' '+step);
          if(!visual)written++;
          // Let the first flight complete before asking for a second one.
          // On a fast tap a stale "played" flag would never be set.
          const previous=page.locator('.task-pane:visible .walkthrough-current .formula-transfer');
          if(width!==390&&await previous.count()){
            await previous.evaluate(async root=>{
              await document.fonts.ready;
              for(let j=0;j<8&&!root.getAnimations({subtree:true}).length;j++)await new Promise(requestAnimationFrame);
              for(const animation of root.getAnimations({subtree:true}))animation.finish();
              await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);
            });
            await page.locator('.task-pane:visible .walkthrough-current .formula-transfer.is-settled').waitFor({timeout:8000});
          }
          await page.locator(".task-pane:visible .example .step-next:visible").click();
        }
      }
      await toStep();
      const motion=page.locator('.task-pane:visible .walkthrough-current .formula-transfer');
      await inspectScene(motion,colors,slug+"-"+hash+(step?"-step-"+(step+1):""),integral);
      if(slug==="logarithm-base-change"){
        const at=await motion.evaluate(root=>{
          const box=cls=>root.querySelector(cls).getBoundingClientRect();
          const bar=box(".transfer-result .frac-line");
          const from=box(".transfer-source");
          const paths=[...root.querySelectorAll(".transfer-final-arrows path")];
          return paths.map(path=>{
            const ys=Array.from({length:81},(_,i)=>path.getPointAtLength(path.getTotalLength()*i/80).matrixTransform(path.getScreenCTM()).y);
            return {under:Math.min(...ys)>Math.max(bar.bottom,from.top),over:Math.max(...ys)<Math.min(bar.top,from.bottom)};
          });
        });
        assert.ok(at[0].over&&at[1].under,"the numerator and denominator must never exchange paths");
      }
      await page.emulateMedia({reducedMotion:"reduce"});
      await page.reload({waitUntil:"networkidle"});
      await toStep();
      await motion.waitFor();
      assert.equal(await motion.evaluate(el=>el.getAnimations({subtree:true}).length),0);
      assert.equal(await motion.locator(".transfer-result .formula").count(),1);
      await page.emulateMedia({reducedMotion:"no-preference"});
    }
    if(!filter||filter.includes('logarithm-laws')){
      await page.goto(url('logarithm-laws','example-2'),{waitUntil:'networkidle'});
      const example=page.locator('[data-task-pane="example-1"]:visible');
      const scene=example.locator('.formula-transfer');
      await scene.waitFor();
      assert.equal(await example.locator('.walkthrough-current .steps .formula.display:not(.formula-transfer *)').count(),0,'avoid repeating the equation above the transfer');
      await inspectScene(scene,['#936114'],'logarithm-laws-example-2');
      await page.emulateMedia({reducedMotion:'reduce'});
      await page.reload({waitUntil:'networkidle'});
      await scene.waitFor();
      assert.ok(await scene.evaluate(el=>!el.getAnimations({subtree:true}).length&&el.querySelector('.transfer-result').checkVisibility({checkOpacity:true})),'example with system reduced motion');
      await example.locator('.step-next').click();
      await page.waitForFunction(()=>document.querySelector('.task-pane:not([hidden]) .example-walkthrough')?.dataset.step==='1');
      assert.equal(await scene.count(),0,'finish the coefficient transfer before dividing the arguments');
    }
    if(!filter||filter.includes('logarithm-base-change')){
      await page.emulateMedia({reducedMotion:'no-preference'});
      await page.goto(url('logarithm-base-change','example-2'),{waitUntil:'networkidle'});
      const panel=page.locator('[data-task-pane="example-1"]:visible');
      const current=panel.locator('.walkthrough-current');
      const lines=panel.locator('.step-cancellation svg line');
      await current.waitFor();
      const first=async()=>{
        assert.equal(await panel.locator('svg:visible line').count(),0,'no cancellation before the conversion');
        assert.equal(await current.locator('.formula.display:not(.formula-transfer *)').count(),0);
        assert.equal(await current.locator('.transfer-source .formula.display').count(),1);
        assert.equal(await current.locator('.transfer-result .formula.display').count(),1);
        assert.ok((await current.locator('.transfer-result .formula.display').getAttribute('data-tex')).includes('\\dfrac'));
        assert.equal(await panel.locator('.walkthrough-visuals .formula').count(),0);
      };
      await first();
      await panel.locator('.step-next').click();
      await lines.first().waitFor({state:'attached'});
      assert.equal(await lines.count(),2);
      const block=panel.locator('.step-cancellation');
      const at=async time=>block.evaluate(async (node,time)=>{
        const animations=node.getAnimations({subtree:true});
        for(const a of animations){a.pause();a.currentTime=time;}
        await new Promise(requestAnimationFrame);
        const terms=node.querySelectorAll('.katex-html > .base');
        return {
          marks:animations.filter(a=>a.animationName==='cancel-factors').length,
          visible:[...terms].map(n=>Number(getComputedStyle(n).opacity)),
          clip:getComputedStyle(node.querySelector("svg")).clipPath,
        };
      },time);
      const before=await at(0);
      assert.equal(before.marks,2,'both factors receive a stroke');
      assert.ok(before.visible.length>1 && before.visible[0]===1 && before.visible.slice(1).every(v=>v===0));
      for(const [label,time] of [['before',0],['half',565],['end',1300]]){
        const frame=await at(time);
        if(label==='half')assert.notEqual(frame.clip,before.clip,'stroke advances');
        if(label==='end')assert.ok(frame.visible.every(v=>v===1));
        if(output)await page.screenshot({path:`${output}/cancel-${width}-${label}.png`});
      }
      await panel.getByRole('button',{name:'前へ',exact:true}).click();
      await block.waitFor({state:'detached'});
      await first();
      await page.emulateMedia({reducedMotion:'reduce'});
      await panel.locator('.step-next').click();
      const still=current.locator('.formula.display');
      await still.locator('svg line').first().waitFor({state:'attached'});
      assert.equal(await still.locator('svg line').count(),2);
      assert.ok(await still.evaluate(el=>!el.getAnimations({subtree:true}).length&&
        [...el.querySelectorAll('.katex-html>.base')].every(t=>getComputedStyle(t).opacity==='1')));
    }
    await page.close();
  }
  console.log(JSON.stringify({scenes,tracks,issues}));assert.equal(issues.length,0);
}finally{await browser.close();}
