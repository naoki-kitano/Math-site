"use client";

import {createContext,useContext,useEffect,useMemo,useState,type ReactNode} from "react";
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
  const [loaded,setLoaded]=useState<ReadonlyMap<string,StudyUnit>>(()=>new Map());
  const [failure,setFailure]=useState("");
  useEffect(()=>{
    if(initial)void preloadPictures(initial.pictures).catch(()=>{});
  },[initial]);
  const names=[...new Set(slugs)].filter(slug=>slug!==initial?.slug).sort().join(",");
  const missing=names.split(",").filter(name=>name&&!loaded.has(name)).join(",");
  useEffect(()=>{
    if(!missing||failure===missing)return;
    let active=true;
    Promise.all(missing.split(",").map(loadUnit)).then(
      units=>{
        if(!active)return;
        void preloadPictures([...new Set(units.flatMap(unit=>unit.pictures))]).catch(()=>{});
        setLoaded(previous=>{
          const next=new Map(previous);
          for(const unit of units)next.set(unit.slug,unit);
          return next;
        });
      },
      ()=>{if(active)setFailure(missing);},
    );
    return ()=>{active=false;};
  },[missing,failure]);
  const available=useMemo(()=>{
    // A review list may already have the next five questions in memory.
    // Lessons, direct links and active sessions still require all their data.
    if(missing&&initial)return;
    const units=names?names.split(",").flatMap(slug=>loaded.get(slug)??[]):[];
    if(missing&&!units.length)return;
    return materialsFor(initial?[initial,...units]:units);
  },[initial,loaded,missing,names]);
  const notice=missing&&failure===missing?<div className="wrap warning" role="alert">
    <p>教材を読み込めませんでした。</p>
    <button className="button" onClick={()=>setFailure("")}>もう一度読み込む</button>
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
