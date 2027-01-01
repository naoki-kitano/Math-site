"use client";
import type {OpeningPicture} from "../content/opening-pictures";
import {createContext,useContext,useLayoutEffect,useState,type Dispatch,type ReactNode,type SetStateAction} from "react";

// Some first pictures own the entire panel. Their prompt also belongs in
// the loading and recovery states, before the interactive code is available.
export const PictureFrame=createContext<((status:ReactNode,controls:ReactNode)=>ReactNode)|undefined>(undefined);

// The first static picture and mounted loading indicators block this step.
// Previously visited panes and preloads for later steps have no influence.
type Retry=()=>void;
type Report={change:Dispatch<SetStateAction<number>>;offer:Dispatch<SetStateAction<Retry|undefined>>};
const ReportPicture=createContext<Report|null>(null);
const Step=createContext<{pending:boolean;retry?:Retry}>({pending:false});

export function PictureStep({children,opening=false}:{children:ReactNode;opening?:boolean}){
  const [count,change]=useState(0);
  const [retry,offer]=useState<Retry>();
  return <ReportPicture.Provider value={{change,offer}}>
    <Step.Provider value={{pending:opening||count>0,retry}}>{children}</Step.Provider>
  </ReportPicture.Provider>;
}

// The build renders this lesson's first still with the same React and
// KaTeX components as playback. Only the authored page supplies this HTML.
export const FirstPicture=createContext<OpeningPicture|undefined>(undefined);

export function PictureLoading({retry}:{retry?:()=>void}){
  const {change,offer}=useContext(ReportPicture)??{};
  const picture=useContext(FirstPicture);
  // A lesson's very first task has no Back action. Use that free space
  // for a retry, keeping the drawing, givens and forward action in place.
  // Later tasks and repairs keep their own navigation and inline retry.
  const firstRetry=picture&&retry;
  useLayoutEffect(()=>{
    if(offer&&firstRetry){
      offer(()=>firstRetry);
      return ()=>offer(undefined);
    }
    if(!change||retry)return;
    change(n=>n+1);
    return ()=>change(n=>n-1);
  },[change,offer,retry,firstRetry]);
  const still=retry?undefined:picture?.still;
  return <>
    {picture&&<div className="structure-diagram" data-first-picture={still?"start":"both"}
      dangerouslySetInnerHTML={{__html:retry&&picture.still?picture.still:picture.start}}/>}
    {still&&<div className="structure-diagram" data-first-picture="still"
      dangerouslySetInnerHTML={{__html:still}}/>}
    {firstRetry&&offer?<span role="alert" className="sr-only">図を操作できません。</span>:
      retry?<div role="alert" data-picture-failure="">
        図を読み込めませんでした。{" "}
        <button type="button" className="text-link" onClick={retry}>図を再読み込み</button>
      </div>:picture?<span className="sr-only" role="status" data-picture-loading="">図を準備しています。</span>:
        <p role="status" data-picture-loading="">図を読み込んでいます。</p>}
  </>;
}

export const usePictureStep=()=>useContext(Step);

// A repair can finish with a link or a button supplied by its caller.
export function RepairAction({children}:{children:ReactNode}){
  return usePictureStep().pending?<button className="button step-next" disabled>次へ</button>:children;
}
