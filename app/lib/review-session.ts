import type {Exercise} from "../content/lessons";
import {directory} from "./directory";
import {reviewQueueRoute} from "./return-to-question";

// At most one transient list per tab. No answers, marks, HTML or arbitrary
// links are stored here. Learning records remain in their usual store.
const slot="mathcanvas.review.queue.v1";
export type ReviewReference={exercise:Pick<Exercise,"id"|"lesson">;reviewOf?:string;afterHelp?:boolean};
type Reference={id:string;reviewOf?:string};
type View={page:number;filter:"all"|"due"|"missed";subject:string;top:number;id?:string};

export function startReviewQueue(
  record:boolean,rows:readonly ReviewReference[],view:View,storage=()=>window.sessionStorage,
){
  try {
    const queue=(record?"record.":"review.")+crypto.randomUUID();
    const items=rows.map(({exercise,reviewOf})=>({id:exercise.id,reviewOf}));
    storage().setItem(slot,JSON.stringify({queue,items,view}));
    return queue;
  }catch{
    // Private browsing can deny storage. The existing single-question
    // link will still return to the original problem with assisted credit.
    return undefined;
  }
}

export function finishReviewQueue(queue:string|undefined,storage=()=>window.sessionStorage){
  if(!queue)return;
  try {
    const store=storage();
    if(JSON.parse(store.getItem(slot)??"null")?.queue===queue)store.removeItem(slot);
  }catch{/* No record data lives in this optional buffer. */}
}

function row(reference:Reference):ReviewReference|undefined{
  if(!reference||typeof reference.id!=="string")return;
  const exercise=directory.question(reference.id),id=reference.reviewOf;
  if(!exercise)return;
  if(id===undefined)return exercise.pairedReviewOf?undefined:{exercise};
  if(typeof id!=="string"||!directory.sameSkill(id,exercise.id))return;
  return {exercise,reviewOf:id};
}

export function readReviewQueue(
  record:boolean,params:URLSearchParams,subjects:readonly string[],storage=()=>window.sessionStorage,
){
  const queue=params.get("queue")??"";
  if(reviewQueueRoute(queue)!==(record?"/record":"/review")||params.get("afterHelp")!=="1")return;
  const id=params.get("exercise")??"";
  const reviewOf=params.get("reviewOf")??undefined;
  const retry=row({id,reviewOf});
  if(!retry)return;
  // If opened in another tab or after the list was replaced, return just
  // this question. Never use a new list for an older link.
  const single={session:{items:[{...retry,afterHelp:true}] as ReviewReference[],startAt:id,queue:undefined},view:undefined};
  try{
    const data=JSON.parse(storage().getItem(slot)??"null");
    if(!data||data.queue!==queue||!Array.isArray(data.items)||data.items.length>5)return single;
    const items:ReviewReference[]=[];
    for(const ref of data.items){
      const item=row(ref);
      if(!item||items.some(q=>q.exercise.id===item.exercise.id))return single;
      items.push(item.exercise.id===id?{...item,afterHelp:true}:item);
    }
    if(!items.some(q=>q.exercise.id===id&&q.reviewOf===reviewOf))return single;
    const view:View=data.view;
    if(!view||!Number.isSafeInteger(view.page)||view.page<0||!Number.isFinite(view.top)
       ||!["all","due","missed"].includes(view.filter)
       ||!(view.subject==="すべて"||subjects.includes(view.subject))
       ||view.id!==undefined&&view.id!==id)return single;
    return {session:{items,startAt:id,queue},view};
  }catch{return single;}
}

export function expandQueue(items:readonly ReviewReference[],byId:Readonly<Record<string,Exercise>>){
  return items.map(item=>{
    const exercise=byId[item.exercise.id];
    if(!exercise||exercise.lesson!==item.exercise.lesson)throw Error("Missing review lesson");
    return {...item,exercise};
  });
}
