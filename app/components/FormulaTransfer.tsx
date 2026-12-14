"use client";
import {useFigureMotion} from "../lib/use-figure-motion";
import {memo,useId,useLayoutEffect,useRef,useState} from "react";
import {Formula} from "./MathText";

type Part={tex:string;color:string;sourceEdge?:"left"|"right";targetEdge?:"left"|"right"};
export type Transfer={source:string;sourceBelow?:string;target:string;template?:string;parts:Part[]};
type Box={left:number;right:number;top:number;bottom:number};
type Layout={width:number;height:number;arrows:{path:string;templatePath:string;part:number}[]};
// Keep the measured KaTeX nodes when rendering the arrow overlay.
const Typeset=memo(Formula);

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
  if(fromBelow!==undefined){
    const ax=(source.left+source.right)/2-origin.left;
    const ay=(fromBelow?source.top-6:source.bottom+6)-origin.top;
    const bx=target.right-origin.left+(fromBelow?2.5:3.5);
    const by=(target.top+target.bottom)/2-origin.top;
    return `M${ax} ${ay} C${ax} ${(ay+by)/2},${bx+18} ${by},${bx} ${by}`;
  }
  const ax=(part.sourceEdge?(part.sourceEdge==="left"?source.left-6:source.right+6):(source.left+source.right)/2)-origin.left;
  const ay=(part.sourceEdge?(source.top+source.bottom)/2:source.bottom+7)-origin.top;
  const bx=(part.targetEdge?(part.targetEdge==="left"?target.left-9:target.right+9):(target.left+target.right)/2)-origin.left;
  const by=(part.targetEdge?(target.top+target.bottom)/2:target.top-10)-origin.top;
  if(!part.sourceEdge&&!part.targetEdge)return `M${ax} ${ay} L${bx} ${by}`;
  const cx=part.sourceEdge?ax+(part.sourceEdge==="left"?-28:28):ax;
  const dx=part.targetEdge?bx+(part.targetEdge==="left"?-28:28):bx;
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
    let animations:Animation[]=[],active=true,width=0,height=0,lastGeometry="";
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
      width=origin.width;height=origin.height;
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
      const flights:{copy:HTMLElement;from:string;to:string;sx:number;tx:number}[]=[];
      for(const {part,i,copy,dst,start,end,before,fromBelow} of slots){
        const path=arrowPath(start,end,origin,part,fromBelow);
        arrows.push({path,templatePath:before?arrowPath(start,before,origin,part,fromBelow):path,part:i});
        if(!animate)continue;
        const terms=coloredTerms(copy,part.color);
        if(!terms.length)continue;
        const home=copy.getBoundingClientRect(),ink=bounds(terms);
        if(ink.bottom<=ink.top||ink.right<=ink.left)continue;
        for(const node of dst){node.style.visibility="hidden";hidden.add(node);}
        flights.push({copy,from:align(ink,home,start),to:align(ink,home,end),sx:start.left+start.right,tx:end.left+end.right});
      }
      setLayout({width,height,arrows});
      if(!flights.length){
        if(!animate)finish();
        else setSettled(true);
        return;
      }
      setSettled(false);
      // When two terms exchange places, let them cross the center at different times.
      const crossing=flights.some((a,i)=>flights.slice(i+1).some(b=>(a.sx-b.sx)*(a.tx-b.tx)<0));
      for(const [i,flight] of flights.entries()){
        const delay=crossing ? .4*i/(flights.length-1) : 0;
        const arrival=crossing?delay+.6:1;
        // Let the copy separate from its source before it becomes opaque.
        // Keep transform interpolation independent of the two opacity stops.
        const travel=arrival-delay;
        animations.push(flight.copy.animate([
          {transform:flight.from,opacity:0,offset:0},
          {transform:flight.from,opacity:0,offset:delay,easing:"cubic-bezier(.3,.36,.64,.8)"},
          {opacity:0,offset:delay+.08*travel},
          {opacity:1,offset:delay+.16*travel},
          {transform:flight.to,opacity:1,offset:arrival},
          {transform:flight.to,opacity:1,offset:1},
        ],{duration:900}));
      }
      if(template&&templateArrows){
        const fadeStart=crossing ? .34 : .55,fadeEnd=crossing ? .48 : .7;
        // Keep the surrounding equation visible; only the receiving terms are empty.
        for(const [node,from,to] of [[template,1,0],[target,0,1],[templateArrows,1,0],[finalArrows,0,1]] as const){
          animations.push(node.animate([
            {opacity:from,offset:0},{opacity:from,offset:fadeStart},{opacity:to,offset:fadeEnd},{opacity:to,offset:1},
          ],{duration:900,fill:"forwards"}));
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
    const observer=new ResizeObserver(()=>{
      const box=scene.getBoundingClientRect();
      if(box.width!==width||box.height!==height)measure();
    });
    void document.fonts.ready.then(()=>{
      if(!active)return;
      measure();observer.observe(scene);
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

  return <div ref={root} className={`formula-transfer ${motion.template?"has-template":""} ${motion.sourceBelow?"with-lower-source":""} ${settled||reduce?"is-settled":""}`}>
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
