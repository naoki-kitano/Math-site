"use client";
import {useFigureMotion} from "../lib/use-figure-motion";
import {memo,useId,useLayoutEffect,useRef,useState} from "react";
import {Formula} from "./MathText";

type Part={tex:string;color:string;around?:"above"|"below";sourceEdge?:"left"|"right";targetEdge?:"left"|"right"};
export type Transfer={source:string;sourceBelow?:string;target:string;template?:string;parts:Part[]};
type Box={left:number;right:number;top:number;bottom:number};
type Flight={copy:HTMLElement;ink:Box;home:Box;start:Box;end:Box;curve:Curve|null};
type Layout={width:number;height:number;arrows:{path:string;templatePath:string;part:number}[]};
// Keep the measured KaTeX nodes when rendering the arrow overlay.
const Typeset=memo(Formula);
const lineGap={start:7,end:10};

function coloredTerms(container:Element,color:string) {
  const channels=color.slice(1).match(/../g)!.map(value=>parseInt(value,16));
  const rgb="rgb("+channels.join(", ")+")";
  return Array.from(container.querySelectorAll<HTMLElement>(".katex-html [style]")).filter(node=>node.style.color===rgb);
}

function bounds(nodes:HTMLElement[]):Box {
  const boxes=nodes.map(node=>node.getBoundingClientRect());
  return {left:Math.min(...boxes.map(r=>r.left)),right:Math.max(...boxes.map(r=>r.right)),
    top:Math.min(...boxes.map(r=>r.top)),bottom:Math.max(...boxes.map(r=>r.bottom))};
}

function arrowPath(source:Box,target:Box,origin:Box,part:Part,fromBelow?:boolean) {
  // Two levels of a fraction have different entrances. Keep both routes
  // outside the equation, including while the subscript grows to full size.
  if(part.around){
    const sign=part.around==="above"?-1:1;
    const edge=(r:Box)=>(sign<0?r.top:r.bottom)-origin.top;
    const x=(source.left+source.right)/2-origin.left;
    const y=edge(source)+sign*7;
    const u=(target.left+target.right)/2-origin.left;
    const v=edge(target)+sign*9;
    const rail=sign<0?9:origin.bottom-origin.top-9;
    return `M${x} ${y} C${x} ${rail},${u} ${rail},${u} ${v}`;
  }
  if(fromBelow!==undefined){
    const ax=(source.left+source.right)/2-origin.left;
    const ay=(fromBelow?source.top-6:source.bottom+6)-origin.top;
    // The fraction accepts a term at the right edge of each level. The
    // smaller offsets of integral limits keep both labels by the sign.
    const bx=target.right-origin.left+(part.targetEdge==="right"?8:fromBelow?2.5:3.5);
    const by=(target.top+target.bottom)/2-origin.top;
    return `M${ax} ${ay} C${ax} ${(ay+by)/2},${bx+18} ${by},${bx} ${by}`;
  }
  const ax=(part.sourceEdge?(part.sourceEdge==="left"?source.left-6:source.right+6):(source.left+source.right)/2)-origin.left;
  const ay=(part.sourceEdge?(source.top+source.bottom)/2:source.bottom+lineGap.start)-origin.top;
  const bx=(part.targetEdge?(part.targetEdge==="left"?target.left-9:target.right+9):(target.left+target.right)/2)-origin.left;
  const by=(part.targetEdge?(target.top+target.bottom)/2:target.top-lineGap.end)-origin.top;
  if(!part.sourceEdge&&!part.targetEdge)return `M${ax} ${ay} L${bx} ${by}`;
  const cx=part.sourceEdge?ax+(part.sourceEdge==="left"?-28:28):ax;
  const dx=part.targetEdge?bx+(part.targetEdge==="left"?-64:64):bx;
  return `M${ax} ${ay} C${cx} ${part.sourceEdge?ay:(ay+by)/2},${dx} ${part.targetEdge?by:(ay+by)/2},${bx} ${by}`;
}

