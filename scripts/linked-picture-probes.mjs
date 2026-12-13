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
    const labels=all("foreignObject [data-tex]").map(n=>{
      const html=n.querySelector(".katex-html"),name=n.dataset.tex;
      const el=r(html).width?html:n.querySelector(".katex-mathml semantics>:first-child");
      const box=r(el);
      check(box.width>1&&box.left>=region.left-1&&box.right<=region.right+1&&box.top>=region.top-1&&box.bottom<=region.bottom+1,"label "+name+" outside");
      return {name,box};
    });
    check(labels.length>4,"missing labels");
    for(const [i,{name,box:a}] of labels.entries()){
      for(const {name:n,box:b} of labels.slice(i+1)){
        const hit=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1&&Math.min(a.right,b.right)-Math.max(a.left,b.left)>1;
        check(!hit,name+" collides with "+n);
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
      if(kind==="tangent")tangent(t);
      else confidence();
      rows.push([t,peak]);
    }
    if(t===1||performance.now()-start>9500)break;
    await new Promise(requestAnimationFrame);
  }
  return rows;
}
