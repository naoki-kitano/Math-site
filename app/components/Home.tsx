"use client";
import { lazy, Suspense, useEffect, useSyncExternalStore } from "react";
import { chapters, subjectPath, subjectOrder, type Subject } from "../content/chapters";
import { STORAGE_KEY } from "../lib/progress-key";
import { sitePath } from "../lib/site-path";
import Link from "./SiteLink";

const subjectDescriptions:Record<Subject,string>={
 "中学数学":"数と式、方程式、関数、図形、データと確率。",
 "数学I":"数と式、集合と命題、二次関数、図形と計量、データの分析。",
 "数学A":"場合の数と確率、図形の性質と作図、整数と数学の活用。",
 "数学II":"式と証明、複素数と方程式、図形と方程式、三角・指数・対数関数、微積分。",
 "数学B":"数列、漸化式と数学的帰納法、確率分布と統計、数学と社会生活。",
 "数学III":"数列と関数の極限、無限級数、微分・積分。",
 "数学C":"ベクトル、複素数平面、二次曲線、媒介変数と極座標、数学的な表現。",
};

// Loading the seven subject links must not evaluate the complete exercise
// bank. Keep old chapter links working even when browser storage is blocked.
function hasRecord(){
 try{return window.localStorage.getItem(STORAGE_KEY)!==null;}
 catch{return true;} // Let the regular storage warning explain the issue.
}
const server=()=>false;
function subscribe(onChange:()=>void){
 const changed=(event:StorageEvent)=>{
  if(event.key===null||event.key===STORAGE_KEY)onChange();
 };
 window.addEventListener("storage",changed);
 window.addEventListener("pageshow",onChange);
 return ()=>{
  window.removeEventListener("storage",changed);
  window.removeEventListener("pageshow",onChange);
 };
}
function ActivityUnavailable(){
 return <p className="warning" role="status">前回の教材を読み込めませんでした。<Link className="text-link" href="/record">学習記録を開く</Link></p>;
}
const Activity=lazy(()=>import("./HomeActivity").catch(()=>({default:ActivityUnavailable})));

export default function Home() {
 const stored=useSyncExternalStore(subscribe,hasRecord,server);
 useEffect(()=>{
  const openOldLink=()=>{
   const hash=window.location.hash.slice(1),chapter=chapters.find(c=>c.id===hash);
   if(chapter)window.location.replace(sitePath(subjectPath(chapter.subject)+"#"+hash));
   else if(hash==="math-one"||hash==="math-two"||hash==="math-three"||hash==="math-a"||hash==="math-b"||hash==="math-c"||hash==="junior")window.location.replace(sitePath("/"+hash));
  };
  openOldLink();window.addEventListener("hashchange",openOldLink);
  return ()=>window.removeEventListener("hashchange",openOldLink);
 },[]);
 return <main id="main" className="catalog subjects">
  <section className="hero"><h1>科目を選ぶ</h1></section>
  <div className="wrap">
   <div className="home-grid">
    {subjectOrder.map(subject=><article key={subject} className="lesson-tile">
     <Link href={subjectPath(subject)} aria-label={subject+"の教材を見る"}>
       <div><h2>{subject}</h2><p>{subjectDescriptions[subject].match(/[^、]+、?/g)?.map(topic=><span key={topic}>{topic}</span>)}</p></div>
     </Link>
    </article>)}
   </div>
   {stored&&<Suspense fallback={null}><Activity/></Suspense>}
  </div>
 </main>;
}