// Align the typeset term itself. Fractions, powers and subscripts occupy different
// parts of the line box, even when their surrounding font sizes match.
function align(copy:Box,origin:Box,slot:Box) {
  const scaleX=(slot.right-slot.left)/(copy.right-copy.left),scaleY=(slot.bottom-slot.top)/(copy.bottom-copy.top);
  const x=slot.left-origin.left-(copy.left-origin.left)*scaleX;
  const y=slot.top-origin.top-(copy.top-origin.top)*scaleY;
  return `translate(${x}px,${y}px) scale(${scaleX},${scaleY})`;
}

// A fraction needs room for both rows. Clear the original equation as
// one unit, then line up with the receiving column before descending.
const leave=.12,overColumn=.76;
function fractionFrames({copy,ink,home,start,end}:Flight,hasTemplate:boolean){
  const bases=bounds(Array.from(copy.querySelectorAll<HTMLElement>(".katex-html>.base")));
  const ratio=(bases.bottom-bases.top)/(ink.bottom-ink.top);
  const height=(slot:Box)=>ratio*(slot.bottom-slot.top);
  const shift=(slot:Box,dy:number)=>align(ink,home,{...slot,top:slot.top+dy,bottom:slot.bottom+dy});
  const room=Math.max(0,(end.top-start.top)*.45);
  // Before substitution the placeholder can have a numerator of its
  // own. Keep a complete row clear until the placeholder disappears.
  const clearance=hasTemplate?height(end)+8:height(end)*.75;
  return [
    {transform:shift(start,Math.min(height(start)+8,room)),opacity:0,offset:leave,easing:"ease-in-out"},
    {opacity:1,offset:leave+.065},
    {transform:shift(end,-Math.min(clearance,room)),offset:overColumn,easing:"ease-in-out"},
  ];
}

// Include the clear space at the two arrow tips in the flight. A straight
// interpolation to a denominator would carry the number over the numerator.
function curvePoint(path:string,origin:Box,start:Box,end:Box){
  const center=(r:Box)=>`${(r.left+r.right)/2-origin.left} ${(r.top+r.bottom)/2-origin.top}`;
  const route=document.createElementNS("http://www.w3.org/2000/svg","path");
  route.setAttribute("d",`M${center(start)} L${path.slice(1)} L${center(end)}`);
  const length=route.getTotalLength();
  return (t:number)=>route.getPointAtLength(t*length);
}

type Curve={path:string;templatePath:string;origin:Box;start:Box;end:Box;before:Box|null;home:Box;ink:Box};
function curveFrames(curve:Curve,delay:number,travel:number,fadeStart:number,fadeEnd:number){
  const {path,templatePath,origin,start,end,before,home,ink}=curve;
  const final=curvePoint(path,origin,start,end);
  const initial=before?curvePoint(templatePath,origin,start,before):final;
  return Array.from({length:24},(_,index)=>{
    const t=(index+1)/25,offset=delay+t*travel;
    const a=initial(t),b=final(t);
    const blend=Math.min(1,Math.max(0,(offset-fadeStart)/(fadeEnd-fadeStart)));
    const x=origin.left+a.x+(b.x-a.x)*blend,y=origin.top+a.y+(b.y-a.y)*blend;
    const w=((start.right-start.left)*(1-t)+(end.right-end.left)*t)/2;
    const h=((start.bottom-start.top)*(1-t)+(end.bottom-end.top)*t)/2;
    const transform=align(ink,home,{left:x-w,top:y-h,right:x+w,bottom:y+h});
    return {offset,transform,opacity:Math.min(1,Math.max(0,(t-.08)/.08))};
  });
}

