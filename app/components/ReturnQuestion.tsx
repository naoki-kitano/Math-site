"use client";
import {returnToQuestion} from "../lib/return-to-question";
import {useQuery} from "../lib/use-query";
import {questionBank} from "../content/lessons";
import {knownExercise,knownReviewOf} from "../content/foundation-links";
import {Practice} from "./Practice";
import Link from "./SiteLink";

export default function ReturnQuestion({slug}:{slug:string}) {
 const params=useQuery();
 const origin=knownExercise(params.get("from"),questionBank);
 const q=knownExercise(params.get("exercise"),questionBank);
 const target=q?.lesson===slug?q:undefined;
 const afterHelp=params.get("afterHelp")==="1";
 const originReview=knownReviewOf(params.get("fromReview"),origin,questionBank);
 const reviewOf=knownReviewOf(target?.pairedReviewOf??params.get("reviewOf"),target,questionBank);
 // LessonView aligns this pane to the header. A second smooth scroll to
 // the fragment would put the previous introduction back in the viewport.
 return <>
  {origin&&<div className="note"><Link className="button secondary" href={returnToQuestion(origin,originReview)}>元の問題に戻る</Link></div>}
  {target&&<section className="block" id="return-question"><h2>元の問題をもう一度</h2><Practice key={target.id+(afterHelp?"-after-help":"")} label="復習後の確認" items={[{exercise:target,afterHelp,...(reviewOf?{reviewOf}:{})}]}/></section>}
 </>;
}
