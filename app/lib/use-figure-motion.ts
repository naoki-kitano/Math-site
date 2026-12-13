"use client";
import {useEffect,useState,useSyncExternalStore} from "react";

const query="(prefers-reduced-motion: reduce)";
function subscribe(callback:()=>void) {
  const media=window.matchMedia(query);
  media.addEventListener("change",callback);
  return ()=>media.removeEventListener("change",callback);
}
export function useFigureMotion(){
  const [manual,setManual]=useState(false);
  const system=useSyncExternalStore(subscribe,()=>window.matchMedia(query).matches,()=>false);
  return {reduced:system||manual,system,setManual};
}

// Run once. The reduced version is a complete mathematical drawing, including
// endpoints and scale, without having to wait for the animation to settle.
export function useSweep(reduced:boolean,duration:number){
  const [fraction,setFraction]=useState(0);
  useEffect(()=>{
    if(reduced)return;
    let handle:number,start:number|undefined;
    const draw=(time:number)=>{
      start??=time;
      const position=Math.max(0,Math.min((time-start-250)/duration,1));
      setFraction(position);
      if(position<1)handle=requestAnimationFrame(draw);
    };
    handle=requestAnimationFrame(draw);
    return ()=>cancelAnimationFrame(handle);
  },[reduced,duration]);
  return reduced?1:fraction;
}