// KaTeX keeps a left side and its relation in one inline block. When
// replacing a tall fraction, that block may be re-centred in both axes.
// Move unchanged blocks through the swap on the side with room for them,
// away from the slot. The terms and the fraction bars stay in KaTeX layout.
function carryPrefix(template:HTMLElement,target:HTMLElement,swap:number,span:number,duration:number){
  const rows=(el:HTMLElement)=>el.querySelectorAll<HTMLElement>(".katex-html > .base");
  const before=rows(template),after=rows(target);
  const animations:Animation[]=[];
  for(let i=0;i<Math.min(before.length,after.length);i++){
    const a=before[i],b=after[i];
    if(!a.isEqualNode(b))break;
    const from=a.getBoundingClientRect(),to=b.getBoundingClientRect();
    const x=to.left-from.left,y=to.top-from.top;
    // A line break is a change in layout, not a movement along an equation.
    if(Math.abs(y)>from.height*.65)break;
    if(Math.hypot(x,y)<.25)continue;
    const left=x<0;
    const offset=left?swap-span:swap;
    const shift=`translate(${left?x:-x}px,${left?y:-y}px)`;
    const start=left?"none":shift,end=left?shift:"none";
    animations.push((left?a:b).animate([
      {transform:start,offset:0},
      {transform:start,offset,easing:"ease-in-out"},
      {transform:end,offset:offset+span},
      {transform:end,offset:1},
    ],{duration}));
  }
  return animations;
}

