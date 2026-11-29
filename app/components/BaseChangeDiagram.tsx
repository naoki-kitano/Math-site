"use client";
import {useLayoutEffect,useRef} from "react";
import {Formula,MathText} from "./MathText";

const tex=String.raw;
const a=tex`\textcolor{#936114}{a}`;
const b=tex`\textcolor{#176c82}{b}`;
const c=tex`\textcolor{#76529d}{c}`;
const source=tex`\log_{${a}}${b}`;
const spoken=[
  tex`$\log_a b$`,
  tex`分子は $\log_{\square} b$。`,
  tex`分母は $\log_{\square} a$。`,
  tex`$\log_a b=\dfrac{\log_c b}{\log_c a}$`,
];

function glyph(container:Element,letter:string) {
  return Array.from(container.querySelectorAll<HTMLElement>(".katex-html .mathnormal"))
    .find(node=>node.textContent===letter);
}

export default function BaseChangeDiagram({stage,reduce}:{stage:number;reduce:boolean}) {
  const scene=useRef<HTMLDivElement>(null);
  const previous=useRef(stage);
  // Reserve the subscript's width so filling in c does not move a or b.
  const base=stage===3?tex`\mathrlap{${c}}\phantom{\square}`:tex`\square`;
  const top=tex`\log_{${base}}${b}`;
  const bottom=tex`\log_{${base}}${a}`;
  const fraction=tex`\dfrac{${top}}{${stage>=2?bottom:tex`\phantom{${bottom}}`}}`;

  useLayoutEffect(()=>{
    const before=previous.current;
    previous.current=stage;
    const root=scene.current;
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(!root||Math.abs(stage-before)!==1||reduce||motion.matches)return;
    const boundary=Math.max(before,stage);
    if(boundary===3)return;
    const letter=boundary===1?"b":"a";
    const left=root.querySelector(".base-change-source");
    const right=root.querySelector(".base-change-target");
    const copy=root.querySelector<HTMLElement>(`.base-change-flight[data-symbol="${letter}"]`);
    if(!left||!right||!copy||!copy.animate)return;
    const origin=glyph(left,letter), destination=glyph(right,letter), ink=glyph(copy,letter);
    if(!origin||!destination||!ink)return;
    const home=copy.getBoundingClientRect(), symbol=ink.getBoundingClientRect();
    if(!symbol.height)return;
    function at(node:HTMLElement) {
      const rect=node.getBoundingClientRect(), scale=rect.height/symbol.height;
      const x=rect.left-home.left-(symbol.left-home.left)*scale;
      const y=rect.top-home.top-(symbol.top-home.top)*scale;
      return `translate(${x}px,${y}px) scale(${scale})`;
    }
    const from=at(origin),to=at(destination),forward=stage>before;
    const animation=copy.animate([
      {opacity:1,transform:forward?from:to},
      {opacity:1,transform:forward?to:from},
    ],{duration:650,easing:"ease-in-out"});
    // Reveal the receiving logarithm on arrival so the letter never crosses its text.
    const arrivingRow=destination.closest<HTMLElement>(".mfrac .vlist > span")??destination;
    if(forward)arrivingRow.style.opacity="0";
    const restore=()=>{arrivingRow.style.removeProperty("opacity");};
    const stop=()=>{animation.cancel();restore();};
    animation.onfinish=restore;
    window.addEventListener("resize",stop);
    document.fonts?.addEventListener?.("loadingdone",stop);
    if(motion.addEventListener)motion.addEventListener("change",stop);
    else motion.addListener(stop);
    return ()=>{
      stop();
      window.removeEventListener("resize",stop);
      document.fonts?.removeEventListener?.("loadingdone",stop);
      if(motion.removeEventListener)motion.removeEventListener("change",stop);
      else motion.removeListener(stop);
    };
  },[stage,reduce]);

  return <>
    <div ref={scene} className="base-change-scene" data-stage={stage} aria-hidden="true">
      <div className="base-change-equation">
        <span className="base-change-source"><Formula tex={source}/></span>
        <span className="base-change-equals"><Formula tex="="/></span>
        <span className="base-change-target"><Formula tex={fraction}/></span>
      </div>
      <span className="base-change-flight" data-symbol="a"><Formula tex={a}/></span>
      <span className="base-change-flight" data-symbol="b"><Formula tex={b}/></span>
    </div>
    <span className="sr-only"><MathText text={spoken[stage]}/></span>
  </>;
}
