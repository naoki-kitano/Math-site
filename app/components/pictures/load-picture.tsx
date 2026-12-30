"use client";
import {useContext,useSyncExternalStore,type ComponentType} from "react";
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
  // A preloaded and a visible picture share one request. Subscribe to its
  // result directly so React can show a ready drawing without a Suspense
  // delay. A second consumer doesn't restart the animation or a retry.
  let view:Panel|"failed"|undefined;
  let request:Promise<void>|undefined;
  const listeners=new Set<()=>void>();
  const snapshot=()=>view;
  const notify=()=>listeners.forEach(update=>update());

  async function read(retry=false){
    try{
      const url=retry&&entryFor(name);
      if(url){
        url.pathname=url.pathname.slice(0,-3)+".retry.js";
        url.searchParams.set("retry",String(Date.now()));
      }
      const loaded:M=url?await import(/* @vite-ignore */url.href):await load();
      view=select(loaded);
    }catch{
      view="failed";
    }
    notify();
  }
  function preload(){
    return request??=read();
  }
  function retry(){
    if(view!=="failed")return;
    view=undefined;
    request=read(true);
    notify();
  }
  function subscribe(update:()=>void){
    listeners.add(update);
    void preload();
    return ()=>{listeners.delete(update);};
  }
  function Picture(props:P){
    const View=useSyncExternalStore(subscribe,snapshot,()=>undefined);
    const frame=useContext(PictureFrame);
    const {onBack,onContinue}=props as Navigation;
    if(View&&View!=="failed")return <View {...props}/>;
    const status=View==="failed"
      ?<div role="alert" data-picture-failure="">
        図を読み込めませんでした。{" "}
        <button type="button" className="text-link" onClick={retry}>図を再読み込み</button>
      </div>
      :<PictureLoading/>;
    const controls=<LearningStepControls onPrevious={onBack} onNext={onContinue}/>;
    return frame?frame(status,controls):<>{status}{controls}</>;
  }
  return {Picture,preload};
}
