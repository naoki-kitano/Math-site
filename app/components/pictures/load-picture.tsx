"use client";
import {lazy,useContext,useState,type ComponentType} from "react";
import LearningStepControls from "../LearningStepControls";
import {siteBase} from "../../lib/site-path";
import {PictureFrame,PictureLoading} from "../PictureStatus";

// A failed module request can stay rejected even after reloading in WebKit.
// Look up the retry file alongside the original versioned module. Never use a
// different release or a module name supplied by a lesson or by the learner.
function entryFor(name:string){
  const directory=siteBase+"/_next/static/chunks/";
  for(const link of document.querySelectorAll<HTMLLinkElement>('link[rel="modulepreload"]')){
    const url=new URL(link.href);
    if(url.origin!==location.origin||!url.pathname.startsWith(directory))continue;
    const file=url.pathname.slice(directory.length);
    if(file.startsWith(name+"-")&&/^[\w-]+\.js$/.test(file.slice(name.length+1)))return url;
  }
}

type Navigation={onBack?:()=>void;onContinue?:()=>void};

export function loadPicture<P extends object,M>(name:string,load:()=>Promise<M>,select:(module:M)=>ComponentType<P>){
  type Panel=ComponentType<P>;
  let recovered:Panel|undefined;
  function Retry(props:P){
    const [View,setView]=useState(()=>recovered);
    const [waiting,setWaiting]=useState(false);
    const {onBack,onContinue}=props as Navigation;
    const frame=useContext(PictureFrame);
    if(View)return <View {...props}/>;
    async function retry(){
      setWaiting(true);
      try{
        const url=entryFor(name);
        if(url){
          url.pathname=url.pathname.slice(0,-3)+".retry.js";
          url.searchParams.set("retry",String(Date.now()));
        }
        const loaded:M=url?await import(/* @vite-ignore */url.href):await load();
        const component=select(loaded);
        recovered=component;
        setView(()=>component);
      }catch{
        // The connection may still be down. Leave the work and retry in place.
        setWaiting(false);
      }
    }
    const status=waiting?<PictureLoading/>:
      <div role="alert" data-picture-failure="">
        図を読み込めませんでした。{" "}
        <button type="button" className="text-link" onClick={retry}>図を再読み込み</button>
      </div>;
    const controls=<LearningStepControls onPrevious={onBack} onNext={onContinue}/>;
    return frame?frame(status,controls):<>{status}{controls}</>;
  }
  return lazy(async()=>{
    try{return {default:select(await load())};}
    catch{return {default:Retry};}
  });
}
