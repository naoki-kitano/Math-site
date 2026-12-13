"use client";
import {useEffect,useState,useSyncExternalStore} from "react";

export const motionQuery="(prefers-reduced-motion: reduce)";
const key="mathcanvas:reduce-motion";
const listeners=new Set<()=>void>();
let fallback=false;
let unavailable=false;

// A manual choice follows the student through a lesson, a repair detour and
// the review queue. It stays separate from the learning record. A denied
// storage write must not disable the switch for the current document.
function readManual(){
  if(!unavailable){
    try{return window.sessionStorage.getItem(key)==="1";}
    catch{return fallback;}
  }
  return fallback;
}
function setManual(value:boolean){
  fallback=value;
  try{
    if(value)window.sessionStorage.setItem(key,"1");
    else window.sessionStorage.removeItem(key);
    unavailable=false;
  }catch{unavailable=true;}
  for(const notify of listeners)notify();
}
function subscribeManual(callback:()=>void){
  listeners.add(callback);
  // A page restored from Safari's history can have a different preference.
  window.addEventListener("pageshow",callback);
  return ()=>{
    listeners.delete(callback);
    window.removeEventListener("pageshow",callback);
  };
}
function subscribeSystem(callback:()=>void) {
  const media=window.matchMedia(motionQuery);
  media.addEventListener("change",callback);
  return ()=>media.removeEventListener("change",callback);
}
const systemMotion=()=>window.matchMedia(motionQuery).matches;
const server=()=>false;
export function useFigureMotion(){
  const system=useSyncExternalStore(subscribeSystem,systemMotion,server);
  const manual=useSyncExternalStore(subscribeManual,readManual,server);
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
