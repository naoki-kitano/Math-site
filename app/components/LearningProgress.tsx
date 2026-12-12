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
    const measure=()=>item.style.setProperty("--lesson-header",bar.getBoundingClientRect().height+"px");
    measure();
    const resize=new ResizeObserver(measure);
    resize.observe(bar);
    return ()=>resize.disconnect();
  },[]);
  return <div ref={line} className="lesson-progress" role="progressbar" aria-label={label}
    aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-valuetext={description}>
    <span style={{width:percent+"%"}}/>
  </div>;
}
