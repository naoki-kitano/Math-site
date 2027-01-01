"use client";
import {useLayoutEffect, useRef} from "react";

// Progress means position in this lesson or review, not a score.
export default function LearningProgress({percent,label,description}:{
  percent:number;
  label:string;
  description?:string;
}){
  const line=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    const bar=document.querySelector<HTMLElement>(".topbar");
    const item=line.current;
    if(!bar||!item)return;
    // Native fragment scrolling and the sticky progress bar must reserve
    // the same space. The header can change height with font size and width.
    const owner=item.closest(".focused-layout")?document.documentElement:item;
    const measure=()=>owner.style.setProperty("--lesson-header",bar.getBoundingClientRect().height+"px");
    measure();
    const resize=new ResizeObserver(measure);
    resize.observe(bar);
    return ()=>{
      resize.disconnect();
      owner.style.removeProperty("--lesson-header");
    };
  },[]);
  return <div ref={line} className="lesson-progress" role="progressbar" aria-label={label}
    aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-valuetext={description}>
    <span style={{width:percent+"%"}}/>
  </div>;
}
