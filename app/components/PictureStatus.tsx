"use client";
import {createContext,useContext,useLayoutEffect,useState,type Dispatch,type ReactNode,type SetStateAction} from "react";

// Some first pictures own the entire panel. Their prompt also belongs in
// the loading and recovery states, before the interactive code is available.
export const PictureFrame=createContext<((status:ReactNode,controls:ReactNode)=>ReactNode)|undefined>(undefined);

// The first static picture and mounted loading indicators block this step.
// Previously visited panes and preloads for later steps have no influence.
const Count=createContext<Dispatch<SetStateAction<number>>|null>(null);
const Waiting=createContext(false);

export function PictureStep({children,opening=false}:{children:ReactNode;opening?:boolean}){
  const [count,change]=useState(0);
  return <Count.Provider value={change}>
    <Waiting.Provider value={opening||count>0}>{children}</Waiting.Provider>
  </Count.Provider>;
}

export function PictureLoading(){
  const change=useContext(Count);
  useLayoutEffect(()=>{
    if(!change)return;
    change(n=>n+1);
    return ()=>change(n=>n-1);
  },[change]);
  return <p role="status" data-picture-loading="">図を読み込んでいます。</p>;
}

export const usePicturePending=()=>useContext(Waiting);

// A repair can finish with a link or a button supplied by its caller.
export function RepairAction({children}:{children:ReactNode}){
  return usePicturePending()?<button className="button step-next" disabled>次へ</button>:children;
}
