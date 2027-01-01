"use client";

import {createContext,useContext,useEffect,useMemo,useRef,useState,type ReactNode} from "react";
import {preloadPictures} from "./pictures/library";
import {loadUnit} from "../content/reader-files";
import {materialsFor,type StudyUnit} from "../lib/materials";

type Materials=ReturnType<typeof materialsFor>;
export const MaterialsContext=createContext<Materials|null>(null);

export function StudyLoading(){
  return <p className="wrap" role="status">教材を読み込んでいます。</p>;
}

export function useMaterials(){
  const materials=useContext(MaterialsContext);
  if(!materials)throw Error("A lesson or review must supply the study materials.");
  return materials;
}

// The lesson already carries its questions, in-place repairs and examples.
// When returning from help, resolve both ends of the link before validating
// its trail. Never replace a missing file with the first question of the page.
export function useStudyUnits(slugs:readonly string[],initial?:StudyUnit){
  // A failed file must not hide another, already complete round of five.
  // An absent key is still pending. A null value waits for an explicit retry.
  const [loaded,setLoaded]=useState<ReadonlyMap<string,StudyUnit|null>>(()=>new Map());
  useEffect(()=>{
    if(initial)void preloadPictures(initial.pictures).catch(()=>{});
  },[initial]);
  const names=[...new Set(slugs)].filter(slug=>slug!==initial?.slug).sort().join(",");
  const requested=names?names.split(","):[];
  const pending=requested.filter(name=>!loaded.has(name)).join(",");
  const failed=requested.some(name=>loaded.get(name)===null);
  const missing=!!pending||failed;
  // If the list is still loading when a round starts, keep the outstanding
  // requests. They belong to this tab and can be used by the next round.
  const started=useRef(new Set<string>());
  useEffect(()=>{
    if(!pending)return;
    function settle(name:string,unit:StudyUnit|null){
      if(unit)void preloadPictures(unit.pictures).catch(()=>{});
      setLoaded(previous=>new Map(previous).set(name,unit));
    }
    for(const name of pending.split(",")){
      if(started.current.has(name))continue;
      started.current.add(name);
      loadUnit(name).then(unit=>settle(name,unit),()=>settle(name,null));
    }
  },[pending]);
  function retry(){
    const again=requested.filter(name=>loaded.get(name)===null);
    for(const name of again)started.current.delete(name);
    setLoaded(previous=>{
      const next=new Map(previous);
      for(const name of again)next.delete(name);
      return next;
    });
  }
  const available=useMemo(()=>{
    // A review list may already have the next five questions in memory.
    // Lessons, direct links and active sessions still require all their data.
    if(missing&&initial)return;
    const units=names?names.split(",").flatMap(slug=>loaded.get(slug)??[]):[];
    if(missing&&!units.length)return;
    return materialsFor(initial?[initial,...units]:units);
  },[initial,loaded,missing,names]);
  const notice=failed?<div className="wrap warning" role="alert">
    <p>{available?"一部の問題を読み込めませんでした。":"教材を読み込めませんでした。"}</p>
    <button className="button" onClick={retry}>もう一度読み込む</button>
  </div>:<StudyLoading/>;
  return {materials:missing?undefined:available,available,notice};
}

export function StudyMaterials({initial,slugs=[],children}:{
  initial:StudyUnit;slugs?:readonly string[];children:ReactNode;
}){
  const {materials,notice}=useStudyUnits(slugs,initial);
  if(!materials)return <main id="main">{notice}</main>;
  return <MaterialsContext.Provider value={materials}>{children}</MaterialsContext.Provider>;
}
