"use client";
import { exerciseById, lessons } from "../content/lessons";
import { dueExercises } from "../lib/progress";
import { ProgressProvider, useProgress } from "./Progress";
import Link from "./SiteLink";

function Activity(){
 const {attempts,ready}=useProgress();
 if(!ready||!attempts.length)return null;
 const last=attempts.reduce((recent,a)=>a.at>=recent.at?a:recent);
 const question=exerciseById[last.reviewOf??last.exerciseId];
 const lesson=question&&lessons.find(l=>l.slug===question.lesson);
 const count=dueExercises(attempts).length;
 return <div className="home-activity">
  {lesson&&<section className="home-review">
    <div><h2>前回の教材</h2><p>{lesson.title}</p></div>
    <Link className="button secondary" href={"/learn/"+lesson.slug}>教材を開く</Link>
  </section>}
  {count>0&&<section className="home-review">
    <div><h2>今日の復習</h2><p>{count}問</p></div>
    <Link className="button secondary" href="/review">復習を開く</Link>
  </section>}
 </div>;
}

export default function HomeActivity(){
 return <ProgressProvider><Activity/></ProgressProvider>;
}
