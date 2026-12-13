import type { Exercise } from "../content/lessons";

// Only the two review pages can be destinations of a tab-local queue.
export function reviewQueueRoute(queue?:string){
  if(!queue||!/^(?:record|review)\.[0-9a-f-]{36}$/.test(queue))return;
  return queue.startsWith("record.")?"/record":"/review";
}

// A return from help is still the same learning session. The next day's
// review or an ordinary question link should start without this marker.
export function returnToQuestion(
  exercise: Exercise,
  reviewOf?: string,
  origin?: Exercise,
  originReview?: string,
  queue?: string,
) {
  const query = new URLSearchParams({ exercise: exercise.id, afterHelp: "1" });
  if (reviewOf) query.set("reviewOf", reviewOf);
  const route=reviewQueueRoute(queue);
  if (queue && (route || !reviewOf && !originReview)) query.set("queue",queue);
  if (route && (!origin || origin.id===exercise.id))return `${route}?${query}`;
  if (origin && origin.id !== exercise.id) {
    query.set("from", origin.id);
    if (originReview) query.set("fromReview", originReview);
  }
  return `/learn/${exercise.lesson}?${query}#return-question`;
}

export function reviewLesson(
  slug: string,
  guide: Exercise,
  origin: Exercise,
  originReview?: string,
  trail?: string[],
  queue?: string,
) {
  const query = new URLSearchParams({ from: origin.id });
  if (originReview) query.set("fromReview", originReview);
  if (queue && (!originReview || reviewQueueRoute(queue))) query.set("queue",queue);
  if (trail?.length) {
    query.set("guide", guide.id);
    query.set("trail", trail.join(","));
  }
  return `/learn/${slug}?${query}#${trail?.length ? "targeted-review" : "basics"}`;
}
