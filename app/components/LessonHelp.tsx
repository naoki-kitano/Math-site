"use client";
import type {Exercise,Lesson} from "../content/lessons";
import {useMaterials} from "./Materials";
import {useCallback,useEffect,useId,useState,useSyncExternalStore} from "react";
import {directory} from "../lib/directory";
import {chapterRemainder} from "../lib/lesson-layout";
import {historyFor,stateFor,makeAttempt,isCurrentAttempt} from "../lib/records";
import {useProgress} from "./Progress";
import {MathText,Formula} from "./MathText";
import {QuestionDiagram} from "./ExerciseAnswerDiagram";
import ReviewGuide,{RepairCard} from "./ReviewGuide";
function subscribe(onChange:()=>void){window.addEventListener("hashchange",onChange);return ()=>window.removeEventListener("hashchange",onChange);}
function useHash(){return useSyncExternalStore(subscribe,()=>{try{return decodeURIComponent(window.location.hash.slice(1));}catch{return "";}},()=>"");}
export default function LessonHelp({lesson,items,chapterPractice,pending=[],onContinue}:{lesson:Lesson;items:Exercise[];pending?:readonly (Exercise|undefined)[];chapterPractice?:Exercise[];onContinue:(ids:string[])=>void}){
 const {exerciseById,studyLibrary}=useMaterials();
 const {attempts,add}=useProgress(),[chosen,setChosen]=useState<string|null>(null),hash=useHash();
 const choose=useCallback((q:Exercise)=>{add(makeAttempt(q,"seen"));setChosen(q.id);},[add]);
 const seen=new Set(attempts.map(a=>a.reviewOf??a.exerciseId));
 const remaining=chapterPractice?chapterRemainder(chapterPractice,attempts,exerciseById,directory.statement).map(q=>q.id):[];
 const recent=items.filter(q=>seen.has(q.id)&&stateFor(q.id,attempts).needsHelp).sort((a,b)=>historyFor(b.id,attempts).at(-1)!.at-historyFor(a.id,attempts).at(-1)!.at).slice(0,3);
 const target=chosen?exerciseById[chosen]:undefined;
 const answered=new Set(attempts.filter(a=>a.outcome!=="seen"&&isCurrentAttempt(a)).map(a=>a.exerciseId));
 const library=studyLibrary(lesson.slug,lesson.supplements,pending,answered);
 const linked=library.find(s=>s.id===hash);
 const linkedId=target?undefined:linked?.id;
 useEffect(()=>{if(linkedId)document.getElementById(linkedId)?.scrollIntoView({block:"start"});},[linkedId]);
 return <section className="block" id="help"><h2>{recent.length?"もう一度確かめる":"復習"}</h2>
  {target?<ReviewGuide key={target.id} exercise={target} onClose={()=>setChosen(null)}/>:recent.length?<><div className="help-problems">{recent.map(q=><div className="help-problem" key={q.id}><span><MathText text={q.prompt}/>{q.tex&&<Formula tex={q.tex} display equations/>}</span><QuestionDiagram exercise={q}/><button className="text-link" onClick={()=>choose(q)}>復習するところを探す →</button></div>)}</div></>:null}
  {remaining.length>0&&!target&&<button className="text-link" onClick={()=>onContinue(remaining)}>この章の練習を続ける</button>}
  {!target&&linked&&<div id={linked.id} className="linked-repair"><RepairCard repair={linked}/></div>}
  {!target&&<HelpLibrary key={lesson.slug} supplements={library} linkedId={linkedId}/>}
 </section>;
}
function HelpLibrary({supplements,linkedId}:{supplements:Lesson["supplements"];linkedId?:string}){
 const [search,setSearch]=useState(""),[page,setPage]=useState(0),id=useId();
 const list=supplements.filter(s=>s.id!==linkedId&&(!search.trim()||([s.title,s.text,...(s.additionalExamples??[]).map(e=>e.title+" "+e.text)].join(" ")).includes(search.trim()))),pages=Math.max(1,Math.ceil(list.length/5)),current=Math.min(page,pages-1);
 return <details className="help-library"><summary>説明を探して読む</summary><label className="input-label" htmlFor={id}>言葉で探す</label><input id={id} className="help-search" type="search" value={search} onChange={e=>{setSearch(e.target.value);setPage(0);}} placeholder="例：分母、角度"/><p className="meta" role="status">{list.length}件{list.length>5?` · ${current+1} / ${pages}ページ`:""}</p>
  {list.slice(current*5,current*5+5).map(s=><details className="supplement" key={s.id} id={s.id}><summary><MathText text={s.title}/></summary><RepairCard repair={s}/></details>)}
  {pages>1&&<nav className="actions" aria-label="補足のページ"><button className="button secondary" disabled={current===0} onClick={()=>setPage(current-1)}>前へ</button><button className="button secondary" disabled={current===pages-1} onClick={()=>setPage(current+1)}>次へ</button></nav>}
 </details>;
}
