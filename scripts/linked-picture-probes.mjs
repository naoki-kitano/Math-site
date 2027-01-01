// Run inside the page. Test actual coordinates as well as the labels emitted
// by KaTeX. In particular, the endpoint label must not claim a target
// confidence level while the area is still changing.
export async function sampleLinked(svg,{kind,task}){
  const all=s=>[...svg.querySelectorAll(s)];
  const required=s=>{
    const el=svg.querySelector(s);
    if(!el)throw Error("Missing "+s);
    return el;
  };
  const val=(node,key)=>node.hasAttribute(key)?Number(node.getAttribute(key)):NaN;
  const r=n=>n.getBoundingClientRect();
  const attr=(s,key)=>val(required(s),key);
  const rows=[],start=performance.now();
  let peak=0,lastT=-Infinity,lastK=null;
  const check=(ok,what)=>{
    if(!ok)throw Error(kind+" at "+svg.dataset.time+": "+what);
  };
  const compare=(a,b)=>{
    check(Number.isFinite(a-b),a+" vs "+b);
    peak=Math.max(peak,Math.abs(a-b));
  };
  function checkInk(){
    const region=r(svg);
    check(!svg.querySelector(".math-error,.katex-error"),"formula rendering");
    const labels=all("foreignObject [data-tex]").filter(n=>!(["binomial-product","decimal-shift"].includes(kind)||kind==="binary-places"&&task.mode==="carry")||!n.closest('[opacity="0"]')).map(n=>{
      const html=n.querySelector(".katex-html"),name=n.dataset.tex;
      const mathml=n.querySelector(".katex-mathml semantics>:first-child");
      check(!(r(html).width&&getComputedStyle(n.querySelector(".katex-mathml")).position==="static"&&r(mathml).width),"two painted copies of "+name);
      const el=r(html).width?html:mathml;
      const box=r(el);
      check(box.width>1&&box.left>=region.left-1&&box.right<=region.right+1&&box.top>=region.top-1&&box.bottom<=region.bottom+1,"label "+name+" outside");
      return {name,box,hidden:Boolean(n.closest('[opacity="0"]')),partition:!!n.closest("[data-partition-count]")};
    });
    if(kind==="compass"){
      // Only the exterior point is given in the first frame of these two
      // tasks. The intersections must acquire names when they are made.
      const initial=(task.kind==="perpendicular"||task.kind==="parallel")&&
        task.step===0&&val(svg,"data-time")<.32;
      const named=all("[data-point]").map(m=>m.dataset.point).filter(id=>!/^((tick|part)-\d+)$/.test(id));
      check(initial?named.length===1&&named[0]==="P":named.length>=2,"missing constructed points");
      const pointLabels=labels.filter(label=>!label.partition);
      check(pointLabels.length===named.length&&pointLabels.every(({name},i)=>name===named[i]),"point name disagrees with drawing");
      // Check the moving, dashed radius too. At the start and end of
      // the animation there is no compass arm to measure.
      for(const arm of all("[data-arm]")){
        const x=val(arm,"x1"),y=val(arm,"y1"),r=val(arm.parentElement,"data-radius");
        const dx=(val(arm,"x2")-x)/r,dy=(val(arm,"y2")-y)/r;
        const local=svg.getScreenCTM().inverse();
        const dashes=arm.getAttribute("stroke-dasharray").split(" ").map(Number);
        check(dashes.length%2===0&&dashes.every(n=>Number.isFinite(n)&&n>=0)&&dashes.some(Boolean),"invalid dash pattern");
        const boxes=labels.map(({box:b,name})=>{
          const a=new DOMPoint(b.left+.5,b.top+1).matrixTransform(local);
          const z=new DOMPoint(b.right-.5,b.bottom-1).matrixTransform(local);
          return {a,z,name};
        });
        for(let pos=0,j=0;pos<r;j=(j+2)%dashes.length){
          const end=Math.min(r,pos+dashes[j]);
          for(let s=pos;s<end;s+=.7)for(const {a,z,name} of boxes){
            const u=x+s*dx,v=y+s*dy;
            check(u<a.x||u>z.x||v<a.y||v>z.y,"moving radius through "+name);
          }
          pos=end+dashes[j+1];
        }
      }
    }else if(kind==="right-triangle"){
      check(labels.length===(task.scale===1?6:4),"incomplete triangle");
    }else if(kind==="triangle-measure"||kind==="triangle-center"){
      const expected={height:7,similar:4,extension:5,median:7,in:2,out:5,right:6};
      check(labels.length===expected[task.mode],"incomplete measurement diagram");
    }else if(kind==="quadratic-model"){
      check(labels.length===(task.mode==="intersect"?(task.touch?5:7):task.mode==="perimeter"?3:6),"missing dimensions or coordinates");
    }else if(kind==="triangle-focus"){
      check(labels.map(l=>l.name).join() === (task.focus==="length"?"P,Q,R,x,9,15":"P,Q,R"),"mislabeled right triangle");
    }else if(kind==="special-ratio"){
      const names=labels.map(l=>l.name);
      check(names.length===(task.mode==="diagonal"?4:3),"missing lengths or angle");
      if(task.mode==="reverse")check(names[0]===(val(svg,"data-time")===1?"30^\\circ":"\\theta"),"angle shown out of order");
    }else if(kind==="upper-circle"){
      const n={point:8,peak:6,sign:6,reflection:7,height:6,abscissa:6}[task.mode];
      check(labels.length===n,"missing coordinates or angles");
    }else if(kind==="sine-model"){
      check(labels.length===({letters:5,length:6,choose:7,ray:val(svg,"data-time")>=.86?6:4,radius:7,chord:7})[task.mode],"missing sides, angles or diameter");
    }else if(kind==="solid-counts"){
      check(labels.length===3&&all("[data-count]").length===3,"missing counts");
    }else if(kind==="two-circles"){
      const contact=task.mode==="touch",cross=task.mode==="cross";
      check(labels.length===(contact||cross?(val(svg,"data-time")<.76?2:contact?6:7):9),"center, contact or length missing");
    }else if(kind==="angle-arcs"){
      check(labels.length===6,"four points and two angles");
    }else if(kind==="integer-activity"){
      check(labels.length===(task.mode==="tiles"?3:6),"missing sides or stone totals");
    }else if(kind==="congruent-triangles"){
      check(labels.length===(task.mode==="included"&&val(svg,"data-time")>=.71?12:10),"sides, angle and endpoints");
    }else if(kind==="reading-graphs"){
      check(labels.length===(task.mode==="line"?9:6),"axis, origin and changes");
    }else if(kind==="ratio-table"){
      check(labels.length===12,"missing ratio or product");
    }else if(kind==="square-choices"){
      check(labels.length===(task.mode==="split"?6:4),"square labeling");
    }else if(kind==="equation-moves"){
      if(task.mode!=="add-square")check(labels.length===(({cost:6,eliminate:14,"zero-factors":5})[task.mode]??13),"missing operation");
      else check(labels.length===4||labels.length===6,"complete both sides");
    }else if(kind==="factor-groups"){
      check(labels.length===({common:7,pairs:7})[task.mode],"missing factors");
    }else if(kind==="term-groups"){
      check(labels.length===({collect:5,product:8,distribute:8})[task.mode],"term grouping");
    }else if(kind==="number-groups"){
      check(labels.length===({shares:2,discount:5,factors:7,common:16})[task.mode],"missing group sizes or factors");
    }else if(kind==="arithmetic-steps"){
      check(labels.length===({groups:2,square:10,sixths:4,reciprocal:7})[task.mode],"incomplete arithmetic");
    }else if(kind==="signed-steps"){
      const values=task.mode==="shift"?[
        ...[task.start+task.term,task.start,0,task.start-task.term].sort((a,b)=>a-b),task.term,...(task.subtract?["+"+(-task.term)]:[])
      ]:task.mode==="multiply"?[0,task.value,task.value*Math.abs(task.factor),task.value*task.factor]:[0,-3,-3,-6,-3,-9,-3];
      check(labels.map(n=>n.name).join(",")===values.join(","),"signed numbers and ticks");
    }else if(kind==="chart-steps"){
      const vertices=task.vertices??"ABCD";
      check(labels.length===({requests:9,bubble:4,week:5,table:4,dimensions:27,trips:3,roads:vertices.length,pairs:2+4*vertices.length})[task.mode],"quantities and scale");
      if(task.mode==="roads")check(labels.map(n=>n.name).join("")===vertices,"vertex names");
      const words=all(".moving-label").filter(n=>!n.querySelector("[data-tex]"));
      const expected=task.mode==="trips"?[task.ab+"分",task.bc+"分",task.ac+"分"]:
        task.mode==="roads"?["各辺"+task.minutes+"分"]:task.mode==="pairs"?["中継点","積"]:task.mode==="table"?[...task.shops,...task.breads]:task.mode==="dimensions"?[]:
        task.mode==="requests"?["件数","累積比率","開室時間","座席","蔵書"]:task.mode==="week"?["人数",...Array.from("月火水木金土日")]:["30人","120人"];
      check(words.map(n=>n.textContent).join(",")===expected.join(","),"matching categories");
      for(const n of words)check(n.scrollWidth<=n.clientWidth+1&&n.scrollHeight<=n.clientHeight+1,"chart text overflow "+n.textContent);
    }else if(kind==="parametric-steps"){
      check(labels.length===(task.mode==="bounded"?9:task.mode==="ellipse"?(task.half?11:12):task.mode==="projection"?7:task.mode==="bearing"?6:task.mode==="abscissa"||task.mode==="diameter"?8:9),"input, axes and paired coordinates");
    }else if(kind==="conic-steps"){
      check(labels.length===(({ellipse:9,hyperbola:task.view==="focus"?8:5,"move-parabola":8,"return-point":6,parabola:6,"circle-cut":task.x===3?7:5,"root-line":7,"right-tangent":7,"stretch-tangent":6})[task.mode]),"conic labels");
    }else if(kind==="complex-steps"){
      check(labels.length===({distance:9,translate:7,quadrant:7,axis:5,turns:7,multiply:7,divide:7,product:6,quotient:6,power:11,inverse:11,positive:7,negative:7,circle:8,bisector:7,angle:8,line:7,center:[6,5,7][task.stage]}[task.mode]),"complex labels");
    }else if(kind==="space-steps"){
      if(task.mode==="difference"||task.mode==="dot"){
        check(labels.length===(val(svg,"data-time")<.74?8:17),"space component labels");
      }else check(labels.length===({project:9,distance:7,angle:6,divide:12,median:7,line:5,plane:3,member:4,normal:3,sphere:3}[task.mode]),"space labels");
    }else if(kind==="vector-routes"){
      check(labels.length===({independent:9,dependent:6,segment:6,meet:8,whole:7,between:5}[task.mode]),"route labels");
    }else if(kind==="vector-section"){
      check(labels.length===({centroid:8,rhombus:6}[task.mode]??7),"section labels");
    }else if(kind==="vector-steps"){
      const paired=val(svg,"data-time")>=.78?13:6;
      check(labels.length===({products:paired,orthogonal:paired,project:5,scale:3,parallel:5,length:5,unit:5}[task.mode]??4),"vector labels");
    }else if(kind==="water-readings"){
      check(labels.length===({slope:9,estimate:9,residual:7,squares:7})[task.mode],"water model axes");
    }else if(kind==="interest-basis"){
      check(labels.length===12,"principal, interest and balance in every year");
    }else if(kind==="test-region"){
      check(labels.length===(task.mode==="two"?5:4),"critical values");
    }else if(kind==="interval-estimate"){
      check(labels.length===(task.mode==="size"?2:task.mode==="observations"?7:5),"confidence interval labels");
    }else if(kind==="distribution-cases"){
      check(labels.length===(task.mode==="support"?8:task.mode==="shape"?11:task.mode==="means"||task.mode==="boundary"?10:0),"distribution labels");
    }else if(kind==="triangle-sides"){
      check(labels.length===(task.mode==="meet"&&val(svg,"data-time")<.84?5:["meet","opposite"].includes(task.mode)?6:9),"missing vertex or length");
    }else if(kind==="parallel-cut"){
      check(labels.length===(task.mode==="length"||task.mode==="free"&&val(svg,"data-time")>.1+.46*.76?8:7),"missing side or vertex");
    }else if(kind==="arc-projection"){
      check(labels.length===8||labels.length===9,"axes, unit radius, projection and endpoint");
      for(const k of ["x","y","0","1","\\frac12","x=\\sin t","y=\\cos t","\\big(\\frac12,\\frac{\\sqrt3}2\\big)"])check(labels.some(l=>l.name===k),"missing "+k);
      if(val(svg,"data-time")>.7)check(labels.some(l=>l.name==="t"),"missing angle");
    }else if(kind==="area-bands"){
      const cross=task.mode==="cross";
      check(labels.length===7,"axes, two equations and three coordinates");
      for(const k of ["x","y","-1","1","2",cross?"y=1-x^2":"x=-1",cross?"y=x^2-1":"x=2-3y^2"])check(labels.some(l=>l.name===k),"missing "+k);
    }else if(kind==="endpoint-change"){
      const square=task.mode==="square";
      check(labels.length===(square?8:7),"axes, graph, endpoints and increments");
      for(const k of ["t","y","0","1",square?"y=t^2":"y=e^t",square?"\\Delta x":"-\\Delta x","2\\Delta x"])check(labels.some(l=>l.name===k),"missing "+k);
    }else if(kind==="odd-remainder"){
      check(labels.length===10,"cubic, axes, intervals, height and symmetric pair");
      for(const k of ["-2","-1","0","1","-8","y=x^3","(-t)^3+t^3=0"])check(labels.some(l=>l.name===k),"missing "+k);
    }else if(kind==="opposite-areas"){
      check(labels.length===10,"line, axes, intercept, ends, heights and both signs");
      for(const k of ["x","y","y=2x-1","-1","2","\\frac12","3","-3","-","+"])check(labels.some(l=>l.name===k),"missing "+k);
    }else if(kind==="fence-change"){
      const t=val(svg,"data-time");
      check(svg.textContent.includes("壁")&&labels.length===(t<=.16||t>=.84?4:t>=.65?2:0),"wall and the three sides");
    }else if(kind==="tangent-change"){
      check(labels.length===(task.mode==="parallel"?10:task.mode==="circle"?6:5),"coordinates, axes and contact point");
    }else if(kind==="difference-quotient"){
      check(labels.length===({subtract:7,reciprocal:7,chord:5,corner:7,smooth:4,powers:8})[task.mode],"fixed point, sign or exponent");
    }else if(kind==="limit-value"){
      check(labels.length===(task.mode==="argument"?8:7),"number line or continuity labels");
    }else if(kind==="limit-branches"){
      check(labels.length===({near:8,far:6,factor:5})[task.mode],"axes, limits and common factors");
    }else if(kind==="sequence-limits"){
      check(labels.length===({translate:12,powers:15,bounds:8,growth:8})[task.mode],"sequence coordinates");
    }else if(kind==="term-and-sum"){
      check(labels.length===({indices:12,parts:6,parity:12})[task.mode],"sequence numbers and values");
    }else if(kind==="function-routes"){
      check(labels.length===({difference:7,number:10,variable:10,product:7})[task.mode],"function inputs and outputs");
    }else if(kind==="root-graph"){
      check(labels.length===(task.mode==="domain"?6:8),"axes, endpoint or candidates");
    }else if(kind==="count-shares"){
      check(labels.length===({class:2,red:2,complement:7,estimate:6,compare:4})[task.mode],"counts, chances or estimate missing");
    }else if(kind==="ordered-centers"){
      check(labels.length===(task.mode==="median"?5:10),"all observations and their averages");
    }else if(kind==="height-change"){
      check(labels.length===(task.mode==="height"?2:4),"dimensions and shares");
    }else if(kind==="pythagoras-use"){
      check(labels.length===3,"frame dimensions or square areas");
    }else if(kind==="inscribed-angle"){
      check(labels.length===8,"name angles and endpoints");
    }else if(kind==="figure-match"){
      check(labels.length===(task.mode==="scale"?10:task.mode==="area"?4:2),"missing angles or sides");
    }else if(kind==="expected-share"){
      check(labels.length===({cash:7,score:7,fee:6,risk:5})[task.mode],"missing outcomes");
    }else if(kind==="intersection-figure"){
      check(labels.length===(task.mode==="part"?2:8),"missing probabilities or faces");
    }else if(kind==="trial-cases"){
      check(labels.length===({dice:12,return:2,"keep-out":2,order:12,six:6,empty:6})[task.mode],"missing trial labels");
    }else if(kind==="draw-tree"){
      check(labels.length>=6,"missing balls or probabilities");
    }else if(kind==="event-comparison"){
      const t=val(svg,"data-time"),p=Math.max(0,Math.min(1,(t-.12)/.71));
      check(labels.length===(["first-tail","both-sides","one-head"].includes(task.mode)?0:task.mode==="exclusive"?5:37*(1-p)<18?7:8),"missing card");
    }else if(kind==="outcome-space"){
      const n={toss:0,weight:5,both:20,sum:15};
      check(labels.length===n[task.mode],"missing outcomes");
    }else if(kind==="grouping-cases"){
      check(labels.length===(task.mode==="exclude"?(val(svg,"data-time")>=.27?8:12):15),"missing card or player");
    }else if(kind==="counting-results"){
      const n={grid:2,set:7,keep:3,place:4,letters:5};
      check(labels.length===n[task.mode],"missing a choice or endpoint");
    }else if(kind==="order-patterns"){
      const n={pair:24,left:24,ends:16,turn:9,numbered:17};
      check(labels.length===n[task.mode],"missing books or positions");
    }else if(kind==="counting-models"){
      const n={union:2,outside:3,books:24,roles:14,code:24,number:24};
      check(labels.length===n[task.mode],"missing position or candidate");
    }else if(kind==="choice-table"){
      const n={digits:15,even:15,drinks:9,passage:11};
      check(labels.length===n[task.mode],"missing entry or heading");
    }else if(kind==="inference-cases"){
      const pos=val(svg,"data-time"),n={lower:13+[0,1,2].filter(i=>pos>=.31+.28*i).length,groups:5+2*(pos>=.79),replace:pos>=.94?2:0};
      check(labels.length===n[task.mode],"missing frequency, mean or probability");
    }else if(kind==="paired-values"){
      const pos=val(svg,"data-time"),n={plot:13,trend:13,product:9+(pos>=.82),curve:7,magnitude:3+(pos>=.77)+(pos>=.87)};
      check(labels.length===n[task.mode],"missing axis, point or coefficient");
    }else if(kind==="data-changes"){
      const pos=val(svg,"data-time"),n={order:1+2*(pos>=.37)+2*(pos>=.81),translate:pos>=.82?11:4,mean:pos>=.95?10:6,reverse:pos>=.88?3:2};
      check(labels.length===n[task.mode],"missing record or mean");
    }else if(kind==="deviation-shapes"){
      const pos=val(svg,"data-time"),n={offsets:9,squares:pos>=.84?8:4,scatter:7+(pos>=.51)+(pos>=.85)};
      check(labels.length===n[task.mode],"incomplete deviations");
    }else if(kind==="box-measures"){
      const x=val(svg,"data-time");
      const n={halves:x>=.82?10:8,span:5+(x>=.42)+(x>=.9),compare:8,retain:x<=.1?7:x>=.87?8:6};
      check(labels.length===n[task.mode],"incomplete quartiles");
    }else if(kind==="center-values"){
      const n={mean:4,four:4,pool:8,mode:6,median:val(svg,"data-time")>=.96?7:6};
      check(labels.length===n[task.mode],"wrong number of observations");
    }else if(kind==="class-groups"){
      check(labels.length===(task.mode==="times"?14:12),"lost a record or an endpoint");
    }else if(kind==="pyramid-section"){
      const pos=val(svg,"data-time");
      check(labels.length===(task.mode==="plan"?(pos<.4?7:9):pos<=.17?6:pos>=.86?7:4),"missing section lengths");
    }else if(kind==="heights"){
      const x=val(svg,"data-time"),n={inside:x>=.87?8:6,outside:x>=.87?8:6,survey:7,tower:9,diagonal:4+(x>=.28)+(x>=.56)+(x>=.9)};
      check(labels.length===n[task.mode],"missing dimensions");
    }else if(kind==="cosine-hinge"){
      check(labels.length===(val(svg,"data-time")>.62?7:6),"missing vertex or side");
    }else if(kind==="quadratic-region"){
      check(labels.length===(task.k===0?4:5),"missing crossing or minimum label");
    }else if(kind==="parabola-motion"){
      const later=val(svg,"data-time")===1;
      check(labels.length>=(task.mode==="shift"?(later?5:3):task.mode==="point"?(later?5:4):6),"missing axis, point or curve name");
    }else if(kind==="logic-picture"){
      const n=task.mode==="implication"?3:task.mode==="inclusion"?4:task.upper===undefined?1:2;
      check(labels.length===n,"wrong number of formula labels");
      if(task.mode==="negation"){
        const names=all(".moving-label").filter(el=>!el.querySelector("[data-tex]")).map(e=>e.textContent);
        check(names.join(",")==="条件,否定","missing row names");
      }
    }else check(labels.length>=(["sign","unit","angle","circles","chord","contact","radius"].includes(kind)?1:["complete","crossing","pivot","posterior","plane-distance","bisector"].includes(kind)?2:kind==="corner"?4:kind==="range-comparison"||kind==="fit-constant"||kind==="cubic-level"||kind==="triangle-choice"||kind==="circle"||kind==="region"||kind==="addition"||kind==="difference-walk"||kind==="balance"?3:["measure-distance","box-section","trig-cancel","cancel","displacement","slope","fixed","foot","coordinates","components","power-order","rate","slope-graph"].includes(kind)?4:5),"missing labels");
    for(const [i,{name,box:a}] of labels.entries()){
      for(const {name:n,box:b} of labels.slice(i+1)){
        const hit=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1&&Math.min(a.right,b.right)-Math.max(a.left,b.left)>1;
        check(!hit,name+" collides with "+n+` (${a.left},${a.right}) vs (${b.left},${b.right})`);
      }
    }
    if(["inscribed-angle","figure-match","congruent-triangles","reading-graphs","ratio-table","square-choices","equation-moves","factor-groups","term-groups","number-groups","arithmetic-steps","signed-steps","chart-steps","parametric-steps","conic-steps","complex-steps","space-steps","vector-routes","vector-section","vector-steps","water-readings","interest-basis","test-region","interval-estimate","distribution-cases","score-cards","recurrence-steps","sum-pieces","sum-columns","sequence-steps","integer-activity","coordinate-planes","binary-places","decimal-shift","lattice-solutions","euclidean-cut","residue-steps","remainder-shift","common-factors","factor-choices","solid-counts","two-circles","power-of-point","tangent-contact","angle-arcs","inference-cases","paired-values","data-changes","deviation-shapes","box-measures","center-values","class-groups","pyramid-section","heights","cosine-hinge","sine-model","upper-circle","plane-distance","coordinates","bisector","corner","triangle-choice","box-section","compass","power-order","substitution","log-interval","cevian","triangle-measure","triangle-center","parametric-strip","right-triangle","shifted-washer","rotation-slice","radius","rate","decade","slope-graph","interval-values","cubic-level","fit-constant"].includes(kind)&&((rows.length===0&&kind!=="upper-circle")||val(svg,"data-time")===1||kind==="two-circles"||kind==="power-of-point"||kind==="tangent-contact"||kind==="angle-arcs"||kind==="right-triangle"||(kind==="sine-model"&&task.mode==="ray"))){
      // A label and a sloping line can overlap without any other labels or
      // bounding boxes overlapping. Test the painted stroke in SVG space.
      const marks=all(kind==="shifted-washer"||kind==="rotation-slice"?"line,path,polyline":"line,path,polyline[data-legs],polyline[data-branch],polyline[data-shift],polyline[data-route],polyline[data-week],polyline[data-cumulative],polyline[data-allowed],polyline[data-excluded],polyline[data-locus],polyline[data-right-mark],ellipse[data-moving-ellipse],ellipse[data-oval],ellipse[data-scaled-oval],polyline[data-curve],circle[data-rim],circle[data-outer],rect[data-rod]").filter(n=>(n.hasAttribute("stroke")||kind==="rate"&&n.tagName==="line")&&!n.hasAttribute("data-rotating")&&!n.closest('[opacity="0"]'));
      const local=svg.getScreenCTM().inverse();
      const clip=["rate","slope-graph","fit-constant"].includes(kind)?required("clipPath rect"):null;
      for(const {name,box:p,hidden} of labels){
        if(hidden)continue;
        let hit=false;
        for(let y=p.top+1;y<=p.bottom-1&&!hit;y+=1)for(let x=p.left+.6;x<=p.right-.6;x+=1){
          const point=new DOMPoint(x,y).matrixTransform(local);
          if(marks.some(n=>{
            if(clip&&n.closest("[clip-path]")&&!clip.isPointInFill(point))return false;
            return n.isPointInStroke(point);
          })){hit=true;break;}
        }
        check(!hit,"stroke through "+name);
      }
    }
    if(kind==="common-factors"&&task.mode==="rods"){
      const tops=labels.filter(({name})=>name.includes("cm"));
      const rods=all("[data-rod]").map(n=>r(n));
      check(tops.length===2&&tops[0].box.bottom+2<rods[0].top&&tops[1].box.top>rods[0].bottom+2&&tops[1].box.bottom+2<rods[1].top,"rod length touches a bar");
    }
    if(kind==="quadratic-trace"&&task.mode!=="interval"){
      const line=r(required("[data-height]"));
      for(const {name,box:p} of labels)check(p.right+1<=line.left||p.left>=line.right+1||
        p.bottom+1<=line.top||p.top>=line.bottom+1,"height line covers "+name);
    }
    if(kind==="fit-constant"||kind==="cubic-level"||kind==="rate"||kind==="decade"||kind==="slope-graph"||kind==="logic-picture"||kind==="parabola-motion"||kind==="quadratic-trace"||kind==="quadratic-region"||kind==="quadratic-model"||kind==="triangle-focus"||kind==="special-ratio"||kind==="upper-circle"||kind==="cosine-hinge"||kind==="heights"||kind==="pyramid-section"||kind==="class-groups"||kind==="center-values"||kind==="box-measures"||kind==="deviation-shapes"||kind==="data-changes"||kind==="paired-values"||kind==="inference-cases"||kind==="choice-table"||kind==="counting-models"||kind==="counting-results"||kind==="grouping-cases"||kind==="event-comparison"||kind==="figure-match"||kind==="parallel-cut"||kind==="triangle-sides"||kind==="solid-counts"||kind==="factor-choices"||kind==="common-factors"||kind==="remainder-shift"||kind==="residue-steps"||kind==="euclidean-cut"||kind==="lattice-solutions"||kind==="decimal-shift"||kind==="binary-places"||kind==="coordinate-planes"||kind==="integer-activity"||kind==="sequence-steps"||kind==="sum-columns"||kind==="sum-pieces"||kind==="recurrence-steps"||kind==="score-cards"||kind==="distribution-cases"||kind==="interval-estimate"||kind==="test-region"||kind==="interest-basis"||kind==="water-readings"||kind==="vector-steps"||kind==="vector-section"||kind==="vector-routes"||kind==="space-steps"||kind==="finite-outputs"||kind==="interval-values"||kind==="parametric-strip"||kind==="rotation-slice"||kind==="bisector"||kind==="corner"||kind==="plane-distance"||kind==="components"||kind==="displacement"||kind==="slope"||kind==="fixed"||kind==="sign"||kind==="coordinates"){
      const dots=all(kind==="sign"?"[data-choice] circle":kind==="space-steps"?"circle:not([data-surface])":"circle").map(r);
      for(const {name,box:p} of labels)for(const dot of dots){
        check(p.right+1<=dot.left||p.left>=dot.right+1||p.bottom+1<=dot.top||p.top>=dot.bottom+1,"label covers endpoint "+name);
      }
    }
    if(kind==="locus"||kind==="region"){
      const dots=all('circle:not([data-locus-circle])').map(r);
      for(const {name,box:p} of labels)for(const dot of dots){
        const dx=Math.max(0,Math.abs(dot.x+dot.width/2-p.x-p.width/2)-p.width*.44);
        const dy=Math.max(0,Math.abs(dot.y+dot.height/2-p.y-p.height/2)-p.height*.33);
        check(Math.hypot(dx,dy)>dot.width/2,"label covers a moving point or endpoint "+name);
      }
    }
    if(kind==="pivot"){
      for(const line of all("line")){
        const m=line.getScreenCTM();
        const end=i=>new DOMPoint(val(line,"x"+i),val(line,"y"+i)).matrixTransform(m);
        const a=end(1),b=end(2),dx=b.x-a.x,dy=b.y-a.y;
        // Inspect the core of the typeset letter, leaving the invisible
        // space for the ascender/descender out of the collision test.
        for(const {box,name} of labels){
          const x=(box.left+box.right)/2,y=(box.top+box.bottom)/2;
          const w=box.width*.47,h=box.height*.34;
          if(Math.abs(a.x+b.x-2*x)>2*w+Math.abs(dx)||Math.abs(a.y+b.y-2*y)>2*h+Math.abs(dy))continue;
          check(Math.abs((x-a.x)*dy-(y-a.y)*dx)>w*Math.abs(dy)+h*Math.abs(dx),"stroke through "+name);
        }
      }
    }
    // A bridge connects two panels. No stroke should pass through the
    // printed value, the horizontal axis name, or a value at a contact.
    for(const join of all("[data-join]")){
      const m=join.getScreenCTM();
      for(const part of join.getAttribute("d").split("M").slice(1)){
        const [x,y,end]=part.trim().split(/\s+H?/).map(Number);
        const a=new DOMPoint(x,y).matrixTransform(m),b=new DOMPoint(end,y).matrixTransform(m);
        check(Number.isFinite(b.x),"join extent");
        for(const {name,box:p} of labels)
          check(a.y<=p.top+.5||a.y>=p.bottom-.5||b.x<=p.left||a.x>=p.right,"line through "+name);
      }
    }
  }
  const given=svg.querySelector("[data-given]");
  function change(t){
    const disk=required("[data-unit]"),r=val(disk,"r"),cx=val(disk,"cx"),cy=val(disk,"cy");
    const p=required("[data-p]"),x=(val(p,"cx")-cx)/r,y=(cy-val(p,"cy"))/r;
    const [a,b]=task.point?task.point.slice(0,2).map(v=>v/task.point[2]):
      [Math.cos,Math.sin].map(f=>f((task.source??task.reference)*Math.PI/180));
    compare(x,a);compare(y,b);
    const op=task.kind==="pair"?"horizontal":task.via??task.kind;
    const rules={
      vertical:[-x,y,"-x","y"],horizontal:[x,-y,"x","-y"],quarter:[-y,x,"-y","x"],
      half:[-x,-y,"-x","-y"],cycle:[x,y,"x","y"],complement:[y,x,"y","x"]
    };
    const [u,v,...words]=rules[op];
    const part=Math.min(1,t/.66);
    const turn={quarter:Math.PI/2,half:Math.PI,cycle:Math.PI*2}[op];
    const point=(e,i,j)=>{compare(val(e,"cx"),cx+r*i);compare(val(e,"cy"),cy-r*j)};
    if(turn){
      const rotor=required("[data-rotor]"),A=Math.atan2(y,x)+turn*part;
      compare(val(rotor,"x1"),cx);compare(val(rotor,"y1"),cy);
      compare(val(rotor,"x2"),cx+r*Math.cos(A));
      compare(val(rotor,"y2"),cy-r*Math.sin(A));
      const track=required("[data-trace]");
      const length=track.getTotalLength(),distance=r*(op==="cycle"?.73:1);
      check(Math.abs(length-distance*turn*part)<.24,"wrong sweep");
      const q=track.getPointAtLength(length).matrixTransform(track.transform.baseVal.getItem(0).matrix);
      check(Math.hypot(q.x-cx-distance*Math.cos(A),q.y-cy+distance*Math.sin(A))<.07,"trace does not follow the rotating point");
    }else{
      const axis=required("[data-mirror]"),line=required("[data-normal]");
      const dx=val(axis,"x2")-val(axis,"x1"),dy=val(axis,"y2")-val(axis,"y1");
      compare(dx*(u-x)-dy*(v-y),0);
      compare((cx-val(axis,"x1"))*dy-(cy-val(axis,"y1"))*dx,0);
      compare(val(line,"x1"),cx+r*x);compare(val(line,"y1"),cy-r*y);
      compare(val(line,"x2"),cx+r*(x+(u-x)*part));
      compare(val(line,"y2"),cy-r*(y+(v-y)*part));
      if(part>=.5)point(required("[data-foot]"),(x+u)/2,(y+v)/2);
      else compare(all("[data-foot]").length,0);
    }
    if(part===1&&op!=="cycle")point(required("[data-q]"),u,v);
    else compare(all("[data-q]").length,0);
    const groups=all("[data-row]");
    compare(groups.length,t===1?2:1);
    const cols=group=>[...group.querySelectorAll("[data-tex]")].slice(-2);
    const letters=group=>cols(group).map(el=>el.dataset.tex);
    check(letters(groups[0]).join()==="x,y","source labels");
    const X=(group,i)=>{
      const box=cols(group)[i].closest("foreignObject");
      return val(box,"x")+val(box,"width")/2;
    };
    const links=all("[data-transfer]");
    compare(links.length,2);
    for(const [i,link] of links.entries()){
      const j=words[i].endsWith("x")?0:1;
      const line=link.querySelector("[data-vector]");
      check(link.dataset.transfer===words[i],"wrong target");
      compare(val(line,"x1"),X(groups[0],j));
      const f=Math.min(1,Math.max(0,(t-.43-.14*i)/.43));
      compare(val(line,"x2"),X(groups[0],j)*(1-f)+X(groups[0],i)*f);
      if(t===1){
        check(letters(groups[1])[i]===words[i],"reflected coordinate");
        compare(val(line,"x2"),X(groups[1],i));
        const color=(group,k)=>getComputedStyle(cols(group)[k]).color;
        check(color(groups[1],i)===color(groups[0],j)&&color(groups[0],0)!==color(groups[0],1),"changed coordinate colors");
      }
    }
  }
  function unit(t){
    const mag=(line,d)=>val(line,d+2)-val(line,d+1);
    const xy=(node,x,y)=>{
      compare(val(node,"cx"),x);compare(val(node,"cy"),y);
    };
    const angle=d=>d*Math.PI/180;
    const ratio=(u,v)=>Math.min(1,Math.max(0,(t-u)/(v-u)));
    const ray=(node,a,d)=>{
      compare(mag(node,"x"),d*Math.cos(a));
      compare(mag(node,"y"),-d*Math.sin(a));
    };
    if(task.kind==="special"&&task.degrees%90!==0){
      const d=task.degrees;
      const x=required("[data-x]"),y=required("[data-y]"),hyp=required("[data-hyp]");
      const k=ratio(.31,.89),start=d===45?Math.SQRT2:2;
      const r=84*(start*(1-k)+k);
      compare(mag(x,"y"),0);compare(mag(y,"x"),0);
      compare(val(x,"x2"),val(y,"x1"));compare(val(x,"y2"),val(y,"y1"));
      compare(mag(x,"x"),r*Math.cos(angle(d)));
      compare(mag(y,"y"),-r*Math.sin(angle(d)));
      ray(hyp,angle(d),r);
      // A moving name can meet the target arc even when no two labels overlap.
      const at=required("[data-vertex-label] foreignObject");
      const px=val(at,"x")+val(at,"width")/2,py=val(at,"y")+val(at,"height")/2;
      const ox=val(hyp,"x1"),oy=val(hyp,"y1");
      check(Math.hypot(px-ox-9,oy-py-10)>84,"point name across unit arc");
      const outline=required("[data-whole]");
      const perimeter=84*(d===45?2+Math.SQRT2:6);
      check(Math.abs(outline.getTotalLength()-perimeter)<.02,"triangle perimeter");
      return;
    }
    const disk=required("[data-unit]"),r=val(disk,"r"),cx=val(disk,"cx"),cy=val(disk,"cy");
    const pole=task.kind==="poles";
    if(pole){
      const list=all("[data-pole]");
      compare(list.length,2);
      const paths=task.symmetric?[-90,90]:[90,270];
      for(const [i,d] of paths.entries()){
        const g=list[i];
        compare(val(g,"data-pole"),d);
        const a=angle(d)*(d===90?ratio(0,.42):ratio(.4,.93));
        ray(g.querySelector("line"),a,r);
        xy(g.querySelector("circle"),cx+r*Math.cos(a),cy-r*Math.sin(a));
      }
      return;
    }
    const given=task.kind==="given",signs=task.kind==="signs";
    const a=signs?(task.quadrant-1+.16+.55*t)*Math.PI/2:given?0:angle(task.degrees)*ratio(0,.76);
    const x=given?task.point[0]/task.point[2]:Math.cos(a);
    const y=given?task.point[1]/task.point[2]:Math.sin(a);
    xy(required("[data-p]"),cx+x*r,cy-y*r);
    compare(x*x+y*y,1);
    if(task.kind==="special"&&task.degrees!==0){
      const track=required("[data-turn]");
      check(Math.abs(track.getTotalLength()-36*Math.abs(a))<.25,"unit circle turn length");
      if(Math.abs(a)>Math.PI/4+.25){
        const arrow=required("[data-turn-direction]");
        const m=svg.getScreenCTM().inverse().multiply(arrow.getScreenCTM());
        const dx=m.e-cx,dy=m.f-cy;
        // The visible pointer is tangent, with positive angles running
        // counterclockwise. Screen y grows downward.
        check(Math.abs(Math.hypot(dx,dy)-36)<.05,"pointer off the turn");
        check(Math.abs(dx*m.a+dy*m.b)<.05,"turn direction is not tangent");
        check(Math.sign(dx*m.b-dy*m.a)===-Math.sign(a),"turn direction reversed");
      }
    }
    if(signs){
      check((x<0)===[2,3].includes(task.quadrant)&&(y<0)===(task.quadrant>=3),"point outside quadrant");
      check(!all("circle[fill=white]").some(n=>Math.hypot(val(n,"cx")-cx-x*r,val(n,"cy")-cy+y*r)<10),"endpoint collision");
    }
    const X=required("[data-x]"),k=given?1-ratio(.1,.84):0;
    compare(mag(X,"x"),r*x*(task.degrees===0?ratio(.1,.83):1));
    compare(mag(X,"y"),0);
    compare(val(X,"y1"),cy-y*r*k);
    compare(val(X,"x1"),cx);
    if(task.ask!=="cos"){
      const Y=required("[data-y]");
      compare(mag(Y,"x"),0);compare(mag(Y,"y"),-r*y);
      compare(val(Y,"x1"),cx+x*r*k);compare(val(Y,"y1"),cy);
    }
  }
  function angle(t){
    const disk=required("[data-disk]"),x=val(disk,"cx"),y=val(disk,"cy"),r=val(disk,"r");
    const tau=2*Math.PI;
    const length=(path,expected)=>{
      // SVG arc lengths use browser-specific approximations.
      const measured=path.getTotalLength();
      check(Math.abs(measured-expected)<.04+.00045*expected,"length "+measured+" vs "+expected);
    };
    const at=(point,a,d)=>[x+d*Math.cos(a)-point[0],y-d*Math.sin(a)-point[1]];
    const center=(node,a,d)=>{
      const [dx,dy]=at([val(node,"cx"),val(node,"cy")],a,d);
      compare(dx,0);compare(dy,0);
    };
    const ray=(node,a,d)=>{
      compare(val(node,"x1"),x);compare(val(node,"y1"),y);
      const [dx,dy]=at([val(node,"x2"),val(node,"y2")],a,d);
      compare(dx,0);compare(dy,0);
    };
    if(task.kind==="rolling"){
      compare(r,task.growing?44*(1+t):88);
      ray(required("[data-radius]"),0,r);
      const rolled=required("[data-rolled]");
      length(rolled,r);
      const begin=rolled.getPointAtLength(0),end=rolled.getPointAtLength(rolled.getTotalLength());
      const tip=required("[data-end]");
      check(Math.hypot(begin.x-(x+r),begin.y-y)<.04,"unattached end");
      check(Math.hypot(end.x-val(tip,"cx"),end.y-val(tip,"cy"))<.04,"moving end");
      if(task.growing||t===1)center(tip,1,r);
      return;
    }
    const measures=all("[data-share]");
    const shares=f=>{
      for(const g of measures){
        const bar=g.querySelector("line"),ref=g.querySelector("path");
        compare(val(bar,"x2")-val(bar,"x1"),ref.getTotalLength()*f);
        const tex=g.querySelector("[data-tex]").dataset.tex;
        check(tex===g.dataset.share&&!tex.includes("\\\\"),"unit "+tex);
      }
    };
    const a=task.given==="unit"?1:task.given==="arc"?Math.PI*task.arcPi/task.radius:task.degrees*Math.PI/180;
    if(task.kind==="turn"){
      const wrap=task.ask==="wrap"||task.ask.endsWith("-range");
      const hands=all("[data-turn]");
      compare(measures.length,wrap?0:2);
      compare(hands.length,wrap?2:1);
      for(const [i,hand] of hands.entries()){
        const theta=t*(i?(a%tau+tau)%tau:a);
        const paths=[...hand.querySelectorAll("path")],base=i?r-19:r;
        const second=theta>tau,d=second?base+9:base;
        compare(paths.length,second?2:1);
        center(hand.querySelector("circle"),theta,d);
        ray(hand.querySelector("line"),theta,d);
        length(paths[0],Math.min(tau,Math.abs(theta))*base);
        if(second)length(paths[1],(theta-tau)*d);
      }
      if(!wrap)shares(t*a/tau);
      return;
    }
    const size=task.ask!=="arc",arc=task.ask!=="area";
    compare(measures.length,Number(size)+Number(arc));
    const theta=t*a;
    ray(required("[data-spoke]"),theta,r);
    length(required("[data-arc]"),r*theta);
    shares(theta/tau);
    compare(all("[data-wedge]").length,size?1:0);
    if(size){
      const region=required("[data-wedge]");
      for(let i=1;i<36;i+=2){
        const q=i*Math.PI/18;
        if(Math.abs(q-theta)<.015)continue;
        const p=new DOMPoint(x+.73*r*Math.cos(q),y-.73*r*Math.sin(q));
        check(region.isPointInFill(p)===(q<theta),"sector fill at "+i);
      }
    }
  }
  function tangent(time){
    const {p,q,c}=task,t=val(svg,"data-contact"),height=2*p*t-t*t+c;
    compare(val(svg,"data-height"),height);
    check(t>=lastT-1e-8,"backwards");
    lastT=t;
    const gap=p*p+c-q;
    const roots=gap<0?[]:gap===0?[p]:[p-Math.sqrt(gap),p+Math.sqrt(gap)];
    const saved=roots.filter(v=>v<=t+1e-9);
    const nodes=all("[data-solution]");
    compare(val(svg,"data-solutions"),roots.length);
    compare(attr("[data-level]","data-level"),q);
    compare(nodes.length,saved.length);
    for(const [i,sol] of nodes.entries()){
      compare(val(sol,"data-solution"),saved[i]);
      const [left,right]=sol.querySelectorAll("circle");
      compare(val(right,"cy"),val(given,"cy"));
      compare(val(right,"cx")-val(left,"cx"),206);
    }
    if(time<1){
      const reading=required("[data-reading]"),projection=required("[data-projection]");
      compare(val(reading,"cy"),val(projection,"cy"));
      compare(val(projection,"cx"),val(given,"cx"));
      const line=all("line[data-tangent]").at(-1);
      const y=(val(line,"y1")+val(line,"y2"))/2;
      compare(val(projection,"cy"),y);
      const [xEnd,yEnd]=required("[data-trace]").getAttribute("d").split(" ").slice(-2).map(Number);
      compare(val(reading,"cx"),xEnd);
      compare(val(reading,"cy"),yEnd);
      if(Math.abs(height-q)<1e-8)compare(val(reading,"cy"),val(given,"cy"));
    }else{
      for(const line of all("line[data-tangent]")){
        const t=val(line,"data-tangent");
        compare(2*p*t-t*t+c,roots.length?q:p*p+c);
      }
      compare(nodes.length,roots.length);
    }
  }
  function section(time){
    const {m,n,external}=task;
    const a=attr('[data-point="A"] line',"x1"),p=attr('[data-point="P"] line',"x1"),b=attr('[data-point="B"] line',"x1");
    check(a<b&&(external?(m>n?p>b:p<a):p>a&&p<b),"point order");
    const ab=external?Math.abs(m-n):m+n;
    const unit=(b-a)/ab;
    compare(Math.abs(p-a),m*unit);
    compare(Math.abs(b-p),n*unit);
    for(const [key,u,v,count,begin,finish] of [
      ["AP",a,p,m,.04,.30],["PB",p,b,n,.335,.595],["AB",a,b,ab,.63,.89]
    ]){
      const select='[data-band="'+key+'"] ',band=required(select+"[data-extent]");
      compare(attr(select+"line","x1"),u);
      compare(attr(select+"line","x2"),v);
      compare(val(band,"x1"),u);
      const distance=(val(band,"x2")-u)/(v-u);
      compare(distance,Math.min(1,Math.max(0,(time-begin)/(finish-begin))));
      const ticks=all(select+"[data-count]");
      compare(ticks.length,count-1);
      for(const [i,tick] of ticks.entries())compare(val(tick,"x1"),u+Math.sign(v-u)*(i+1)*unit);
    }
    const rule=all("[data-tex]").at(-1).dataset.tex.replace(/\\textcolor\{[^}]+\}\{([^}]+)\}/g,"$1");
    check(rule==="AB="+(!external?"AP+PB":p<a?"PB-AP":"AP-PB"),"length identity");
  }
  function region(t){
    const ox=val(svg,"data-ox"),oy=val(svg,"data-oy"),scale=val(svg,"data-unit");
    const project=(x,y)=>new DOMPoint(ox+x*scale,oy-y*scale);
    const straight=task.kind==="half-plane",h=straight?0:task.h,k=straight?task.intercept:task.k;
    const pass=(value,closed)=>value>1e-8||closed&&value>=-1e-8;
    function classify(x,y){
      if(straight)return [pass((y-task.slope*x-k)*(task.side==="above"?1:-1),task.closed)];
      return [pass(((x-h)**2+(y-k)**2-4)*(task.outside?1:-1),task.closed),
        pass((x-h)*(task.side==="left"?-1:1),task.cutClosed)];
    }
    const point=required("[data-test-point]");
    const x=(val(point,"cx")-ox)/scale,y=(oy-val(point,"cy"))/scale;
    const answers=all("[data-condition]");
    const expected=classify(x,y);
    compare(answers.length,expected.length);
    answers.forEach((a,i)=>{
      const actual=a.dataset.pass==="true";
      check(actual===expected[i],"wrong truth value for "+[x,y,i]);
      const glyph=a.querySelectorAll("[data-tex]");
      check(glyph[0].dataset.tex===a.dataset.condition,"missing condition");
      check(glyph[1].dataset.tex===(actual?"\\checkmark":"\\times"),"wrong glyph");
    });
    const closed=(s,v)=>check(required(s).hasAttribute("stroke-dasharray")!==v,"boundary "+s);
    if(straight){
      closed("[data-edge]",task.closed);
      compare(x,0);
      if(t>.4&&t<.6)compare(y,k);
      if(t===1)compare(y,k+(task.side==="above"?1:-1));
    }else{
      closed("[data-arc]",task.closed);
      closed("[data-cut]",task.cutClosed);
      compare(all("[data-cut]").length,task.outside?2:1);
      const tips=all("[data-tip]");
      compare(tips.length,2);
      tips.forEach((dot,i)=>{
        const pt=project(h,k+(i?2:-2));
        compare(val(dot,"cx"),pt.x);compare(val(dot,"cy"),pt.y);
        check((dot.getAttribute("fill")!=="white")===(task.closed&&task.cutClosed),"endpoints are the intersection");
      });
      if(t<.38)compare(Math.hypot(x-h,y-k),task.outside?2.6:1);
      else compare(x,h);
      if(t===1)compare(y,k+2);
    }
    if(!rows.length||t===1){
      // Ask the browser whether each point is inside the actual SVG fill.
      // Stay off its edges, whose inclusion is encoded in strokes and dots.
      const paint=required("[data-region-fill]");
      for(let i=-7;i<8;i++)for(let j=-5;j<6;j++){
        const u=h+i/2+.08,v=k+j/2-.09;
        if(!straight&&Math.abs(Math.hypot(u-h,v-k)-2)<.04)continue;
        const painted=paint.isPointInFill(project(u,v));
        check(painted===classify(u,v).every(Boolean),"wrong side at "+[u,v]);
      }
    }
  }
  function locus(t){
    const ox=val(svg,"data-ox"),oy=val(svg,"data-oy"),s=val(svg,"data-unit");
    const read=(e,h="cx",k="cy")=>[(val(e,h)-ox)/s,(oy-val(e,k))/s];
    const mark=name=>read(required('[data-locus="'+name+'"]'));
    const same=([x,y],[u,v])=>{compare(x,u);compare(y,v);};
    const length=([x,y],[u,v])=>Math.hypot(x-u,y-v);
    // Inspect letters and the space kept clear behind them. A rotating
    // connector can cross a name even when all the endpoints are separated.
    const midpoint=task.kind==="middle";
    for(const letter of midpoint?["O","P","Q"]:["A","B","P"]){
      const group=required('[data-name="'+letter+'"]');
      check(group.querySelector("[data-tex]")?.dataset.tex===letter,"missing point name "+letter);
      const mask=required('[data-name="'+letter+'"] ellipse');
      const at=read(mask),rx=val(mask,"rx"),ry=val(mask,"ry");
      for(const dot of all("circle:not([data-locus-circle])")){
        check(length(at,read(dot))*s>Math.max(rx,ry)+val(dot,"r"),"masked point near "+letter);
      }
      if(!midpoint)continue;
      for(const line of all("[data-map],[data-common-midpoint]")){
        const [x,y]=read(line,"x1","y1"),[a,b]=read(line,"x2","y2"),dx=a-x,dy=b-y;
        const k=Math.min(1,Math.max(0,((at[0]-x)*dx+(at[1]-y)*dy)/(dx*dx+dy*dy)));
        const gap=length(at,[x+dx*k,y+dy*k])*s;
        check(gap>Math.max(rx,ry)+val(line,"stroke-width")/2,"stroke through "+letter);
      }
    }
    if(midpoint){
      const {lo,hi,slope,intercept,exclude}=task;
      const x=exclude==="right"?hi-t*(hi-lo):lo+t*(hi-lo),y=slope*x+intercept;
      for(const [name,k] of [["P",.5],["Q",1]]){
        const path=required('[data-map="'+name+'"]');
        for(const [i,v] of [lo,hi].entries()){
          const endpoint=required('[data-end="'+name+i+'"]');
          const e=[v*k,(slope*v+intercept)*k];
          same(read(endpoint),e);
          same(read(path,"x"+(i+1),"y"+(i+1)),e);
          check((endpoint.getAttribute("fill")==="white")===(exclude===(i?"right":"left")),"wrong endpoint");
        }
        if(exclude&&t===0)check(!svg.querySelector('[data-locus="'+name+'"]'),"excluded endpoint attained");
        else same(mark(name),[x*k,y*k]);
      }
      if(t||!exclude){
        const line=required("[data-common-midpoint]");
        same(read(line,"x1","y1"),[0,0]);same(read(line,"x2","y2"),mark("Q"));
        compare(length([0,0],mark("P")),length(mark("P"),mark("Q")));
      }
      return;
    }
    const {a,b,axis,ratio}=task;
    const point=v=>axis==="x"?[v,0]:[0,v];
    const p=mark("P"),A=mark("A"),B=mark("B");
    same(A,point(a));same(B,point(b));
    compare(length(p,A),ratio*length(p,B));
    const barScale=val(svg,"data-length-scale");
    for(const name of ["A","B"]){
      const side=required('[data-segment="'+name+'"]');
      same(read(side,"x1","y1"),mark(name));same(read(side,"x2","y2"),p);
      const bar=required('[data-length="'+name+'"]');
      compare(val(bar,"x2")-val(bar,"x1"),barScale*length(mark(name),p)*s);
    }
    const copies=all("[data-copy]");
    compare(copies.length,ratio-1);
    copies.forEach((line,j)=>compare(val(line,"x1"),72+barScale*length(p,B)*s*(j+1)));
    if(ratio===1){
      const i=axis==="x"?0:1;
      compare(p[i],(a+b)/2);compare(p[1-i],.74*Math.abs(a-b)*(2*t-1));
      const line=required("[data-locus-line]");
      for(const k of [1,2])compare(read(line,"x"+k,"y"+k)[i],p[i]);
    }else{
      const ring=required("[data-locus-circle]");
      const h=(ratio**2*b-a)/(ratio**2-1),r=ratio*Math.abs(a-b)/(ratio**2-1);
      same(read(ring),point(h));compare(val(ring,"r"),r*s);
      const theta=Math.PI/3+2*Math.PI*t,[u,v]=point(h);
      same(p,[u+r*Math.cos(theta),v+r*Math.sin(theta)]);
    }
  }
  function chord(t){
    const ox=val(svg,"data-ox"),oy=val(svg,"data-oy"),s=val(svg,"data-unit");
    const read=(e,h="cx",k="cy")=>[(val(e,h)-ox)/s,(oy-val(e,k))/s];
    const sides=[task.first,task.second];
    function difference([x,y]){
      const values=sides.map(({at:[u,v],square})=>(x-u)**2+(y-v)**2-square);
      compare(values[0],values[1]);
      return values[0];
    }
    sides.forEach(({at:[u,v],square},i)=>{
      const e=required('[data-condition="'+i+'"]');
      const [x,y]=read(e);
      compare(u,x);compare(v,y);compare(Math.sqrt(square),val(e,"r")/s);
    });
    const axis=required("[data-line]");
    difference(read(axis,"x1","y1"));difference(read(axis,"x2","y2"));
    const candidates=all("[data-candidate]");
    const offsets=candidates.map(e=>difference(read(e)));
    if(offsets.length===2)compare(offsets[0],offsets[1]);
    const names=all("[data-tex]").map(e=>e.dataset.tex);
    const test=offsets[0];
    if(task.intro){
      const relation=t===1?"F=G=0":"F=G<0";
      check(names.includes(relation)&&test<1e-8,"mistimed equality");
    }
    if(t===1){
      const hit=Math.abs(test)<1e-7;
      const both=hit&&offsets.length===2;
      check(names.includes("T")===(hit&&!both),"wrong single contact");
      for(const name of ["P","Q"])check(names.includes(name)===both,"wrong pair");
      const line=svg.querySelector("[data-common-chord]");
      check(Boolean(line)===both,"wrong chord");
      if(both){
        for(const k of [1,2]){
          const p=read(line,"x"+k,"y"+k);
          compare(difference(p),0);
          const q=read(candidates[k-1]);compare(q[0],p[0]);compare(q[1],p[1]);
        }
      }
    }else{
      check(!svg.querySelector("[data-common-chord]"),"premature chord");
    }
  }
  function circles(t){
    const [primary,secondary]=all("[data-round]");
    const [p,q]=all("[data-arm]");
    const x=val(primary,"cx"),y=val(primary,"cy");
    const u=val(secondary,"cx"),v=val(secondary,"cy");
    const r=val(primary,"r"),s=val(secondary,"r");
    const scale=r/task.r;
    const moving=task.intro;
    const expand=moving&&task.r===task.s;
    const d=task.b-task.a+(moving&&!expand?1-t:0);
    compare(x+d*scale,u);compare(y,v);
    compare(s,(expand?1+2*t:task.s)*scale);
    const pk=(e,k)=>[val(e,"x"+k),val(e,"y"+k)];
    for(const [i,j,c,e,a] of [[x,y,r,p,primary],[u,v,s,q,secondary]]){
      const [a1,a2]=pk(e,1),[b1,b2]=pk(e,2);
      compare(i,a1);compare(j,a2);
      compare(Math.hypot(b1-i,b2-j),c);
      check(val(a,"r")>0,"missing radius");
    }
    const picture=required('[data-tex^="d"]');
    if(t===1||!moving)check(picture.dataset.tex==="d="+d,"wrong d");
    if(t===1||moving){
      const [ax,ay]=pk(p,2),[bx,by]=pk(q,2);
      compare(Math.hypot(bx-ax,by-ay),Math.max(0,u-x-r-s,Math.abs(r-s)-(u-x)));
      const lower=svg.querySelector("[data-mirror]");
      const two=x+d*scale<x+r+s-1e-6&&d*scale>Math.abs(r-s)+1e-6;
      if(two)check(lower,"second intersection");
      if(lower){
        compare(val(lower,"cx"),ax);
        compare(val(lower,"cy")+ay,2*y);
        compare(Math.hypot(val(lower,"cx")-x,val(lower,"cy")-y),r);
        compare(Math.hypot(val(lower,"cx")-u,val(lower,"cy")-v),s);
      }
      if(t===1){
        const names=all("[data-tex]").map(e=>e.dataset.tex);
        check(d?names.includes("A")&&names.includes("B"):names.includes("C"),"wrong center names");
        for(const k of ["P","Q"])check(names.includes(k)===two,"wrong intersections");
        check(names.includes("T")===(d!==0&&(d===task.r+task.s||d===Math.abs(task.r-task.s))),"wrong contact");
      }
    }
  }
  function pivot(t){
    const r=attr("[data-pivot-circle]","r");
    const x=attr("[data-pivot-circle]","cx"),y=attr("[data-pivot-circle]","cy");
    const u=attr("[data-pivot]","cx")-x,v=attr("[data-pivot]","cy")-y;
    compare(u/r,(task.point[0]-task.center[0])/task.radius);
    compare(v/r,(task.center[1]-task.point[1])/task.radius);
    const length=Math.hypot(u,v);
    const ext=length>r+.001;
    const normals=all("[data-pivot-normal]");
    check(normals.length===(ext?2:1),"number of lines");
    for(const [i,e] of normals.entries()){
      const h=val(e,"x2")-x,k=val(e,"y2")-y;
      compare(val(e,"x1"),x);compare(val(e,"y1"),y);
      const from=ext?Math.asin(.42*r/length):0;
      const angle=from+(ext?Math.asin(r/length)-from:Math.PI/2)*t;
      compare(Math.hypot(h,k),Math.sin(angle)*length);
      const line=all("[data-pivot-line]")[i];
      const a=val(line,"x1")-x,b=val(line,"y1")-y;
      const dx=val(line,"x2")-x-a,dy=val(line,"y2")-y-b;
      const norm=Math.hypot(dx,dy);
      compare((h*dx+k*dy)/norm,0);
      const onLine=(q,s)=>compare(((q-a)*dy-(s-b)*dx)/norm,0);
      onLine(u,v);onLine(h,k);
      if(!ext&&t<1){
        const m=attr("[data-second]","cx")-x,n=attr("[data-second]","cy")-y;
        onLine(m,n);compare(Math.hypot(m,n),r);
        compare(m+u,2*h);compare(n+v,2*k);
      }
      if(t===1)compare(Math.hypot(h,k),r);
    }
    const names=all("foreignObject [data-tex]").map(e=>e.dataset.tex);
    for(const name of ["C",ext?"P":"T"])check(names.includes(name),"missing "+name);
    for(const name of ["A","B"])check(names.includes(name)===(ext&&t===1),"early or missing "+name);
  }
  function contact(t){
    const r=attr("[data-circle]","r"),x=attr("[data-circle]","cx"),y=attr("[data-circle]","cy");
    const vec=(sel,i=2)=>[attr(sel,"x"+i)-x,attr(sel,"y"+i)-y];
    const [h,k]=vec("[data-perpendicular]");
    const [u,v]=task.center,{a,b,c}=task.line;
    const residual=a*u+b*v+c;
    const scale=a*a+b*b;
    compare(h/r,-residual*a/(scale*task.radius));
    compare(k/r,residual*b/(scale*task.radius));
    for(const i of [1,2]){
      const [X,Y]=vec("[data-line]",i);
      compare(a*(X-h),b*(Y-k));
    }
    compare(Math.hypot(...vec("[data-perpendicular]",1)),0);
    const distance=Math.hypot(h,k)/r;
    const [A,B]=["a","b"].map(side=>{
      const selector="[data-radius="+side+"]";
      compare(Math.hypot(...vec(selector,1)),0);
      const [X,Y]=vec(selector);
      compare(Math.hypot(X,Y),r);
      if(t===1)compare(Math.hypot((X-h)*a-(Y-k)*b)/Math.sqrt(scale),Math.max(0,distance-1)*r);
      return [X,Y];
    });
    compare(a*(A[0]-B[0]),b*(A[1]-B[1]));
    compare(b*(A[0]+B[0]),-a*(A[1]+B[1]));
    if(t===1){
      const names=all("foreignObject [data-tex]").map(n=>n.dataset.tex);
      const two=distance<1-1e-6;
      check(names.includes("C")&&names.includes("r"),"missing C or r");
      check(names.includes("P")===two&&names.includes("Q")===two,"wrong number of intersections");
      check(names.includes("H")===(distance>1e-6),"duplicate or missing foot");
      compare(Math.hypot(A[0]-B[0],A[1]-B[1]),2*r*Math.sqrt(Math.max(0,1-distance*distance)));
    }
  }
  function crossing(time){
    const ox=val(svg,"data-ox"),oy=val(svg,"data-oy"),s=val(svg,"data-unit");
    const pair=(sel,i)=>[(attr(sel,"x"+i)-ox)/s,(oy-attr(sel,"y"+i))/s];
    const axes=all("foreignObject [data-tex]").map(n=>n.dataset.tex);
    check(axes[0]==="x"&&axes[1]==="y","missing axes");
    const onLine=([x,y],[m,n])=>compare(y,m*x+n);
    if(task.first){
      for(const i of [1,2]){
        onLine(pair("[data-first]",i),task.first);
        onLine(pair("[data-second]",i),task.second);
      }
      const a=pair("[data-gap]",1),b=pair("[data-gap]",2);
      onLine(a,task.first);onLine(b,task.second);compare(a[0],b[0]);
      const parallel=task.first[0]===task.second[0];
      const gap=Math.abs(a[1]-b[1]);
      compare(gap,parallel?Math.abs(task.first[1]-task.second[1]):Math.abs(task.first[0]-task.second[0])*1.6*(1-time));
      if(time===1)check(axes.includes("P")===!parallel,"point at nonintersection");
    }else{
      const [x,y]=task.center??[0,0];
      compare(attr("[data-locus]","cx"),ox+s*x);compare(attr("[data-locus]","cy"),oy-s*y);
      compare(attr("[data-locus]","r"),s*Math.sqrt(task.square));
      const onGiven=pt=>task.method==="fixed"?compare(pt[task.axis==="x"?0:1],task.at):onLine(pt,task.line);
      const [a,b]=[1,2].map(i=>pair("[data-span]",i));
      for(const i of [1,2]){
        onGiven(pair("[data-given]",i));
        const point=pair("[data-span]",i);
        onGiven(point);
        const q=(point[0]-x)**2+(point[1]-y)**2;
        if(time===1||task.method==="oblique"&&i===1)compare(q,task.square);
        else check(q<=task.square+.0001,"the highlighted part left the circle");
      }
      const j=task.axis==="x"?1:0;
      if(task.method==="fixed"){
        compare(a[j]+b[j],2*task.center[j]);
        compare(b[j]-a[j],2*Math.sqrt(task.square-(task.at-task.center[1-j])**2)*time);
      }
      if(time===1){
        check(a[j]<b[j]&&axes.slice(2).join("")==="PQC","ordered intersections");
        const at=([x,y])=>[ox+s*x,oy-s*y];
        const points=[at(a),at(b),at([x,y])];
        all("foreignObject").slice(2).forEach((label,i)=>{
          const cx=val(label,"x")+val(label,"width")/2;
          const cy=val(label,"y")+val(label,"height")/2;
          const distances=points.map(([x,y])=>Math.hypot(x-cx,y-cy));
          check(distances.every((d,k)=>k===i||d>distances[i]+4),"ambiguous label "+axes[i+2]);
        });
      }
    }
  }
  function parabolaMotion(t){
    const point=(selector,x,y)=>{
      compare(attr(selector,"cx"),x);compare(attr(selector,"cy"),y);
    };
    function graph(selector,h,k,a,X,Y){
      const p=required(selector),len=p.getTotalLength();
      for(const i of [0,.21,.5,.74,1]){
        const q=p.getPointAtLength(i*len),x=X(q.x),y=Y(q.y);
        check(Math.abs(y-(a*(x-h)**2+k))<.003,"drawn curve and equation disagree");
      }
    }
    if("a" in task){
      const wide=task.mode==="width";
      const u=wide?Math.min(2*t,1):t;
      graph("[data-tight]",0,0,task.a,x=>(x-180)/60,y=>(40-y)/30);
      for(const q of wide?[1]:[-1,1])point('[data-tight-dot="'+q+'"]',180+60*q*u,40-30*task.a*u*u);
      if(wide){
        const v=u+Math.max(0,t-.59)/.41;
        point("[data-wide-dot]",180+60*v,40+30*v*v);
        graph("[data-wide]",0,0,-1,x=>(x-180)/60,y=>(40-y)/30);
        if(t===1)compare(attr("[data-wide-dot]","cy"),attr("[data-tight-dot]","cy"));
      }
    }else{
      const curve=task.mode==="shift";
      const h=task.h*(curve?t:Math.min(1,2*t)),k=task.k*(curve?t:Math.max(0,2*t-1));
      point("[data-sample]",(curve?263:222)+43*(task.x+h),111-37*(task.x**2+k));
      if(curve){
        point("[data-vertex]",263+43*h,111-37*k);
        graph("[data-curve]",h,k,1,x=>(x-263)/43,y=>(111-y)/37);
      }
    }
  }
  function quadraticTrace(t){
    const {a,h,k,mode}=task,f=x=>a*(x-h)**2+k;
    const restricted=mode==="interval",below=a>0;
    const x0=restricted?50:h<0?290:65,y0=restricted?183:below?45:172;
    const sx=restricted?65:59,sy=restricted?29.5:32;
    const X=x=>x0+sx*x,Y=y=>y0-sy*y;
    const dot=(s,x)=>{compare(attr(s,"cx"),X(x));compare(attr(s,"cy"),Y(f(x)));};
    const curve=required("[data-arc]"),len=curve.getTotalLength();
    if(len>0)for(let i=0;i<=6;i++){
      const q=curve.getPointAtLength(i*len/6);
      check(Math.abs((y0-q.y)/sy-f((q.x-x0)/sx))<.003,"quadratic arc does not follow the equation");
    }
    if(restricted){
      const {left,right}=task,u=left+(right-left)*t;
      const candidates=[left,h,right].filter(x=>left<=x&&x<=u);
      compare(attr("[data-domain]","x1"),X(left));
      compare(attr("[data-domain]","x2"),X(right));
      dot("[data-cursor]",u);
      for(const x of candidates)dot('[data-candidate="'+x+'"]',x);
      const levels=[...new Set(candidates.map(f))];
      check(all("[data-candidate]").length===candidates.length,"unavailable point used");
      check(levels.length===all("[data-level]").length,"repeated level");
      for(const y of levels)check(required('[data-level="'+y+'"] [data-tex]').dataset.tex===String(y),"height label");
    }else{
      dot("[data-vertex]",h);
      const u=Math.min(1,t/.63);
      for(const i of [-1,1])dot('[data-mirror="'+i+'"]',h+u*i);
      compare(attr("[data-height]","y1"),Y(f(h-u)));
      compare(attr("[data-height]","y2"),Y(f(h+u)));
      if(mode==="bound"){
        compare(attr("[data-output]","y1"),Y(k));
        const tip=f(h+u)+Math.max(0,(t-.67)/.33)*((below?1:-1)-f(h+u));
        compare(attr("[data-output]","y2"),Y(tip));
        check(tip<=(below?1:k)&&tip>=(below?k:-1),"wrong side of vertex");
      }
    }
  }
  function quadraticRegion(t){
    const {a,h,k,mode}=task,f=x=>a*(x-h)**2+k;
    const d=-k/a,span=d>0?3.14:d===0?2.56:2.14;
    const X=x=>(d>0?171:d===0?200:168)+(d<0?62:46)*(x-h);
    const axis=d>0?(a>0?114:100):a>0?168:46;
    const Y=y=>axis-(d>0?14:d===0?20:27)*y;
    const xs=d<0?[]:d===0?[h]:[h-Math.sqrt(d),h+Math.sqrt(d)];
    const u=h+2*span*(t-.5);
    const roots=all("[data-root]");
    check(roots.length===xs.length,"wrong number of crossings");
    roots.forEach((p,i)=>{
      const q=p.querySelector("circle");
      compare(val(q,"cx"),X(xs[i]));compare(val(q,"cy"),axis);
      check((q.getAttribute("fill")!=="#fff")===(mode==="le"||mode==="zeros"),"open/closed boundary");
      check(p.querySelector("[data-tex]").dataset.tex===String(xs[i]),"root label");
      check(val(p,"opacity")===(xs[i]<=u?1:0),"boundary appeared out of order");
    });
    if(t<1){
      compare(attr("[data-vertical]","x1"),X(u));
      compare(attr("[data-vertical]","y2"),Y(f(u)));
    }
    const cuts=[h-span,...xs,h+span];
    let found=0;
    for(let i=1;i<cuts.length;i++){
      const x=cuts[i-1],y=cuts[i],test=f((x+y)/2);
      const fits=mode==="le"?test<=0:mode==="lt"?test<0:mode==="gt"?test>0:false;
      if(!fits||u<=x)continue;
      const p=required('[data-chosen="'+(i-1)+'"] [data-projection]');
      compare(val(p,"x1"),X(x));compare(val(p,"x2"),X(Math.min(y,u)));
      compare(val(p,"y1"),axis);compare(val(p,"y2"),axis);
      found++;
    }
    check(all("[data-chosen]").length===found,"wrong interval selected");
  }
  function quadraticModel(t){
    if(task.mode==="intersect"){
      const {touch}=task;
      const X=x=>(touch?192:180)+(touch?89:62)*x,Y=y=>178-(touch?19:28)*y;
      const f=x=>touch?2*x*x+1:x*x,g=x=>touch?x*x-2*x:2-x;
      const x=touch?-1.85+3.53*t:-2.38+4.76*t;
      if(t<1){
        compare(attr("[data-gap]","x1"),X(x));
        compare(attr("[data-gap]","x2"),X(x));
        compare(attr("[data-gap]","y1"),Y(f(x)));
        compare(attr("[data-gap]","y2"),Y(g(x)));
      }
      const xs=touch?[-1]:[-2,1],points=all("[data-shared]");
      check(xs.length===points.length,"wrong crossing count");
      points.forEach((p,i)=>{
        const a=xs[i];
        compare(val(p,"cx"),X(a));compare(val(p,"cy"),Y(g(a)));compare(g(a),f(a));
        check(val(p.parentElement,"opacity")===(x>=a?1:0),"crossing shown out of order");
      });
    }else if(task.mode==="perimeter"){
      const a=attr("[data-area]","width"),b=attr("[data-area]","height");
      compare(a+b,196);
      compare(a,196*(3+(task.half-6)*t)/task.half);
      compare(a,attr("[data-width]","x2")-attr("[data-width]","x1"));
      compare(b,attr("[data-height]","x2")-attr("[data-height]","x1"));
      compare(attr("[data-height]","x1"),attr("[data-width]","x2"));
    }else{
      const time=task.mode==="height",l=time?task.end:task.half;
      const f=x=>time?-x*x+2*task.peakTime*x+task.start:x*(l-x);
      const h=time?task.peakTime:l/2,x=t*l;
      const X=x=>56+252*x/l,Y=y=>189-153*y/f(h);
      compare(attr("[data-maximum]","cx"),X(h));compare(attr("[data-maximum]","cy"),Y(f(h)));
      check(val(required("[data-maximum]").parentElement,"opacity")===(x>=h?1:0),"peak shown out of order");
      if(t<1){
        compare(attr("[data-current]","cx"),X(x));compare(attr("[data-current]","cy"),Y(f(x)));
        compare(attr("[data-altitude]","x2"),X(x));compare(attr("[data-altitude]","y2"),Y(f(x)));
      }
      all("[data-end]").forEach((p,i)=>{
        compare(val(p,"cx"),X(i*l));compare(val(p,"cy"),Y(f(i*l)));
        check((p.getAttribute("fill")==="#fff")!==time,"open vs closed endpoint");
      });
    }
  }
  function triangleFocus(t){
    const p=task.focus==="P",length=task.focus==="length";
    const progress=x=>Math.min(1,Math.max(0,x));
    const hyp=p?progress(t/.37):length?progress(t/.43):1;
    const q=progress(p?(t-.46)/.48:length?(t-.46)/.5:(t-.12)/.79);
    compare(attr("[data-hyp]","x2"),53+250*hyp);
    compare(attr("[data-hyp]","y2"),165);
    const dx=attr("[data-opposite]","x2")-213,dy=attr("[data-opposite]","y2")-45;
    compare(dx,(p?90:-160)*q);compare(dy,120*q);
    compare(Math.hypot(dx,dy)/250,(p?9:12)/15*q);
    check(length?!all("[data-angle]").length:required("[data-angle]").getAttribute("d").startsWith(p?"M80":"M276"),"wrong reference angle");
  }
  function specialRatio(t){
    const m=task.mode,square=m==="diagonal",top=m==="sixty"||m==="cosine";
    const h=square?152:125,w=square?h:h*Math.sqrt(3),l=square?96:51;
    const part=x=>Math.max(0,Math.min(1,x));
    const a=part((t-.05)/.37),b=part((t-.5)/.39);
    if(m==="sin60"||m==="cos30"){
      compare(attr("[data-angle]","data-angle"),m==="sin60"?60:30);
      compare((attr("[data-base]","x2")-l)/h,Math.sqrt(3)*a);
      compare((attr("[data-hyp]","x2")-l)/w,b);
      check(required("[data-base]").getAttribute("stroke")==="#176c82"&&required("[data-hyp]").getAttribute("stroke")==="#936114","different sides in the complement");
      return;
    }
    const leg=required("[data-leg]");
    compare(val(leg,"x1"),l+w);compare(val(leg,"y2"),184-(m==="sixty"||square?b:a)*h);
    compare(attr("[data-angle]","data-angle"),square?45:top?60:30);
    check(leg.getAttribute("stroke")==="#176c82","wrong vertical edge");
    if(m==="cosine"||square){
      const hyp=required("[data-hyp]");
      const d=Math.hypot(val(hyp,"x2")-l,val(hyp,"y2")-184);
      compare(d/h,(square?Math.sqrt(2)*a:2*b));
      check(hyp.getAttribute("stroke")==="#936114","hypotenuse must match the denominator");
    }else{
      const base=required("[data-base]");
      compare((val(base,"x2")-l)/h,(top?a:b)*Math.sqrt(3));
      check(base.getAttribute("stroke")==="#936114","changed the colour of a side with the angle");
    }
  }
  function upperCircle(t){
    const {mode}=task,ox=190,oy=188,r=143;
    if(mode==="point"||mode==="peak"){
      const x=attr("[data-tip]","cx"),y=attr("[data-tip]","cy");
      compare(Math.hypot(x-ox,y-oy),r);
      compare(attr("[data-radius]","x2"),x);compare(attr("[data-radius]","y2"),y);
      const a=Math.atan2(oy-y,x-ox);
      compare(a,Math.min(1,t/.58)*(mode==="peak"?Math.PI/2:Math.acos(-9/15)));
      return;
    }
    if(mode==="sign"){
      const sector=required("[data-quadrant]");
      check(sector.isPointInFill(new DOMPoint(ox-60,oy-60))&&!sector.isPointInFill(new DOMPoint(ox+60,oy-60)),"incorrect obtuse quadrant");
    }
    const side=mode==="abscissa",interval=side||mode==="height";
    const h=mode==="sign"?3/5:mode==="reflection"?1/2:Math.sin(40*Math.PI/180);
    const d=Math.sqrt(1-h*h),xs=[ox-r*d,ox+r*d],y=oy-r*h;
    const move=Math.min(1,t/.65);
    const points=all("[data-candidate]");
    check(points.length===2,"missing symmetric point");
    points.forEach((p,i)=>{
      compare(val(p,"cx"),xs[i]);compare(val(p,"cy"),y);
      check((p.getAttribute("fill")==="#fff")===(interval&&!i),"wrong end of domain included");
    });
    if(interval)check(Math.abs(required("[data-allowed]").getTotalLength()-r*100*Math.PI/180)<.5,"angular extent");
    compare(attr("[data-query]","x2"),side?xs[0]:xs[1]-2*r*d*move);
    compare(attr("[data-query]","y2"),side?oy-166*move:y);
    all("[data-foot]").forEach((p,i)=>{
      const k=Math.min(1,Math.max(0,(t-.65)/.31));
      compare(val(p,"x2"),ox+(xs[i]-ox)*k);
    });
  }
  function sineModel(t){
    const k=x=>Math.min(1,Math.max(0,x));
    if(task.mode==="ray"){
      const arm=required("[data-reach]"),past=required("[data-rejected]");
      const dx=val(arm,"x2")-val(arm,"x1"),dy=val(arm,"y2")-val(arm,"y1");
      compare(Math.hypot(dx,dy)/70,Math.sqrt(6));
      compare(Math.atan2(dy,dx),Math.PI*(.75-.5*k((t-.08)/.78)));
      const ax=val(arm,"x1")+70;
      compare(Math.hypot(ax-val(arm,"x1"),152-val(arm,"y1"))/70,2);
      check(val(past,"x2")<ax,"second solution on wrong side");
      if(t===1){
        compare(val(arm,"y2"),152);
        check(val(arm,"x2")>ax,"lost valid ray");
      }
      return;
    }
    if(["letters","length","choose"].includes(task.mode)){
      const exact=task.mode!=="letters",both=task.mode==="choose",h=both?118:126;
      const A=both?39:exact?56:45,C=exact?A+h*Math.sqrt(3):197,B=both?C+h/Math.sqrt(3):exact?C:314;
      check(all("[data-tex]").map(el=>el.dataset.tex).slice(3,5).join()===(exact?"2,b":"y,x"),"wrong side names");
      for(const [name,u,x] of [["a",k((t-.05)/.38),B],["b",k((t-.52)/.38),A]]){
        const e=required('[data-edge="'+name+'"]');
        compare(val(e,"x1"),x);compare(val(e,"x2"),x+(C-x)*u);
        compare(val(e,"y2"),171-h*u);
        check(e.getAttribute("stroke")===required('[data-corner="'+name.toUpperCase()+'"]').getAttribute("stroke"),"wrong angle paired");
      }
      if(both)compare(Math.hypot(C-A,h)/Math.hypot(B-C,h),Math.sqrt(3));
      else if(exact)compare(Math.hypot(B-A,h)/h,2);
      return;
    }
    const a=task.mode==="radius"?45:60;
    const s=Math.sin(a*Math.PI/180),r=attr("[data-outer]","r");
    const line=required("[data-diameter]"),chord=required("[data-chord]");
    const length=e=>Math.hypot(val(e,"x1")-val(e,"x2"),val(e,"y1")-val(e,"y2"));
    compare(length(chord),2*r*s);
    const corner=required("[data-inscribed]").getBBox();
    check(corner.x>val(chord,"x2")+2,"inscribed angle crosses diameter construction");
    compare(length(line),2*r*k((t-.12)/.43));
    if(t===1){
      for(const p of ["x","y"])compare((val(line,p+"1")+val(line,p+"2"))/2,attr("[data-outer]","c"+p));
      compare(val(chord,"x2"),val(line,"x2"));
      compare(val(chord,"y2"),attr("[data-upright]","y2"));
      compare(val(line,"y2"),attr("[data-upright]","y1"));
    }
  }
  function cosineHinge(t){
    const [b,c,goal]=({acute:[2,4,12],obtuse:[2,4,28],sign:[4,5,16],angle:[1,1,3]})[task.mode];
    const end=Math.acos((b*b+c*c-goal)/(2*b*c));
    const angle=Math.PI/2+(end-Math.PI/2)*t;
    const line=id=>required("[data-"+id+"]");
    const length=id=>Math.hypot(val(line(id),"x2")-val(line(id),"x1"),val(line(id),"y2")-val(line(id),"y1"));
    const unit=length("c")/c;
    compare(length("b")/unit,b);
    compare((length("a")/unit)**2,b*b+c*c-2*b*c*Math.cos(angle));
    for(const k of ["x","y"]){
      compare(val(line("a"),k+"1"),val(line("c"),k+"2"));
      compare(val(line("a"),k+"2"),val(line("b"),k+"2"));
      compare(val(line("c"),k+"1"),val(line("b"),k+"1"));
    }
  }
  function heights(t){
    const progress=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
    const length=(name,x,y)=>{
      const line=required("[data-"+name+"]");
      compare(val(line,"x2")-val(line,"x1"),x);
      compare(val(line,"y2")-val(line,"y1"),y);
    };
    switch(task.mode){
      case "diagonal":
        length("split",192*progress(.04,.28),0);
        length("upper",0,72*progress(.32,.56));
        length("lower",0,-96*progress(.61,.9));
        break;
      case "tower":
        length("sight",0,-160*progress(.04,.53));
        length("eye",0,24*progress(.61,.96));
        break;
      case "survey":
        length("ground",272*progress(.08,.45),0);
        length("bank",136*progress(.51,.92),-136*progress(.51,.92));
        break;
      default:{
        const outside=task.mode==="outside",scale=outside?32:44;
        const x=attr("[data-drop]","x1")-attr("[data-base]","x1");
        const y=attr("[data-drop]","y1")-attr("[data-base]","y1");
        compare(Math.hypot(x,y)/scale,4);
        compare(Math.atan2(-y,x),Math.PI*(outside?5:1)/6);
        length("base",6*scale,0);
        length("drop",0,2*scale*progress(outside?.35:.08,.87));
        if(outside)length("extension",x*progress(.03,.33),0);
      }
    }
  }
  function pyramidSection(t){
    const run=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const length=name=>{
      const el=required("[data-"+name+"]");
      return Math.hypot(val(el,"x2")-val(el,"x1"),val(el,"y2")-val(el,"y1"));
    };
    const labels=all("[data-tex]").map(n=>n.dataset.tex);
    const half=task.side/2;
    if(task.mode==="plan"){
      const unit=168/task.side;
      compare(length("center")/unit,half*run(.06,.4));
      compare(length("half")/unit,half*run(.06,.4));
      compare(length("radius")/unit,Math.hypot(half,half)*run(.51,.9));
      check(labels[6]===String(task.side),"wrong side of square");
      if(t>=.4)check(labels[7]===String(half)&&labels[8]===String(half),"two different halves");
    }else{
      // Read the scale from the rendered altitude, independently of the
      // camera. OMP and VOP must both remain right triangles as P moves.
      const unit=length("shared")/task.height,shift=half*run(.17,.86);
      check(labels[2]===String(task.height),"wrong common height");
      compare(length("start")/unit,Math.hypot(task.height,half));
      compare(length("run")/unit,Math.hypot(half,shift));
      compare(length("slope")/unit,Math.hypot(task.height,half,shift));
      if(t<=.17||t>=.86){
        const amount=tex=>{
          const match=/^(\d*)\\sqrt\{(\d+)\}$/.exec(tex);
          return match?Number(match[1]||1)*Math.sqrt(Number(match[2])):Number(tex);
        };
        // The length belongs to the whole visible base. Keep M on a
        // separate line, especially when the base is short relative to VO.
        const base=required("[data-run]");
        const boxes=all("foreignObject");
        const caption=boxes.at(-2);
        const midpoint=boxes[3];
        compare(val(caption,"x")+val(caption,"width")/2,(val(base,"x1")+val(base,"x2"))/2);
        check(labels[3]==="M"&&val(midpoint,"y")+val(midpoint,"height")<val(caption,"y"),"M beside base length");
        compare(amount(labels.at(-2)),Math.hypot(half,shift));
        compare(amount(labels.at(-1)),Math.hypot(task.height,half,shift));
      }
    }
  }
  function classGroups(t){
    const records=task.mode==="times";
    const edges=records?[5,10,15,20]:[0,10,20,30];
    const numbers=all("[data-tex]").slice(-4).map(e=>Number(e.dataset.tex));
    check(numbers.join()===edges.join(),"wrong bin limits");
    const groups=all("[data-column]");
    check(groups.length===3,"missing column");
    const expected=records?[[5,8,9],[10,10,11,14],[15,17,19]]:[[5],[15,15],[25,25,25,25,25]];
    for(const [i,col] of groups.entries()){
      const cells=[...col.querySelectorAll("[data-record]")];
      check(cells.map(el=>el.querySelector("[data-tex]").dataset.tex).join()===expected[i].join(),"wrong classification or multiplicity");
      const rect=col.querySelector("rect"),w=val(rect,"width");
      compare(val(rect,"height"),33*cells.length);
      for(const [j,c] of cells.entries()){
        const mark=c.querySelector("foreignObject"),x=val(mark,"x")+val(mark,"width")/2,y=val(mark,"y")+val(mark,"height")/2;
        check(x>val(rect,"x")&&x<val(rect,"x")+w,"crossed a class boundary");
        if(t===1){
          compare(val(c,"opacity"),1);
          compare(x,val(rect,"x")+w/2);
          compare(y,181-33*(j+.5));
        }
      }
    }
  }
  function centerValues(t){
    const mode=task.mode;
    const coords=c=>[val(c,"x")+val(c,"width")/2,val(c,"y")+val(c,"height")/2];
    const labels=all("foreignObject");
    const values=labels.map(a=>Number(a.querySelector("[data-tex]").dataset.tex));
    if(mode==="median"||mode==="mode"){
      const xs=all("[data-value]").map(el=>[Number(el.dataset.value),...coords(el.querySelector("foreignObject"))]);
      check(xs.map(x=>x[0]).join()===(mode==="mode"?"1,4,4,4,9,9":"2,1,7,3,9,8"),"lost an observation");
      if(mode==="median"&&t>=.42){
        check(xs.slice().sort((a,b)=>a[1]-b[1]).map(x=>x[0]).join()==="1,2,3,7,8,9","not in order");
        if(t===1){
          for(const [n,x] of xs)compare((x-35)/36.25,n-1);
          compare(coords(labels.at(-1))[0],(xs[2][1]+xs[3][1])/2);
          compare(values.at(-1),5);
        }
      }
      if(mode==="mode"&&t===1){
        for(const [n,x] of xs)compare(x,n===1?59:n===4?180:301);
        check(xs.filter(e=>e[1]===180).length===3,"mode count");
      }
      return;
    }
    const start=mode==="four"?[8,3,5,4]:mode==="mean"?[2,3,4,7]:[4,4,8,8,8,8,8,8];
    const cells=all("[data-unit]"),total=mode==="four"?20:mode==="mean"?16:56;
    check(cells.length===total&&values.reduce((a,b)=>a+b)===total,"total changed");
    const w=val(cells[0],"width"),h=val(cells[0],"height");
    const rows=cells.map(coords);
    for(const [i,[x,y]] of rows.entries()){
      for(let j=i+1;j<rows.length;j++){
        check(Math.abs(rows[j][0]-x)>=w-.01||Math.abs(rows[j][1]-y)>=h-.01,"blocks overlap");
      }
    }
    if(t===1||t===0){
      const count=start.map(()=>0);
      for(const [x] of rows)count[Math.floor((x-24)*count.length/320)]++;
      check(count.join()===values.join(),"mislabeled stack");
      check(count.every((v,j)=>v===(t===0?start[j]:total/start.length)),"wrong stack");
    }
  }
  function boxMeasures(t){
    const k=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const length=e=>val(e,"x2")-val(e,"x1");
    if(task.mode==="halves"){
      for(const [i,group] of all("[data-half]").entries()){
        const values=[...group.querySelectorAll("[data-tex]")].map(e=>e.dataset.tex);
        check(values.slice(0,4).join()===(i?"8,9,11,14":"1,3,5,6"),"half lost central value");
        if(t===1){
          check(values.at(-1)===(i?"Q_3=10":"Q_1=4"),"median of half");
          const pair=group.querySelectorAll("[data-pair]");
          compare(val(pair[0],"x2"),val(pair[1],"x2"));
        }
      }
    }else if(task.mode==="span"){
      compare(length(required("[data-total]"))/24,13*k(.04,.42));
      compare(length(required("[data-inner]"))/24,6*k(.49,.9));
      compare(attr("[data-box] rect","width")/24,6);
      compare((attr("[data-median]","x1")-30)/24,6);
    }else if(task.mode==="compare"){
      for(const [i,rect] of all("[data-box] rect").entries()){
        const w=i?2:4;
        compare(val(rect,"width")/52,w);
        compare(length(all("[data-width]")[i])/52,w*k(.06,.85));
        compare((val(all("[data-median]")[i],"x1")-72)/52,i?4:2);
      }
    }else{
      for(const [i,p] of all("[data-rank]").entries()){
        compare((val(p,"cx")-32)/38,[0,1,2,3,4+2*k(.1,.87),7,8][i]);
      }
      for(const [i,e] of all("[data-fixed]").entries())compare((val(e,"x1")-32)/38,[0,1,3,7,8][i]);
      compare(length(required("[data-change]"))/38,2*k(.1,.87));
    }
  }
  function deviations(t){
    const k=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="scatter"){
      const dots=all("circle");
      check(dots.length===8,"missing repeated value");
      for(const [i,c] of dots.entries())compare((val(c,"cx")-193)/40,[-1,-1,1,1,-3,-3,3,3][i]);
      for(const [j,e] of all("[data-half]").entries()){
        const i=Math.floor(j/2);
        compare((val(e,"x2")-193)/40,(j%2?1:-1)*(i?3:1)*k(.06+i*.34,.51+i*.34));
      }
      return;
    }
    const chapter=task.values.join()==="1,3,5,7",unit=chapter?32:42;
    const ds=chapter?[-3,-1,1,3]:[0,-2,3,-1];
    check(chapter||task.values.join()==="5,3,8,4","wrong observations");
    if(task.mode==="offsets"){
      for(const [i,e] of all("[data-delta]").entries()){
        compare((val(e,"x2")-val(e,"x1"))/unit,ds[i]*k(.03+.14*i,.54+.14*i));
        compare((val(all("circle")[i],"cx")-152)/unit,ds[i]);
      }
    }else{
      const squares=all("[data-area]");
      for(const [i,e] of squares.entries()){
        compare(val(e,"width")/26,Math.abs(ds[i]));
        compare(val(e,"height")/26,Math.abs(ds[i])*k(.15,.84));
      }
      compare(squares.reduce((s,r)=>s+val(r,"height")*val(r,"width"),0)/(4*26**2),3.5*k(.15,.84));
    }
  }
  function dataChanges(t){
    const k=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="order"){
      const arrows=all("line");
      check(arrows.length===4,"missing pair of operations");
      for(const [i,e] of arrows.entries())compare(val(e,"y2")-val(e,"y1"),39*(i%2?k(.44,.81):k(0,.37)));
      if(t>=.81)check(all("[data-tex]").map(e=>e.dataset.tex).join("|")==="5,3,8,4|25,9,64,16|28.5|5|25","order changed");
    }else if(task.mode==="translate"){
      const pts=all("circle");
      check(pts.length===8,"missing records");
      for(const [i,x] of task.values.entries()){
        compare((val(pts[i],"cx")-180)/26,x-102);
        compare((val(pts[i+4],"cx")-180)/26,(x-100)-2);
        compare((val(pts[i+4],"cy")-val(pts[i],"cy"))/105,k(.06,.82));
      }
    }else if(task.mode==="mean"){
      const pts=all("circle"),centers=all("[data-center]");
      check(pts.length===8&&centers.length===2,"missing sample");
      for(let i=0;i<2;i++){
        const xs=pts.slice(4*i,4*i+4).map(e=>(val(e,"cx")-22)/16.4);
        compare(xs.reduce((a,b)=>a+b,0)/4,(val(centers[i],"x1")-22)/16.4);
        xs.forEach((x,j)=>compare(x,task.values[j]*(1+i*k(.04,.48))+3*i*k(.54,.95)));
      }
    }else{
      const lines=all("[data-delta]");
      check(lines.length===2,"missing signed deviations");
      lines.forEach((e,i)=>compare((val(e,"x2")-val(e,"x1"))/55,1-i*4*k(.05,.88)));
    }
  }
  function pairedValues(t){
    const k=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const dots=all("circle");
    if(task.mode==="magnitude"){
      check(dots.length===2,"missing coefficient");
      task.coefficients.forEach((r,i)=>{
        const v=r*k(.08+.1*i,.77+.1*i);
        compare((val(dots[i],"cx")-180)/143,v);
        compare((val(all("[data-r]")[i],"x2")-180)/143,v);
      });
      return;
    }
    if(task.mode==="curve"){
      check(dots.length===3,"missing parabola data");
      task.pairs.forEach(([x,y],i)=>{
        compare((val(dots[i],"cx")-180)/99,x);
        compare((184-val(dots[i],"cy"))/135,y);
        compare(y,x*x);
      });
      const arc=required("[data-parabola]");
      compare(1-val(arc,"stroke-dashoffset"),k(.51,.94));
      const m=arc.getPointAtLength(arc.getTotalLength()*.5);
      compare(Math.round(m.x),180);compare(Math.round(m.y),184);
      for(const e of all("[data-side]"))compare(val(e,"height")/135,k(.04,.55)/3);
      return;
    }
    const step=task.mode==="product"?53:33;
    const seen=task.pairs.filter((_,i)=>task.mode!=="plot"||t>=.19*i+.16);
    check(dots.length===seen.length,"wrong number of observations");
    seen.forEach(([x,y],i)=>{
      compare((val(dots[i],"cx")-80)/step,x);
      compare((210-val(dots[i],"cy"))/step,y);
    });
    if(task.mode==="product"){
      compare(attr("[data-area]","height")/step,k(.13,.82));
      compare(attr("[data-area]","width"),step);
    }else if(task.mode==="trend"){
      for(const [i,e] of all("[data-group]").entries()){
        compare(val(e,"opacity"),k(.05+i*.4,.43+i*.4));
        for(const [j,dot] of dots.entries()){
          const dx=val(dot,"cx")-val(e,"x"),dy=val(dot,"cy")-val(e,"y");
          check((dx>0&&dx<val(e,"width")&&dy>0&&dy<val(e,"height"))===(i?j>2:j<2),"wrong group");
        }
      }
    }else{
      for(const e of all("[data-project]")){
        const i=val(e,"data-project"),[x,y]=task.pairs[i],f=k(.19*i,.19*i+.16);
        compare((210-val(e,"y2"))/step,y*f);
        compare((attr("[data-height]","x2")-80)/step,x*f);
      }
    }
  }
  function inferenceCases(t){
    const k=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const dots=all("circle");
    if(task.mode==="lower"){
      const counts=[11,105,428,1218,2037,2470,2012,1182,427,99,11];
      check(all("[data-bin]").length===11,"missing frequency");
      let sum=0;
      for(const [i,e] of all("[data-bin]").entries()){
        compare(val(e,"height")/.052,counts[i]);sum+=counts[i];
        compare(val(e,"y")+val(e,"height"),155);
        compare(val(e,"x")+val(e,"width")/2,77+25*i);
      }
      compare(sum,10000);
      const selected=all("[data-observation]");
      check(selected.length===3,"number of lower bins");
      selected.forEach((e,i)=>{
        compare(val(e,"data-observation"),i);
        compare(val(e,"opacity"),k(.02+.28*(2-i),.31+.28*(2-i)));
        compare(val(e,"height")/.052,counts[i]);
      });
      compare(selected.reduce((s,r)=>s+val(r,"height")/.052,0),544);
    }else if(task.mode==="groups"){
      const gaps=all("[data-gap]");
      check(gaps.length===4&&dots.length===4,"wrong number of scores");
      [2,10,5,5].forEach((n,i)=>{
        compare((val(dots[i],"cx")-61)/26,n);
        compare((val(gaps[i],"x2")-val(gaps[i],"x1"))/26,((i<2?6:5)-n)*k(.05,.79));
      });
    }else{
      check(dots.length===8,"missing ball");
      for(const [i,e] of dots.entries()){
        compare(val(e,"cy"),111-(i%4?0:54*(k(0,.42)-(i?0:k(.54,.94)))));
        check(e.getAttribute("fill")===(i%4<2?"#b34242":"white"),"colour does not match sample");
      }
      if(t===1)for(const [i,num] of [2,1].entries()){
        const inside=dots.slice(4*i,4*i+4).filter(e=>val(e,"cy")>82);
        check(inside.length===num+2&&inside.filter(e=>e.getAttribute("fill")!=="white").length===num,"wrong probability");
      }
    }
  }
  function choiceTable(t){
    const cases={passage:"(A,1) (A,2) (B,1) (B,2) (C,1) (C,2)",drinks:"A B C A B skip",
      digits:"skip 12 13 21 skip 23 31 32 skip",even:"20 skip 24 40 42 skip 50 52 54"};
    const entries=all("[data-cell]");
    check(entries.map(e=>e.dataset.cell).join(" ")===cases[task.mode],"missing or duplicate case");
    const even=task.mode==="even",rows=task.mode==="drinks"?2:3,cols=task.mode==="passage"?2:3;
    entries.forEach((e,i)=>{
      const first=even?i%cols:Math.floor(i/cols),second=even?Math.floor(i/cols):i%cols;
      const progress=Math.min(1,Math.max(0,(t*(even?cols:rows)-first-.06-.21*second)/.33));
      const shown=e.querySelector("[data-piece]");
      compare(val(shown,"width"),(258/cols-4)*(even?1:progress));
      compare(val(shown,"height"),42*(even?progress:1));
      compare(val(e.querySelector("g"),"opacity"),progress);
    });
  }
  function countingModels(t){
    const p=(v,a,b)=>Math.min(1,Math.max(0,(v-a)/(b-a)));
    const a=p(t,.14,.78),mode=task.mode;
    if(mode==="union"||mode==="outside"){
      const outside=mode==="outside",points=all("[data-entry]");
      const expected=outside?[...Array(12).keys()]:[0,1,2,3,4,5,6,7,8,5,6,7,8,9,10,11];
      check(points.length===expected.length,"incorrect attendance");
      points.forEach((point,i)=>{
        const j=expected[i];
        compare(val(point,"cx"),(outside?26:59)+22*j);
        compare(val(point,"cy"),outside?66:89+(i<9?-1:1)*27*(1-a));
        check(point.getAttribute("fill")===(!outside&&j>4&&j<=8?"#936114":"#176c82"),"changed a common member");
      });
      if(outside){
        const rest=all("[data-rest]");
        check(rest.length===3,"incorrect remainder");
        rest.forEach((e,i)=>{compare(val(e,"cx"),290+i*22);compare(val(e,"opacity"),.16+.84*a)});
      }
      return;
    }
    const options={books:["ABCD","-BCD","--CD","---D"],roles:["ABCDE","-BCDE"],
      code:["012345","012345","012345"],number:["-12345","012345","012345"]}[mode];
    const rows=all("[data-place]");
    check(rows.length===options.length,"wrong number of positions");
    rows.forEach((row,i)=>{
      const k=t*rows.length-i,values=[...row.querySelectorAll("[data-option]")];
      compare(val(row,"opacity"),i?p(k,-.12,.29):1);
      check(values.map(v=>v.dataset.option).join("")===options[i],"wrong candidate set");
      const labels=row.querySelectorAll("[data-tex]");
      check(Number(labels[labels.length-1].dataset.tex)===options[i].replaceAll("-","").length,"incorrect factor");
      const selected=row.querySelector("[data-chosen]");
      if(mode==="books"||mode==="roles"){
        check(values[i].contains(selected),"wrong choice");
        compare(val(selected,"opacity"),p(k,.43,.76));
      }else check(!selected,"unnecessary restriction");
    });
  }
  function orderPatterns(t){
    const mode=task.mode;
    if(mode==="turn"||mode==="numbered"){
      const p=Math.min(1,Math.max(0,(t-.1)/.72));
      const people=all("[data-person]");
      check(people.length===8,"missing member");
      people.forEach((e,i)=>{
        const j=Number(i>=4),a=(i%4-.5+j*p*p*(3-2*p))*Math.PI/2;
        compare(val(e,"cx"),88+j*184+45*Math.SQRT2*Math.sin(a));
        compare(val(e,"cy"),89-45*Math.SQRT2*Math.cos(a));
        check(e.dataset.person==="ABCD"[i%4],"changed order");
      });
      const labels=all("[data-tex]").map(e=>e.dataset.tex);
      check(labels.join("")===(mode==="turn"?"ABCDABCD=":"1A2B3C4D1A2B3C4D\\ne"),"wrong orientation or result");
      return;
    }
    const lists=all("[data-set]"),seqs=new Set();
    lists.forEach((set,i)=>{
      const books=[...set.querySelectorAll("[data-order]")];
      books.forEach((e,j)=>{
        compare(val(e,"opacity"),Math.min(1,Math.max(0,(t*lists.length-i-j*.42)/.38)));
        const seq=[...e.querySelectorAll("[data-tex]")].map(d=>d.dataset.tex).join("");
        check([...seq].sort().join("")==="ABCD"&&!seqs.has(seq),"missing or repeated book");
        seqs.add(seq);
        if(mode==="left")check(seq[0]==="A","left restriction");
        if(mode==="ends")check(seq[0]+seq[3]===(i?"BA":"AB"),"end restrictions");
        if(mode==="pair"){
          check(seq.includes("AB"),"books are separate or reversed");
        }
      });
    });
    check(seqs.size===({pair:6,left:6,ends:4})[mode],"incomplete set");
  }
  function countingResults(t){
    if(task.mode==="grid"){
      const lines=all("[data-direction]"),path="右上右右上右上右";
      let x=55,y=156;
      check(lines.length===8,"short path");
      lines.forEach((e,i)=>{
        const l=e.querySelector("line"),right=path[i]==="右";
        check(e.dataset.direction===path[i]&&e.querySelector(".moving-label").textContent===path[i],"path word");
        const p=Math.min(1,Math.max(0,(t*8-i)/.9));
        compare(val(l,"x1"),x);compare(val(l,"y1"),y);
        compare(val(l,"x2"),x+(right?50*p:0));compare(val(l,"y2"),y-(right?0:44*p));
        compare(val(e.querySelector("g"),"opacity"),Math.min(1,p/.4));
        check(l.getAttribute("stroke")===(right?"#176c82":"#936114"),"step colour");
        if(right)x+=50;else y-=44;
      });
      compare(x,305);compare(y,24);
      return;
    }
    const {mode}=task,edges=all("[data-edge]");
    const expected={place:"12 21",keep:"\\{1,2\\}",letters:"AABB",set:"\\{A,B,C\\}"};
    const targets=all("[data-outcome]");
    check(targets.map(e=>e.dataset.outcome).join(" ")===expected[mode],"wrong result type");
    const labels=edges.map(e=>e.parentNode.querySelector("[data-tex]").dataset.tex);
    check(new Set(labels).size===labels.length,"duplicate ordered outcome");
    if(mode==="set")check(labels.length===6&&labels.every(seq=>[...seq].sort().join("")==="ABC"),"missing ordering");
    if(mode==="letters")check(labels.length===4&&labels.every(seq=>seq.replace(/_\d/g,"")==="AABB"&&
      seq.match(/[AB]_\d/g).sort().join("")==="A_1A_2B_1B_2"),"missing labels");
    if(mode==="place"||mode==="keep")check(labels.join(" ")==="1\\to2 2\\to1","card draws");
    edges.forEach((line,i)=>{
      const p=Math.min(1,Math.max(0,(t-.08-.35*i/edges.length)/.46)),x=val(line,"x1"),y=val(line,"y1");
      const end=mode==="place"?i*180+90:180;
      const target=edges.length>2?90:103;
      compare(val(line,"x2"),x+p*(end-x));compare(val(line,"y2"),y+p*(target+Math.sign(y-target)*20-y));
    });
    for(const v of targets)compare(val(v,"opacity"),Math.min(1,Math.max(0,(t-.52)/.4)));
  }
  function groupingCases(t){
    const phase=(v,a,b)=>Math.min(1,Math.max(0,(v-a)/(b-a)));
    if(task.mode==="exclude"){
      const shift=phase(t,.27,.55),hide=phase(t,.06,.27);
      const cards=all("[data-card]");
      check(cards.map(e=>e.dataset.card).join("")===(hide===1?"1357":"12345678"),"wrong cards removed");
      for(const card of cards){
        const i=Number(card.dataset.card)-1;
        compare(val(card,"opacity"),i%2?1-hide:1);
        compare(val(card.querySelector("rect"),"x"),8+i*44+(i%2?0:shift*(88-i*22)));
      }
      const allOdd=all("[data-omit]");
      check(allOdd.length===4,"missing all-odd set");
      allOdd.forEach((e,i)=>{
        const expect="1357".replace(String(i*2+1),"");
        check(e.querySelector("[data-tex]").dataset.tex==="\\{"+[...expect].join(",")+"\\}","wrong all-odd set");
        compare(val(e,"opacity"),phase(t,.53+.09*i,.69+.09*i));
      });
      return;
    }
    const together=task.mode==="opponents",rounds=all("[data-round]");
    check(rounds.length===3,"missing pairing");
    rounds.forEach((row,i)=>{
      const names=[...row.querySelectorAll("[data-tex]")].map(e=>e.dataset.tex);
      check(names.slice(0,4).join("")===["ABCDABCD","ACBDACBD","ADBCADBC"][i],"wrong opponents");
      check(names.at(-1)===(together?"=":"\\ne"),"lost time condition");
      const p=phase(t,.06+.1*i,.68+.1*i),turn=p*Math.PI;
      [...row.querySelectorAll("[data-pair] foreignObject")].forEach((el,j)=>{
        const dir=j%2?1:-1;
        compare(val(el,"x")+32,(j<2?88:272)+dir*37*(j<2?1:Math.cos(turn)));
        compare(val(el,"y")+14,66+71*i+dir*(j<2?0:17*Math.sin(turn)));
      });
    });
  }
  function outcomeSpace(t){
    const phase=(v,a,b)=>Math.min(1,Math.max(0,(v-a)/(b-a)));
    const {mode}=task;
    if(mode==="toss"){
      const rows=all("[data-flips]"),texts=rows.map(e=>[...e.querySelectorAll(".moving-label")].map(n=>n.textContent).join(""));
      check(texts.join(" ")==="□裏□ 表裏□ 表裏表 表裏裏 裏裏□ 裏裏表 裏裏裏","wrong free positions");
      const first=phase(t,.03,.37),last=phase(t,.43,.87);
      let n=0;
      for(const e of rows.slice(1)){
        const top=e.dataset.flips.endsWith("□");
        compare(val(e.parentElement,"opacity"),phase(top?first:last,.6,1));
        if(top)n++;
      }
      check(n===2,"first split");
      all("[data-level]").forEach(e=>compare(val(e,"x2")-val(e,"x1"),45*(e.dataset.level==="1"?first:last)));
    }else if(mode==="sum"){
      const rolls=all("[data-roll]");
      check(new Set(rolls.map(e=>e.dataset.roll)).size===36,"missing dice rolls");
      rolls.forEach((e,i)=>{
        const a=1+Math.floor(i/6),b=i%6+1,s=a+b,rect=e.querySelector("rect");
        compare(Number(e.dataset.roll),10*a+b);
        compare(val(rect,"x"),73+(b-1)*46);
        compare(val(rect,"y"),62+(a-1)*34);
        const output=e.querySelector("[data-tex]");
        if(s===2||s===11){
          check(output?.dataset.tex===String(s),"wrong total");
          compare(val(e.querySelector("g"),"opacity"),s===2?phase(t,.05,.35):phase(t,.43+.17*(a-5),.72+.17*(a-5)));
        }else check(!output,"extra total");
      });
    }else{
      const balls=all("[data-id]"),p=phase(t,.08,.75);
      balls.forEach((e,i)=>{
        const number=Number(e.dataset.id),dot=e.querySelector("circle");
        check(dot.getAttribute("stroke")===(number===5?"#2768a6":"#aa403d"),"colour of "+number);
        check(e.querySelector("[data-tex]").dataset.tex===String(number),"ball label");
        if(mode==="weight"){
          compare(val(dot,"cx"),52+(i+p*(number-1-i))*64);
          compare(val(dot,"cy"),87-(number===5?62*Math.sin(p*Math.PI):0));
        }
        for(const b of balls.slice(i+1)){
          const mark=b.querySelector("circle");
          check(Math.hypot(val(dot,"cx")-val(mark,"cx"),val(dot,"cy")-val(mark,"cy"))>=39,"numbered balls overlap");
        }
      });
      if(mode==="both"){
        const trials=all("[data-combination]");
        check(trials.map(e=>[...e.querySelectorAll("[data-id]")].map(v=>v.dataset.id).join("")).join(" ")===
          "12 13 23 14 24 34 15 25 35 45","duplicate pair or wrong colour group");
        trials.forEach((e,i)=>compare(val(e.querySelector("g"),"opacity"),phase(t,.065*i,.065*i+.24)));
      }else check(balls.map(e=>e.dataset.id).join("")==="12534","missing single ball");
    }
  }
  function events(t){
    const phase=(v,a,b)=>Math.min(1,Math.max(0,(v-a)/(b-a)));
    if(task.mode==="one-head"){
      const rows=all("[data-flip]"),p=phase(t,.12,.76);
      const seqs=rows.map(e=>e.querySelector(".moving-label").textContent);
      check(rows.length===8&&new Set(seqs).size===8&&seqs.every(s=>/^[表裏]{3}$/.test(s)),"missing sequence");
      rows.forEach((e,i)=>{
        const pick=[...seqs[i]].filter(c=>c==="表").length===1;
        const outline=e.querySelector("rect[stroke]");
        check(!!outline===pick&&pick===(i>=5),"one-head outcomes");
        if(pick)compare(val(outline,"opacity"),p);
        compare(val(e.querySelector("rect"),"y"),(i<4?11:56)+(pick?6:-6)*p);
      });
    }else if(task.mode==="both-sides"||task.mode==="first-tail"){
      const tail=task.mode==="first-tail";
      const p=phase(t,.12,.75),rows=all("[data-flip]"),seqs=rows.map(e=>e.querySelector(".moving-label").textContent);
      check(new Set(seqs).size===(tail?4:8)&&seqs.every(s=>/^[表裏]{3}$/.test(s)&&(!tail||s.startsWith("裏"))),"missing flips");
      rows.forEach((el,i)=>{
        const col=i%4,reject=new Set([...seqs[i]]).size===1;
        check(reject===(col===0),"wrong complement");
        const rect=el.querySelector("rect");
        compare(val(rect,"x"),7+88*col+(reject?-3:3)*p);
        compare(val(rect,"y"),tail?34+(reject?-18:18)*p:(i<4?13:59)+(reject?24:-4)*p);
      });
    }else{
      const dy=37*(1-phase(t,.12,.83)),merge=dy<18,common=task.mode==="union";
      const list=all("[data-card]"),values=list.map(e=>Number(e.querySelector("[data-tex]").dataset.tex));
      check(values.join(",")===(common?(merge?"2,4,6,8,12,10,5":"2,4,6,8,12,10,10,5"):"2,4,6,8,5"),"incorrect multiples");
      list.forEach((e,i)=>{
        const card=e.querySelector("rect"),n=values[i],second=i>=(common?6:4);
        compare(val(card,"y"),82+(second?dy:-dy));
        compare(val(card,"x"),161-22*(common?6:4)+44*(i-Number(!merge&&common&&second)));
        compare(val(card,"height"),36+(merge&&n===10?2*dy:0));
      });
    }
  }
  function drawTree(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const expand=tex=>tex.replace(/^\\dfrac(\d|\{\d+\})(\d|\{\d+\})$/,(_,a,b)=>[a,b].map(n=>Number(n.replace(/[{}]/g,""))).join("/"));
    const math=all("[data-tex]").map(node=>expand(node.dataset.tex));
    const n=task.red+task.blue,frac=(a,b)=>a+"/"+b;
    const items=Array.from({length:n},(_,i)=>i<task.red?"red":"blue");
    if(task.mode!=="return"&&task.mode!=="keep-out"){
      const paths=all("[data-part]"),expected=task.mode==="red"?[0,2]:[0,1,3,4];
      check(paths.length===6,"missing branch");
      paths.forEach((el,i)=>{
        compare(val(el,"data-part"),i<2?phase(.04,.35):phase(.36,.7));
        check((el.getAttribute("stroke")!=="none")===expected.includes(i),"wrong path");
      });
      // Enumerate physical pairs independently of the source of the diagram.
      const out=task.mode==="mixed-out",colours=["red","blue"];
      const pairs=items.flatMap((first,i)=>items.flatMap((second,j)=>
        out&&i===j?[]:[2*colours.indexOf(first)+colours.indexOf(second)]));
      const ways=k=>pairs.filter(j=>j===k).length;
      const nodes=all("[data-choice] [data-tex]").map(el=>expand(el.dataset.tex));
      const counts=colours.map(colour=>items.filter(s=>s===colour).length);
      const ends=[0,1,2,3].map(i=>frac(ways(i)/counts[Math.floor(i/2)],pairs.length/n));
      check(nodes.join() === [...counts.map(k=>frac(k,n)),...ends].join(),"wrong branch probability");
      const outcomes=all("[data-leaf]").map(el=>el.dataset.leaf+":"+expand(el.querySelector("[data-tex]").dataset.tex));
      const indices=task.mode==="red"?[0]:[1,2];
      check(outcomes.join()===indices.map(k=>k+":"+frac(ways(k),pairs.length)).join(),"wrong outcome probability");
    }else{
      const balls=all("[data-id] circle"),h=phase(.09,.42)-(task.mode==="return"?phase(.59,.91):0);
      check(balls.length===n&&math.length===n+1,"missing number or ratio");
      const rim=val(svg,"data-rim");
      balls.forEach((b,i)=>{
        compare(val(b,"cx"),180+(i-(n-1)/2)*Math.min(66,288/(n-1)));
        compare(val(b,"cy"),99-(i?0:68*h));
        check(b.parentNode.dataset.colour===items[i]&&math[i+1]===String(i+1),"wrong ball");
        if(i)check(val(b,"cx")-val(balls[i-1],"cx")>2*val(b,"r"),"overlapping balls");
      });
      const left=balls.filter(b=>val(b,"cy")>=rim);
      check(math[0]===frac(left.filter(b=>b.parentNode.dataset.colour==="red").length,left.length),
        "fraction does not match contents");
    }
  }
  function trialCases(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const math=all("[data-tex]").map(node=>node.dataset.tex);
    if(task.mode==="dice"){
      check(all("[data-cell]").length===36&&all("[data-common]").length===12,"missing outcomes");
      all("[data-row]").forEach((r,i)=>{
        compare(val(r,"data-row"),[2,3,5][i]);compare(val(r,"width"),219*phase(.06,.42));
      });
      all("[data-col]").forEach((c,i)=>{
        compare(val(c,"data-col"),i+1);compare(val(c,"height"),147*phase(.46,.89));
      });
      all("[data-common]").forEach((r,i)=>{
        const a=[2,3,5][Math.floor(i/4)],b=i%4+1;
        check(r.dataset.common===`${a},${b}`,"wrong intersection");
        compare(val(r,"x"),121+37*(b-1));compare(val(r,"y"),51+25*(a-1));
      });
    }else if(task.mode==="order"){
      all("[data-order]").forEach((row,i)=>{
        compare(val(row,"opacity"),phase(.01+.29*i,.23+.29*i));
        const [a,b,c,d]=[...row.querySelectorAll("[data-tex]")].map(f=>f.dataset.tex);
        check([a,b,c].every((f,j)=>f===(i===j?"\\dfrac23":"\\dfrac13"))&&d==="\\dfrac2{27}","wrong success sequence");
      });
    }else if(task.mode==="return"||task.mode==="keep-out"){
      const s=phase(.08,.4)-(task.mode==="return"?phase(.59,.93):0),balls=all("[data-token]");
      const n=task.red+task.blue;
      check(balls.length===2*n&&math.length===2,"missing balls or proportions");
      check(svg.textContent.includes("赤の割合")&&!svg.textContent.includes("次に赤"),
        "temporary contents are not the probability after replacement");
      math.forEach((f,i)=>{
        const row=balls.slice(n*i,n*i+n),drawn=i===0?0:n-1;
        row.forEach((ball,j)=>{
          check(ball.dataset.token===(j<task.red?"red":"blue"),"wrong colour");
          compare(val(ball.querySelector("circle"),"cx"),100+144*j/(n-1)+(j===drawn?(i?44:-44)*s:0));
        });
        const remaining=row.filter(token=>{
          const x=val(token.querySelector("circle"),"cx");
          return x>=78&&x<=266;
        });
        const red=remaining.filter(b=>b.dataset.token==="red").length;
        const arg=n=>n<10?n:"{"+n+"}";
        check(f===`\\dfrac${arg(red)}${arg(remaining.length)}`,"fraction does not match remaining balls");
      });
    }else{
      all("[data-card]").forEach((card,i)=>{
        const r=card.querySelector("rect"),off=task.mode==="empty"||!i;
        compare(val(r,"y"),36+(off?-30:17)*phase(.05,.51));
        check((r.getAttribute("stroke")!=="none")===(!off&&i%2===1),"wrong parity");
      });
    }
  }
  function intersection(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="part"){
      const cols=all('[data-in="a"]'),both=all('[data-in="both"]');
      check(cols.length===10&&both.length===6,"wrong area model");
      cols.forEach((el,i)=>{
        compare(val(el,"x"),164+61*(i%2));compare(val(el,"y"),64+30*Math.floor(i/2));
        compare(val(el,"opacity"),phase(.02,.4));
        if(i<6){
          for(const k of ["x","y"])compare(val(el,k),val(both[i],k));
          compare(val(both[i],"opacity"),phase(.47,.87));
        }
      });
    }else{
      const files=s=>all(s).map(n=>n.closest("[data-face]").dataset.face).join();
      check(files('[data-set="A"]')==="1,2,3"&&files('[data-set="B"]')===(task.mode==="disjoint"?"4,6":"3,6"),"incorrect membership");
      check(files("[data-both]")===(task.mode==="disjoint"?"":"3"),"incorrect intersection");
      all("[data-set]").forEach(e=>compare(val(e,"opacity"),e.dataset.set==="A"?phase(0,.33):phase(.35,.69)));
    }
  }
  function expectedShare(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const labels=all("[data-tex]").map(l=>l.dataset.tex);
    if(task.mode==="cash"||task.mode==="score"){
      const cash=task.mode==="cash",list=cash?[0,0,0,0,0,600]:[0,0,0,3,3,6],p=phase(.16,.84),scale=100/list[5];
      check(labels.join()===[...list,cash?100:2].join(),"wrong mean");
      let sum=0;
      all("[data-height]").forEach((bar,i)=>{
        const h=val(bar,"height");
        compare(val(bar,"y")+h,141);
        compare(h,scale*(list[i]*(1-p)+(cash?100:2)*p));
        sum+=h/scale;
      });
      compare(sum,cash?600:12);
    }else if(task.mode==="fee"){
      check(labels.join()==="600,-80,520,0,-80,-80","wrong fee subtraction");
      all("[data-fee] line").forEach(arrow=>compare(val(arrow,"x2"),173+78*phase(.12,.84)));
    }else{
      check(labels.join()==="A,B,0,50,100","wrong winnings");
      const amounts=all("circle").map(e=>val(e,"cx"));
      compare(amounts[0],(amounts[1]+amounts[2])/2);
      all("line[data-from]").forEach(line=>compare(val(line,"x2"),196+122*val(line,"data-from")*(1-phase(.08,.8))));
    }
  }
  function figureMatch(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const rad=Math.PI/180;
    if(task.mode==="scale"){
      const p=phase(.09,.86),q=1+p/2;
      const [a,b,c]=required("[data-shape]").getAttribute("points").split(" ").map(s=>s.split(",").map(Number));
      compare(b[0],34+167*p);compare(b[1],144+8*p);
      for(const [pt,mag,deg] of [[a,task.givenShort?50:60,75],[c,100,0]]){
        compare(pt[0]-b[0],mag*q*Math.cos((deg+24*p)*rad));
        compare(b[1]-pt[1],mag*q*Math.sin((deg+24*p)*rad));
      }
    }else if(task.mode==="area"){
      const tiles=all("[data-tile]");
      check(tiles.length===9,"nine copies of the rectangle");
      tiles.forEach((g,i)=>{
        const r=Math.floor(i/3),c=i%3,n=g.querySelector("rect");
        compare(val(n,"x"),42+c*90);compare(val(n,"y"),56+r*30);
        compare(val(n,"width"),90);compare(val(n,"height"),30);
        const start=r?.35+.17*r:.13*c;
        compare(val(g,"opacity"),i?phase(start,start+.13):1);
      });
    }else if(task.mode==="parallel"){
      const p=phase(.12,.87),[x,y]=required("[data-slide]").dataset.slide.split(",").map(Number);
      compare(x,202-111*p*Math.cos(62*rad));
      compare(y,57+111*p*Math.sin(62*rad));
    }else{
      const theta=(115-55*phase(.12,.88))*rad;
      compare(attr("[data-end]","cx"),126+100*Math.cos(theta));
      compare(attr("[data-end]","cy"),158-100*Math.sin(theta));
    }
  }
  function parallelCut(t){
    const p=Math.min(1,Math.max(0,(t-.1)/.76)),u=task.mode==="free" ? .32+.46*p : .6;
    const [x,y]=required("[data-e]").dataset.e.split(",").map(Number);
    compare((x-74)/Math.sqrt(3),136*u);compare(y-26,136*u);
    const names=all("[data-tex]").map(n=>n.dataset.tex);
    check(["A","B","C","D","E","3","2"].every(v=>names.includes(v)),"vertices or lengths missing");
    if(task.mode==="length"){
      const k=.6+.4*p;
      const [a,b,c]=required("[data-cut]").getAttribute("points").split(" ").map(v=>v.split(",").map(Number));
      compare(b[0],74);compare(b[1],c[1]);compare(b[1]-a[1],136*k);
      compare(Math.hypot(c[0]-a[0],c[1]-a[1]),272*k);
    }
  }
  function triangleSides(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="meet"||task.mode==="opposite"){
      const [u,v]=all("[data-arm] line");
      for(const [arm,n] of [[u,9],[v,15]]){
        const dx=val(arm,"x2")-val(arm,"x1"),dy=val(arm,"y2")-val(arm,"y1");
        compare(Math.hypot(dx,dy),14*n);
      }
      compare(val(v,"x1")-val(u,"x1"),14*16);
      if(task.mode==="opposite"||t>=.84){
        for(const k of ["x2","y2"])compare(val(u,k),val(v,k));
      }
    }else{
      const [x,y]=required("[data-bisect]").dataset.bisect.split(",").map(Number);
      const outside=task.mode==="outside",s=outside?7.25:14;
      const b=outside?205:62,c=b+s*16;
      compare(Math.abs(b-x)/Math.abs(c-x),3/5);
      check((x<b)===outside,"wrong ray");
      const e=required("[data-bisect] line"),p=phase(.04,.49),q=phase(.51,.91);
      compare(val(e,"x2"),val(e,"x1")*(1-p)+x*p);compare(val(e,"y2"),val(e,"y1")*(1-p)+y*p);
      for(const part of all("[data-part]")){
        const name=part.dataset.part,amount={BD:6,DC:10,BE:24,CE:40}[name];
        const width=outside?Number(part.getAttribute("d").split("h")[1].split("v")[0]):Math.abs(val(part.firstChild,"x1")-val(part.firstChild,"x2"));
        compare(width,amount*q*s);
      }
    }
  }
  function angleArcs(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="test"){
      compare(attr("[data-fit]","data-fit"),phase(.1,.91));
      return;
    }
    const center=task.mode==="center",a=task.mode==="cyclic"?68:62;
    const p=phase(.04,center ? .87 : .45),q=phase(.5,.93);
    const rad=Math.PI/180;
    const verify=(sel,start,v)=>{
      const path=required(sel);
      const end=path.getPointAtLength(path.getTotalLength());
      compare(end.x,180+91*Math.cos((start+v)*rad));
      compare(end.y,121-91*Math.sin((start+v)*rad));
      check(Math.abs(path.getTotalLength()-91*v*rad)<.25,"incorrect arc");
    };
    verify("[data-small]",270-a,2*a*p);
    if(!center)verify("[data-large]",270+a,2*(180-a)*q);
    const ref=all("[data-sweep] line");
    const expect=p<1?center?2:1:!center&&q>0&&q<1?1:0;
    check(ref.length===expect,"missing moving radius or chord");
    for(const line of ref){
      const x=val(line,"x2"),y=val(line,"y2");
      compare(Math.hypot(x-180,y-121),91);
      compare(Math.atan2(x-180,Math.abs(y-val(line,"y1")))/rad,
        p<1?(p-.5)*a*(val(line,"y1")===121?2:1):(.5-q)*(180-a));
    }
  }
  function tangentContact(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const xy=(line,n)=>[val(line,"x"+n),val(line,"y"+n)];
    const distance=([x,y],[a,b])=>Math.hypot(a-x,b-y);
    const fold=task.mode==="reflect",straight=task.mode==="straight";
    if(fold||task.mode==="leg"){
      const arms=all("[data-radius] line"),r=fold?88:96;
      check(arms.length===(fold?2:1)&&all("[data-right]").length===arms.length,"radius at each contact");
      for(const arm of arms)compare(distance(xy(arm,1),xy(arm,2)),r*phase(.04,fold ? .25 : .52));
      if(fold){
        const line=required("[data-fold] line");
        compare(val(line,"x2"),123+r*.6);
        compare(val(line,"y2"),118-r*.8*Math.cos(phase(.36,.91)*Math.PI));
      }
      return;
    }
    const deg=Math.PI/180,p=phase(.04,straight ? .42 : .86),q=phase(.52,.92);
    if(straight){
      const ray=all("[data-start] line, [data-rotate] line");
      check(ray.length===(p<1||q>0&&q<1?1:0),"missing tangent ray");
      if(ray.length)compare(Math.atan2(194-val(ray[0],"y2"),val(ray[0],"x2")-180)/deg,64*p+116*q);
    }else{
      const lines=all("[data-rotate] line");
      check(lines.length===(p>0&&p<1?2:0),"missing chord");
      if(lines.length){
        const [from,along]=lines,M=xy(along,2);
        compare(distance(M,[180,107]),87);
        compare(distance(M,xy(from,2)),0);
        const angle=([x,y],[a,b])=>Math.atan2(y-b,a-x)/deg;
        compare(angle(xy(along,1),M),64*p);
        compare(angle(xy(from,1),M)-angle(xy(from,1),[180,194]),64*p);
      }
    }
  }
  function powerOfPoint(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const end=line=>[val(line,"x2"),val(line,"y2")];
    const len=([x,y],[u,v])=>Math.hypot(x-u,y-v);
    if(task.mode==="inside"){
      const arms=all("[data-from-p] line");
      check(arms.length===4,"two pairs on the intersecting chords");
      arms.forEach((arm,i)=>{
        compare(val(arm,"x1"),156);compare(val(arm,"y1"),90);
        compare(len([156,90],end(arm)),[6,10,5,12][i]*12*(i<2?phase(.04,.4):phase(.51,.89)));
      });
      return;
    }
    const P=[52,87],p=phase(.06,.34),q=phase(.38,.92);
    compare(len(P,end(required("[data-whole] line"))),p*240);
    const far=end(required("[data-secant] line"));
    if(task.mode==="tangent"){
      const [front,back]=all("[data-secant] ~ circle").map(n=>[val(n,"cx"),val(n,"cy")]);
      const O=[attr("[data-outer]","cx"),attr("[data-outer]","cy")];
      compare(len(far,back),0);
      compare(len(P,front)*len(P,back)/24**2,40);
      for(const k of [front,back])compare(len(k,O),attr("[data-outer]","r"));
      if(q===1)compare(len(front,back),0);
    }else compare(len(P,far),q*192);
  }
  function twoCircles(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const at=node=>[val(node,"cx"),val(node,"cy")];
    const len=([x,y],[u,v])=>Math.hypot(x-u,y-v);
    const [O,P]=all("[data-outer]").map(at);
    if(["touch","cross"].includes(task.mode)){
      const p=phase(.15,.76);
      compare(len(O,P)/20,task.mode==="touch"?6-4*p:2+4*p);
      const dots=all("[data-intersections] circle").map(at);
      check(dots.length===2,"missing shared point");
      for(const point of dots){
        compare(len(point,O),100);compare(len(point,P),60);
      }
      compare(dots[0][1]+dots[1][1],230);
    }else{
      const inner=task.mode==="opposite",q=phase(.12,.84);
      const [radius,edge]=all("[data-parallel] line");
      const xy=(line,n)=>[val(line,"x"+n),val(line,"y"+n)];
      compare(len(xy(edge,1),xy(edge,2))/16,inner?6:4*Math.sqrt(6));
      compare(len(P,xy(edge,2)),48*(1-q));
      compare(len(O,xy(edge,1)),80+(inner?1:-1)*48*q);
      compare(len(xy(radius,1),xy(radius,2)),48*q);
    }
  }

  function solidCounts(t){
    const oct=task.mode==="octahedron",spike=task.mode==="pyramid";
    const n=oct?4:5,down=spike&&t>=.78;
    const v=oct?6:down?6:10,e=oct?12:down?10:15,f=oct?8:down?6:7;
    const lines=all("[data-rib]"),point=i=>all("circle")[i];
    check(lines.length===e&&all("circle").length===v,"vertex or edge count");
    check(all("[data-side]").length+(oct?0:down?1:2)===f&&v-e+f===2,"side or face count");
    const ends=(s,i,j)=>{
      const line=required('[data-rib="'+s+'"]');
      for(const [k,l] of [[1,i],[2,j]])for(const x of ["x","y"])compare(val(line,x+k),val(point(l),"c"+x));
    };
    for(let i=0;i<n;i++){
      ends("ring-"+i,i,(i+1)%n);
      ends("rise-"+i,i,oct||down?n:n+i);
      if(oct)ends("fall-"+i,i,n+1);
      else if(!down)ends("rim-"+i,n+i,n+(i+1)%n);
    }
    if(t===1){
      const points=all("circle").map(c=>[val(c,"cx"),val(c,"cy")]);
      for(let i=0;i<v;i++)for(let j=0;j<i;j++)check(Math.hypot(points[i][0]-points[j][0],points[i][1]-points[j][1])>8,"superimposed vertices");
      const totals=all("[data-count] [data-tex]").map(n=>+n.dataset.tex.split("=").pop());
      check(totals.join(",")===[v,e,f].join(","),"count labels");
    }
  }

  function factorChoices(t){
    if(task.mode==="pairs"){
      const targets=all("[data-factor]").map(g=>val(g,"data-factor")).sort((a,b)=>a-b);
      check(targets.join(",")==="1,2,4,8,16","divisors of 16");
      for(const g of all("[data-pair]")){
        const ends=[...g.querySelectorAll("[data-factor]")].map(n=>val(n,"data-factor"));
        check(ends[0]*ends.at(-1)===16,"factor pair");
      }
    }else if(task.mode==="choices"){
      const values=all("[data-product]").map(n=>{
        const [j,i]=n.dataset.product.split("-").map(Number);
        const product=+n.querySelector("[data-tex]").dataset.tex;
        compare(product,3**i*5**j);
        return product;
      });
      check(values.length===12&&new Set(values).size===12&&values.every(d=>675%d===0),"divisor grid");
    }else{
      const box=required("[data-missing] foreignObject");
      compare(val(box,"y")+val(box,"height")/2,149-61*Math.min(1,Math.max(0,(t-.2)/.46)));
      compare(val(box,"x")+val(box,"width")/2,108);
      if(t===1)check(all("[data-row] [data-tex]").every(n=>n.dataset.tex==="=45")&&required("[data-missing] [data-tex]").dataset.tex==="3","pair of products");
    }
  }

  function commonFactors(t){
    if(task.mode==="rods"){
      const lengths=all("[data-rod]").map(n=>val(n,"width")/76);
      check(lengths.join(",")==="2,3"&&all("[data-notch]").length===3,"rod lengths");
      for(const n of all("[data-notch]"))compare(val(n,"x1"),32+76*val(n,"data-notch"));
    }else if(task.mode==="signals"){
      const signals=all("[data-at]");
      check(signals.map(n=>n.dataset.at).join(",")==="0,28,56,84,0,42,84","two time scales");
      for(const n of signals){
        const time=val(n,"data-at");
        compare(val(n.querySelector("circle"),"cx"),33+234*time/84);
        compare(val(n,"opacity"),(Math.min(1,Math.max(0,(t-.04)/(.88-.04)))>=time/84)?1:0);
      }
    }else{
      check(all("[data-cell]").length===6&&all("[data-chosen]").length===3,"missing powers");
      for(const [i,n] of all("[data-chosen]").entries()){
        const powers=task.mode==="minimum"?["2^1","3^0","7^1"]:["2^2","3^1","7^1"];
        check(n.querySelector("[data-tex]").dataset.tex===powers[i],"wrong exponent");
        if(t===1)compare(val(n.querySelector("foreignObject"),"y"),71);
      }
    }
  }

  function remainderShift(t){
    const a=task.mode==="positive"?17:-17,q=Math.floor(a/5),old=q+(a>0?-1:1);
    compare(attr("[data-origin]","cx"),148+110*(old-q)*(1-Math.min(1,Math.max(0,(t-.22)/(.7-.22)))));
    check(all("[data-multiple]").length===3,"missing reference multiple");
    for(const [i,n] of all("[data-multiple]").entries())compare(val(n,"data-multiple"),5*(q+i-1));
    if(t===1)check(all("[data-tex]").at(-1).dataset.tex.endsWith("+"+(a-5*q)),"wrong remainder");
  }

  function residueSteps(){
    if(task.mode==="subtract"){
      const left=all("[data-left]");
      check(left.length===5,"missing subtraction");
      for(const [i,n] of left.entries()){
        compare(val(n,"data-left"),25-6*i);
        compare(Number(n.querySelectorAll("[data-tex]")[i===0?0:1].dataset.tex),25-6*i);
      }
    }else{
      const cols=all("[data-input]");
      check(cols.length===6,"missing residue");
      for(const [i,n] of cols.entries()){
        compare(val(n,"data-value"),i*i%6);
        const tex=[...n.querySelectorAll("[data-tex]")].map(node=>node.dataset.tex);
        check(tex.join(",")===[i,i*i,i*i%6].join(","),"wrong residue");
      }
    }
  }

  function euclideanCut(t){
    const strip=required("[data-remaining]");
    const side=val(strip,"height");
    compare(val(strip,"width")/3.5,16);
    compare(side/3.5,24);
    compare((val(strip,"x")-38)/3.5,48);
    const wide=all("[data-wide]");
    check(wide.length===2,"missing large squares");
    if(t===1)for(const [i,n] of wide.entries()){
      compare(val(n.querySelector("rect"),"height"),side);
      compare(val(n.querySelector("rect"),"x"),38+side*i);
      compare(val(n,"opacity"),1);
    }
    if(task.mode==="finish"){
      const h=required("[data-horizontal]"),v=required("[data-vertical]");
      compare((val(h,"y1")-44)/3.5,16);
      compare((val(v,"x1")-val(strip,"x"))/3.5,8);
      if(t===1){
        compare((val(h,"x2")-val(h,"x1"))/3.5,16);
        compare((val(v,"y2")-val(v,"y1"))/3.5,8);
      }
    }
  }

  function latticeSolutions(t){
    const points=all("[data-parameter]");
    check(points.length===5,"missing points");
    const count=points.filter(n=>n.dataset.accepted==="yes").length;
    check(count===(task.mode==="step"?5:task.mode==="positive"?2:3),"wrong combination count");
    for(const n of points){
      const [outer,inner]=n.querySelectorAll("circle"),k=val(n,"data-parameter");
      const a=(val(outer,"cx")-91)/11,b=(162-val(outer,"cy"))/11;
      compare(a,5*k);
      compare(6*a+10*b,80);
      check(n.querySelector("[data-tex]").dataset.tex==="("+a+","+b+")","wrong coordinate");
      const ok=task.mode==="step"||(task.mode==="positive"?a>0&&b>0:a>=0&&b>=0);
      if(t===1){
        compare(val(n,"opacity"),1);
        compare(val(inner,"opacity"),ok?1:0);
      }
    }
  }

  function decimalShift(t){
    const stream=all("[data-stream]");
    check(stream.length===6&&stream.map(n=>n.querySelector("[data-tex]").dataset.tex).join("")===String(task.pair).repeat(3),"wrong period");
    for(const [i,n] of stream.entries()){
      const j=val(n,"data-stream");
      compare(i,j);
      const a=i===0?139:175+21*(i-1),b=i<2?118+21*i:175+21*(i-2);
      const p=Math.min(1,Math.max(0,(t-.24)/(.53-.24)));
      compare(n.transform.baseVal.getItem(0).matrix.e,(1-p)*a+p*b);
    }
    if(t===1)check(all("[data-tex]").at(-1).dataset.tex==="100x-x=99x="+task.pair,"wrong subtraction");
  }

  function binaryPlaces(t){
    const digits=n=>[...n.querySelectorAll("[data-tex]")].map(s=>s.dataset.tex);
    if(task.mode==="write"){
      const rows=all("[data-dividend]");
      check(rows.length===5,"missing division");
      for(const [i,n] of rows.entries()){
        const a=Math.floor(22/2**i),b=Math.floor(a/2);
        const tex=digits(n);
        check(tex[0]===String(a)&&tex[3]===String(b)&&tex[5]===String(a%2)&&tex[6]===tex[5],"wrong quotient or digit");
        compare(val(n.querySelectorAll("foreignObject")[6],"x")+16,258-37*i);
      }
    }else if(task.mode==="read"){
      const cols=all("[data-weight]");
      check(cols.length===5,"missing weight");
      for(const [i,n] of cols.entries()){
        const bit=Number("11001"[i]),weight=2**(4-i);
        check(digits(n).join(",")===[bit,weight,bit*weight].join(","),"wrong place value");
      }
    }else{
      const markers=all("[data-carry]");
      check(markers.length===4&&all("[data-result]").length===4,"missing carry");
      if(t===1)for(const [i,n] of markers.entries()){
        compare(val(n,"opacity"),1);
        compare(val(n.querySelector("foreignObject"),"x")+17.5,266-50*(i+1));
      }
    }
  }

  function coordinatePlanes(t){
    const axis=task.mode==="axis",step=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const a=axis?3*(1-step(.14,.67)):3*step(.04,.41),b=axis?2:2*step(.44,.81);
    compare(attr("[data-location]","cx"),105+37*a-18*b);
    compare(attr("[data-location]","cy"),176-23*b);
    check(all("[data-plane]").length===(axis?2:1),"missing plane");
    if(t===1){
      const names=all("[data-tex]").map(n=>n.dataset.tex);
      for(const label of ["x","y","z","O","P","xy","2","3",...axis?["Q","yz"]:[]])check(names.includes(label),"missing "+label);
    }
  }

  function integerActivity(t){
    if(task.mode==="tiles"){
      const tiles=all("[data-square]");
      check(tiles.length===35,"incomplete grid");
      for(const [i,n] of tiles.entries()){
        compare(val(n,"width"),28);compare(val(n,"height"),28);
        compare(val(n,"x"),57+28*(i%7));compare(val(n,"y"),42+28*Math.floor(i/7));
        if(t===1)compare(val(n,"opacity"),1);
      }
    }else{
      const choices=all("[data-first]");
      check(choices.length===2,"missing response");
      for(const [i,n] of choices.entries()){
        const pair=[...n.querySelectorAll("[data-hand]")];
        check(pair.length===2&&pair[0].childElementCount===i+1&&pair[1].childElementCount===2-i,"wrong reply count");
      }
    }
  }

  function sequenceSteps(t){
    const fraction=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
    const labels=node=>[...node.querySelectorAll("[data-tex]")].map(el=>el.dataset.tex);
    if(task.mode==="index"){
      const here=task.step*task.index+task.constant,next=here+task.step;
      check(labels(svg).join()===[ "n","a_n",task.index,here,task.index+1,next,"+1","+1",here+1].join(),
        "increment the index, then separately the value");
      compare(attr("[data-index]","x"),106+108*fraction(.05,.4));
      compare(attr("[data-read]","opacity"),fraction(.4,.56));
      compare(attr("[data-add]","opacity"),fraction(.63,.91));
    }else if(task.mode==="locate"){
      check(all("[data-given]").length===2,"missing input or output");
      const {index,step,constant}=task;
      for(const [i,row] of ["index","value"].entries()){
        const column=required(`[data-given="${row}"]`);
        const answer=i?(index-constant)/step:step*index+constant;
        check(labels(column).join()===[index,answer].join(),"wrong reading for "+row);
        const arrow=column.querySelector("[data-read-to]");
        const [x,origin,end]=arrow.getAttribute("d").match(/-?[\d.]+/g).map(Number);
        compare(x,i?249:152);compare(origin,i?84:48);
        compare(end,origin+(i?-35:35)*fraction(.05+.47*i,.35+.47*i));
        const solution=column.querySelector(`[data-sought="${i?"index":"value"}"]`);
        compare(val(solution,"opacity"),fraction(.35+.47*i,.46+.47*i));
        if(val(solution,"opacity")>0)compare(end,i?49:83);
      }
    }else{
      const gaps=all("[data-gap]"),terms=all("[data-term]");
      const n=task.index,dt=.88/(n-1);
      check(gaps.length===n-1&&terms.length===n,"count gaps, not terms");
      for(let i=0;i<n;i++){
        check(labels(terms[i])[0]===String(task.first+i*task.step),"gap gave the wrong term");
        if(!i)continue;
        const gap=gaps[i-1];
        check(Number(labels(gap)[0])===task.step,"wrong signed increment");
        compare(val(gap,"opacity"),fraction(dt*(i-1),dt*i-.06));
        const term=val(terms[i],"opacity");
        compare(term,fraction(dt*i-.06,dt*i+.026));
        if(term>0)compare(val(gap,"opacity"),1);
      }
    }
  }

  function sumColumns(t){
    if(task.mode==="adjacent"||task.mode==="wide"){
      const gap=task.mode==="wide"?2:1,lower=all("[data-fraction]"),columns=all("[data-cancel]");
      check(lower.length===5&&columns.length===5+gap,"fraction count");
      const slide=gap*Math.min(1,Math.max(0,(t-.12)/.42));
      for(const [i,n] of lower.entries()){
        compare(val(n,"data-fraction"),i+1+gap);
        compare(val(n.querySelector("foreignObject"),"x")+22,(i+slide+.5)*336/columns.length);
      }
      for(const [i,n] of columns.entries()){
        check(n.dataset.cancel===String(i>=gap&&i<5),"unmatched sign");
        if(val(n,"opacity")>0)compare(slide,gap);
        if(t===1)compare(val(n,"opacity"),1);
      }
      return;
    }
    if(task.mode==="twice"||task.mode==="half"){
      const lower=all("[data-weight]"),result=all("[data-difference]");
      check(lower.length===5&&result.length===6,"missing coefficient");
      const slide=Math.min(1,Math.max(0,(t-.12)/.38));
      if(attr("[data-factor]","opacity")>0)compare(slide,1);
      if(t===1)compare(attr("[data-factor]","opacity"),1);
      for(const [i,n] of lower.entries()){
        compare(val(n,"data-weight"),i+1);
        compare(val(n.querySelector("foreignObject"),"x")+22,84+(i+slide)*47);
      }
      for(const [i,n] of result.entries()){
        compare(val(n,"data-difference"),i<5?1:-5);
        if(val(n,"opacity")>0)compare(slide,1);
        if(t===1)compare(val(n,"opacity"),1);
      }
      return;
    }
    const reverse=task.mode==="reverse",lower=all("[data-lower]"),result=all("[data-result]");
    const shift=reverse?0:Math.min(1,Math.max(0,(t-.21)/.33));
    const expected=reverse?[11,9,7,5,3]:[-4,8,-16,32,-64];
    check(lower.length===5&&result.length===(reverse?5:6),"missing sum column");
    for(const [i,n] of lower.entries()){
      compare(val(n,"data-lower"),expected[i]);
      compare(val(n.querySelector("foreignObject"),"x")+22,60+(i+.5+shift)*294/(reverse?5:6));
    }
    for(const [i,n] of result.entries()){
      compare(val(n,"data-result"),reverse?14:[2,0,0,0,0,64][i]);
      if(val(n,"opacity")>0)check(reverse||shift===1,"difference before alignment");
      if(t===1)compare(val(n,"opacity"),1);
    }
  }

  function sumPieces(t){
    if(task.mode!=="cube"){
      const values=all("[data-summand]");
      check(values.length===4,"inclusive index bounds");
      for(const [i,n] of values.entries()){
        compare(val(n,"data-summand"),task.mode==="constant"?5:5+2*i);
        if(i)check(val(n,"opacity")<=val(values[i-1],"opacity"),"summand out of order");
        if(t===1)compare(val(n,"opacity"),1);
      }
    }else{
      const strip=required("[data-strip]"),m=strip.getScreenCTM();
      const transform=svg.getScreenCTM().inverse().multiply(m);
      const points=[[152,34],[202,34],[202,134],[152,134]].map(([x,y])=>new DOMPoint(x,y).matrixTransform(transform));
      for(const [i,p] of points.entries()){
        const q=points[(i+1)%4];
        compare(Math.hypot(p.x-q.x,p.y-q.y),i%2?100:50);
        check(p.x>=151.999&&p.x<=314.001&&p.y>=22&&p.y<=184.001,"strip outside diagram or in old square");
        check(p.y<=134.001||p.x>=201.999,"strip crosses base");
        if(t===1){compare(p.x,[302,302,202,202][i]);compare(p.y,[134,184,184,134][i]);}
      }
    }
  }
  function recurrenceSteps(t){
    if(task.mode==="positive"||task.mode==="negative"){
      const neg=task.mode==="negative",origin=neg?144:78,unit=neg?9.5:27;
      const rows=all("[data-delta]"),delta=neg?[4,-8,16]:[2,4,8];
      check(rows.length===3,"three directed changes");
      const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
      for(const [i,row] of rows.entries()){
        const d=delta[i],a=.06+.443*(i-1),u=i?phase(a,a+.13):1,v=i?phase(a+.13,a+.36):1;
        compare(val(row,"data-delta"),d);
        const line=row.querySelector("[data-change]");
        const [x0,y0,x1]=line.getAttribute("d").match(/-?[\d.]+(?:e[+-]?\d+)?/gi).map(Number);
        compare(x0,origin);compare(y0,41+57*i-(1-u)*57);
        compare(x1,origin+unit*(i?(1-v)*delta[i-1]+v*d:d));
        compare(val(line,"opacity"),u);
        const group=row.querySelector("[data-final]");
        if(val(group,"opacity")>0)compare(v,1);
        if(t===1)compare(val(group,"opacity"),1);
      }
      return;
    }
    if(task.mode==="constant"){
      const groups=all("[data-sums]"),shift=4*Math.min(1,Math.max(0,(t-.12)/.58));
      check(groups.length===2,"paired partial sums");
      for(const [i,g] of groups.entries()){
        const terms=g.querySelectorAll("[data-interval]");
        compare(terms.length,3);
        let cursor=48;
        for(const [j,n] of terms.entries()){
          compare(val(n,"x"),cursor);
          compare(val(n,"width"),13*(2*j+3+(!j?i*shift:0)));
          cursor+=val(n,"width");
          compare((cursor-48)/13,(j+1)**2+2*(j+1)+i*shift);
        }
      }
      return;
    }
    if(task.mode==="rules"){
      const a=all("[data-value]"),ops=all("[data-operation]");
      check(a.length===6&&ops.length===4,"recurrence inputs");
      for(const [i,n] of a.entries()){
        const old=i%3?val(a[i-1],"data-value"):0;
        compare(val(n,"data-value"),i%3?(i<3?old+6:2*old+1):5);
        if(i%3&&val(n,"opacity")>0)compare(val(a[i-1],"opacity"),1);
        if(t===1)compare(val(n,"opacity"),1);
      }
      for(const [i,n] of ops.entries()){
        check(n.dataset.operation===(i<2?"add":"multiply-add"),"operation row");
        if(t===1)compare(val(n,"opacity"),1);
      }
      return;
    }
    const filled=new Set(["0,0"]),layers=all("[data-layer]");
    check(layers.length===3,"odd layers");
    for(const [j,n] of layers.entries()){
      const k=j+1,units=n.querySelectorAll("[data-unit]");
      compare(val(n,"data-layer"),k);
      compare(units.length,2*k+1);
      if(j&&val(n,"opacity")>0)compare(val(layers[j-1],"opacity"),1);
      if(t===1)compare(val(n,"opacity"),1);
      for(const u of units){
        compare(val(u,"width"),36);compare(val(u,"height"),36);
        const x=(val(u,"x")-82)/36,y=(val(u,"y")-45)/36;
        check(Number.isInteger(x)&&Number.isInteger(y)&&Math.min(x,y)>=0,"unit coordinates");
        compare(Math.max(x,y),k);
        filled.add([x,y].join(","));
      }
      compare(filled.size,(k+1)**2);
    }
  }
  function scoreCards(t){
    if(task.mode==="eighths"){
      const ends=all("[data-end]"),middle=required("[data-middle]"),cuts=all("[data-cut]");
      compare(ends.length,2);
      compare(val(ends[0],"data-end"),-task.value);
      compare(val(ends[1],"data-end"),task.value);
      const unit=val(ends[0].querySelector("rect"),"width");
      compare(val(ends[1].querySelector("rect"),"width"),unit);
      compare(val(middle,"width"),6*unit);
      compare(cuts.length,5);
      for(const [i,line] of cuts.entries()){
        compare(val(line,"x1"),val(middle,"x")+unit*(i+1));
        compare(val(line,"x2"),val(line,"x1"));
        compare(val(line,"y1"),val(middle,"y"));
        compare(val(line,"y2")-val(line,"y1"),val(middle,"height")*Math.min(1,Math.max(0,(t-.22)/.36)));
      }
      return;
    }
    if(task.mode==="shift"){
      const rows=all("[data-row]");
      check(rows.length===2,"two transformations");
      for(const [i,row] of rows.entries()){
        const c=156+i*63*Math.min(1,Math.max(0,(t-.13)/.66));
        const lines=row.querySelectorAll("[data-half]");
        compare(lines.length,2);
        for(const h of lines){
          compare(val(h,"x1"),c);
          compare(val(h,"x2")-c,81*val(h,"data-half"));
          compare(val(h,"y1"),val(h,"y2"));
        }
        compare(val(row.querySelector("circle"),"cx"),c+81);
        compare(val(row.querySelector("rect"),"x")+5,c-81);
      }
      return;
    }
    if(task.mode==="draw"||task.mode==="replace"){
      const items=all("[data-total]");
      compare(items.length,4);
      const visible=[];
      for(const [i,item] of items.entries()){
        const x=i<2?2:8,y=i%2?8:2;
        compare(val(item,"data-total"),x+y);
        const opacity=val(item.querySelector("foreignObject").parentElement,"opacity");
        if(t===1){
          compare(opacity,task.mode==="draw"&&x===y?0:1);
          if(opacity>0)visible.push(x+y);
        }
      }
      if(t===1){
        compare(visible.reduce((a,b)=>a+b,0)/visible.length,10);
        compare(visible.reduce((sum,v)=>sum+(v-10)**2,0)/visible.length,task.mode==="draw"?0:18);
      }
      return;
    }
    if(task.mode==="boundary"){
      const cards=all("[data-card]").map(n=>val(n,"data-card"));
      check(cards.join(",")==="1,2,2,3,4,4","draw and compare the same six cards");
      const right=Number(required("[data-extra]").getAttribute("d").split("H")[1].split("V")[0]);
      const u=Math.min(1,Math.max(0,(t-.28)/.5));
      compare(right,152+50*u);
      if(t===1)compare(cards.filter(v=>v<=3).length,4);
      return;
    }
    const squares=all("[data-original]"),spread=task.mode==="spread";
    check(squares.length===4,"four equal weights");
    const unit=spread?13:8;
    let total=0;
    for(const [i,g] of squares.entries()){
      const score=[1,1,5,9][i],v=score-(spread?4:0),square=g.querySelector("[data-square]");
      compare(val(g,"data-original"),score);
      compare(val(square,"data-square"),v);
      const h=val(square,"height");
      compare(h,unit*Math.abs(v));
      compare(val(square,"width"),h*Math.min(1,Math.max(0,(t-.12)/.6)));
      total+=h*val(square,"width");
    }
    if(t===1)compare(total/(4*unit*unit),spread?11:27);
  }
  function distributionCases(t){
    if(task.mode==="boundary"){
      const bars=all("rect[data-count]");
      compare(bars.length,7);
      for(const [i,bar] of bars.entries()){
        const k=71+i;
        let choose=1;
        for(let j=1;j<=k;j++)choose*=(401-j)/j;
        const p=choose*(.2**k)*(.8**(400-k));
        compare(val(bar,"data-count"),k);
        compare(val(bar,"x"),23+44*i);compare(val(bar,"width"),44);
        compare(val(bar,"height"),2300*p);compare(val(bar,"y"),157-2300*p);
      }
      const edge=177+22*Math.min(1,Math.max(0,(t-.18)/.62));
      for(const field of ["x1","x2"])compare(attr("[data-edge-at]",field),edge);
      if(t===1)compare(edge,val(bars[3],"x")+val(bars[3],"width"));
      return;
    }
    if(task.mode==="means"){
      const groups=all("[data-sample-size]");
      compare(groups.length,2);
      for(const [i,g] of groups.entries()){
        const n=val(g,"data-sample-size"),s=4/Math.sqrt(n);
        compare(n,i?4+Math.round(12*Math.max(0,Math.min(1,(t-.13)/.68))):4);
        const bar=g.querySelector("[data-spread]");
        compare(val(bar,"x1"),180-20*s);compare(val(bar,"x2"),180+20*s);
        const points=g.querySelector("polyline").points;
        compare(points.length,161);
        for(let j=0;j<points.length;j++){
          const {x,y}=points.getItem(j);
          compare(x,20+2*j);compare(150-y,120/s*Math.exp(-n/32*((x-180)/20)**2));
        }
      }
      return;
    }
    if(task.mode==="shape"){
      const plots=all("[data-chance]");
      compare(plots.length,2);
      for(const [i,plot] of plots.entries()){
        const p=val(plot,"data-chance");
        compare(p,i?.5+Math.round(45*Math.min(1,Math.max(0,(t-.08)/.75)))/100:.5);
        const bars=[...plot.querySelectorAll("rect")];
        compare(bars.length,41);
        let mass=0,mean=0,variance=0,term=(1-p)**40;
        for(const [k,r] of bars.entries()){
          const q=val(r,"height")/390;
          compare(val(r,"x")+val(r,"width")/2,46+7*k);
          compare(val(r,"y"),149-390*q);
          compare(100*q,100*term);
          mass+=q;mean+=k*q;variance+=(k-40*p)**2*q;
          term*=(40-k)*p/((1-p)*(k+1));
        }
        compare(mass,1);compare(mean,40*p);compare(variance,40*p*(1-p));
      }
      return;
    }
    if(task.mode==="support"){
      const x=attr("[data-area]","x"),width=attr("[data-area]","width");
      compare(x,48+29*4);
      compare(width/(29*6),1/3);
      const u=Math.min(1,Math.max(0,(t-.26)/.55));
      compare(attr("[data-width]","x1"),x);
      compare(attr("[data-width]","x2"),48+29*(9-3*u));
      return;
    }
    const pairs=all("[data-pair]");
    const seen=new Set();
    compare(pairs.length,6);
    for(const cell of pairs){
      const order=[...cell.querySelectorAll("[data-red]")];
      check(order.length===4,"four draws");
      const reds=order.flatMap((n,j)=>{
        const isRed=n.dataset.red==="true";
        check(n.nextElementSibling.textContent===(isRed?"赤":"白"),"label and ball");
        return isRed?[j+1]:[];
      });
      check(reds.length===2&&reds.join(",")===cell.dataset.pair,"two red positions");
      seen.add(reds.join(","));
      if(t===1)compare(val(cell,"opacity"),1);
    }
    compare(seen.size,6);
  }
  function intervalEstimate(t){
    if(task.mode==="observations"||task.mode==="hypotheses"){
      const values=all("[data-value]");
      const observations=task.mode==="observations";
      const target=observations?[36,39,51,54]:[41,49];
      compare(values.length,target.length);
      for(const [i,node] of values.entries()){
        const v=target[i];
        compare(val(node,"data-value"),v);compare(val(node,"cx"),180+16*(v-45));
        check((Math.abs(v-45)/2.5>1.96)===observations,"interval target");
      }
      const spread=4.9*16*Math.min(1,Math.max(0,(t-.12)/.66));
      compare(attr("[data-interval]","x1"),180-spread);
      compare(attr("[data-interval]","x2"),180+spread);
      return;
    }
    if(task.mode==="size"){
      const bars=all("[data-band]");
      compare(bars.length,2);
      const ratio=Math.sqrt(task.from/task.to);
      const u=Math.min(1,Math.max(0,(t-.15)/.68));
      for(const [i,r] of bars.entries()){
        const left=val(r,"x1"),right=val(r,"x2");
        compare(left+right,444);compare(right-left,i?220*(1-u+u*ratio):220);
      }
      return;
    }
    const proportion=task.mode==="proportion",x=proportion?task.success/task.count:task.mean,
      se=Math.sqrt((proportion?x*(1-x):task.deviation**2)/task.count),delta=1.96*se;
    const u=Math.min(1,Math.max(0,(t-.08)/.68));
    const bars=all("[data-half]");
    compare(bars.length,2);
    for(const [i,b] of bars.entries()){
      const direction=i?1:-1,value=x+direction*delta;
      compare(val(b,"x1"),180);
      compare(val(b,"x2"),180+direction*delta*(proportion?3200:84)*u);
      check(b.parentElement.querySelector("g [data-tex]")&&
        [...b.parentElement.querySelectorAll("[data-tex]")].some(e=>e.dataset.tex===value.toFixed(proportion?3:2)),"rounded endpoint");
    }
  }
  function testRegion(t){
    const cut=task.mode==="two"?[-1.96,1.96]:[task.mode==="upper"?1.645:-1.645];
    const tails=all("polygon[data-cutoff]");
    compare(tails.length,cut.length);
    for(const [i,node] of tails.entries()){
      compare(val(node,"data-cutoff"),cut[i]);
      const pts=node.points;
      const a=cut[i]<0?-3.7:cut[i],b=cut[i]<0?cut[i]:3.7;
      compare(pts.getItem(0).x,180+45*a);compare(pts.getItem(pts.length-1).x,180+45*b);
      compare(pts.getItem(0).y,143);compare(pts.getItem(pts.length-1).y,143);
      for(let j=1;j<pts.length-1;j++){
        const {x,y}=pts.getItem(j);
        const z=(x-180)/45;
        compare(143-y,113*Math.exp(-(z*z)/2));
        check(cut[i]<0?z<=cut[i]+.00001:z>=cut[i]-.00001,"wrong normal tail");
      }
    }
    const x=180+45*task.z*Math.min(1,Math.max(0,(t-.17)/.61));
    compare(attr("[data-test-offset]","x1"),180);compare(attr("[data-test-offset]","x2"),x);
    compare(attr("[data-test-z]","cx"),x);compare(attr("[data-test-z]","cy"),143);
  }
  function interestBasis(t){
    const compound=task.mode==="compound";
    const years=all("[data-year]");
    compare(years.length,3);
    for(const [i,year] of years.entries()){
      const base=compound?5000*1.1**i:5000;
      const balance=compound?5000*1.1**(i+1):5000+500*(i+1);
      const nums=[...year.querySelectorAll("[data-tex]")].map(n=>Number(n.dataset.tex));
      compare(nums.length,4);
      for(const [j,expected] of [i+1,base,base*.1,balance].entries())compare(nums[j],expected);
      if(i>0){
        const link=year.querySelector("path[data-link]");
        const start=link.getPointAtLength(0),end=link.getPointAtLength(link.getTotalLength());
        compare(start.x,compound?301:105);compare(end.x,105);
        compare(start.y,56+(i-1)*66+17);compare(end.y,56+i*66-18);
        compare(val(link,"stroke-dashoffset"),1-Math.min(1,Math.max(0,(t-.26-.38*(i-1))/.22)));
      }
      if(t===1)for(const g of year.querySelectorAll("g[opacity]"))compare(val(g,"opacity"),1);
    }
  }
  function waterReadings(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="squares"){
      const parts=all("[data-gap]");
      compare(parts.length,2);
      for(const [i,node] of parts.entries()){
        const line=node.querySelector("line"),box=node.querySelector("rect");
        const error=[19,11][i]-(24-2*[4,5][i]);
        compare(val(node,"data-gap"),error);
        compare(val(line,"y1")-val(line,"y2"),19*error*phase(.09,.37));
        compare(val(box,"y"),101-19*Math.max(0,error));
        compare(val(box,"height")*val(box,"width")/(19**2),error*error*phase(.41,.79));
      }
      return;
    }
    const X=n=>46+36*n,Y=n=>177-5.8*n,read=(sel,key)=>attr("["+sel+"]",key);
    for(const [j,[minute,litres]] of [[1,22],[7,10]].entries()){
      compare(read("data-model","x"+(j+1)),X(minute));compare(read("data-model","y"+(j+1)),Y(litres));
    }
    if(task.mode==="slope"){
      compare(read("data-run","x2"),X(1+6*phase(.1,.45)));compare(read("data-run","y2"),Y(22));
      compare(read("data-fall","x2"),X(7));compare(read("data-fall","y2"),Y(22-12*phase(.5,.88)));
    }else{
      compare(read("data-time-guide","x1"),X(4));
      compare(read("data-time-guide","y2"),Y(16*phase(.05,.42)));
      compare(read("data-level-guide","y2"),Y(16));
      if(task.mode==="estimate"){
        compare(read("data-level-guide","x2"),X(4-4*phase(.43,.8)));
      }else{
        compare(read("data-residual","x2"),X(4));
        compare(read("data-residual","y1"),Y(16));compare(read("data-residual","y2"),Y(16+3*phase(.45,.79)));
      }
    }
  }
  function vectorSteps(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    function arrow(id,a,b,q){
      const g=required(`[data-vector="${id}"]`),head=g.querySelector("polygon");
      const u=b[0]-a[0],v=b[1]-a[1],d=q*Math.hypot(u,v);
      if(d<.2){check(!head,"extra arrow "+id);return;}
      const shaft=g.querySelector("line");
      compare(val(shaft,"x1"),a[0]);compare(val(shaft,"y1"),a[1]);
      const [x,y]=head.getAttribute("points").split(" ")[1].split(",").map(Number);
      compare(x,a[0]+q*u);compare(y,a[1]+q*v);
      const base=head.getAttribute("points").split(" ").map(z=>z.split(",").map(Number));
      check(u*(x-(base[0][0]+base[2][0])/2)+v*(y-(base[0][1]+base[2][1])/2)>0,"reversed head");
    }
    if(task.mode==="products"||task.mode==="orthogonal"){
      const p=phase(.12,.78);
      const values=[[2,task.mode==="products"?5:6],[-3,4]];
      values.forEach((pair,i)=>pair.forEach((n,j)=>{
        const group=required(`[data-component="${i}"] [data-factor="${j}"]`);
        const value=group.querySelector("[data-tex]").dataset.tex;
        check(value===String(n)||n===-3&&value==="(-3)","wrong component pair");
        const fo=group.querySelector("foreignObject");
        const cx=val(fo,"x")+val(fo,"width")/2,cy=val(fo,"y")+val(fo,"height")/2;
        compare(cx,(i?264:111)+(j?30:i?-43:-30)*p+(j?1:-1)*19*Math.sin(Math.PI*p));
        compare(cy,(j?89:34)*(1-p)+159*p);
      }));
    }else if(task.mode==="project"){
      const y=158-6*29*Math.sin(2*Math.PI/3);
      arrow("a",[171,158],[316,158],1);arrow("b",[171,158],[84,y],1);
      compare(attr("[data-plumb]","y2"),y+(158-y)*phase(.08,.5));
      arrow("result",[171,158],[171+6*29*Math.cos(2*Math.PI/3),158],phase(.49,.93));
    }else if(task.mode==="scale"){
      const p=phase(.08,.76),k=1-3*p;
      arrow("a",[214,91],[295,118],1);
      arrow("result",[214,91],[214+81*k,91+27*k],1);
    }else if(task.mode==="parallel"){
      const k=1+phase(.08,.76);
      arrow("b",[60,145],[252,49],1);
      arrow("result",[60,145],[60+96*k,145-32*k],1);
    }else if(task.mode==="length"||task.mode==="unit"){
      const unit=task.mode==="unit";
      if(unit)arrow("result",[48,28],[108,172],(13-12*phase(.28,.75))/13);
      else arrow("result",[148,34],[208,178],phase(.55,.96));
      if(unit){
        arrow("zoom",[208,52],[258,172],1);
        const ticks=all("[data-unit]");
        check(ticks.length===12,"thirteen equal lengths");
        ticks.forEach((e,i)=>{
          const p=e.getPointAtLength(e.getTotalLength()/2);
          compare(Math.hypot(p.x-48,p.y-28),12*(i+1));
        });
      }
    }else if(["inbound","outbound"].includes(task.mode)){
      const a=[197,168],b=[163,32],reverse=task.mode==="inbound",f=reverse?b:a,h=reverse?a:b,k=[h[0],f[1]];
      arrow("x",f,k,phase(.04,.28));arrow("y",k,h,phase(.28,.63));arrow("result",f,h,phase(.63,.96));
    }else{
      const diff=task.mode==="difference",p=diff?0:phase(.08,.55),o=[155,170];
      const pt=(x,y)=>[155+45*x,170-45*y];
      arrow("a",o,pt(3,1),1);arrow("b",pt(3*p,p),pt(-2+3*p,2+p),1);
      arrow("result",diff?pt(-2,2):o,diff?pt(3,1):pt(1,3),phase(diff?.18:.58,.95));
    }
  }
  function vectorSection(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="similar"){
      const k=phase(.06,.79)*2/3;
      const x=attr('[data-mid="m"]',"cx"),u=attr('[data-mid="n"]',"cx");
      const y=attr('[data-mid="m"]',"cy"),v=attr('[data-mid="n"]',"cy");
      compare(x,110-74*k);compare(y,25+142*k);compare(v,y);compare((u-x)/31,9*k);
      return;
    }
    if(task.mode==="rhombus"){
      const k=.55+.45*phase(.12,.82);
      const [o,a,b,c]=required("[data-shape]").getAttribute("points").split(" ").map(p=>p.split(",").map(Number));
      const dot=(b[0]-o[0])*(c[0]-a[0])+(b[1]-o[1])*(c[1]-a[1]);
      compare(dot/155**2,k*k-1);
      check(!!svg.querySelector("[data-square]")===(k===1),"premature right angle");
      [["sum",b],["difference",c]].forEach(([key,tip])=>{
        const [x,y]=required(`[data-${key}] polygon`).getAttribute("points").split(" ")[1].split(",").map(Number);
        compare(x,tip[0]);compare(y,tip[1]);
      });
      return;
    }
    const outside=task.mode==="outside";
    if(outside||task.mode==="inside"){
      const scale=276/(outside?12:8),step=(outside?4:2)*scale;
      const b=42+8*scale,p=42+3*step;
      compare(attr('[data-section="b"]',"cx"),b);compare(attr('[data-section="p"]',"cx"),p);
      compare((p-42)/Math.abs(b-p),3);
      const bars=all("[data-part]");
      check(bars.length===4,"3:1 ratio");
      bars.forEach((e,i)=>{
        const q=i===3?phase(.45,.85):phase(.03+i*.11,.27+i*.11);
        compare(val(e,"x"),i===3&&outside?p-q*step:42+step*i);compare(val(e,"width"),q*step);
      });
    }else{
      const centroid=task.mode==="centroid",p=phase(.04,.62),q=phase(.64,.97);
      const x=116+19*(centroid?4-2*p:8-4*p),y=184-19*(centroid?5-p:2+3*p);
      compare(attr("[data-moving]","cx"),x);compare(attr("[data-moving]","cy"),y);
      if(!centroid){
        compare(attr("[data-mate]","cx")+x,2*(116+19*4));compare(attr("[data-mate]","cy")+y,2*(184-19*5));
      }
      if(q>.02){
        const [tx,ty]=required("[data-position] polygon").getAttribute("points").split(" ")[1].split(",").map(Number);
        compare(tx,116+(x-116)*q);compare(ty,184+(y-184)*q);
      }
    }
  }
  function vectorRoutes(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="whole"||task.mode==="between"){
      const k=task.mode==="whole"?-1+phase(.04,.27)+phase(.37,.6)+phase(.7,.93):phase(.04,.5)-.5*phase(.63,.93);
      compare(attr("[data-current]","cx"),136+82*k);compare(attr("[data-current]","cy"),74+41*k);
    }else if(task.mode==="segment"){
      const k=phase(.02,.5)+phase(.66,.94)/3;
      compare(attr("[data-current]","cx"),52+31*6*k);compare(attr("[data-current]","cy"),154-31*3*k);
      compare(required("[data-extra]").getTotalLength(),31*Math.hypot(6,3)*Math.max(k-1,0));
    }else if(task.mode==="meet"){
      const p=phase(.08,.81);
      for(const [id,x,y] of [["l",6*2*p/3,3*2*p/3],["m",6-6*p/3,6*p/3]]){
        const point=required(`[data-on="${id}"]`);
        compare(val(point,"cx"),97+26*x);compare(val(point,"cy"),183-26*y);
      }
    }else{
      const aligned=task.mode==="dependent",moves=all("[data-step]");
      const pt=i=>aligned?[140+24*i,179-48*i]:[43+31*(i+Math.max(i-3,0)),164-31*(Math.min(i,3)-Math.max(i-3,0))];
      check(moves.length===(aligned?3:5),"number of displacements");
      const head=(g,a,b,p)=>{
        const [x,y]=g.querySelector("polygon").getAttribute("points").split(" ")[1].split(",").map(Number);
        compare(x,a[0]+(b[0]-a[0])*p);compare(y,a[1]+(b[1]-a[1])*p);
      };
      moves.forEach((g,i)=>{const k=phase(.03+.18*i,.23+.18*i);if(k>.01)head(g,pt(i),pt(i+1),k)});
      if(aligned&&t>.64)head(required("[data-replacement]"),pt(1),pt(3),phase(.63,.94));
    }
  }
  function spaceSteps(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="difference"||task.mode==="dot"){
      const dot=task.mode==="dot",k=phase(.1,.74);
      const pairs=dot?[[3,2],[1,-3],[-2,3]]:[[6,1],[2,-1],[-4,3]];
      pairs.forEach((pair,i)=>pair.forEach((n,j)=>{
        const g=required(`[data-column="${i}"] [data-entry="${j}"]`),label=g.querySelector("foreignObject");
        const name=g.querySelector("[data-tex]").dataset.tex;
        check(name===(j&&n<0&&k>.62?"("+n+")":String(n)),"sign or entry lost");
        compare(val(label,"x")+val(label,"width")/2,[106,226,358][i]+(j?1:-1)*((i===1?(j?38:45):i===2&&!j?37:29)*k+13*Math.sin(Math.PI*k)));
        compare(val(label,"y")+val(label,"height")/2,(j?79:31)*(1-k)+146*k);
      }));
    }else if(task.mode==="normal"){
      const tip=name=>required("[data-"+name+"-vector] polygon").getAttribute("points").split(" ")[1].split(",").map(Number);
      const [nx,ny]=tip("normal"),[x,y]=tip("plane");
      compare(nx,133);compare(ny,130-32*3*Math.sqrt(1-.45**2));
      const u=(x-133)/32,v=(y-130)/(32*.45),k=phase(.06,.9);
      compare(u,2.1+1.6*k);compare(v,3.5-7*k);
      const a=[2,-1,0].map((d,i)=>(d*u- [2,4,5][i]*v/3)/Math.sqrt(5));
      compare(a[0]+2*a[1]-2*a[2],0);
      check(Math.hypot(...a)>0,"undefined normal angle");
      const m=required("[data-right]"),end=m.getPointAtLength(m.getTotalLength());
      compare(end.x,133+16*u/Math.hypot(u,v));compare(end.y,130+16*.45*v/Math.hypot(u,v));
    }else if(task.mode==="sphere"){
      const x=attr("[data-radius]","x2")-attr("[data-surface]","cx"),y=attr("[data-radius]","y2")-attr("[data-surface]","cy");
      compare(Math.hypot(x,y),83);compare(Math.hypot(x,y),attr("[data-surface]","r"));
      compare(Math.atan2(-y,x),Math.PI*(.88-.76*phase(.05,.9)));
    }else if(["line","plane","member"].includes(task.mode)){
      const point=(x,y,z)=>[136+72*x-42*y,188+6*x-13*y-31*z];
      if(task.mode!=="line"){
        const q=task.mode==="plane"?phase(.31,.91):1;
        const pts=required("[data-sheet]").getAttribute("points").trim().split(" ");
        check(pts.length===4,"plane corners");
        [[-.54,-.32*q],[2.38,-.32*q],[2.38,1.4*q],[-.54,1.4*q]].forEach(([s,t],i)=>{
          const p=point(s,t,1+s+t);pts[i].split(",").forEach((v,j)=>compare(+v,p[j]));
        });
      }
      if(task.mode!=="plane"){
        const s=task.mode==="line"?-1+phase(.03,.26)+phase(.34,.58)+phase(.66,.92):2*phase(.05,.44);
        const u=task.mode==="member"?phase(.56,.92):0;
        const p=point(s,u,1+s+u);compare(attr("[data-location]","cx"),p[0]);compare(attr("[data-location]","cy"),p[1]);
      }
    }else if(task.mode==="divide"){
      [[-1,5],[2,5],[4,1]].forEach(([a,b],i)=>{
        const g=required(`[data-axis="${i}"]`),tip=g.querySelector("polygon");
        check([...g.querySelectorAll("[data-tex]")].map(v=>v.dataset.tex).join()===["xyz"[i],a,b,[3,4,2][i]].join(),"wrong section coordinate");
        const move=36*(b-a)*2/3*phase(.06,.83);
        if(Math.abs(move)<.2){check(!tip,"premature section arrow");return;}
        const [x,y]=tip.getAttribute("points").split(" ")[1].split(",").map(Number);
        compare(x,129+36*a+move);compare(y,38+73*i);
        const base=tip.getAttribute("points").split(" ")[0].split(",").map(Number);
        check((x-base[0])*(b-a)>0,"reversed section arrow");
      });
    }else if(task.mode==="median"){
      for(const [key,a,b,c] of [["cx",146,296,83],["cy",37,178,139]]){
        compare(attr("[data-midpoint]",key),(b+c)/2);
        compare(attr("[data-centroid]",key),a+((a+b+c)/3-a)*phase(.29,.86));
      }
    }else if(task.mode==="angle"){
      for(const [side,u,v] of [["a",180,0],["b",-60,-60]]){
        const g=required('[data-side="'+side+'"]');
        const [x,y]=g.querySelector("polygon").getAttribute("points").split(" ")[1].split(",").map(Number);
        compare(x,135+u);compare(y,138+v);
      }
      const arc=required("[data-angle]"),theta=3*Math.PI*phase(.13,.83)/4;
      const end=arc.getPointAtLength(arc.getTotalLength());
      compare(end.x,135+41*Math.cos(theta));compare(end.y,138-41*Math.sin(theta));
    }else if(task.mode==="project"){
      const x=attr("[data-foot]","cx"),y=attr("[data-foot]","cy");
      compare(attr("[data-normal]","x1"),277);compare(attr("[data-normal]","y1"),136);
      compare(attr("[data-normal]","x2"),x);compare(attr("[data-normal]","y2"),y);
      compare((x-185)/23,(y-76)/15);compare((x-185)/23,4*(1-phase(.1,.78)));
    }else{
      for(const [name,a,b,k] of [["base",[45,156],[276,143],phase(.07,.35)],["up",[276,143],[276,31],phase(.42,.68)],["diagonal",[45,156],[276,31],phase(.74,.95)]]){
        const line=required("[data-"+name+"]");
        for(const [i,key] of ["x","y"].entries()){
          compare(val(line,key+"1"),a[i]);compare(val(line,key+"2"),a[i]+(b[i]-a[i])*k);
        }
      }
    }
  }
  function complexSteps(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="angle"||task.mode==="line"){
      const b=required("[data-reference] circle"),c=required("[data-ratio] circle");
      const x=val(b,"cx")-149,y=100-val(b,"cy"),u=val(c,"cx")-149,v=100-val(c,"cy");
      const r2=x*x+y*y,line=task.mode==="line";
      compare((x*u+y*v)/r2,line?-1.5:1);compare((x*v-y*u)/r2,line?0:-1);
      compare(Math.sqrt(r2),64-32*phase(.61,.87));compare(Math.atan2(y,x),(1-phase(.14,.61))*Math.PI/2);return;
    }
    if(task.mode==="circle"){
      const a=2*Math.PI*phase(.06,.88),theta=-Math.PI/4-a;
      const x=(attr("[data-radius-end]","cx")-125)/25,y=(60-attr("[data-radius-end]","cy"))/25;
      compare(x,2+3*Math.cos(theta));compare(y,-2+3*Math.sin(theta));
      compare((x-2)**2+(y+2)**2,9);
      compare(Number.parseFloat(required("[data-trace]").getAttribute("stroke-dasharray")),75*a);return;
    }
    if(task.mode==="bisector"){
      const x=attr("[data-between]","cx"),y=attr("[data-between]","cy");
      compare((x-74)/24,5);compare(y,196-161*phase(.07,.86));
      const legs=all("[data-leg]");check(legs.length===2,"distance pair");
      const lengths=legs.map((l,i)=>{
        compare((val(l,"x1")-74)/24,2+6*i);compare((74-val(l,"y1"))/24,-2);
        compare(val(l,"x2"),x);compare(val(l,"y2"),y);return Math.hypot(x-val(l,"x1"),y-val(l,"y1"));
      });compare(lengths[0],lengths[1]);return;
    }
    if(task.mode==="center"){
      const k=phase(.08,.85),h=task.stage===0?1-k:task.stage===1?0:k;
      const angle=(task.right?-1:1)*Math.PI/2*(task.stage===0?0:task.stage===1?k:1);
      const unit=task.right?24:28,x=177-unit*h,y=(task.right?117:175)-unit*h;
      compare(attr("[data-pivot]","cx"),x);compare(attr("[data-pivot]","cy"),y);
      const u=(attr("[data-turn-tip]","cx")-x)/unit,v=(y-attr("[data-turn-tip]","cy"))/unit;
      compare(u*u+v*v,13);
      compare(3*u+2*v,13*Math.cos(angle));compare(3*v-2*u,13*Math.sin(angle));return;
    }
    if(task.mode==="power"||task.mode==="inverse"){
      const k=4*phase(.05,.9),angle=(task.mode==="power"?1:-1)*k*Math.PI/4;
      compare(attr("[data-power-row]","y"),32+39*k);
      compare(attr("[data-power-angle]","cx"),91+65*Math.cos(angle));
      compare(attr("[data-power-angle]","cy"),125-65*Math.sin(angle));return;
    }
    if(task.mode==="positive"||task.mode==="negative"){
      const sign=task.mode==="positive"?1:-1;
      const theta=(sign===1?0:phase(0,.21))*Math.PI/3+phase(.24,.87)*4*Math.PI/3;
      compare(attr("[data-root-tip]","cx"),178+72*Math.cos(theta));compare(attr("[data-root-tip]","cy"),110-72*Math.sin(theta));
      const roots=all("[data-root] circle");
      check(roots.length===3,"there must be three marked cube roots");
      roots.forEach((p,i)=>{
        const x=(val(p,"cx")-178)/24,y=(110-val(p,"cy"))/24;
        compare(x**3-3*x*y*y,27*sign);compare(3*x*x*y-y**3,0);
        for(const q of roots.slice(0,i))compare(Math.hypot(val(p,"cx")-val(q,"cx"),val(p,"cy")-val(q,"cy")),72*Math.sqrt(3));
      });return;
    }
    if(task.mode==="multiply"||task.mode==="divide"){
      const a=(task.mode==="divide"?-1:1)*Math.PI/2*phase(.12,.78);
      compare(attr("[data-long]","x2"),162+72*Math.cos(a));compare(attr("[data-long]","y2"),104-72*Math.sin(a));
      compare(attr("[data-product]","cx"),162+24*(3*Math.cos(a)+Math.sin(a)));
      compare(attr("[data-product]","cy"),104-24*(3*Math.sin(a)-Math.cos(a)));return;
    }
    if(task.mode==="product"||task.mode==="quotient"){
      const div=task.mode==="quotient",k=phase(.05,.39),u=phase(.42,.86);
      const angle=Math.PI*(div?(4-u):(1+2*u))/6,r=22*(div?(6-3*k):(3+3*k));
      compare(attr("[data-product]","cx"),173+r*Math.cos(angle));compare(attr("[data-product]","cy"),180-r*Math.sin(angle));return;
    }
    if(task.mode==="quadrant"||task.mode==="axis"){
      const axis=task.mode==="axis",a=Math.PI*(axis ? .5 : 1.25)*phase(.22,.78),r=axis?64:54*Math.SQRT2;
      const pos=required("[data-direction]");
      compare(val(pos,"cx"),183+r*Math.cos(a));compare(val(pos,"cy"),110-r*Math.sin(a));return;
    }
    if(task.mode==="turns"){
      const a=Math.PI*phase(.06,.85);
      const points=all("[data-turn]");
      check(points.length===2,"paired half-turns");
      for(const dot of points){
        compare(val(dot,"cx"),178+72*Math.cos(a));compare(val(dot,"cy"),110-val(dot,"data-turn")*72*Math.sin(a));
      }
      return;
    }
    const distance=task.mode==="distance",u=phase(.12,.72);
    const a=required("[data-result]");
    compare(val(a,"cx"),distance?158-99*u:290-132*phase(.05,.38));
    compare(val(a,"cy"),distance?81-33*u:180-99*phase(.4,.7));
    if(distance){
      const p=required("[data-connector] circle");
      compare(val(p,"cx"),290-99*u);
      compare(val(p,"cy"),180-33*u);
      compare(Math.hypot(val(a,"cx")-val(p,"cx"),val(a,"cy")-val(p,"cy")),165);
    }
  }
  function conicSteps(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="ellipse"){
      const vertical=task.vertical,k=phase(.08,.64),unit=vertical?17:21;
      const {a,b}=task,angle=Math.acos(b/a)*k;
      const ends=all("[data-focal-sweep]");check(ends.length===2,"focal pair");
      const rx=attr("ellipse","rx"),ry=attr("ellipse","ry");
      compare(rx,unit*(vertical?b:a));compare(ry,unit*(vertical?a:b));
      for(const p of ends){
        const x=(val(p,"cx")-178)/unit,y=(122-val(p,"cy"))/unit;
        const [s,r]=vertical?[y,x]:[x,y];
        compare(Math.hypot(s,r-b),a);compare(s,val(p,"data-focal-sweep")*a*Math.sin(angle));
        compare(r,b-a*Math.cos(angle));
        if(k===1){compare(r,0);compare(s*s,a*a-b*b)}
      }
      return;
    }
    if(task.mode==="hyperbola"){
      const {a,b,vertical}=task,unit=16.5,c=Math.hypot(a,b);
      const axis=(x,y)=>vertical?[(122-y)/unit,(x-178)/unit]:[(x-178)/unit,(122-y)/unit];
      const [s,r]=axis(attr("rect","x")+attr("rect","width"),attr("rect","y"));
      compare(s,a);compare(r,b);
      const curves=all("polyline[data-branch]");check(curves.length===2,"both branches");
      for(const curve of curves){
        const sign=val(curve,"data-branch");
        for(let i=0;i<=96;i+=12){
          const point=curve.points.getItem(i),[p,q]=axis(point.x,point.y);
          compare(p,sign*a*Math.hypot(1,q/b));
        }
      }
      if(task.view==="focus"){
        const [p,q]=axis(attr("[data-arm]","x2"),attr("[data-arm]","y2"));
        compare(Math.hypot(p,q),c);compare(Math.atan2(q,p),Math.atan2(b,a)*(1-phase(.18,.77)));
        const pair=all("[data-hyperbola-focus]");check(pair.length===2,"both foci");
        for(const f of pair){
          const [x,y]=axis(val(f,"cx"),val(f,"cy"));
          compare(x,val(f,"data-hyperbola-focus")*c);compare(y,0);
        }
      }else{
        const lines=all("[data-asymptote]");check(lines.length===2,"two asymptotes");
        for(const l of lines){
          const x=val(l,"x2"),y=val(l,"y2");
          compare(x+val(l,"x1"),356);compare(y+val(l,"y1"),244);
          compare((122-y)/(x-178),val(l,"data-asymptote")*(vertical?a/b:b/a));
          compare(Math.abs(122-y),unit*(vertical?a:b)*(1-phase(.24,.86))+102*phase(.24,.86));
        }
      }
      return;
    }
    if(task.mode==="move-parabola"||task.mode==="return-point"){
      const curve=task.mode==="move-parabola",unit=curve?24:22;
      const {h,k,p,rx,ry}=task,progress=phase(.09,curve ? .78 : .47);
      const x=196+unit*h*progress,y=118-unit*k*progress;
      compare(attr("[data-moving-center]","cx"),x);compare(attr("[data-moving-center]","cy"),y);
      if(curve){
        compare(attr("[data-focus]","cx"),x+unit*p);compare(attr("[data-focus]","cy"),y);
        compare(attr("[data-line]","x1"),x-unit*p);compare(attr("[data-line]","x2"),x-unit*p);
        const points=required("[data-shift]").points;
        for(let i=0;i<=84;i+=7){
          const q=points.getItem(i);
          compare(((y-q.y)/unit)**2,4*p*(q.x-x)/unit);
        }
      }else{
        for(const [key,num] of Object.entries({cx:x,cy:y,rx:rx*unit,ry:ry*unit}))compare(attr("[data-moving-ellipse]",key),num);
        compare(attr("[data-p]","cx"),196);compare(attr("[data-p]","cy"),118+ry*unit);
        compare(attr("[data-q]","cx"),x);compare(attr("[data-q]","cy"),y+ry*unit);
        if(t>=.87){
          const tip=required("polygon").points.getItem(1);
          compare(tip.x,196);compare(tip.y,118+ry*unit);
        }
      }
      return;
    }
    if(task.mode==="circle-cut"){
      const unit=21,h=task.x===3?1+2*phase(0,.79):3+phase(0,.35)+phase(.56,.85);
      compare(attr("[data-rim]","r"),4*unit);
      const hits=all("[data-hit]"),x=136+unit*h;
      compare(attr("[data-cut]","x1"),x);compare(attr("[data-cut]","x2"),x);
      check(hits.length===(h<4?2:h===4?1:0),"real intersections");
      for(const hit of hits){
        compare(val(hit,"cx"),x);compare(h*h+((122-val(hit,"cy"))/unit)**2,16);
      }
      if(hits.length===2)compare(val(hits[0],"cy")+val(hits[1],"cy"),244);
      return;
    }
    if(task.mode==="right-tangent"||task.mode==="root-line"){
      const progress=1-(1-phase(.08,.85))**2;
      if(task.mode==="right-tangent"){
        const x=1+2*progress,hits=all("[data-hit]");
        compare(attr("[data-oval]","rx"),108);compare(attr("[data-oval]","ry"),72);
        compare(attr("[data-cut]","x1"),145+36*x);compare(attr("[data-cut]","x2"),145+36*x);
        check(hits.length===(x===3?1:2),"right-hand contact");
        for(const hit of hits){
          compare(val(hit,"cx"),145+36*x);
          compare((x/3)**2+((122-val(hit,"cy"))/72)**2,1);
        }
      }else{
        const k=2+progress,coord=(x,y)=>[(x-88)/17,(165-y)/17];
        const [a,b]=coord(attr("[data-fixed]","cx"),attr("[data-fixed]","cy"));
        compare(a,9);compare(b,6);
        const [x,y]=coord(attr("[data-second]","cx"),attr("[data-second]","cy"));
        compare(y,4*k-6);compare(y*y,4*x);compare(x,9+k*(y-6));
        for(const j of [1,2]){
          const [x,y]=coord(attr("[data-turning]","x"+j),attr("[data-turning]","y"+j));
          compare(x,9+k*(y-6));
        }
      }
      return;
    }
    if(task.mode==="stretch-tangent"){
      const progress=task.restore?phase(.10,.83):0,rx=43*(1+2*progress),ry=43;
      compare(attr("[data-scaled-oval]","rx"),rx);compare(attr("[data-scaled-oval]","ry"),ry);
      compare(attr("[data-contact]","cx"),158+rx*4/5);compare(attr("[data-contact]","cy"),121-ry*3/5);
      for(const j of [1,2]){
        const x=(attr("[data-tangent]","x"+j)-158)/rx,y=(121-attr("[data-tangent]","y"+j))/ry;
        compare(x*4+y*3,5);
      }
      const r=task.restore?1:phase(.06,.43);
      compare(attr("[data-radius]","x2"),158+r*rx*4/5);compare(attr("[data-radius]","y2"),121-r*ry*3/5);
      return;
    }
    const axis=task.vertical?"y":"x",other=task.vertical?"x":"y";
    const c=task.vertical?108:178,normal=task.vertical?178:108,sign=task.vertical?-1:1;
    const scale=45/Math.abs(task.p),u=scale*sign*task.p;
    compare(attr("[data-focus]","c"+axis),c+u*phase(.05,.43));
    compare(attr("[data-foot]","c"+axis),c-u*phase(.05,.43));
    for(const dot of ["[data-focus]","[data-foot]"])compare(attr(dot,"c"+other),normal);
    for(const n of [1,2])compare(attr("[data-directrix]",axis+n),c-u);
    compare(attr("[data-directrix]",other+1)+attr("[data-directrix]",other+2),2*normal);
    const points=required("[data-parabola]").points;
    check(points.length===81,"sampled parabola");
    for(const i of [0,13,26,40,56,67,80]){
      const p=points.getItem(i),x=(p.x-178)/scale,y=(108-p.y)/scale;
      const [s,r]=task.vertical?[y,x]:[x,y];
      compare(Math.hypot(s-task.p,r),Math.abs(s+task.p));
    }
  }
  function parametricSteps(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="bounded"){
      const {low,high,shift,includeLow}=task;
      const a=Math.min(0,low+shift),b=Math.max(0,high+shift);
      const height=u=>54+139*(b-u-shift)/(b-a),x=u=>131+29*u*u;
      const p=phase(.06,.92),current=low+p*(high-low);
      const points=required("[data-traced]").getAttribute("d").replace(/[MQ]/g,"").trim().split(/\s+/).map(Number);
      for(const s of [0,.25,.5,.75,1]){
        const u=low+s*(current-low);
        const curve=k=>(1-s)**2*points[k]+2*s*(1-s)*points[k+2]+s*s*points[k+4];
        compare(curve(0),x(u));compare(curve(1),height(u));
      }
      compare(attr("[data-domain]","y1"),height(low));compare(attr("[data-domain]","y2"),height(high));
      const follow=svg.querySelector("[data-follow]");
      check(!!follow===(p>0&&p<1),"moving point shown on excluded endpoint");
      if(follow){
        compare(val(follow,"x1"),48);compare(val(follow,"x2"),x(current));
        for(const key of ["y1","y2"])compare(val(follow,key),height(current));
      }
      check(all("[data-limit]").length===2,"missing endpoint pair");
      for(const [i,g] of all("[data-limit]").entries()){
        const u=i?high:low,v=u+shift;
        const text=[...g.querySelectorAll("[data-tex]")].map(node=>node.dataset.tex);
        check(text.join("|")===[u,v,`(${u*u},${v})`].join("|"),"parameter, height and point");
        const points=g.querySelectorAll("circle");
        check(points.length===2,"missing endpoint");
        for(const [j,node] of points.entries()){
          compare(val(node,"cx"),j?x(u):48);compare(val(node,"cy"),height(u));
          check((node.getAttribute("fill")==="white")===(i?includeLow:!includeLow),"wrong endpoint inclusion");
        }
      }
      return;
    }
    if(task.mode==="ellipse"){
      const {half}=task,k=phase(.06,.92),limit=half?Math.PI:2*Math.PI;
      const angle=k*limit,inside=half||k<1;
      compare(attr("[data-domain]","x1"),43);compare(attr("[data-domain]","x2"),half?171:299);
      check((required("[data-end]").getAttribute("fill")==="white")===!half,"included right endpoint");
      const position=all("[data-pos]"),input=all("[data-input]");
      check(position.length===Number(inside)&&input.length===Number(inside),"no position for the excluded parameter");
      if(inside){
        compare(val(position[0],"cx"),175+88*Math.cos(angle));
        compare(val(position[0],"cy"),101-66*Math.sin(angle));
        compare(val(input[0],"cx"),43+128*angle/Math.PI);
      }
      const arrows=all("[data-direction]");
      check(arrows.length===Number(angle>=Math.PI/4)+Number(angle>=Math.PI*1.25),"direction after passage");
      for(const arrow of arrows){
        const h=val(arrow,"data-direction"),p=arrow.points;
        const [tip,left,right]=[0,1,2].map(j=>p.getItem(j));
        const dx=tip.x-(left.x+right.x)/2,dy=tip.y-(left.y+right.y)/2;
        compare(tip.x,175+88*Math.cos(h));compare(tip.y,101-66*Math.sin(h));
        compare(Math.hypot(dx,dy),14);
        check(-dx*Math.sin(h)-dy*Math.cos(h)>0,"counterclockwise arrow");
        compare(3*dx*Math.cos(h)-4*dy*Math.sin(h),0);
      }
      const route=required("[data-arc]").points;
      for(let i=0;i<=120;i+=10){
        const p=route.getItem(i),theta=angle*i/120;
        compare(p.x,175+88*Math.cos(theta));compare(p.y,101-66*Math.sin(theta));
      }
      return;
    }
    if(task.mode==="projection"||task.mode==="bearing"){
      const forward=task.mode==="projection",k=phase(.05,forward ? .55 : .80),angle=k*(forward?Math.PI/3:Math.PI);
      const cx=forward?100:178,r=forward?138:114,px=cx+r*Math.cos(angle),py=164-r*Math.sin(angle);
      compare(attr("[data-polar]","cx"),px);compare(attr("[data-polar]","cy"),py);
      compare(attr("[data-ray]","x2"),px);compare(attr("[data-ray]","y2"),py);
      if(forward){
        compare(attr("[data-height]","x1"),px);compare(attr("[data-height]","y2"),py+(164-py)*phase(.55,.8));
        compare(attr("[data-base]","x2"),cx+(px-cx)*phase(.55,.8));compare(attr("[data-base]","y1"),164);
      }else if(k>=.75){
        const tip=required("[data-direction]").points.getItem(0);
        compare(tip.x,cx-r/Math.SQRT2);compare(tip.y,164-r/Math.SQRT2);
      }
      return;
    }
    if(task.mode==="abscissa"||task.mode==="diameter"){
      const line=task.mode==="abscissa",k=phase(.07,.84),cx=line?116:92,u=line?28:27;
      const x=(attr("[data-polar]","cx")-cx)/u,y=(115-attr("[data-polar]","cy"))/u;
      const r=Math.hypot(x,y);
      compare(attr("[data-ray]","x2"),cx+u*x);compare(attr("[data-ray]","y2"),115-u*y);
      if(line){
        compare(x,3);compare(y,3*(2*k-1));
        compare(attr("[data-span]","x2"),cx+3*u);
      }else{
        const angle=Math.PI*(.5+2*k);
        compare(x,3+3*Math.cos(angle));compare(y,3*Math.sin(angle));
        compare(r*r,6*x);
        compare(attr("[data-drop]","x2"),cx+u*x);compare(attr("[data-drop]","y2"),115-u*y);
        compare(x*(6-x)-y*y,0);
        const right=all("[data-right-mark]");
        const size=.46*u*Math.min(r,Math.hypot(x-6,y));
        check(right.length===Number(size>3),"suppress degenerate right angles");
        if(right.length){
          const [a,b,c]=[0,1,2].map(i=>right[0].points.getItem(i));
          compare((a.x-b.x)*(c.x-b.x)+(a.y-b.y)*(c.y-b.y),0);
        }
        const path=required("[data-locus]").points;
        for(let j=0;j<=120;j+=15){
          const p=path.getItem(j);
          compare(Math.hypot(p.x-173,p.y-115),81);
        }
      }
      return;
    }
    const line=task.mode==="line",h=line?-3+5*phase(.07,.82):2*phase(.07,.82);
    const coords=(x,y)=>line?[(x-121)/14,(78-y)/14]:[(x-72)/25,(177-y)/25];
    const [x,y]=coords(attr("[data-pos]","cx"),attr("[data-pos]","cy"));
    compare(attr("[data-input]","cx"),line?185+42*h:72+94*h);
    compare(x,line?h+3:h*h);compare(y,line?2*h-1:h+3);
    const paths=all("polyline[data-route],polyline[data-visited],polyline[data-excluded]");
    check(paths.length===(line?2:3),"distinct excluded branch");
    for(const l of paths)for(let j=0;j<=64;j+=8){
      const p=l.points.getItem(j),[a,b]=coords(p.x,p.y);
      if(line)compare(b,2*a-7);
      else{
        compare(a,(b-3)**2);
        check(l.hasAttribute("data-excluded")?b<=3.0001:b>=2.9999,"side of vertex");
      }
      if(l.hasAttribute("data-visited")&&j===64){compare(a,x);compare(b,y)}
    }
  }
  function chartSteps(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const lerp=(a,b,k)=>a+(b-a)*k;
    if(task.mode==="trips"){
      const minutes=phase(.08,.88)*Math.max(task.ac,task.ab+task.bc);
      compare(attr("[data-direct]","cx"),42+272*Math.min(1,minutes/task.ac));
      compare(attr("[data-direct]","cy"),151);
      const k=Math.min(1,minutes/task.ab),j=Math.max(0,Math.min(1,(minutes-task.ab)/task.bc));
      compare(attr("[data-via]","cx"),42+136*(k+j));
      compare(attr("[data-via]","cy"),151-112*(k-j));
    }else if(task.mode==="roads"){
      const ends={A:[42,110],B:[178,39],C:[314,110],D:[178,181]};
      check(all("[data-vertex]").map(e=>e.dataset.vertex).join("")===(task.vertices??"ABCD"),"only the given vertices");
      const roads=all("[data-road]");
      check(roads.length===task.edges.length,"all directed roads");
      roads.forEach((edge,i)=>{
        const name=edge.dataset.road,[a,b]=name;
        check(name===task.edges[i],"wrong road");
        const [x,y0]=ends[a],[u,v0]=ends[b];
        // In the reciprocal A,C pair, the outgoing and return strokes
        // lie on opposite sides of the centreline through the vertices.
        const lane=task.edges.includes(b+a)?(a==="A"?-6:6):0;
        const y=y0+lane,v=v0+lane,d=Math.hypot(u-x,v-y);
        const line=edge.querySelector("line"),tip=edge.querySelector("path").getPointAtLength(0);
        compare(val(line,"x1"),x);compare(val(line,"y1"),y);
        for(const [p,q,r,s] of [[x,u,tip.x,"x2"],[y,v,tip.y,"y2"]]){
          compare(r,q-15*(q-p)/d);compare(val(line,s),q-27*(q-p)/d);
        }
        const first=a==="A",eligible=(first&&task.edges.includes(b+"C"))||(b==="C"&&task.edges.includes("A"+a));
        const reveal=first?phase(.04,.39):eligible?phase(.43,.83):0;
        compare(val(edge.querySelector("g").querySelector("line"),"x2"),lerp(x,val(line,"x2"),reveal));
        const path=edge.querySelector("g").querySelector("path");
        compare(val(path,"opacity"),reveal*(first&&!eligible?1-phase(.41,.59):1));
      });
    }else if(task.mode==="pairs"){
      const stops=all("[data-stop]");
      check(stops.map(e=>e.dataset.stop).join("")===(task.vertices??"ABCD"),"one column for every possible stop");
      stops.forEach((e,i)=>{
        const v=(task.vertices??"ABCD")[i],a=Number(task.edges.includes("A"+v)),b=Number(task.edges.includes(v+"C"));
        check([...e.querySelectorAll("[data-tex]")].map(t=>t.dataset.tex).join("")===v+a+b+a*b,"adjacency product "+v);
        compare(val(e.querySelector("rect"),"opacity"),phase(.08+i*.2,.21+i*.2));
      });
    }else if(task.mode==="table"){
      const row=task.whole?1-Math.floor(task.cell/2):Math.floor(task.cell/2);
      compare(attr("[data-row]","y")+23,76+50*row);
      compare(attr("[data-row]","width"),344*phase(.05,task.whole ? .8 : .38));
      if(!task.whole){
        compare(attr("[data-column]","height"),147*phase(.39,.71));
        compare(attr("[data-choice]","x")+61,148+132*(task.cell%2));
        compare(attr("[data-choice]","y")+23,76+50*row);
        compare(attr("[data-choice]","opacity"),phase(.72,.84));
      }
    }else if(task.mode==="dimensions"){
      for(const [i,slot] of all("[data-slot]").entries()){
        compare(val(slot,"opacity"),phase(.46*i+.32,.46*i+.4));
        const row=all("[data-active-row]")[i],target=all("[data-active-result]")[i];
        compare(val(target,"opacity"),val(row,"opacity"));compare(val(target,"y"),val(row,"y"));
      }
      const pairs=all("[data-pair]");check(pairs.length===6,"three contributions per cell");
      pairs.forEach((p,j)=>{
        const start=.46*Math.floor(j/3)+.1*(j%3);
        compare(val(p,"opacity"),phase(start+.05,start+.13));
        check([...p.querySelectorAll("[data-tex]")].at(-1).dataset.tex==="abcdef"[j]+"\\cdot "+"uvw"[j%3],"matrix pairing");
      });
    }else if(task.mode==="requests"){
      const items=task.items.slice().sort((a,b)=>b.count-a.count),sum=items.reduce((n,x)=>n+x.count,0);
      const bars=all("[data-bar]");check(bars.length===3,"three request categories");
      let count=0;
      const points=items.map(({count:value},i)=>{
        const rect=bars[i];
        compare(val(rect,"height"),value*15);compare(val(rect,"y"),192-15*value);
        count+=value;
        return [val(rect,"x")+val(rect,"width")/2,192-150*count/sum];
      });
      const s=2*phase(.09,.85),i=Math.min(1,Math.floor(s)),k=s-i;
      compare(attr("[data-current]","cx"),lerp(points[i][0],points[i+1][0],k));
      compare(attr("[data-current]","cy"),lerp(points[i][1],points[i+1][1],k));
      const plot=required("[data-cumulative]").points;
      for(let j=0;j<=i;j++){compare(plot.getItem(j).x,points[j][0]);compare(plot.getItem(j).y,points[j][1])}
    }else if(task.mode==="bubble"){
      const [small,large]=all("[data-size]"),ratio=val(large,"r")/val(small,"r");
      const [left,right]=all("rect");
      compare(val(left,"width"),2*val(small,"r"));compare(val(right,"height"),2*val(large,"r"));
      compare(ratio,lerp(1,Math.sqrt(task.after/task.people),phase(.09,.74)));
      if(t>=.75)compare(ratio**2,task.after/task.people);
    }else{
      const k=phase(.05,.88)*6,i=Math.min(5,Math.floor(k));
      const dots=all("[data-day]");
      check(dots.length===7,"all days");
      dots.forEach((dot,j)=>{
        compare(val(dot,"cx"),57+44*j);compare(val(dot,"cy"),192-task.visits[j]*3.75);
      });
      compare(attr("[data-current]","cx"),57+44*k);
      compare(attr("[data-current]","cy"),192-3.75*lerp(task.visits[i],task.visits[i+1],k-i));
    }
  }
  function signedSteps(t){
    const progress=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const jump=(i,x,end,k)=>{
      const n=required(`[data-jump="${i}"]`);
      compare(val(n,"data-origin"),x);
      compare(val(n,"data-tip"),x+(end-x)*k);
      const arrow=n.querySelector("polygon").points;
      compare(arrow.getItem(0).x,x+(end-x)*k);
      check((arrow.getItem(0).x-arrow.getItem(1).x)*(end-x)>=0,"arrow points against signed step");
    };
    if(task.mode==="shift"){
      const change=task.subtract?-task.term:task.term;
      if(task.subtract)jump(0,178,178+33*task.term,progress(.02,.27));
      jump(1,178,178+33*change,progress(task.subtract ? .42 : .09,.85));
      compare(attr("[data-result]","cx"),178+33*change);
    }else if(task.mode==="multiply"){
      const {value,factor}=task,u=144/Math.abs(value*factor);
      jump(0,178,178+u*value,1);
      jump(1,178,178+u*value*Math.abs(factor),progress(.09,.43));
      jump(2,178,178+u*value*factor,progress(.49,.84));
    }else{
      const n=task.whole/task.step;
      const x=i=>322-288*i/n;
      check(all("[data-jump]").length===n,"number of repeated steps");
      for(let i=1;i<=n;i++)jump(i,x(i-1),x(i),progress(.05+.84*(i-1)/n,.05+.84*i/n));
    }
  }
  function arithmeticSteps(t){
    const phase=(a,b,k=t)=>Math.min(1,Math.max(0,(k-a)/(b-a)));
    if(task.mode==="groups"){
      const {total,size,count}=task;
      const allRows=all("[data-group]"),take=all('[data-item="take"]'),keep=all('[data-item="leave"]');
      check(allRows.length===count&&take.length===count*size&&keep.length+take.length===total,"removed groups");
      const separate=phase(.36,.73);
      allRows.forEach((r,i)=>{
        compare(val(r,"x"),119+42*separate);compare(val(r,"opacity"),phase(.02+i*.09,.13+i*.09));
        const inside=take.filter(c=>val(c,"cy")>val(r,"y")&&val(c,"cy")<val(r,"y")+36);
        check(inside.length===size,"group size");
        inside.forEach(c=>check(val(c,"cx")-val(r,"x")>10&&val(c,"cx")-val(r,"x")<165,"dot outside group"));
      });
    }else if(task.mode==="square"){
      all("[data-square]").forEach((g,i)=>{
        compare(val(g.querySelector("[data-expanded]"),"opacity"),phase(i*.42+.06,i*.42+.2));
        compare(val(g.querySelector("[data-value]"),"opacity"),phase(i*.42+.26,i*.42+.38));
        const [base,firstEqual,expanded,lastEqual,value]=[...g.querySelectorAll("[data-tex]")].map(el=>el.dataset.tex);
        const factor=i?task.n+"":"(-"+task.n+")";
        check(base.includes("{"+factor+"}^2")&&expanded.split("{"+factor+"}").length===3,"incorrect scope of exponent");
        check(firstEqual==="="&&lastEqual==="="&&Number(value)===(i?-1:1)*task.n**2,"square or negative square");
        const cells=g.querySelectorAll("foreignObject");
        compare(val(cells[1],"x")+15,92);
        compare(val(cells[3],"x")+15,272);
      });
    }else if(task.mode==="sixths"){
      const slices=all("[data-slice]");
      check(slices.length===7&&all("[data-part]").length===10,"sixths");
      all("[data-numerator]").forEach((r,i)=>compare(val(r,"width"),(i?3:4)*40));
      all("[data-part]").forEach((r,i)=>compare(val(r,"opacity"),(i%5+1)%(i<5?2:3)===0?1:phase(.11,.39)));
      slices.forEach((s,i)=>{
        const k=i<4?phase(.41,.69):phase(.51,.83);
        compare(val(s,"x"),61+(i<4?i:i-4+4*k)*40);
        compare(val(s,"y"),148*k+(i<4?17:83)*(1-k));
        compare(val(s,"width"),40);
      });
    }else{
      const [a,b]=all("[data-scale]").map(n=>val(n,"width"));
      compare(b/180,2/5*(1+1.5*phase(.08,.78)));
      compare(a/b,(2/3)/(2/5));
      if(t>=.78)compare(b/180,1);
    }
  }
  function numberGroups(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="shares"){
      const groups=all("[data-bundle]"),n=task.first+task.second;
      check(groups.length===n&&all("circle").length===task.total,"all items and groups");
      groups.forEach((g,i)=>{
        const dots=[...g.querySelectorAll("circle")];
        check(dots.length===task.total/n,"equal shares");
        dots.forEach(c=>compare(val(c,"cx"),38+40*i+(i<task.first?-13:13)*phase(.39,.72)));
        compare(val(g.querySelector("rect"),"opacity"),phase(.11,.35));
      });
    }else if(task.mode==="discount"){
      const pieces=all("[data-share]"),n=100/task.percent;
      check(pieces.length===n,"discount share");
      pieces.forEach((g,i)=>{
        const rect=g.querySelector("rect"),label=g.querySelector("foreignObject");
        compare(val(rect,"x"),20+(300/n)*i+(i===n-1?17*phase(.25,.7):0));
        compare(val(label,"x")+val(label,"width")/2,val(rect,"x")+val(rect,"width")/2);
        compare(Number(label.querySelector("[data-tex]").dataset.tex),task.price/n);
      });
    }else if(task.mode==="factors"){
      check(all("[data-leaf]").length===4,"all prime leaves");
      const row=all("[data-tex]").map(e=>Number(e.dataset.tex));
      compare(row[0],row[1]*row[4]);compare(row[1],row[2]*row[3]);compare(row[4],row[5]*row[6]);
      all("[data-leaf]").forEach((g,i)=>{
        const j=Math.floor(i/2),k=phase(.34+j*.24,.56+j*.24);
        compare(val(g.querySelector("line"),"y2"),112+k*40);
        compare(Number(g.querySelector("[data-tex]").dataset.tex),task.leaves[i]);
      });
    }else{
      const boxes=all("[data-match]");
      check(boxes.length===3,"common factors");
      boxes.forEach((r,i)=>compare(val(r,"opacity"),phase(.1+.22*i,.3+.22*i)));
      all("[data-product]").forEach((g,i)=>{
        const numbers=[...g.querySelectorAll("[data-tex]")].filter((_,j)=>j%2===1);
        check(numbers.map(n=>n.dataset.tex).join(",")===[...task.shared,task.other[i]].join(","),"full factorization");
        boxes.forEach((r,j)=>compare(val(numbers[j].closest("foreignObject"),"x")+18.5,val(r,"x")+18));
      });
    }
  }
  function termGroups(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const cx=n=>val(n,"x")+val(n,"width")/2,cy=n=>val(n,"y")+val(n,"height")/2;
    if(task.mode==="distribute"){
      const p=phase(.35,.75),copies=all("[data-copy]");
      check(copies.length===task.copies,"distribute to all terms");
      copies.forEach((g,i)=>{
        const [x,c]=g.querySelectorAll("foreignObject");
        compare(cx(x),150-62*p);compare(cx(c),206+62*p);
        compare(cy(x),26+46*i);compare(cy(c),cy(x));
        check(x.querySelector("[data-tex]").dataset.tex==="x"&&c.querySelector("[data-tex]").dataset.tex===String(task.constant),"copy both terms");
      });
    }else{
      const p=phase(.08,.63),terms=all("[data-term]");
      check(terms.length===4,"all terms");
      terms.forEach((g,i)=>{
        const n=g.querySelector("foreignObject"),offset=[0,1,-1,0][i];
        check(n.querySelector("[data-tex]").dataset.tex===task.terms[i],"lost term or sign");
        compare(cx(n),46+88*(i+offset*phase(.21,.5)));
        compare(cy(n),68+44*offset*Math.sin(Math.PI*p));
      });
      for(const box of all("[data-shade]"))compare(val(box,"opacity"),phase(.65,.8));
    }
  }
  function factorGroups(t){
    const p=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const result=required("[data-result]");
    if(task.mode==="common"){
      const groups=all("[data-group]");
      check(groups.length===task.copies,"groups");
      groups.forEach(g=>{
        const dots=g.querySelectorAll("circle");
        check(dots.length===task.each,"same number in each group");
        compare(val(dots[0],"cx"),213-46*p(.2,.65));
        compare(val(g.querySelector("rect"),"opacity"),p(.6,.72));
      });
      compare(val(result,"opacity"),p(.76,.9));
    }else{
      const [[a,b],[u,v]]=task.pairs;
      check(a*b===u*v&&a+b!==task.sum&&u+v===task.sum,"one sum matches");
      compare(attr("[data-pair='1'] rect","opacity"),p(.63,.77));
      compare(val(result,"opacity"),p(.79,.93));
    }
  }
  function equationMoves(t){
    const p=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
    if(task.mode==="zero-factors"){
      all("[data-branch-root]").forEach((g,i)=>{
        const values=[...g.querySelectorAll("[data-tex]")].map(n=>n.dataset.tex);
        check(values[0]===(i?"x+4=0":"x-1=0")&&values[1]===(i?"x=-4":"x=1"),"keep both roots");
        compare(val(g.querySelector("[data-choice]"),"opacity"),p(.56+.16*i,.67+.16*i));
      });
    }else if(task.mode==="add-square"){
      const units=all("[data-unit]"),result=required("[data-square-both] [data-tex]").dataset.tex;
      const placed=!units.length;
      check(placed?t>=.64-1e-10:units.length===2&&t<=.64+1e-10,"add at the same time");
      check(result.split("{+1}").length===(placed?3:1),"both sides");
      for(const g of units)compare(val(g,"opacity"),p(.26,.34));
      compare(attr("[data-complete]","opacity"),p(.7,.88));
    }else if(task.mode==="eliminate"){
      compare(attr("[data-cancel]","opacity"),p(.12,.47));
      compare(attr("[data-cancel]","height"),46+54*p(.12,.47));
      compare(attr("[data-add]","opacity"),p(.43,.57));
    }else if(task.mode==="cost"){
      compare(attr("[data-goods]","width")/attr("[data-bag]","width"),360/20);
      compare(attr("[data-bag]","x"),304+17*p(.12,.38));
      check(all("[data-item]").length===3,"count items after subtracting fee");
      for(const g of all("[data-item] g"))compare(val(g,"opacity"),p(.5,.77));
    }else{
      const ops=({remove:["-2","\\div3"],fraction:["-1","\\times3"],isolate:["+5","\\div3"]})[task.mode];
      const steps=all("[data-op]");
      check(steps.length===2,"two operations");
      steps.forEach((g,i)=>{
        const both=[...g.querySelectorAll("[data-tex]")];
        check(both.length===2&&both.every(n=>n.dataset.tex===ops[i]),"same operation on both sides");
        compare(val(g,"opacity"),p(.07+i*.46,.15+i*.46));
        compare(attr(`[data-line="${i+1}"]`,"opacity"),p(.36+i*.46,.44+i*.46));
      });
    }
  }
  function squareChoices(t){
    const p=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
    if(task.mode==="split"){
      const grid=all("[data-grid]");
      check(grid.length===2&&all("[data-side]").length===3,"three-by-three square");
      for(const n of grid){
        const path=n.getAttribute("d").match(/-?[\d.]+(?:e-\d+)?/gi).map(Number);
        compare(path[2],174*p(.09,.46));compare(path[5],path[2]);
      }
      for(const n of all("[data-side]"))compare(val(n,"opacity"),p(.45,.63));
    }else{
      check(required("[data-square] [data-tex]").dataset.tex===String(task.root*task.root),"square");
      for(const sign of [-1,1]){
        const n=required(`[data-option="${sign}"]`);
        check(n.querySelector("[data-tex]").dataset.tex===String(sign*task.root),"both candidates");
        compare(val(n.querySelector("rect"),"opacity"),sign>0||task.mode==="both"?p(.54,.76):0);
      }
      compare(attr("[data-answer]","opacity"),p(.78,.91));
    }
  }
  function ratioTable(t){
    const p=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const {x,y}=task,inverse=task.mode==="inverse",items=all("[data-next]");
    check(x!==0&&items.length===2,"double a nonzero input");
    const [u,v]=items.map(g=>Number(g.querySelector("[data-tex]").dataset.tex));
    compare(u,2*x);compare(inverse?u*v:v/u,inverse?x*y:y/x);
    for(const g of items)compare(val(g,"opacity"),p(.5,.6));
    const labels=all("[data-change] [data-tex]").map(n=>n.dataset.tex);
    check(labels[0]==="\\times2"&&labels[1]===(inverse?"\\div2":"\\times2"),"proportional changes");
    compare(attr("[data-constant='1']","opacity"),p(.58,.72));
    compare(attr("[data-law]","opacity"),p(.76,.89));
  }
  function readingGraphs(t){
    const p=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="line"){
      const run=p(.17,.43),rise=p(.45,.74);
      compare(attr("[data-run]","x2"),118+35*run);
      compare(attr("[data-rise]","y2"),54+70*rise);
      compare(attr("[data-tip]","cx"),118+35*run);
      compare(attr("[data-tip]","cy"),54+70*rise);
      if(t===1)compare((54-attr("[data-tip]","cy"))/(attr("[data-tip]","cx")-118),-2);
    }else{
      const width=2*p(.08,.77);
      for(const sign of [-1,1]){
        const dot=required(`[data-side="${sign}"] circle`);
        const x=(val(dot,"cx")-176)/36,y=(42-val(dot,"cy"))/36;
        compare(x,sign*width);
        compare(y,-x*x);
        compare(attr("[data-level]",sign<0?"x1":"x2"),val(dot,"cx"));
        compare(attr("[data-level]",sign<0?"y1":"y2"),val(dot,"cy"));
      }
    }
  }
  function congruentTriangles(t){
    const p=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const length=n=>Math.hypot(val(n,"x2")-val(n,"x1"),val(n,"y2")-val(n,"y1"));
    if(task.mode==="correspond"){
      const groups=all("[data-match]");
      check(groups.length===2,"triangle count");
      groups.forEach((g,i)=>{
        compare(length(g.querySelector("[data-first]")),90*(i?p(.22,.4):p(.04,.22)));
        compare(length(g.querySelector("[data-second]")),108*(i?p(.65,.83):p(.47,.65)));
      });
    }else{
      const arms=all("[data-sas] [data-arm]");
      check(arms.length===2,"side lengths");
      arms.forEach((n,i)=>{
        compare(length(n),108);
        const cos=(val(n,"x2")-val(n,"x1"))/108;
        compare(Math.acos(cos)*180/Math.PI,i?102-42*p(.12,.71):60);
      });
    }
  }
  function inscribedAngle(t){
    const p=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const copies=all("[data-copy]"),{half}=task,central=task.mode==="central";
    check(copies.length===2,"two equal base angles");
    const dots=all("circle").slice(1),centers=dots.map(n=>[val(n,"cx"),val(n,"cy")]);
    const [A,B,P,O]=centers;
    for(const v of [A,B,P])compare(Math.hypot(O[0]-v[0],O[1]-v[1]),82);
    compare(A[0],P[0]);compare((A[1]+P[1])/2,O[1]);
    const measure=([x,y],[u,v],[m,n])=>{
      const a=x-u,b=y-v,c=m-u,d=n-v;
      return 180/Math.PI*Math.acos((a*c+b*d)/(Math.hypot(a,b)*Math.hypot(c,d)));
    };
    compare(measure(A,P,B),half);compare(measure(P,B,O),half);compare(measure(A,O,B),2*half);
    compare(val(copies[1],"data-start"),90+half+180*p(.44,.78));
    compare(val(copies[0],"data-start"),270);
    for(const [i,name] of ["APB","AOB"].entries()){
      const label=required(`[data-value="${name}"]`);
      compare(val(label,"opacity"),!!i===central?p(.82,.95):1);
      check(label.querySelector("[data-tex]").dataset.tex===(i?2*half:half)+"^\\circ","angle value");
    }
  }
  function pythagorasUse(t){
    const grow=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="frame"){
      compare(attr("[data-extra]","width"),46*grow(.2,.8));
      compare(attr("[data-frame]","width")-attr("[data-extra]","width"),184);
      compare(attr("[data-frame]","height"),184);
      check(required("[data-triangles]").getAttribute("d")==="M134 38H249V107H134ZM65 107H134V222H65Z","moved triangles");
      return;
    }
    const leg=task.mode==="leg",known=grow(.09,.44),unknown=grow(.52,.89);
    const a=required('[data-area="a"]'),b=required('[data-area="b"]'),c=required('[data-area="c"]').points;
    const x=val(a,"x"),y=val(a,"y"),w=val(a,"width"),h=val(b,"height");
    compare(w/task.a,h/task.b);
    compare(val(a,"height"),w*known);
    compare(val(b,"width"),h*(leg?unknown:known));
    compare(val(b,"x")+val(b,"width"),x);
    compare(val(b,"y")+val(b,"height"),y);
    const q=leg?known:unknown;
    [[x,y-h],[x+w,y],[x+w+h*q,y-w*q],[x+h*q,y-h-w*q]].forEach(([u,v],i)=>{
      compare(c[i].x,u);compare(c[i].y,v);
    });
  }
  function heightChange(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="height"){
      const triangle=required("[data-triangle]").points,drop=required("[data-height]");
      const x=85+165*phase(.1,.84);
      compare(triangle[0].x,22);compare(triangle[1].x,214);
      compare(triangle[0].y,134);compare(triangle[1].y,134);
      compare(triangle[2].x,x);compare(triangle[2].y,38);
      compare(val(drop,"x1"),x);compare(val(drop,"x2"),x);
      compare(val(drop,"y2")-val(drop,"y1"),96);
    }else{
      const pyramids=all("[data-pyramid]");
      check(pyramids.length===3,"cube pieces");
      for(const pyramid of pyramids){
        const apex=pyramid.querySelector("circle");
        compare(val(apex,"cy"),38);
        compare(val(apex,"cx"),105+(val(pyramid,"data-pyramid")===0?150*phase(.15,.78):0));
      }
      compare(attr("[data-shares]","opacity"),phase(.8,.94));
    }
  }
  function orderedCenters(t){
    const halves=task.mode==="quartiles";
    const values=halves?[2,1,5,4,8,7,11,10]:[8,3,5,4];
    const points=all("[data-observation]").map(n=>{
      const f=n.querySelector("foreignObject"),label=Number(n.querySelector("[data-tex]").dataset.tex);
      return [val(f,"x")+val(f,"width")/2,val(f,"y")+val(f,"height")/2,label];
    });
    check(points.map(p=>p[2]).join()===values.join(),"wrong data");
    if(t===0||t>=.64){
      const order=points.sort((a,b)=>a[0]-b[0]).map(p=>p[2]);
      check(order.join()===(t===0?values:values.sort((a,b)=>a-b)).join(),"wrong order");
    }
    all("[data-median]").forEach((g,i)=>{
      const result=g.querySelector("[data-tex]").dataset.tex;
      const ok=halves?[String.raw`\dfrac{2+4}2=3`,String.raw`\dfrac{8+10}2=9`]:[String.raw`\dfrac{4+5}2=4.5`];
      check(result===ok[i],"wrong two central values");
      if(t>.66){
        const ends=g.querySelectorAll("line");
        check(ends.length===2,"two values per median");
        for(const [j,l] of Array.from(ends).entries()){
          compare(val(l,"x1"),points[i*4+j+1][0]);
          if(t>=.87)compare(val(l,"x2"),(points[i*4+1][0]+points[i*4+2][0])/2);
        }
      }
    });
  }
  function countShares(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    if(task.mode==="compare"){
      const groups=all("[data-group]"),max=Math.max(...task.groups.map(row=>row.total));
      const u=phase(.22,.77),v=u*u*(3-2*u);
      check(groups.length===2,"two wholes");
      const endpoints=groups.map((g,i)=>{
        const {part,total}=task.groups[i];
        const filled=g.querySelector("[data-part]"),whole=g.querySelector("[data-whole]");
        const w=val(whole,"width"),marked=val(filled,"width");
        compare(val(filled,"x"),val(whole,"x"));
        compare(w,238*(total/max*(1-v)+v));
        compare(marked/w,part/total);
        const labels=[...g.querySelectorAll("[data-tex]")].map(n=>n.dataset.tex);
        check(labels[0]===(i?"B":"A")&&labels[1]===`\\dfrac{${part}}{${total}}`,"part and total for this group");
        check(filled.getAttribute("fill")===(task.unit==="balls"?"#b3413f":"#08776f"),"red balls or counted students");
        const ticks=[...g.querySelectorAll("line")];
        check(ticks.length===total-1,"equal units");
        ticks.forEach((line,j)=>compare(val(line,"x1"),val(whole,"x")+w*(j+1)/total));
        return val(whole,"x")+marked;
      });
      if(t>=.77){
        const lines=all("[data-aligned] line");
        check(lines.length===2,"line at shorter part and common whole");
        for(const x of ["x1","x2"]){
          compare(val(lines[0],x),Math.min(...endpoints));
          compare(val(lines[1],x),336);
        }
      }else check(!all("[data-aligned]").length,"compare marks only after scaling");
      return;
    }
    if(task.mode==="class"){
      const rows=all("[data-row]"),{part,total}=task,spacing=Math.min(34,104/(total/part-1));
      check(rows.length===total,"missing observations");
      rows.forEach((n,i)=>{
        const row=Math.floor(i/part);
        compare(val(n,"cy"),53+row*spacing-(row?0:12*phase(.46,.76)));
        compare(val(n,"fill-opacity"),.15+(row?0:.85*phase(.13,.46)));
      });
      check(all("[data-tex]").map(e=>e.dataset.tex).join()===[total,part].join(),"class size and total");
      return;
    }
    if(task.mode==="estimate"){
      const table=all("[data-estimate]");
      check(table.length===2,"both counts");
      table.forEach((n,i)=>{
        const cells=[...n.querySelectorAll("[data-tex]")].map(e=>e.dataset.tex);
        check(cells.join()===(i?String.raw`15,\times20,\text{約}\,300`:String.raw`100,\times20,2000`),"factor or estimate");
        compare(val(n.querySelector("g:last-child"),"opacity"),i?phase(.84,.94):1);
      });
      return;
    }
    const cards=task.mode==="complement",outcomes=all("[data-outcome]");
    check(outcomes.length===(cards?5:task.total),"same chance per item");
    outcomes.forEach((g,i)=>{
      const chosen=cards?i>0:i<task.part;
      const y=95-(chosen?58*phase(.16,.64):0);
      if(cards){
        compare(val(g.querySelector("rect"),"y")+30,y);
        compare(Number(g.querySelector("[data-tex]").dataset.tex),i+1);
      }else{
        const circle=g.querySelector("circle");
        compare(val(circle,"cy"),y);
        check(circle.getAttribute("fill")===(chosen?"#b3413f":"white"),"ball colour");
      }
    });
  }
  function rootGraph(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const domain=task.mode==="domain",o=domain?[139,210,28]:[174,148,24];
    const point=(cx,cy)=>[(cx-o[0])/o[2],(o[1]-cy)/o[2]];
    if(t===0||t===1){
      const curve=required("[data-radical]").points;
      check(curve.length===121,"root plot");
      for(const p of Array.from(curve)){
        const [x,y]=point(p.x,p.y);
        compare(y,domain?2+Math.sqrt(Math.max(0,4-x)):Math.sqrt(Math.max(0,2*x+8)));
      }
    }
    if(domain){
      const two=all("[data-tex]").find(node=>node.dataset.tex==="2");
      check(two&&!two.closest("[opacity]"),"height label must stay visible throughout the sweep");
      const moving=required("[data-moving]"),px=val(moving,"cx"),py=val(moving,"cy");
      const [x,y]=point(px,py);
      compare(x,4-7*phase(.12,.8));compare(y,2+Math.sqrt(Math.max(0,4-x)));
      compare(attr("[data-input]","x2"),px);
      compare(attr("[data-output]","y2"),py+(42-py)*phase(.8,.95));
      return;
    }
    const c=required("[data-root]"),l=required("[data-line]"),x=-2+6*phase(.27,.78);
    const [a,b]=point(val(c,"cx"),val(c,"cy")),[u,v]=point(val(l,"cx"),val(l,"cy"));
    compare(a,x);compare(u,x);compare(v,x);compare(b,Math.sqrt(2*x+8));
    compare(attr("[data-gap]","y2")-attr("[data-gap]","y1"),(b-v)*24);
  }
  function functionRoutes(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const seen=all("foreignObject [data-tex]").map(e=>e.dataset.tex).join(",");
    if(task.mode==="difference"){
      check(seen==="x^2-2x,+,2xh+h^2-2h,-(x^2-2x),0,+,2xh+h^2-2h","opposite pairs");
      const lines=all("[data-cancel] line");
      compare(val(lines[0],"x2"),32+96*phase(.38,.62));
      compare(val(lines[1],"x2"),16+128*phase(.38,.62));
      compare(attr("[data-remainder]","opacity"),phase(.67,.9));
      return;
    }
    const product=task.mode==="product";
    check(seen===(product?String.raw`x,f,x^2,g,x+1,\times,x^2(x+1)`:
      task.mode==="number"?"-2,g,-1,f,1,-2,f,4,g,5":"x,g,x+1,f,(x+1)^2,x,f,x^2,g,x^2+1"),"function order or result");
    const arrows=all("[data-flow]");
    check(arrows.length===(product?5:4),"number of arrows");
    arrows.forEach((g,i)=>{
      const line=g.querySelector("line"),a=val(line,"x1"),b=val(line,"y1"),j=i>>1;
      const [x,y,q]=product?[
        [99,48,phase(.09,.38)],[220,82,phase(.44,.69)],[99,152,phase(.09,.38)],[220,118,phase(.44,.69)],[284,100,phase(.73,.94)]
      ][i]:[i%2?260:118,61+95*j,i%2?phase(.26+.49*j,.44+.49*j):phase(.05+.49*j,.23+.49*j)];
      compare(val(line,"x2"),a+(x-a)*q);compare(val(line,"y2"),b+(y-b)*q);
    });
  }
  function termAndSum(t){
    const phase=(x,a,b)=>Math.min(1,Math.max(0,(x-a)/(b-a)));
    const seen=all("foreignObject [data-tex]").map(e=>e.dataset.tex).join(",");
    if(task.mode==="indices"){
      check(seen===String.raw`n,2n-1,a_n,1,2\cdot\textcolor{#08776f}{1}-1,1,2,2\cdot\textcolor{#08776f}{2}-1,3,3,2\cdot\textcolor{#08776f}{3}-1,5`,"term substitution");
      all("[data-index]").forEach((node,i)=>{
        const a=.04+.31*i;
        compare(val(node.children[1],"opacity"),phase(t,a,a+.13));
        compare(val(node.children[2],"opacity"),phase(t,a+.15,a+.28));
      });
    }else if(task.mode==="parts"){
      check(seen==="1,3,5,7,a_4=7,S_4=1+3+5+7=16","partial sum values");
      let x=20;
      all("[data-part] rect").forEach((node,i)=>{
        compare(val(node,"x"),x);
        compare(val(node,"width"),20*(i===3?7*phase(t,.11,.39):2*i+1));
        x+=val(node,"width");
      });
      compare(x,200+140*phase(t,.11,.39));
      compare(attr("[data-total]","opacity"),phase(phase(t,.48,.91),.7,1));
    }else{
      check(seen==="a_n,n,1,5,1,2,3,4,5,6,7,8","axes of oscillating sequence");
      check(all("[data-term]").length===8,"number of points");
      all("[data-term]").forEach((node,i)=>{
        compare(val(node,"opacity"),phase(t,.03+.119*i,.12+.119*i));
        const m=node.transform.baseVal.getItem(0).matrix;
        compare(m.e,75+i*31);compare(m.f,i%2?48:148);
      });
    }
  }
  function sequenceLimits(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const seen=all("foreignObject [data-tex]").map(e=>e.dataset.tex).join(",");
    if(task.mode==="translate"){
      check(seen==="0,3,n,a_n,b_n,1,2,3,4,5,6,+3","translating the limit");
      const q=phase(.36,.88);
      all("[data-n]").forEach((node,i)=>{
        const [a,b]=node.querySelectorAll("circle"),n=i+1;
        compare(val(a,"cx"),32+40*n);
        compare(val(b,"cx"),val(a,"cx"));
        compare((191-val(a,"cy"))/46,(-2/5)**n);
        compare(val(a,"cy")-val(b,"cy"),138*q);
      });
      compare(Number(required('path[stroke-dasharray="6 5"]').getAttribute("d").split("H")[0].split(" ")[1]),191-138*q);
    }else if(task.mode==="powers"){
      check(seen==="n,(-3)^n,-3^n,1,-3,-3,2,9,-9,3,-27,-27,4,81,-81","powers and signs");
      all("[data-power]").forEach((node,i)=>{
        check(!!node.querySelector("rect")===(i%2===1),"even term markers");
        compare(val(node.children[1],"opacity"),phase(.05+.21*i,.22+.21*i));
      });
    }else if(task.mode==="bounds"){
      check(seen==="2,3,4,5,n=1,n=2,n=4,n=8","squeeze intervals");
      all("[data-band]").forEach((node,i)=>{
        const rect=node.querySelector("rect"),dots=node.querySelectorAll("circle"),n=2**i;
        const l=val(rect,"x"),r=l+val(rect,"width");
        compare((176-l)/82,1/n);compare((r-176)/82,2/n);
        compare(val(dots[0],"cx"),l);compare(val(dots[1],"cx"),r);
        compare(val(node.children[1],"opacity"),phase(.04+.23*i,.21+.23*i));
      });
    }else{
      check(seen==="S_1,1,S_2,3,S_3,7,S_4,15","partial sums of powers of two");
      all("[data-sum]").forEach((node,i)=>{
        const [a,b]=node.querySelectorAll("rect"),s=.03+.23*i;
        compare(val(a,"width"),16*(2**i-1));
        compare(val(b,"x"),64+val(a,"width"));
        compare(val(b,"width"),16*2**i*phase(s,s+.17));
      });
    }
  }
  function limitBranches(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const seen=all("foreignObject [data-tex]").map(e=>e.dataset.tex).join(",");
    if(task.mode==="factor"){
      check(seen==="(x-1),(x-1),x-1,=,x-1","cancelling one pair");
      const lines=all("line");
      check(lines.length===2,"two factors to cross out");
      lines.forEach((e,i)=>{
        compare(val(e,"x2"),15+54*i+104*phase(.19,.55));
        compare(val(e,"y2"),60+68*i-44*phase(.19,.55));
      });
      compare(attr("[data-result]","opacity"),phase(.59,.86));
      return;
    }
    const far=task.mode==="far",p=phase(.06,.91);
    check(seen===(far?"x,y,-4,-1,4,1":String.raw`x,y,-1,-2,-\infty,1,2,+\infty`),"ticks and direction");
    check(all("[data-side]").length===2,"two disjoint branches");
    all("[data-side]").forEach((g,i)=>{
      const s=i?1:-1,pt=g.querySelector("[data-moving]"),dot=g.querySelector("circle");
      const x=(val(pt,"cx")-187)/(far?29:52),y=(123-val(pt,"cy"))/(far?35:25);
      compare(x,s*(far ? .4*12.5**p : 2.7/10**p));
      compare(y,far?Math.sqrt(1+x*x)/x:1/x);
      compare(val(dot,"cx"),val(pt,"cx"));compare(val(dot,"cy"),123);
      const curve=g.querySelector("[data-curve]");
      if(far)check(g.querySelector("[data-asymptote]").getAttribute("d")===`M187 ${123-35*s}H${i?345:18}`,"asymptote overlaps opposite tick");
      if(t===0||t===1)for(const xy of curve.getAttribute("d").slice(1).split("L")){
        const [u,v]=xy.split(" ").map(Number);
        check((u-187)*s>0&&(123-v)*s>0,"curve crossed an axis");
      }
    });
  }
  function limitValue(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const seen=all("foreignObject [data-tex]").map(e=>e.dataset.tex).join(",");
    if(task.mode==="argument"){
      check(seen==="x,0,1,2,2-x,0,1,2","argument direction and endpoints");
      const [x,z]=all("circle[data-value]").map(e=>(val(e,"cx")-106)/116);
      compare(x,.14+1.72*phase(.06,.91));compare(z,2-x);check(z>0,"log outside domain");
      const ends=all("circle:not([data-value])");
      compare(val(ends[0],"cx"),338);compare(val(ends[1],"cx"),106);
      return;
    }
    check(seen==="y,x,0,5,10,5,y=x+5","height at the new point");
    compare((attr("[data-hole]","cx")-46)/33,5);
    compare((213-attr("[data-hole]","cy"))/15.5,10);
    if(task.mode==="hole"){
      check(!all("[data-defined]").length,"hole filled before definition");
      check(all("[data-side]").length===2,"both sides approach the hole");
      all("[data-side]").forEach((dot,i)=>{
        const x=(val(dot,"cx")-46)/33,y=(213-val(dot,"cy"))/15.5;
        compare(x,5+(i?1:-1)*(2.55-2.09*phase(.06,.93)));
        compare(y,(x*x-25)/(x-5));check(x!==5,"used excluded point");
      });
    }else{
      compare(attr("[data-defined]","cx"),211);compare(attr("[data-defined]","cy"),58);
      compare(attr("[data-defined]","r"),7*phase(.26,.7));
    }
  }
  function differenceQuotient(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const seen=all("foreignObject [data-tex]").map(e=>e.dataset.tex).join(",");
    if(task.mode==="subtract"){
      check(seen==="x^2-3x,+,2xh+h^2-3h,-(x^2-3x),0,+,2xh+h^2-3h","changed function and original");
      const lines=all("[data-cancel] line");
      compare(val(lines[0],"x2"),32+96*phase(.38,.62));
      compare(val(lines[1],"x2"),16+128*phase(.38,.62));
      compare(attr("[data-remainder]","opacity"),phase(.67,.9));
    }else if(task.mode==="reciprocal"){
      check(seen===String.raw`-,h,h,x(x+h),=,-,\dfrac{1}{x(x+h)}`,"minus sign after cancellation");
      all("line[data-cross]").forEach((l,i)=>{
        compare(val(l,"x2"),(i?9:75)+32*phase(.17,.55));
      });
      compare(attr("[data-final]","opacity"),phase(.65,.9));
    }else if(task.mode==="powers"){
      check(seen===String.raw`x^{\frac12},\dfrac12x^{\frac12-1},=,\dfrac12x^{-\frac12},x^{-\frac12},-\dfrac12x^{-\frac12-1},=,-\dfrac12x^{-\frac32}`,"exponents and coefficients");
      all("[data-power]").forEach((g,i)=>{
        const a=.02+.48*i;
        compare(val(g.children[2],"opacity"),phase(a,a+.16));
        compare(val(g.children[3],"opacity"),phase(a+.21,a+.42));
      });
    }else{
      const smooth=task.mode==="smooth",chord=task.mode==="chord",scale=smooth?77:88,y0=smooth?122:184;
      const h=(smooth?1.15:1.65)-(smooth ? .96 : 1.09)*phase(.06,.94);
      check(seen===(smooth?"x,y,O,y=|h|x":chord?"x,y,-h,h,O":"x,y,-h,-1,h,1,O"),"left/right slopes and axis names");
      if(task.mode==="corner")check(all("[data-side] .moving-label").filter(l=>l.textContent==="傾き").length===2,"slope captions");
      check(all("[data-side] circle").length===2,"moving endpoints");
      all("[data-side]").forEach((g,i)=>{
        const pt=g.querySelector("circle"),u=(val(pt,"cx")-185)/scale,v=(y0-val(pt,"cy"))/scale;
        compare(u,(2*i-1)*h);compare(v,smooth?u*Math.abs(u):Math.abs(u));
        if(chord){
          compare(attr("[data-chord]","y"+(i+1)),val(pt,"cy"));compare(attr("[data-chord]","x"+(i+1)),val(pt,"cx"));
          check(val(pt,"cy")<y0,"horizontal chord crosses origin");
        }else{
          const line=g.querySelector("[data-secant]");
          compare(val(line,"x1"),185);compare(val(line,"y1"),y0);
          compare((y0-val(line,"y2"))/(val(line,"x2")-185),v/u);
        }
      });
    }
  }
  function tangentChange(t){
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const seen=all("foreignObject [data-tex]").map(e=>e.dataset.tex).join(",");
    if(task.mode==="parallel"){
      check(seen==="x,y,O,1,2,4,1,4,\\frac52,c","midpoint and moving horizontal coordinate");
      const chord=all("[data-chord]")[0],contact=all("[data-contact]")[0];
      const line=all("[data-moving-slope]")[0],drop=all("[data-drop]")[0];
      const c=2.5-phase(.23,.87)/2;
      compare(val(contact,"cx"),41+48*c);
      compare(val(contact,"cy"),230-48*4/c);
      compare(val(drop,"x1"),val(contact,"cx"));compare(val(drop,"y2"),val(contact,"cy"));
      const slope=e=>(val(e,"y1")-val(e,"y2"))/(val(e,"x2")-val(e,"x1"));
      compare(slope(chord),-1);compare(slope(line),-4/(c*c));
      compare(val(line,"y1")-slope(line)*(val(contact,"cx")-val(line,"x1")),val(contact,"cy"));
    }else if(task.mode==="circle"){
      check(seen==="x,y,O,x',y',P","the two rates and their contact point");
      const circle=all("circle"),h=92/Math.sqrt(2),x=172+h,y=151-h;
      compare(val(circle[0],"r"),92);
      compare(val(circle[1],"cx"),x);compare(val(circle[1],"cy"),y);
      const [dx,dy]=all("[data-leg]"),line=all("[data-direction]")[0];
      compare(val(dx,"y1"),y-h);compare(val(dx,"x1"),x);compare(val(dx,"x2"),x-h*phase(.34,.6));
      compare(val(dy,"x1"),x);compare(val(dy,"y2"),y-h*phase(.05,.31));
      const a=val(line,"x2")-x,b=val(line,"y2")-y;
      compare(a,-h*phase(.65,.93));compare(a,b);
    }else{
      check(seen==="x,y,O,-1,1","two abscissae");
      const turn=task.mode==="turn",points=all("[data-tangent]");
      check(points.length===2,"two tangents");
      points.forEach((g,i)=>{
        const dot=g.querySelector("circle"),line=g.querySelector("[data-slope]");
        const u=(val(dot,"cx")-191)/93,v=(128-val(dot,"cy"))/93;
        compare(u,2*i-1+(turn?phase(.13,.89)/2:0));
        compare(v,u*u*u/3-u);
        const width=val(line,"x2")-val(line,"x1");
        compare(width,2*.45*93*(turn?1:phase(.08,.8)));
        compare(val(line,"y1")-val(line,"y2"),width*(u*u-1));
        compare(val(line,"x2")+val(line,"x1"),2*val(dot,"cx"));
        compare(val(line,"y2")+val(line,"y1"),2*val(dot,"cy"));
      });
    }
  }
  function fenceChange(t){
    const front=required("[data-front]"),sides=all("[data-side]"),cuts=all("[data-offcut]");
    const length=e=>Math.hypot(val(e,"x2")-val(e,"x1"),val(e,"y2")-val(e,"y1"));
    const side=task.squareSide,scale=156/side;
    check(sides.length===2&&cuts.length===2,"both offcuts");
    const total=[front,...sides,...cuts].reduce((n,e)=>n+length(e),0);
    compare(total/scale,side*3);
    compare(length(front)/scale,side);
    for(const e of cuts)compare(length(e)/scale,side/4);
    for(const e of sides)compare(length(e)/scale,3*side/4);
    const closed=t<=.16||t>=.84;
    check(all("[data-closed]").length===Number(closed),"area only while closed");
    if(closed){
      for(const [i,e] of cuts.entries()){
        const rail=i?"x2":"x1";
        compare(val(e,"x1"),val(front,rail));compare(val(e,"y1"),val(sides[i],"y2"));
        if(t<=.16)compare(val(e,"x1"),val(e,"x2"));
        else compare(val(e,"y1"),val(e,"y2"));
        compare(val(e,"x2"),val(sides[i],"x1"));compare(val(e,"y2"),val(front,"y1"));
      }
      const w=val(sides[1],"x1")-val(sides[0],"x1");
      const h=val(front,"y1")-val(sides[0],"y1");
      compare(w*h/(scale*scale),side*side*(t<=.16?1:9/8));
      const area=required("[data-closed] [data-tex]").dataset.tex;
      check(area.startsWith((side*side*(t<=.16?1:9/8))+"\\,"),"enclosed area");
    }
  }
  function oppositeAreas(t){
    const height=required('[data-tex="3"] .katex-html');
    const guide=required("path[stroke-dasharray]"),matrixToScreen=guide.getScreenCTM(),box=r(height);
    for(let d=0;d<=guide.getTotalLength();d++){
      const {x,y}=guide.getPointAtLength(d).matrixTransform(matrixToScreen);
      check(x<box.left||x>box.right||y<box.top||y>box.bottom,"height label overlaps the guide");
    }
    const start=required("[data-source-region]"),end=required("[data-target-region]"),copy=required("[data-rotated]");
    const px=attr("[data-pivot]","cx"),py=attr("[data-pivot]","cy");
    compare(px,155+30*.5);compare(py,120);
    const matrix=copy.transform.baseVal.getItem(0).matrix;
    const move=p=>[matrix.a*p.x+matrix.c*p.y+matrix.e,matrix.b*p.x+matrix.d*p.y+matrix.f];
    const points=e=>Array.from({length:3},(_,i)=>e.points.getItem(i));
    const [a,b,c]=points(copy).map(move);
    compare(a[0],px);compare(a[1],py);
    for(const [i,e] of [start,end].entries()){
      const [pivot,foot,tip]=points(e);
      const x=i?task.right:task.left;
      compare(pivot.x,px);compare(pivot.y,py);
      compare((foot.x-155)/30,x);compare(foot.y,py);
      compare(tip.x,foot.x);compare((py-tip.y)/30,2*x-1);
      compare(Math.abs((tip.x-px)*(py-tip.y))/1800,9/4);
    }
    compare(Math.hypot(b[0]-px,b[1]-py),45);
    compare(Math.hypot(c[0]-b[0],c[1]-b[1]),90);
    compare(Math.hypot(c[0]-px,c[1]-py),Math.hypot(45,90));
    if(t<=.18||t>=.83){
      for(const [i,p] of points(t<=.18?start:end).entries()){
        compare([a,b,c][i][0],p.x);compare([a,b,c][i][1],p.y);
      }
    }
  }
  function oddRemainder(t){
    const r=task.right*Math.min(1,Math.max(0,(t-.08)/.4));
    const l=-task.right+(task.left+task.right)*Math.min(1,Math.max(0,(t-.64)/.28));
    check(l<=-task.right&&r<=task.right,"residual interval must be separate");
    const abscissa=p=>(p.x-192)/76,ordinate=p=>(58-p.y)/18;
    const heights=all("[data-height]");
    check(heights.length===2,"opposite heights");
    for(const el of heights){
      const x=val(el,"data-height")*r;
      compare(val(el,"x1"),192+76*x);
      compare(val(el,"x2"),192+76*x);
      compare(val(el,"y1"),58);
      compare(val(el,"y2"),58-18*x**3);
    }
    for(const el of all("[data-pair],[data-tail]")){
      const residual=el.hasAttribute("data-tail");
      const points=el.points,n=points.numberOfItems;
      compare(abscissa(points.getItem(0)),residual?l:0);
      compare(abscissa(points.getItem(n-1)),residual?-task.right:val(el,"data-pair")*r);
      for(let i=1;i<n-1;i++){
        const p=points.getItem(i);
        compare(ordinate(p),abscissa(p)**3);
      }
    }
  }
  function endpointChange(t){
    const square=task.mode==="square";
    const dx=(square ? .44 : .46)*Math.min(1,Math.max(0,(t-.08)/.8));
    const X=x=>32+(square?101:149)*x;
    const Y=x=>151-(square?16*x*x:18*Math.exp(x));
    const bands=all("[data-change]"),ends=all("[data-end]"),arrows=all("[data-arrow]");
    check([bands,ends,arrows].every(list=>list.length===2),"both moving boundaries");
    for(let i=0;i<2;i++){
      const start=i&&square?2:1;
      const end=start+(i?2:square?1:-1)*dx;
      const points=bands[i].points,n=points.numberOfItems;
      compare(points.getItem(0).x,X(start));compare(points.getItem(n-1).x,X(end));
      compare(points.getItem(0).y,151);compare(points.getItem(n-1).y,151);
      for(let j=1;j<n-1;j++){
        const p=points.getItem(j);
        compare(p.y,Y((p.x-32)/(square?101:149)));
      }
      compare(val(ends[i],"x1"),X(end));compare(val(ends[i],"x2"),X(end));
      compare(val(ends[i],"y1"),Y(end));compare(val(ends[i],"y2"),151);
      compare(val(arrows[i],"x1"),X(start));compare(val(arrows[i],"x2"),X(end));
    }
    check((bands[0].getAttribute("fill")!==bands[1].getAttribute("fill"))===square,"lost or gained area");
  }
  function areaBands(t){
    const band=all("[data-band]")[0],areas=all("[data-area]");
    const lo=val(band,"y1"),hi=val(band,"y2"),left=val(band,"x1"),right=val(band,"x2");
    check(lo<=hi&&left<=right,"negative length");
    const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
    const test=(points,a,b,axis,other,f)=>{
      for(let i=0;i<65;i++){
        const p=points.getItem(i),u=a+(b-a)*i/64;
        compare(axis(p),u);compare(other(p),f(u));
      }
    };
    if(task.mode==="cross"){
      const l=-1+2*phase(.04,.5),r=1+phase(.62,.98),x=l<1?l:r;
      const X=p=>(p.x-130)/88,Y=p=>(130-p.y)/31;
      compare((left-130)/88,x);compare(left,right);
      compare((hi-lo)/31,2*Math.abs(1-x*x));compare(hi+lo,260);
      check(areas.length===2,"two portions");
      for(const [i,el] of areas.entries()){
        const a=i?1:-1,b=i?r:l;
        test(el.points,a,b,X,Y,u=>Math.abs(1-u*u));
        test({getItem:k=>el.points.getItem(65+k)},b,a,X,Y,u=>-Math.abs(1-u*u));
      }
    }else{
      const y=-1+2*phase(.06,.93);
      compare((125-lo)/80,y);compare(lo,hi);compare((left-140)/80,-1);
      compare((right-left)/80,3-3*y*y);
      check(areas.length===1,"horizontal bands");
      const points=areas[0].points;
      test(points,-1,y,p=>(125-p.y)/80,p=>(p.x-140)/80,u=>2-3*u*u);
      compare(points.getItem(65).x,left);compare(points.getItem(65).y,hi);
    }
  }
  function arcProjection(t){
    const theta=Math.PI/6*Math.min(1,Math.max(0,(t-.07)/.84));
    const X=p=>(p.x-132)/166,Y=p=>(215-p.y)/166;
    const trail=all("[data-traced]")[0].points;
    for(let i=0;i<trail.numberOfItems;i++){
      const p=trail.getItem(i),x=X(p),y=Y(p);
      compare(Math.hypot(x,y),task.radius);
      compare(Math.atan2(x,y),theta*i/(trail.numberOfItems-1));
    }
    const line=(kind,x1,y1,x2,y2)=>{
      const l=all("[data-"+kind+"]")[0];
      compare(val(l,"x1"),132+166*x1);compare(val(l,"y1"),215-166*y1);
      compare(val(l,"x2"),132+166*x2);compare(val(l,"y2"),215-166*y2);
    };
    const x=Math.sin(theta),y=Math.cos(theta);
    line("radius",0,0,x,y);line("sine",0,y,x,y);line("cosine",0,0,0,y);
    check(x>=0&&x<=task.endX+1e-12&&y>0,"substitution branch");
  }
  function finiteOutputs(t){
    const xs=task.pairs.map(p=>p[0]),ys=[...new Set(task.pairs.map(p=>p[1]))];
    const left=Math.min(0,...xs),right=Math.max(0,...xs);
    const low=Math.min(0,...ys),high=Math.max(0,...ys);
    const X=x=>48+218*(x-left)/(right-left||1),Y=y=>45+124*((high-low||1)-(y-low))/(high-low||1);
    const toX=all("[data-to-x]"),toY=all("[data-to-y]");
    check(toX.length===xs.length,"missing projection to x");
    check(toY.length===(t<.5?0:xs.length),"projection to y out of order");
    const labels=all("foreignObject [data-tex]").map(n=>n.dataset.tex).sort();
    const origin=xs.includes(0)||ys.includes(0)?"0":"O";
    const expected=["x","y",origin,...xs.filter(Boolean).map(String),...ys.filter(Boolean).map(String)].sort();
    check(labels.join()===expected.join(),"expected one label per projected value and one origin");
    task.pairs.forEach(([x,y],i)=>{
      const fixed=required('[data-fixed="'+x+'"]');
      compare(val(fixed,"cx"),X(x));compare(val(fixed,"cy"),Y(y));
      compare(val(toX[i],"cx"),X(x));compare(val(toX[i],"cy"),Y(y*Math.max(1-2*t,0)));
      if(t>=.5){
        compare(val(toY[i],"cy"),Y(y));compare(val(toY[i],"cx"),X(x*(2-2*t)));
      }
    });
    if(t===1){
      check(new Set(toX.map(dot=>val(dot,"cx"))).size===xs.length,"one input per point");
      check(new Set(toY.map(dot=>val(dot,"cy"))).size===ys.length,"equal outputs must coincide");
    }
  }
  function logicPicture(t){
    const slide=(lo,hi)=>{
      const f=Math.max(0,Math.min(1,(t-lo)/(hi-lo)));
      return f*f*(3-2*f);
    };
    if(task.mode==="implication"){
      const swap=task.change!=="inverse",flip=task.change!=="converse";
      const changed=flip && t>=(swap ? .29 : .5);
      const u=swap?slide(flip ? .43 : .1,.91):0;
      const arrow=required("[data-tex]");
      check(arrow.dataset.tex==="\\Rightarrow","fixed implication arrow");
      const cards=all("[data-condition]");
      check(cards.length===2,"missing condition");
      for(const [i,card] of cards.entries()){
        const box=card.querySelector("rect"),region=r(box),a=r(arrow);
        const role=i?"q":"p";
        check(card.dataset.condition===role&&card.querySelector("[data-tex]").dataset.tex===task[role][changed?1:0],
          "the condition or its negation is wrong");
        check(region.left>=a.right||region.right<=a.left||region.bottom<=a.top||region.top>=a.bottom,
          "condition covers implication");
        compare(val(box,"x")+val(box,"width")/2,170+(i?106:-106)*Math.cos(Math.PI*u));
        compare(val(box,"y")+val(box,"height")/2,swap?80+(i?54:-54)*Math.sin(u*Math.PI):34);
      }
      const [l,h]=cards.map(e=>r(e.querySelector("rect")));
      check(l.left>=h.right||h.left>=l.right||l.top>=h.bottom||h.top>=l.bottom,"conditions overlap");
      return;
    }
    const probe=task.mode==="inclusion",both=task.upper!==undefined;
    const stops=all("[data-closed]");
    const xs=both?[142,274]:[probe?175:207];
    check(stops.length===2*xs.length,"number of endpoints");
    for(const [i,stop] of stops.entries()){
      const j=i%xs.length;
      compare(val(stop,"cx"),xs[j]);
      compare(val(stop,"cy"),i<xs.length?46:102);
      const closed=i===0||i===3;
      check(stop.dataset.closed===String(closed)&&closed===(stop.getAttribute("fill")!=="#fff"),"inclusion of an endpoint");
    }
    const ticks=all("[data-tex]").map(e=>e.dataset.tex).filter(s=>/^-?\d+$/.test(s)).map(Number);
    check(JSON.stringify(ticks)===JSON.stringify(both?[task.boundary,task.upper]:[task.boundary]),"endpoints must be labelled");
    const rays=all("[data-ray]");
    check(rays.length===2,"number of rays");
    const u=slide(.23,.85);
    for(const [i,ray] of rays.entries()){
      const start=xs[both?i:0],end=i||probe?328:90;
      compare(val(ray,"x1"),start);
      compare(val(ray,"x2"),probe||!i&&!both?end:start+u*(end-start));
    }
    if(probe)compare(attr("[data-probe]","x")+13,175+121*(1-slide(.1,.78)));
  }
  function setColumns(t){
    const {first,second,op}=task;
    const union=new Set(first.concat(second)),columns=all("[data-column]");
    const selected=[...union].sort((a,b)=>a-b).filter(n=>op==="union"||
      (first.includes(n)&&second.includes(n)===(op==="intersection")));
    check(columns.length===union.size,"one column per distinct member");
    const result=all("[data-collected] [data-tex]").map(e=>Number(e.dataset.tex));
    check(JSON.stringify(result)===JSON.stringify(selected),"retained values or duplicates");
    for(const [i,col] of columns.entries()){
      const n=Number(col.dataset.column);
      const x=val(col.querySelector("rect"),"x")+19;
      for(const [j,members] of [first,second].entries()){
        const cell=col.querySelector('[data-member="'+j+'"]');
        check(!!cell===members.includes(n),"membership of "+n+" in row "+j);
        if(!cell)continue;
        compare(val(cell.querySelector("rect"),"x")+16,x);
        if(t===1)check(cell.querySelector("[data-tex]")?.dataset.tex===String(n),"original number restored");
      }
      const card=col.querySelector("[data-collected]");
      if(!card)continue;
      const src=second.includes(n)?1:0;
      compare(val(card,"data-collected"),src);
      const from=src?66:22;
      const u=Math.min(1,Math.max(0,(t-.21-i*.045)/.38));
      const at=from+(134-from)*u*u*(3-2*u);
      compare(val(card.querySelector("foreignObject"),"x")+19,x);
      compare(val(card.querySelector("foreignObject"),"y")+14,at);
      compare(val(card.querySelector("rect"),"y")+16,at);
      if(t===1)compare(at,134);
    }
  }

  function measureDistance(t){
    const {mode,center,distance}=task;
    const gap=mode==="gap",length=gap?228:120;
    const marks=all("[data-measure]");
    check(marks.length===(gap?1:2),"number of distances");
    const reach=Math.max(0,Math.min(1,(t-.06)/.47));
    const a=gap?284:170;
    marks.forEach((m,i)=>{
      compare(val(m,"x1"),a);
      compare(val(m,"x2"),a+(i?1:-1)*length*reach);
    });
    const points=all("[data-answer] circle");
    const values=gap?[center,center+distance,-distance,distance]
      :[center-distance,center,center+distance,distance,distance];
    check(all("[data-tex]").map(x=>x.dataset.tex).join(",")===values.join(","),"distance labels or signed move");
    compare(attr("[data-answer]","opacity"),Math.min(1,Math.max(0,(t-.58)/.22)));
    check(points.length===(gap?0:2),"answer must isolate the boundary");
    for(const [i,p] of points.entries()){
      compare(val(p,"cx"),a+(i?length:-length));compare(val(p,"cy"),70);
      check((val(p,"r")>0)&&(p.getAttribute("fill")==="#fff")===(mode==="inside"),"included endpoint");
    }
    check(!!svg.querySelector("[data-inside]")===(mode==="inside"),"only strict inequality gets an interval");
    if(mode==="inside"){compare(attr("[data-inside]","x1"),50);compare(attr("[data-inside]","x2"),290);}
  }
  function rangeComparison(t){
    const rays=all("[data-ray]");
    const tex=all("[data-tex]").map(n=>n.dataset.tex);
    function ray(i,at,toRight,closed,extent=1){
      const line=rays[i].querySelector("line"),dot=rays[i].querySelector("circle");
      compare(val(line,"x1"),at);compare(val(dot,"cx"),at);
      compare(val(line,"x2"),at+extent*((toRight?331:130)-at));
      check((dot.getAttribute("fill")==="#fff")!==closed,"open endpoint of ray "+i);
    }
    if(task.mode==="divide"){
      const {coefficient:c,cut}=task;
      const travel=Math.min(1,Math.max(0,(t-.1)/.48)),end=213+cut/c*14;
      ray(0,213+cut*14,false,false);
      check(tex[0]===c+"x<"+cut&&tex[1]==="0"&&tex[2]===String(cut),"original inequality");
      if(travel<1){
        compare(attr("[data-division] circle","cx"),297+(end-297)*travel);
        compare(attr("[data-division] circle","cy"),42+92*travel);
        check(rays.length===1,"second range before dividing");
      }else{
        ray(1,end,c<0,false,Math.min(1,Math.max(0,(t-.61)/.27)));
        check(tex[4]==="x"+(c<0?">":"<")+(cut/c)&&tex[5]==="0"&&tex[6]===String(cut/c),"wrong order after division");
        check(tex[3]===c+"x\\text{ の値}"&&tex[7]==="x\\text{ の値}","values plotted on each of the two axes");
        check((end<213)===(c<0),"position relative to zero");
      }
    }else{
      const {lower:l,upper:h,closedLower:lc,closedUpper:hc}=task;
      const a=val(rays[0].querySelector("circle"),"cx"),b=val(rays[1].querySelector("circle"),"cx");
      check(Math.sign(a-b)===Math.sign(l-h),"order of endpoints");
      ray(0,a,true,lc);ray(1,b,false,hc);
      const empty=l>h||(l===h&&!(lc&&hc));
      const dots=all("[data-common] circle");
      compare(attr("[data-common]","opacity"),Math.min(1,Math.max(0,(t-.66)/.18)));
      const lt=hc?"\\le ":"<";
      const quantity=task.sum?"a+b":"x";
      check(tex[0]===quantity+(lc?"\\ge ":">")+l&&tex[1]===quantity+lt+h,"inequalities of each range");
      if(empty)check(!dots.length&&!svg.querySelector("[data-band]")&&required("[data-common]").textContent.includes(task.sum?"矛盾":"解なし"),"spurious overlap");
      else{
        compare(attr("[data-band]","x"),a);compare(attr("[data-band]","width"),b-a);
        compare(attr("[data-common] line","x1"),a);compare(attr("[data-common] line","x2"),b);
        check(tex[2]===(l===h?quantity+"="+l:l+(lc?"\\le ":"<")+quantity+lt+h),"intersection label");
        check(dots.length===(a===b?1:2),"number of intersection endpoints");
        for(const [i,p] of dots.entries()){
          compare(val(p,"cx"),i?b:a);
          check((p.getAttribute("fill")==="#fff")!==(i?hc:lc),"intersection open end "+i);
        }
      }
    }
  }

  function rootLengths(t){
    const {unit,left,right}=task;
    const squares=all("[data-units]");
    const x=s=>val(s.querySelector("rect"),"x");
    const root=v=>"\\sqrt{"+v+"}";
    check(squares.length===2,"a pair of squares");
    let width=0;
    for(const [i,item] of squares.entries()){
      const n=[left,right][i],box=item.querySelector("rect");
      compare(val(box,"width"),n*46);compare(val(box,"height"),n*46);
      compare(val(box,"y")+n*46,174);
      const [side,...labels]=[...item.querySelectorAll("[data-tex]")];
      check(labels.length===n,"number of equal lengths");
      for(const [j,node] of labels.entries()){
        const tag=node.closest("foreignObject");
        check(node.dataset.tex===root(unit),"wrong length unit");
        compare(val(tag,"x")+val(tag,"width")/2,x(item)+(j+.5)*46);
      }
      const area=root(unit*n*n);
      check(side.dataset.tex===area+(t>=.28?"="+n+root(unit):""),"square area and side");
      width+=val(box,"width");
    }
    const firstLabel=squares[0].querySelector("foreignObject");
    check(val(firstLabel,"x")+val(firstLabel,"width")<x(squares[1]),"short side label crosses the taller square");
    const gap=x(squares[1])-x(squares[0])-left*46;
    check(gap>=-1e-6&&gap<=48.00001,"overlapping squares");
    if(t>.75)compare(gap,0);
    if(t<.41)compare(gap,48);
    const total=required("[data-length]");
    if(val(total,"opacity")>0){
      compare(gap,0);
      compare(x(squares[0]),55);compare(x(squares[1])+46*right,55+width);
      check(total.querySelector("[data-tex]").dataset.tex===(left+right)+root(unit),"sum of lengths");
    }
    if(t===1)compare(val(total,"opacity"),1);
  }
  function productTable(t){
    const [a,b,c,d]=task.factors;
    const early=task.exchange&&t<.24;
    const [p,q]=early?[d,b]:[b,d];
    const tex=node=>node.querySelector("[data-tex]").dataset.tex;
    const x=(n,s="x")=>(n===0?"0":(n===1?"":n===-1?"-":n)+s);
    const expected=[x(a*c,"x^2"),x(a*q),x(p*c),String(p*q)];
    const headings=all("[data-constant]");
    const centers=headings.map(el=>{
      const label=el.querySelector("foreignObject");
      return [val(label,"x")+val(label,"width")/2,val(label,"y")+val(label,"height")/2];
    });
    for(const [i,[u,v]] of centers.entries()){
      if(!task.exchange||t<=.24||t>=.54){
        const inRow=t>=.54&&task.exchange?i===1:i===0;
        compare(u,inRow?45:257);compare(v,inRow?127:25);
        check(tex(headings[i])===String(inRow?p:q),"constant in wrong factor");
      }
    }
    compare(centers[0][0]+centers[1][0],302);
    compare(centers[0][1]+centers[1][1],152);
    const cells=all("[data-entry]");
    check(cells.length===4,"four pairwise products");
    for(const [i,g] of cells.entries()){
      const cell=g.querySelector("[data-product]"),alpha=val(cell,"opacity");
      if(task.exchange&&t>=.24&&t<=.54)compare(alpha,0);
      if(t===1||early&&t<=.19)compare(alpha,1);
      if(alpha>0)check(tex(cell)===expected[i],"row times column at "+i);
    }
    const sum=required("[data-linear-sum]");
    if(val(sum,"opacity")>0){
      for(const cell of cells)check(val(cell.querySelector("[data-product]"),"opacity")>0,"sum before products");
      check(tex(sum)===expected[1]+(p*c>0?"+":"")+expected[2]+"="+x(a*q+p*c),"sum of cross products");
    }
    if(t===1)compare(val(sum,"opacity"),1);
  }
  function fitConstant(t){
    const {linear,at,target}=task;
    const p=Math.min(1,Math.max(0,(t-.13)/.74));
    const base=x=>x*x+linear*x;
    const shift=(target-base(at))*(1-Math.cos(p*Math.PI))/2;
    for(const g of all("[data-family]")){
      const dy=g.dataset.family==="base"?0:shift;
      const a=g.getAttribute("d").replace(/[MQ]/g,"").trim().split(/\s+/).map(Number);
      const blend=(k,r)=>a[k]*(1-r)**2+2*a[k+2]*r*(1-r)+a[k+4]*r*r;
      for(const r of [0,.11,.57,.72,1]){
        const x=(blend(0,r)-167)/71,y=(150-blend(1,r))/21;
        compare(y,base(x)+dy);
      }
    }
    for(const [kind,v] of [["origin",base(at)],["given",target],["fit",base(at)+shift]]){
      compare(attr("[data-"+kind+"]","cx"),167+at*71);
      compare(attr("[data-"+kind+"]","cy"),150-v*21);
    }
    compare(attr("[data-step-size]","y1"),attr("[data-origin]","cy"));
    compare(attr("[data-step-size]","y2"),attr("[data-fit]","cy"));
    if(t===1)compare(attr("[data-fit]","cy"),attr("[data-given]","cy"));
    check(all("[data-tex]").map(n=>n.dataset.tex).includes(`(${at},${target})`),"unlabelled condition");
  }
  function checkRootCount(t){
    const [a,b,c,d]=task.curve;
    const f=u=>a*u**3+b*u**2+c*u+d;
    const half=Math.sqrt(b*b-3*a*c)/(3*a),middle=-b/(3*a);
    const high=middle-half,low=middle+half;
    const max=Math.max(f(high),0),min=Math.min(f(low),0);
    const x=u=>161+54*(u-middle)/half,u=x=>middle+half*(x-161)/54;
    const y=v=>49+114*(max-v)/(max-min);
    const points=p=>p.getAttribute("d").replace(/[MC]/g,"").trim().split(/\s+/).map(Number);
    const full=points(required("[data-underlay]"));
    compare(full[1],189);compare(full[7],16);
    const cuts=[u(full[0]),high,low,u(full[6])];
    const inspect=(p,left,right)=>{
      for(const s of [0,.18,.49,.83,1]){
        const blend=i=>p[i]*(1-s)**3+3*p[i+2]*(1-s)**2*s+3*p[i+4]*(1-s)*s*s+p[i+6]*s**3;
        const cursor=left+s*(right-left);
        compare(blend(0),x(cursor));compare(blend(1),y(f(cursor)));
      }
    };
    inspect(full,cuts[0],cuts[3]);
    const extrema=all("[data-extreme]");
    check(extrema.length===2,"both critical heights");
    for(const [i,g] of extrema.entries()){
      const v=cuts[i+1],label=g.querySelector("[data-tex]");
      compare(val(g,"data-extreme"),v);
      check(label.dataset.tex===`f(${v})=${f(v)}`,"critical value");
      const box=label.closest("foreignObject");
      compare(val(box,"x")+val(box,"width")/2,x(v));
    }
    let last=cuts[0],total=0,touch=0;
    for(let i=0;i<3;i++){
      const path=svg.querySelector(`[data-section="${i}"]`);
      check(!!path===(t>.32*i),"wrong monotone section");
      if(!path)continue;
      const l=cuts[i],r=cuts[i+1],part=Math.min(1,(t-.32*i)/.28);
      last=part===1?r:l+(r-l)*part;
      inspect(points(path),l,last);
      // The right endpoint belongs to the section just completed. The
      // section starting at the same endpoint never counts it again.
      if(part===1&&f(r)===0){total++;touch++;}
      else if(f(l)*f(last)<0||f(l)!==0&&f(last)===0)total++;
    }
    const hits=all("[data-zero]");
    check(hits.length===total,"axis intersections before the sweep "+total+" / "+hits.length);
    check(all("[data-contact]").length===touch,"tangency marked once");
    let previous=-Infinity;
    for(const dot of hits){
      const zero=u(val(dot,"cx"));
      compare(f(zero),0);compare(val(dot,"cy"),y(0));
      check(zero>previous&&zero<=last+1e-7,"root order");
      previous=zero;
    }
  }
  function checkCubicLevel(t){
    if(task.goal==="roots")return checkRootCount(t);
    const count=task.goal==="count",decreasing=task.goal==="decreasing";
    const [ox,oy,sx,sy]=count?[165,150,67,28]:decreasing?[168,119,77,13.5]:[42,169,118,29];
    const f=u=>decreasing?-(u**3)-2*u:u**3-3*u+(count?1:2);
    const right=decreasing?1.6:2.1;
    const left=count?-2.1:decreasing?-1.6:0;
    const unit=x=>Math.min(1,Math.max(0,x));
    const validate=(curve,start,end)=>{
      const xy=curve.getAttribute("d").replace(/[MC]/g,"").trim().split(/\s+/).map(Number);
      const blend=(k,p)=>xy[k]*(1-p)**3+3*xy[2+k]*p*(1-p)**2+3*xy[4+k]*p*p*(1-p)+xy[6+k]*p**3;
      for(const p of [0,.17,.5,.76,1]){
        const u=start+(end-start)*p;
        compare(blend(0,p),ox+sx*u);
        compare(blend(1,p),oy-sy*f(u));
      }
    };
    validate(required("[data-underlay]"),left,right);
    if(decreasing){
      const x=ox-sx,h=oy-sy*3;
      compare(attr("[data-bound]","y1"),h);
      const active=svg.querySelector("[data-selected]");
      const projection=unit((t-.7)/.21);
      if(active){
        validate(active,-1,-1+(left+1)*unit((t-.38)/.3));
        compare(attr("[data-projection]","x1"),x);
        compare(attr("[data-projection]","y2"),h+(oy-h)*projection);
      }
      check(!!svg.querySelector("[data-answer-ray]")===(projection===1),"early answer");
      if(projection===1){
        compare(attr("[data-answer-ray]","x1"),x);
        compare(attr("[data-answer-ray]","y1"),oy);
        check(attr("[data-answer-ray]","x2")<x,"wrong side of boundary");
      }
    }else{
      if(count)for(const v of [-1,1]){
        const mark=required('rect[data-turn="'+v+'"]');
        compare(val(mark,"x")+4,ox+sx*v);
        compare(val(mark,"y")+4,oy-sy*f(v));
      }
      const ends=count?[left,-1,1,right]:[left,1,right];
      for(const [i,b] of ends.slice(1).entries()){
        const a=ends[i],u=unit((t-.32*i)/.28);
        const path=svg.querySelector('[data-section="'+i+'"]');
        check(!!path===(u>0),"segment timing");
        if(!path)continue;
        const q=a+u*(b-a);
        validate(path,a,q);
        if(count){
          const dot=svg.querySelector('[data-zero="'+i+'"]');
          check(!!dot===(f(a)*f(q)<=0),"missing or premature crossing");
          if(dot){
            const valX=(val(dot,"cx")-ox)/sx;
            check(valX>a&&valX<b,"crossing outside monotone piece");
            compare(f(valX),0);compare(val(dot,"cy"),oy);
          }
        }
      }
      if(!count){
        const p=unit((t-.63)/.28);
        compare(attr("[data-contact-level]","y2"),oy+37*(1-p));
        check(!!svg.querySelector("[data-min]")===(p===1),"wrong equality case");
        if(p===1)compare(attr("[data-min]","cx"),ox+sx);
      }
    }
  }
  function intervalValuesAt(t){
    const {curve:[a,b,c,d],bounds:[lo,hi]}=task;
    const f=u=>a*u**3+b*u*u+c*u+d;
    const det=b*b-3*a*c;
    const roots=[-1,1].map(sign=>(-b+sign*Math.sqrt(det))/(3*a)).sort((x,y)=>x-y);
    const xs=[lo,...roots.filter(v=>v>lo&&v<hi),hi];
    const high=Math.max(...xs.map(f)),low=Math.min(...xs.map(f));
    const top=Math.max(0,high),bottom=Math.min(0,low);
    const x=u=>68+224*(u-lo)/(hi-lo),y=v=>55+92*(top-v)/(top-bottom);
    check(low<high,"nonconstant polynomial on interval");
    const path=required("[data-curve]").getAttribute("d").replace(/[MC]/g,"").trim().split(/\s+/).map(Number);
    const blend=(k,p)=>path[k]*(1-p)**3+3*path[2+k]*p*(1-p)**2+3*path[4+k]*p*p*(1-p)+path[6+k]*p**3;
    for(const p of [0,.1,.35,.5,.89,1]){
      const u=lo+(hi-lo)*p;
      compare(blend(0,p),x(u));compare(blend(1,p),y(f(u)));
    }
    const levels=all("[data-level]"),points=all("[data-candidate]");
    check(levels.length===2&&points.length===xs.length,"lost candidate");
    for(const [i,group] of levels.entries()){
      const line=group.querySelector("line");
      const p=Math.min(1,Math.max(0,(t-(i ? .5 : .025))/.38));
      const value=i?low:high;
      compare(val(line,"y1"),val(line,"y2"));
      compare(val(line,"y1"),(i?172:29)*(1-p)+y(value)*p);
      check(!!group.querySelector("[data-tex]")===(p===1),"level shown too early");
      if(p===1){
        check(group.querySelector("[data-tex]").dataset.tex===String(value),"level height");
        const color=line.getAttribute("stroke");
        check(points.every((g,j)=>(g.querySelector("circle").getAttribute("fill")===color)===(f(xs[j])===value)),"wrong tied value");
      }
    }
    for(const [i,g] of points.entries()){
      const u=xs[i],dot=g.querySelector("circle");
      compare(val(dot,"cx"),x(u));compare(val(dot,"cy"),y(f(u)));
      const labels=[...g.querySelectorAll("[data-tex]")];
      check(labels.map(n=>n.dataset.tex).join(",")===[u,f(u)].join(","),"wrong column");
      for(const node of labels){
        const box=node.closest("foreignObject");
        compare(val(box,"x")+val(box,"width")/2,x(u));
      }
    }
  }
  function checkSlopeGraph(t){
    const {at,curve:[a,b,c,d],mode}=task;
    const shift=mode==="translate";
    const u=(attr("[data-value]","cx")-194)/49;
    const slope=3*a*u*u+2*b*u+c;
    const height=(99-attr("[data-value]","cy"))/12;
    const smooth=v=>(1-Math.cos(Math.PI*Math.max(0,Math.min(1,v))))/2;
    const lift=shift?d*smooth((t-.1)/.8):d;
    compare(height,a*u**3+b*u*u+c*u+lift);
    if(shift||t===1)compare(u,at);
    if(!shift&&t>=.34&&t<=.49)compare(slope,0);
    compare(attr("[data-slope]","cx"),194+49*u);
    compare((205-attr("[data-slope]","cy"))/12,slope);
    const tangent=required("[data-tangent]");
    const ray=required("[data-trace]");
    check(tangent.getAttribute("stroke")===ray.getAttribute("stroke"),"tangent vs derivative");
    for(const i of [1,2]){
      const x=(val(tangent,"x"+i)-194)/49;
      compare((99-val(tangent,"y"+i))/12,height+slope*(x-u));
      const v=(val(ray,"x"+i)-194)/49;
      compare((205-val(ray,"y"+i))/12,3*a*v*v+2*b*v+c);
      compare(attr("[data-match]","x"+i),194+49*u);
      compare(attr("[data-match]","y"+i),i===1?99-12*height:205-12*slope);
    }
    if(!shift)compare(val(ray,"x2"),194+49*u);
    const changing=shift&&t<1;
    check(!!svg.querySelector("[data-changing-height]")===changing,"shift in progress");
    check(all("[data-tex]").some(n=>n.dataset.tex==="f(x)")===!changing,"height of the wrong parabola");
    if(t===1){
      const markers=all("[data-tex]").map(n=>n.dataset.tex);
      for(const v of ["f(x)","f'(x)","x="+at,"="+(at**2+c*at+d),"="+(2*at+c)]){
        check(markers.includes(v),"missing "+v);
      }
    }
  }
  function checkRate(t){
    const {at,end,curve:[a,b,c,d]}=task;
    const f=x=>a*x**3+b*x*x+c*x+d;
    const first=f(at),average=end!==undefined;
    const dx=average?157/(end-at):95;
    const dy=average?150/Math.max(first,f(end)):27;
    const x0=average?88:170,y0=average?195-dy*first:142;
    const dot=required("[data-anchor]");
    compare(val(dot,"cx"),x0);compare(val(dot,"cy"),y0);
    const names=all("[data-tex]").map(n=>n.dataset.tex);
    check(["x","y",`(${at},${first})`].every(s=>names.includes(s)),"axes/anchor");
    function checkSlope(line,slope){
      for(const i of [1,2]){
        const step=(val(line,"x"+i)-x0)/dx;
        compare(val(line,"y"+i),y0-dy*step*slope);
      }
    }
    if(average){
      const rise=f(end)-first,run=end-at;
      const unit=v=>Math.min(1,Math.max(0,v));
      const p=unit((t-.02)/.34),q=unit((t-.36)/.34),r=unit((t-.7)/.3);
      compare(attr("[data-run]","x2"),x0+p*run*dx);
      compare(attr("[data-rise]","y2"),y0-q*rise*dy);
      const chord=required("[data-chord]");
      compare(val(chord,"x2"),x0+r*run*dx);
      checkSlope(chord,rise/run);
      check(names.includes(`(${end},${f(end)})`),"right endpoint");
      check(names.includes("+"+run)===(p===1),"horizontal change");
      check(names.includes((rise>0?"+":"")+rise)===(q===1),"vertical change");
    }else{
      const slope=2*b*at+c;
      const distance=(Math.cos(Math.PI*Math.min(1,Math.max(0,(t-.11)/.78)))+1)/2;
      const sides=all("[data-side]");
      check(sides.length===2,"both approaches");
      for(const [i,g] of sides.entries()){
        const sign=i?1:-1,h=sign*distance;
        checkSlope(g.querySelector("line"),slope+sign);
        const labels=[...g.querySelectorAll("[data-tex]")].map(n=>n.dataset.tex);
        check(labels.join("|")===String.raw`${sign}\to 0|${slope+sign}\to ${slope}`,"label on the wrong side");
        const moving=g.querySelector("[data-moving-point]");
        check(!!moving===!!distance,"secant at h=0");
        if(moving){
          compare(val(moving,"cx"),x0+dx*h);
          compare(val(moving,"cy"),y0-dy*(f(at+h)-first));
          checkSlope(g.querySelector("[data-chord]"),slope+b*h);
        }
      }
      check(!!svg.querySelector("[data-tangent]")===!distance,"tangent timing");
      if(!distance)checkSlope(required("[data-tangent]"),slope);
    }
  }
  function decadeAt(t){
    const n=task.power;
    const pairs=all("[data-endpoint]");
    check(pairs.length===2,"endpoints");
    const low=Math.min(.3*n,.31*n),high=Math.max(.3*n,.31*n);
    const left=Math.floor(n*Math.log10(2));
    check(left<low&&high<left+1,"not a single decade");
    const x=v=>26+288*(v-left);
    const interval=required("[data-bound-range]");
    compare(val(interval,"x1"),x(low));compare(val(interval,"x2"),x(high));
    compare(val(interval,"opacity"),Math.min(1,Math.max(0,(t-.83)/.09)));
    const numbers=all("[data-tex]").map(n=>n.dataset.tex);
    check([left,left+1].every(k=>numbers.includes(String(k))),"integer bounds");
    const colors=new Set();
    for(const [i,group] of pairs.entries()){
      const v=i ? .31 : .30;
      const labels=[...group.querySelectorAll("[data-tex]")];
      const values=labels.map(node=>node.dataset.tex);
      const dot=group.querySelector("circle"),path=group.querySelector("line");
      const progress=Math.min(1,Math.max(0,(t-(i ? .49 : .05))/.34));
      const start=i?252:88;
      const xx=start+(x(v*n)-start)*progress,yy=38+95*progress;
      compare(val(dot,"cx"),xx);compare(val(dot,"cy"),yy);
      compare(val(path,"x1"),start);compare(val(path,"y1"),38);
      compare(val(path,"x2"),xx);compare(val(path,"y2"),yy);
      const color=dot.getAttribute("stroke");
      colors.add(color);
      check(labels.every(node=>node.closest(".moving-label").style.color===getComputedStyle(dot).stroke),"endpoint color");
      check(dot.getAttribute("fill")==="white"&&color===path.getAttribute("stroke"),"strict endpoints");
      check(values[0]===v.toFixed(2),"unscaled bound");
      if(progress===1)check(values[1]===(v*n).toFixed(2),"scaled bound");
      else check(values.length===1,"bound printed too early");
    }
    check(colors.size===2,"ambiguous mapping");
  }
  function radiusAt(t){
    const [dx,dy]=task.point.map((v,i)=>v-task.center[i]);
    const C=required('[data-given="C"]'),P=required('[data-given="P"]');
    const x=val(C,"cx"),y=val(C,"cy");
    const ring=required("[data-circumference]"),radius=val(ring,"r");
    const u=dx*radius/Math.hypot(dx,dy),v=-dy*radius/Math.hypot(dx,dy);
    check(radius>0,"radius");
    compare(val(ring,"cx"),x);compare(val(ring,"cy"),y);
    compare(val(P,"cx"),x+u);compare(val(P,"cy"),y+v);
    const unit=k=>Math.min(1,Math.max(0,k));
    const line=(s,x1,y1,x2,y2)=>{
      compare(attr(s,"x1"),x1);compare(attr(s,"y1"),y1);
      compare(attr(s,"x2"),x2);compare(attr(s,"y2"),y2);
    };
    line('[data-side="x"]',x,y,x+u*unit(t/.16),y);
    line('[data-side="y"]',x+u,y,x+u,y+v*unit((t-.16)/.16));
    const turn=unit((t-.33)/.60)*Math.PI*2;
    const tipX=x+u*Math.cos(turn)+v*Math.sin(turn);
    const tipY=y+v*Math.cos(turn)-u*Math.sin(turn);
    line('[data-radius]',x,y,tipX,tipY);
    compare(parseFloat(ring.getAttribute("stroke-dasharray")),turn*radius);
    const end=new DOMPoint(x+radius*Math.cos(turn),y+radius*Math.sin(turn))
      .matrixTransform(svg.getScreenCTM().inverse().multiply(ring.getScreenCTM()));
    compare(end.x,tipX);compare(end.y,tipY);
    const names=all("[data-tex]").map(n=>n.dataset.tex);
    check(names.includes("P"),"fixed point");
    if(t===1)check(["C",String(Math.abs(dx)),String(Math.abs(dy))].every(s=>names.includes(s)),"final triangle");
  }
  function circle(time){
    const curve=required("[data-circumference]");
    const C=[val(curve,"cx"),val(curve,"cy")],radius=val(curve,"r");
    const point=(line,i)=>[val(line,"x"+i),val(line,"y"+i)];
    const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
    const base=required("[data-base]"),X=point(base,1),Y=point(base,2);
    const names=all("[data-tex]").map(n=>n.dataset.tex).sort().join("");
    compare(len(C,X),radius);compare(len(C,Y),radius);
    if(task.method==="diameter"){
      check(names==="ABC","diameter point names");
      const reach=required("[data-radius]"),tip=point(reach,2);
      compare(len(point(reach,1),C),0);compare(len(tip,C),radius);
      const u=task.b[0]-task.a[0],v=task.b[1]-task.a[1],length=Math.hypot(u,v);
      compare((Y[0]-X[0])/(2*radius),u/length);
      compare((Y[1]-X[1])/(2*radius),-v/length);
      for(const k of ["A","B"]){
        const half=required('[data-half="'+k+'"]');
        compare(len(point(half,1),point(half,2))/radius,Math.min(time/.26,1));
      }
      const arc=Math.min(1,Math.max(0,(time-.32)/.65))*2*Math.PI;
      compare(parseFloat(curve.getAttribute("stroke-dasharray")),arc*radius);
      const x=val(curve,"cx"),y=val(curve,"cy");
      const end=new DOMPoint(x+radius*Math.cos(arc),y+radius*Math.sin(arc)).matrixTransform(svg.getScreenCTM().inverse().multiply(curve.getScreenCTM()));
      compare(len([end.x,end.y],tip),0);
    }else{
      check(names==="ABCO","three-point names");
      const [u,v]=task.b;
      const scale=len(X,Y)/task.base;
      const B=point(required('[data-radius="B"]'),2);
      compare(B[0],X[0]+u*scale);compare(B[1],X[1]-v*scale);
      compare(C[0],(X[0]+Y[0])/2);
      const k=(u*u+v*v-u*task.base)/(2*v);
      compare(C[1],X[1]-scale*k*Math.min(1,Math.max(0,(time-.055)/.775)));
      const second=required("[data-second-bisector]");
      for(const i of [1,2])compare(len(point(second,i),X),len(point(second,i),B));
      if(time>=.83)compare(len(C,B),radius);
      else check(len(C,B)>radius-1e-6,"missed the third point");
      check((time<.83)===(val(second.parentNode,"opacity")===0)||time===.83,"second condition timing");
    }
  }
  function foot(time){
    const {a,b,c,point:[x,y]}=task;
    const P=required("[data-normal]"),Q=required("[data-long]"),R=required("[data-shortening]");
    const u=(l,i)=>[val(l,"x"+i),val(l,"y"+i)];
    const [px,py]=u(P,1),[hx,hy]=u(P,2),[qx,qy]=u(Q,2),[rx,ry]=u(R,2);
    const scale=Math.hypot(a,b),sign=Math.sign(a*x+b*y+c);
    compare((px-hx)/92,a*sign/scale);
    compare((py-hy)/92,-b*sign/scale);
    compare((qx-hx)/131,b/scale);
    compare((qy-hy)/131,a/scale);
    for(const line of [R,Q]){
      compare(u(line,1)[0],px);
      compare(u(line,1)[1],py);
    }
    compare(rx,hx+(qx-hx)*(1-time));
    compare(ry,hy+(qy-hy)*(1-time));
    compare(Math.hypot(rx-px,ry-py),Math.hypot(92,131*(1-time)));
    const given=required("[data-given]");
    for(const i of [1,2]){
      const [gx,gy]=u(given,i);
      compare(a*(gx-hx)-b*(gy-hy),0);
    }
    const value=!b&&time===1?"="+Math.abs(x+c):"";
    check(all("[data-tex]").map(n=>n.dataset.tex).sort().join("")==="HPQd"+value,"point names and length");
  }
  function fixed(time){
    const {normal,point:[a,b]}=task;
    const x=attr("[data-anchor]","cx"),y=attr("[data-anchor]","cy");
    const u=attr("[data-vertical]","x1"),v=attr("[data-horizontal]","y1");
    compare(u,attr("[data-vertical]","x2"));compare(v,attr("[data-horizontal]","y2"));
    const ink=all("foreignObject [data-tex]").map(n=>n.dataset.tex);
    check(ink.includes("P("+task.point+")"),"specified point");
    if(normal){
      const {fixed,value}=normal;
      check(ink.includes(fixed+"="+value),"given line");
      if(fixed==="x"){
        compare(v,y);
        check(ink.includes("y="+b)&&(value-a)*(u-x)>0,"line on wrong side");
      }else{
        compare(u,x);
        check(ink.includes("x="+a)&&(value-b)*(v-y)<0,"line on wrong side");
      }
    }else{
      compare(x,u);compare(y,v);
      check(ink.includes("x="+a)&&ink.includes("y="+b),"missing equations");
    }
    if(normal?.fixed!=="x")check(ink.includes("("+a+",t)"),"variable ordinate");
    if(normal?.fixed!=="y")check(ink.includes("(t,"+b+")"),"variable abscissa");
    const vert=attr("[data-vertical]","y2"),across=attr("[data-horizontal]","x2");
    for(const dot of all("circle:not([data-anchor])")){
      const a=val(dot,"cx"),b=val(dot,"cy");
      check(a===u&&b===vert||a===across&&b===v,"detached moving point");
    }
    if(time===1)check(vert<v&&across>u,"incomplete intersection");
  }
  function direction(time){
    const {run,rise,turn}=task;
    const scale=92/Math.hypot(run,rise);
    const values=all("foreignObject [data-tex]").map(n=>n.dataset.tex);
    const [firstX,firstY,from,lastX,lastY,to]=values;
    compare(+firstX,run);compare(+firstY,rise);
    compare(+lastX,turn?-rise:run);compare(+lastY,turn?run:rise);
    const withoutColor=s=>s.replace(/\\textcolor\{[^}]*\}\{([^}]+)\}/g,"$1");
    check(withoutColor(from).startsWith("m=\\dfrac{"+rise+"}{"+run+"}"),"initial gradient");
    check(withoutColor(to).startsWith("m'=\\dfrac{"+lastY+"}{"+lastX+"}"),"target gradient");
    for(const group of ["[data-original] ","[data-moving] "]){
      const coord=(id,key)=>attr(group+"[data-"+id+"]",key);
      const vec=(name)=>[coord(name,"x2")-coord(name,"x1"),coord(name,"y1")-coord(name,"y2")];
      const [u,v]=vec("run"),[r,s]=vec("rise"),[x,y]=vec("vector");
      for(const key of ["x","y"]){
        compare(coord("run",key+"1"),coord("vector",key+"1"));
        compare(coord("run",key+"2"),coord("rise",key+"1"));
        compare(coord("rise",key+"2"),coord("vector",key+"2"));
      }
      compare(u+r,x);compare(v+s,y);
      compare(u*r+v*s,0);
      compare(Math.hypot(u,v),scale*run);compare(Math.hypot(r,s),scale*Math.abs(rise));
      compare(u*s-v*r,scale*scale*run*rise);
      if(group.includes("original")||!turn||time<.45){
        compare(x,scale*run);compare(y,scale*rise);
      }else if(time>=.9){
        compare(x,-scale*rise);compare(y,scale*run);
      }
      if(time===1){
        const mid=(coord("vector","x1")+coord("vector","x2"))/2;
        compare(mid,group.includes("original")?85:265);
      }
    }
    if(time===1)compare(attr("[data-after]","opacity"),1);
  }
  function displacement(time){
    const dx=task.b[0]-task.a[0],dy=task.b[1]-task.a[1];
    const [a,b]=all("circle");
    const x=val(a,"cx"),y=val(a,"cy"),end=val(b,"cx"),top=val(b,"cy");
    const labels=all("foreignObject [data-tex]").map(n=>n.dataset.tex);
    check(labels[0]==="A("+task.a+")"&&labels[1]==="B("+task.b+")","endpoint names");
    if(task.numericChanges)check(labels[2]===(dx>0?"+":"")+dx&&labels[3]===(dy>0?"+":"")+dy,"signed numbers");
    else check(labels[2]==="\\Delta x="+dx&&labels[3]==="\\Delta y="+dy,"signed change");
    if(dx&&dy){
      compare((end-x)/dx,(y-top)/dy);
      compare(attr("[data-direct]","x2"),end);
      compare(attr("[data-direct]","y2"),top);
    }else check(!svg.querySelector("[data-direct]"),"spurious triangle");
    for(const [selector,u,v,c]of [
      ["[data-horizontal]",x,end,y],["[data-vertical]",y,top,end]
    ]){
      const [s,t]=selector.includes("horizontal")?["x","y"]:["y","x"];
      const line=svg.querySelector(selector);
      if(u===v){check(!line,"zero arrow");continue;}
      compare(val(line,s+"1"),u);compare(val(line,t+"1"),c);compare(val(line,t+"2"),c);
      const progress=(val(line,s+"2")-u)/(v-u);
      check(progress>=0&&progress<=1,"displacement overshoot");
      if(s==="y"&&dx&&time<.37)compare(progress,0);
      if(time>.68)compare(progress,1);
    }
    if(time===1){
      compare(attr("[data-rule]","opacity"),1);
      const term=n=>(n<0?"("+n+")":String(n))+"^2";
      const display=labels[4].replace(/\\textcolor\{[^}]+\}\{([^}]+)\}/g,"$1");
      if(kind==="components"){
        check(display==="\\overrightarrow{AB}=("+dx+","+dy+")","vector components "+display);
        const heads=all("[data-head]");
        check(heads.length===2,"missing arrowhead");
        for(const line of heads){
          compare(val(line,"x1"),end);
          compare(val(line,"y1"),top);
          check((end-x)*(end-val(line,"x2"))+(top-y)*(top-val(line,"y2"))>0,"backwards arrow");
        }
        return;
      }
      if(kind==="slope"){
        const gcd=(a,b)=>b?gcd(b,a%b):a;
        const g=gcd(Math.abs(dx),Math.abs(dy)),n=dy/g*Math.sign(dx),d=Math.abs(dx)/g;
        const value=d===1?String(n):(n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+d+"}";
        const raw="\\frac{"+dy+"}{"+dx+"}";
        check(display===(dx?(task.numericChanges?"":"m=")+"\\dfrac{"+dy+"}{"+dx+"}"+(value===raw?"":"="+value):"x="+task.a[0]),"slope "+display);
        return;
      }
      const expected=dx&&dy?"AB^2="+term(dx)+"+"+term(dy):"AB=\\left|"+(dx||dy)+"\\right|="+Math.abs(dx||dy);
      check(display===expected,"distance label "+display);
    }
  }
  function shiftAt(t){
    const {degrees}=task;
    const offset=degrees*Math.PI/180;
    const left=(degrees>0?-1:-2)*Math.PI/2;
    const X=x=>43+286*(x-left)/(3*Math.PI);
    const Y=y=>103-170*y/2.8;
    const layer=required("[data-shift-layer]");
    const matrix=layer.transform.baseVal.getItem(0).matrix;
    const dots=[...layer.querySelectorAll("circle")];
    compare(dots.length,2);
    for(const [i,dot] of dots.entries()){
      const shifted=new DOMPoint(val(dot,"cx"),val(dot,"cy")).matrixTransform(matrix);
      compare(shifted.x,X(i*Math.PI/2+offset*t));
      compare(shifted.y,Y(i));
    }
    // The translation also has to agree with the entire plotted sine,
    // independently of where the two highlighted points were placed.
    const trace=layer.querySelector("path").getAttribute("d").slice(1).split("L");
    check(trace.length>100,"incomplete graph");
    for(let j=0;j<trace.length;j+=8){
      const [x,y]=trace[j].split(" ").map(Number);
      const point=new DOMPoint(x,y).matrixTransform(matrix);
      const angle=left+3*Math.PI*(point.x-43)/286;
      compare(point.y,Y(Math.sin(angle-offset*t)));
    }
  }
  function waveAt(t){
    const {a,b,d,fn}=task;
    const w=268*Math.min(1,b);
    const top=Math.max(Math.abs(a),Math.abs(a)+d),bottom=Math.min(-Math.abs(a),d-Math.abs(a));
    const height=k=>34+138*(top-k)/(top-bottom);
    const f=fn==="sin"?Math.sin:Math.cos;
    let s=t*[b!==1,a!==1,d!==0].filter(Boolean).length;
    const shift=active=>{
      if(!active)return 0;
      const u=Math.min(1,Math.max(0,s--));
      return u*u*(3-2*u);
    };
    const sx=w*(1+(1/b-1)*shift(b!==1));
    const sy=1+(a-1)*shift(a!==1),dy=d*shift(d!==0);
    const nodes=all("[data-landmark]");
    compare(nodes.length,5);
    for(const [i,p] of nodes.entries()){
      compare(val(p,"cx"),48+i*sx/4);
      compare(val(p,"cy"),height(sy*f(i*Math.PI/2)+dy));
    }
    const trace=required("[data-wave]").getAttribute("d").slice(1).split("L");
    compare(trace.length,121);
    for(let i=0;i<=120;i+=5){
      const [x,y]=trace[i].split(" ").map(Number);
      compare(x,48+sx*i/120);
      compare(y,height(dy+sy*f(i*Math.PI/60)));
    }
  }
  function polesAt(t){
    const {lo,hi,b,ask}=task;
    const x=k=>95+232*(k-lo)/(hi-lo),u=p=>lo+(p-95)*(hi-lo)/232;
    const edges=Array.from({length:hi-lo+1},(_,i)=>lo+i);
    const poles=edges.filter(k=>k%2);
    const marks=all("line[data-pole]");
    compare(marks.length,poles.length);
    for(const [i,k] of poles.entries()){
      const el=marks[i];
      compare(val(el,"x1"),x(k));
      compare(val(el,"x2"),x(k));
      compare(val(el,"y1"),39);
      compare(Math.cos(k*Math.PI/2),0);
    }
    const curves=all("[data-branch]");
    const expectation=edges.filter(k=>k!==hi&&(k===lo||k%2)&&(k+(k%2?2*Math.atan(1/2.6)/Math.PI:0))<lo+t*(hi-lo));
    compare(curves.length,expectation.length);
    for(const el of curves){
      const path=el.getAttribute("d").slice(1).split("L").map(pair=>pair.split(" ").map(Number));
      const start=u(path[0][0]),end=u(path.at(-1)[0]);
      check(!poles.some(k=>start<=k&&k<=end),"curve crosses a pole");
      check(end<lo+t*(hi-lo)+1e-7,"curve continued past cursor");
      for(let i=0;i<path.length;i+=5){
        const [cx,cy]=path[i],theta=Math.PI*u(cx)/(2*b);
        compare(cy,147-54*Math.tan(b*theta)/2.6);
      }
    }
    const ticks=all("circle[data-value]");
    compare(ticks.length,ask==="branch"?3:0);
    for(const tick of ticks){
      const k=u(val(tick,"cx"));
      compare(Math.tan(k*Math.PI/2),val(tick,"data-value"));
      compare(val(tick,"cy"),147-54*val(tick,"data-value")/2.6);
    }
    for(const el of all("circle[data-end]")){
      const k=val(el,"data-end");
      check((k===hi||task.open)===(el.getAttribute("fill")==="white"),"endpoint inclusion");
      compare(val(el,"cx"),x(k));
    }
  }
  function solutionAt(t){
    const {cut,show}=task,angle=d=>Math.PI*d/180;
    const a=cut.at,other=cut.fn==="sin"?180-a:cut.fn==="cos"?-a:a+180;
    const angles=[a,(other+360)%360].sort((u,v)=>u-v);
    if(show==="circle"){
      const x=d=>180+76*Math.cos(angle(d)),y=d=>102-76*Math.sin(angle(d)),rail=d=>33+284*d/360;
      const points=all('[data-hit]');
      compare(points.length,angles.length);
      const dots=all('[data-current]');
      if(t<1){
        compare(dots.length,1);
        const target=(attr('[data-reading]',"cx")-33)*360/284;
        compare(val(dots[0],"cx"),x(target));
        compare(val(dots[0],"cy"),y(target));
      }else compare(dots.length,0);
      for(const [i,p] of points.entries()){
        const [circle,mark]=p.querySelectorAll("circle");
        const d=angles[i];
        compare(val(circle,"cx"),x(d));
        compare(val(circle,"cy"),y(d));
        compare(val(mark,"cx"),rail(d));
        compare(val(mark,"cy"),211);
        check(mark.getAttribute("fill")===circle.getAttribute("fill"),"lost angle correspondence");
        if(t===1)compare(val(p,"opacity"),1);
        else{
          const pos=attr('[data-reading]',"cx");
          if(Math.abs(pos-rail(d))>1e-5)compare(val(p,"opacity"),Number(pos>rail(d)));
        }
      }
      // Each chord or diameter must actually pass through both chosen points.
      const condition=required('[data-condition]');
      const v=condition.getPointAtLength(0),w=condition.getPointAtLength(condition.getTotalLength());
      for(const p of angles){
        const err=(x(p)-v.x)*(w.y-v.y)-(y(p)-v.y)*(w.x-v.x);
        compare(err/Math.hypot(w.y-v.y,w.x-v.x),0);
      }
      return;
    }
    const past=all("[data-solution]"),end=360*cut.turns;
    const smooth=p=>p*p*(3-2*p),two=cut.turns===2;
    const drop=smooth(two?Math.max(0,(t-.55)/.45):t);
    const move=smooth(two?Math.min(1,t/.45):1);
    compare(past.length,angles.length*cut.turns);
    for(const [i,p] of past.entries()){
      const a=angles[i%2]+(i>=2?360:0);
      compare(val(p,"data-solution"),a);
      const u=p.querySelector("[data-from]"),v=p.querySelector("[data-to]");
      const position=i<2?a:a-360*(1-move);
      const dx=40+282*position/end;
      const drift=i<2?0:24*Math.sin(Math.PI*move);
      compare(val(u,"cx"),dx);
      compare(val(u,"cy"),62+drift);
      compare(val(v,"cx"),dx);
      compare(val(v,"cy"),62+drift+114*drop);
      if(t===1){
        const angle=(val(v,"cx")-40)/282*(end/cut.scale);
        compare(angle*cut.scale,a);
        for(const label of p.querySelectorAll("g[opacity]"))compare(val(label,"opacity"),1);
      }
    }
  }
  function bandAt(t){
    const end=task.half?180:360,tan=task.fn==="tan",sin=task.fn==="sin";
    const radians=d=>d*Math.PI/180;
    const value=d=>Math[task.fn](radians(d)),level=value(task.at);
    const x=d=>67+246*d/end,y=v=>112-24*v;
    const point=d=>tan?[x(d),y(value(d))]:[180+70*Math.cos(radians(d)),103-70*Math.sin(radians(d))];
    const second=sin?180-task.at:tan?task.at+180:-task.at;
    const roots=[...new Set([task.at,(second+360)%360])].filter(a=>a<end);
    const poles=tan?(end===180?[90]:[90,270]):[];
    const cuts=[...new Set([0,...roots,...poles,end])].sort((a,b)=>a-b);
    const accept=d=>d>=0&&d<end&&!poles.includes(d)&&(
      Math.abs(value(d)-level)<1e-9?task.op.endsWith("e"):task.op.startsWith("g")?value(d)>level:value(d)<level);
    compare(all("[data-pole]").length,poles.length);
    compare(all("[data-limit]").length,roots.length);
    compare(all("[data-end]").length,cuts.length);
    for(const d of roots){
      const node=required('[data-limit="'+d+'"]'),p=point(d);
      compare(val(node,"cx"),p[0]);
      compare(val(node,"cy"),p[1]);
      check((node.getAttribute("fill")!=="white")===accept(d),"equality at "+d);
    }
    for(const d of cuts){
      const mark=required('[data-end="'+d+'"]'),dot=mark.querySelector("circle");
      check(Boolean(dot&&dot.getAttribute("fill")!=="white")===accept(d),"endpoint "+d);
      if(dot)compare(val(dot,"cx"),x(d));
      if(poles.includes(d)){
        const line=required('[data-pole="'+d+'"]');
        compare(val(line,"x1"),x(d));
        compare(val(line,"x2"),x(d));
      }
    }
    if(tan){
      compare(attr("[data-level]","y1"),y(level));
      const upper=required("[data-open-end]");
      compare(val(upper,"cx"),x(end));compare(val(upper,"cy"),y(0));
      check(upper.getAttribute("fill")==="white","upper limit included");
      compare(all("[data-branch]").length,poles.length+1);
    }
    const head=t===1?end:(attr("[data-reading]","cx")-67)*end/246;
    const cursor=all("[data-cursor]");
    if(t<1&&(!tan||Math.abs(value(head))<=3-1e-6)){
      compare(cursor.length,1);
      const p=point(head);
      compare(val(cursor[0],"cx"),p[0]);
      compare(val(cursor[0],"cy"),p[1]);
    }
    if(tan&&Math.abs(value(head))>3+1e-6)compare(cursor.length,0);
    let active=0;
    for(let i=1;i<cuts.length;i++){
      const a=cuts[i-1],b=cuts[i],to=Math.min(b,head);
      if(!accept((a+b)/2)||head<=a+1e-8)continue;
      active++;
      const section=required('[data-band="'+a+'"]');
      const strip=section.querySelector("[data-span]");
      compare(val(strip,"x1"),x(a));
      compare(val(strip,"x2"),x(to));
      const path=section.querySelector("[data-arc]");
      if(!path){
        check(tan&&value(to)<-3+1e-6,"missing active arc");
        continue;
      }
      const ends=path.getAttribute("d").match(/-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/gi).map(Number);
      if(tan){
        for(let j=0;j<ends.length;j+=2){
          const d=(ends[j]-67)*end/246;
          check(d>=a-1e-7&&d<=to+1e-7,"crossed an asymptote");
          compare(ends[j+1],y(value(d)));
        }
        const offset=90-180*Math.atan(3)/Math.PI;
        compare(ends[0],x(poles.includes(a)?a+offset:a));
        compare(ends.at(-2),x(Math.min(to,poles.includes(b)?b-offset:b)));
      }else{
        const p=point(a),q=point(to);
        compare(ends[0],p[0]);compare(ends[1],p[1]);
        compare(ends.at(-2),q[0]);compare(ends.at(-1),q[1]);
      }
    }
    compare(all("[data-span]").filter(n=>val(n,"x2")-val(n,"x1")>1e-8).length,active);
  }
  function additionAt(t){
    const ratio=([p,q])=>Math.atan(p/q);
    const a="first" in task?ratio(task.first):task.given?Math.asin(task.given/5):Math.PI/4;
    const b="second" in task?task.sign*ratio(task.second):task.given?Math.acos(12/13):
      ("check" in task?task.check:task.sign*task.b)*Math.PI/180;
    const tan=task.fn==="tan",cos=task.fn==="cos",u=t*b;
    const ox=106,oy=b<0?(tan?149:114):183;
    const X=ox+126*Math.cos(a+u),Y=oy-126*Math.sin(a+u);
    const line=(name,x,y,X,Y)=>{
      const el=required(name);
      [x,y,X,Y].forEach((n,i)=>compare(val(el,["x1","y1","x2","y2"][i]),n));
    };
    function arrow(name,x,y,X,Y,color){
      const key=`[data-part="${name}"] line`;
      if(Math.hypot(X-x,Y-y)<.001){
        check(!svg.querySelector(key),"spurious arrow "+name);
      }else{
        line(key,x,y,X,Y);
        check(required(key).getAttribute("stroke")===color,"wrong color for "+name);
      }
    }
    line("[data-radius]",ox,oy,X,Y);
    compare(attr("[data-result]","cx"),X);compare(attr("[data-result]","cy"),Y);
    const labels=all("[data-tex]").map(q=>q.dataset.tex);
    check(["x","y","O"].every(k=>labels.includes(k)),"coordinate labels");
    if(t===1)check(labels.includes(b<0?"-\\beta":"\\beta"),"rotation sign");
    const teal="#176c82",ochre="#936114";
    if(tan){
      arrow("run",ox,oy,X,oy,teal);arrow("rise",X,oy,X,Y,ochre);
      check((Math.abs(X-ox)<1e-8)===labels.includes("x=0"),"zero denominator");
    }else{
      check(labels.includes("\\alpha"),"start angle");
      const H=ox+126*Math.cos(a)*Math.cos(u),K=oy-126*Math.cos(a)*Math.sin(u);
      line("[data-base]",ox,oy,H,K);line("[data-side]",H,K,X,Y);
      if(cos){
        arrow("first",ox,212,H,212,teal);arrow("second",H,239,X,239,ochre);
      }else{
        arrow("first",290,oy,290,K,teal);arrow("second",323,K,323,Y,ochre);
      }
    }
  }
  function scaledAt(t){
    const xs=[85,265],cy=98,r=60,pi=Math.PI;
    const names=all("[data-tex]").map(e=>e.dataset.tex);
    const half=task.mode==="half"||task.mode==="wedge";
    check(names.join(",")===["x","y","\\theta","x","y",half?"\\dfrac{\\theta}2":"2\\theta"].join(","),"axis captions");
    const X=(j,a)=>xs[j]+r*Math.cos(a),Y=a=>cy-r*Math.sin(a);
    if(task.mode==="wedge"){
      const wedges=all("[data-wedge]");
      check(wedges.length===2,"two intervals");
      wedges.forEach((node,j)=>{
        const k=j?pi/360:pi/180;
        const points=node.querySelectorAll("circle");
        check(points.length===2,"two limits");
        [task.lo,task.hi].forEach((v,i)=>{
          const point=points[i];check(point.getAttribute("fill")==="white","open endpoint");
          compare(val(point,"cx"),X(j,v*k));compare(val(point,"cy"),Y(v*k));
        });
        const a=(task.lo+t*(task.hi-task.lo))*k;
        if(t>0){
          const parts=node.querySelector("path").getAttribute("d").split(" ");
          compare(+parts.at(-2),X(j,a));compare(+parts.at(-1),Y(a));
        }
        if(t>0&&t<1){
          const ray=node.querySelector("[data-ray]");
          compare(val(ray,"x2"),X(j,a));compare(val(ray,"y2"),Y(a));
        }
      });
      return;
    }
    let angles=[];
    const ratio=([p,q])=>p/q;
    switch(task.mode){
      case "double":{
        const [x,y]=task.point;
        angles=[Math.atan2(y,x)+(y<0?2*pi:0)];break;
      }
      case "half":{
        const a=Math.acos(ratio(task.cos));
        angles=[task.below?2*pi-a:a];break;
      }
      case "slope":{
        const a=Math.atan(ratio(task.ratio));
        angles=[a,a-pi];break;
      }
      case "value":{
        const sin=task.given==="sin",a=(sin?Math.asin:Math.acos)(ratio(task.ratio));
        angles=[a,sin?pi-a:-a];break;
      }
      case "exists":angles=[task.angle*pi/180];break;
      default:throw Error(task.mode);
    }
    const disks=all("[data-angle]");
    check(disks.length===2,"two circles");
    const tips=[];
    disks.forEach((node,j)=>{
      const marks=[...node.querySelectorAll("[data-position]")];
      check(marks.length===angles.length,"lost a solution");
      const colors=new Set();
      const projected=key=>[...node.querySelectorAll('[data-read="'+key+'"]')];
      const two=task.mode==="double"||task.mode==="half"&&["both","all"].includes(task.ask);
      const show=!(task.mode==="slope"||task.mode==="exists");
      const hasX=show&&(j?task.ask!=="sin":task.given!=="sin");
      const hasY=show&&(j?two||task.ask==="sin":!hasX);
      check(projected("x").length===(hasX?angles.length:0)&&projected("y").length===(hasY?angles.length:0),"coordinates");
      marks.forEach((mark,i)=>{
        const a=angles[i]*(1+(j?(half?-.5:1)*t:0));
        const tip=mark.querySelector("[data-tip]"),ray=mark.querySelector("[data-radius]");
        const x=val(tip,"cx"),y=val(tip,"cy");
        compare(x,X(j,a));compare(y,Y(a));
        compare(val(ray,"x1"),xs[j]);compare(val(ray,"y1"),cy);
        compare(val(ray,"x2"),x);compare(val(ray,"y2"),y);
        if(hasX){compare(val(projected("x")[i],"cx"),x);compare(val(projected("x")[i],"cy"),cy);}
        if(hasY){compare(val(projected("y")[i],"cx"),xs[j]);compare(val(projected("y")[i],"cy"),y);}
        const color=tip.getAttribute("fill");
        colors.add(color);
        if(j){
          check(tips[i]===color,"color identity");
          const trace=mark.querySelector("[data-sweep-arc]");
          if(Math.abs(a-angles[i])>.001){
            const d=trace.getAttribute("d").split(" ");
            check(+d[5]===+(Math.abs(a-angles[i])>pi)&&+d[6]===+(a<angles[i]),"turn direction or long arc");
          }
        }else tips.push(color);
      });
      check(colors.size===angles.length,"same color for different points");
      const pair=node.querySelector("[data-shared]");
      if(j&&t===1&&task.mode==="slope"){
        check(pair&&pair.querySelector("circle").getAttribute("fill")===tips[1]&&pair.querySelector("path").getAttribute("fill")===tips[0],"both colors remain at the shared point");
        const [x,y]=pair.getAttribute("transform").slice(10,-1).split(" ").map(Number);
        for(const a of angles){compare(x,X(j,2*a));compare(y,Y(2*a));}
      }else check(!pair,"early meeting");
    });
  }
  function harmonicAt(t){
    const trig=a=>a*Math.PI/180;
    const phase=task.phase;
    const r=phase%45===0?Math.SQRT2:2;
    const a=r*Math.cos(trig(phase)),b=r*Math.sin(trig(phase));
    const dec=n=>Math.abs(n)<2e-8?0:n;
    const labels=all("[data-tex]").map(e=>e.dataset.tex);
    if(task.mode==="combine"){
      const triangles=all("[data-triangle]");
      check(triangles.length===2&&labels.includes("\\varphi"),"triangles and angle");
      const colors=new Set();
      triangles.forEach((fig,i)=>{
        const d=81*(i?(1-t)/r+t/(r*r):1/r);
        const ox=i?278:90,y=94-d*b,x=ox+d*a;
        const point=fig.querySelector("[data-point]"),ray=fig.querySelector("[data-radius]");
        const X=fig.querySelector('[data-side="x"]'),Y=fig.querySelector('[data-side="y"]');
        compare(val(point,"cx"),x);compare(val(point,"cy"),y);
        compare(val(ray,"x1"),ox);compare(val(ray,"y1"),94);
        compare(val(ray,"x2"),x);compare(val(ray,"y2"),y);
        compare(val(X,"x1"),ox);compare(val(X,"x2"),x);
        compare(val(X,"y1"),94);compare(val(X,"y2"),94);
        compare(val(Y,"y1"),94);compare(val(Y,"y2"),y);
        compare(val(Y,"x1"),x);compare(val(Y,"x2"),x);
        colors.add(X.getAttribute("stroke"));colors.add(Y.getAttribute("stroke"));
        check(X.getAttribute("stroke")!==Y.getAttribute("stroke"),"ambiguous coordinates");
        const pair=fig.querySelectorAll("[data-tex]"),text=pair[pair.length-1].dataset.tex;
        for(const k of [X,Y])check(text.includes(k.getAttribute("stroke")),"coordinate lost its color");
        if(i){
          const radius=val(fig.querySelector("circle[data-unit]"),"r");
          const measure=fig.querySelector("[data-measure]");
          const unit=fig.querySelector('[data-tex="1"]')?.closest("foreignObject");
          check(unit&&Math.sign(val(unit,"y")+val(unit,"height")/2-94)===Math.sign(b),"unit marker on the arc side");
          compare(Math.abs(val(measure,"x1")-val(measure,"x2")),radius);
          compare(radius,81/r);
          if(t===1)compare(Math.hypot(x-ox,y-94),radius);
        }
      });
      check(colors.size===2,"the signs change color");
      return;
    }
    const hi=task.mode==="extrema"?task.end:360;
    const included=hi<360||task.mode==="unrestricted";
    const f=theta=>a*Math.sin(trig(theta))+b*Math.cos(trig(theta));
    const y=theta=>86-52*f(theta)/r,x=theta=>155+198*theta/hi;
    const cx=theta=>81+52*(a*Math.cos(trig(theta))-b*Math.sin(trig(theta)))/r;
    const u=hi*t,join=required("[data-height-link]");
    compare(val(join,"x1"),cx(u));compare(val(join,"x2"),x(u));
    compare(val(join,"y1"),y(u));compare(val(join,"y2"),y(u));
    compare(attr("[data-tip]","cx"),cx(u));compare(attr("[data-tip]","cy"),y(u));
    compare(attr("[data-arm]","x1"),81);compare(attr("[data-arm]","y1"),86);
    compare(attr("[data-arm]","x2"),cx(u));compare(attr("[data-arm]","y2"),y(u));
    const path=required("[data-trace]").getAttribute("d").slice(1).split("L");
    for(const j of [0,9,25,41,50,81,100]){
      const [px,py]=path[j].split(" ").map(Number);
      compare(px,x(u*j/100));compare(py,y(u*j/100));
    }
    const boundary=svg.querySelector("[data-end]");
    if(t===1){
      check(boundary&&((boundary.getAttribute("fill")==="white")===!included),"excluded end");
      compare(val(boundary,"cx"),353);compare(val(boundary,"cy"),y(hi));
    }else{
      check(!boundary,"premature end");
      compare(attr("[data-height]","cx"),x(u));compare(attr("[data-height]","cy"),y(u));
    }
    const level=task.level==="sqrt3"?Math.sqrt(3):task.level;
    if(task.mode==="roots"){
      compare(attr("[data-level]","y1"),86-52*level/r);
      compare(attr("[data-level]","y2"),86-52*level/r);
    }
    const ticks=all("[data-angle]").map(g=>{
      const angle=val(g,"data-angle");
      check(0<=angle&&angle<=hi,"angle outside interval");
      const labels=[...g.querySelectorAll("[data-tex]")].map(e=>e.dataset.tex);
      const pi=n=>{
        if(!n)return "0";
        let i=Math.abs(n),j=180;
        while(j)[i,j]=[j,i%j];
        const numerator=(Math.abs(n)===i?"":Math.abs(n)/i)+"\\pi";
        return (n<0?"-":"")+(i===180?numerator:"\\dfrac{"+numerator+"}{"+180/i+"}");
      };
      check(labels.join(",")===[pi(angle),pi(angle+phase)].join(","),"angles shifted inconsistently");
      for(const k of g.querySelectorAll("foreignObject"))compare(val(k,"x")+val(k,"width")/2,x(angle));
      return angle;
    });
    const data=Array.from({length:hi+1},(_,k)=>f(k));
    const max=Math.max(...data),min=Math.min(...data);
    const targets=data.flatMap((v,k)=>(task.mode==="roots"?dec(v-level)===0:dec(v-max)===0||dec(v-min)===0)?[k]:[]);
    const current=all("[data-mark]").map(mark=>{
      const a=val(mark,"data-mark");
      compare(val(mark,"cx"),x(a));compare(val(mark,"cy"),y(a));
      return a;
    }).sort((i,j)=>i-j);
    const focus=all("[data-circle-hit]").map(p=>{
      const angle=val(p,"data-circle-hit");
      compare(val(p,"cx"),cx(angle));compare(val(p,"cy"),y(angle));
      return angle;
    }).sort((i,j)=>i-j);
    check(focus.join(",")===current.filter(k=>k!==360).join(","),"height on circle does not match");
    check(targets.every(k=>ticks.includes(k)),"lost angle pair");
    check(current.join(",")===targets.filter(a=>a<=u).join(","),"marked the wrong height");
  }
  function measureAt(t){
    const clamp=x=>Math.max(0,Math.min(1,x));
    const length=sel=>required(sel).getTotalLength();
    const tex=sel=>all(sel+" [data-tex]").map(e=>e.dataset.tex);
    if(task.mode==="extension"){
      const {beyondB,part}=task;
      const given=tex("g").join("");
      check(given===(beyondB?"ABF":"FAB"),"extension on wrong side");
      const whole=length("[data-span=whole]"),sub=length("[data-span=part]");
      compare(whole,272*clamp(2.4*t));
      compare(sub,(part===undefined?94:part*272)*clamp(2.4*t-1.15));
      if(t===1)check(sub<whole,"the part should be contained in the whole");
    }else if(task.mode==="median"){
      const {part,n}=task;
      const unit=part?String(n):n%3?`\\frac{${n}}{3}`:String(n/3);
      check(tex("svg")[0]===`${part?"GD":"AD"}=${n}`,"wrong extent");
      compare(length("[data-span]"),(part?96:288)+22);
      for(let i=0;i<3;i++){
        const key=`[data-piece="${i}"]`;
        const p=part?clamp(2.5*t-1+i):clamp(3.45*t-i);
        compare(length(key+" line"),96*p);
        check(tex(key)[0]===unit,"third mislabeled");
      }
    }else if(task.mode==="height"){
      const {a,b}=task;
      const first="[data-base=BD]",second="[data-base=DC]";
      compare(attr("[data-height]","y2"),26+128*clamp(2.8*t));
      compare(length(first),298*a/(a+b)*clamp(3*t-.9));
      compare(length(second),298*b/(a+b)*clamp(3*t-1.9));
      compare(attr(first,"y1"),attr(second,"y1"));
      compare(attr("[data-height]","x1"),attr("[data-height]","x2"));
      // H is on DC, so ABD's height must reach the extension of BD.
      check(attr("[data-height]","x1")>attr(second,"x1"),"incorrect height foot");
    }else{
      const {a,b}=task;
      for(let i=0;i<2;i++){
        const p=(i?a+(b-a)*clamp((t-.08)/.74):a)/b,scale=[a,b][i];
        const key=`[data-similar="${i}"]`;
        compare(length(key+" [data-length=h]"),126*p);
        compare(length(key+" [data-length=x]"),132*p);
        check(tex(key).join()===(scale===1?"h,x":`${scale}h,${scale}x`),"wrong enlargement");
        if(i&&p<1-1e-8)compare(attr(key+" [data-dimensions]","opacity"),0);
      }
    }
  }
  function centerAt(t){
    const clamp=x=>Math.max(0,Math.min(1,x));
    const mark=name=>{
      const c=required(`[data-center-mark="${name}"]`);
      return [val(c,"cx"),val(c,"cy")];
    };
    const dist=([x,y],[u,v])=>Math.hypot(x-u,y-v);
    check(all("[data-tex]").some(e=>e.dataset.tex===(task.mode==="right"?`AC=${task.n}`:String(task.n))),"given measurement");
    if(task.mode==="right"){
      const [A,B,C,D,O]="ABCDO".split("").map(mark);
      compare(dist(A,C),dist(B,D));
      for(const point of [A,B,C,D])compare(dist(O,point),dist(A,C)/2);
      const line="[data-diagonal]",p=clamp((t-.34)*2.8);
      for(const [i,k] of ["x","y"].entries())compare(attr(line,k+"2"),B[i]+p*(D[i]-B[i]));
      if(t<.7)compare(val(required("[data-center-mark=O]").parentNode,"opacity"),0);
      return;
    }
    const inner=task.mode==="in",O=mark(inner?"I":"O"),r=attr("[data-sweep]","r");
    const p=clamp((t-.08)/.85);
    const tip=el=>[val(el,"x2"),val(el,"y2")];
    compare(dist(O,tip(required("[data-rotating]"))),r);
    compare(Number(required("[data-sweep]").getAttribute("stroke-dasharray").split(" ")[0]),2*Math.PI*r*p);
    const radii=all("[data-radial] line").map(tip);
    for(const end of radii)compare(dist(O,end),r);
    if(inner){
      const [[x0,y0],[x1,y1],[x2,y2]]=radii;
      compare(y0,186);compare(x0,O[0]);
      compare(x1,82);compare(y1,O[1]);
      compare(y2,36+.75*(x2-82));
      compare((x2-O[0])+.75*(y2-O[1]),0);
    }else for(const [i,name] of ["A","C","B"].entries())compare(dist(mark(name),radii[i]),0);
  }
  function cevianAt(t){
    const {bd,dc,ce,ea,external,given}=task;
    const {af,fb}=given??{af:dc*ea,fb:bd*ce};
    const P=Object.fromEntries(all('[data-corner]').map(c=>[c.dataset.corner,[val(c,'cx'),val(c,'cy')]]));
    const {A,B,C,D,E,F}=P;
    const dist=([x,y],[u,v])=>Math.hypot(x-u,y-v);
    compare(dist(B,D)/dist(D,C),bd/dc);
    compare(dist(C,E)/dist(E,A),ce/ea);
    compare(dist(A,F)/dist(F,B),af/fb);
    compare(dist(A,B),dist(A,F)+(external?-1:1)*dist(F,B));
    check(all('[data-hypothesis] line').length===(given?0:external?1:3),"conclusion or hypothesis");
    const result=all("[data-conclusion] line");
    check(result.length===(task.conclusion?(external?1:3):0),"unexpected result lines");
    const paired=task.comparePositions&&task.conclusion;
    const progress=paired?Math.min(1,t/.88):Math.max(0,Math.min(1,(t-.72)/.26));
    const meeting=all("[data-meeting]");
    check(meeting.length===(paired&&!external&&progress===1?1:0),"premature or missing intersection");
    if(meeting.length){
      const mid=[val(meeting[0],"cx"),val(meeting[0],"cy")];
      for(const [u,v] of [[A,D],[B,E],[C,F]])compare(dist(u,mid)+dist(mid,v),dist(u,v));
    }
    if(paired&&external)compare(dist(F,D)+dist(D,E),dist(F,E));
    for(const [i,line] of result.entries()){
      check(given&&bd*ce*given.af===dc*ea*given.fb,"inapplicable converse");
      const [from,to]=external?[F,E]:[[A,D],[B,E],[C,F]][i];
      for(const [j,k] of ["x","y"].entries()){
        compare(val(line,k+"1"),from[j]);compare(val(line,k+"2"),from[j]+progress*(to[j]-from[j]));
      }
    }
    const frac=(x,y)=>`\\dfrac{${x}}{${y}}`;
    const readings=[frac("BD","DC")+"="+frac(bd,dc),frac("CE","EA")+"="+frac(ce,ea),
      frac("AF","FB")+(given?"="+frac(af,fb):"")];
    const paths=[[B,D,C],[C,E,A],[A,F,B]];
    check(all('[data-route]').length===3,"three ratios");
    for(const [i,[p,q,r]] of paths.entries()){
      const prefix='[data-route="'+i+'"]',ink=prefix+' [data-ratio]';
      const lines=all(prefix+' line');
      const progress=(paired?3:task.intro?3*t:((task.conclusion?Math.min(1,t/.7):t)-.16)*3/.84)-i;
      const clamp=u=>Math.min(1,Math.max(0,u));
      compare(attr(ink,"opacity"),clamp(progress*3));
      check(required(ink+" [data-tex]").dataset.tex===readings[i],"wrong ratio");
      for(const [j,from,to,done] of [[0,p,q,clamp(progress*2.4)],[1,q,r,clamp((progress-.48)*2.4)]]){
        for(const [k,a] of ["x","y"].entries()){
          compare(val(lines[j],a+"1"),from[k]);
          compare(val(lines[j],a+"2"),from[k]+(to[k]-from[k])*done);
        }
      }
    }
  }
  function intervalAt(t){
    const third="end" in task.right,positive=typeof task.base==="number";
    const left=151,right=300,smaller=task.relation.startsWith("<")===positive;
    const mark=third?225.5:smaller?300:239;
    const lo=smaller?left:mark,hi=smaller?mark:third?right:333;
    const expected={domain:[left,third?right:333],comparison:[mark,smaller?119:333],solution:[lo,hi]};
    for(const [id,[a,b]] of Object.entries(expected)){
      const row=required('[data-row="'+id+'"]'),line=row.querySelector("line");
      const draw=id==="solution"?Math.min(1,Math.max(0,(t-.56)/.38)):1;
      compare(val(line,"x1"),a);
      compare(val(line,"x2"),a+(b-a)*draw);
      if(t<1)continue;
      for(const x of [a,b]){
        if(x===119||x===333){
          check(row.querySelector('[data-arrow="'+(x===119?-1:1)+'"]'),"missing arrow "+id);
        }else{
          const dot=[...row.querySelectorAll("circle")].find(e=>val(e,"cx")===x);
          check(dot&&((dot.getAttribute("fill")!=="white")===(x===mark&&task.relation.endsWith("="))),"endpoint of "+id);
        }
      }
    }
    const fall=Math.min(1,Math.max(0,(t-.06)/.60));
    const guides=all("[data-descend]");
    check(guides.length===(smaller||third?2:1),"irrelevant domain constraint transferred");
    for(const line of guides){
      const x=val(line,"x1"),y=x===mark?94:32;
      check(x===lo||x===hi,"wrong boundary selected");
      compare(val(line,"x2"),x);
      compare(val(line,"y1"),y);
      compare(val(line,"y2"),y+(156-y)*fall);
    }
    compare(attr("[data-overlap]","x"),lo);
    compare(attr("[data-overlap]","width"),hi-lo);
    compare(attr("[data-overlap]","height"),124*fall);
  }
  function substitutionAt(t){
    const {values,base,expression}=task, min=Math.min(0,...values),max=Math.max(0,...values);
    const position=x=>40+244*(x-min)/(max-min),positive=expression==="power",zero=position(0);
    const axis=required("[data-allowed]"),s=Math.min(1,t/.3);
    compare(val(axis,"x1"),positive?zero:zero+s*(15-zero));
    compare(val(axis,"x2"),zero+s*(310-zero));
    check(!!all("[data-open]").length===positive,"0 belongs to the range of the log only");
    if(positive)compare(attr("[data-open]","cx"),zero);
    for(const [i,x] of values.entries()){
      const marker=required('[data-value="'+x+'"]'),line=required('[data-link="'+x+'"]');
      compare(val(marker,"cx"),position(x));
      compare(val(marker,"cy"),76);
      compare(val(line,"x1"),position(x));
      const entry=all("[data-choice]")[i];
      const valid=!positive||x>0;
      check(entry.dataset.choice===(valid?"keep":"exclude"),"admissible candidate");
      if(t<1)continue;
      compare(val(line,"x2"),81+i*179);
      compare(val(entry,"opacity"),1);
      const result=entry.querySelector("[data-tex]")?.dataset.tex;
      if(!valid){
        check(!result&&entry.textContent.includes("除く"),"negative exponential candidate returned to x");
        continue;
      }
      const value=positive?String(Math.round(Math.log(x)/Math.log(base))):
        x<0?"\\frac{1}{"+base**(-x)+"}":String(base**x);
      check(result==="x="+value,"candidate returned to wrong value");
    }
  }
  function powerAt(t){
    const {base,coefficient:m,offset:k,power:n,relation:op}=task;
    const a=typeof base==="number"?base:1/base.reciprocalOf;
    const root=(n-k)/m,target=a**n;
    const marks=all("[data-boundary]"),drawing=all("[data-interval]")[0];
    const isSolution=x=>{
      const y=a**(m*x+k);
      return op==="="?Math.abs(y-target)<1e-9:op.startsWith(">")?y>target:y<target;
    };
    compare(a**(m*root+k),target);
    compare(attr("[data-threshold]","y1"),114);
    compare(attr("[data-threshold]","y2"),114);
    for(const mark of marks){
      compare(val(mark,"cx"),166);
      check((mark.getAttribute("fill")!=="white")===op.endsWith("="),"open or closed boundary");
    }
    if(t===1){
      check(marks.length===2,"intersection and x tick");
      check(Math.abs(attr("[data-threshold]","x1")-attr("[data-threshold]","x2"))===270,"incomplete reference line");
      compare(attr("[data-project]","y2"),167);
      check(!!drawing===(op!=="=")&&!!all("[data-ray]").length===!!drawing,"missing or extraneous solution ray");
    }
    if(!drawing)return;
    const u=(val(drawing,"x2")-166)/135;
    const span=Math.min(1/Math.abs(m*Math.log(a)),root===0?Infinity:.88*Math.abs(root));
    if(Math.abs(u)<1e-7)return;
    const x=root+u*span,y=a**(m*x+k);
    check(isSolution(x)&&!isSolution(2*root-x),"wrong side selected");
    compare(val(drawing,"y2"),167);
    const portion=required("[data-selected]"),p=portion.getPointAtLength(portion.getTotalLength());
    check(Math.abs(p.x-val(drawing,"x2"))<.01&&Math.abs(p.y-(167-53*y/target))<.01,"curve separated from solution");
    if(t<.95){
      compare(attr("[data-match]","cx"),val(drawing,"x2"));
      compare(attr("[data-match]","cy"),167-53*y/target);
      compare(attr("[data-cursor]","y1"),167-53*y/target);
      compare(attr("[data-cursor]","y2"),167);
    }
  }
  function compassAt(t){
    const step=task.step,now=step+t;
    compare(val(svg,"data-step-number"),step);
    check(svg.dataset.construction===task.kind,"wrong construction");
    const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
    const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
    const length=(a,b)=>Math.hypot(...sub(a,b));
    const pt=m=>[val(m,"cx"),val(m,"cy")];
    const mark=id=>pt(required('[data-point="'+id+'"]'));
    if(task.kind==="ratio"&&task.compare){
      const goal=svg.closest("figure").querySelector("[data-partition-goal]");
      check(goal?.dataset.partitionGoal===task.goal.join(":"),"wrong requested ratio");
      if(step<2)check(!svg.querySelector("[data-partition-count]"),"ratio revealed too early");
      if(step===2&&t===1){
        for(const [id,from,to,units] of [
          ["first-base","A","P",task.part],["last-base","P","B",task.count-task.part],
        ]){
          const group=required('[data-partition-count="'+id+'"]');
          const marks=[...group.querySelectorAll("line")];
          check(marks.length===units-1&&group.querySelector("[data-tex]")?.dataset.tex===String(units),"wrong number of intervals");
          const [x,y]=mark(from),[end]=mark(to);
          for(const [i,line] of marks.entries()){
            compare(val(line,"x1"),x+(end-x)*(i+1)/units);
            compare((val(line,"y1")+val(line,"y2"))/2,y);
          }
        }
      }
    }
    if(t===1){
      const dots=all("[data-point]");
      for(const m of dots){
        const node=m.nextElementSibling;
        if(!node?.matches("foreignObject"))continue;
        const pos=[val(node,"x")+val(node,"width")/2,val(node,"y")+val(node,"height")/2];
        const own=length(pos,pt(m));
        check(own<32,m.dataset.point+" label too far away");
        for(const other of dots)if(m!==other)check(length(pos,pt(other))>own+3,
          m.dataset.point+" ambiguous with "+other.dataset.point);
      }
    }
    const arc=id=>required('[data-arc="'+id+'"]');
    const radial=id=>val(arc(id),"data-radius");
    const sides=(id,a,b)=>{
      const line=required('[data-line="'+id+'"]');
      const v=[val(line,"x2")-val(line,"x1"),val(line,"y2")-val(line,"y1")];
      check(length(v,[0,0])>0,"missing line "+id);
      compare(dot(v,[a[1]-b[1],b[0]-a[0]]),0);
    };
    for(const arm of all("[data-arm]")){
      const x=val(arm,"x1"),y=val(arm,"y1");
      const end=[val(arm,"x2"),val(arm,"y2")],parent=arm.parentElement;
      compare(x,val(parent,"data-cx"));
      compare(y,val(parent,"data-cy"));
      compare(length([x,y],end),val(parent,"data-radius"));
      const p=parent.querySelector("path");
      const last=p.getPointAtLength(p.getTotalLength());
      check(length([last.x,last.y],end)<.25,"compass arm left its arc");
    }
    function checkFold(p,q,start,end){
      const f=(now-start)/(end-start);
      const tip=svg.querySelector("[data-fold]");
      if(f>1e-8&&f<1-1e-8)check(tip,"missing fold");
      if(tip){
        const k=(1-Math.cos(f*Math.PI))/2;
        compare(length(pt(tip),p.map((x,i)=>x+k*(q[i]-x))),0);
      }
    }
    if(task.kind==="perpendicular"||task.kind==="parallel"){
      const P=mark("P"),base=required('[data-line="base"]');
      const X=[val(base,"x1"),val(base,"y1")],Y=[val(base,"x2"),val(base,"y2")];
      const angle=task.angle*Math.PI/180;
      compare((Y[0]-X[0])/length(X,Y),Math.cos(angle));
      compare((X[1]-Y[1])/length(X,Y),Math.sin(angle));
      check(((Y[1]-X[1])*(P[0]-X[0])-(Y[0]-X[0])*(P[1]-X[1]))*task.side>0,"wrong side of given line");
      if(now<.64)return;
      const A=mark("A"),B=mark("B");
      compare(length(A,B)+length(X,A)+length(B,Y),length(X,Y));
      compare(length(P,A),length(P,B));
      for(const name of ["A","B"])compare(radial("base-"+name),length(P,A));
      if(now<1.64)return;
      const Q=mark("Q");
      compare(length(A,Q),length(B,Q));
      for(const name of ["A","B"])compare(radial("other-"+name),length(Q,A));
      compare(dot(sub(P,Q),sub(A,B)),0);
      if(now>1.64)sides("axis",P,Q);
      if(task.kind==="perpendicular"){
        checkFold(A,B,2.3,2.76);
      }else if(now>=2.45){
        const T=mark("T"),U=mark("U");
        compare(length(P,T),length(P,U));
        compare(length(T,U),2*length(P,T));
        compare(length(T,U),radial("top")+radial("bottom"));
        compare(dot(sub(T,U),sub(A,B)),0);
        if(now>=2.97){
          const C=mark("C"),D=mark("D");
          check(length(C,D)>0,"second pair of arcs did not cross");
          for(const center of [T,U])for(const hit of [C,D])compare(length(center,hit),radial("cross-0"));
          compare(length(C,P)+length(P,D),length(C,D));
          compare(dot(sub(C,D),sub(T,U)),0);
          if(now>3)sides("parallel",A,B);
        }
      }
      return;
    }
    if(task.kind==="bisect-angle"||task.kind==="bisect-segment"){
      const A=mark("A"),B=mark("B");
      const angle=task.kind==="bisect-angle";
      const O=angle?mark("O"):null;
      const unit=(a,b)=>sub(b,a).map(x=>x/length(a,b));
      if(angle){
        compare(dot(unit(O,A),unit(O,B)),Math.cos(task.opening*Math.PI/180));
        if(now>=.88){
          const P=mark("P"),Q=mark("Q");
          compare(length(O,P),radial("given"));
          compare(length(O,Q),radial("given"));
          compare(dot(unit(O,A),unit(O,P)),1);
          compare(dot(unit(O,B),unit(O,Q)),1);
        }
      }
      if(now>=(angle?1.68:.7)){
        const P=mark("P"),Q=mark("Q");
        const u=angle?O:P,v=angle?mark("R"):Q,p=angle?P:A,q=angle?Q:B;
        check(length(u,v)>0&&length(p,q)>0,"two different intersections are needed");
        compare(length(u,p),length(u,q));compare(length(v,p),length(v,q));
        compare(dot(sub(u,v),sub(p,q)),0);
        if(angle){
          compare(radial("p"),length(v,P));
          compare(radial("q"),length(v,Q));
          compare(radial("given"),radial("q"));
        }else for(let i=0;i<4;i++)compare(radial("cross-"+i),length(P,A));
        if(now>(angle?1.68:.7))sides("axis",u,v);
        if(angle)checkFold(p,q,2.25,2.88);
        else checkFold(p,q,1.4,1.95);
        if(!angle&&now>=2.01){
          const M=mark("M");
          compare(length(M,A)*2,length(A,B));compare(length(M,B),length(M,A));
          compare(dot(sub(A,M),sub(P,M)),0);
        }
      }
      return;
    }
    if(task.kind==="divide"||task.kind==="ratio"){
      const A=mark("A"),B=mark("B"),n=task.count,k=task.part;
      const bearing=task.angle*Math.PI/180,d=length(A,B);
      compare((B[0]-A[0])/d,Math.cos(bearing));
      compare((A[1]-B[1])/d,Math.sin(bearing));
      const at=(end,f)=>A.map((v,j)=>v+f*(end[j]-v));
      if(now>=.95){
        const C=mark("C");
        const end=i=>mark(i===k?"D":i===n?"C":"tick-"+i);
        for(let i=1;i<=n;i++){
          compare(length(end(i),at(C,i/n)),0);
          const tick=arc("tick-"+i);
          const center=[val(tick,"data-cx"),val(tick,"data-cy")];
          compare(length(center,at(C,(i-1)/n)),0);
          compare(radial("tick-"+i),length(A,C)/n);
        }
        const stop=task.kind==="divide"?1:k;
        const slide=svg.querySelector("[data-slide]");
        const u=(now-1.22)/.74;
        if(u>1e-8&&u<1-1e-8)check(slide,"missing moving parallel");
        if(slide){
          const f=1+u*(stop/n-1);
          compare(length([val(slide,"x1"),val(slide,"y1")],at(C,f)),0);
          compare(length([val(slide,"x2"),val(slide,"y2")],at(B,f)),0);
        }
        if(now>=1.96)for(let i=stop;i<n;i++){
          if(task.kind==="ratio"&&i!==k)continue;
          const p=mark(i===k?"P":"part-"+i);
          const line=required('[data-line="parallel-'+i+'"]');
          compare(length([val(line,"x1"),val(line,"y1")],end(i)),0);
          compare(length([val(line,"x2"),val(line,"y2")],p),0);
          sides("parallel-"+i,C,B);
          compare(length(p,at(B,i/n)),0);
          compare(length(A,p)/length(p,B),i/(n-i));
        }
      }
      return;
    }
    const O=mark("O"),R=radial("given");
    const ray=mark(task.kind==="tangent-point"?"T":"P");
    const bearing=task.angle*Math.PI/180,d=length(ray,O);
    compare((ray[0]-O[0])/d,Math.cos(bearing));
    compare((O[1]-ray[1])/d,Math.sin(bearing));
    if(task.kind==="tangent-point"){
      compare(d,R);
      if(now>=1.42){
        const A=mark("A"),B=mark("B");
        compare(length(ray,A),radial("equal"));
        compare(length(ray,B),length(ray,A));
        compare(radial("equal"),radial("same-opening"));
        compare(length(A,B),2*length(ray,B));
      }
      if(now>=1.95)for(let i=0;i<4;i++)check(radial("cross-"+i)>radial("equal"),"arcs cannot cross");
      if(now>2){
        const line=required('[data-line="tangent"]');
        const a=[val(line,"x1"),val(line,"y1")];
        compare(dot(sub(a,ray),sub(ray,O)),0);
        sides("tangent",a,ray);
      }
      return;
    }
    check(d>R,"exterior point must be outside");
    if(now>=.94){
      const M=mark("M");
      compare(length(O,M),d/2);
      compare(length(ray,M),d/2);
      if(now>1)compare(radial("aux"),d/2);
      if(now>=1.55)for(const name of ["T","U"]){
        const X=mark(name);
        compare(length(X,O),R);
        compare(length(X,M),d/2);
        compare(dot(sub(X,ray),sub(X,O)),0);
        if(now>1.59)sides("tangent-"+name,ray,X);
        if(now>2)sides("radius-"+name,O,X);
      }
    }
  }
  function complexPointAt(t){
    const {a,b,conjugate}=task;
    const labels=all("[data-tex]").map(n=>n.dataset.tex);
    const names=["\\mathrm{Re}","\\mathrm{Im}","O","z",String(a),String(b),
      ...(conjugate?["\\overline{z}",String(-b)]:["|z|"])];
    check(names.every(s=>labels.includes(s)),"missing component or endpoint");
    const origin=required("[data-origin]"),target=required("[data-z]"),line=required("[data-radius]");
    const ox=val(origin,"cx"),oy=val(origin,"cy"),x=val(target,"cx"),y=val(target,"cy");
    const unit=(x-ox)/a;
    check(unit>0,"real axis is reversed");
    compare((oy-y)/unit,b);
    compare(Math.hypot(x-ox,y-oy)/unit,Math.sqrt(a*a+b*b));
    const tick=(sel,key)=>attr(sel,key);
    const clamp=n=>Math.max(0,Math.min(1,n));
    compare(tick("[data-real]","x2"),ox+(x-ox)*(conjugate?1:clamp(t/.25)));
    compare(tick("[data-imaginary]","y2"),oy+(y-oy)*(conjugate?1:clamp((t-.25)/.35)));
    const fraction=conjugate?1:clamp((t-.6)/.4);
    compare(val(line,"x1"),ox);
    compare(val(line,"y1"),oy);
    compare(val(line,"x2"),ox+fraction*(x-ox));
    compare(val(line,"y2"),oy+fraction*(y-oy));
    const px=tick("[data-trace]","cx"),py=tick("[data-trace]","cy");
    if(conjugate){
      const fold=clamp((t-.08)/.82);
      compare(px,x);
      compare((oy-py)/unit,b*Math.cos(Math.PI*fold));
      compare(tick("[data-second-radius]","x2"),x);
      compare(tick("[data-second-radius]","y2"),2*oy-y);
      if(t===1){
        compare(py+y,2*oy);
        compare(tick("[data-reflection]","y2"),py);
        compare(Math.hypot(px-ox,py-oy),Math.hypot(x-ox,y-oy));
      }
    }else{
      compare(px,tick("[data-real]","x2"));
      compare(py,tick("[data-imaginary]","y2"));
    }
  }
  function shiftedWasherAt(t){
    const x=val(svg,"data-cut"),y=task.axis;
    check(x>0&&x<1,"expected an interior cut");
    const ends=[x,task.lower==="square"?x*x:0];
    const sizes=ends.map(v=>Math.abs(y-v)).sort((a,b)=>b-a);
    const [R,r]=sizes,sign=y>0?1:-1;
    const middle=val(required('[data-measure="R"]'),"y1");
    const cut=required("[data-section]");
    const names=all("[data-tex]").map(n=>n.dataset.tex);
    const outer=y>0?String(y):"x+"+(-y);
    const inner=y>0?y+"-x":task.lower==="square"?"x^2+1":String(-y);
    for(const tex of ["y="+y,"y=x",task.lower==="square"?"y=x^2":"y=0","R="+outer,"r="+inner])
      check(names.includes(tex),"missing "+tex);
    // Compute the two radii independently from the distances to the axis.
    const slide=Math.min(1,t/.22),m=slide*slide*(3-2*slide);
    const cx=94+m*(269-94),cy=middle+m*(72-middle);
    const unit=(104-m*45)/R;
    const angle=val(svg,"data-angle"),view=val(svg,"data-view");
    check(angle>=0&&angle<=2*Math.PI&&view>=0&&view<=Math.PI/2,"view or angle");
    for(const [i,label,key] of [[0,"R","outer"],[1,"r","inner"]]){
      const measure=required('[data-measure="'+label+'"]');
      compare(val(measure,"y1"),middle);
      compare(val(measure,"y2"),middle+sign*sizes[i]*104/R);
      compare(val(cut,"y"+(i+1)),val(measure,"y2"));
      const arc=required("[data-"+key+"]").points;
      compare(arc.length,113);
      for(const j of [0,12,28,56,84,112]){
        const theta=angle*j/112;
        compare(arc[j].x,cx+unit*sizes[i]*Math.sin(theta)*Math.sin(view));
        compare(arc[j].y,cy+sign*unit*sizes[i]*Math.cos(theta));
      }
      if(t<.82){
        const ray=required("[data-ray]");
        compare(val(ray,"x"+(2-i)),arc[112].x);
        compare(val(ray,"y"+(2-i)),arc[112].y);
      }else{
        const radius=required('[data-radius="'+key+'"]');
        compare(val(radius,"x1"),cx);
        compare(val(radius,"y1"),cy);
        compare(val(radius,"x2"),arc[i===0?0:28].x);
        compare(val(radius,"y2"),arc[i===0?0:28].y);
      }
    }
    if(t===1){
      compare(angle,Math.PI*2);compare(view,Math.PI/2);
      compare((R**2-r**2),y>0?2*x*y-x*x:y===-2?x*x+4*x:2*x-x**2-x**4);
    }
  }
  function rotationAt(t){
    const horizontal=task==="y",disk=horizontal||task==="disk";
    check(svg.dataset.rotationAxis===(horizontal?"y":"x"),"axis");
    const labels=all("[data-tex]").map(n=>n.dataset.tex);
    const expected={
      disk:["1","y=\\sqrt{1-x}","\\tfrac34","R=\\sqrt{1-x}"],
      ring:["1","y=x","y=1","\\tfrac12","R=1","r=x"],
      y:["-1","y=1","y=x^2","R=\\sqrt y"],
      x:["-1","y=1","y=x^2","R=1","r=x^2"],
    };
    check(["x","y","0",...expected[task]].every(s=>labels.includes(s)),"slice labels");
    const source=required("[data-section]");
    const line=(node,end,x,y)=>{
      compare(val(node,"x"+end),x);
      compare(val(node,"y"+end),y);
    };
    // Independent coordinates for x=3/4, x=1/2 and (-3/4,9/16).
    const [x,y,R,r]={
      disk:[105,145,.5,0],ring:[80,145,1,.5],
      y:[140,88.75,.75,0],x:[65,145,1,9/16],
    }[task];
    line(source,1,x,y-r*100);
    line(source,2,horizontal?65:x,horizontal?y:y-R*100);
    const f=Math.min(1,t/.22),u=f*f*(3-2*f);
    const cx=x*(1-u)+257*u,cy=y*(1-u)+94*u;
    const scale=100-37*u;
    const view=val(svg,"data-view"),angle=val(svg,"data-angle");
    compare(angle,2*Math.PI*Math.max(0,Math.min(1,(t-.22)/.6)));
    const ray=required("[data-ray]");
    const curves=disk?[["outer",R,2]]:[["outer",R,2],["inner",r,1]];
    for(const [key,radius,end] of curves){
      const points=required("[data-"+key+"]").points;
      compare(points.length,113);
      for(const j of [0,14,28,56,84,112]){
        const a=angle*j/112;
        const h=scale*radius*Math.cos(a),z=scale*radius*Math.sin(a)*Math.sin(view);
        compare(points[j].x,cx+(horizontal?-h:z));
        compare(points[j].y,cy+(horizontal?z:-h));
      }
      line(ray,end,points[112].x,points[112].y);
    }
    if(disk){
      line(ray,1,cx,cy);
      check(!svg.querySelector("[data-hole],[data-inner]"),"disk has a hole");
    }else if(u===1){
      const hole=required("[data-hole]");
      line(hole,1,cx,cy);
      if(t<.82)line(hole,2,val(ray,"x1"),val(ray,"y1"));
      else{
        const extension=required("[data-extension]");
        line(extension,1,cx,cy);
        line(extension,2,val(ray,"x1"),val(ray,"y1"));
        const a=Math.PI/2*(t-.82)/.18;
        line(hole,2,cx-scale*r*Math.sin(a)*Math.sin(view),cy-scale*r*Math.cos(a));
      }
    }
    if(t===1)compare(view,Math.PI/2);
  }
  function washerAt(t){
    const R=task==="level"?4:2,r=1,scale=64/R;
    const labels=all("[data-tex]").map(n=>n.dataset.tex);
    check(["x","y","0","1","2","x=1","R="+R,"r=1"].every(s=>labels.includes(s)),"missing section or radii");
    const cut=required("[data-section]");
    for(const k of ["x1","x2"])compare(val(cut,k),86);
    compare(val(cut,"y1"),126);
    compare(val(cut,"y2"),156-30*R);
    const [upper,lower]=all("polyline");
    for(const j of [0,16,32,48,64]){
      const x=j/32;
      compare(lower.points[j].x,32+54*x);
      compare(upper.points[j].x,32+54*x);
      compare(lower.points[j].y,156-30*x*x);
      compare(upper.points[j].y,156-30*(R===4?4:2*x));
    }
    const view=val(svg,"data-view"),turn=val(svg,"data-angle");
    check(view>=0&&view<=Math.PI/2&&turn>=0&&turn<=Math.PI*2,"angle outside sweep");
    for(const [key,h,a] of [["outer",R,"2"],["inner",r,"1"]]){
      const arc=required("[data-"+key+"]").points;
      compare(arc.length,113);
      for(const j of [0,14,28,56,84,112]){
        const angle=turn*j/112;
        compare(arc[j].x,255+scale*h*Math.sin(angle)*Math.sin(view));
        compare(arc[j].y,99-scale*h*Math.cos(angle));
      }
      if(t<.82){
        const line=required("[data-ray]");
        compare(val(line,"x"+a),arc[112].x);
        compare(val(line,"y"+a),arc[112].y);
      }else{
        const line=required('[data-radius="'+key+'"]');
        compare(val(line,"x1"),255);compare(val(line,"y1"),99);
        const endpoint=arc[key==="outer"?0:28];
        compare(val(line,"x2"),endpoint.x);compare(val(line,"y2"),endpoint.y);
      }
    }
    if(t===1){compare(view,Math.PI/2);compare(turn,Math.PI*2);}
  }
  function rightRatio(t){
    const {focus,opposite,adjacent,hypotenuse,scale}=task;
    const dir=focus==="B"?-1:1;
    const factor=1+(scale-1)*Math.min(1,Math.max(0,(t-.19)/.61));
    const side=name=>required(`[data-side="${name}"]`);
    const start=n=>[val(n,"x1"),val(n,"y1")],end=n=>[val(n,"x2"),val(n,"y2")];
    const length=n=>Math.hypot(end(n)[0]-start(n)[0],end(n)[1]-start(n)[1]);
    const a=side("adjacent"),b=side("opposite"),c=side("hypotenuse");
    compare(length(a)/length(c),adjacent/hypotenuse);
    compare(length(b)/length(c),opposite/hypotenuse);
    compare(length(c),240*factor/scale);
    compare(start(c)[0],dir===1?44:284);
    compare(end(c)[0],start(c)[0]+dir*length(c));
    check(start(b)[1]<start(c)[1],"C is on the wrong side");
    for(const j of [0,1]){
      compare(start(c)[j],start(a)[j]);
      compare(end(c)[j],end(b)[j]);
      compare(end(a)[j],start(b)[j]);
    }
    const fromC=n=>n.map((v,i)=>v-end(a)[i]);
    const u=fromC(start(c)),v=fromC(end(c));
    compare((u[0]*v[0]+u[1]*v[1])/length(c)**2,0);
    required("[data-right]");
    required("[data-angle]");
    const labels=all("foreignObject [data-tex]").map(n=>n.dataset.tex);
    check(labels.includes(focus==="theta"?"\\theta":focus),"missing chosen angle");
    if(factor===1||factor===scale){
      for(const n of [opposite,adjacent,hypotenuse]){
        const label=factor===1?String(n):`${n}\\to ${n*scale}`;
        check(labels.includes(label),"missing length "+label);
        if(n!==hypotenuse&&adjacent!==opposite){
          // A reflected triangle can show all three correct values with
          // one of them next to the wrong leg. Check which side of C
          // the painted measurement is on, not just the set of values.
          const item=all("foreignObject [data-tex]").find(e=>e.dataset.tex===label);
          const html=item.querySelector(".katex-html");
          const box=r(r(html).width?html:item.querySelector(".katex-mathml semantics>:first-child"));
          const center=new DOMPoint(box.x+box.width/2,box.y+box.height/2)
            .matrixTransform(svg.getScreenCTM().inverse());
          check(dir*(center.x-end(a)[0])*(n===opposite?1:-1)>0,"length at the wrong leg "+label);
        }
      }
    }else check(labels.filter(tex=>tex===`\\times ${scale}`).length===3,"missing common scale");
    if(scale===1){
      for(const k of ["A","B","C"])check(labels.includes(k),"missing vertex "+k);
      compare(length(required("[data-traced]")),length(b)*Math.max(0,Math.min(1,(t-.18)/.53)));
    }else if(factor>1)compare(length(required("[data-original]")),length(b)/factor);
  }
  function stripAt(f){
    const {width,height,left}=task;
    const arc=task.kind==="ellipse";
    const w=108*width/height;
    const x0=144-w/2,base=142,dir=left?-1:1;
    const labels=all("foreignObject [data-tex]").map(el=>el.dataset.tex);
    for(const label of ["0","x","y",String(width),String(height)])check(labels.includes(label),"missing "+label);
    const u=arc?(left?Math.cos(f*Math.PI/2):Math.sin(f*Math.PI/2)):
      (left?1-f**task.xPower:f**task.xPower);
    const v=arc?(left?Math.sin(f*Math.PI/2):Math.cos(f*Math.PI/2)):f**task.yPower;
    const x=x0+w*u,y=base-108*v;
    compare(attr("[data-point]","cx"),x);
    compare(attr("[data-point]","cy"),y);
    compare(attr("[data-height]","x1"),x);
    compare(attr("[data-height]","x2"),x);
    compare(attr("[data-height]","y1"),base);
    compare(attr("[data-height]","y2"),y);
    const covered=required("[data-covered]").points;
    compare(covered.getItem(0).x,x0+(left?w:0));
    compare(covered.getItem(covered.numberOfItems-1).x,x);
    compare(covered.getItem(covered.numberOfItems-1).y,base);
    if(f===1)required("[data-heading]");
    if(svg.querySelector("[data-heading]")){
      const transform=required("[data-heading]").transform.baseVal;
      const tip=transform.getItem(0).matrix;
      check(Math.hypot(x-tip.e,y-tip.f)>15,"moving point covers arrow");
      const axis=transform.getItem(1).matrix;
      check(axis.a*dir>0,"arrow points against increasing t");
    }
    const along=left?1-u:u;
    const sides=all("[data-side]");
    check(sides.length===(along>=.39-1e-10?2:0),"strip entered at wrong x");
    if(sides.length){
      const seen=Math.min(Math.max(0,along-.39),.22);
      const a=val(sides[0],"x1"),b=val(sides[1],"x1");
      compare((b-a)*dir,w*seen);
      compare(a,144-dir*.11*w);
      const mark=required("[data-projection]");
      compare(mark.getPointAtLength(0).x,a);
      compare(mark.getPointAtLength(mark.getTotalLength()).x,b);
      for(const side of sides){
        const x=(val(side,"x1")-x0)/w,h=(base-val(side,"y1"))/108;
        compare(val(side,"x1"),val(side,"x2"));
        compare(val(side,"y2"),base);
        if(arc)compare(x*x+h*h,1);
        else compare(h**task.xPower,(left?1-x:x)**task.yPower);
      }
    }
    const dx=labels.filter(s=>s.includes("Delta"));
    check(along<.61-1e-10?!dx.length:dx.length===1&&dx[0]===(left?"-":"")+"\\Delta x","signed width");
  }
  function primitiveAt(t){
    const c=task*Math.max(0,Math.min(1,(t-.09)/.65));
    compare(attr("[data-shift]","data-shift"),c);
    const [before,after]=all("polyline"),[tangent,intercept]=all("circle");
    const square=task===1,scale=square?45:32;
    const zero=square?32:35,focus=square?57:45;
    for(const i of [0,16,zero,focus,square?64:58]){
      const a=before.points[i],b=after.points[i];
      const x=(a.x-82)/scale;
      compare(a.x,b.x);
      compare(a.y-b.y,c*scale);
      compare((square?111:51)-b.y,scale*((square?x*x/2:x)+c));
      if(i===focus||i===zero){
        const node=i===focus?tangent:intercept;
        compare(val(node,"cx"),b.x);compare(val(node,"cy"),b.y);
      }
    }
    if(!square)check([...after.points].every(p=>p.x<82+scale),"non-positive argument");
    compare(attr("line","x2")-attr("line","x1"),attr("line","y1")-attr("line","y2"));
    const labels=all("[data-tex]").map(n=>n.dataset.tex);
    check(labels.includes(square?"v'=x":"v'=1"),"unchanged derivative");
    check(labels.some(n=>n.startsWith("u'v="))===(t>=.74),"timing of cancellation");
    if(t===1){
      check(labels[3].endsWith(task===1?"+1":"-1"),"chosen constant");
      check(labels.at(-1).endsWith(square?"=x":"=1"),"remaining product");
    }
  }
  function completionAt(t){
    const labels=all("[data-tex]").map(n=>n.dataset.tex);
    const {half,constant}=task;
    check(labels[0]===`${2*half}\\div2=${half}`,"halved coefficient");
    const placed=t>=.87;
    compare(labels.filter(x=>x.includes("=")).length,1+Number(t>=.43)+Number(placed));
    if(t>=.43){
      check(labels[1].includes("{+"+half**2+"}"),"square before correction");
      check(labels[1].endsWith("{"+(half>0?"+":"")+half+"})^2"),"binomial");
    }
    if(placed){
      check(labels.at(-1).includes("{-"+half**2+"}+"+constant),"subtraction");
    }
  }
  function boxSection(t){
    const [w,d,h]=task.sides;
    const [ac]=all('line[stroke-width="3.5"]');
    const x=val(ac,"x1"),y=val(ac,"y1"),z=val(ac,"x2");
    compare(val(ac,"y2"),y);
    const expected={
      "4,7,4":[162,"\\sqrt{65}","9"],
      "4,6,3":[162,"2\\sqrt{13}","\\sqrt{61}"],
      "12,16,15":[136,"20","25"]
    }[task.sides.join()];
    compare(z-x,expected[0]);
    const pos=val(svg,"data-cuboid-plane");
    const names=all("[data-tex]").map(a=>a.dataset.tex);
    check(names.includes("A")&&names.includes("C"),"diagonal endpoints");
    if(pos===1||pos===2){
      check(names.includes("AC="+expected[1]),"base length");
      const scale=(z-x)/Math.hypot(w,d);
      if(pos===1){
        const [,B]=required("polygon").points;
        compare(Math.hypot(x-B.x,y-B.y),w*scale);
        compare(Math.hypot(z-B.x,y-B.y),d*scale);
      }else{
        const [,,G]=required("polygon").points;
        compare(G.x,z);
        compare(y-G.y,h*scale);
        check(names.includes("AG="+expected[2]),"space length");
      }
    }
    if(t===1)compare(pos,task.plane+1);
  }
  function productsAt(t){
    const mean=j=>task.reduce((v,p)=>v+p[j],0)/task.length;
    const xs=mean(0),ys=mean(1);
    let scale;
    const rows=all("[data-deviation]");
    compare(rows.length,task.length);
    for(const [i,node] of rows.entries()){
      const dx=task[i][0]-xs,dy=task[i][1]-ys;
      const u=val(node,"data-u"),v=val(node,"data-v");
      const values=[...node.querySelectorAll("[data-tex]")].map(n=>Number(n.dataset.tex));
      compare(values[0],dx);compare(values[1],dy);
      if(t*4>=i+.66){
        compare(values.length,3);compare(values[2],dx*dy);
      }else compare(values.length,2);
      scale??=(u-72)/dx;
      check(scale>0,"positive plotting scale");
      compare(72+scale*dx,u);
      compare(103-scale*dy,v);
      const marks=[...node.children].filter(n=>n.tagName!=="foreignObject").slice(-2);
      check(marks[0].tagName===marks[1].tagName,"marker differs in plot and table");
      check(marks[0].getAttribute("fill")===marks[1].getAttribute("fill"),"marker color");
      if(t===1){
        const ink=getComputedStyle(node.querySelectorAll(".moving-label")[2]).color;
        check(ink===getComputedStyle(marks[0]).fill,"signed product color");
      }
    }
  }
  function schoolGeometry(t){
    const pos=name=>{
      const selector='[data-vertex="'+name+'"] circle';
      const p=[attr(selector,"cx"),attr(selector,"cy")];
      check(all("foreignObject [data-tex]").some(e=>e.dataset.tex===name),"unlabelled "+name);
      return p;
    };
    const length=([x,y],[u,v])=>Math.hypot(x-u,y-v);
    const dot=([x,y],[u,v],[a,b])=>(x-u)*(a-u)+(y-v)*(b-v);
    const angle=(a,o,b)=>Math.acos(Math.max(-1,Math.min(1,dot(a,o,b)/(length(a,o)*length(b,o)))))*180/Math.PI;
    const A=pos("A"),B=pos("B");
    const labels=all("foreignObject [data-tex]").map(e=>e.dataset.tex);
    if(kind==="triangle-choice"){
      if(task==="opposite"){
        const C=pos("C");
        compare(angle(B,A,C),45);compare(angle(A,B,C),60);
        compare(length(B,C)/length(A,C),Math.sqrt(2/3));
        if(t===1)compare(all("[data-trace]").filter(el=>val(el,"data-trace")===1).length,2);
      }else if(t>=.6){
        const C=pos("C");
        compare(angle(B,A,C),60);compare(length(A,C)/length(A,B),3/7);
        if(t===1)compare(attr("[data-close]","data-close"),1);
      }
      return;
    }
    if(kind==="corner"){
      const C=pos("C"),{a,b,cross}=task,c=180-a-b;
      compare(angle(C,A,B),a);
      compare(angle(A,B,C),b);
      compare(angle(A,C,B),c);
      for(const cap of all("[data-cap]")){
        const size=val(cap,"data-cap");
        check([c,a,b,a+b].some(k=>Math.abs(k-size)<1e-5),"sector size changed");
        if(t===1&&!cross&&val(cap,"data-x")===C[0])compare(val(cap,"data-y"),C[1]);
      }
      if(cross&&t>=.35){
        const D=pos("D"),E=pos("E");
        compare(angle(A,C,D),180);compare(angle(B,C,E),180);
        compare(angle(D,C,E),c);compare(angle(B,C,D),a+b);
      }
      if(t===1){
        for(const d of cross?[c,a+b]:[a,b,c])check(labels.includes(d+"^\\circ"),"angle "+d);
        if(cross)compare(labels.filter(k=>k===c+"^\\circ").length,2);
        else{
          const onTop=all("[data-cap]").filter(cap=>length(C,[val(cap,"data-x"),val(cap,"data-y")])<.001);
          compare(onTop.length,3);
          compare(onTop.reduce((sum,k)=>sum+val(k,"data-cap"),0),180);
        }
      }
      return;
    }
    if(task.mode==="angle"){
      const O=pos("O");
      compare(angle(A,O,B),task.angle);
      if(task.proof||t>=.28){
        const P=pos("P"),Q=pos("Q");
        compare(length(O,P),length(O,Q));
        compare(angle(P,O,Q),task.angle);
        if(task.proof||t>=.68){
          const R=pos("R");
          compare(length(P,R),length(Q,R));compare(length(P,R),length(O,P));
          compare(angle(P,O,R),task.angle/2);compare(angle(R,O,Q),task.angle/2);
          if(task.proof){
            const F=[attr("[data-paper]","cx"),attr("[data-paper]","cy")];
            const axis=length(O,R),w=Math.min(1,Math.max(0,(t-.06)/.84));
            compare(dot(F,O,R)/axis,dot(P,O,R)/axis);
            compare(length(P,F),length(P,Q)*.5*(1-Math.cos(w*Math.PI)));
            if(t===1)compare(length(Q,F),0);
          }
        }
      }
    }else{
      const arcs=all("[data-arc]");
      if(arcs.length){
        const radius=val(arcs[0],"data-radius");
        if(task.mode==="expand"&&t<=.16)compare(2*radius,length(A,B));
        if(task.mode==="segment")compare(radius,length(A,B));
        for(const arc of arcs)compare(val(arc,"data-radius"),radius);
        if(svg.querySelector('[data-vertex="P"]')){
          const P=pos("P"),Q=pos("Q");
          for(const v of [P,Q]){
            compare(length(A,v),radius);compare(length(B,v),radius);
          }
          check(length(P,Q)>0,"distinct intersections");
          compare(0,(A[0]-B[0])*(P[0]-Q[0])+(A[1]-B[1])*(P[1]-Q[1]));
        }
      }
      if(t===1)check(pos("P")[1]<pos("Q")[1],"two intersections");
    }
  }
  function heightsAt(t){
    const {foot,distance:d,given,side}=task,inward=given==="points";
    const ease=u=>u<0?0:u>1?1:u*u*(3-2*u);
    const progress=ease((t-.05)/(inward ? .72 : .51)),done=progress===1;
    const expected=["z=0"];
    if(!inward||done){
      expected.push("H("+foot+",0)");
      compare(attr("[data-h]","cx"),160);
      compare(attr("[data-h]","cy"),116);
    }else check(!all("[data-h]").length,"common foot before the two perpendiculars meet");
    for(const sign of [1,-1]){
      const direction=sign>0?"above":"below";
      const tag='[data-side="'+direction+'"]';
      const allowed=inward||side==="both"||direction===side;
      const opacity=allowed?1:1-ease((t-.72)/.21);
      check(all(tag).length===(opacity===0?0:1),"retained side of plane");
      if(!opacity)continue;
      compare(attr(tag,"opacity"),opacity);
      const y=116-85*sign,from=inward?y:116,to=inward?116:y,tip=from+(to-from)*progress;
      for(const x of ["x1","x2"])compare(attr(tag+" line",x),160);
      compare(attr(tag+" line","y1"),from);
      compare(attr(tag+" line","y2"),tip);
      if(!done){
        compare(attr(tag+" [data-tip]","cx"),160);
        compare(attr(tag+" [data-tip]","cy"),tip);
      }else expected.push(String(d));
      if(inward||done){
        const unique=side!=="both"&&allowed&&ease((t-.72)/.21)===1;
        const name=inward?(sign>0?"Q":"P"):unique?"P":"";
        expected.push(name+"("+foot+","+sign*d+")");
        compare(attr(tag+" [data-end]","cx"),160);
        compare(attr(tag+" [data-end]","cy"),y);
      }else check(!all(tag+" [data-end]").length,"point before reaching the specified distance");
    }
    const seen=all("foreignObject [data-tex]").map(n=>n.dataset.tex).sort();
    check(seen.join("|")===expected.sort().join("|"),"signed coordinates, unsigned lengths and time of reveal");
  }
  function planeDistanceAt(t){
    if("foot" in task)return heightsAt(t);
    const {p:[x,y,z],q}=task;
    const [px,py]=[attr("[data-p]","cx"),attr("[data-p]","cy")];
    const bottom=attr("[data-normal]","y1"),top=attr("[data-normal]","y2");
    compare(attr("[data-normal]","x1"),px);
    compare(attr("[data-normal]","x2"),px);
    compare(bottom,py);
    check(top<=bottom,"the plane is above this point");
    const labels=all("foreignObject [data-tex]").map(node=>node.dataset.tex);
    check(labels.includes("z=0"),"plane equation");
    const [a,b]=[...required("[data-plane]").points];
    if(!q&&t!==1){
      compare(attr("[data-climbing]","cy"),top);
      check(!labels.some(v=>v.startsWith("H")),"premature foot");
      return;
    }
    const hx=attr("[data-h]","cx"),hy=attr("[data-h]","cy");
    compare(px,hx);compare(top,hy);
    compare(((b.x-a.x)*(hy-a.y)-(b.y-a.y)*(hx-a.x))/Math.hypot(b.x-a.x,b.y-a.y),0);
    check(labels.includes(String(Math.abs(z))),"length PH");
    if(!q){
      check(labels.includes("H("+x+","+y+",0)")&&labels.includes("P("+task.p+")"),"order of coordinates");
      compare(py-hy,100*Math.cos(.51));
      return;
    }
    const qx=attr("[data-q]","cx"),qy=attr("[data-q]","cy");
    for(const s of ["P","H","Q"])check(labels.includes(s),"point "+s);
    const base=Math.hypot(q[0]-x,q[1]-y),sq=(q[0]-x)**2+(q[1]-y)**2+z**2;
    check(labels.includes(String(base)),"length HQ");
    if(t===1){
      const unit=(py-hy)/Math.abs(z),answer=Math.sqrt(sq);
      compare(qy,hy);
      compare(qx-hx,unit*base);
      compare(Math.hypot(px-qx,py-qy),unit*answer);
      check(labels.includes(Number.isInteger(answer)?String(answer):"\\sqrt{"+sq+"}"),"length PQ");
    }
  }
  function coordinateWalk(t){
    const {x,y,slope,tex:name}=task;
    const ox=attr("[data-horizontal]","x1"),oy=attr("[data-horizontal]","y1");
    const h=slope===undefined?y:slope*x;
    const X=ox+18*x*Math.min(t*2,1),Y=oy-18*h*Math.max(0,t*2-1);
    compare(attr("[data-horizontal]","x2"),X);
    compare(attr("[data-horizontal]","y2"),oy);
    compare(attr("[data-vertical]","x1"),X);
    compare(attr("[data-vertical]","x2"),X);
    compare(attr("[data-vertical]","y1"),oy);
    compare(attr("[data-vertical]","y2"),Y);
    compare(attr("[data-tip]","cx"),X);
    compare(attr("[data-tip]","cy"),Y);
    if(slope!==undefined||t===1){
      const dot=required("[data-position]");
      check(dot.dataset.position===name,"point label");
      compare(val(dot,"cx"),ox+18*x);
      compare(val(dot,"cy"),oy-18*y);
    }
    if(t===1){
      const labels=all("[data-tex]").map(n=>n.dataset.tex);
      for(const s of ["x","y","O",name,x,y,h])check(labels.includes(String(s)),"missing "+s);
      if(slope!==undefined)check(labels.includes("y="+slope+"x"),"line label");
    }
  }
  function pointReadAt(t){
    const reverse=task.mode==="level",shift=task.mode==="intercept";
    const a=reverse?task.root:task.x;
    const c=shift?task.y-task.slope*a:reverse?0:task.intercept;
    const base=x=>task.slope?task.slope*x:x*x;
    const h=base(a)+c,y=task.mode==="compare"?task.y:h;
    const lo=Math.min(0,c,h,y,shift?base(a):0),hi=Math.max(0,c,h,y,shift?base(a):0);
    const X=x=>182+x*100/Math.abs(a),Y=y=>54+125*(hi-y)/(hi-lo);
    const point=(el,x,y)=>{compare(val(el,"cx"),X(x));compare(val(el,"cy"),Y(y));};
    const text=all("[data-tex]").map(e=>e.dataset.tex);
    check(text.includes("x")&&text.includes("y")&&text.includes("O"),"axes and origin");
    const label="y="+(task.slope?task.slope+"x":"x^2")+(shift?"+c":!c?"":c<0?String(c):"+"+c);
    check(text.includes(label),"wrong function label "+label);
    const path=required("[data-graph]").getAttribute("d").slice(1).split(/[QL ]/).map(Number);
    check(path.length===(task.slope?4:6),"missing graph");
    for(let j=0;j<=32;j++){
      const u=j/32,v=1-u;
      const px=v*path[0]+u*path.at(-2);
      const py=task.slope?v*path[1]+u*path[3]:v*v*path[1]+2*u*v*path[3]+u*u*path[5];
      const x=(px-182)*Math.abs(a)/100;
      compare(py,Y(base(x)+(shift?c*t:c)));
      check(px>=31.99&&px<=332.01&&py>=31.99&&py<=201.01,"clipped graph");
    }
    const trace=task.fromY===undefined?t:1;
    const v=Math.min(2*trace,1),w=Math.max(0,2*trace-1);
    const hits=all("[data-hit]");
    if(reverse){
      check(text.includes(String(h)),"given height");
      const line=required("[data-level]");
      compare(val(line,"x1"),X(-v*a));compare(val(line,"x2"),X(v*a));
      compare(val(line,"y1"),Y(h));compare(val(line,"y2"),Y(h));
      check(hits.length===(v===1?2:0),"loss of an intersection");
      const drops=all("[data-drop]");
      hits.forEach((p,i)=>{
        const x=i?a:-a;
        point(p,x,h);
        compare(val(drops[i],"x1"),X(x));compare(val(drops[i],"x2"),X(x));
        compare(val(drops[i],"y1"),Y(h));compare(val(drops[i],"y2"),Y(h*(1-w)));
        if(t===1)check(text.includes(String(x)),"preimage");
      });
      return;
    }
    check(text.includes(String(a)),"given input");
    if(shift||task.mode==="compare"){
      const start=task.fromY??y;
      point(required("[data-given-point]"),a,start*(1-t)+y*t);
      if(start===y||t===1)check(text.includes(String(y)),"given height");
    }
    if(shift){
      compare(attr("[data-shift]","x2"),X(a));
      compare(attr("[data-shift]","y1"),Y(y));
      compare(attr("[data-shift]","y2"),Y(base(a)+c*t));
      point(required("[data-intercept]"),0,c*t);
      point(hits[0],a,base(a)+c*t);
      if(t===1)check(text.includes("c="+c),"intercept");
      return;
    }
    compare(attr("[data-input]","x1"),X(a));compare(attr("[data-input]","x2"),X(a));
    compare(attr("[data-input]","y1"),Y(0));compare(attr("[data-input]","y2"),Y(h*v));
    point(required("[data-path-tip]"),a*(1-w),h*v);
    if(v===1){
      point(hits[0],a,h);
      compare(attr("[data-output]","x2"),X(a*(1-w)));
      compare(attr("[data-output]","y1"),Y(h));compare(attr("[data-output]","y2"),Y(h));
    }
    if(t===1)check(text.includes(String(h)),"missing computed height");
  }
  function binomialAt(t){
    const {n,power,scale,constant}=task;
    const k=n-power;
    const fac=x=>x<2?1:x*fac(x-1);
    const total=fac(n)/(fac(k)*fac(power));
    const num=Math.min(total,Math.floor(t*total)+1);
    const rows=all("[data-picks]");
    check(rows.length===num,"unexplained number of selections");
    const choices=new Set();
    for(const row of rows){
      const factors=[...row.querySelectorAll("[data-factor]")];
      const pattern=factors.map(el=>el.dataset.factor);
      check(pattern.length===n&&pattern.filter(x=>x==="x").length===power,"wrong degree");
      choices.add(pattern.join(""));
      for(const [i,el] of factors.entries()){
        const label=el.querySelector("[data-tex]").dataset.tex;
        check(label===(pattern[i]==="x"?(scale===1?"":String(scale))+"x":String(constant)),"wrong factor");
      }
    }
    check(choices.size===num,"duplicate selection");
    check(required("[data-count] [data-tex]").dataset.tex===num+"\\text{ 通り}","count changed prematurely");
    const value=scale**power*constant**k;
    const term=(value===1?"":value===-1?"-":String(value))+"x"+(power===1?"":"^"+power);
    check(required("[data-product] [data-tex]").dataset.tex.endsWith("="+term),"wrong single product");
  }
  function missingValue(t){
    const a=task.excluded,b=task.form==="reciprocal"?-a:a;
    const holes=all("circle[data-exclusion]");
    check(holes.length===2&&holes.every(el=>el.getAttribute("fill")==="white"),"both points open");
    const cx=val(holes[0],"cx"),cy=val(holes[0],"cy"),rail=val(holes[1],"cy");
    compare(val(holes[1],"cx"),cx);
    const texts=all("[data-tex]").map(s=>s.dataset.tex);
    check(texts.includes(String(a))&&texts.includes("("+a+","+(a+b)+")"),"missing input and pair");
    for(const [i,g] of all("[data-side]").entries()){
      const input=g.querySelector("line[data-domain]"),point=g.querySelector("line[data-image]");
      compare(val(input,"y2"),rail);
      compare(val(point,"x2"),val(input,"x2"));
      const x=a+(val(input,"x2")-cx)/16;
      const y=a+b+(cy-val(point,"y2"))/16;
      compare(x,a+(i?1:-1)*4.8*Math.max(0,Math.min(1,(t-.14)/.81)));
      compare(y,x+b);
      if(x!==a)compare(y,task.form==="square"?(x*x-a*a)/(x-a):1/(1/(x-a)));
      const dots=[...g.querySelectorAll("circle")];
      if(dots.length){
        check(dots.length===2&&Math.abs(x-a)>.8,"filled excluded point");
        for(const dot of dots)compare(val(dot,"cx"),val(input,"x2"));
        compare(val(dots[0],"cy"),val(point,"y2"));
        compare(val(dots[1],"cy"),rail);
      }
    }
  }
  function balanceAt(t){
    const {percent,payment}=task;
    const rate=percent/100,factor=(100+percent)/100;
    const clamp=x=>Math.max(0,Math.min(x,1));
    const texAll=el=>[...el.querySelectorAll("[data-tex]")].map(el=>el.dataset.tex);
    if(task.kind==="loan"){
      const {initial}=task;
      const fixed=100*payment/percent,interest=initial*percent/100;
      const first=fixed-initial,after=first+first*rate;
      [[fixed,initial,first],[fixed+payment,initial+interest,after],[fixed,initial+interest-payment,after]].forEach(([a,b,c],i)=>{
        const row=required(`[data-amounts="${i}"]`);
        compare(val(row,"opacity"),i===0?1:clamp((t-(i===1?.36:.79))/.1));
        const amounts=texAll(row).filter(a=>/^\d+$/.test(a)).map(Number);
        check(amounts.length===3,"number of balances");
        [a,b,c].forEach((v,j)=>compare(v,amounts[j]));
        compare(amounts[0]-amounts[1],amounts[2]);
      });
      for(let i=0;i<2;i++){
        const line=required(`[data-transaction="${i}"]`);
        const opacity=clamp((t-(i?.55:.1))/.26);
        const labels=texAll(line);
        check(labels.length===(i===1?2:3),"interest/transfer count");
        check(labels.every(label=>label===(i?"-"+payment:"\\times"+factor)),"balance operation");
        if(i)check(line.textContent.includes("同じ"),"gap changes with payment");
        const shafts=line.querySelectorAll("line");
        check(shafts.length===3,"three operations");
        for(const [j,shaft]of shafts.entries()){
          const x=10+122*j,start=63+76*i;
          compare(val(shaft,"x1"),x);compare(val(shaft,"x2"),x);
          compare(val(shaft,"y1"),start);compare(val(shaft,"y2"),start+37*opacity);
          const head=shaft.nextElementSibling.points;
          compare(head.getItem(1).x,x);compare(head.getItem(1).y,val(shaft,"y2"));
          for(const k of [0,2]){
            compare(head.getItem(k).x,x+4*(k-1));compare(head.getItem(k).y,val(shaft,"y2")-5);
          }
        }
      }
      const caption=svg.closest("figure").querySelector("figcaption");
      compare(Number(caption.style.opacity),clamp((t-.89)/.11));
      check(texAll(caption)[0]===`L-A_{k+1}=${factor}(L-A_k)`,"recurrence for gap");
      return;
    }
    const {years}=task;
    const elapsed=(years-1)*clamp((t-.1)/.79);
    const active=years===2?[0,1]:[0,1,years-1];
    check(all("[data-deposit]").length===active.length,"deposit samples");
    const skipped=years-active.length;
    if(skipped)compare(attr("[data-omitted]","data-omitted"),skipped);
    else check(all("[data-omitted]").length===0,"nothing to omit");
    for(const k of active){
      const el=required(`[data-deposit="${k+1}"]`);
      const marker=el.querySelector("[data-principal]");
      check(!!marker===(elapsed>=k),"deposit not yet made");
      compare(val(el.querySelector("circle"),"cx"),78+236*k/(years-1));
      if(marker){
        compare(val(marker,"cx"),78+236*elapsed/(years-1));
        const count=Math.floor(elapsed)-k;
        const [tex]=texAll(el);
        check(tex===(count===0?String(payment):`${payment}\\times ${factor}^{${count}}`),"interest before year end");
      }else check(!texAll(el).length,"future payment");
    }
  }
  function differenceAt(t){
    const {index,offset,first}=task;
    const steps=index-1;
    const travel=Math.min(1,Math.max(0,(t-.08)/.81))*steps;
    const span=Math.min(86,294/steps),lift=steps>=7?20:0;
    const x=k=>168+span*(k-steps/2);
    const value=k=>first+k*(k+1+offset);
    check(all("[data-term]").length===index&&all("[data-gap]").length===steps,"one less gap than terms");
    for(let k=0;k<index;k++){
      const term=required(`[data-term="${k+1}"]`);
      compare(val(term.querySelector("circle"),"cx"),x(k));
      const labels=[...term.querySelectorAll("[data-tex]")].map(el=>el.dataset.tex);
      check(labels.at(-1)===`a_{${k+1}}`,"term number");
      check(travel>=k?labels.length===2&&labels[0]===String(value(k)):labels.length===1,"term not reached or missing");
      if(k===steps)break;
      const gap=required(`[data-gap="${k+1}"]`);
      check(gap.querySelector("[data-tex]").dataset.tex==="+"+(value(k+1)-value(k)),"wrong change");
      const u=Math.max(0,Math.min(1,travel-k));
      const labelY=16+(k%2===0?lift:0);
      compare(val(gap.querySelector("foreignObject"),"y")+14,labelY);
      compare(val(gap.querySelector("[data-difference]"),"opacity"),k===0?1:Math.min(1,Math.max(0,(travel-k+.1)*5)));
      compare(val(gap.querySelector("[data-covered]"),"stroke-dashoffset"),1-u);
      const dot=gap.querySelector("[data-adding]");
      check(!!dot===(u>0&&u<1),"active interval");
      if(dot){
        compare(val(dot,"cx"),x(k)+5+(span-10)*u);
        compare(val(dot,"cy"),56+lift-(90+(k%2?4*lift:0))*u*(1-u));
      }
    }
    const caption=svg.closest("figure").querySelector("figcaption");
    const end=value(steps);
    check(caption.querySelector("[data-tex]").dataset.tex===`a_{${index}}=${first}+${end-first}=${end}`,"wrong sum");
    compare(Number(caption.style.opacity),Math.min(1,Math.max(0,(t-.89)/.11)));
  }
  function matrixAt(t){
    const {op,a,b}=task;
    const smooth=(lo,hi,x)=>{
      const u=Math.max(0,Math.min(1,(x-lo)/(hi-lo)));
      return u*u*(3-2*u);
    };
    for(const [g,source]of [a,b].entries()){
      for(const [i,n]of source.entries()){
        const spot=required(`[data-source="${g}"] [data-entry="${i}"] foreignObject`);
        check(spot.querySelector("[data-tex]").dataset.tex===String(n),"matrix entry changed");
        const x=val(spot,"x")+val(spot,"width")/2;
        const y=val(spot,"y")+val(spot,"height")/2;
        if(op==="sum"){
          const u=smooth(.16,.82,t),column=i%2;
          const start=[52,104,216,268][g*2+column];
          const end=[58,206,114,262][g*2+column];
          compare(x,start*(1-u)+u*end);
          compare(y,(i<2?62:138)+23*Math.sin(u*Math.PI)*(g-column));
        }else{
          compare(x,(g?237:83)+(source.length===2?0:(i%2===0?-23:23)));
          compare(y,47+42*(source.length===2?i:Math.floor(i/2)));
        }
      }
    }
    if(op==="sum"){
      const answer=svg.closest("figure").querySelector("figcaption");
      const [p,q,r,s]=a.map((v,i)=>v+b[i]);
      const expected=String.raw`\begin{pmatrix}${p}&${q}\\${r}&${s}\end{pmatrix}`;
      check(answer.querySelector("[data-tex]").dataset.tex===expected,"wrong sales counts");
      compare(Number(answer.style.opacity),smooth(.9,1,t));
      return;
    }
    const active=t<.5?0:1;
    compare(val(svg,"data-active"),active);
    const sales=op==="sales";
    const product=(l,r,k)=>l[k<2?0:2]*r[k%2]+l[k<2?1:3]*r[2+k%2];
    const unequal=sales?-1:[0,1,2,3].findIndex(k=>product(a,b,k)!==product(b,a,k));
    const cell=unequal<0?1:unequal;
    const column=sales?0:cell%2,idx=sales?active:Math.floor(cell/2);
    for(let g=0;g<2;g++){
      const row=g===(sales?0:active);
      const group=`[data-source="${g}"] `;
      required(group+`[data-pick="${row?"row":"column"}"]`);
      const step=smooth(.19,.56,t*2-active);
      compare(attr(group+"[data-cursor]","cx"),sales&&g?237:(g?214:60)+46*(row?step:column));
      compare(attr(group+"[data-cursor]","cy"),47+42*(row?idx:step));
    }
    for(let i=0;i<2;i++){
      const el=required(`[data-dot-product="${i}"]`);
      compare(val(el,"opacity"),smooth(.55,.72,t*2-i));
      const l=i&&!sales?b:a,r=i&&!sales?a:b;
      const from=sales?2*i:2*idx;
      const u=l[from],v=l[from+1],p=r[column],q=r[sales?1:column+2];
      const expected=(sales?"":`(${i?"BA":"AB"})_{${idx+1}${column+1}}=`)+
        String.raw`\textcolor{#146a7c}{${u}\cdot${p}}+\textcolor{#995908}{${v}\cdot${q}}=${u*p+v*q}`;
      check(el.querySelector("[data-tex]").dataset.tex===expected,"dot product mismatch");
    }
  }
  function posteriorAt(t){
    const {redA,redB,weightA,weightB}=task;
    const survivors=[],visible=[];
    const boxes=all("foreignObject .katex-html").map(r);
    const total=redA*weightA+redB*weightB;
    const labels=all("foreignObject [data-tex]").map(el=>el.dataset.tex);
    for(const [name,red,weight] of [["A",redA,weightA],["B",redB,weightB]]){
      const dots=all(`[data-box="${name}"] circle`);
      compare(dots.length,(redA+redB)*weight);
      compare(dots.filter(dot=>dot.dataset.colour==="red").length,red*weight);
      check(labels.includes(name),"missing "+name);
      for(const e of dots){
        const x=val(e,"cx"),y=val(e,"cy"),ink=e.dataset.colour==="red";
        const alpha=val(e,"opacity");
        check(e.getAttribute("stroke")===(ink?"#a94442":"#336da6"),"ball colour");
        if(ink||t<=.08)compare(alpha,1);
        if(!ink&&t>=.3)compare(alpha,0);
        if(alpha<=.001)continue;
        check(x>=8&&x<=312&&y>=8&&y<=120,"ball outside");
        for(const other of visible)check(Math.hypot(x-other.x,y-other.y)>=15,"two visible outcomes overlap");
        const D=r(e);
        for(const L of boxes){
          check(L.left>=D.right||L.right<=D.left||L.bottom<=D.top||L.top>=D.bottom,"ball covers a label");
        }
        visible.push({x,y});
        if(ink)survivors.push({x,y,name});
      }
    }
    if(t>=.82){
      compare(visible.length,total);
      for(const dot of survivors)compare(dot.y,60);
      if(t>.82){
        const x=attr("[data-chosen]","x"),to=x+attr("[data-chosen]","width");
        for(const dot of survivors)check(dot.name==="A"?dot.x>x+7&&dot.x<to-7:dot.x>to+7,"numerator frame");
        const bracket=required("[data-all-red]").getBBox();
        for(const dot of survivors)check(dot.x>bracket.x&&dot.x<bracket.x+bracket.width,"outside denominator");
        check(labels.includes(String(total)),"wrong denominator count");
      }
    }
  }
  function affineAt(t){
    const {a,b,left,right,open}=task;
    const p=a*left+b,q=a*right+b;
    const x0=Math.min(0,left),x1=Math.max(0,right);
    const y0=Math.min(0,p,q),y1=Math.max(0,p,q);
    const readX=px=>x0+(px-52)*(x1-x0)/212;
    const readY=py=>y1-(py-40)*(y1-y0)/134;
    const x=left+t*(right-left),y=a*x+b;
    const segment=(sel,u,v,m,n)=>{
      compare(readX(attr(sel,"x1")),u);
      compare(readY(attr(sel,"y1")),v);
      compare(readX(attr(sel,"x2")),m);
      compare(readY(attr(sel,"y2")),n);
    };
    segment("[data-input]",left,0,right,0);
    segment("[data-output]",0,p,0,y);
    segment("[data-lift]",x,0,x,y);
    segment("[data-level]",x,y,0,y);
    const labels=all("foreignObject [data-tex]").map(e=>e.dataset.tex);
    for(const text of ["x","y",left,right,p,q])check(labels.includes(String(text)),"missing endpoint label "+text);
    for(const [i,u,v,missing] of [[0,left,p,open==="left"],[1,right,q,open==="right"]]){
      const at=(name,cx,cy)=>{
        const dot=required(`[data-limit="${i}"] [data-end="${name}"]`);
        compare(readX(val(dot,"cx")),cx);
        compare(readY(val(dot,"cy")),cy);
        check((dot.getAttribute("fill")==="white")===missing,"wrong "+name+" endpoint");
      };
      at("input",u,0);
      at("output",0,v);
      if(u&&v)at("graph",u,v);
    }
  }
  function signChoice(t){
    const [a,b]=task.legs,l=Math.hypot(a,b),x=a/l,y=b/l;
    const vertical=task.given==="cos",tilt=task.given==="tan";
    const norm=(n,m)=>[(n-180)/80,(114-m)/80];
    const line=required("[data-constraint]");
    const f=Math.min(1,t/.34);
    const along=2*f-1;
    const [sx,sy]=norm(val(line,"x1"),val(line,"y1"));
    const [u,v]=norm(val(line,"x2"),val(line,"y2"));
    compare(sx,tilt?-x:vertical?x:-Math.abs(x));
    compare(sy,tilt?-y:vertical?-Math.abs(y):y);
    compare(u,tilt?x*along:vertical?x:Math.abs(x)*along);
    compare(v,tilt?y*along:vertical?Math.abs(y)*along:y);
    const marks=all("[data-choice]");
    check(marks.length===(f===1?2:0),"two intersections");
    for(const mark of marks){
      const selected=mark.dataset.choice==="keep";
      const dot=mark.querySelector("circle");
      const [i,j]=norm(val(dot,"cx"),val(dot,"cy"));
      compare(i,selected||vertical?x:-x);
      compare(j,selected||task.given==="sin"?y:-y);
      compare(i*i+j*j,1);
      const positive=(vertical?j:i)>0;
      const label=mark.querySelector("[data-tex]").dataset.tex;
      check(label.startsWith(vertical?"y=":"x=")&&!label.includes("=-")===positive,"component and sign");
      if(t>=.88)check((dot.getAttribute("fill")==="#006b60")===selected,"wrong quadrant");
    }
    if(t>=.88){
      const sector=required("[data-sector]");
      for(const [i,j] of [[x,y],[vertical?x:-x,task.given==="sin"?y:-y]]){
        const p=new DOMPoint(180+80*i,114-80*j).matrixTransform(sector.getCTM().inverse().multiply(svg.getCTM()));
        check(sector.isPointInFill(p)===(i===x&&j===y),"interval excludes selected point");
      }
    }
  }
  function cancel(time){
    const factor=n=>n<0?"x+"+-n:n===0?"x":"x-"+n;
    const texts=sel=>all(sel+" [data-tex]").map(s=>s.dataset.tex);
    const common=texts("[data-common]"),rest=texts("[data-rest]");
    const trig=kind==="trig-cancel";
    const a=trig?"\\"+task.trig+"\\theta":factor(task.shared),b=trig?a:factor(task.top);
    const c=task.otherInDenominator?"\\cos\\theta":task.bottom===undefined?null:factor(task.bottom);
    check(common[0]===(trig?a:"("+a+")")&&common[1]===(c&&!trig?"("+a+")":a),"common factor");
    check(rest[0]===(trig?b:"("+b+")")&&(c?rest[1]===(trig?c:"("+c+")"):rest.length===1),"remaining factors");
    const domain=all("[data-tex]").at(-1).dataset.tex.replace(/\\textcolor\{[^}]+\}\{([^}]+)\}/g,"$1");
    check(domain===(trig?a+"\\ne0"+(c?",\\quad "+c+"\\ne0":""):"x\\ne"+[task.shared,task.bottom].filter(n=>n!==undefined).join(",")),"lost restriction");
    const top=all("[data-common] foreignObject"),cx=node=>val(node,"x")+val(node,"width")/2;
    compare(cx(top[0])-40,attr("[data-common] line","x1"));
    const restY=attr("[data-rest] foreignObject","y")+14;
    if(restY>24)check(!svg.querySelector("[data-rest] line"),"factor crosses fraction bar");
    if(time>=.56){
      compare(cx(top[0]),cx(top[1]));
      compare(cx(top[0])+40,attr("[data-common] line","x2"));
      if(c){
        const other=all("[data-rest] foreignObject");
        compare(cx(other[0]),cx(other[1]));
        compare(cx(other[0])-40,attr("[data-rest] line","x1"));
        compare(cx(other[0])+40,attr("[data-rest] line","x2"));
      }
    }
    const answer=texts("[data-result]");
    if(answer.length||time===1){
      compare(attr("[data-unit]","opacity"),1);
      compare(restY,c?24:47);
      check(texts("[data-unit]")[0]==="1"&&answer.join("|")===(c?"=|"+b+"|"+c:"=|"+b),"quotient");
    }
  }
  function gap(time){
    const f=task.first,g=task.second??[0,0,0];
    const at=([a,b,c],u)=>a*u**2+b*u+c;
    const bounds=all("[data-boundary]").map(n=>val(n,"data-boundary"));
    const l=bounds[0],r=bounds.at(-1),position=val(svg,"data-sample");
    check(l<r&&position>=l&&position<=r&&position>=lastT-1e-8,"sweep interval");
    if(task.interval){
      compare(l,task.interval[0]);compare(r,task.interval[1]);
    }else for(const u of [l,r])compare(at(f,u),at(g,u));
    for(const u of bounds.slice(1,-1))compare(at(f,u),at(g,u));
    lastT=position;
    const extremes=[0,...[f,g].flatMap(p=>{
      const v=p[0]?-p[1]/(2*p[0]):l;
      return [l,r,Math.max(l,Math.min(r,v))].map(u=>at(p,u));
    })];
    const lo=Math.min(...extremes),hi=Math.max(...extremes);
    const x=u=>47+266*(u-l)/(r-l),y=v=>45+112*(hi-v)/(hi-lo);
    const axis=svg.querySelector('[data-tex="y"]')?.closest("foreignObject");
    check(!!axis===(l<=0&&r>=0),"vertical axis in plotted interval");
    if(axis){
      compare(val(axis,"x")+val(axis,"width")/2,x(0));
      check(val(axis,"y")+val(axis,"height")<=y(hi)-4,"axis label on curve or horizontal axis");
      for(const key of all(".area-key foreignObject"))
        check(val(key,"y")+val(key,"height")<=val(axis,"y"),"axis label in key");
    }
    const strips=all("[data-strip]");
    compare(strips.length,time===1?bounds.length-1:1);
    for(const [i,strip] of strips.entries()){
      const u=val(strip,"data-strip"),line=strip.querySelector("line");
      compare(u,time===1?(bounds[i]+bounds[i+1])/2:position);
      compare(val(line,"x1"),x(u));compare(val(line,"x2"),x(u));
      compare(val(line,"y1"),y(Math.max(at(f,u),at(g,u))));
      compare(val(line,"y2"),y(Math.min(at(f,u),at(g,u))));
    }
    const detail=svg.querySelector("[data-detail]");
    if(detail){
      const u=val(detail,"data-detail"),cut=attr("[data-enlarged]","data-enlarged");
      const middle=l<0;
      compare(cut,bounds[bounds.indexOf(0)+1]);
      compare(u,position<=cut?Math.max(position,0):cut/2);
      const fill=required("[data-enlarged] g path[fill]");
      const patch=fill.getBBox();
      compare(patch.x,x(0));
      compare(patch.width,x(Math.min(cut,Math.max(position,0)))-x(0));
      // Measure after the enlargement transform in the shared SVG space.
      const m=svg.getScreenCTM().inverse().multiply(detail.getScreenCTM());
      const top=new DOMPoint(val(detail,"x1"),val(detail,"y1")).matrixTransform(m);
      const bottom=new DOMPoint(val(detail,"x2"),val(detail,"y2")).matrixTransform(m);
      const ordinate=h=>(middle?98:105)-61*h/at(f,cut);
      compare(top.x,middle?x(u):75+111*u/cut);compare(bottom.x,top.x);
      compare(top.y,ordinate(Math.max(at(f,u),at(g,u))));
      compare(bottom.y,ordinate(Math.min(at(f,u),at(g,u))));
    }
    const order=bounds.slice(1).map((v,i)=>{
      const u=(v+bounds[i])/2;
      return at(f,u)>at(g,u)?1:-1;
    }).filter((s,i,seq)=>i===0||s!==seq[i-1]);
    const bands=all("[data-band]");
    compare(bands.length,order.length);
    for(const [i,b] of bands.entries())compare(val(b,"data-band"),order[i]);
    if(!task.signed){
      const rows=all("[data-order]");
      compare(rows.length,order.length);
      for(const [i,row] of rows.entries()){
        const ink=row.querySelector("[data-tex]").dataset.tex;
        const upper=order[i]===1?"first":"second";
        check(row.dataset.order===upper,"wrong top boundary");
        const colors=[...ink.matchAll(/\\textcolor\{(#[0-9a-f]+)\}/g)].map(m=>m[1]);
        const color=n=>n==="second"&&!task.second?"#153553":required('[data-curve="'+n+'"]').getAttribute("stroke");
        check(colors[0]===color(upper)&&colors[1]===color(upper==="first"?"second":"first"),"subtraction order");
      }
    }
  }
  function variation(time){
    const [a,b,c,d]=task.curve;
    const f=x=>a*x**3+b*x**2+c*x+d,df=x=>3*a*x**2+2*b*x+c;
    const t=val(svg,"data-sample"),start=val(svg,"data-left"),end=val(svg,"data-right");
    check(t>=lastT-1e-8&&start<t&&t<end,"sweep direction");
    lastT=t;
    const labels=node=>[...node.querySelectorAll("[data-tex]")].map(el=>el.dataset.tex);
    const nodes=all("[data-stationary]"),roots=nodes.map(el=>val(el,"data-stationary"));
    compare(roots.length,!a?1:1+Math.sign(b*b-3*a*c));
    const heights=[f(start),f(end),0,...roots.map(f)],high=Math.max(...heights),low=Math.min(...heights);
    const x=n=>56+286*(n-start)/(end-start),y=n=>32+105*(high-f(n))/(high-low);
    for(const [i,el] of nodes.entries()){
      const v=roots[i],dot=el.querySelector("circle"),bar=el.querySelector("line");
      compare(df(v),0);
      check(v>start&&v<end&&(!i||v>roots[i-1]),"order");
      check(labels(el).join(",")===[v,0,f(v)].join(","),"stationary values");
      check(!!dot===(v<=t),"missing or premature stationary marker");
      if(dot){
        compare(val(dot,"cx"),x(v));
        compare(val(dot,"cy"),y(v));
        compare(val(bar,"y1"),val(bar,"y2"));
        compare(val(bar,"y1"),y(v));
      }
    }
    const edges=[start,...roots,end],blocks=all("[data-interval]");
    compare(blocks.length,edges.length-1);
    for(const [i,el] of blocks.entries()){
      const left=edges[i],right=edges[i+1];
      const sign=Math.sign(df((left+right)/2));
      compare(val(el,"data-interval"),sign);
      const [phase,operation,change]=roots.length?labels(el):["",...labels(el)];
      check(roots.length?phase==="\\cdots":el.textContent.includes("実数全体"),"column");
      check(operation===(sign>0?"+":"-")&&change===(sign>0?"\\nearrow":"\\searrow"),"sign to direction");
      const line=el.querySelector("[data-trace]");
      check(!!line===(left<t),"curve started early or late");
      if(line){
        const coords=line.getAttribute("d").replace(/[MC]/g,"").split(" ").map(Number);
        const stop=time===1?right:Math.min(t,right);
        compare(coords[0],x(left));
        compare(coords[1],y(left));
        compare(coords[6],x(stop));
        compare(coords[7],y(stop));
      }
      check(!!el.querySelector("rect")===(time<1&&t>left&&t<right),"active interval");
    }
    const intercept=svg.querySelector("[data-intercept]");
    check(!!intercept===(time===1&&task.goal==="graph-sketch"&&!roots.includes(0)),"intercept");
    if(intercept){
      check(labels(required("[data-ordinate]"))[0].replace(/[{}]/g,"")==="(0,"+d+")","wrong intercept label");
      check(intercept.getAttribute("fill")!=="white","hole at intercept");
      compare(val(intercept,"cx"),x(0));
      compare(val(intercept,"cy"),y(0));
      const formula=required("[data-ordinate] [data-tex]");
      const latex=formula.querySelector(".katex-html");
      const ink=r(latex).width?r(latex):r(formula.querySelector(".katex-mathml semantics>:first-child"));
      const matrix=svg.getScreenCTM();
      const origin=new DOMPoint(x(0),y(0)).matrixTransform(matrix);
      check(origin.x<ink.left-1||origin.x>ink.right+1,"vertical axis through intercept "+JSON.stringify([origin.x,ink.left,ink.right]));
      for(const v of roots){
        const p=new DOMPoint(x(v),y(v)).matrixTransform(matrix);
        check(p.y>ink.bottom+1||p.x<ink.left-1||p.x>ink.right+1,"stationary line through intercept");
      }
    }
    if(time<1){
      const line=required("[data-slope]");
      const dx=val(line,"x2")-val(line,"x1"),dy=val(line,"y2")-val(line,"y1");
      compare(Math.hypot(dx,dy),76);
      compare(-dy/dx*(high-low)/(end-start)*286/105,df(t));
      compare(val(line,"data-slope"),Math.sign(df(t)));
      compare((val(line,"x1")+val(line,"x2"))/2,x(t));
      compare((val(line,"y1")+val(line,"y2"))/2,y(t));
      compare(attr("[data-contact]","cx"),x(t));
      compare(attr("[data-contact]","cy"),y(t));
      compare(all("rect[rx]").length,1);
    }else compare(all("[data-slope],rect[rx]").length,0);
  }
  function confidence(){
    const {from,to}=task;
    const k=val(svg,"data-quantile");
    const [left,right]=all("[data-limit]").map(el=>val(el,"x1"));
    compare(right+left,396);
    compare(right-left,88*k);
    compare(left,attr("[data-area]","x"));
    compare(right-left,attr("[data-area]","width"));
    if(lastK!==null)check((to-from)*(k-lastK)>=-1e-9,"wrong direction");
    lastK=k;
    const z={90:1.644853627,95:1.959963985,99:2.575829304};
    const near=n=>Math.abs(n-k)<1e-8;
    const bars=all("[data-interval]");
    const confidence=val(svg,"data-level");
    if(Number.isFinite(confidence))compare(z[confidence],k);
    for(const [i,bar] of bars.entries()){
      const n=val(bar,"data-confidence");
      const path=bar.querySelector("path"),center=val(bar.querySelector("circle"),"cx");
      const x=path.getPointAtLength(0).x;
      compare(center,198);
      compare(center-x,44*(i?k:z[from]));
      if(Number.isFinite(n)){
        const texts=[...bar.querySelectorAll("[data-tex]")].map(e=>e.dataset.tex);
        check(texts[0]===n+"\\%","wrong percentage");
        compare(Number(texts[1]),50);
        compare(Number(texts[2]),Number((50-z[n]).toFixed(3)));
        compare(Number(texts[3]),Number((50+z[n]).toFixed(3)));
        compare(n,i?to:from);
        if(i)compare(k,z[n]);
      }else check(i===1,"missing initial bar label");
    }
    if(!near(z[from])&&!near(z[to]))check(!svg.hasAttribute("data-level"),"premature percentage");
    if(val(svg,"data-time")===1){
      compare(bars.length,2);
      compare(val(bars[1],"data-confidence"),to);
      compare(k,z[to]);
    }
  }
  for(;;){
    const t=val(svg,"data-time");
    if(t!==rows.at(-1)?.[0]){
      checkInk();
      if(kind==="change")change(t);
      else if(kind==="unit")unit(t);
      else if(kind==="angle")angle(t);
      else if(kind==="region")region(t);
      else if(kind==="locus")locus(t);
      else if(kind==="chord")chord(t);
      else if(kind==="circles")circles(t);
      else if(kind==="pivot")pivot(t);
      else if(kind==="contact")contact(t);
      else if(kind==="crossing")crossing(t);
      else if(kind==="parabola-motion")parabolaMotion(t);
      else if(kind==="quadratic-trace")quadraticTrace(t);
      else if(kind==="quadratic-region")quadraticRegion(t);
      else if(kind==="quadratic-model")quadraticModel(t);
      else if(kind==="triangle-focus")triangleFocus(t);
      else if(kind==="special-ratio")specialRatio(t);
      else if(kind==="upper-circle")upperCircle(t);
      else if(kind==="sine-model")sineModel(t);
      else if(kind==="cosine-hinge")cosineHinge(t);
      else if(kind==="heights")heights(t);
      else if(kind==="pyramid-section")pyramidSection(t);
      else if(kind==="class-groups")classGroups(t);
      else if(kind==="center-values")centerValues(t);
      else if(kind==="box-measures")boxMeasures(t);
      else if(kind==="deviation-shapes")deviations(t);
      else if(kind==="data-changes")dataChanges(t);
      else if(kind==="paired-values")pairedValues(t);
      else if(kind==="inference-cases")inferenceCases(t);
      else if(kind==="choice-table")choiceTable(t);
      else if(kind==="counting-models")countingModels(t);
      else if(kind==="order-patterns")orderPatterns(t);
      else if(kind==="counting-results")countingResults(t);
      else if(kind==="grouping-cases")groupingCases(t);
      else if(kind==="outcome-space")outcomeSpace(t);
      else if(kind==="event-comparison")events(t);
      else if(kind==="draw-tree")drawTree(t);
      else if(kind==="trial-cases")trialCases(t);
      else if(kind==="intersection-figure")intersection(t);
      else if(kind==="expected-share")expectedShare(t);
      else if(kind==="figure-match")figureMatch(t);
      else if(kind==="parallel-cut")parallelCut(t);
      else if(kind==="triangle-sides")triangleSides(t);
      else if(kind==="angle-arcs")angleArcs(t);
      else if(kind==="tangent-contact")tangentContact(t);
      else if(kind==="power-of-point")powerOfPoint(t);
      else if(kind==="two-circles")twoCircles(t);
      else if(kind==="solid-counts")solidCounts(t);
      else if(kind==="factor-choices")factorChoices(t);
      else if(kind==="common-factors")commonFactors(t);
      else if(kind==="remainder-shift")remainderShift(t);
      else if(kind==="residue-steps")residueSteps();
      else if(kind==="euclidean-cut")euclideanCut(t);
      else if(kind==="lattice-solutions")latticeSolutions(t);
      else if(kind==="decimal-shift")decimalShift(t);
      else if(kind==="binary-places")binaryPlaces(t);
      else if(kind==="coordinate-planes")coordinatePlanes(t);
      else if(kind==="integer-activity")integerActivity(t);
      else if(kind==="sequence-steps")sequenceSteps(t);
      else if(kind==="sum-columns")sumColumns(t);
      else if(kind==="sum-pieces")sumPieces(t);
      else if(kind==="recurrence-steps")recurrenceSteps(t);
      else if(kind==="score-cards")scoreCards(t);
      else if(kind==="distribution-cases")distributionCases(t);
      else if(kind==="interval-estimate")intervalEstimate(t);
      else if(kind==="test-region")testRegion(t);
      else if(kind==="interest-basis")interestBasis(t);
      else if(kind==="water-readings")waterReadings(t);
      else if(kind==="vector-steps")vectorSteps(t);
      else if(kind==="vector-section")vectorSection(t);
      else if(kind==="vector-routes")vectorRoutes(t);
      else if(kind==="space-steps")spaceSteps(t);
      else if(kind==="complex-steps")complexSteps(t);
      else if(kind==="conic-steps")conicSteps(t);
      else if(kind==="parametric-steps")parametricSteps(t);
      else if(kind==="chart-steps")chartSteps(t);
      else if(kind==="signed-steps")signedSteps(t);
      else if(kind==="arithmetic-steps")arithmeticSteps(t);
      else if(kind==="number-groups")numberGroups(t);
      else if(kind==="term-groups")termGroups(t);
      else if(kind==="factor-groups")factorGroups(t);
      else if(kind==="equation-moves")equationMoves(t);
      else if(kind==="square-choices")squareChoices(t);
      else if(kind==="ratio-table")ratioTable(t);
      else if(kind==="reading-graphs")readingGraphs(t);
      else if(kind==="congruent-triangles")congruentTriangles(t);
      else if(kind==="inscribed-angle")inscribedAngle(t);
      else if(kind==="pythagoras-use")pythagorasUse(t);
      else if(kind==="height-change")heightChange(t);
      else if(kind==="ordered-centers")orderedCenters(t);
      else if(kind==="count-shares")countShares(t);
      else if(kind==="root-graph")rootGraph(t);
      else if(kind==="function-routes")functionRoutes(t);
      else if(kind==="term-and-sum")termAndSum(t);
      else if(kind==="sequence-limits")sequenceLimits(t);
      else if(kind==="limit-branches")limitBranches(t);
      else if(kind==="limit-value")limitValue(t);
      else if(kind==="difference-quotient")differenceQuotient(t);
      else if(kind==="tangent-change")tangentChange(t);
      else if(kind==="fence-change")fenceChange(t);
      else if(kind==="opposite-areas")oppositeAreas(t);
      else if(kind==="odd-remainder")oddRemainder(t);
      else if(kind==="endpoint-change")endpointChange(t);
      else if(kind==="area-bands")areaBands(t);
      else if(kind==="arc-projection")arcProjection(t);
      else if(kind==="finite-outputs")finiteOutputs(t);
      else if(kind==="logic-picture")logicPicture(t);
      else if(kind==="set-columns")setColumns(t);
      else if(kind==="measure-distance")measureDistance(t);
      else if(kind==="range-comparison")rangeComparison(t);
      else if(kind==="root-lengths")rootLengths(t);
      else if(kind==="binomial-product")productTable(t);
      else if(kind==="fit-constant")fitConstant(t);
      else if(kind==="cubic-level")checkCubicLevel(t);
      else if(kind==="interval-values")intervalValuesAt(t);
      else if(kind==="slope-graph")checkSlopeGraph(t);
      else if(kind==="rate")checkRate(t);
      else if(kind==="decade")decadeAt(t);
      else if(kind==="radius")radiusAt(t);
      else if(kind==="circle")circle(t);
      else if(kind==="foot")foot(t);
      else if(kind==="direction")direction(t);
      else if(kind==="section")section(t);
      else if(kind==="components"||kind==="displacement"||kind==="slope")displacement(t);
      else if(kind==="fixed")fixed(t);
      else if(kind==="shift")shiftAt(t);
      else if(kind==="wave")waveAt(t);
      else if(kind==="poles")polesAt(t);
      else if(kind==="solutions")solutionAt(t);
      else if(kind==="band")bandAt(t);
      else if(kind==="addition")additionAt(t);
      else if(kind==="scaled")scaledAt(t);
      else if(kind==="harmonic")harmonicAt(t);
      else if(kind==="corner"||kind==="bisector"||kind==="triangle-choice")schoolGeometry(t);
      else if(kind==="triangle-measure")measureAt(t);
      else if(kind==="triangle-center")centerAt(t);
      else if(kind==="cevian")cevianAt(t);
      else if(kind==="log-interval")intervalAt(t);
      else if(kind==="substitution")substitutionAt(t);
      else if(kind==="power-order")powerAt(t);
      else if(kind==="compass")compassAt(t);
      else if(kind==="complex-point")complexPointAt(t);
      else if(kind==="rotation-slice")rotationAt(t);
      else if(kind==="washer")washerAt(t);
      else if(kind==="shifted-washer")shiftedWasherAt(t);
      else if(kind==="right-triangle")rightRatio(t);
      else if(kind==="parametric-strip")stripAt(t);
      else if(kind==="primitive")primitiveAt(t);
      else if(kind==="complete")completionAt(t);
      else if(kind==="box-section")boxSection(t);
      else if(kind==="products")productsAt(t);
      else if(kind==="plane-distance")planeDistanceAt(t);
      else if(kind==="coordinates")coordinateWalk(t);
      else if(kind==="point-read")pointReadAt(t);
      else if(kind==="binomial")binomialAt(t);
      else if(kind==="balance")balanceAt(t);
      else if(kind==="difference-walk")differenceAt(t);
      else if(kind==="matrix")matrixAt(t);
      else if(kind==="posterior")posteriorAt(t);
      else if(kind==="affine")affineAt(t);
      else if(kind==="hole")missingValue(t);
      else if(kind==="sign")signChoice(t);
      else if(kind==="trig-cancel"||kind==="cancel")cancel(t);
      else if(kind==="gap")gap(t);
      else if(kind==="tangent")tangent(t);
      else if(kind==="variation")variation(t);
      else if(kind==="confidence")confidence();
      else throw Error("No geometry check for "+kind);
      rows.push([t,peak]);
    }
    if(t===1||performance.now()-start>9500)break;
    await new Promise(requestAnimationFrame);
  }
  return rows;
}
