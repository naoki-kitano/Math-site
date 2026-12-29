"use client";
import { useLayoutEffect, useRef, useState } from "react";
import Link from "./SiteLink";
import { useProgress } from "./Progress";
import type { Exercise } from "../content/lessons";
import { MaterialsContext, useMaterials, useStudyUnits } from "./Materials";
import { directory } from "../lib/directory";
import { reviewPage } from "../lib/review-batch";
import { subjectForChapter } from "../content/chapters";
import {
  recordSummaries, makeAttempt, downloadBackup, MAX_BACKUP_BYTES,
} from "../lib/records";
import { MathText, Formula } from "./MathText";
import { Practice } from "./Practice";
import {QuestionDiagram} from "./ExerciseAnswerDiagram";
import ReviewGuide from "./ReviewGuide";
import LearningProgress from "./LearningProgress";
import {expandQueue,type ReviewReference,startReviewQueue,readReviewQueue,finishReviewQueue} from "../lib/review-session";
import {LessonQueue} from "./LessonQueue";

const filters = { due: "今日の復習", missed: "もう一度", all: "すべての記録" };
const subjects = ["数学I","数学A","数学II","数学B","数学III","数学C","中学数学"];
const lessonsBySlug = new Map(directory.titles.map(l=>[l.slug,l]));
const date = (timestamp:number) => new Date(timestamp).toLocaleDateString("ja-JP");
const pageSize = 10;

type Session = {items: ReviewReference[]; help?: Exercise; queue?: string; startAt?:string};
function ReviewSession({session,finish,record}:{session:Session;finish:()=>void;record:boolean}){
  const {warmupRepairFor,exerciseById}=useMaterials();
  const items=expandQueue(session.items,exerciseById);
  const [help,setHelp] = useState(session.help);
  const [progress,setProgress] = useState(0);
  const body = useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    window.scrollTo({top:0,behavior:"instant"});
    if(!help)body.current?.querySelector<HTMLElement>(".question-body>h3")?.focus({preventScroll:true});
  },[help]);
  return <main id="main" className="wrap focused-layout review-session">
    <div className="lesson-body" ref={body}>
      <h1 className="sr-only">{record?"学習記録からの復習":"復習"}</h1>
      {(!help||warmupRepairFor(help))&&<button className="text-link review-leave" onClick={finish}>
        {record?"← 学習記録へ":"← 復習一覧へ"}
      </button>}
      {!help&&<LearningProgress percent={Math.round(100*progress)} label="今回の復習の進み具合"/>}
      <div className="task-pane">
        {help?<div id="record-help" className="review-record-guide">
          <ReviewGuide exercise={help} onClose={finish} onReturn={()=>setHelp(undefined)}/>
        </div>:<Practice startAt={session.startAt} items={items} label="復習" onProgressChange={setProgress} onComplete={finish}/>}
      </div>
    </div>
  </main>;
}

export default function Review({record=false}:{record?:boolean}) {
  const {ready}=useProgress();
  if(!ready)return <main id="main" className="wrap review-hub">
    <h1>{record?"学習記録":"復習"}</h1>
    <p role="status">記録を読み込んでいます。</p>
  </main>;
  return <ReviewList record={record}/>;
}

