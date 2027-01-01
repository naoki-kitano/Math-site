import { Fragment } from "react";
import { chapters, type Subject } from "../content/chapters";
import { lessons } from "../content/lessons";
import { MathText } from "./MathText";
import Link from "./SiteLink";

export default function SubjectIndex({subject}:{subject:Subject}){
 const items=lessons.filter(lesson=>(lesson.subject??"数学II")===subject);
 const available=chapters.filter(c=>c.subject===subject)
  .map(c=>({...c,items:items.filter(lesson=>lesson.chapter===c.name)}))
  .filter(c=>c.items.length);
 return <main id="main" className="catalog lessons">
  <section className="hero">
   <div className="breadcrumb"><Link href="/">科目を選ぶ</Link></div>
   <h1>{subject}</h1>
  </section>
  <div className="wrap">
   <nav className="chapter-jump" aria-label={subject+"の章を選ぶ"}>
    {available.map(c=><a key={c.id} href={"#"+c.id}>{c.title}</a>)}
   </nav>
   {available.map(c=><section className="block" id={c.id} key={c.id}>
    <h2>{c.title}</h2>
    <div className="home-grid">
     {c.items.map((lesson,i,list)=>{
      const section=lesson.section;
      const summary=lesson.slug.endsWith("-check");
      const heading=section&&!summary&&section!==list[i-1]?.section;
      return <Fragment key={lesson.slug}>
       {heading&&<h3 className="section-title">{section}</h3>}
       <article className={summary?"lesson-tile chapter-summary":"lesson-tile"}>
        <Link href={"/learn/"+lesson.slug} aria-labelledby={lesson.slug+"-title"}>
         <div>
          <h3 id={lesson.slug+"-title"}>{lesson.title}</h3>
          <p><MathText text={lesson.description}/></p>
         </div>
        </Link>
       </article>
      </Fragment>;
     })}
    </div>
   </section>)}
   <Link className="text-link" href="/">科目選択へ戻る</Link>
  </div>
 </main>;
}
