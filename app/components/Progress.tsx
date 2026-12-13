"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { STORAGE_KEY, parseBackup, mergeAttempts, persistAttempts, downloadBackup, type Attempt } from "../lib/progress";
const readFailure="記録を読み込めませんでした。保存データは変更していません。";
type Progress = {attempts:Attempt[];ready:boolean;add:(a:Attempt)=>void;importData:(s:string)=>boolean;error:string};
const Context=createContext<Progress|null>(null);
export function ProgressProvider({children}:{children:React.ReactNode}) {
  const [attempts,setAttempts]=useState<Attempt[]>([]),[ready,setReady]=useState(false),[error,setError]=useState("");
  const current=useRef<Attempt[]>([]);
  useEffect(()=>{
    // A history restore can miss storage events while this document is frozen.
    // Merge instead of replacing locally answered questions that failed to save.
    const read=()=>{
      try {
        const raw=localStorage.getItem(STORAGE_KEY);
        if(raw!==null){
          current.current=mergeAttempts(current.current,parseBackup(raw));
          setAttempts(current.current);
        }
        setError(previous=>previous===readFailure?"":previous);
      }catch {
        setError(previous=>previous||readFailure);
      }
      setReady(true);
    };
    const listener=(e:StorageEvent)=>{if(e.key===STORAGE_KEY||e.key===null)read();};
    const restore=(e:PageTransitionEvent)=>{if(e.persisted)read();};
    read();
    window.addEventListener("storage",listener);
    window.addEventListener("pageshow",restore);
    return ()=>{
      window.removeEventListener("storage",listener);
      window.removeEventListener("pageshow",restore);
    };
  },[]);
  const save=useCallback((incoming:Attempt[])=>{
      const result=persistAttempts(current.current,incoming,()=>localStorage);
      current.current=result.attempts;
      setAttempts(result.attempts);setError(result.error);
      return result.saved;
  },[]);
  const add=useCallback((a:Attempt)=>save([a]),[save]);
  const importData=useCallback((s:string)=>save(parseBackup(s)),[save]);
  return <Context.Provider value={{attempts,ready,add,importData,error}}>
    {error&&<div className="warning" role="alert"><p>{error}</p>
      {attempts.length>0&&<button className="button secondary" onClick={()=>downloadBackup(attempts)}>この画面の記録を書き出す</button>}
    </div>}
    {children}
  </Context.Provider>;
}
export function useProgress(){const ctx=useContext(Context);if(!ctx)throw new Error("Missing progress provider");return ctx;}