function ReviewList({record}:{record:boolean}){
  const {attempts,importData,add,error}=useProgress();
  const [returning]=useState(()=>readReviewQueue(record,new URLSearchParams(window.location.search),subjects));
  const view=returning?.view;
  const [page,setPage]=useState(view?.page??0);
  const [filter,setFilter]=useState<keyof typeof filters>(view?.filter??(record?"all":"due"));
  const [subject,setSubject]=useState(view?.subject??"すべて");
  const [session,setSession]=useState<Session|null>(returning?.session??null);
  const [notice,setNotice]=useState("");
  const [restore,setRestore]=useState(false);
  const resume=useRef<{top:number;id?:string}>({top:view?.top??0,id:view?.id});
  function begin(next:Session,id?:string){
    resume.current={top:window.scrollY,id};
    const queue=startReviewQueue(record,next.items,{page,subject,filter,...resume.current});
    setSession({...next,queue});
  }
  function finish(){
    finishReviewQueue(session?.queue);
    if(returning)window.history.replaceState(window.history.state,"",window.location.pathname);
    setSession(null);
    setRestore(true);
  }
  const selected=recordSummaries(attempts,filter);
  const visible=selected.filter(({exercise})=>subject==="すべて"||subjectForChapter(lessonsBySlug.get(exercise.lesson)!.chapter)===subject);
  const pages=Math.max(1,Math.ceil(visible.length/pageSize)),current=Math.min(page,pages-1);
  const slice=visible.slice(current*pageSize,(current+1)*pageSize);
  const {materials,available,notice:loading}=useStudyUnits((session?.items??slice).map(item=>item.exercise.lesson));
  const {rows,batch}=reviewPage(session?[]:slice,available);
  const listReady=!!materials||!!rows.length;
  useLayoutEffect(()=>{
    if(session||!listReady||!restore)return;
    const frame=requestAnimationFrame(()=>{
      setRestore(false);
      const {top,id}=resume.current;
      const active=id?document.getElementById("record-"+id):null;
      // A selector list returns the first element in document order, which
      // would focus the subject filter even when another round is ready.
      const target=active??document.querySelector<HTMLElement>(".review-start button")
        ??document.querySelector<HTMLElement>(".review-filters select,main .empty a");
      window.scrollTo({top:!id||active?top:0,behavior:"instant"});
      target?.focus({preventScroll:true});
    });
    return ()=>cancelAnimationFrame(frame);
  },[session,listReady,restore]);
  if(session)return materials?<MaterialsContext.Provider value={materials}><LessonQueue value={session.queue}>
    <ReviewSession session={session} finish={finish} record={record}/>
  </LessonQueue></MaterialsContext.Provider>:<main id="main">{loading}</main>;

  const partOfList=batch.length<visible.length;
  const start=()=>begin({items:batch});
  function handleHelp(exercise:Exercise){
    add(makeAttempt(exercise,"seen"));
    begin({items:[{exercise,afterHelp:true}],help:exercise},exercise.id);
  }
  const turn=(next:number)=>{
    resume.current={top:0,id:visible[next*pageSize]?.exercise.id};
    setPage(next);
    setRestore(true);
  };
  return <main id="main" className="wrap review-hub">
    <h1>{record?"学習記録":"復習"}</h1>
      {!!attempts.length&&<div className="review-filters">
        <select aria-label="科目の絞り込み" value={subject} onChange={e=>{setSubject(e.target.value);setPage(0);}}>
          <option value="すべて">全科目</option>
          {subjects.map(name=><option key={name}>{name}</option>)}
        </select>
        <select aria-label="記録の絞り込み" value={filter} onChange={e=>{setFilter(e.target.value as keyof typeof filters);setPage(0);}}>
          {Object.entries(filters).map(([value,text])=><option key={value} value={value}>{text}</option>)}
        </select>
      </div>}
      {!!rows.length&&<div className="review-start">
        <button className="button" onClick={start}>{partOfList?batch.length+"問を解く":"復習を始める"}</button>
        <span className="meta" role="status">{partOfList?"全":""}{visible.length}問</span>
      </div>}
      {!visible.length&&<div className="empty">
        {(!error||attempts.length>0)&&<h2>{attempts.length?"該当する問題はありません":"まだ学習記録がありません"}</h2>}
        {attempts.length>0&&filter!=="all"?
          <button className="text-link" onClick={()=>{setFilter("all");setPage(0);}}>すべての記録を見る</button>:
          <Link href="/" className="button">学習へ</Link>}
      </div>}
      <ul className="record-list">{rows.map(({exercise:e,state,last})=>{
        const alternate=state.revision?undefined:available?.alternateFor(e.id,last.exerciseId);
        return <li id={"record-"+e.id} className="record-row" key={e.id} tabIndex={-1}>
          <div className="record-prompt">
            <span className="meta">{lessonsBySlug.get(e.lesson)!.title}</span>
            <p><MathText text={e.prompt}/></p>{e.tex&&<Formula tex={e.tex} display equations/>}
            <QuestionDiagram exercise={e}/>
            <div className="record-meta">
              <span className="pill">{state.label}</span>
              <span className="meta">{last.outcome==="seen"?"解答・ヒントを確認":last.method==="self"?"自己評価":"回答を判定"} · {date(last.at)}</span>
              {state.revision==="covered"?<span className="meta">別の問題で確認済み</span>
                :state.revision==="shared"?<span className="meta">同じ内容を復習中</span>
                :!state.needsHelp&&state.revision!=="pending"&&<span className="meta">次の確認 {date(state.dueAt)}</span>}
            </div>
          </div>
          <div className="record-actions">
            <button className="button secondary" onClick={()=>begin({items:[{exercise:e}]},e.id)}>{state.revision==="pending"?"新しい問いを解く":"解き直す"}</button>
            <button className="text-link" aria-label="復習するところを探す" onClick={()=>handleHelp(e)}>復習する</button>
            {alternate&&<button className="text-link" aria-label="別問題で確かめる"
              onClick={()=>begin({items:[{exercise:alternate,reviewOf:e.id}]},e.id)}>別の問題</button>}
          </div>
        </li>;
      })}</ul>
      {!materials&&loading}
      {pages>1&&<nav className="actions review-pagination" aria-label="記録のページ">
        <button className="button secondary" disabled={current===0} onClick={()=>turn(current-1)}>前の10問</button>
        <span className="meta" role="status">{current+1} / {pages}ページ</span>
        <button className="button secondary" disabled={current===pages-1} onClick={()=>turn(current+1)}>次の10問</button>
      </nav>}
    {record&&<section className="backups">
      <h2>記録を持ち運ぶ</h2>
      <p>記録はこのブラウザに保存されます。端末を替えるときやデータを消す前に書き出してください。</p>
      {!error&&<button className="button secondary" onClick={()=>{downloadBackup(attempts);setNotice("学習記録を書き出しました。")}}>記録を書き出す</button>}
      <div style={{marginTop:20}}>
        <label htmlFor="backup-file">書き出した記録を読み込む</label><br/>
        <input id="backup-file" type="file" accept=".json,application/json" onChange={async e=>{
          const input=e.currentTarget,file=input.files?.[0];if(!file)return;
          try{
            if(file.size>MAX_BACKUP_BYTES){
              setNotice("ファイルが大きすぎます。10 MB 以下の記録を選んでください。");
              input.value="";
              return;
            }
            const saved=importData(await file.text());
            setNotice(saved?"記録を追加しました。今ある記録も残っています。":"記録の保存が完了していません。画面上部のお知らせを確認してください。");
          }catch{
            setNotice("このファイルは読み込めません。MathCanvasから書き出した記録を選んでください。");
          }
          input.value="";
        }}/>
      </div><p role="status">{notice}</p>
    </section>}
  </main>;
}