export default function FormulaTransfer({motion,reduce:still}:{motion:Transfer;reduce:boolean}){
  const {reduced}=useFigureMotion();
  const reduce=still||reduced;
  const root=useRef<HTMLDivElement>(null),played=useRef(false);
  const id=useId().replaceAll(":","");
  const [settled,setSettled]=useState(false);
  const [layout,setLayout]=useState<Layout|null>(null);

  useLayoutEffect(()=>{
    const scene=root.current;
    if(!scene)return;
    const source=scene.querySelector<HTMLElement>(".transfer-source")!,target=scene.querySelector<HTMLElement>(".transfer-result")!;
    const template=scene.querySelector<HTMLElement>(".transfer-template");
    const finalArrows=scene.querySelector<SVGGElement>(".transfer-final-arrows")!;
    const templateArrows=scene.querySelector<SVGGElement>(".transfer-template-arrows");
    const copies=scene.querySelectorAll<HTMLElement>(".formula-flight");
    const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
    const hidden=new Set<HTMLElement>();
    let animations:Animation[]=[],active=true,lastGeometry="";
    function clear(){
      animations.forEach(animation=>animation.cancel());animations=[];
      hidden.forEach(node=>node.style.removeProperty("visibility"));hidden.clear();
    }
    function finish(){
      clear();played.current=true;setSettled(true);
    }
    function measure(){
      if(!active||!scene)return;
      const origin=scene.getBoundingClientRect();
      if(!origin.width||!origin.height)return;
      const {width,height}=origin;
      const slots=motion.parts.flatMap((part,i)=>{
        const src=coloredTerms(source,part.color),dst=coloredTerms(target,part.color);
        const placeholder=template?coloredTerms(template,part.color):[];
        const fromBelow=motion.sourceBelow&&src.length?!!src[0].closest(".transfer-source-below"):undefined;
        return src.length&&dst.length?[{part,i,copy:copies[i],dst,start:bounds(src),end:bounds(dst),before:placeholder.length?bounds(placeholder):null,fromBelow}]:[];
      });
      // A font used elsewhere on the page can finish after this formula is ready.
      const geometry=[width,height,...slots.flatMap(({start,end,before})=>(before?[start,end,before]:[start,end]).flatMap(box=>
        [box.left-origin.left,box.top-origin.top,box.right-origin.left,box.bottom-origin.top]))].map(n=>n.toFixed(2)).join(",");
      if(geometry===lastGeometry)return;
      lastGeometry=geometry;
      // Font loading or a resized viewport can move both slots during a flight.
      // Measure an untransformed copy, then continue from the same instant.
      const elapsed=animations[0]?.currentTime;
      const paused=animations[0]?.playState==="paused";
      clear();
      const animate=!played.current&&!reduce&&!preference.matches;
      const arrows:Layout["arrows"]=[];
      const flights:Flight[]=[];
      for(const {part,i,copy,dst,start,end,before,fromBelow} of slots){
        const path=arrowPath(start,end,origin,part,fromBelow);
        const templatePath=before?arrowPath(start,before,origin,part,fromBelow):path;
        arrows.push({path,templatePath,part:i});
        if(!animate)continue;
        const terms=coloredTerms(copy,part.color);
        if(!terms.length)continue;
        const home=copy.getBoundingClientRect(),ink=bounds(terms);
        if(ink.bottom<=ink.top||ink.right<=ink.left)continue;
        for(const node of dst){node.style.visibility="hidden";hidden.add(node);}
        const curve=part.around||part.sourceEdge||part.targetEdge||fromBelow!==undefined
          ?{path,templatePath,origin,start,end,before,home,ink}:null;
        flights.push({copy,curve,ink,home,start,end});
      }
      setLayout({width,height,arrows});
      if(!flights.length){
        if(!animate)finish();
        else setSettled(true);
        return;
      }
      setSettled(false);
      // When two terms exchange places, let them cross the center at different times.
      const center=(slot:Box)=>(slot.left+slot.right)/2;
      const crossing=flights.some((a,i)=>flights.slice(i+1).some(b=>
        (center(a.start)-center(b.start))*(center(a.end)-center(b.end))<0));
      const straight=!crossing&&!flights.some(f=>f.curve);
      const hasFraction=straight&&flights.some(f=>f.copy.querySelector(".mfrac"));
      // Leave time to read the general rule before its symbols are replaced.
      const duration=template?1450:1050;
      const straightTiming="cubic-bezier(.3,.36,.64,.8)";
      const fadeStart=crossing ? .34 : .55,fadeEnd=crossing ? .48 : .7;
      for(const [i,flight] of flights.entries()){
        const from=align(flight.ink,flight.home,flight.start),to=align(flight.ink,flight.home,flight.end);
        const delay=crossing ? .4*i/(flights.length-1) : 0;
        const arrival=crossing?delay+.6:1;
        // Let the copy separate from its source before it becomes opaque.
        // Keep transform interpolation independent of the two opacity stops.
        const travel=arrival-delay;
        const middle=flight.curve?curveFrames(flight.curve,delay,travel,fadeStart,fadeEnd):hasFraction?fractionFrames(flight,!!template):[
          {opacity:0,offset:delay+.08*travel},
          {opacity:1,offset:delay+.16*travel},
        ];
        animations.push(flight.copy.animate([
          {transform:from,opacity:0,offset:0},
          {transform:from,opacity:0,offset:delay,easing:flight.curve?"linear":straightTiming},
          ...middle,
          {transform:to,opacity:1,offset:arrival},
          {transform:to,opacity:1,offset:1},
        ],{duration}));
      }
      // A straight connector grows with the symbol. Otherwise the white
      // backing can leave a tiny, isolated mark just ahead of the flight.
      // Crossings and curved routes (e.g. numerator and denominator) need
      // the entire path to show the two separate ways into the formula.
      if(straight){
        const layer=finalArrows.ownerSVGElement!;
        const clip=(side:"start"|"end")=>{
          const edge=Math.min(...slots.map(s=>{
            if(!hasFraction)return (s[side].top+s[side].bottom)/2;
            return side==="start"?s.start.bottom+lineGap.start:s.end.top-lineGap.end;
          }));
          return {clipPath:`inset(0px 0px ${origin.bottom-edge}px 0px)`};
        };
        const start=clip("start"),end=clip("end");
        // Trace only the diagonal part of the trip, with the same easing.
        animations.push(hasFraction?layer.animate([
          start,{...start,offset:leave,easing:"ease-in-out"},{...end,offset:overColumn},end,
        ],{duration}):layer.animate([start,end],{duration,easing:straightTiming}));
      }
      if(template&&templateArrows){
        // Never paint the old and the new equation on top of one another.
        // Change their connectors on the same frame as the receiving slot.
        const swap=(fadeStart+fadeEnd)/2;
        animations.push(...carryPrefix(template,target,swap,fadeEnd-fadeStart,duration));
        for(const [node,from,to] of [[template,1,0],[target,0,1],[templateArrows,1,0],[finalArrows,0,1]] as const){
          animations.push(node.animate([
            {opacity:from,offset:0,easing:"step-end"},{opacity:to,offset:swap},{opacity:to,offset:1},
          ],{duration,fill:"forwards"}));
        }
      }
      if(typeof elapsed==="number"){
        for(const animation of animations){
          if(paused)animation.pause();
          animation.currentTime=elapsed;
        }
      }
      const flight=animations[0];
      void Promise.all(animations.map(a=>a.finished)).then(()=>{
        if(active&&animations[0]===flight)finish();
      }).catch(()=>{});
    }
    // Typesetting can start a font request after an earlier fonts.ready.
    // A wider formula may recenter inside a panel of unchanged width.
    const observer=new ResizeObserver(measure);
    scene.getBoundingClientRect();
    void document.fonts.ready.then(()=>{
      if(!active)return;
      measure();
      // A short viewport can reduce the outer padding without changing
      // the typeset size. The arrows start at the edge of the whole box.
      observer.observe(scene,{box:"border-box"});
      for(const formula of scene.querySelectorAll(".formula.display"))observer.observe(formula);
      document.fonts.addEventListener("loadingdone",measure);
    });
    if(preference.addEventListener)preference.addEventListener("change",finish);
    else preference.addListener(finish);
    return ()=>{
      active=false;observer.disconnect();clear();
      document.fonts.removeEventListener("loadingdone",measure);
      if(preference.removeEventListener)preference.removeEventListener("change",finish);
      else preference.removeListener(finish);
    };
  },[motion,reduce]);

  return <div ref={root} className={`formula-transfer ${motion.parts.some(part=>part.around)?"same-line-transfer":""} ${motion.template?"has-template":""} ${motion.sourceBelow?"with-lower-source":""} ${settled||reduce?"is-settled":""}`}>
    <div className="transfer-source"><Typeset tex={motion.source} display/>
      {motion.sourceBelow&&<div className="transfer-source-below"><Typeset tex={motion.sourceBelow} display/></div>}
    </div>
    <div className="transfer-target"><div className="transfer-result"><Typeset tex={motion.target} display/></div>
      {motion.template&&<div className="transfer-template" aria-hidden="true"><Typeset tex={motion.template} display/></div>}
    </div>
    <div className="transfer-overlay" aria-hidden="true">
      <svg className="transfer-arrows" width="100%" height="100%" viewBox={layout?`0 0 ${layout.width} ${layout.height}`:undefined} preserveAspectRatio="none" focusable="false">
        <defs>{motion.parts.map(({color},i)=><marker key={i} id={`${id}-${i}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></marker>)}</defs>
        <g className="transfer-final-arrows">{layout?.arrows.map(({path,part})=><path key={part} d={path} fill="none" stroke={motion.parts[part].color} strokeWidth="1.5" markerEnd={`url(#${id}-${part})`}/>)}</g>
        {motion.template&&<g className="transfer-template-arrows" style={{opacity:0}}>{layout?.arrows.map(({templatePath,part})=><path key={part} d={templatePath} fill="none" stroke={motion.parts[part].color} strokeWidth="1.5" markerEnd={`url(#${id}-${part})`}/>)}</g>}
      </svg>
      {motion.parts.map((part,i)=><span key={i} className="formula-flight" style={{transformOrigin:"0 0"}}><Typeset tex={`\\displaystyle\\textcolor{${part.color}}{${part.tex}}`}/></span>)}
    </div>
  </div>;
}
